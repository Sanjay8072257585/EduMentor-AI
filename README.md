# EduMentor-AI

**AI-Powered Educational Platform | Developed using Zoho Catalyst**

---

## 1. Project Title

**EduMentor-AI** — An AI-powered educational platform and career-readiness workspace built on **Zoho Catalyst**.

---

## 2. Project Overview

**EduMentor-AI** is a full-stack, AI-powered educational platform built to assist students and software engineering learners with personalized tutoring, quiz generation, structured study notes, PDF summarization, learning roadmaps, resume ATS analysis, career guidance, and mock interview preparation.

**This project was developed using Zoho Catalyst as its cloud application development platform.**

The application combines a modern **React 19 + Vite + Tailwind CSS v4** single-page frontend (`edumentor-client`) with a modular **Python 3.11** backend engineered for **Zoho Catalyst Serverless Functions**, **Zoho Catalyst AppSail**, **Zoho Catalyst DataStore**, and **Zoho Catalyst User Management**, integrated with the **OpenAI API**.

---

## 3. Problem Statement

Students and aspiring engineers often rely on disconnected tools for concept explanations, self-assessment quizzes, study note creation, resume reviews, and interview practice. Without a unified learning workspace and persistent cloud backend, learners lose continuity across their study sessions and lack centralized visibility into their learning progress.

---

## 4. Project Objectives

- Provide an all-in-one AI-assisted study and career preparation workspace in a single web application.
- Leverage **Zoho Catalyst** serverless compute, cloud database storage, user management, and client hosting for scalable cloud architecture.
- Maintain clean separation of concerns in the backend using an MVC-inspired modular design (`routes`, `controllers`, `services`, `validators`, `prompts`, `models`, `middleware`).
- Ensure resilient frontend behavior with graceful fallback handling when live cloud APIs are unavailable during local development or offline testing.

---

## 5. Key Features

Based on the actual implementation in the repository:

### Frontend Workspace (`edumentor-client`)
- **Public & Auth Pages**: Landing, About, Features, Pricing, Contact, Login, Signup, and Forgot Password routes (`HashRouter`).
- **Learning Analytics Dashboard (`/dashboard`)**: Displays daily progress, weekly study activity charts (`Recharts`), skill matrix, recent activity logs, leaderboard preview, upcoming goals, and unlocked achievements.
- **AI Tutor Chat (`/ai-chat`)**: Interactive multi-turn AI mentoring chat with model selection (`GPT-4o EduMentor Pro`, `Claude 3.5 Sonnet` mapped to `gpt-4o`, `EduMentor Alpha Vector` mapped to `gpt-4o-mini`) and preset engineering prompts.
- **AI Quiz Generator (`/quiz-generator`)**: Generates multiple-choice quizzes by topic, difficulty (`Beginner`, `Intermediate`, `Advanced / Principal`), and question count (`3`, `5`, `10`), with interactive scoring, answer explanations, and confetti feedback.
- **AI Notes Generator (`/notes-generator`)**: Produces structured markdown study notes, executive summaries, and key takeaways for any topic.
- **PDF Summarizer (`/pdf-summarizer`)**: Drag-and-drop PDF upload UI that generates executive summaries, key concepts, and follow-up study questions via the backend notes pipeline (with local fallback).
- **AI Roadmap Generator (`/roadmap-generator`)**: Generates multi-phase learning roadmaps tailored to a target career or engineering goal.
- **Resume ATS Analyzer (`/resume-analyzer`)**: Evaluates resume content for overall score, ATS compatibility, impact, readability, matched role, keyword analysis, and improvement recommendations.
- **Career Guidance (`/career-guidance`) & Interview Prep (`/interview-prep`)**: Career trajectory views and an interactive mock technical interview simulator UI (with corresponding `/career` and `/interview` backend AI endpoints ready for integration).
- **My Courses, Leaderboard, Achievements, Notifications, Profile & Settings**: Track enrolled course cards, XP/level rankings, achievement badges, profile updates, and local endpoint/API preferences.

