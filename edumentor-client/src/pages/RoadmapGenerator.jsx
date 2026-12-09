import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { aiService } from '../services/aiService';
import { useNotification } from '../context/NotificationContext';
import { Map, Sparkles, CheckCircle2, Clock, ArrowDown } from 'lucide-react';

export const RoadmapGenerator = () => {
  const [goal, setGoal] = useState('Full-Stack AI Software Engineer');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState(null);
  const { addToast } = useNotification();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setLoading(true);
    try {
      const result = await aiService.generateRoadmap(goal);
      setRoadmap(result);
      addToast(`Generated 12-week roadmap for ${goal}!`, 'success');
    } catch (err) {
      addToast('Failed to generate roadmap.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
            <Map className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              Interactive AI Skill Roadmap <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Node-based structured learning tree for any tech stack</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="flex gap-3 pt-2">
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Target role or technology (e.g., Full-Stack AI Engineer)..."
            className="flex-1 glass-input rounded-xl px-4 py-2.5 text-sm text-white border border-white/10"
            required
          />
          <Button type="submit" variant="primary" isLoading={loading} icon={Map}>
            Generate Roadmap
          </Button>
        </form>
      </Card>

      {roadmap && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-lg font-bold text-white">{roadmap.title}</h2>
            <div className="flex items-center gap-2">
              <Badge variant="primary">{roadmap.estimatedWeeks} Weeks</Badge>
              <Badge variant="accent">{roadmap.difficulty}</Badge>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 relative">
            {roadmap.nodes.map((node, index) => (
              <React.Fragment key={node.id}>
                <Card className={`w-full flex flex-col gap-2 p-6 border ${
                  node.status === 'completed'
                    ? 'border-emerald-500/40 bg-emerald-950/20'
                    : node.status === 'in-progress'
                    ? 'border-blue-500/40 bg-blue-950/30 glow-blue'
                    : 'border-white/10 opacity-70'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-blue-400 uppercase">
                      {node.duration}
                    </span>
                    {node.status === 'completed' ? (
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </span>
                    ) : node.status === 'in-progress' ? (
                      <span className="text-xs font-bold text-blue-400 flex items-center gap-1">
                        <Clock className="w-4 h-4 animate-pulse" /> In Progress
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">Upcoming</span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white">{node.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{node.desc}</p>
                </Card>

                {index < roadmap.nodes.length - 1 && (
                  <div className="p-2 rounded-full bg-slate-900 border border-white/10 text-slate-400">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
