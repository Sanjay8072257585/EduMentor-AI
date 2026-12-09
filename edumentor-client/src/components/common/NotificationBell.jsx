import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_NOTIFICATIONS } from '../../constants/mockData';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full ring-2 ring-slate-900 animate-pulse" />
        )}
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
              className="absolute right-0 mt-3 w-80 sm:w-96 glass-card rounded-2xl p-4 border border-white/10 shadow-2xl z-50 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <h4 className="text-sm font-semibold text-white">Notifications</h4>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-medium">
                  {unreadCount} new
                </span>
              </div>

              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto">
                {MOCK_NOTIFICATIONS.map((notif) => (
                  <div
                    key={notif.id}
                    className="p-3 rounded-xl hover:bg-white/5 transition-colors border border-white/5 flex flex-col gap-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-400">{notif.title}</span>
                      <span className="text-[10px] text-slate-500">{notif.time}</span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">{notif.message}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t border-white/10 text-center">
                <Link
                  to={ROUTES.NOTIFICATIONS}
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View All Notifications →
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