### Backend REST API (`functions/edu_mentor_ai_function` & `appsail`)
- `GET /` — API metadata and available endpoints registry.
- `GET /health` — Service health status (`catalyst_function`, `datastore`, `openai_integration`).
- `GET /profile`, `PUT /profile` — Fetches, auto-bootstraps, and updates user profiles in Catalyst DataStore (`UserProfiles`).
- `POST /chat` — Sends conversation history to OpenAI and persists exchanges to `ChatHistory`.
- `POST /quiz` — Generates structured JSON quizzes via OpenAI and persists them to `QuizHistory`.
- `POST /notes` — Generates structured JSON study notes via OpenAI and persists them to `Notes`.
- `POST /resume` — Performs OpenAI-powered ATS resume audits and persists results to `ResumeAnalysis`.
- `POST /career` — Generates structured career path reports via OpenAI and persists them to `CareerReports`.
- `POST /interview` — Evaluates mock interview answers via OpenAI and persists feedback to `InterviewReports`.
- `GET /dashboard`, `GET /leaderboard`, `GET /achievements` — Aggregates user activity counts across DataStore tables to compute XP, level, daily progress, and activity summaries.

> **Note on Fallbacks & Auth Mode:** In the current implementation, `aiService.js`, `authService.js`, and `userService.js` fall back to client-side mock data if the live Catalyst backend is unreachable, and `authService.js` uses mock Bearer tokens for local/demo sessions alongside Zoho Catalyst User Management verification in `middleware/auth_guard.py`.

---

## 6. Technologies Used

### Frontend (`edumentor-client`)
- **React 19** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`, `autoprefixer`, `postcss`)
- **React Router DOM v7** (`react-router-dom`)
- **UI & Visualization**: `framer-motion`, `recharts`, `lucide-react`, `react-icons`, `canvas-confetti`, `clsx`, `tailwind-merge`
- **Forms & Validation**: `react-hook-form`, `zod`, `@hookform/resolvers`
- **HTTP & Catalyst Tooling**: `axios`, native `fetch`, `zcatalyst-cli-plugin-react`

### Backend (`functions/edu_mentor_ai_function` & `appsail`)
- **Python 3.11**
- **Zoho Catalyst Python SDK** (`zcatalyst-sdk==1.4.0` / `>=1.4.0`)
- **OpenAI Python SDK** (`openai>=1.0.0` using `gpt-4o` and `gpt-4o-mini`)
- **AppSail HTTP Server**: Python standard library `http.server.HTTPServer` + `socketserver.ThreadingMixIn`

### Cloud Platform
- **Zoho Catalyst** (Serverless Functions, DataStore, User Management, AppSail, Web Client Hosting)

---

## 7. Zoho Catalyst Integration

**This project was developed using Zoho Catalyst as its cloud application development platform.**

Zoho Catalyst serves as the core cloud runtime, data persistence layer, identity layer, and hosting configuration for EduMentor-AI:

1. **Zoho Catalyst Serverless Functions (`functions/edu_mentor_ai_function`)**
   - Configured as a Python 3.11 `basicio` function in `catalyst-config.json` with entry point `main.py` (`handler(request, response)`).
   - Initializes the Catalyst SDK context (`zcatalyst_sdk.initialize(req=request)`) via `utils/catalyst_helper.py` and dispatches requests through `routes/router.py`.

2. **Zoho Catalyst DataStore (`services/datastore_service.py`)**
   - Provides table-agnostic CRUD helpers (`query_by_column`, `insert_row`, `update_row`, `get_row_by_id`) using `app.datastore().table(table_name)`.
   - Configured to persist records across 7 DataStore tables defined in `config/constants.py`:
     - `UserProfiles`
     - `ChatHistory`
     - `QuizHistory`
     - `Notes`
     - `ResumeAnalysis`
     - `CareerReports`
     - `InterviewReports`

3. **Zoho Catalyst User Management (`middleware/auth_guard.py`)**
   - Extracts Bearer tokens from `Authorization` headers and validates authenticated users via `app.user_management().get_current_user()` (with support for `mock_` / `test_` tokens during local development).

4. **Zoho Catalyst AppSail (`appsail/`)**
   - Configured in `appsail/app-config.json` (`python_3_11`, `PORT: 8080`, `command: python main.py`).
   - `appsail/main.py` wraps the Catalyst function's `dispatch_request` inside a multi-threaded HTTP server with CORS headers for AppSail container execution or local testing.

5. **Zoho Catalyst Web Client Hosting (`catalyst.json`)**
   - Maps `client.source` to `edumentor-client/dist`, enabling deployment of the compiled Vite React bundle alongside the serverless backend.

---

## 8. System Architecture

```mermaid
flowchart TB
    User["Student / Learner (Browser)"] --> Client["React 19 + Vite Frontend (edumentor-client)"]
    Client -->|"HTTPS JSON + Bearer Token (catalystAPI.js)"| CatalystGateway["Zoho Catalyst Cloud Gateway"]

    subgraph Catalyst["Zoho Catalyst Platform"]
        ClientHost["Catalyst Web Client Hosting (edumentor-client/dist)"]
        Func["Catalyst BasicIO Function (edu_mentor_ai_function / Python 3.11)"]
        AppSail["Catalyst AppSail Server (appsail/main.py / Port 8080)"]
        Auth["Catalyst User Management (auth_guard.py)"]
        DS["Catalyst DataStore (7 Tables)"]
    end

    CatalystGateway --> ClientHost
    CatalystGateway --> Func
    CatalystGateway --> AppSail
    AppSail -->|"Reuses dispatch_request"| Func
    Func --> Auth
    Func -->|"Controllers -> Services -> Validators"| DS
    Func -->|"OpenAI SDK (OPENAI_API_KEY env var)"| OpenAI["OpenAI API (gpt-4o / gpt-4o-mini)"]
