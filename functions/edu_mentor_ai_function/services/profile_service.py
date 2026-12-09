"""
Profile Service — Business logic for user profile management.

Handles:
  - Fetching a user's profile from DataStore (auto-creates if first time)
  - Updating profile fields and persisting changes

Uses DataStore CRUD helpers from datastore_service.py.
"""

from datetime import datetime, timezone
from typing import Any, Dict, Optional
from models.user_profile import UserProfile
from services.datastore_service import query_by_column, insert_row, update_row
from config.constants import DATASTORE_TABLE_USER_PROFILES
from utils.logger import get_logger

logger = get_logger("ProfileService")


def _now_iso() -> str:
    """Returns current UTC time as ISO 8601 string."""
    return datetime.now(timezone.utc).isoformat()


def get_user_profile(app: Any, catalyst_user_id: str, user_info: Dict) -> UserProfile:
    """
    Retrieves an existing user profile from DataStore.
    If no profile exists yet (first login), auto-creates one.

    Args:
        app: Initialized CatalystApp instance
        catalyst_user_id: Catalyst user identifier string
        user_info: Dict from auth_guard containing email, first_name, last_name

    Returns:
        UserProfile instance
    """
    logger.info(f"Fetching profile for user_id: {catalyst_user_id}")

    rows = query_by_column(
        app=app,
        table_name=DATASTORE_TABLE_USER_PROFILES,
        column_name="catalyst_user_id",
        column_value=catalyst_user_id
    )

    if rows:
        logger.info(f"Profile found for user_id: {catalyst_user_id}")
        return UserProfile.from_datastore_row(rows[0])

    # First-time user: bootstrap profile from Catalyst identity
    logger.info(f"No profile found — creating default profile for user_id: {catalyst_user_id}")
    display_name = f"{user_info.get('first_name', '')} {user_info.get('last_name', '')}".strip()
    if not display_name:
        display_name = user_info.get("email", "EduMentor User").split("@")[0]

    new_profile = UserProfile(
        catalyst_user_id=catalyst_user_id,
        display_name=display_name,
        email=user_info.get("email", ""),
        bio="",
        avatar_url="",
        learning_goals=[],
        streak_days=0,
        total_points=0
    )

    inserted = insert_row(
        app=app,
        table_name=DATASTORE_TABLE_USER_PROFILES,
        row_data=new_profile.to_datastore_row()
    )

    if inserted:
        new_profile.row_id = str(inserted.get("ROWID", ""))

    return new_profile


def update_user_profile(
    app: Any,
    catalyst_user_id: str,
    update_fields: Dict
) -> Optional[UserProfile]:
    """
    Updates an existing user profile in DataStore.

    Args:
        app: Initialized CatalystApp instance
        catalyst_user_id: Catalyst user identifier string
        update_fields: Dict of validated fields to update

    Returns:
        Updated UserProfile instance, or None if profile not found
    """
    import json

    logger.info(f"Updating profile for user_id: {catalyst_user_id}")

    rows = query_by_column(
        app=app,
        table_name=DATASTORE_TABLE_USER_PROFILES,
        column_name="catalyst_user_id",
        column_value=catalyst_user_id
    )

    if not rows:
        logger.warning(f"Profile not found for user_id: {catalyst_user_id} — cannot update")
        return None

    existing_row = rows[0]
    row_id = str(existing_row.get("ROWID", ""))

    # Build DataStore-safe update payload
    datastore_update: Dict = {"updated_at": _now_iso()}

    if "display_name" in update_fields:
        datastore_update["display_name"] = update_fields["display_name"]
    if "bio" in update_fields:
        datastore_update["bio"] = update_fields["bio"]
    if "avatar_url" in update_fields:
        datastore_update["avatar_url"] = update_fields["avatar_url"]
    if "learning_goals" in update_fields:
        datastore_update["learning_goals"] = json.dumps(update_fields["learning_goals"])

    update_row(
        app=app,
        table_name=DATASTORE_TABLE_USER_PROFILES,
        row_id=row_id,
        update_data=datastore_update
    )

    # Merge changes onto existing row and return updated model
    merged_row = {**existing_row, **datastore_update}
    updated_profile = UserProfile.from_datastore_row(merged_row)
    logger.info(f"Profile updated successfully for user_id: {catalyst_user_id}")
    return updated_profile
