import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from './constants/routes';
import { RootLayout } from './layouts/RootLayout';
import { MainLayout } from './layouts/MainLayout';
import { DashboardLayout } from './layouts/DashboardLayout';

// Public Pages
import { Landing } from './pages/Landing';
import { About } from './pages/About';
import { Features } from './pages/Features';
import { Pricing } from './pages/Pricing';
import { Contact } from './pages/Contact';

// Auth Pages
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';

// Portal & Workspace Pages
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { AIChat } from './pages/AIChat';
import { QuizGenerator } from './pages/QuizGenerator';
import { NotesGenerator } from './pages/NotesGenerator';
import { ResumeAnalyzer } from './pages/ResumeAnalyzer';
import { CareerGuidance } from './pages/CareerGuidance';
import { InterviewPrep } from './pages/InterviewPrep';
import { RoadmapGenerator } from './pages/RoadmapGenerator';
import { PDFSummarizer } from './pages/PDFSummarizer';
import { Achievements } from './pages/Achievements';
import { Leaderboard } from './pages/Leaderboard';
import { MyCourses } from './pages/MyCourses';
import { Notifications } from './pages/Notifications';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<RootLayout />}>
          {/* Public Pages */}
          <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<Landing />} />
            <Route path={ROUTES.ABOUT} element={<About />} />
            <Route path={ROUTES.FEATURES} element={<Features />} />
            <Route path={ROUTES.PRICING} element={<Pricing />} />
            <Route path={ROUTES.CONTACT} element={<Contact />} />
          </Route>

          {/* Auth Pages */}
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.SIGNUP} element={<Signup />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />

          {/* Portal & Workspace Pages */}
          <Route element={<DashboardLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTES.PROFILE} element={<Profile />} />
            <Route path={ROUTES.SETTINGS} element={<Settings />} />
            <Route path={ROUTES.AI_CHAT} element={<AIChat />} />
            <Route path={ROUTES.QUIZ_GENERATOR} element={<QuizGenerator />} />
            <Route path={ROUTES.NOTES_GENERATOR} element={<NotesGenerator />} />
            <Route path={ROUTES.RESUME_ANALYZER} element={<ResumeAnalyzer />} />
            <Route path={ROUTES.CAREER_GUIDANCE} element={<CareerGuidance />} />
            <Route path={ROUTES.INTERVIEW_PREP} element={<InterviewPrep />} />
            <Route path={ROUTES.ROADMAP_GENERATOR} element={<RoadmapGenerator />} />
            <Route path={ROUTES.PDF_SUMMARIZER} element={<PDFSummarizer />} />
            <Route path={ROUTES.ACHIEVEMENTS} element={<Achievements />} />
            <Route path={ROUTES.LEADERBOARD} element={<Leaderboard />} />
            <Route path={ROUTES.MY_COURSES} element={<MyCourses />} />
            <Route path={ROUTES.NOTIFICATIONS} element={<Notifications />} />
          </Route>

          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
