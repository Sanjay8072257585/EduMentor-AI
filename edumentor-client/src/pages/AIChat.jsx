import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { aiService } from '../services/aiService';
import { Bot, Send, User, Sparkles, Code, Cpu, ChevronDown, Copy } from 'lucide-react';

export const AIChat = () => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      model: 'GPT-4o EduMentor Pro',
      text: 'Hello Alex! I am your Senior AI Mentor. What subject or engineering concept would you like to master today?',
      timestamp: '10:00 AM',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState('GPT-4o EduMentor Pro');

  const presets = [
    'Explain React 19 Server Actions vs standard REST',
    'How does RAG work with Vector Databases?',
    'Design a high-concurrency Rate Limiter in Redis',
  ];

  const handleSend = async (textToSend) => {
    const messageText = textToSend || input;
    if (!messageText.trim() || loading) return;

    const userMsg = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const aiReply = await aiService.sendMessage(messageText, messages, selectedModel);
      setMessages((prev) => [...prev, aiReply]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-4">
      {/* Studio Header */}
      <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white flex items-center gap-2">
              AI Chat Studio <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Contextual Tutor & Code Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="glass-input rounded-xl px-3 py-1.5 text-xs text-slate-200 border border-white/10"
          >
            <option value="GPT-4o EduMentor Pro" className="bg-slate-900 text-white">GPT-4o EduMentor Pro</option>
            <option value="Claude 3.5 Sonnet" className="bg-slate-900 text-white">Claude 3.5 Sonnet</option>
            <option value="EduMentor Alpha Vector" className="bg-slate-900 text-white">EduMentor Alpha Vector</option>
          </select>
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 glass-card rounded-2xl p-4 overflow-y-auto flex flex-col gap-4 border border-white/10 bg-slate-950/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed flex flex-col gap-2 ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white rounded-tr-none'
                : 'glass-panel border border-white/10 text-slate-200 rounded-tl-none'
            }`}>
              <div className="flex items-center justify-between gap-4 text-[10px] text-slate-400">
                <span className="font-semibold">{msg.sender === 'user' ? 'You' : msg.model}</span>
                <span>{msg.timestamp}</span>
              </div>
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-blue-400 font-mono animate-pulse p-2">
            <Bot className="w-4 h-4 animate-spin" /> EduMentor AI is formulating response...
          </div>
        )}
      </div>

      {/* Prompt Presets */}
      <div className="flex items-center gap-2 overflow-x-auto py-1">
        {presets.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(preset)}
            className="text-xs px-3 py-1.5 rounded-full glass-card border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 shrink-0 transition-colors"
          >
            ⚡ {preset}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI Mentor anything..."
          className="flex-1 glass-input rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 border border-white/10"
        />
        <Button type="submit" variant="primary" isLoading={loading} icon={Send}>
          Send
        </Button>
      </form>
    </div>
  );
};
