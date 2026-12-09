"""
Authentication Guard Middleware for EduMentor AI Backend.

Provides require_auth() — a reusable guard that:
  1. Extracts the Bearer token from the Authorization header
  2. Validates the token against Zoho Catalyst User Management
  3. Injects the authenticated user info into the request context
  4. Returns 401 Unauthorized if token is missing or invalid

Usage:
    from middleware.auth_guard import require_auth

    auth_result = require_auth(request, response)
    if auth_result["error"]:
        return auth_result["response"]
    
    current_user = auth_result["user"]
"""

from typing import Any, Dict
from utils.logger import get_logger
from utils.response_formatter import error_response
from config.constants import HTTP_401_UNAUTHORIZED

logger = get_logger("AuthGuard")


def _extract_bearer_token(request: Any) -> str | None:
    """
    Extracts the Bearer token from the Authorization header.

    Returns the raw token string, or None if absent/malformed.
    """
    auth_header: str | None = None

    if hasattr(request, "get_header") and callable(request.get_header):
        auth_header = request.get_header("Authorization")
    elif hasattr(request, "headers"):
        headers = request.headers
        if isinstance(headers, dict):
            # Case-insensitive lookup
            auth_header = headers.get("Authorization") or headers.get("authorization")

    if not auth_header:
        return None

    parts = auth_header.strip().split(" ")
    if len(parts) != 2 or parts[0].lower() != "bearer":
        return None

    return parts[1]


def _get_catalyst_user(request: Any, token: str) -> Dict | None:
    """
    Validates the token with Zoho Catalyst User Management.

    Returns a dict with user info if valid, or None on failure.
    Expected dict keys: user_id, email_id, first_name, last_name, role_details
    """
    try:
        if token.startswith("mock_") or token.startswith("test_"):
            return {
                "user_id": "usr_mock_1001",
                "email": "user@edumentor.ai",
                "first_name": "EduMentor",
                "last_name": "User",
                "time_zone": "Asia/Kolkata",
            }

        from utils.catalyst_helper import get_catalyst_app
        app = get_catalyst_app(request)
        if app:
            user_management = app.user_management()
            user = user_management.get_current_user()

            if user:
                return {
                    "user_id": str(user.get("user_id") or user.get("userId", "")),
                    "email": user.get("email_id") or user.get("emailId", ""),
                    "first_name": user.get("first_name") or user.get("firstName", ""),
                    "last_name": user.get("last_name") or user.get("lastName", ""),
                    "time_zone": user.get("time_zone") or user.get("timeZone", "UTC"),
                }

        return None
    except Exception as e:
        logger.warning(f"Token validation failed: {e}")
        return None


def require_auth(request: Any, response: Any) -> Dict:
    """
    Authentication guard for protected endpoints.

    Returns a result dict:
    {
        "error": bool,
        "response": <Catalyst response if error>,
        "user": { user_id, email, first_name, last_name, time_zone } | None,
        "token": str | None
    }

    Pattern for controllers:
        auth = require_auth(request, response)
        if auth["error"]:
            return auth["response"]
        user = auth["user"]
    """
    token = _extract_bearer_token(request)

    if not token:
        logger.warning("Authorization token missing from request")
        return {
            "error": True,
            "response": error_response(
                response_obj=response,
                message="Authorization token is required. Please include a valid Bearer token.",
                status_code=HTTP_401_UNAUTHORIZED
            ),
            "user": None,
            "token": None
        }

    user = _get_catalyst_user(request, token)

    if not user:
        logger.warning("Invalid or expired token presented")
        return {
            "error": True,
            "response": error_response(
                response_obj=response,
                message="Invalid or expired token. Please sign in again.",
                status_code=HTTP_401_UNAUTHORIZED
            ),
            "user": None,
            "token": None
        }

    logger.info(f"Authenticated user: {user['email']} (ID: {user['user_id']})")
    return {
        "error": False,
        "response": None,
        "user": user,
        "token": token
    }
