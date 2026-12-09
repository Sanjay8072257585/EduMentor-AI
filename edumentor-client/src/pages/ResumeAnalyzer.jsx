import React, { useState, useRef } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import { aiService } from '../services/aiService';
import { useNotification } from '../context/NotificationContext';
import { FileSearch, UploadCloud, CheckCircle2, XCircle, AlertCircle, Sparkles, FileText, RefreshCw } from 'lucide-react';

export const ResumeAnalyzer = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const { addToast } = useNotification();

  const processFile = async (fileToAnalyze) => {
    setLoading(true);
    try {
      const fileName = fileToAnalyze ? fileToAnalyze.name : 'Alex_Rivera_Resume_2026.pdf';
      const result = await aiService.analyzeResume(fileName);
      setAnalysis(result);
      addToast(`Resume "${fileName}" analyzed successfully! ATS Score: ${result.atsScore}/100`, 'success');
    } catch (err) {
      addToast('Error analyzing resume: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      processFile(file);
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
      processFile(file);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".pdf,.docx,.doc,.txt"
        className="hidden"
      />

      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
            <FileSearch className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              ATS Resume Analyzer <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Scan your resume against modern tech ATS scanners</p>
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
              {selectedFile ? `Selected: ${selectedFile.name}` : 'Click or Drag & Drop your PDF/Word Resume here'}
            </span>
            <span className="text-xs text-slate-400">Supports PDF, DOCX, TXT (Max 10MB)</span>
          </div>

          <div className="flex items-center gap-3 mt-2" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="primary"
              size="sm"
              isLoading={loading}
              onClick={() => fileInputRef.current?.click()}
              icon={FileText}
            >
              Choose File & Analyze
            </Button>
            <Button
              variant="secondary"
              size="sm"
              isLoading={loading}
              onClick={() => processFile(null)}
              icon={Sparkles}
            >
              Analyze Sample Resume
            </Button>
          </div>
        </div>
      </Card>

      {analysis && (
        <div className="flex flex-col gap-6">
          {/* Score Header Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="flex flex-col gap-2 text-center items-center justify-center border-emerald-500/30 bg-emerald-950/20">
              <span className="text-xs text-slate-400">Overall Match Score</span>
              <span className="text-4xl font-extrabold text-emerald-400">{analysis.overallScore}%</span>
            </Card>
            <Card className="flex flex-col gap-2 text-center items-center justify-center border-blue-500/30 bg-blue-950/20">
              <span className="text-xs text-slate-400">ATS Formatting Score</span>
              <span className="text-4xl font-extrabold text-blue-400">{analysis.atsScore}%</span>
            </Card>
            <Card className="flex flex-col gap-2 text-center items-center justify-center border-purple-500/30 bg-purple-950/20">
              <span className="text-xs text-slate-400">Action Impact Score</span>
              <span className="text-4xl font-extrabold text-purple-400">{analysis.impactScore}%</span>
            </Card>
          </div>

          {/* Keyword Gap Matrix */}
          <Card className="flex flex-col gap-4">
            <h3 className="text-base font-bold text-white">Technical Keyword Audit</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {analysis.keywordAnalysis.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-between"
                >
                  <span className="text-xs font-semibold text-slate-200">{item.word}</span>
                  {item.status === 'Present' ? (
                    <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Present ({item.count})
                    </span>
                  ) : item.status === 'Missing' ? (
                    <span className="text-xs text-red-400 font-bold flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Missing
                    </span>
                  ) : (
                    <span className="text-xs text-amber-400 font-bold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Weak Impact
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Recommendations */}
          <Card className="flex flex-col gap-3 border-amber-500/30 bg-amber-950/10">
            <h3 className="text-base font-bold text-amber-400">Tailored Resume Recommendations</h3>
            <ul className="list-disc list-inside text-xs text-slate-200 flex flex-col gap-2">
              {analysis.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
};
