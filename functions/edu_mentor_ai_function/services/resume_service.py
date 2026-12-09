"""
Resume Service — Core resume analysis business logic.

Handles:
  - Invoking OpenAI GPT-4o in JSON mode for ATS audit
  - Parsing and validating analysis response
  - Persisting audit record to DataStore
"""

import json
from datetime import datetime, timezone
from typing import Any, Dict

from utils.openai_client import get_openai_client
from prompts.resume_prompt import RESUME_SYSTEM_PROMPT, get_resume_user_prompt
from validators.resume_validator import parse_resume_ai_response
from services.datastore_service import insert_row
from config.constants import (
    DATASTORE_TABLE_RESUME_ANALYSIS,
    OPENAI_DEFAULT_MODEL,
    OPENAI_MAX_TOKENS_RESUME,
    OPENAI_TEMPERATURE_RESUME
)
from utils.logger import get_logger

logger = get_logger("ResumeService")


def _persist_resume_analysis(
    app: Any,
    catalyst_user_id: str,
    analysis_id: str,
    file_name: str,
    analysis_data: Dict
) -> None:
    """
    Persists resume analysis record to DataStore 'ResumeAnalysis' table.
    Non-fatal: errors logged without blocking user response.
    """
    try:
        insert_row(app, DATASTORE_TABLE_RESUME_ANALYSIS, {
            "catalyst_user_id": catalyst_user_id,
            "analysis_id": analysis_id,
            "file_name": file_name,
            "overall_score": analysis_data["overallScore"],
            "ats_score": analysis_data["atsScore"],
            "impact_score": analysis_data["impactScore"],
            "readability_score": analysis_data["readabilityScore"],
            "matched_role": analysis_data["matchedRole"],
            "summary": analysis_data["summary"],
            "keyword_analysis_json": json.dumps(analysis_data["keywordAnalysis"]),
            "recommendations_json": json.dumps(analysis_data["recommendations"]),
            "timestamp": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Resume analysis persisted to DataStore | analysis_id: {analysis_id} | user: {catalyst_user_id}")
    except Exception as e:
        logger.warning(f"Non-fatal: Failed to persist resume analysis to DataStore: {e}")


def analyze_resume(
    app: Any,
    catalyst_user_id: str,
    file_name: str,
    resume_text: str = ""
) -> Dict:
    """
    Analyzes resume using GPT-4o.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        file_name: Name of the uploaded resume file
        resume_text: Optional plain text extracted from resume

    Returns:
        Dict matching frontend shape:
        {
          "overallScore": int,
          "atsScore": int,
          "impactScore": int,
          "readabilityScore": int,
          "matchedRole": str,
          "summary": str,
          "keywordAnalysis": List[Dict],
          "recommendations": List[str]
        }
    """
    analysis_id = f"res_{int(datetime.now(timezone.utc).timestamp() * 1000)}"

    logger.info(f"Analyzing resume | user: {catalyst_user_id} | file: '{file_name}'")

    user_prompt = get_resume_user_prompt(file_name, resume_text)
    client = get_openai_client()

    completion = client.chat.completions.create(
        model=OPENAI_DEFAULT_MODEL,
        messages=[
            {"role": "system", "content": RESUME_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        max_tokens=OPENAI_MAX_TOKENS_RESUME,
        temperature=OPENAI_TEMPERATURE_RESUME,
        response_format={"type": "json_object"}
    )

    raw_text = completion.choices[0].message.content.strip()
    logger.info(
        f"OpenAI resume response received | tokens: {completion.usage.total_tokens if completion.usage else 'N/A'}"
    )

    analysis_data, parse_error = parse_resume_ai_response(raw_text, file_name)
    if parse_error:
        logger.error(f"Resume parse error: {parse_error} | raw: {raw_text[:200]}")
        raise ValueError(f"AI returned invalid resume analysis structure: {parse_error}")

    _persist_resume_analysis(
        app=app,
        catalyst_user_id=catalyst_user_id,
        analysis_id=analysis_id,
        file_name=file_name,
        analysis_data=analysis_data
    )

    logger.info(f"Resume analysis completed successfully | analysis_id: {analysis_id}")
    return analysis_data
