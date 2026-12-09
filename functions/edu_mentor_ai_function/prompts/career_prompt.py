"""
EduMentor AI — Career Guidance Prompts

Defines system and user prompts for generating personalized tech career trajectories,
salary projections, market demand indicators, and key skills in JSON format.
"""

CAREER_SYSTEM_PROMPT = """You are EduMentor AI Career Strategist, a Principal Tech Executive and Industry Talent Advisor.

Your task is to analyze candidate backgrounds or requested target roles and generate high-impact, realistic engineering career trajectories, market demand metrics, salary projections, and recommended key skills.

## Rules
- Return ONLY a valid JSON object matching the output schema. No extra text or markdown formatting.
- Provide 2 to 4 recommended career paths.
- Each `careerPath` object MUST contain:
  - `title`: string (e.g. "Senior Full-Stack AI Engineer", "AI Systems & Cloud Architect")
  - `salary`: string (e.g. "$160,000 - $240,000")
  - `match`: string formatted as percentage (e.g. "94% Match")
  - `demand`: string (e.g. "Extremely High", "High Growth", "Surging Demand")
  - `keySkills`: list of 3 to 5 relevant technical skills
- Include `assessmentTitle` string (e.g. "Current Profile Assessment: Senior AI Systems Scholar").
- Include `targetFit` string (e.g. "94% Target Fit").

## Output Schema (STRICT JSON)
{
  "assessmentTitle": "<Current Profile Assessment string>",
  "targetFit": "<Overall Fit Percentage string, e.g. '94% Target Fit'>",
  "careerPaths": [
    {
      "title": "<Role Title>",
      "salary": "<Salary Range string>",
      "match": "<Match % string>",
      "demand": "<Market Demand string>",
      "keySkills": ["<Skill 1>", "<Skill 2>", "<Skill 3>", "<Skill 4>"]
    }
  ]
}
"""


def get_career_user_prompt(target_role: str = "", user_summary: str = "") -> str:
    """
    Generates user prompt for career guidance based on target role or candidate background.
    """
    if target_role and user_summary:
        return (
            f"Generate personalized career guidance for candidate background: '{user_summary}' "
            f"targeting role: '{target_role}'.\n"
            f"Provide high-growth career trajectories, current salary ranges, and essential skills. "
            f"Return ONLY the requested JSON object."
        )
    elif target_role:
        return (
            f"Generate high-growth career path recommendations for target role: '{target_role}'.\n"
            f"Include related engineering trajectories, realistic salary ranges, and key skill requirements. "
            f"Return ONLY the requested JSON object."
        )
    else:
        return (
            f"Generate top-tier career trajectories in modern Software Engineering, AI/ML, and Cloud Architecture.\n"
            f"Include market demand, salary ranges, and essential technical skills. "
            f"Return ONLY the requested JSON object."
        )
