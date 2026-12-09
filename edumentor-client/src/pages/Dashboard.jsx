import React, { useEffect, useState } from 'react';
import { WelcomeCard } from '../components/dashboard/WelcomeCard';
import { DailyProgress } from '../components/dashboard/DailyProgress';
import { StudyTimeCard } from '../components/dashboard/StudyTimeCard';
import { AIAssistantWidget } from '../components/dashboard/AIAssistantWidget';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { LeaderboardWidget } from '../components/dashboard/LeaderboardWidget';
import { SkillGraph } from '../components/dashboard/SkillGraph';
import { UpcomingGoals } from '../components/dashboard/UpcomingGoals';
import { AchievementsWidget } from '../components/dashboard/AchievementsWidget';
import { userService } from '../services/userService';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userService.getDashboardData().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <LoadingSpinner size="lg" />
        <span className="text-xs text-slate-400 font-mono animate-pulse">
          Loading EduMentor AI Workspace...
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top Welcome Header */}
      <WelcomeCard user={data.user} />

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Daily Target & Goals */}
        <DailyProgress progress={data.stats.dailyProgress} />

        {/* Weekly Study Activity Chart */}
        <StudyTimeCard weeklyData={data.stats.weeklyActivity} />

        {/* Quick AI Assistant Widget */}
        <AIAssistantWidget />

        {/* Skill Graph Matrix */}
        <SkillGraph skills={data.user.skills} />

        {/* Recent Activity Log */}
        <RecentActivity activities={data.recentActivities} />

        {/* Leaderboard Top Performers */}
        <LeaderboardWidget leaderboard={data.leaderboard} />

        {/* Upcoming Goals Checklist */}
        <UpcomingGoals />

        {/* Badges & Achievements */}
        <div className="md:col-span-2">
          <AchievementsWidget achievements={data.achievements} />
        </div>
      </div>
    </div>
  );
};
