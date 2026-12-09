"""
Router module mapping HTTP requests to corresponding controller functions.
"""

from typing import Any
from controllers.health_controller import get_root_info, get_health_status
from controllers.profile_controller import handle_get_profile, handle_put_profile
from controllers.chat_controller import handle_post_chat
from controllers.quiz_controller import handle_post_quiz
from controllers.notes_controller import handle_post_notes
from controllers.resume_controller import handle_post_resume
from controllers.career_controller import handle_post_career
from controllers.interview_controller import handle_post_interview
from controllers.progress_controller import handle_get_dashboard, handle_get_leaderboard, handle_get_achievements
from utils.response_formatter import error_response
from utils.logger import get_logger
from config.constants import HTTP_404_NOT_FOUND, HTTP_405_METHOD_NOT_ALLOWED

logger = get_logger("Router")


def extract_path(request: Any) -> str:
    """
    Safely extracts and normalizes the request URL path.
    """
    path = "/"
    if hasattr(request, "get_url_path") and callable(request.get_url_path):
        path = request.get_url_path()
    elif hasattr(request, "url_path"):
        path = str(request.url_path)
    elif hasattr(request, "path"):
        path = str(request.path)
    elif isinstance(request, dict) and "path" in request:
        path = str(request["path"])

    # Clean up Catalyst sub-path function prefixes if present
    if "/server/edu_mentor_ai_function" in path:
        path = path.replace("/server/edu_mentor_ai_function", "")

    path = path.rstrip("/")
    return path if path != "" else "/"


def extract_method(request: Any) -> str:
    """
    Safely extracts the HTTP method from request.
    """
    method = "GET"
    if hasattr(request, "get_http_method") and callable(request.get_http_method):
        method = request.get_http_method()
    elif hasattr(request, "method"):
        method = str(request.method)
    elif hasattr(request, "http_method"):
        method = str(request.http_method)
    elif isinstance(request, dict) and "method" in request:
        method = str(request["method"])
    return method.upper()


def dispatch_request(request: Any, response: Any) -> Any:
    """
    Main request router dispatcher.
    Matches route and method, delegating execution to the appropriate controller handler.
    """
    path = extract_path(request)
    method = extract_method(request)

    logger.info(f"Incoming Request: [{method}] {path}")

    # Route matching for Health & Root API
    if path == "/" or path == "/server/edu_mentor_ai_function":
        if method == "GET":
            return get_root_info(response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/'",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    elif path == "/health":
        if method == "GET":
            return get_health_status(response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/health'",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Profile API Routes
    # ------------------------------------------------------------------ #
    elif path == "/profile":
        if method == "GET":
            return handle_get_profile(request, response)
        elif method == "PUT":
            return handle_put_profile(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/profile'",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # AI Chat Route
    # ------------------------------------------------------------------ #
    elif path == "/chat":
        if method == "POST":
            return handle_post_chat(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/chat'. Use POST.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Quiz Generator Route
    # ------------------------------------------------------------------ #
    elif path == "/quiz":
        if method == "POST":
            return handle_post_quiz(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/quiz'. Use POST.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Notes Generator Route
    # ------------------------------------------------------------------ #
    elif path == "/notes":
        if method == "POST":
            return handle_post_notes(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/notes'. Use POST.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Resume Analyzer Route
    # ------------------------------------------------------------------ #
    elif path == "/resume":
        if method == "POST":
            return handle_post_resume(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/resume'. Use POST.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Career Guidance Route
    # ------------------------------------------------------------------ #
    elif path == "/career":
        if method == "POST":
            return handle_post_career(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/career'. Use POST.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Interview Preparation Route
    # ------------------------------------------------------------------ #
    elif path == "/interview":
        if method == "POST":
            return handle_post_interview(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/interview'. Use POST.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Dashboard Route
    # ------------------------------------------------------------------ #
    elif path == "/dashboard":
        if method == "GET":
            return handle_get_dashboard(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/dashboard'. Use GET.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Leaderboard Route
    # ------------------------------------------------------------------ #
    elif path == "/leaderboard":
        if method == "GET":
            return handle_get_leaderboard(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/leaderboard'. Use GET.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # ------------------------------------------------------------------ #
    # Achievements Route
    # ------------------------------------------------------------------ #
    elif path == "/achievements":
        if method == "GET":
            return handle_get_achievements(request, response)
        else:
            return error_response(
                response_obj=response,
                message=f"Method {method} not allowed for endpoint '/achievements'. Use GET.",
                status_code=HTTP_405_METHOD_NOT_ALLOWED
            )

    # 404 Not Found fallback
    logger.warning(f"Route not found: [{method}] {path}")
    return error_response(
        response_obj=response,
        message=f"Route [{method}] '{path}' not found",
        status_code=HTTP_404_NOT_FOUND
    )