```

---

## 9. Project Folder Structure

```text
EduMentor-AI/
├── catalyst.json                         # Zoho Catalyst project configuration (appsail, functions, client)
├── .gitignore                            # Root Git ignore rules (excludes venv, node_modules, .build, dist, .env)
├── README.md                             # Project documentation
├── appsail/                              # Zoho Catalyst AppSail standalone Python server
│   ├── app-config.json                   # AppSail runtime config (python_3_11, PORT 8080)
│   ├── main.py                           # ThreadedHTTPServer wrapper reusing function router
│   └── requirements.txt                  # AppSail Python dependencies
├── functions/
│   └── edu_mentor_ai_function/           # Zoho Catalyst BasicIO Serverless Function (Python 3.11)
│       ├── catalyst-config.json          # Function deployment & execution config
│       ├── main.py                       # Catalyst Function entry handler
│       ├── requirements.txt              # Function Python dependencies
│       ├── config/constants.py           # Table names, OpenAI model map, defaults, endpoint registry
│       ├── controllers/                  # HTTP request handlers (chat, quiz, notes, resume, career, interview, profile, progress, health)
│       ├── middleware/auth_guard.py      # Bearer token & Catalyst User Management guard
│       ├── models/user_profile.py        # UserProfile dataclass & DataStore serializer
│       ├── prompts/                      # System & user prompt templates for each AI capability
│       ├── routes/router.py              # URL path & HTTP method dispatcher
│       ├── services/                     # Business logic & DataStore persistence services
│       ├── utils/                        # Catalyst SDK helper, OpenAI client factory, logger, response formatter
│       └── validators/                   # Request validation & AI JSON response parsers
├── edumentor-client/                     # Primary React 19 + Vite + Tailwind CSS v4 frontend
│   ├── client-package.json               # Catalyst client metadata
│   ├── package.json                      # Frontend dependencies & Vite scripts
│   ├── vite.config.js                    # Vite + Tailwind v4 configuration
│   ├── index.html                        # HTML entry point
│   ├── public/                           # Static public assets
│   └── src/
│       ├── App.jsx                       # HashRouter & route definitions
│       ├── main.jsx                      # React DOM entry point
│       ├── animations/variants.js        # Framer Motion animation presets
│       ├── components/                   # Reusable UI components & dashboard widgets
│       ├── constants/                    # Route constants & fallback mock data
│       ├── context/                      # AuthContext & NotificationContext
│       ├── layouts/                      # RootLayout, MainLayout, DashboardLayout
│       ├── pages/                        # 18 application pages (Landing, Dashboard, AI tools, Profile, Settings)
│       ├── services/                     # catalystAPI.js, aiService.js, authService.js, userService.js, courseService.js
│       ├── styles/index.css              # Global Tailwind CSS styles
│       └── utils/cn.js                   # Classname utility helper
├── client/                               # Initial Catalyst default client scaffold
└── react-vite/                           # Initial Catalyst React-Vite starter template
```

---

## 10. Installation Instructions

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **Python 3.11** and **pip**
- **Zoho Catalyst CLI** (`npm install -g zcatalyst-cli`) for Catalyst local serving and cloud deployment
- An **OpenAI API Key** (for live AI generation)

### 1. Clone the Repository
```bash
git clone https://github.com/Sanjay8072257585/EduMentor-AI.git
cd EduMentor-AI
```

### 2. Install Frontend Dependencies
```bash
cd edumentor-client
npm install
```

### 3. Install Backend Dependencies (Function & AppSail)
Create and activate a Python virtual environment, then install dependencies:

```bash
cd ../functions/edu_mentor_ai_function
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# macOS/Linux:
# source venv/bin/activate
pip install -r requirements.txt
```

If running via **AppSail**, install `appsail/requirements.txt` as well:
```bash
cd ../../appsail
pip install -r requirements.txt
```

### 4. Configure Environment Variables & DataStore
- Set `OPENAI_API_KEY` as an environment variable (locally in your shell or in **Zoho Catalyst Console → Functions → `edu_mentor_ai_function` → Environment Variables**). **Never commit API keys to source control.**
- In your Zoho Catalyst project, ensure the following DataStore tables exist if persisting live data:
  `UserProfiles`, `ChatHistory`, `QuizHistory`, `Notes`, `ResumeAnalysis`, `CareerReports`, `InterviewReports`.

---

## 11. How to Run the Project

### Option A: Run Frontend + Local AppSail Server
1. **Start the backend AppSail HTTP server** (from `appsail/`):
   ```bash
   # Ensure OPENAI_API_KEY is exported in your environment
   python main.py
   ```
   The server listens on `http://localhost:8080` (configurable via `PORT`).

