import React, { useState, useRef } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { aiService } from '../services/aiService';
import { useNotification } from '../context/NotificationContext';
import { FileCheck2, UploadCloud, BookOpen, HelpCircle, Sparkles, FileText } from 'lucide-react';

export const PDFSummarizer = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const { addToast } = useNotification();

  const processPDF = async (fileToSummarize) => {
    setLoading(true);
    try {
      const fileName = fileToSummarize ? fileToSummarize.name : 'Attention_Is_All_You_Need_Transformer.pdf';
      const result = await aiService.summarizePDF(fileName);
      setSummary(result);
      addToast(`PDF "${fileName}" processed successfully!`, 'success');
    } catch (err) {
      addToast('Failed to process PDF: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      processPDF(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
      processPDF(file);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".pdf,.txt,.doc,.docx"
        className="hidden"
      />

      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              PDF Research & Textbook Summarizer <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Extract semantic key takeaways & ask questions from any paper</p>
          </div>
        </div>

        {/* Upload Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`p-8 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-blue-400 bg-blue-950/40 scale-[1.01]'
              : 'border-white/15 bg-slate-950/50 hover:border-blue-500/50 hover:bg-slate-900/50'
          }`}
        >
          <div className="p-3 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <UploadCloud className="w-8 h-8" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-white">
              {selectedFile ? `Selected: ${selectedFile.name}` : 'Click or Drag & Drop your PDF / Textbook Paper here'}
            </span>
            <span className="text-xs text-slate-400">Supports PDF, DOCX, TXT (Max 50MB)</span>
          </div>

          <div className="flex items-center gap-3 mt-2" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="primary"
              size="sm"
              isLoading={loading}
              onClick={() => fileInputRef.current?.click()}
              icon={FileText}
            >
              Choose PDF & Summarize
            </Button>
            <Button
              variant="secondary"
              size="sm"
              isLoading={loading}
              onClick={() => processPDF(null)}
              icon={Sparkles}
            >
              Summarize Sample Paper
            </Button>
          </div>
        </div>
      </Card>

      {summary && (
        <div className="flex flex-col gap-6">
          <Card className="flex flex-col gap-4 bg-slate-950/80 border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h2 className="text-lg font-bold text-white">{summary.title}</h2>
                <span className="text-xs text-slate-400">{summary.fileName} • {summary.pageCount} Pages • {summary.readTime} Read</span>
              </div>
              <Badge variant="accent">PDF Processed</Badge>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Executive Summary</span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed p-4 rounded-xl bg-slate-900 border border-white/5">
                {summary.executiveSummary}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Core Breakthroughs & Concepts</span>
              <ul className="list-disc list-inside text-xs text-slate-300 flex flex-col gap-2">
                {summary.keyConcepts.map((concept, idx) => (
                  <li key={idx} className="p-2 rounded bg-slate-900/60 border border-white/5">{concept}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1">
                <HelpCircle className="w-4 h-4" /> AI Suggested Comprehension Questions
              </span>
              <div className="flex flex-col gap-2">
                {summary.suggestedQuestions.map((q, i) => (
                  <div key={i} className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/20 text-xs text-slate-200">
                    ❓ {q}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
