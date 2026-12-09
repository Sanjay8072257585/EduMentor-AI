"""
Response Formatter utility to generate consistent API JSON responses.
"""

import json
from typing import Any, Optional, Dict
from config.constants import STATUS_SUCCESS, STATUS_ERROR, HTTP_200_OK, HTTP_500_INTERNAL_SERVER_ERROR


def format_response(
    response_obj: Any,
    status_code: int,
    payload: Dict[str, Any]
) -> Any:
    """
    Sets response headers, status code, and sends JSON payload.
    Supports Catalyst BasicIO response objects, WSGI/ASGI, and test objects.
    """
    json_str = json.dumps(payload, indent=2)

    # Set Content-Type header safely
    if hasattr(response_obj, "set_header") and callable(response_obj.set_header):
        try:
            response_obj.set_header("Content-Type", "application/json")
        except Exception:
            pass
    elif hasattr(response_obj, "headers") and isinstance(response_obj.headers, dict):
        response_obj.headers["Content-Type"] = "application/json"

    # Set Status Code safely
    if hasattr(response_obj, "set_status_code") and callable(response_obj.set_status_code):
        try:
            response_obj.set_status_code(status_code)
        except Exception:
            pass
    elif hasattr(response_obj, "status_code"):
        try:
            response_obj.status_code = status_code
        except Exception:
            pass

    # Send / Write response body safely
    if hasattr(response_obj, "write") and callable(response_obj.write):
        try:
            response_obj.write(json_str)
            return response_obj
        except Exception:
            pass

    if hasattr(response_obj, "send") and callable(response_obj.send):
        try:
            return response_obj.send(json_str)
        except Exception:
            pass

    return response_obj


def success_response(
    response_obj: Any,
    data: Optional[Any] = None,
    message: str = "Operation successful",
    status_code: int = HTTP_200_OK
) -> Any:
    """
    Generates a standardized success JSON response.
    """
    payload = {
        "status": STATUS_SUCCESS,
        "message": message
    }
    if data is not None:
        payload["data"] = data
        
    return format_response(response_obj, status_code, payload)


def error_response(
    response_obj: Any,
    message: str = "An internal server error occurred",
    error_details: Optional[Any] = None,
    status_code: int = HTTP_500_INTERNAL_SERVER_ERROR
) -> Any:
    """
    Generates a standardized error JSON response.
    """
    payload = {
        "status": STATUS_ERROR,
        "message": message
    }
    if error_details is not None:
        payload["error_details"] = error_details
        
    return format_response(response_obj, status_code, payload)
