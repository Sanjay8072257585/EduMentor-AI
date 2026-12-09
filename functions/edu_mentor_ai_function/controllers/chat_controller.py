"""
Chat Controller — Handler for POST /chat endpoint.

Responsibilities:
  1. Run authentication guard (require_auth)
  2. Validate request body (chat_validator)
  3. Delegate to chat_service.call_ai_chat()
  4. Return standardized JSON response
"""

from typing import Any
from utils.catalyst_helper import get_catalyst_app
from middleware.auth_guard import require_auth
from validators.chat_validator import validate_chat_request
from services.chat_service import call_ai_chat
from utils.response_formatter import success_response, error_response
from utils.logger import get_logger
from config.constants import (
    HTTP_200_OK,
    HTTP_400_BAD_REQUEST,
    HTTP_500_INTERNAL_SERVER_ERROR
)

logger = get_logger("ChatController")


def handle_post_chat(request: Any, response: Any) -> Any:
    """
    Handler for POST /chat

    Flow:
      1. Validate Bearer token via require_auth()
      2. Validate + sanitize request body via validate_chat_request()
      3. Call OpenAI GPT-4o via call_ai_chat()
      4. Return AI reply as JSON
    """
    # 1. Authentication guard
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    # 2. Validate request body
    validation = validate_chat_request(request)
    if not validation["valid"]:
        logger.warning(
            f"POST /chat validation failed for user {catalyst_user_id}: {validation['errors']}"
        )
        return error_response(
            response_obj=response,
            message="Validation failed",
            error_details=validation["errors"],
            status_code=HTTP_400_BAD_REQUEST
        )

    data = validation["data"]

    try:
        app = get_catalyst_app(request)

        ai_reply = call_ai_chat(
            app=app,
            catalyst_user_id=catalyst_user_id,
            message=data["message"],
            history=data["history"],
            model=data["model"],
            display_model=data["display_model"]
        )

        logger.info(f"POST /chat success for user: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=ai_reply,
            message="AI response generated",
            status_code=HTTP_200_OK
        )

    except EnvironmentError as e:
        # OPENAI_API_KEY not configured
        logger.error(f"OpenAI environment config error: {e}")
        return error_response(
            response_obj=response,
            message="AI service is not configured. Please contact the administrator.",
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
    except Exception as e:
        logger.error(f"POST /chat error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to generate AI response. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
