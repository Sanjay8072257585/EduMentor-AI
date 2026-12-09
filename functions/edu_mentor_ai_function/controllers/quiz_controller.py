"""
Quiz Controller — Handler for POST /quiz endpoint.

Responsibilities:
  1. Run authentication guard (require_auth)
  2. Validate request body (quiz_validator)
  3. Delegate to quiz_service.generate_quiz()
  4. Return standardized JSON response
"""

from typing import Any
from utils.catalyst_helper import get_catalyst_app
from middleware.auth_guard import require_auth
from validators.quiz_validator import validate_quiz_request
from services.quiz_service import generate_quiz
from utils.response_formatter import success_response, error_response
from utils.logger import get_logger
from config.constants import (
    HTTP_200_OK,
    HTTP_400_BAD_REQUEST,
    HTTP_500_INTERNAL_SERVER_ERROR
)

logger = get_logger("QuizController")


def handle_post_quiz(request: Any, response: Any) -> Any:
    """
    Handler for POST /quiz

    Flow:
      1. Validate Bearer token via require_auth()
      2. Validate + sanitize request body via validate_quiz_request()
      3. Generate quiz via quiz_service.generate_quiz()
      4. Return structured quiz JSON response
    """
    # 1. Authentication guard
    auth = require_auth(request, response)
    if auth["error"]:
        return auth["response"]

    user = auth["user"]
    catalyst_user_id = user["user_id"]

    # 2. Validate request body
    validation = validate_quiz_request(request)
    if not validation["valid"]:
        logger.warning(
            f"POST /quiz validation failed for user {catalyst_user_id}: {validation['errors']}"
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

        quiz = generate_quiz(
            app=app,
            catalyst_user_id=catalyst_user_id,
            topic=data["topic"],
            question_count=data["question_count"],
            difficulty=data["difficulty"]
        )

        logger.info(f"POST /quiz success for user: {catalyst_user_id} | topic: '{data['topic']}'")
        return success_response(
            response_obj=response,
            data=quiz,
            message="Quiz generated successfully",
            status_code=HTTP_200_OK
        )

    except ValueError as e:
        # AI response parsing failure
        logger.error(f"Quiz parse error for user {catalyst_user_id}: {e}")
        return error_response(
            response_obj=response,
            message="AI generated an invalid quiz response. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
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
        logger.error(f"POST /quiz error for user {catalyst_user_id}: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Failed to generate quiz. Please try again.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )
