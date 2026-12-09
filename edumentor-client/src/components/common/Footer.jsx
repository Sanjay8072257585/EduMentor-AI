import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { Cpu, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="glass-panel border-t border-white/10 bg-slate-950/80 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link to={ROUTES.HOME} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-emerald-400 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                EduMentor<span className="gradient-text">AI</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The ultimate AI-powered education platform designed to accelerate learning through personalized tutoring, AI study tools, instant quiz generation, and structured career roadmaps.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-blue-500 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-blue-500 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-blue-500 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div className="flex flex-col gap-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Product & Tools</h5>
            <Link to={ROUTES.AI_CHAT} className="text-xs hover:text-white transition-colors">AI Chat Studio</Link>
            <Link to={ROUTES.QUIZ_GENERATOR} className="text-xs hover:text-white transition-colors">Quiz Generator</Link>
            <Link to={ROUTES.NOTES_GENERATOR} className="text-xs hover:text-white transition-colors">Notes Generator</Link>
            <Link to={ROUTES.ROADMAP_GENERATOR} className="text-xs hover:text-white transition-colors">Roadmap Generator</Link>
            <Link to={ROUTES.RESUME_ANALYZER} className="text-xs hover:text-white transition-colors">Resume Analyzer</Link>
          </div>

          {/* Links Col 2 */}
          <div className="flex flex-col gap-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h5>
            <Link to={ROUTES.FEATURES} className="text-xs hover:text-white transition-colors">All Features</Link>
            <Link to={ROUTES.PRICING} className="text-xs hover:text-white transition-colors">Pricing Plans</Link>
            <Link to={ROUTES.LEADERBOARD} className="text-xs hover:text-white transition-colors">Global Leaderboard</Link>
            <Link to={ROUTES.MY_COURSES} className="text-xs hover:text-white transition-colors">My Courses</Link>
            <Link to={ROUTES.ABOUT} className="text-xs hover:text-white transition-colors">About Us</Link>
          </div>

          {/* Links Col 3 */}
          <div className="flex flex-col gap-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Company</h5>
            <Link to={ROUTES.CONTACT} className="text-xs hover:text-white transition-colors">Contact Support</Link>
            <a href="#" className="text-xs hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-xs hover:text-white transition-colors">Zoho Catalyst Backend</a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} EduMentor-AI Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for global learners.
          </p>
        </div>
      </div>
    </footer>
  );
};
