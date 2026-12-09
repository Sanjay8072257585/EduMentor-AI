"""
DataStore Service — Generic Catalyst DataStore CRUD helpers.

Provides reusable, table-agnostic helper functions for:
  - Querying rows by column value
  - Inserting new rows
  - Updating existing rows by ROWID
  - Fetching a single row by ROWID

All functions accept a pre-initialized CatalystApp instance to avoid
re-initializing the SDK on every call.

Usage:
    from zcatalyst_sdk.catalyst_app import CatalystApp
    from services.datastore_service import query_by_column, insert_row, update_row

    app = CatalystApp(request)
    rows = query_by_column(app, "UserProfiles", "catalyst_user_id", user_id)
"""

from typing import Any, Dict, List, Optional
from utils.logger import get_logger

logger = get_logger("DatastoreService")


def _get_table(app: Any, table_name: str) -> Any:
    """
    Returns a Catalyst DataStore table reference.
    """
    datastore = app.datastore()
    return datastore.table(table_name)


def query_by_column(
    app: Any,
    table_name: str,
    column_name: str,
    column_value: Any,
    max_rows: int = 1
) -> List[Dict]:
    """
    Queries a DataStore table for rows where column_name == column_value.

    Args:
        app: Initialized CatalystApp instance
        table_name: Name of the DataStore table
        column_name: Column to filter on
        column_value: Value to match
        max_rows: Maximum number of rows to return (default 1)

    Returns:
        List of matching row dicts (may be empty)
    """
    try:
        table = _get_table(app, table_name)
        # Catalyst DataStore query syntax
        results = table.query_rows(
            f"SELECT * FROM {table_name} WHERE {column_name} = '{column_value}' LIMIT {max_rows}"
        )
        if not results:
            return []
        return results if isinstance(results, list) else [results]
    except Exception as e:
        logger.error(f"DataStore query_by_column error [{table_name}.{column_name}={column_value}]: {e}")
        return []


def insert_row(app: Any, table_name: str, row_data: Dict) -> Optional[Dict]:
    """
    Inserts a new row into the DataStore table.

    Args:
        app: Initialized CatalystApp instance
        table_name: Name of the DataStore table
        row_data: Dict mapping column names to values

    Returns:
        The inserted row dict (with ROWID) or None on failure
    """
    try:
        table = _get_table(app, table_name)
        result = table.insert_row(row_data)
        logger.info(f"Inserted row into [{table_name}]: ROWID={result.get('ROWID', 'N/A')}")
        return result
    except Exception as e:
        logger.error(f"DataStore insert_row error [{table_name}]: {e}")
        raise


def update_row(app: Any, table_name: str, row_id: str, update_data: Dict) -> Optional[Dict]:
    """
    Updates an existing row in the DataStore table by ROWID.

    Args:
        app: Initialized CatalystApp instance
        table_name: Name of the DataStore table
        row_id: The ROWID of the row to update
        update_data: Dict of column names to new values

    Returns:
        The updated row dict or None on failure
    """
    try:
        table = _get_table(app, table_name)
        update_data["ROWID"] = row_id
        result = table.update_row(update_data)
        logger.info(f"Updated row in [{table_name}]: ROWID={row_id}")
        return result
    except Exception as e:
        logger.error(f"DataStore update_row error [{table_name}, ROWID={row_id}]: {e}")
        raise


def get_row_by_id(app: Any, table_name: str, row_id: str) -> Optional[Dict]:
    """
    Fetches a single row from the DataStore table by ROWID.

    Args:
        app: Initialized CatalystApp instance
        table_name: Name of the DataStore table
        row_id: The ROWID to fetch

    Returns:
        Row dict or None if not found
    """
    try:
        table = _get_table(app, table_name)
        result = table.get_row(row_id)
        return result
    except Exception as e:
        logger.error(f"DataStore get_row_by_id error [{table_name}, ROWID={row_id}]: {e}")
        return None
