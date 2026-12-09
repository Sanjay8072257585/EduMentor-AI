import React from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { Button } from '../components/common/Button';
import { Bot, BrainCircuit, FileText, Map, FileSearch, Video, ArrowRight, FileCheck2, Trophy } from 'lucide-react';

export const Features = () => {
  const tools = [
    { title: 'AI Chat Studio', route: ROUTES.AI_CHAT, icon: Bot, desc: 'Real-time educational tutor assistant with code blocks & markdown.' },
    { title: 'Quiz Generator', route: ROUTES.QUIZ_GENERATOR, icon: BrainCircuit, desc: 'Interactive customized quiz creation with instant grading.' },
    { title: 'Notes Master AI', route: ROUTES.NOTES_GENERATOR, icon: FileText, desc: 'Notion-style structured notes extraction & flashcards.' },
    { title: 'PDF Summarizer', route: ROUTES.PDF_SUMMARIZER, icon: FileCheck2, desc: 'Semantic paper synthesis, key concepts & Q&A extraction.' },
    { title: 'ATS Resume Analyzer', route: ROUTES.RESUME_ANALYZER, icon: FileSearch, desc: 'Resume ATS score checker and target keyword gap analysis.' },
    { title: 'Skill Roadmap Tree', route: ROUTES.ROADMAP_GENERATOR, icon: Map, desc: 'Node-based interactive step-by-step career path advisor.' },
    { title: 'Interview Simulator', route: ROUTES.INTERVIEW_PREP, icon: Video, desc: 'Mock technical interview simulator with real-time feedback.' },
    { title: 'Leaderboard & XP', route: ROUTES.LEADERBOARD, icon: Trophy, desc: 'Gamification engine with streaks, levels, and badges.' },
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-12 text-slate-100">
      <div className="text-center flex flex-col items-center gap-3">
        <Badge variant="primary">Platform Capabilities</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Complete Suite of <span className="gradient-text">AI Educational Tools</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
          Everything you need to excel in exams, master complex technical topics, and prepare for high-paying engineering careers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool, idx) => {
          const Icon = tool.icon;
          return (
            <Card key={idx} className="flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{tool.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{tool.desc}</p>
              </div>
              <Link to={tool.route}>
                <Button variant="ghost" size="sm" icon={ArrowRight} className="w-full justify-between">
                  Open Tool
                </Button>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
