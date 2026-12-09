import React, { useState } from 'react';
import { Card } from '../common/Card';
import { CheckSquare, Square, Calendar, Plus } from 'lucide-react';
import { MOCK_UPCOMING_GOALS } from '../../constants/mockData';

export const UpcomingGoals = () => {
  const [goals, setGoals] = useState(MOCK_UPCOMING_GOALS);
  const [newGoal, setNewGoal] = useState('');

  const toggleGoal = (id) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  };

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    setGoals([
      ...goals,
      {
        id: `g_${Date.now()}`,
        text: newGoal,
        deadline: 'Upcoming',
        completed: false,
        priority: 'Medium',
      },
    ]);
    setNewGoal('');
  };

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Upcoming Learning Goals</h3>
            <p className="text-xs text-slate-400">Track and check off study milestones</p>
          </div>
        </div>
      </div>

      <form onSubmit={addGoal} className="flex gap-2">
        <input
          type="text"
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          placeholder="Add a new goal..."
          className="flex-1 glass-input rounded-xl px-3.5 py-1.5 text-xs text-white placeholder-slate-500 border border-white/10"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </form>

      <div className="flex flex-col gap-2">
        {goals.map((goal) => (
          <div
            key={goal.id}
            onClick={() => toggleGoal(goal.id)}
            className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
              goal.completed
                ? 'bg-slate-900/40 border-white/5 opacity-60'
                : 'bg-slate-900/70 border-white/10 hover:border-blue-500/30'
            }`}
          >
            <div className="flex items-center gap-3">
              {goal.completed ? (
                <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-500 shrink-0" />
              )}
              <span className={`text-xs text-slate-200 ${goal.completed ? 'line-through' : 'font-medium'}`}>
                {goal.text}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 shrink-0">{goal.deadline}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};
