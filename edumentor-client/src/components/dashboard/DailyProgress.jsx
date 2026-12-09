import React from 'react';
import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';
import { Target, TrendingUp, CheckCircle } from 'lucide-react';

export const DailyProgress = ({ progress = 82 }) => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Daily Target</h3>
            <p className="text-xs text-slate-400">Goals & Quiz Objectives</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> +12% vs yesterday
        </span>
      </div>

      <ProgressBar progress={progress} variant="accent" showLabel={false} />

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col">
          <span className="text-[11px] text-slate-400">Quizzes Passed</span>
          <span className="text-lg font-bold text-white">4 / 5</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col">
          <span className="text-[11px] text-slate-400">Target Score</span>
          <span className="text-lg font-bold text-emerald-400">92.5%</span>
        </div>
      </div>
    </Card>
  );
};
