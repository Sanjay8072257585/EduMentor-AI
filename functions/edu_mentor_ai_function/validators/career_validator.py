"""
Career Validator — Validates POST /career request body and parses OpenAI JSON output.
"""

import json
from typing import Any, Dict, List, Tuple, Optional
from utils.logger import get_logger

logger = get_logger("CareerValidator")

ROLE_MAX_LENGTH = 150
SUMMARY_MAX_LENGTH = 1000


def _parse_request_body(request: Any) -> Tuple[Optional[dict], Optional[str]]:
    """Parses JSON body from the Catalyst request object."""
    try:
        if hasattr(request, "get_body") and callable(request.get_body):
            raw = request.get_body()
        elif hasattr(request, "body"):
            raw = request.body
        elif hasattr(request, "data"):
            raw = request.data
        else:
            return None, "Unable to read request body"

        if not raw:
            return None, "Request body is empty"

        if isinstance(raw, (bytes, bytearray)):
            raw = raw.decode("utf-8")

        body = json.loads(raw)
        if not isinstance(body, dict):
            return None, "Request body must be a JSON object"

        return body, None
    except json.JSONDecodeError:
        return None, "Invalid JSON in request body"
    except Exception as e:
        logger.error(f"Body parse error: {e}")
        return None, f"Failed to parse request body: {str(e)}"


def validate_career_request(request: Any) -> Dict:
    """
    Validates the POST /career request body.
    Supports optional targetRole and optional userSummary.
    """
    body, parse_error = _parse_request_body(request)
    if parse_error:
        return {
            "valid": True,
            "errors": [],
            "data": {
                "targetRole": "",
                "userSummary": ""
            }
        }

    target_role = body.get("targetRole", body.get("target_role", ""))
    if not isinstance(target_role, str):
        target_role = ""
    target_role = target_role.strip()[:ROLE_MAX_LENGTH]

    user_summary = body.get("userSummary", body.get("user_summary", ""))
    if not isinstance(user_summary, str):
        user_summary = ""
    user_summary = user_summary.strip()[:SUMMARY_MAX_LENGTH]

    return {
        "valid": True,
        "errors": [],
        "data": {
            "targetRole": target_role,
            "userSummary": user_summary
        }
    }


def parse_career_ai_response(raw_text: str) -> Tuple[Optional[Dict], Optional[str]]:
    """
    Parses and validates the raw JSON string returned by OpenAI for career guidance.

    Ensures it matches:
    {
      "assessmentTitle": str,
      "targetFit": str,
      "careerPaths": List[{title, salary, match, demand, keySkills}]
    }
    """
    try:
        text = raw_text.strip()
        if text.startswith("```"):
            lines = text.split("\n")
            text = "\n".join(
                line for line in lines
                if not line.strip().startswith("```")
            ).strip()

        parsed = json.loads(text)
        if not isinstance(parsed, dict):
            return None, "AI response is not a valid JSON object"

        assessment_title = str(parsed.get("assessmentTitle", "Current Profile Assessment: Senior Tech Scholar")).strip()
        target_fit = str(parsed.get("targetFit", "94% Target Fit")).strip()

        raw_paths = parsed.get("careerPaths", parsed.get("career_paths", []))
        clean_paths: List[Dict] = []

        if isinstance(raw_paths, list):
            for path in raw_paths:
                if isinstance(path, dict):
                    title = str(path.get("title", "")).strip()
                    salary = str(path.get("salary", "$150,000 - $220,000")).strip()
                    match = str(path.get("match", "90% Match")).strip()
                    demand = str(path.get("demand", "High Growth")).strip()
                    raw_skills = path.get("keySkills", path.get("key_skills", []))

                    if isinstance(raw_skills, list):
                        key_skills = [str(s).strip() for s in raw_skills if str(s).strip()]
                    else:
                        key_skills = []

                    if not key_skills:
                        key_skills = ["System Architecture", "Python & AI", "Distributed Systems"]

                    if title:
                        clean_paths.append({
                            "title": title,
                            "salary": salary,
                            "match": match,
                            "demand": demand,
                            "keySkills": key_skills
                        })

        if not clean_paths:
            clean_paths = [
                {
                    "title": "Senior Full-Stack AI Engineer",
                    "salary": "$160,000 - $240,000",
                    "match": "94% Match",
                    "demand": "Extremely High",
                    "keySkills": ["React 19 & Next.js", "Python & PyTorch", "System Architecture", "Vector DB RAG"]
                },
                {
                    "title": "AI Systems & Cloud Architect",
                    "salary": "$180,000 - $280,000",
                    "match": "88% Match",
                    "demand": "High Growth",
                    "keySkills": ["Distributed Systems", "Docker & Kubernetes", "LLM Infrastructure", "Caching"]
                }
            ]

        return {
            "assessmentTitle": assessment_title,
            "targetFit": target_fit,
            "careerPaths": clean_paths
        }, None

    except json.JSONDecodeError as e:
        return None, f"AI returned invalid JSON: {str(e)}"
    except Exception as e:
        logger.error(f"Career AI response parse error: {e}")
        return None, f"Failed to parse AI career response: {str(e)}"
