"""
Constants and Configuration for EduMentor AI Backend.
"""

# Application Metadata
APP_NAME = "EduMentor-AI Backend"
APP_VERSION = "1.0.0"
APP_DESCRIPTION = "Production-ready backend for EduMentor-AI platform powered by Zoho Catalyst and OpenAI"

# Status Identifiers
STATUS_SUCCESS = "success"
STATUS_ERROR = "error"

# HTTP Status Codes
HTTP_200_OK = 200
HTTP_201_CREATED = 201
HTTP_400_BAD_REQUEST = 400
HTTP_401_UNAUTHORIZED = 401
HTTP_403_FORBIDDEN = 403
HTTP_404_NOT_FOUND = 404
HTTP_405_METHOD_NOT_ALLOWED = 405
HTTP_500_INTERNAL_SERVER_ERROR = 500

# DataStore Table Names
DATASTORE_TABLE_USER_PROFILES = "UserProfiles"
DATASTORE_TABLE_CHAT_HISTORY = "ChatHistory"
DATASTORE_TABLE_QUIZ_HISTORY = "QuizHistory"
DATASTORE_TABLE_NOTES = "Notes"
DATASTORE_TABLE_RESUME_ANALYSIS = "ResumeAnalysis"
DATASTORE_TABLE_CAREER_REPORTS = "CareerReports"
DATASTORE_TABLE_INTERVIEW_REPORTS = "InterviewReports"

# OpenAI Model Mapping
# Maps frontend display names to actual OpenAI model identifiers
OPENAI_MODEL_MAP = {
    "GPT-4o EduMentor Pro": "gpt-4o",
    "Claude 3.5 Sonnet": "gpt-4o",           # Fallback to gpt-4o (Claude via OpenAI not available)
    "EduMentor Alpha Vector": "gpt-4o-mini",
}
OPENAI_DEFAULT_MODEL = "gpt-4o"
OPENAI_MAX_TOKENS_CHAT = 2048
OPENAI_TEMPERATURE_CHAT = 0.7

# Quiz Generator Constants
QUIZ_ALLOWED_DIFFICULTIES = ["Beginner", "Intermediate", "Advanced / Principal"]
QUIZ_ALLOWED_QUESTION_COUNTS = [3, 5, 10]
OPENAI_MAX_TOKENS_QUIZ = 3000
OPENAI_TEMPERATURE_QUIZ = 0.5   # Lower temperature = more factual, consistent quiz output

# Notes Generator Constants
OPENAI_MAX_TOKENS_NOTES = 3000
OPENAI_TEMPERATURE_NOTES = 0.6

# Resume Analyzer Constants
OPENAI_MAX_TOKENS_RESUME = 3000
OPENAI_TEMPERATURE_RESUME = 0.5

# Career Guidance Constants
OPENAI_MAX_TOKENS_CAREER = 3000
OPENAI_TEMPERATURE_CAREER = 0.6

# Interview Prep Constants
OPENAI_MAX_TOKENS_INTERVIEW = 3000
OPENAI_TEMPERATURE_INTERVIEW = 0.5

# Achievements Registry
DEFAULT_ACHIEVEMENTS = [
    {"id": "ach_1", "title": "AI Pathfinder", "desc": "Generated custom learning roadmaps & study paths.", "icon": "Compass", "unlocked": True, "date": "2026-07-28"},
    {"id": "ach_2", "title": "Streak Master", "desc": "Maintained a 14-day continuous study streak.", "icon": "Zap", "unlocked": True, "date": "2026-07-25"},
    {"id": "ach_3", "title": "Quiz Wizard", "desc": "Scored 90%+ on 5 consecutive AI generated quizzes.", "icon": "Award", "unlocked": True, "date": "2026-07-20"},
    {"id": "ach_4", "title": "Resume Masterclass", "desc": "Achieved an ATS score above 90 on Resume Analyzer.", "icon": "FileCheck", "unlocked": True, "date": "2026-07-15"},
    {"id": "ach_5", "title": "Centurion Scholar", "desc": "Log over 100 hours of active AI study time.", "icon": "Clock", "unlocked": False, "date": None},
    {"id": "ach_6", "title": "Polyglot Engineer", "desc": "Master 5 different skill trees on EduMentor AI.", "icon": "Cpu", "unlocked": False, "date": None}
]

# Skills Registry Defaults
DEFAULT_SKILLS = [
    {"name": "React 19 & Next.js", "progress": 92, "category": "Frontend"},
    {"name": "System Design", "progress": 78, "category": "Architecture"},
    {"name": "Python for AI & ML", "progress": 85, "category": "Data Science"},
    {"name": "Data Structures & Algo", "progress": 88, "category": "Core CS"},
    {"name": "GraphQL & REST APIs", "progress": 90, "category": "Backend"}
]

# Global Leaderboard Initial Rankings
DEFAULT_LEADERBOARD = [
    {"rank": 1, "name": "Sophia Chen", "xp": 14200, "level": 22, "streak": 45, "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80", "isUser": False},
    {"rank": 2, "name": "Marcus Vance", "xp": 12950, "level": 19, "streak": 31, "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", "isUser": False},
    {"rank": 3, "name": "Alex Rivera (You)", "xp": 8450, "level": 14, "streak": 18, "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80", "isUser": True},
    {"rank": 4, "name": "Elena Rostova", "xp": 7900, "level": 13, "streak": 12, "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80", "isUser": False},
    {"rank": 5, "name": "David Kim", "xp": 7420, "level": 12, "streak": 21, "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80", "isUser": False}
]






# Endpoints Registry
ENDPOINTS = {
    "root": "GET /",
    "health": "GET /health",
    "chat": "POST /chat",
    "quiz": "POST /quiz",
    "notes": "POST /notes",
    "resume": "POST /resume",
    "career": "POST /career",
    "interview": "POST /interview",
    "get_profile": "GET /profile",
    "update_profile": "PUT /profile"
}
