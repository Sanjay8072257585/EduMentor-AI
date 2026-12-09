/**
 * Catalyst API Client
 * Connects the EduMentor-AI frontend to the deployed Catalyst Functions backend.
 */

const FUNCTION_BASE_URL =
  'https://edumentor-ai-60081058607.development.catalystserverless.in/server/edu_mentor_ai_function';

/**
 * Core request helper for Catalyst Functions (BasicIO returns { output: string })
 */
async function catalystRequest(path, method = 'GET', body = null, token = null) {
  const headers = {
    'Content-Type': 'application/json',
  };

  // Use stored Zoho token or fall back to dev/mock token
  const storedToken = token || localStorage.getItem('catalyst_token') || 'mock_jwt_token_edumentor_99812';
  headers['Authorization'] = `Bearer ${storedToken}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${FUNCTION_BASE_URL}${path}`, options);

  // Catalyst BasicIO wraps output as { output: "json-string" }
  const raw = await res.json();
  let data;
  if (raw && typeof raw.output === 'string') {
    try {
      data = JSON.parse(raw.output);
    } catch {
      data = raw.output;
    }
  } else {
    data = raw;
  }

  if (!res.ok) {
    throw new Error(data?.message || data?.error || `HTTP ${res.status}`);
  }

  return data;
}

export const catalystAPI = {
  // Health
  health: () => catalystRequest('/health'),

  // Chat
  chat: (message, history = []) =>
    catalystRequest('/chat', 'POST', { message, history }),

  // Quiz
  generateQuiz: (topic, question_count = 5, difficulty = 'Intermediate') =>
    catalystRequest('/quiz', 'POST', { topic, question_count, difficulty }),

  // Notes
  generateNotes: (topic, depth = 'Comprehensive') =>
    catalystRequest('/notes', 'POST', { topic, depth }),

  // Resume
  analyzeResume: (resumeText, target_role = '') =>
    catalystRequest('/resume', 'POST', { resume_text: resumeText, target_role }),

  // Career
  careerGuidance: (current_skills, target_role) =>
    catalystRequest('/career', 'POST', { current_skills, target_role }),

  // Interview
  interview: (job_role, question_type = 'Technical', difficulty = 'Intermediate') =>
    catalystRequest('/interview', 'POST', { job_role, question_type, difficulty }),

  // Profile
  getProfile: () => catalystRequest('/profile', 'GET'),
  updateProfile: (data) => catalystRequest('/profile', 'PUT', data),

  // Dashboard
  getDashboard: () => catalystRequest('/dashboard', 'GET'),

  // Leaderboard
  getLeaderboard: () => catalystRequest('/leaderboard', 'GET'),

  // Achievements
  getAchievements: () => catalystRequest('/achievements', 'GET'),
};
