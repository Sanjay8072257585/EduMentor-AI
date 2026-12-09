"""
Profile Controller — Handles GET /profile and PUT /profile requests.

Responsibilities:
  - Run authentication guard on every request
  - Delegate business logic to profile_service
  - Run validation on PUT body via profile_validator
  - Return consistent JSON responses
"""

from typing import Any
from utils.catalyst_helper import get_catalyst_app
from middleware.auth_guard import require_auth
from services.profile_service import get_user_profile, update_user_profile
from validators.profile_validator import validate_profile_update
from utils.response_formatter import success_response, error_response
from utils.logger import get_logger
from config.constants import (
    HTTP_200_OK,
    HTTP_400_BAD_REQUEST,
    HTTP_404_NOT_FOUND,
    HTTP_500_INTERNAL_SERVER_ERROR
)

logger = get_logger("ProfileController")


def handle_get_profile(request: Any, response: Any) -> Any:
    """
    Handler for GET /profile

    Flow:
      1. Validate Bearer token via require_auth()
      2. Fetch (or auto-create) profile from DataStore
      3. Return profile as JSON
    """
    # 1. Authentication guard
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    try:
        app = get_catalyst_app(request)
        profile = get_user_profile(app, catalyst_user_id, user)

        logger.info(f"GET /profile success for user_id: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=profile.to_dict(),
            message="Profile fetched successfully",
            status_code=HTTP_200_OK
        )

    except Exception as e:
        logger.error(f"GET /profile error for user_id {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to fetch profile. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )


def handle_put_profile(request: Any, response: Any) -> Any:
    """
    Handler for PUT /profile

    Flow:
      1. Validate Bearer token via require_auth()
      2. Validate and sanitize request body via profile_validator
      3. Update profile in DataStore via profile_service
      4. Return updated profile as JSON
    """
    # 1. Authentication guard
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    # 2. Validate request body
    validation = validate_profile_update(request)
    if not validation["valid"]:
        logger.warning(
            f"PUT /profile validation failed for user_id {catalyst_user_id}: {validation['errors']}"
        )
        return error_response(
            response_obj=response,
            message="Validation failed",
            error_details=validation["errors"],
            status_code=HTTP_400_BAD_REQUEST
        )

    try:
        app = get_catalyst_app(request)
        updated_profile = update_user_profile(
            app=app,
            catalyst_user_id=catalyst_user_id,
            update_fields=validation["data"]
        )

        if not updated_profile:
            return error_response(
                response_obj=response,
                message="Profile not found. Please ensure you have an existing profile.",
                status_code=HTTP_404_NOT_FOUND
            )

        logger.info(f"PUT /profile success for user_id: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=updated_profile.to_dict(),
            message="Profile updated successfully",
            status_code=HTTP_200_OK
        )

    except Exception as e:
        logger.error(f"PUT /profile error for user_id {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to update profile. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
