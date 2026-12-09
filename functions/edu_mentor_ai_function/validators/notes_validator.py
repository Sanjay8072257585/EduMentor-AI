"""
Notes Validator — Validates POST /notes request body and parses OpenAI JSON output.
"""

import json
from typing import Any, Dict, List, Tuple, Optional
from utils.logger import get_logger

logger = get_logger("NotesValidator")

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


def validate_notes_request(request: Any) -> Dict:
    """
    Validates the POST /notes request body.
    """
    body, parse_error = _parse_request_body(request)
    if parse_error:
        return {"valid": False, "errors": [parse_error], "data": {}}

    errors: List[str] = []

    topic = body.get("topic", "")
    if not topic or not isinstance(topic, str) or not topic.strip():
        errors.append("'topic' is required and must be a non-empty string")
    elif len(topic.strip()) > TOPIC_MAX_LENGTH:
        errors.append(f"'topic' must be at most {TOPIC_MAX_LENGTH} characters")
    else:
        topic = topic.strip()

    if errors:
        return {"valid": False, "errors": errors, "data": {}}

    return {
        "valid": True,
        "errors": [],
        "data": {
            "topic": topic
        }
    }


def parse_notes_ai_response(raw_text: str, default_topic: str) -> Tuple[Optional[Dict], Optional[str]]:
    """
    Parses and validates the raw JSON string returned by OpenAI.

    Ensures it matches:
    {
      "title": str,
      "summary": str,
      "keyTakeaways": List[str],
      "markdown": str
    }
    """
    try:
        text = raw_text.strip()
        if text.startswith("```"):
            lines = text.split("\n")
            text = "\n".join(
                line for line in lines
                if not line.strip().startswith("```")
            ).strip()

        parsed = json.loads(text)
        if not isinstance(parsed, dict):
            return None, "AI response is not a valid JSON object"

        title = str(parsed.get("title", f"{default_topic} - Executive Masterclass Notes")).strip()
        summary = str(parsed.get("summary", f"A structured synthesis of {default_topic}.")).strip()
        raw_takeaways = parsed.get("keyTakeaways", parsed.get("key_takeaways", []))

        if isinstance(raw_takeaways, list):
            key_takeaways = [str(t).strip() for t in raw_takeaways if str(t).strip()]
        else:
            key_takeaways = []

        if not key_takeaways:
            key_takeaways = [
                f"Master core architecture patterns of {default_topic}.",
                "Enforce modular coding standards and clear separation of concerns.",
                "Implement robust error handling and observability."
            ]

        markdown = str(parsed.get("markdown", "")).strip()
        if not markdown:
            markdown = f"# {title}\n\n## Summary\n{summary}\n\n## Key Concepts\n- Fundamentals of {default_topic}"

        return {
            "title": title,
            "summary": summary,
            "keyTakeaways": key_takeaways,
            "markdown": markdown
        }, None

    except json.JSONDecodeError as e:
        return None, f"AI returned invalid JSON: {str(e)}"
    except Exception as e:
        logger.error(f"Notes AI response parse error: {e}")
        return None, f"Failed to parse AI notes response: {str(e)}"
