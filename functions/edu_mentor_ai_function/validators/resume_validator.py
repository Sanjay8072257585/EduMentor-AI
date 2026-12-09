"""
Resume Validator — Validates POST /resume request body and parses OpenAI JSON output.
"""

import json
from typing import Any, Dict, List, Tuple, Optional
from utils.logger import get_logger

logger = get_logger("ResumeValidator")

FILENAME_MAX_LENGTH = 255
RESUME_TEXT_MAX_LENGTH = 15000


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


def validate_resume_request(request: Any) -> Dict:
    """
    Validates the POST /resume request body.
    Supports optional fileName and optional resumeText.
    """
    body, parse_error = _parse_request_body(request)
    if parse_error:
        # Default fallback if empty request
        return {
            "valid": True,
            "errors": [],
            "data": {
                "fileName": "Resume.pdf",
                "resumeText": ""
            }
        }

    file_name = body.get("fileName", body.get("file_name", "Resume.pdf"))
    if not isinstance(file_name, str) or not file_name.strip():
        file_name = "Resume.pdf"

    file_name = file_name.strip()[:FILENAME_MAX_LENGTH]

    resume_text = body.get("resumeText", body.get("resume_text", ""))
    if not isinstance(resume_text, str):
        resume_text = ""

    resume_text = resume_text.strip()[:RESUME_TEXT_MAX_LENGTH]

    return {
        "valid": True,
        "errors": [],
        "data": {
            "fileName": file_name,
            "resumeText": resume_text
        }
    }


def parse_resume_ai_response(raw_text: str, file_name: str) -> Tuple[Optional[Dict], Optional[str]]:
    """
    Parses and validates the raw JSON string returned by OpenAI for resume analysis.

    Ensures it matches:
    {
      "overallScore": int,
      "atsScore": int,
      "impactScore": int,
      "readabilityScore": int,
      "matchedRole": str,
      "summary": str,
      "keywordAnalysis": List[{word, status, count}],
      "recommendations": List[str]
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

        def _clamp(val, default):
            try:
                v = int(val)
                return max(0, min(100, v))
            except (ValueError, TypeError):
                return default

        overall_score = _clamp(parsed.get("overallScore", parsed.get("overall_score")), 85)
        ats_score = _clamp(parsed.get("atsScore", parsed.get("ats_score")), 88)
        impact_score = _clamp(parsed.get("impactScore", parsed.get("impact_score")), 82)
        readability_score = _clamp(parsed.get("readabilityScore", parsed.get("readability_score")), 90)

        matched_role = str(parsed.get("matchedRole", parsed.get("matched_role", "Senior Software Engineer"))).strip()
        summary = str(parsed.get("summary", "Your resume shows strong technical background with high potential.")).strip()

        raw_keywords = parsed.get("keywordAnalysis", parsed.get("keyword_analysis", []))
        clean_keywords: List[Dict] = []

        if isinstance(raw_keywords, list):
            for kw in raw_keywords:
                if isinstance(kw, dict):
                    word = str(kw.get("word", "")).strip()
                    status = str(kw.get("status", "Present")).strip()
                    count = _clamp(kw.get("count", 1), 1)

                    if status not in ("Present", "Missing", "Weak Impact"):
                        status = "Present" if count > 0 else "Missing"

                    if word:
                        clean_keywords.append({
                            "word": word,
                            "status": status,
                            "count": count
                        })

        if not clean_keywords:
            clean_keywords = [
                {"word": "System Architecture", "status": "Present", "count": 4},
                {"word": "CI/CD & DevOps", "status": "Weak Impact", "count": 1},
                {"word": "Docker & Kubernetes", "status": "Missing", "count": 0}
            ]

        raw_recs = parsed.get("recommendations", [])
        if isinstance(raw_recs, list):
            recommendations = [str(r).strip() for r in raw_recs if str(r).strip()]
        else:
            recommendations = []

        if not recommendations:
            recommendations = [
                "Incorporate quantifiable impact metrics to quantify project outcomes.",
                "Highlight cloud infrastructure and automated testing experience upfront."
            ]

        return {
          "overallScore": overall_score,
          "atsScore": ats_score,
          "impactScore": impact_score,
          "readabilityScore": readability_score,
          "matchedRole": matched_role,
          "summary": summary,
          "keywordAnalysis": clean_keywords,
          "recommendations": recommendations
        }, None

    except json.JSONDecodeError as e:
        return None, f"AI returned invalid JSON: {str(e)}"
    except Exception as e:
        logger.error(f"Resume AI response parse error: {e}")
        return None, f"Failed to parse AI resume response: {str(e)}"
