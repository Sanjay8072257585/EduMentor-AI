import React from 'react';
import { Card } from '../common/Card';
import { Avatar } from '../common/Avatar';
import { Trophy, Medal, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export const LeaderboardWidget = ({ leaderboard = [] }) => {
  const getBadgeColor = (rank) => {
    switch (rank) {
      case 1:
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 2:
        return 'text-slate-300 bg-slate-400/10 border-slate-400/30';
      case 3:
        return 'text-amber-600 bg-amber-700/10 border-amber-700/30';
      default:
        return 'text-slate-400 bg-slate-800 border-white/5';
    }
  };

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Global Leaderboard</h3>
            <p className="text-xs text-slate-400">Top XP Earners This Month</p>
          </div>
        </div>
        <Link to={ROUTES.LEADERBOARD} className="text-xs font-semibold text-blue-400 hover:text-blue-300">
          View All →
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        {leaderboard.slice(0, 5).map((user) => (
          <div
            key={user.rank}
            className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
              user.isUser
                ? 'bg-blue-600/15 border-blue-500/40 shadow-sm'
                : 'bg-slate-900/50 border-white/5 hover:bg-slate-800/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`w-6 h-6 rounded-full border text-xs font-extrabold flex items-center justify-center ${getBadgeColor(user.rank)}`}>
                {user.rank}
              </span>
              <Avatar src={user.avatar} name={user.name} size="sm" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-white flex items-center gap-1">
                  {user.name} {user.isUser && <span className="text-[10px] text-blue-400">(You)</span>}
                </span>
                <span className="text-[10px] text-slate-400">Lvl {user.level} Scholar</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-[11px] font-bold text-amber-400">
                <Flame className="w-3.5 h-3.5 fill-amber-400" />
                <span>{user.streak}d</span>
              </div>
              <span className="text-xs font-bold text-slate-200">{user.xp.toLocaleString()} XP</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
