"""
Interview Service — Core interview preparation business logic.

Handles:
  - Invoking OpenAI GPT-4o in JSON mode for interview evaluation
  - Parsing and validating evaluation response
  - Persisting report record to DataStore
"""

import json
from datetime import datetime, timezone
from typing import Any, Dict

from utils.openai_client import get_openai_client
from prompts.interview_prompt import INTERVIEW_SYSTEM_PROMPT, get_interview_user_prompt
from validators.interview_validator import parse_interview_ai_response
from services.datastore_service import insert_row
from config.constants import (
    DATASTORE_TABLE_INTERVIEW_REPORTS,
    OPENAI_DEFAULT_MODEL,
    OPENAI_MAX_TOKENS_INTERVIEW,
    OPENAI_TEMPERATURE_INTERVIEW
)
from utils.logger import get_logger

logger = get_logger("InterviewService")


def _persist_interview_report(
    app: Any,
    catalyst_user_id: str,
    report_id: str,
    evaluation_data: Dict
) -> None:
    """
    Persists interview report to DataStore 'InterviewReports' table.
    Non-fatal: errors logged without blocking user response.
    """
    try:
        insert_row(app, DATASTORE_TABLE_INTERVIEW_REPORTS, {
            "catalyst_user_id": catalyst_user_id,
            "report_id": report_id,
            "question": evaluation_data["question"],
            "score": evaluation_data["score"],
            "clarity": evaluation_data["clarity"],
            "confidence": evaluation_data["confidence"],
            "technical_accuracy": evaluation_data["technicalAccuracy"],
            "strengths_json": json.dumps(evaluation_data["strengths"]),
            "improvements_json": json.dumps(evaluation_data["improvements"]),
            "timestamp": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Interview report persisted to DataStore | report_id: {report_id} | user: {catalyst_user_id}")
    except Exception as e:
        logger.warning(f"Non-fatal: Failed to persist interview report to DataStore: {e}")


def evaluate_interview(
    app: Any,
    catalyst_user_id: str,
    question: str = "",
    answer: str = ""
) -> Dict:
    """
    Evaluates mock interview response using GPT-4o.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        question: Optional interview question evaluated
        answer: Optional candidate answer text

    Returns:
        Dict matching frontend shape:
        {
          "score": int,
          "clarity": str,
          "confidence": str,
          "technicalAccuracy": str,
          "question": str,
          "strengths": List[str],
          "improvements": List[str]
        }
    """
    report_id = f"int_{int(datetime.now(timezone.utc).timestamp() * 1000)}"

    logger.info(f"Evaluating interview round | user: {catalyst_user_id} | question: '{question[:50]}'")

    user_prompt = get_interview_user_prompt(question, answer)
    client = get_openai_client()

    completion = client.chat.completions.create(
        model=OPENAI_DEFAULT_MODEL,
        messages=[
            {"role": "system", "content": INTERVIEW_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        max_tokens=OPENAI_MAX_TOKENS_INTERVIEW,
        temperature=OPENAI_TEMPERATURE_INTERVIEW,
        response_format={"type": "json_object"}
    )

    raw_text = completion.choices[0].message.content.strip()
    logger.info(
        f"OpenAI interview response received | tokens: {completion.usage.total_tokens if completion.usage else 'N/A'}"
    )

    evaluation_data, parse_error = parse_interview_ai_response(raw_text, question)
    if parse_error:
        logger.error(f"Interview parse error: {parse_error} | raw: {raw_text[:200]}")
        raise ValueError(f"AI returned invalid interview evaluation structure: {parse_error}")

    _persist_interview_report(
        app=app,
        catalyst_user_id=catalyst_user_id,
        report_id=report_id,
        evaluation_data=evaluation_data
    )

    logger.info(f"Interview evaluation completed successfully | report_id: {report_id}")
    return evaluation_data