2. **Start the React frontend development server** (from `edumentor-client/`):
   ```bash
   npm run dev
   ```
   The Vite dev server starts on `http://localhost:3000`.
   *(Update `FUNCTION_BASE_URL` in `edumentor-client/src/services/catalystAPI.js` if pointing to a local endpoint instead of a Catalyst function URL; otherwise, `aiService.js` and `userService.js` automatically provide local fallback responses if the remote function is unreachable.)*

### Option B: Run with Zoho Catalyst CLI
From the project root (`EduMentor-AI/`):
```bash
# Build the React client into edumentor-client/dist
cd edumentor-client
npm run build
cd ..

# Serve locally using Zoho Catalyst CLI
catalyst serve
```

---

## 12. Deployment Information

This project is structured for deployment to **Zoho Catalyst** via [catalyst.json](catalyst.json):
- **Client**: `edumentor-client/dist` (built via `npm run build` in `edumentor-client/`)
- **Function**: `functions/edu_mentor_ai_function` (`python_3_11`, BasicIO)
- **AppSail**: `appsail` (`python_3_11`, `python main.py` on port `8080`)

To deploy to your own Zoho Catalyst project:
```bash
catalyst login
catalyst use <your-project>
cd edumentor-client && npm run build && cd ..
catalyst deploy
```
Then configure `OPENAI_API_KEY` in the Zoho Catalyst Console under Function / AppSail environment variables, and verify the deployed function URL in `edumentor-client/src/services/catalystAPI.js`.

> **Deployment Status Note:** While `edumentor-client/src/services/catalystAPI.js` references a Catalyst development function URL and `catalyst.json` / `appsail/app-config.json` are configured for Zoho Catalyst, live cloud deployment and end-to-end cloud execution have **not** been independently verified from this local repository setup.

---

## 13. Future Enhancements

- Integrate full **Zoho Catalyst Hosted Authentication / OAuth** in `authService.js` (replacing local mock login/signup tokens).
- Connect `CareerGuidance.jsx`, `InterviewPrep.jsx`, and `MyCourses.jsx` directly to live Zoho Catalyst endpoints and DataStore tables.
- Add server-side PDF text extraction (e.g., `pypdf` / `pdfplumber`) for uploaded PDF documents in `PDFSummarizer` and `ResumeAnalyzer`.
- Externalize `FUNCTION_BASE_URL` in `edumentor-client/src/services/catalystAPI.js` to Vite environment variables (`import.meta.env.VITE_CATALYST_FUNCTION_URL`).
- Add automated backend (`pytest`) and frontend (`vitest`) test suites and CI/CD checks.

---

## 14. Author Information

- **Author:** Sanjay
- **GitHub:** [@Sanjay8072257585](https://github.com/Sanjay8072257585)
- **Email:** Sanjay8072257585@users.noreply.github.com
- **Platform:** Zoho Catalyst
