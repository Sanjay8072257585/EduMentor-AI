import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { userService } from '../services/userService';
import { Award, Compass, Zap, FileCheck, Clock, Cpu } from 'lucide-react';

export const Achievements = () => {
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    userService.getAchievements().then(setAchievements);
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-blue-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-purple-400" />;
      case 'FileCheck':
        return <FileCheck className="w-6 h-6 text-emerald-400" />;
      default:
        return <Cpu className="w-6 h-6 text-slate-400" />;
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gamification & Badges</h1>
          <p className="text-xs text-slate-400">Milestones unlocked during your learning journey</p>
        </div>
        <Badge variant="accent">
          {achievements.filter((a) => a.unlocked).length} / {achievements.length} Unlocked
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {achievements.map((ach) => (
          <Card
            key={ach.id}
            className={`flex flex-col gap-3 p-6 ${
              ach.unlocked
                ? 'border-purple-500/40 bg-purple-950/20 glow-purple'
                : 'border-white/10 opacity-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-slate-900 border border-white/10">{getIcon(ach.icon)}</div>
              <Badge variant={ach.unlocked ? 'accent' : 'slate'}>
                {ach.unlocked ? 'UNLOCKED' : 'LOCKED'}
              </Badge>
            </div>

            <h3 className="text-base font-bold text-white">{ach.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{ach.desc}</p>

            {ach.unlocked && <span className="text-[10px] text-slate-400">Unlocked on {ach.date}</span>}
          </Card>
        ))}
      </div>
    </div>
  );
};
