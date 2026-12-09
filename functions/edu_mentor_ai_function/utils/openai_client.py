"""
OpenAI Client Factory — Reusable, singleton-style OpenAI client.

Reads OPENAI_API_KEY from environment variables (never hardcoded).
All AI features (chat, quiz, notes, resume, career, interview) import
get_openai_client() from here — a single source of truth.

Environment Variable Required:
    OPENAI_API_KEY — set in Catalyst Console → Functions → Environment Variables

Usage:
    from utils.openai_client import get_openai_client

    client = get_openai_client()
    response = client.chat.completions.create(...)
"""

import os
from typing import Optional
from utils.logger import get_logger

logger = get_logger("OpenAIClient")

# Module-level cache — initialized once per function cold start
_openai_client = None


def get_openai_client():
    """
    Returns a cached OpenAI client instance.

    Raises:
        EnvironmentError: If OPENAI_API_KEY is not set in environment
        ImportError: If the openai package is not installed

    Returns:
        openai.OpenAI client instance
    """
    global _openai_client

    if _openai_client is not None:
        return _openai_client

    try:
        from openai import OpenAI
    except ImportError:
        logger.error("openai package not installed. Add 'openai>=1.0.0' to requirements.txt")
        raise ImportError(
            "openai package is required. Ensure 'openai>=1.0.0' is in requirements.txt"
        )

    api_key: Optional[str] = os.environ.get("OPENAI_API_KEY")

    if not api_key:
        logger.error("OPENAI_API_KEY environment variable is not set")
        raise EnvironmentError(
            "OPENAI_API_KEY is not configured. "
            "Set it in Catalyst Console -> Functions -> edu_mentor_ai_function -> Environment Variables."
        )

    _openai_client = OpenAI(api_key=api_key)
    logger.info("OpenAI client initialized successfully")
    return _openai_client


def reset_client() -> None:
    """
    Resets the cached client (useful for testing / key rotation).
    """
    global _openai_client
    _openai_client = None
    logger.info("OpenAI client cache reset")
