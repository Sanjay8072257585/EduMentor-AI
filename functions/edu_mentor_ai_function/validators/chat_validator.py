"""
Chat Validator — Validates and sanitizes POST /chat request body.

Rules:
  - `message` : required, non-empty string, max 4000 characters
  - `history`  : optional list of {sender, text} objects, max 50 items
  - `model`    : optional string, validated against allowed model names
"""

import json
from typing import Any, Dict, List, Tuple, Optional
from utils.logger import get_logger
from config.constants import OPENAI_MODEL_MAP, OPENAI_DEFAULT_MODEL

logger = get_logger("ChatValidator")

# Constraints
MESSAGE_MAX_LENGTH = 4000
HISTORY_MAX_ITEMS = 50
HISTORY_TEXT_MAX_LENGTH = 8000
ALLOWED_SENDERS = {"user", "ai", "assistant"}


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


def validate_chat_request(request: Any) -> Dict:
    """
    Validates the POST /chat request body.

    Returns:
        {
            "valid": bool,
            "errors": List[str],
            "data": {
                "message": str,
                "history": List[Dict],     # cleaned history items
                "model": str,              # resolved OpenAI model ID
                "display_model": str       # original frontend model name
            }
        }
    """
    body, parse_error = _parse_request_body(request)
    if parse_error:
        return {"valid": False, "errors": [parse_error], "data": {}}

    errors: List[str] = []

    # ------------------------------------------------------------------ #
    # Validate: message (required)
    # ------------------------------------------------------------------ #
    message = body.get("message", "")
    if not message or not isinstance(message, str) or not message.strip():
        errors.append("'message' is required and must be a non-empty string")
    elif len(message.strip()) > MESSAGE_MAX_LENGTH:
        errors.append(f"'message' must be at most {MESSAGE_MAX_LENGTH} characters")
    else:
        message = message.strip()

    # ------------------------------------------------------------------ #
    # Validate: history (optional)
    # ------------------------------------------------------------------ #
    raw_history = body.get("history", [])
    clean_history: List[Dict] = []

    if not isinstance(raw_history, list):
        errors.append("'history' must be a list of message objects")
    else:
        if len(raw_history) > HISTORY_MAX_ITEMS:
            # Truncate to the most recent N items to stay within context limits
            raw_history = raw_history[-HISTORY_MAX_ITEMS:]

        for i, item in enumerate(raw_history):
            if not isinstance(item, dict):
                errors.append(f"'history[{i}]' must be an object with 'sender' and 'text' keys")
                continue
            sender = str(item.get("sender", "")).lower()
            text = str(item.get("text", ""))
            if sender not in ALLOWED_SENDERS:
                errors.append(
                    f"'history[{i}].sender' must be one of: {', '.join(ALLOWED_SENDERS)}"
                )
                continue
            if not text.strip():
                continue  # Skip empty history messages silently
            clean_history.append({
                "sender": sender,
                "text": text[:HISTORY_TEXT_MAX_LENGTH]   # Trim very long history items
            })

    # ------------------------------------------------------------------ #
    # Validate: model (optional, defaults to GPT-4o)
    # ------------------------------------------------------------------ #
    display_model = body.get("model", "GPT-4o EduMentor Pro")
    if not isinstance(display_model, str):
        display_model = "GPT-4o EduMentor Pro"

    resolved_model = OPENAI_MODEL_MAP.get(display_model, OPENAI_DEFAULT_MODEL)

    if errors:
        return {"valid": False, "errors": errors, "data": {}}

    return {
        "valid": True,
        "errors": [],
        "data": {
            "message": message,
            "history": clean_history,
            "model": resolved_model,
            "display_model": display_model
        }
    }
