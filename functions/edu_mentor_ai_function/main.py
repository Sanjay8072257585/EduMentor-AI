"""
EduMentor AI Backend - Entry Point
Zoho Catalyst Functions (Python 3.11)

This is the sole entry point for all incoming HTTP requests.
It initializes the Catalyst SDK context and delegates all routing
to the modular router dispatcher, keeping this file lean and clean.
"""

import sys
import os

# Ensure the function root directory is in the module search path,
# so all sub-packages (config, utils, controllers, routes) can be imported.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from utils.catalyst_helper import get_catalyst_app
from routes.router import dispatch_request
from utils.logger import get_logger
from utils.response_formatter import error_response
from config.constants import HTTP_500_INTERNAL_SERVER_ERROR

logger = get_logger("Main")


def handler(request, response):
    """
    Zoho Catalyst Function entry handler.

    Responsibilities:
    - Initialize CatalystApp context
    - Delegate request routing to router.dispatch_request()
    - Catch any unexpected top-level exceptions
    """
    try:
        # Initialize Catalyst SDK context safely
        get_catalyst_app(request)
        logger.info("Catalyst SDK context initialized")

        # Delegate to modular router
        return dispatch_request(request, response)

    except Exception as e:
        logger.error(f"Unhandled exception in main handler: {e}", exc_info=True)
        return error_response(
            response_obj=response,
            message="Internal server error. Please try again later.",
            error_details=str(e),
            status_code=HTTP_500_INTERNAL_SERVER_ERROR
        )