import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { Sparkles, Flame, Zap, ArrowRight, Bot, BrainCircuit } from 'lucide-react';

export const WelcomeCard = ({ user }) => {
  return (
    <Card className="bg-gradient-to-r from-blue-950/80 via-slate-900/90 to-slate-900/90 border border-blue-500/30 p-8 shadow-2xl relative overflow-hidden">
      {/* Dynamic background glowing orb */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="accent" className="px-3 py-1">
              <Zap className="w-3.5 h-3.5 mr-1" /> Level {user?.level || 14} Scholar
            </Badge>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>{user?.streak || 18} Day Streak!</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Welcome back, <span className="gradient-text">{user?.name || 'Alex'}</span> 👋
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            You're on track with your study goals today. You have completed 34 quizzes and accrued 8,450 XP towards your Master Scholar certification.
          </p>

          {/* Level Progress Bar */}
          <div className="flex flex-col gap-1.5 mt-2 max-w-md">
            <div className="flex justify-between text-xs font-semibold text-slate-400">
              <span>XP to Level {user?.level + 1 || 15}</span>
              <span className="text-blue-400">8,450 / 10,000 XP</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-white/10">
              <div className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400 rounded-full" style={{ width: '84.5%' }} />
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
          <Link to={ROUTES.AI_CHAT}>
            <Button variant="primary" size="md" icon={Bot} className="w-full">
              Launch AI Chat Studio
            </Button>
          </Link>
          <Link to={ROUTES.QUIZ_GENERATOR}>
            <Button variant="glass" size="md" icon={BrainCircuit} className="w-full">
              Generate AI Quiz
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};
