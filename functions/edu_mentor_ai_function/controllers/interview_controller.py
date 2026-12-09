"""
Interview Controller — Handler for POST /interview endpoint.
"""

from typing import Any
from utils.catalyst_helper import get_catalyst_app
from middleware.auth_guard import require_auth
from validators.interview_validator import validate_interview_request
from services.interview_service import evaluate_interview
from utils.response_formatter import success_response, error_response
from utils.logger import get_logger
from config.constants import (
    HTTP_200_OK,
    HTTP_400_BAD_REQUEST,
    HTTP_500_INTERNAL_SERVER_ERROR
)

logger = get_logger("InterviewController")


def handle_post_interview(request: Any, response: Any) -> Any:
    """
    Handler for POST /interview
    """
    # 1. Authentication guard
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    # 2. Validate request body
    validation = validate_interview_request(request)
    if not validation["valid"]:
        logger.warning(
            f"POST /interview validation failed for user {catalyst_user_id}: {validation['errors']}"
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

        evaluation = evaluate_interview(
            app=app,
            catalyst_user_id=catalyst_user_id,
            question=data["question"],
            answer=data["answer"]
        )

        logger.info(f"POST /interview success for user: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=evaluation,
            message="Interview evaluation completed successfully",
            status_code=HTTP_200_OK
        )

    except ValueError as e:
        logger.error(f"Interview parse error for user {catalyst_user_id}: {e}")
        return error_response(
            response_obj=response,
            message="AI generated an invalid interview response. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
    except EnvironmentError as e:
        logger.error(f"OpenAI environment config error: {e}")
        return error_response(
            response_obj=response,
            message="AI service is not configured. Please contact the administrator.",
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
    except Exception as e:
        logger.error(f"POST /interview error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to evaluate interview. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
