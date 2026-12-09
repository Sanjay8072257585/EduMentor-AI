import React from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Compass, Sparkles, TrendingUp, Award, DollarSign } from 'lucide-react';

export const CareerGuidance = () => {
  const careerPaths = [
    {
      title: 'Senior Full-Stack AI Engineer',
      salary: '$160,000 - $240,000',
      match: '94% Match',
      demand: 'Extremely High',
      keySkills: ['React 19 & Next.js', 'Python & PyTorch', 'System Architecture', 'Vector DB RAG'],
    },
    {
      title: 'AI Systems & Cloud Architect',
      salary: '$180,000 - $280,000',
      match: '88% Match',
      demand: 'High Growth',
      keySkills: ['Distributed Systems', 'Docker & Kubernetes', 'LLM Infrastructure', 'Caching'],
    },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              AI Career Pathway Advisor <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Personalized career trajectory & salary projections</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-semibold text-slate-200">
              Current Profile Assessment: Stanford CS Senior Scholar
            </span>
          </div>
          <Badge variant="accent">94% Target Fit</Badge>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {careerPaths.map((path, idx) => (
          <Card key={idx} className="flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Badge variant="primary">{path.match}</Badge>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> {path.demand}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{path.title}</h3>
              <div className="text-base font-extrabold text-amber-400 flex items-center gap-1">
                <DollarSign className="w-4 h-4" /> {path.salary}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {path.keySkills.map((skill, sIdx) => (
                  <span key={sIdx} className="text-[11px] px-2 py-1 rounded bg-slate-900 border border-white/10 text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <Button variant="glass" size="sm" icon={Compass}>
              View Recommended Roadmap
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
