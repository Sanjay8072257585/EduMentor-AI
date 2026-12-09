export const MOCK_USER = {
  id: 'usr_99812',
  name: 'Alex Rivera',
  email: 'alex.rivera@stanford.edu',
  role: 'Computer Science Student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  level: 14,
  xp: 8450,
  xpNextLevel: 10000,
  streak: 18,
  studyHoursTotal: 142.5,
  quizzesCompleted: 34,
  badgesEarned: 12,
  tier: 'Pro Scholar AI Plan',
  skills: [
    { name: 'React 19 & Next.js', progress: 92, category: 'Frontend' },
    { name: 'System Design', progress: 78, category: 'Architecture' },
    { name: 'Python for AI & ML', progress: 85, category: 'Data Science' },
    { name: 'Data Structures & Algo', progress: 88, category: 'Core CS' },
    { name: 'GraphQL & REST APIs', progress: 90, category: 'Backend' },
  ],
};

export const MOCK_STATS = {
  dailyProgress: 82, // percentage
  studyTimeTodayMinutes: 145, // 2h 25m
  studyTimeGoalMinutes: 180,
  weeklyActivity: [
    { day: 'Mon', hours: 3.5, quizzes: 4 },
    { day: 'Tue', hours: 4.2, quizzes: 6 },
    { day: 'Wed', hours: 2.8, quizzes: 3 },
    { day: 'Thu', hours: 5.0, quizzes: 8 },
    { day: 'Fri', hours: 3.9, quizzes: 5 },
    { day: 'Sat', hours: 6.1, quizzes: 9 },
    { day: 'Sun', hours: 4.5, quizzes: 7 },
  ],
};

export const MOCK_RECENT_ACTIVITIES = [
  {
    id: 'act_1',
    title: 'Completed Advanced React 19 Server Components Quiz',
    score: '95%',
    time: '25 mins ago',
    type: 'quiz',
    icon: 'Brain',
  },
  {
    id: 'act_2',
    title: 'Generated Interactive Full-Stack AI Engineer Roadmap',
    time: '2 hours ago',
    type: 'roadmap',
    icon: 'Map',
  },
  {
    id: 'act_3',
    title: 'Uploaded & Summarized "Attention Is All You Need" Paper',
    time: 'Yesterday',
    type: 'pdf',
    icon: 'FileText',
  },
  {
    id: 'act_4',
    title: 'Practiced Senior Frontend Engineer Mock Interview',
    score: '92/100 Feedback',
    time: '2 days ago',
    type: 'interview',
    icon: 'Video',
  },
];

export const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Sophia Chen', xp: 14200, level: 22, streak: 45, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', isUser: false },
  { rank: 2, name: 'Marcus Vance', xp: 12950, level: 19, streak: 31, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', isUser: false },
  { rank: 3, name: 'Alex Rivera (You)', xp: 8450, level: 14, streak: 18, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', isUser: true },
  { rank: 4, name: 'Elena Rostova', xp: 7900, level: 13, streak: 12, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', isUser: false },
  { rank: 5, name: 'David Kim', xp: 7420, level: 12, streak: 21, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', isUser: false },
];

export const MOCK_ACHIEVEMENTS = [
  { id: 'ach_1', title: 'AI Pathfinder', desc: 'Generated 10 detailed custom learning roadmaps.', icon: 'Compass', unlocked: true, date: '2026-07-28' },
  { id: 'ach_2', title: 'Streak Master', desc: 'Maintained a 14-day continuous study streak.', icon: 'Zap', unlocked: true, date: '2026-07-25' },
  { id: 'ach_3', title: 'Quiz Wizard', desc: 'Scored 90%+ on 5 consecutive AI generated quizzes.', icon: 'Award', unlocked: true, date: '2026-07-20' },
  { id: 'ach_4', title: 'Resume Masterclass', desc: 'Achieved an ATS score above 90 on Resume Analyzer.', icon: 'FileCheck', unlocked: true, date: '2026-07-15' },
  { id: 'ach_5', title: 'Centurion Scholar', desc: 'Log over 100 hours of active AI study time.', icon: 'Clock', unlocked: false, date: null },
  { id: 'ach_6', title: 'Polyglot Engineer', desc: 'Master 5 different skill trees on EduMentor AI.', icon: 'Cpu', unlocked: false, date: null },
];

export const MOCK_UPCOMING_GOALS = [
  { id: 'g_1', text: 'Finish Neural Networks Chapter 4 Notes', deadline: 'Today, 8:00 PM', completed: false, priority: 'High' },
  { id: 'g_2', text: 'Take System Design Mock Quiz (15 Qs)', deadline: 'Tomorrow', completed: false, priority: 'Medium' },
  { id: 'g_3', text: 'Review Interview Feedback for Meta Mock Prep', deadline: 'Aug 4, 2026', completed: true, priority: 'Low' },
];

export const MOCK_NOTIFICATIONS = [
  { id: 'notif_1', title: 'New Achievement Unlocked!', message: 'You earned the "Streak Master" badge for 18 continuous days.', time: '10m ago', read: false, type: 'achievement' },
  { id: 'notif_2', title: 'Quiz Score Ready', message: 'Your "React 19 Hooks & Compiler" quiz scored 96%.', time: '1h ago', read: false, type: 'quiz' },
  { id: 'notif_3', title: 'Weekly AI Study Report', message: 'You studied 28.5 hours this week (+15% vs last week).', time: '1 day ago', read: true, type: 'analytics' },
];

export const MOCK_COURSES = [
  {
    id: 'crs_101',
    title: 'Full-Stack AI Engineering with React 19 & Python',
    instructor: 'Dr. Evelyn Vance & EduMentor AI',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    progress: 78,
    modules: 12,
    completedModules: 9,
    rating: 4.9,
    students: 14250,
    category: 'Engineering',
    level: 'Advanced',
  },
  {
    id: 'crs_102',
    title: 'Mastering LLMs, RAG, and Vector Databases',
    instructor: 'Prof. Andrew Lin',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    progress: 45,
    modules: 10,
    completedModules: 4,
    rating: 4.95,
    students: 21900,
    category: 'Artificial Intelligence',
    level: 'Intermediate',
  },
  {
    id: 'crs_103',
    title: 'System Design for High-Scale Cloud Architectures',
    instructor: 'Sarah Jenkins (Ex-Principal Architect)',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    progress: 90,
    modules: 14,
    completedModules: 12,
    rating: 4.88,
    students: 18400,
    category: 'Cloud Architecture',
    level: 'Advanced',
  },
];
