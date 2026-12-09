"""
Catalyst Helper Utility
Provides safe initialization and access to the Zoho Catalyst App SDK instance.
"""

from typing import Any
from utils.logger import get_logger

logger = get_logger("CatalystHelper")


def get_catalyst_app(request: Any = None) -> Any:
    """
    Safely initializes and returns the CatalystApp instance from request context.
    Returns None if zcatalyst_sdk is unavailable or fails initialization.
    """
    try:
        import zcatalyst_sdk
        if request is not None:
            return zcatalyst_sdk.initialize(req=request)
        else:
            return zcatalyst_sdk.get_app()
    except Exception as e:
        logger.warning(f"Catalyst SDK initialization notice: {e}")
        return None
