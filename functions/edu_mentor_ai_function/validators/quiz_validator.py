"""
Quiz Validator — Validates POST /quiz request body and parses OpenAI JSON output.

Two responsibilities:
  1. validate_quiz_request() — validates inbound request body fields
  2. parse_quiz_ai_response() — validates and normalizes the AI-generated JSON quiz
"""

import json
from typing import Any, Dict, List, Tuple, Optional
from utils.logger import get_logger
from config.constants import (
    QUIZ_ALLOWED_DIFFICULTIES,
    QUIZ_ALLOWED_QUESTION_COUNTS
)

logger = get_logger("QuizValidator")

TOPIC_MAX_LENGTH = 200


def _parse_request_body(request: Any) -> Tuple[Optional[dict], Optional[str]]:
    """Parses JSON body from the Catalyst request object."""
    try:
        if hasattr(request, "get_body") and callable(request.get_body):
            raw = request.get_body()
        elif hasattr(request, "body"):
            raw = request.body
        elif hasattr(request, "data"):
            raw = request.data
        else:
            return None, "Unable to read request body"

        if not raw:
            return None, "Request body is empty"

        if isinstance(raw, (bytes, bytearray)):
            raw = raw.decode("utf-8")

        body = json.loads(raw)
        if not isinstance(body, dict):
            return None, "Request body must be a JSON object"

        return body, None
    except json.JSONDecodeError:
        return None, "Invalid JSON in request body"
    except Exception as e:
        logger.error(f"Body parse error: {e}")
        return None, f"Failed to parse request body: {str(e)}"


def validate_quiz_request(request: Any) -> Dict:
    """
    Validates the POST /quiz request body.

    Returns:
        {
            "valid": bool,
            "errors": List[str],
            "data": {
                "topic": str,
                "question_count": int,
                "difficulty": str
            }
        }
    """
    body, parse_error = _parse_request_body(request)
    if parse_error:
        return {"valid": False, "errors": [parse_error], "data": {}}

    errors: List[str] = []

    # ------------------------------------------------------------------ #
    # Validate: topic (required)
    # ------------------------------------------------------------------ #
    topic = body.get("topic", "")
    if not topic or not isinstance(topic, str) or not topic.strip():
        errors.append("'topic' is required and must be a non-empty string")
    elif len(topic.strip()) > TOPIC_MAX_LENGTH:
        errors.append(f"'topic' must be at most {TOPIC_MAX_LENGTH} characters")
    else:
        topic = topic.strip()

    # ------------------------------------------------------------------ #
    # Validate: questionCount (required)
    # ------------------------------------------------------------------ #
    raw_count = body.get("questionCount", None)
    question_count = None

    if raw_count is None:
        errors.append(
            f"'questionCount' is required. Allowed values: {QUIZ_ALLOWED_QUESTION_COUNTS}"
        )
    else:
        try:
            question_count = int(raw_count)
            if question_count not in QUIZ_ALLOWED_QUESTION_COUNTS:
                errors.append(
                    f"'questionCount' must be one of: {QUIZ_ALLOWED_QUESTION_COUNTS}. Got: {question_count}"
                )
        except (ValueError, TypeError):
            errors.append(
                f"'questionCount' must be a valid integer. Allowed: {QUIZ_ALLOWED_QUESTION_COUNTS}"
            )

    # ------------------------------------------------------------------ #
    # Validate: difficulty (required)
    # ------------------------------------------------------------------ #
    difficulty = body.get("difficulty", "")
    if not difficulty or not isinstance(difficulty, str):
        errors.append(
            f"'difficulty' is required. Allowed values: {QUIZ_ALLOWED_DIFFICULTIES}"
        )
    elif difficulty not in QUIZ_ALLOWED_DIFFICULTIES:
        errors.append(
            f"'difficulty' must be one of: {QUIZ_ALLOWED_DIFFICULTIES}. Got: '{difficulty}'"
        )

    if errors:
        return {"valid": False, "errors": errors, "data": {}}

    return {
        "valid": True,
        "errors": [],
        "data": {
            "topic": topic,
            "question_count": question_count,
            "difficulty": difficulty
        }
    }


def parse_quiz_ai_response(raw_text: str, expected_count: int) -> Tuple[Optional[List[Dict]], Optional[str]]:
    """
    Parses and validates the raw JSON string returned by OpenAI.

    Ensures it matches the exact shape QuizGenerator.jsx expects:
    [{ "id": int, "question": str, "options": [4 strings], "correctIndex": int, "explanation": str }]

    Args:
        raw_text: Raw string returned from OpenAI
        expected_count: Number of questions expected (for soft validation)

    Returns:
        (questions_list, error_message)
        On success: (List[Dict], None)
        On failure: (None, str)
    """
    try:
        # Strip potential markdown fences GPT sometimes wraps around JSON
        text = raw_text.strip()
        if text.startswith("```"):
            lines = text.split("\n")
            text = "\n".join(
                line for line in lines
                if not line.strip().startswith("```")
            ).strip()

        parsed = json.loads(text)

        # Support both {"questions": [...]} and [...]
        if isinstance(parsed, dict) and "questions" in parsed:
            questions = parsed["questions"]
        elif isinstance(parsed, list):
            questions = parsed
        else:
            return None, "AI response did not contain a 'questions' array"

        if not isinstance(questions, list) or len(questions) == 0:
            return None, "AI returned an empty questions list"

        # Validate and normalize each question
        clean_questions: List[Dict] = []
        for i, q in enumerate(questions):
            if not isinstance(q, dict):
                return None, f"Question at index {i} is not a valid object"

            question_text = str(q.get("question", "")).strip()
            options = q.get("options", [])
            correct_index = q.get("correctIndex", q.get("correct_index", -1))
            explanation = str(q.get("explanation", "")).strip()

            if not question_text:
                return None, f"Question {i+1} has an empty 'question' field"
            if not isinstance(options, list) or len(options) != 4:
                return None, f"Question {i+1} must have exactly 4 options"
            try:
                correct_index = int(correct_index)
            except (ValueError, TypeError):
                return None, f"Question {i+1} has an invalid 'correctIndex'"
            if correct_index not in (0, 1, 2, 3):
                return None, f"Question {i+1} 'correctIndex' must be 0-3. Got: {correct_index}"
            if not explanation:
                explanation = "See documentation for further explanation."

            clean_questions.append({
                "id": i + 1,
                "question": question_text,
                "options": [str(opt).strip() for opt in options],
                "correctIndex": correct_index,
                "explanation": explanation
            })

        return clean_questions, None

    except json.JSONDecodeError as e:
        return None, f"AI returned invalid JSON: {str(e)}"
    except Exception as e:
        logger.error(f"Quiz AI response parse error: {e}")
        return None, f"Failed to parse AI quiz response: {str(e)}"
