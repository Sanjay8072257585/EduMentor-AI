import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Avatar } from '../components/common/Avatar';
import { Badge } from '../components/common/Badge';
import { userService } from '../services/userService';
import { Trophy, Flame, Zap } from 'lucide-react';

export const Leaderboard = () => {
  const [list, setList] = useState([]);

  useEffect(() => {
    userService.getLeaderboard().then(setList);
  }, []);

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Global Scholar Leaderboard</h1>
          <p className="text-xs text-slate-400">Top ranked students and AI practitioners this month</p>
        </div>
        <Badge variant="primary">Updated Hourly</Badge>
      </div>

      <div className="flex flex-col gap-3">
        {list.map((user) => (
          <Card
            key={user.rank}
            className={`flex items-center justify-between gap-4 p-4 ${
              user.isUser ? 'border-2 border-blue-500 bg-blue-950/30' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-slate-900 border border-white/10 text-xs font-extrabold text-white flex items-center justify-center">
                #{user.rank}
              </span>
              <Avatar src={user.avatar} name={user.name} size="md" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  {user.name} {user.isUser && <Badge variant="primary">YOU</Badge>}
                </span>
                <span className="text-xs text-slate-400">Level {user.level} Master Scholar</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                <Flame className="w-4 h-4 fill-amber-400" /> {user.streak} Days
              </div>
              <span className="text-sm font-extrabold text-slate-100">{user.xp.toLocaleString()} XP</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
