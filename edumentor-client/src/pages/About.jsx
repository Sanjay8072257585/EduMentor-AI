import React from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Cpu, Target, Award, Users, ShieldCheck, Sparkles } from 'lucide-react';

export const About = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col gap-12 text-slate-100">
      <div className="text-center flex flex-col items-center gap-4">
        <Badge variant="primary">Our Mission</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Democratizing <span className="gradient-text">World-Class AI Education</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
          EduMentor-AI was built with a single goal: to provide every student and developer on Earth with an elite, personalized 1-on-1 AI mentor available 24/7.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex flex-col gap-3">
          <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30 w-fit">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Precision Learning</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every quiz, roadmap, and summary is custom generated based on your real-time performance and skill gaps.
          </p>
        </Card>

        <Card className="flex flex-col gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 w-fit">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">React 19 & Modern Tech</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Engineered with zero latency, high-performance UI components, glassmorphism design tokens, and smooth animations.
          </p>
        </Card>

        <Card className="flex flex-col gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 w-fit">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Zoho Catalyst Backend Ready</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Architected clean mock services designed for immediate plug-and-play connection to Zoho Catalyst cloud functions.
          </p>
        </Card>
      </div>
    </div>
  );
};
