"""
Chat Service — Core AI chat business logic.

Responsibilities:
  1. Build the OpenAI messages array (system prompt + conversation history + new message)
  2. Call OpenAI Chat Completions API
  3. Persist the exchange (user message + AI reply) to DataStore ChatHistory table
  4. Return the AI reply dict in the shape the frontend expects

Uses:
  - utils/openai_client.py  → OpenAI client
  - prompts/chat_prompt.py  → EduMentor system prompt
  - services/datastore_service.py → DataStore persistence
"""

import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List
from utils.openai_client import get_openai_client
from prompts.chat_prompt import get_chat_system_prompt
from services.datastore_service import insert_row
from config.constants import (
    DATASTORE_TABLE_CHAT_HISTORY,
    OPENAI_MAX_TOKENS_CHAT,
    OPENAI_TEMPERATURE_CHAT
)
from utils.logger import get_logger

logger = get_logger("ChatService")


def _build_openai_messages(
    history: List[Dict],
    user_message: str
) -> List[Dict]:
    """
    Constructs the messages array for OpenAI Chat Completions.

    Converts frontend history format {sender, text} to OpenAI format {role, content}.
    - sender "user"  → role "user"
    - sender "ai" / "assistant" → role "assistant"

    Args:
        history: Validated history list from chat_validator
        user_message: The current user message string

    Returns:
        List of OpenAI message dicts
    """
    messages = [
        {"role": "system", "content": get_chat_system_prompt()}
    ]

    for item in history:
        sender = item.get("sender", "user")
        role = "assistant" if sender in ("ai", "assistant") else "user"
        messages.append({"role": role, "content": item.get("text", "")})

    # Append the current user message last
    messages.append({"role": "user", "content": user_message})
    return messages


def _persist_exchange(
    app: Any,
    catalyst_user_id: str,
    session_id: str,
    user_message: str,
    ai_reply: str,
    model: str
) -> None:
    """
    Persists the user message and AI reply as two rows in ChatHistory DataStore.
    Errors here are non-fatal — logged but do not interrupt the response.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        session_id: UUID for grouping the conversation
        user_message: The user's input text
        ai_reply: The AI-generated reply text
        model: OpenAI model identifier used
    """
    timestamp = datetime.now(timezone.utc).isoformat()
    try:
        insert_row(app, DATASTORE_TABLE_CHAT_HISTORY, {
            "catalyst_user_id": catalyst_user_id,
            "session_id": session_id,
            "role": "user",
            "content": user_message,
            "model": model,
            "timestamp": timestamp
        })
        insert_row(app, DATASTORE_TABLE_CHAT_HISTORY, {
            "catalyst_user_id": catalyst_user_id,
            "session_id": session_id,
            "role": "assistant",
            "content": ai_reply,
            "model": model,
            "timestamp": timestamp
        })
        logger.info(f"Chat exchange persisted to DataStore for user: {catalyst_user_id}")
    except Exception as e:
        logger.warning(f"Non-fatal: Failed to persist chat history to DataStore: {e}")


def _format_timestamp() -> str:
    """Returns current local time formatted as frontend expects: e.g. '07:30 PM'"""
    now = datetime.now()
    return now.strftime("%I:%M %p").lstrip("0")


def call_ai_chat(
    app: Any,
    catalyst_user_id: str,
    message: str,
    history: List[Dict],
    model: str,
    display_model: str,
    session_id: str = None
) -> Dict:
    """
    Main AI chat function: calls OpenAI and persists the result.

    Args:
        app: CatalystApp instance
        catalyst_user_id: Authenticated user ID
        message: Current user message
        history: Validated conversation history
        model: Resolved OpenAI model ID (e.g., "gpt-4o")
        display_model: Frontend display name (e.g., "GPT-4o EduMentor Pro")
        session_id: Optional UUID for conversation grouping

    Returns:
        Dict matching the frontend message shape:
        {
            "id": str,
            "sender": "ai",
            "model": str,
            "text": str,
            "timestamp": str
        }

    Raises:
        Exception: Propagated to controller for 500 error handling
    """
    if not session_id:
        session_id = str(uuid.uuid4())

    logger.info(
        f"AI chat request | user: {catalyst_user_id} | model: {model} | "
        f"history_len: {len(history)} | msg_len: {len(message)}"
    )

    # Build messages array for OpenAI
    openai_messages = _build_openai_messages(history, message)

    # Call OpenAI Chat Completions
    client = get_openai_client()
    completion = client.chat.completions.create(
        model=model,
        messages=openai_messages,
        max_tokens=OPENAI_MAX_TOKENS_CHAT,
        temperature=OPENAI_TEMPERATURE_CHAT
    )

    ai_text = completion.choices[0].message.content.strip()
    msg_id = f"msg_{int(datetime.now(timezone.utc).timestamp() * 1000)}"

    logger.info(
        f"OpenAI response received | model: {model} | "
        f"tokens_used: {completion.usage.total_tokens if completion.usage else 'N/A'}"
    )

    # Persist exchange to DataStore (non-blocking — errors are non-fatal)
    _persist_exchange(
        app=app,
        catalyst_user_id=catalyst_user_id,
        session_id=session_id,
        user_message=message,
        ai_reply=ai_text,
        model=model
    )

    return {
        "id": msg_id,
        "sender": "ai",
        "model": display_model,
        "text": ai_text,
        "timestamp": _format_timestamp()
    }
