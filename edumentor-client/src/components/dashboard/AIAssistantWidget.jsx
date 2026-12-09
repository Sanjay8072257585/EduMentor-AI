import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Bot, Send, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export const AIAssistantWidget = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState(
    'Hello Alex! I am your AI Mentor. Ask me anything about React 19, System Architecture, or exam prep.'
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setResponse(
        `Great question about "${prompt}"! Modern software engineering prioritizes modularity, micro-frontends, and automated testing pipelines.`
      );
      setPrompt('');
      setLoading(false);
    }, 600);
  };

  return (
    <Card className="flex flex-col gap-4 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-blue-500/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-1.5">
              EduMentor Assistant <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </h3>
            <p className="text-xs text-slate-400">Instant AI learning tutor</p>
          </div>
        </div>
        <Link to={ROUTES.AI_CHAT} className="text-xs font-semibold text-blue-400 hover:text-blue-300">
          Full Screen Studio →
        </Link>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 text-xs text-slate-200 leading-relaxed min-h-[90px] flex items-start gap-2">
        <Bot className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <p>{response}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask a quick concept or question..."
          className="flex-1 glass-input rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 border border-white/10"
        />
        <Button type="submit" variant="primary" size="sm" isLoading={loading} icon={Send}>
          Ask
        </Button>
      </form>
    </Card>
  );
};
