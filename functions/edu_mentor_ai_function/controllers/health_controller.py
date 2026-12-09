"""
Health Controller handling root GET / and health GET /health endpoints.
"""

from datetime import datetime, timezone
from typing import Any
from config.constants import APP_NAME, APP_VERSION, APP_DESCRIPTION, ENDPOINTS, HTTP_200_OK
from utils.response_formatter import success_response
from utils.logger import get_logger

logger = get_logger("HealthController")


def get_root_info(response_obj: Any) -> Any:
    """
    Controller for GET /
    Returns system description, API metadata, and list of supported endpoints.
    """
    logger.info("Processing GET / request")
    data = {
        "name": APP_NAME,
        "version": APP_VERSION,
        "description": APP_DESCRIPTION,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "available_endpoints": ENDPOINTS
    }
    return success_response(
        response_obj=response_obj,
        data=data,
        message="EduMentor AI Backend API is online 🚀",
        status_code=HTTP_200_OK
    )


def get_health_status(response_obj: Any) -> Any:
    """
    Controller for GET /health
    Returns service health status, runtime information, and timestamp.
    """
    logger.info("Processing GET /health request")
    data = {
        "health": "UP",
        "service": APP_NAME,
        "version": APP_VERSION,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "services_status": {
            "catalyst_function": "HEALTHY",
            "datastore": "READY",
            "openai_integration": "CONFIGURED"
        }
    }
    return success_response(
        response_obj=response_obj,
        data=data,
        message="Backend health check passed",
        status_code=HTTP_200_OK
    )
