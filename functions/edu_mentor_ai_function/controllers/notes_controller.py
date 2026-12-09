"""
Notes Controller — Handler for POST /notes endpoint.
"""

from typing import Any
from utils.catalyst_helper import get_catalyst_app
from middleware.auth_guard import require_auth
from validators.notes_validator import validate_notes_request
from services.notes_service import generate_notes
from utils.response_formatter import success_response, error_response
from utils.logger import get_logger
from config.constants import (
    HTTP_200_OK,
    HTTP_400_BAD_REQUEST,
    HTTP_500_INTERNAL_SERVER_ERROR
)

logger = get_logger("NotesController")


def handle_post_notes(request: Any, response: Any) -> Any:
    """
    Handler for POST /notes
    """
    # 1. Authentication guard
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    # 2. Validate request body
    validation = validate_notes_request(request)
    if not validation["valid"]:
        logger.warning(
            f"POST /notes validation failed for user {catalyst_user_id}: {validation['errors']}"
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

        notes = generate_notes(
            app=app,
            catalyst_user_id=catalyst_user_id,
            topic=data["topic"]
        )

        logger.info(f"POST /notes success for user: {catalyst_user_id} | topic: '{data['topic']}'")
        return success_response(
            response_obj=response,
            data=notes,
            message="Notes generated successfully",
            status_code=HTTP_200_OK
        )

    except ValueError as e:
        logger.error(f"Notes parse error for user {catalyst_user_id}: {e}")
        return error_response(
            response_obj=response,
            message="AI generated an invalid notes response. Please try again.",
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
        logger.error(f"POST /notes error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to generate notes. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
