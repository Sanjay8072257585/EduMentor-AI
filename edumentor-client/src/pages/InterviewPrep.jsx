import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Video, Mic, Sparkles, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

export const InterviewPrep = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const startSimulation = () => {
    setIsSimulating(true);
    setFeedback(null);
    setTimeout(() => {
      setIsSimulating(false);
      setFeedback({
        score: 92,
        clarity: '95%',
        confidence: '90%',
        technicalAccuracy: '94%',
        question: 'Explain how React 19 handles async transition states with useTransition.',
        strengths: [
          'Excellent structural breakdown of optimistic state updates.',
          'Precise terminology regarding background re-renders without blocking UI thread.',
        ],
        improvements: [
          'Elaborate slightly on error boundary fallbacks during server failures.',
        ],
      });
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
            <Video className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              AI Technical Interview Simulator <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Practice mock engineering interviews with live feedback</p>
          </div>
        </div>

        {/* Video Camera Preview Container */}
        <div className="relative aspect-video w-full rounded-2xl glass-card border border-white/10 bg-slate-950 overflow-hidden flex flex-col items-center justify-center gap-4">
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-mono text-slate-300">REC • Live AI Interviewer Active</span>
          </div>

          <Video className="w-16 h-16 text-slate-600" />
          <p className="text-xs text-slate-400 max-w-xs text-center">
            {isSimulating
              ? 'Analyzing speech clarity, code logic, and confidence...'
              : 'Click Start to begin 3-minute mock interview round.'}
          </p>

          <Button
            variant="primary"
            size="md"
            isLoading={isSimulating}
            onClick={startSimulation}
            icon={Mic}
          >
            {isSimulating ? 'Evaluating...' : 'Start Mock Interview Round'}
          </Button>
        </div>
      </Card>

      {feedback && (
        <Card className="flex flex-col gap-6 bg-slate-950/80 border border-white/10">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-lg font-bold text-white">Interview Evaluation Report</h2>
            <span className="text-base font-extrabold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
              Score: {feedback.score}/100
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
              <span className="text-[11px] text-slate-400">Speech Clarity</span>
              <p className="text-lg font-bold text-blue-400">{feedback.clarity}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
              <span className="text-[11px] text-slate-400">Confidence Rating</span>
              <p className="text-lg font-bold text-emerald-400">{feedback.confidence}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
              <span className="text-[11px] text-slate-400">Technical Depth</span>
              <p className="text-lg font-bold text-purple-400">{feedback.technicalAccuracy}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Strong Answers & Delivery
            </span>
            <ul className="list-disc list-inside text-xs text-slate-300 flex flex-col gap-1">
              {feedback.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" /> Areas for Improvement
            </span>
            <ul className="list-disc list-inside text-xs text-slate-300 flex flex-col gap-1">
              {feedback.improvements.map((imp, i) => (
                <li key={i}>{imp}</li>
              ))}
            </ul>
          </div>
        </Card>
      )}
    </div>
  );
};
