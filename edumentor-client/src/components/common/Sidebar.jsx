import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '../../constants/routes';
import {
  LayoutDashboard,
  Bot,
  BrainCircuit,
  FileText,
  FileSearch,
  Compass,
  Video,
  Map,
  FileCheck2,
  Trophy,
  Award,
  BookOpen,
  User,
  Settings,
  Bell,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Sparkles,
} from 'lucide-react';

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuSections = [
    {
      title: 'Portal',
      items: [
        { name: 'Dashboard Hub', path: ROUTES.DASHBOARD, icon: LayoutDashboard },
        { name: 'My Courses', path: ROUTES.MY_COURSES, icon: BookOpen },
        { name: 'Notifications', path: ROUTES.NOTIFICATIONS, icon: Bell },
      ],
    },
    {
      title: 'AI Tools',
      items: [
        { name: 'AI Chat Studio', path: ROUTES.AI_CHAT, icon: Bot, badge: 'Popular' },
        { name: 'Quiz Generator', path: ROUTES.QUIZ_GENERATOR, icon: BrainCircuit },
        { name: 'AI Notes Master', path: ROUTES.NOTES_GENERATOR, icon: FileText },
        { name: 'PDF Summarizer', path: ROUTES.PDF_SUMMARIZER, icon: FileCheck2 },
        { name: 'Resume Analyzer', path: ROUTES.RESUME_ANALYZER, icon: FileSearch },
        { name: 'Interactive Roadmap', path: ROUTES.ROADMAP_GENERATOR, icon: Map },
        { name: 'Interview Prep', path: ROUTES.INTERVIEW_PREP, icon: Video },
        { name: 'Career Advisor', path: ROUTES.CAREER_GUIDANCE, icon: Compass },
      ],
    },
    {
      title: 'Gamification',
      items: [
        { name: 'Leaderboard', path: ROUTES.LEADERBOARD, icon: Trophy },
        { name: 'Achievements', path: ROUTES.ACHIEVEMENTS, icon: Award },
      ],
    },
    {
      title: 'Account',
      items: [
        { name: 'Profile', path: ROUTES.PROFILE, icon: User },
        { name: 'Settings', path: ROUTES.SETTINGS, icon: Settings },
      ],
    },
  ];

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="sticky top-0 h-screen glass-panel border-r border-white/10 flex flex-col justify-between p-3 z-30 shrink-0 select-none overflow-hidden"
    >
      <div className="flex flex-col gap-4 overflow-y-auto no-scrollbar">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 py-3 border-b border-white/10">
          <Link to={ROUTES.DASHBOARD} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-emerald-400 p-0.5 shadow-lg shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Cpu className="w-4 h-4 text-blue-400" />
              </div>
            </div>
            {!collapsed && (
              <span className="text-base font-extrabold text-white tracking-tight flex items-center gap-1">
                EduMentor<span className="gradient-text">AI</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="flex flex-col gap-5">
          {menuSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-1">
              {!collapsed && (
                <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {section.title}
                </span>
              )}
              {section.items.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/90 to-blue-500/80 text-white shadow-md shadow-blue-500/25 border border-blue-400/30'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'}`} />
                    {!collapsed && <span className="truncate">{item.name}</span>}
                    {!collapsed && item.badge && (
                      <span className="ml-auto text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade Callout Card */}
      {!collapsed && (
        <div className="glass-card p-3 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-900/30 to-slate-900/80 mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-white">Pro Scholar AI</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            Unlimited AI tool generation, custom vector index & priorities.
          </p>
          <Link
            to={ROUTES.PRICING}
            className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-1"
          >
            Upgrade Plan →
          </Link>
        </div>
      )}
    </motion.aside>
  );
};
