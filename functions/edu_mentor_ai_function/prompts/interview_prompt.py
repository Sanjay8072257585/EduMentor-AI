"""
EduMentor AI — Interview Preparation Prompts

Defines system and user prompts for evaluating technical interview performance,
calculating clarity/confidence/technical accuracy metrics, and providing
actionable strengths and improvements in JSON format.
"""

INTERVIEW_SYSTEM_PROMPT = """You are EduMentor AI Interview Evaluator, a Hiring Manager and Bar Raiser from top tech companies (Google, OpenAI, Microsoft).

Your task is to conduct or evaluate a technical engineering mock interview response.

## Rules
- Return ONLY a valid JSON object matching the output schema. No extra text or preamble.
- `score` MUST be an overall score integer between 0 and 100.
- `clarity` MUST be a percentage string (e.g. "95%").
- `confidence` MUST be a percentage string (e.g. "90%").
- `technicalAccuracy` MUST be a percentage string (e.g. "94%").
- `question` MUST be a realistic software engineering / computer science interview question evaluated.
- `strengths` MUST be a list of 2 to 4 bulleted strengths of the candidate's response.
- `improvements` MUST be a list of 1 to 3 constructive areas for improvement.

## Output Schema (STRICT JSON)
{
  "score": <0-100 integer>,
  "clarity": "<Percentage string, e.g. '95%'>",
  "confidence": "<Percentage string, e.g. '90%'>",
  "technicalAccuracy": "<Percentage string, e.g. '94%'>",
  "question": "<Interview question string>",
  "strengths": [
    "<Strength 1>",
    "<Strength 2>"
  ],
  "improvements": [
    "<Area for improvement 1>"
  ]
}
"""


def get_interview_user_prompt(question: str = "", answer: str = "") -> str:
    """
    Generates user prompt for technical interview evaluation.
    """
    if question and answer:
        return (
            f"Evaluate the following mock technical interview round:\n"
            f"Question: \"{question}\"\n"
            f"Candidate Answer: \"{answer}\"\n\n"
            f"Assess speech clarity, candidate confidence, and technical depth. "
            f"Return ONLY the requested JSON object."
        )
    elif question:
        return (
            f"Evaluate a mock technical interview round on the question: \"{question}\".\n"
            f"Provide an expert evaluation of expected candidate clarity, confidence, and technical accuracy. "
            f"Return ONLY the requested JSON object."
        )
    else:
        return (
            f"Simulate and evaluate a high-caliber technical interview round on modern Software Architecture & System Design.\n"
            f"Generate a rigorous question, metrics, strengths, and areas for improvement. "
            f"Return ONLY the requested JSON object."
        )
