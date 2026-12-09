"""
Career Service — Core career guidance business logic.

Handles:
  - Invoking OpenAI GPT-4o in JSON mode for career strategy
  - Parsing and validating trajectory response
  - Persisting report record to DataStore
"""

import json
from datetime import datetime, timezone
from typing import Any, Dict

from utils.openai_client import get_openai_client
from prompts.career_prompt import CAREER_SYSTEM_PROMPT, get_career_user_prompt
from validators.career_validator import parse_career_ai_response
from services.datastore_service import insert_row
from config.constants import (
    DATASTORE_TABLE_CAREER_REPORTS,
    OPENAI_DEFAULT_MODEL,
    OPENAI_MAX_TOKENS_CAREER,
    OPENAI_TEMPERATURE_CAREER
)
from utils.logger import get_logger

logger = get_logger("CareerService")


def _persist_career_report(
    app: Any,
    catalyst_user_id: str,
    report_id: str,
    target_role: str,
    career_data: Dict
) -> None:
    """
    Persists career report to DataStore 'CareerReports' table.
    Non-fatal: errors logged without blocking user response.
    """
    try:
        insert_row(app, DATASTORE_TABLE_CAREER_REPORTS, {
            "catalyst_user_id": catalyst_user_id,
            "report_id": report_id,
            "target_role": target_role or "General Tech Trajectory",
            "assessment_title": career_data["assessmentTitle"],
            "target_fit": career_data["targetFit"],
            "career_paths_json": json.dumps(career_data["careerPaths"]),
            "timestamp": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Career report persisted to DataStore | report_id: {report_id} | user: {catalyst_user_id}")
    except Exception as e:
        logger.warning(f"Non-fatal: Failed to persist career report to DataStore: {e}")


def generate_career_guidance(
    app: Any,
    catalyst_user_id: str,
    target_role: str = "",
    user_summary: str = ""
) -> Dict:
    """
    Generates personalized career trajectories using GPT-4o.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        target_role: Optional target engineering role
        user_summary: Optional candidate summary

    Returns:
        Dict matching frontend shape:
        {
          "assessmentTitle": str,
          "targetFit": str,
          "careerPaths": List[Dict]
        }
    """
    report_id = f"car_{int(datetime.now(timezone.utc).timestamp() * 1000)}"

    logger.info(f"Generating career guidance | user: {catalyst_user_id} | role: '{target_role}'")

    user_prompt = get_career_user_prompt(target_role, user_summary)
    client = get_openai_client()

    completion = client.chat.completions.create(
        model=OPENAI_DEFAULT_MODEL,
        messages=[
            {"role": "system", "content": CAREER_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        max_tokens=OPENAI_MAX_TOKENS_CAREER,
        temperature=OPENAI_TEMPERATURE_CAREER,
        response_format={"type": "json_object"}
    )

    raw_text = completion.choices[0].message.content.strip()
    logger.info(
        f"OpenAI career response received | tokens: {completion.usage.total_tokens if completion.usage else 'N/A'}"
    )

    career_data, parse_error = parse_career_ai_response(raw_text)
    if parse_error:
        logger.error(f"Career parse error: {parse_error} | raw: {raw_text[:200]}")
        raise ValueError(f"AI returned invalid career guidance structure: {parse_error}")

    _persist_career_report(
        app=app,
        catalyst_user_id=catalyst_user_id,
        report_id=report_id,
        target_role=target_role,
        career_data=career_data
    )

    logger.info(f"Career guidance generated successfully | report_id: {report_id}")
    return career_data
