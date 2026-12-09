"""
Quiz Service — Core quiz generation business logic.

Responsibilities:
  1. Build OpenAI messages with structured JSON quiz prompt
  2. Call OpenAI with JSON response format enforced
  3. Parse and validate the AI-returned quiz JSON
  4. Persist the generated quiz to DataStore QuizHistory
  5. Return the final quiz object in the exact shape the frontend expects

Uses:
  - utils/openai_client.py       → OpenAI client
  - prompts/quiz_prompt.py       → quiz system + user prompts
  - validators/quiz_validator.py → parse_quiz_ai_response()
  - services/datastore_service.py → DataStore persistence
"""

import json
import uuid
from datetime import datetime, timezone
from typing import Any, Dict

from utils.openai_client import get_openai_client
from prompts.quiz_prompt import QUIZ_SYSTEM_PROMPT, get_quiz_user_prompt
from validators.quiz_validator import parse_quiz_ai_response
from services.datastore_service import insert_row
from config.constants import (
    DATASTORE_TABLE_QUIZ_HISTORY,
    OPENAI_DEFAULT_MODEL,
    OPENAI_MAX_TOKENS_QUIZ,
    OPENAI_TEMPERATURE_QUIZ
)
from utils.logger import get_logger

logger = get_logger("QuizService")


def _persist_quiz(
    app: Any,
    catalyst_user_id: str,
    quiz_id: str,
    topic: str,
    difficulty: str,
    question_count: int,
    questions: list
) -> None:
    """
    Persists the generated quiz to DataStore QuizHistory.
    Non-fatal — errors are logged but do not interrupt the response.
    """
    try:
        insert_row(app, DATASTORE_TABLE_QUIZ_HISTORY, {
            "catalyst_user_id": catalyst_user_id,
            "quiz_id": quiz_id,
            "topic": topic,
            "difficulty": difficulty,
            "total_questions": question_count,
            "questions_json": json.dumps(questions),
            "timestamp": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Quiz persisted to DataStore | quiz_id: {quiz_id} | user: {catalyst_user_id}")
    except Exception as e:
        logger.warning(f"Non-fatal: Failed to persist quiz to DataStore: {e}")


def generate_quiz(
    app: Any,
    catalyst_user_id: str,
    topic: str,
    question_count: int,
    difficulty: str
) -> Dict:
    """
    Generates a structured quiz using GPT-4o and persists it to DataStore.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        topic: Quiz subject string
        question_count: Number of questions (3, 5, or 10)
        difficulty: Difficulty string

    Returns:
        Dict matching the frontend quiz shape:
        {
            "id": str,
            "topic": str,
            "difficulty": str,
            "totalQuestions": int,
            "questions": List[Dict]
        }

    Raises:
        ValueError: If AI response cannot be parsed into valid quiz format
        Exception: Propagated to controller for 500 handling
    """
    quiz_id = f"quiz_{int(datetime.now(timezone.utc).timestamp() * 1000)}"

    logger.info(
        f"Generating quiz | user: {catalyst_user_id} | topic: '{topic}' | "
        f"count: {question_count} | difficulty: {difficulty}"
    )

    user_prompt = get_quiz_user_prompt(topic, question_count, difficulty)

    client = get_openai_client()

    # Use JSON mode to enforce structured output from GPT-4o
    completion = client.chat.completions.create(
        model=OPENAI_DEFAULT_MODEL,
        messages=[
            {"role": "system", "content": QUIZ_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        max_tokens=OPENAI_MAX_TOKENS_QUIZ,
        temperature=OPENAI_TEMPERATURE_QUIZ,
        response_format={"type": "json_object"}
    )

    raw_text = completion.choices[0].message.content.strip()
    logger.info(
        f"OpenAI quiz response received | tokens: {completion.usage.total_tokens if completion.usage else 'N/A'}"
    )

    # Parse and validate the AI-generated quiz JSON
    questions, parse_error = parse_quiz_ai_response(raw_text, question_count)
    if parse_error:
        logger.error(f"Quiz parse error: {parse_error} | raw: {raw_text[:200]}")
        raise ValueError(f"AI returned an invalid quiz structure: {parse_error}")

    # Persist to DataStore (non-fatal)
    _persist_quiz(
        app=app,
        catalyst_user_id=catalyst_user_id,
        quiz_id=quiz_id,
        topic=topic,
        difficulty=difficulty,
        question_count=len(questions),
        questions=questions
    )

    result = {
        "id": quiz_id,
        "topic": topic,
        "difficulty": difficulty,
        "totalQuestions": len(questions),
        "questions": questions
    }

    logger.info(
        f"Quiz generated successfully | quiz_id: {quiz_id} | questions: {len(questions)}"
    )
    return result
