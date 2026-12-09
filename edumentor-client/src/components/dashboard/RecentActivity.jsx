import React from 'react';
import { Card } from '../common/Card';
import { Brain, Map, FileText, Video, Activity } from 'lucide-react';

export const RecentActivity = ({ activities = [] }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'quiz':
        return <Brain className="w-4 h-4 text-purple-400" />;
      case 'roadmap':
        return <Map className="w-4 h-4 text-emerald-400" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-blue-400" />;
      default:
        return <Video className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Recent Activity</h3>
            <p className="text-xs text-slate-400">Latest completed milestones</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {activities.map((act) => (
          <div
            key={act.id}
            className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between gap-3 hover:bg-slate-800/60 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-800 border border-white/10 shrink-0">
                {getIcon(act.type)}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-100 line-clamp-1">{act.title}</span>
                <span className="text-[10px] text-slate-400">{act.time}</span>
              </div>
            </div>
            {act.score && (
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                {act.score}
              </span>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
