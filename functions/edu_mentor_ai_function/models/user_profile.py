"""
UserProfile Data Model for EduMentor AI Backend.

Represents the persisted profile of an authenticated user
in the Catalyst DataStore 'UserProfiles' table.
"""

import json
from dataclasses import dataclass, field, asdict
from typing import List, Optional
from datetime import datetime, timezone


@dataclass
class UserProfile:
    """
    Typed data model for a user's profile record.

    Maps 1:1 to rows in the Catalyst DataStore 'UserProfiles' table.
    """
    catalyst_user_id: str
    display_name: str
    email: str
    bio: str = ""
    avatar_url: str = ""
    learning_goals: List[str] = field(default_factory=list)
    streak_days: int = 0
    total_points: int = 0
    created_at: str = ""
    updated_at: str = ""

    # Internal DataStore row ID (populated after insert/fetch)
    row_id: Optional[str] = field(default=None, repr=False)

    def __post_init__(self):
        """Set timestamps if not already provided."""
        now = datetime.now(timezone.utc).isoformat()
        if not self.created_at:
            self.created_at = now
        if not self.updated_at:
            self.updated_at = now

    def to_dict(self) -> dict:
        """
        Serializes the profile to a plain dict for JSON responses.
        Excludes internal row_id from public output.
        """
        d = asdict(self)
        d.pop("row_id", None)
        return d

    def to_datastore_row(self) -> dict:
        """
        Serializes to a flat dict for Catalyst DataStore storage.
        Lists are JSON-encoded to strings for compatibility.
        """
        return {
            "catalyst_user_id": self.catalyst_user_id,
            "display_name": self.display_name,
            "email": self.email,
            "bio": self.bio,
            "avatar_url": self.avatar_url,
            "learning_goals": json.dumps(self.learning_goals),
            "streak_days": self.streak_days,
            "total_points": self.total_points,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    @classmethod
    def from_datastore_row(cls, row: dict) -> "UserProfile":
        """
        Deserializes a Catalyst DataStore row dict back into a UserProfile.
        Handles JSON-encoded list fields automatically.
        """
        raw_goals = row.get("learning_goals", "[]")
        if isinstance(raw_goals, str):
            try:
                learning_goals = json.loads(raw_goals)
            except (json.JSONDecodeError, TypeError):
                learning_goals = []
        else:
            learning_goals = raw_goals or []

        return cls(
            catalyst_user_id=str(row.get("catalyst_user_id", "")),
            display_name=str(row.get("display_name", "")),
            email=str(row.get("email", "")),
            bio=str(row.get("bio", "")),
            avatar_url=str(row.get("avatar_url", "")),
            learning_goals=learning_goals,
            streak_days=int(row.get("streak_days", 0)),
            total_points=int(row.get("total_points", 0)),
            created_at=str(row.get("created_at", "")),
            updated_at=str(row.get("updated_at", "")),
            row_id=str(row.get("ROWID", "")) or None,
        )
