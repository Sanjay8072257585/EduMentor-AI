import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { aiService } from '../services/aiService';
import { useNotification } from '../context/NotificationContext';
import confetti from 'canvas-confetti';
import { BrainCircuit, CheckCircle2, XCircle, Sparkles, RefreshCw, Trophy } from 'lucide-react';

export const QuizGenerator = () => {
  const [topic, setTopic] = useState('React 19 & Modern Web Architecture');
  const [questionCount, setQuestionCount] = useState(3);
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState(null);

  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const { addToast } = useNotification();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setQuiz(null);
    setUserAnswers({});
    setSubmitted(false);

    try {
      const result = await aiService.generateQuiz(topic, questionCount, difficulty);
      setQuiz(result);
      addToast(`Generated ${result.totalQuestions} questions for ${topic}!`, 'success');
    } catch (err) {
      addToast('Failed to generate quiz.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (qId, optionIdx) => {
    if (submitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmitQuiz = () => {
    if (!quiz) return;
    let correctCount = 0;
    quiz.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });

    const finalPercent = Math.round((correctCount / quiz.questions.length) * 100);
    setScore(finalPercent);
    setSubmitted(true);

    if (finalPercent >= 80) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      addToast(`Superb! You scored ${finalPercent}% and earned +250 XP!`, 'success');
    } else {
      addToast(`Quiz complete. You scored ${finalPercent}%.`, 'info');
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Generator Config Card */}
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              AI Quiz Generator <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">Generate custom tests with detailed explanations</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="sm:col-span-3 flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase text-slate-300">Topic or Subject</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. System Design, React 19, Python Data Structures"
              className="glass-input rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 border border-white/10"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase text-slate-300">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="glass-input rounded-xl px-4 py-2.5 text-xs text-white border border-white/10"
            >
              <option value="Beginner" className="bg-slate-900">Beginner</option>
              <option value="Intermediate" className="bg-slate-900">Intermediate</option>
              <option value="Advanced" className="bg-slate-900">Advanced / Principal</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase text-slate-300">Questions</label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(e.target.value)}
              className="glass-input rounded-xl px-4 py-2.5 text-xs text-white border border-white/10"
            >
              <option value={3} className="bg-slate-900">3 Questions</option>
              <option value={5} className="bg-slate-900">5 Questions</option>
              <option value={10} className="bg-slate-900">10 Questions</option>
            </select>
          </div>

          <div className="flex items-end">
            <Button type="submit" variant="primary" isLoading={loading} icon={BrainCircuit} className="w-full">
              Generate AI Quiz
            </Button>
          </div>
        </form>
      </Card>

      {/* Generated Quiz Window */}
      {quiz && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Quiz: {quiz.topic} <Badge variant="primary">{quiz.difficulty}</Badge>
            </h2>
            {submitted && (
              <span className="text-base font-extrabold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                Score: {score}%
              </span>
            )}
          </div>

          <div className="flex flex-col gap-4">
            {quiz.questions.map((q, idx) => {
              const selectedOpt = userAnswers[q.id];
              return (
                <Card key={q.id} className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-white">
                      Q{idx + 1}. {q.question}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedOpt === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let btnStyle = 'bg-slate-900/60 border-white/10 text-slate-300 hover:bg-slate-800/80';
                      if (submitted) {
                        if (isCorrect) btnStyle = 'bg-emerald-600/20 border-emerald-500 text-emerald-300 font-bold';
                        else if (isSelected) btnStyle = 'bg-red-600/20 border-red-500 text-red-300';
                      } else if (isSelected) {
                        btnStyle = 'bg-blue-600/30 border-blue-500 text-white font-bold';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleOptionSelect(q.id, optIdx)}
                          className={`p-3 rounded-xl border text-xs text-left transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                          {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-400" />}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-2 p-3 rounded-xl bg-slate-950/80 border border-white/5 text-xs text-slate-300 leading-relaxed">
                      <span className="font-bold text-blue-400">Explanation: </span>
                      {q.explanation}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {!submitted ? (
            <Button
              onClick={handleSubmitQuiz}
              variant="accent"
              size="lg"
              isDisabled={Object.keys(userAnswers).length < quiz.questions.length}
              icon={Trophy}
            >
              Submit Quiz & Grade
            </Button>
          ) : (
            <Button onClick={handleGenerate} variant="primary" size="lg" icon={RefreshCw}>
              Retake / Try Another Quiz
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
