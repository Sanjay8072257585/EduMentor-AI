import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Avatar } from './Avatar';
import { ROUTES } from '../../constants/routes';
import { User, Settings, LogOut, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';

export const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-white/5 transition-colors focus:outline-none border border-transparent hover:border-white/10"
      >
        <Avatar src={user?.avatar} name={user?.name} size="sm" />
        <div className="hidden md:flex flex-col text-left">
          <span className="text-xs font-semibold text-white leading-tight">{user?.name}</span>
          <span className="text-[10px] text-blue-400 font-medium leading-tight">{user?.tier}</span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-3 w-64 glass-card rounded-2xl p-2 border border-white/10 shadow-2xl z-50 backdrop-blur-xl"
            >
              <div className="p-3 border-b border-white/10 flex items-center gap-3">
                <Avatar src={user?.avatar} name={user?.name} size="md" />
                <div className="flex flex-col overflow-hidden">
                  <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                </div>
              </div>

              <div className="py-2 flex flex-col gap-1">
                <Link
                  to={ROUTES.PROFILE}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  <User className="w-4 h-4 text-blue-400" />
                  <span>My Profile</span>
                </Link>

                <Link
                  to={ROUTES.SETTINGS}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  <Settings className="w-4 h-4 text-purple-400" />
                  <span>Settings & API Keys</span>
                </Link>

                <Link
                  to={ROUTES.PRICING}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/10 rounded-xl transition-colors border border-amber-500/20 my-1"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Upgrade to Pro Scholar</span>
                </Link>
              </div>

              <div className="pt-2 border-t border-white/10">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
