"""
Progress Controller — Handlers for GET /dashboard, GET /leaderboard, GET /achievements.

All three endpoints require authentication via require_auth().
"""

from typing import Any
from utils.catalyst_helper import get_catalyst_app
from middleware.auth_guard import require_auth
from services.progress_service import get_dashboard_data, get_leaderboard, get_achievements
from utils.response_formatter import success_response, error_response
from utils.logger import get_logger
from config.constants import (
    HTTP_200_OK,
    HTTP_500_INTERNAL_SERVER_ERROR
)

logger = get_logger("ProgressController")


def handle_get_dashboard(request: Any, response: Any) -> Any:
    """
    Handler for GET /dashboard

    Returns the full dashboard payload:
    { user, stats, recentActivities, leaderboard, achievements, goals }
    """
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    try:
        app = get_catalyst_app(request)

        dashboard = get_dashboard_data(
            app=app,
            catalyst_user_id=catalyst_user_id,
            user_info=user
        )

        logger.info(f"GET /dashboard success for user: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=dashboard,
            message="Dashboard data retrieved successfully",
            status_code=HTTP_200_OK
        )

    except Exception as e:
        logger.error(f"GET /dashboard error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to load dashboard data. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )


def handle_get_leaderboard(request: Any, response: Any) -> Any:
    """
    Handler for GET /leaderboard

    Returns global student rankings sorted by XP.
    """
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    try:
        app = get_catalyst_app(request)

        user_name = user.get("name") or user.get("email", "").split("@")[0]
        leaderboard = get_leaderboard(app, catalyst_user_id, user_name)

        logger.info(f"GET /leaderboard success for user: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=leaderboard,
            message="Leaderboard retrieved successfully",
            status_code=HTTP_200_OK
        )

    except Exception as e:
        logger.error(f"GET /leaderboard error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to load leaderboard. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )


def handle_get_achievements(request: Any, response: Any) -> Any:
    """
    Handler for GET /achievements

    Returns all badge achievements (unlocked and locked) for the authenticated user.
    """
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    try:
        achievements = get_achievements(catalyst_user_id)

        logger.info(f"GET /achievements success for user: {catalyst_user_id}")
        return success_response(
            response_obj=response,
            data=achievements,
            message="Achievements retrieved successfully",
            status_code=HTTP_200_OK
        )

    except Exception as e:
        logger.error(f"GET /achievements error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to load achievements. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
