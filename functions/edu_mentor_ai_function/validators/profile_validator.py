"""
Profile Validator for EduMentor AI Backend.

Validates and sanitizes the request body for PUT /profile.
Returns a structured result with either cleaned data or validation errors.
"""

import json
from typing import Any, Dict, Tuple, Optional, List
from utils.logger import get_logger

logger = get_logger("ProfileValidator")

# Field constraints
DISPLAY_NAME_MAX_LENGTH = 100
BIO_MAX_LENGTH = 500
AVATAR_URL_MAX_LENGTH = 2048
MAX_LEARNING_GOALS = 10
LEARNING_GOAL_MAX_LENGTH = 100

# Allowed updatable fields
ALLOWED_UPDATE_FIELDS = {"display_name", "bio", "avatar_url", "learning_goals"}


def _parse_request_body(request: Any) -> Tuple[Optional[dict], Optional[str]]:
    """
    Parses the JSON body from the request.

    Returns (body_dict, error_message).
    """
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


def validate_profile_update(request: Any) -> Dict:
    """
    Validates the PUT /profile request body.

    Returns:
        {
            "valid": bool,
            "errors": List[str],
            "data": dict (cleaned, safe fields only)
        }
    """
    body, parse_error = _parse_request_body(request)
    if parse_error:
        return {"valid": False, "errors": [parse_error], "data": {}}

    errors: List[str] = []
    cleaned: Dict = {}

    # Validate display_name
    if "display_name" in body:
        display_name = body["display_name"]
        if not isinstance(display_name, str) or not display_name.strip():
            errors.append("'display_name' must be a non-empty string")
        elif len(display_name.strip()) > DISPLAY_NAME_MAX_LENGTH:
            errors.append(f"'display_name' must be at most {DISPLAY_NAME_MAX_LENGTH} characters")
        else:
            cleaned["display_name"] = display_name.strip()

    # Validate bio
    if "bio" in body:
        bio = body["bio"]
        if not isinstance(bio, str):
            errors.append("'bio' must be a string")
        elif len(bio) > BIO_MAX_LENGTH:
            errors.append(f"'bio' must be at most {BIO_MAX_LENGTH} characters")
        else:
            cleaned["bio"] = bio.strip()

    # Validate avatar_url
    if "avatar_url" in body:
        avatar_url = body["avatar_url"]
        if not isinstance(avatar_url, str):
            errors.append("'avatar_url' must be a string")
        elif avatar_url and not (avatar_url.startswith("http://") or avatar_url.startswith("https://")):
            errors.append("'avatar_url' must be a valid http/https URL")
        elif len(avatar_url) > AVATAR_URL_MAX_LENGTH:
            errors.append(f"'avatar_url' must be at most {AVATAR_URL_MAX_LENGTH} characters")
        else:
            cleaned["avatar_url"] = avatar_url.strip()

    # Validate learning_goals
    if "learning_goals" in body:
        goals = body["learning_goals"]
        if not isinstance(goals, list):
            errors.append("'learning_goals' must be a list of strings")
        elif len(goals) > MAX_LEARNING_GOALS:
            errors.append(f"'learning_goals' can contain at most {MAX_LEARNING_GOALS} items")
        else:
            sanitized_goals = []
            for i, goal in enumerate(goals):
                if not isinstance(goal, str) or not goal.strip():
                    errors.append(f"'learning_goals[{i}]' must be a non-empty string")
                elif len(goal.strip()) > LEARNING_GOAL_MAX_LENGTH:
                    errors.append(
                        f"'learning_goals[{i}]' must be at most {LEARNING_GOAL_MAX_LENGTH} characters"
                    )
                else:
                    sanitized_goals.append(goal.strip())
            if not errors:
                cleaned["learning_goals"] = sanitized_goals

    # Reject unknown / disallowed fields
    unknown_fields = set(body.keys()) - ALLOWED_UPDATE_FIELDS
    if unknown_fields:
        errors.append(f"Unknown or non-updatable field(s): {', '.join(sorted(unknown_fields))}")

    # At least one valid field must be provided
    if not errors and not cleaned:
        errors.append(
            f"Request body must contain at least one updatable field: "
            f"{', '.join(sorted(ALLOWED_UPDATE_FIELDS))}"
        )

    return {
        "valid": len(errors) == 0,
        "errors": errors,
        "data": cleaned
    }
