import React from 'react';
import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';
import { Cpu } from 'lucide-react';

export const SkillGraph = ({ skills = [] }) => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Skill Matrix</h3>
            <p className="text-xs text-slate-400">Mastery percentages across domains</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-200">{skill.name}</span>
              <span className="text-[11px] text-slate-400 font-mono">{skill.progress}%</span>
            </div>
            <ProgressBar progress={skill.progress} variant="accent" showLabel={false} />
          </div>
        ))}
      </div>
    </Card>
  );
};
