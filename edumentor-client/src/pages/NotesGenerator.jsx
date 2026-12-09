import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { aiService } from '../services/aiService';
import { useNotification } from '../context/NotificationContext';
import { FileText, Sparkles, Copy, Download, Check } from 'lucide-react';

export const NotesGenerator = () => {
  const [topic, setTopic] = useState('React 19 Server Components Architecture');
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState(null);
  const [copied, setCopied] = useState(false);
  const { addToast } = useNotification();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const result = await aiService.generateNotes(topic);
      setNotes(result);
      addToast(`Masterclass notes generated for ${topic}!`, 'success');
    } catch (err) {
      addToast('Failed to generate notes.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!notes) return;
    navigator.clipboard.writeText(notes.markdown);
    setCopied(true);
    addToast('Markdown notes copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              AI Notes Generator <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Notion-style executive masterclass markdown notes</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="flex gap-3 pt-2">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter any topic, lecture title, or technical subject..."
            className="flex-1 glass-input rounded-xl px-4 py-2.5 text-sm text-white border border-white/10"
            required
          />
          <Button type="submit" variant="primary" isLoading={loading} icon={Sparkles}>
            Generate Notes
          </Button>
        </form>
      </Card>

      {notes && (
        <Card className="flex flex-col gap-6 bg-slate-950/80 border border-white/10 p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white">{notes.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{notes.summary}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="glass" size="sm" onClick={handleCopy} icon={copied ? Check : Copy}>
                {copied ? 'Copied!' : 'Copy Markdown'}
              </Button>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/30 flex flex-col gap-2">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
              Executive Key Takeaways
            </span>
            <ul className="list-disc list-inside text-xs text-slate-200 flex flex-col gap-1.5">
              {notes.keyTakeaways.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Markdown Content Window */}
          <div className="p-6 rounded-xl bg-slate-900 border border-white/10 text-xs sm:text-sm text-slate-200 font-sans leading-relaxed whitespace-pre-wrap">
            {notes.markdown}
          </div>
        </Card>
      )}
    </div>
  );
};
