import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { userService } from '../services/userService';
import { Bell, CheckCircle2, Award, Brain, Activity } from 'lucide-react';

export const Notifications = () => {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    userService.getNotifications().then(setNotifs);
  }, []);

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-xs text-slate-400">Activity updates, quiz results & achievement badges</p>
        </div>
        <button
          onClick={markAllRead}
          className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          Mark all as read
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {notifs.map((n) => (
          <Card
            key={n.id}
            className={`flex items-start justify-between gap-4 p-4 ${
              !n.read ? 'border-blue-500/40 bg-blue-950/20' : 'opacity-70'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-slate-900 border border-white/10 shrink-0">
                <Bell className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-white">{n.title}</span>
                <p className="text-xs text-slate-300">{n.message}</p>
                <span className="text-[10px] text-slate-400 mt-1">{n.time}</span>
              </div>
            </div>
            {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />}
          </Card>
        ))}
      </div>
    </div>
  );
};
