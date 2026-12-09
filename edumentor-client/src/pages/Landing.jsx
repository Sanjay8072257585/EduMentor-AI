import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { fadeIn, staggerContainer } from '../animations/variants';
import {
  Sparkles,
  Bot,
  BrainCircuit,
  FileText,
  Map,
  FileSearch,
  Video,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';

export const Landing = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const features = [
    {
      icon: Bot,
      title: 'AI Chat Studio',
      desc: 'Real-time interactive tutor with code execution and custom markdown rendering.',
      badge: 'GPT-4o & Claude 3.5',
    },
    {
      icon: BrainCircuit,
      title: 'Instant Quiz Generator',
      desc: 'Generate custom quizzes with instant grading, detailed explanations, and score tracking.',
      badge: 'Interactive',
    },
    {
      icon: FileText,
      title: 'Notion-Style Notes AI',
      desc: 'Transform complex lectures or concepts into executive masterclass markdown notes.',
      badge: 'Auto-Extract',
    },
    {
      icon: Map,
      title: 'Dynamic Skill Roadmaps',
      desc: 'Interactive node-based career learning trees customized to your target roles.',
      badge: 'Node Graph',
    },
    {
      icon: FileSearch,
      title: 'ATS Resume Analyzer',
      desc: 'Real-time resume scoring, keyword gap analysis, and tailored formatting advice.',
      badge: 'Career Boost',
    },
    {
      icon: Video,
      title: 'AI Interview Prep',
      desc: 'Practice technical & behavioral interviews with real-time feedback and audio scoring.',
      badge: 'Live Simulator',
    },
  ];

  const FAQs = [
    {
      q: 'Is EduMentor-AI really free to start?',
      a: 'Yes! Our Free Scholar tier includes full access to daily AI Chat queries, basic quiz generation, and skill roadmap previews with no credit card required.',
    },
    {
      q: 'Which AI models power EduMentor-AI?',
      a: 'We leverage state-of-the-art models including GPT-4o, Claude 3.5 Sonnet, and custom fine-tuned educational vector models tuned specifically for academic and engineering excellence.',
    },
    {
      q: 'Can I upload custom lecture PDFs and research papers?',
      a: 'Absolutely. Our PDF Summarizer supports papers, textbooks, and slide decks up to 200 pages with instant semantic Q&A and key concept extraction.',
    },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-24 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 flex flex-col items-center text-center gap-8">
        <Badge variant="primary" className="px-4 py-1.5 text-xs tracking-wide">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
          Announcing EduMentor-AI 2.0 with React 19 Support
        </Badge>

        <motion.h1
          variants={fadeIn}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl"
        >
          Master any subject with your personal <span className="gradient-text">Billion-Dollar AI Tutor</span>
        </motion.h1>

        <motion.p
          variants={fadeIn}
          className="text-base sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed"
        >
          Accelerate your learning curve by 10x with intelligent roadmap generators, instant quizzes, PDF summarizers, and AI interview simulators.
        </motion.p>

        <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center gap-4">
          <Link to={ROUTES.DASHBOARD}>
            <Button variant="primary" size="lg" icon={Sparkles}>
              Start Learning Now — Free
            </Button>
          </Link>
          <Link to={ROUTES.FEATURES}>
            <Button variant="glass" size="lg" icon={ArrowRight}>
              Explore Features
            </Button>
          </Link>
        </motion.div>

        {/* Hero Live Mockup Showcase */}
        <motion.div
          variants={fadeIn}
          className="w-full max-w-5xl mt-10 rounded-2xl glass-card border border-white/15 p-4 sm:p-6 shadow-2xl shadow-blue-500/20 relative"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono text-slate-400">edumentor.ai/workspace/chat</span>
            <div className="w-12" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="glass-panel p-4 rounded-xl flex flex-col gap-2 border border-blue-500/30">
              <span className="text-xs font-bold text-blue-400">Student Prompt</span>
              <p className="text-xs text-slate-200">"Explain React 19 Server Actions and generate a 3-question quiz for me."</p>
            </div>
            <div className="md:col-span-2 glass-panel p-4 rounded-xl flex flex-col gap-2 border border-emerald-500/30 bg-slate-950/60">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <Bot className="w-3.5 h-3.5" /> EduMentor AI Response
              </span>
              <p className="text-xs text-slate-300">
                React 19 Server Actions allow functions to execute on the server directly from client form submissions...
              </p>
              <div className="p-2 rounded bg-slate-900 border border-white/10 text-[11px] font-mono text-blue-300">
                Q1: Which hook handles form state in React 19? → [useActionState]
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="flex flex-col gap-12 text-center">
        <div className="flex flex-col items-center gap-3">
          <Badge variant="accent">All-In-One AI Learning Suite</Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Built for Students, Engineers & Lifelong Learners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card key={idx} className="flex flex-col gap-4 text-left">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                    <Icon className="w-6 h-6" />
                  </div>
                  <Badge variant="slate">{item.badge}</Badge>
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="flex flex-col gap-8 max-w-3xl mx-auto w-full">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>
        <div className="flex flex-col gap-3">
          {FAQs.map((faq, index) => (
            <div
              key={index}
              onClick={() => setActiveFaq(activeFaq === index ? null : index)}
              className="glass-card p-5 rounded-2xl cursor-pointer border border-white/10 hover:border-blue-500/40 transition-colors"
            >
              <div className="flex justify-between items-center text-sm font-bold text-white">
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === index ? 'rotate-180 text-blue-400' : ''}`} />
              </div>
              {activeFaq === index && (
                <p className="text-xs text-slate-300 mt-3 pt-3 border-t border-white/10 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="glass-card p-10 sm:p-14 rounded-3xl border border-blue-500/40 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-center flex flex-col items-center gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Ready to supercharge your learning journey?
        </h2>
        <p className="text-sm text-slate-300 max-w-xl">
          Join thousands of students and engineers leveraging EduMentor-AI to ace exams and land top software engineering roles.
        </p>
        <Link to={ROUTES.SIGNUP}>
          <Button variant="primary" size="lg" icon={Sparkles}>
            Get Started Free Today
          </Button>
        </Link>
      </section>
    </motion.div>
  );
};
