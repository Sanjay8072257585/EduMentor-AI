"""
Notes Service — Core notes generation business logic.

Handles:
  - Invoking OpenAI GPT-4o in JSON mode
  - Parsing and validating response
  - Persisting notes record to DataStore
"""

import json
from datetime import datetime, timezone
from typing import Any, Dict

from utils.openai_client import get_openai_client
from prompts.notes_prompt import NOTES_SYSTEM_PROMPT, get_notes_user_prompt
from validators.notes_validator import parse_notes_ai_response
from services.datastore_service import insert_row
from config.constants import (
    DATASTORE_TABLE_NOTES,
    OPENAI_DEFAULT_MODEL,
    OPENAI_MAX_TOKENS_NOTES,
    OPENAI_TEMPERATURE_NOTES
)
from utils.logger import get_logger

logger = get_logger("NotesService")


def _persist_notes(
    app: Any,
    catalyst_user_id: str,
    note_id: str,
    topic: str,
    notes_data: Dict
) -> None:
    """
    Persists generated notes to DataStore 'Notes' table.
    Non-fatal: errors logged without blocking user response.
    """
    try:
        insert_row(app, DATASTORE_TABLE_NOTES, {
            "catalyst_user_id": catalyst_user_id,
            "note_id": note_id,
            "topic": topic,
            "title": notes_data["title"],
            "summary": notes_data["summary"],
            "key_takeaways": json.dumps(notes_data["keyTakeaways"]),
            "markdown": notes_data["markdown"],
            "timestamp": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Notes persisted to DataStore | note_id: {note_id} | user: {catalyst_user_id}")
    except Exception as e:
        logger.warning(f"Non-fatal: Failed to persist notes to DataStore: {e}")


def generate_notes(
    app: Any,
    catalyst_user_id: str,
    topic: str
) -> Dict:
    """
    Generates structured study notes using GPT-4o.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        topic: Note subject string

    Returns:
        Dict matching frontend shape:
        {
          "title": str,
          "summary": str,
          "keyTakeaways": List[str],
          "markdown": str
        }
    """
    note_id = f"note_{int(datetime.now(timezone.utc).timestamp() * 1000)}"

    logger.info(f"Generating notes | user: {catalyst_user_id} | topic: '{topic}'")

    user_prompt = get_notes_user_prompt(topic)
    client = get_openai_client()

    completion = client.chat.completions.create(
        model=OPENAI_DEFAULT_MODEL,
        messages=[
            {"role": "system", "content": NOTES_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        max_tokens=OPENAI_MAX_TOKENS_NOTES,
        temperature=OPENAI_TEMPERATURE_NOTES,
        response_format={"type": "json_object"}
    )

    raw_text = completion.choices[0].message.content.strip()
    logger.info(
        f"OpenAI notes response received | tokens: {completion.usage.total_tokens if completion.usage else 'N/A'}"
    )

    notes_data, parse_error = parse_notes_ai_response(raw_text, topic)
    if parse_error:
        logger.error(f"Notes parse error: {parse_error} | raw: {raw_text[:200]}")
        raise ValueError(f"AI returned invalid notes structure: {parse_error}")

    _persist_notes(
        app=app,
        catalyst_user_id=catalyst_user_id,
        note_id=note_id,
        topic=topic,
        notes_data=notes_data
    )

    logger.info(f"Notes generated successfully | note_id: {note_id}")
    return notes_data
