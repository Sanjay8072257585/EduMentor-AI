import React from 'react';
import { Card } from '../common/Card';
import { Award, Compass, Zap, FileCheck, Clock, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export const AchievementsWidget = ({ achievements = [] }) => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-4 h-4 text-blue-400" />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-amber-400" />;
      case 'Award':
        return <Award className="w-4 h-4 text-purple-400" />;
      case 'FileCheck':
        return <FileCheck className="w-4 h-4 text-emerald-400" />;
      default:
        return <Cpu className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Badges & Badges</h3>
            <p className="text-xs text-slate-400">Unlocked milestones</p>
          </div>
        </div>
        <Link to={ROUTES.ACHIEVEMENTS} className="text-xs font-semibold text-blue-400 hover:text-blue-300">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {achievements.slice(0, 4).map((ach) => (
          <div
            key={ach.id}
            className={`p-3 rounded-xl border flex flex-col gap-1.5 transition-all ${
              ach.unlocked
                ? 'bg-purple-950/20 border-purple-500/30'
                : 'bg-slate-900/40 border-white/5 opacity-40'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="p-1.5 rounded-lg bg-slate-800 border border-white/10 shrink-0">
                {getIcon(ach.icon)}
              </div>
              {ach.unlocked && <span className="text-[9px] font-bold text-emerald-400">UNLOCKED</span>}
            </div>
            <span className="text-xs font-bold text-white truncate">{ach.title}</span>
            <p className="text-[10px] text-slate-400 line-clamp-2 leading-tight">{ach.desc}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};
