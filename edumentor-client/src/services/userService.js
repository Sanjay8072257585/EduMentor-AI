import { catalystAPI } from './catalystAPI';
import {
  MOCK_USER,
  MOCK_STATS,
  MOCK_RECENT_ACTIVITIES,
  MOCK_LEADERBOARD,
  MOCK_ACHIEVEMENTS,
  MOCK_UPCOMING_GOALS,
  MOCK_NOTIFICATIONS,
} from '../constants/mockData';

const fallback = (mockData, label) => {
  console.warn(`[userService] ${label}: using mock data`);
  return mockData;
};

export const userService = {
  async getDashboardData() {
    try {
      const result = await catalystAPI.getDashboard();
      const data = result?.data || result;
      return {
        user: data?.user || MOCK_USER,
        stats: data?.stats || MOCK_STATS,
        recentActivities: data?.recent_activities || data?.recentActivities || MOCK_RECENT_ACTIVITIES,
        leaderboard: data?.leaderboard || MOCK_LEADERBOARD,
        achievements: data?.achievements || MOCK_ACHIEVEMENTS,
        goals: data?.goals || data?.upcoming_goals || MOCK_UPCOMING_GOALS,
      };
    } catch (err) {
      console.error('[userService] getDashboardData error:', err);
      return {
        user: MOCK_USER,
        stats: MOCK_STATS,
        recentActivities: MOCK_RECENT_ACTIVITIES,
        leaderboard: MOCK_LEADERBOARD,
        achievements: MOCK_ACHIEVEMENTS,
        goals: MOCK_UPCOMING_GOALS,
      };
    }
  },

  async getLeaderboard() {
    try {
      const result = await catalystAPI.getLeaderboard();
      return result?.data || result || MOCK_LEADERBOARD;
    } catch (err) {
      return fallback(MOCK_LEADERBOARD, 'getLeaderboard');
    }
  },

  async getAchievements() {
    try {
      const result = await catalystAPI.getAchievements();
      return result?.data || result || MOCK_ACHIEVEMENTS;
    } catch (err) {
      return fallback(MOCK_ACHIEVEMENTS, 'getAchievements');
    }
  },

  async getNotifications() {
    return MOCK_NOTIFICATIONS;
  },

  async markNotificationRead(id) {
    return MOCK_NOTIFICATIONS.map((n) => (n.id === id ? { ...n, read: true } : n));
  },
};
