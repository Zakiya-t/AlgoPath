import {
  StudentDashboardData,
  ModuleMetric,
  AssessmentRecord,
  SkillRadarData,
  ActivityHistoryItem,
  ActivityDay,
  OnboardingConfidence,
  OnboardingLevel,
  OnboardingProfile
} from '../types';
import { supabase, isSupabaseConfigured } from './supabase';
import { CONFIDENCE_OPTIONS, ONBOARDING_TOPICS } from '../data/onboardingTopics';

const DASHBOARD_STORAGE_KEY = 'traceon_learner_dashboard_data';

// Standard 5 Linear DSA Modules Structure — starts at 0 for real tracking
export const DEFAULT_MODULE_METRICS: ModuleMetric[] = [
  {
    id: 'foundations',
    name: 'Programming Foundations',
    theoryProgress: 0,
    codingProgress: 0,
    totalLessons: 6,
    completedLessons: 0,
    totalCodingProblems: 8,
    solvedCodingProblems: 0,
    status: 'not_started'
  },
  {
    id: 'arrays',
    name: 'Static & Dynamic Arrays',
    theoryProgress: 0,
    codingProgress: 0,
    totalLessons: 8,
    completedLessons: 0,
    totalCodingProblems: 12,
    solvedCodingProblems: 0,
    status: 'not_started'
  },
  {
    id: 'linked-lists',
    name: 'Linked Lists (Singly & Doubly)',
    theoryProgress: 0,
    codingProgress: 0,
    totalLessons: 8,
    completedLessons: 0,
    totalCodingProblems: 10,
    solvedCodingProblems: 0,
    status: 'not_started'
  },
  {
    id: 'stacks',
    name: 'Stacks (LIFO Architecture)',
    theoryProgress: 0,
    codingProgress: 0,
    totalLessons: 6,
    completedLessons: 0,
    totalCodingProblems: 8,
    solvedCodingProblems: 0,
    status: 'not_started'
  },
  {
    id: 'queues',
    name: 'Queues & Circular Buffers',
    theoryProgress: 0,
    codingProgress: 0,
    totalLessons: 6,
    completedLessons: 0,
    totalCodingProblems: 8,
    solvedCodingProblems: 0,
    status: 'not_started'
  }
];

export const calculateAggregateMastery = (modules: ModuleMetric[]) => {
  const totalLessons = modules.reduce((acc, m) => acc + m.totalLessons, 0);
  const completedLessons = modules.reduce((acc, m) => acc + m.completedLessons, 0);
  const theoryScore = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const totalProblems = modules.reduce((acc, m) => acc + m.totalCodingProblems, 0);
  const solvedProblems = modules.reduce((acc, m) => acc + m.solvedCodingProblems, 0);
  const codingScore = totalProblems > 0 ? Math.round((solvedProblems / totalProblems) * 100) : 0;

  // Composite weighted score (45% Theory, 55% Practical Implementation)
  const overall = Math.round((theoryScore * 0.45) + (codingScore * 0.55));

  return { theoryScore, codingScore, overall };
};

// Calculates genuine consecutive-day streaks from real activity timestamps
export const calculateRealStreak = (
  currentStreak: number,
  bestStreak: number,
  lastActiveDateStr: string | null | undefined
): { streakDays: number; bestStreak: number; lastActiveDate: string } => {
  const todayStr = new Date().toISOString().split('T')[0];
  if (!lastActiveDateStr) {
    return {
      streakDays: 1,
      bestStreak: Math.max(1, bestStreak),
      lastActiveDate: todayStr
    };
  }

  const today = new Date(todayStr);
  const lastActive = new Date(lastActiveDateStr);
  const diffDays = Math.round((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Already active today, streak remains same
    return {
      streakDays: Math.max(1, currentStreak),
      bestStreak: Math.max(bestStreak, currentStreak),
      lastActiveDate: todayStr
    };
  } else if (diffDays === 1) {
    // Active yesterday! Streak increments
    const newStreak = currentStreak + 1;
    return {
      streakDays: newStreak,
      bestStreak: Math.max(newStreak, bestStreak),
      lastActiveDate: todayStr
    };
  } else {
    // Missed a day -> reset to 1
    return {
      streakDays: 1,
      bestStreak: Math.max(1, bestStreak),
      lastActiveDate: todayStr
    };
  }
};

// Generates real date-based activity calendar (past 20 weeks up to today)
const generateInitialActivityHistory = (): ActivityHistoryItem[] => {
  const history: ActivityHistoryItem[] = [];
  const today = new Date();

  // 20 weeks = 140 days, starting clean at 0 until the student completes real study actions
  for (let i = 139; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    history.push({
      date: dateStr,
      count: 0,
      hours: 0
    });
  }
  return history;
};

// Generates real 7-day week breakdown (only fills when real study actions occur)
const generateWeeklyDays = (): ActivityDay[] => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const week: ActivityDay[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dayName = daysOfWeek[d.getDay()];
    const dateStr = `${d.getMonth() + 1}/${d.getDate()}`;

    week.push({
      dayName,
      date: dateStr,
      hoursSpent: 0,
      submissionsCount: 0,
      hasActivity: false
    });
  }
  return week;
};

export const createInitialStudentData = (studentId: string, email: string, name: string): StudentDashboardData => {
  const initialModules = JSON.parse(JSON.stringify(DEFAULT_MODULE_METRICS));
  const { theoryScore, codingScore, overall } = calculateAggregateMastery(initialModules);

  return {
    studentId,
    email,
    name: name || email.split('@')[0],
    levelBadge: 'Uncalibrated (Choose Level)',
    streakDays: 0,
    bestStreak: 0,
    activeDays: 0,
    lastActiveDate: null,
    selfAssessedTier: null,
    diagnosticCompleted: false,
    diagnosticScore: null,

    // Gamified Metrics
    dsaEloRating: 800,
    level: 1,
    xp: 0,
    totalXp: 0,
    xpToNextLevel: 100,
    coins: 20, // Welcome starter AlgoTokens
    rewardedActionKeys: [],

    overallMasteryScore: overall,
    theoryMasteryScore: theoryScore,
    codingProficiencyScore: codingScore,

    radarSkills: {
      foundations: 0,
      arrays: 0,
      linkedLists: 0,
      stacks: 0,
      queues: 0
    },

    moduleMetrics: initialModules,
    strongConcepts: [],
    weakConcepts: [],
    recentAssessments: [],

    codingStats: {
      totalSolved: 0,
      totalAvailable: 42,
      easyCount: 0,
      mediumCount: 0,
      hardCount: 0,
      acceptanceRate: null, // null when no submissions yet
      compilationPassRate: null,
      codeQualityScore: null, // null when not evaluated yet
      optimalComplexityRate: null
    },

    weeklyActivity: generateWeeklyDays(),
    activityHistory: generateInitialActivityHistory(),

    recommendation: {
      topic: 'Variables, Memory & Data Types (F01)',
      module: 'Programming Foundations',
      dimension: 'theory',
      whyRecommended: 'Start your foundational journey. Master memory layout, data types, and pointer mechanics.',
      weaknessAddressed: 'Core memory models and static vs dynamic typing.',
      concreteEvidence: 'Initial diagnostic baseline onboarding.',
      estimatedMinutes: 15
    },

    revisionItems: []
  };
};

// Saves student dashboard data to localStorage and syncs with Supabase if online
export const saveStudentDashboardData = async (data: StudentDashboardData): Promise<void> => {
  try {
    localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('LocalStorage save error:', err);
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id || data.studentId;
      await supabase.from('profiles').upsert({
        id: userId,
        email: data.email,
        name: data.name,
        dsa_elo: data.dsaEloRating,
        level: data.level,
        xp: data.xp,
        coins: data.coins,
        streak_days: data.streakDays,
        overall_mastery: data.overallMasteryScore,
        theoretical_mastery: data.theoryMasteryScore,
        coding_proficiency: data.codingProficiencyScore,
        module_stats: data.moduleMetrics,
        coding_stats: data.codingStats,
        recent_assessments: data.recentAssessments,
        activity_history: data.activityHistory,
        radar_skills: data.radarSkills,
        updated_at: new Date().toISOString()
      });
    } catch {
      // Supabase offline/rate-limit fallback
    }
  }
};

// Shared helper: updates Streak, Active Days, XP/Rank, AlgoTokens, and Today's Activity Charts cleanly
const applyDailyStudyProgress = (
  prev: StudentDashboardData,
  opts: {
    xpDelta: number;
    coinDelta?: number;
    hoursDelta?: number;
    actionKey?: string;
  }
): {
  streakDays: number;
  bestStreak: number;
  activeDays: number;
  lastActiveDate: string;
  level: number;
  xp: number;
  totalXp: number;
  xpToNextLevel: number;
  coins: number;
  rewardedActionKeys: string[];
  weeklyActivity: ActivityDay[];
  activityHistory: ActivityHistoryItem[];
  alreadyRewarded: boolean;
} => {
  const existingKeys = prev.rewardedActionKeys || [];
  const alreadyRewarded = Boolean(opts.actionKey && existingKeys.includes(opts.actionKey));
  const nextKeys =
    opts.actionKey && !alreadyRewarded ? [...existingKeys, opts.actionKey] : existingKeys;

  const gainedXp = alreadyRewarded ? 0 : Math.max(0, opts.xpDelta);
  let newXp = (prev.xp || 0) + gainedXp;
  const newTotalXp = (prev.totalXp ?? prev.xp ?? 0) + gainedXp;
  let newLevel = prev.level || 1;
  let newXpToNext = prev.xpToNextLevel || 100;
  let newCoins = (prev.coins ?? 20) + (alreadyRewarded ? 0 : opts.coinDelta || 0);

  while (newXp >= newXpToNext) {
    newLevel += 1;
    newXp -= newXpToNext;
    newXpToNext = newLevel * 100;
    newCoins += 25; // Rank-up milestone token reward
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const streakInfo = calculateRealStreak(prev.streakDays, prev.bestStreak, prev.lastActiveDate);
  const isNewDay = prev.lastActiveDate !== todayStr;
  const newActiveDays = isNewDay
    ? (prev.activeDays || 0) + 1
    : Math.max(1, prev.activeDays || 0);

  const hoursGain = opts.hoursDelta ?? 0.2;
  const updatedActivityHistory = [...(prev.activityHistory || [])];
  const todayIdx = updatedActivityHistory.findIndex((h) => h.date === todayStr);
  if (todayIdx !== -1) {
    updatedActivityHistory[todayIdx] = {
      ...updatedActivityHistory[todayIdx],
      count: (updatedActivityHistory[todayIdx].count || 0) + 1,
      hours: +((updatedActivityHistory[todayIdx].hours || 0) + hoursGain).toFixed(1)
    };
  } else {
    updatedActivityHistory.push({ date: todayStr, count: 1, hours: +hoursGain.toFixed(1) });
  }

  const updatedWeekly = (prev.weeklyActivity || []).map((day, idx, arr) =>
    idx === arr.length - 1
      ? {
        ...day,
        hoursSpent: +((day.hoursSpent || 0) + hoursGain).toFixed(1),
        submissionsCount: (day.submissionsCount || 0) + 1,
        hasActivity: true
      }
      : day
  );

  return {
    streakDays: streakInfo.streakDays,
    bestStreak: streakInfo.bestStreak,
    activeDays: newActiveDays,
    lastActiveDate: streakInfo.lastActiveDate,
    level: newLevel,
    xp: newXp,
    totalXp: newTotalXp,
    xpToNextLevel: newXpToNext,
    coins: newCoins,
    rewardedActionKeys: nextKeys,
    weeklyActivity: updatedWeekly,
    activityHistory: updatedActivityHistory,
    alreadyRewarded
  };
};

// Records completing a Learning Note (+20 XP, +5 AlgoTokens once per note, updates daily streak)
export const recordNoteCompletion = (
  prev: StudentDashboardData,
  noteId: string
): StudentDashboardData => {
  const progress = applyDailyStudyProgress(prev, {
    xpDelta: 20,
    coinDelta: 5,
    hoursDelta: 0.25,
    actionKey: `note:${noteId}`
  });

  const updated: StudentDashboardData = {
    ...prev,
    streakDays: progress.streakDays,
    bestStreak: progress.bestStreak,
    activeDays: progress.activeDays,
    lastActiveDate: progress.lastActiveDate,
    level: progress.level,
    xp: progress.xp,
    totalXp: progress.totalXp,
    xpToNextLevel: progress.xpToNextLevel,
    coins: progress.coins,
    rewardedActionKeys: progress.rewardedActionKeys,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Records submitting a Practice Drill question (+10 XP, +5 Tokens on correct answer, once per question)
export const recordPracticeAttempt = (
  prev: StudentDashboardData,
  topicId: string,
  questionId: string,
  isCorrect: boolean
): StudentDashboardData => {
  const progress = applyDailyStudyProgress(prev, {
    xpDelta: isCorrect ? 15 : 8,
    coinDelta: isCorrect ? 5 : 0,
    hoursDelta: 0.15,
    actionKey: isCorrect ? `practice_ok:${topicId}:${questionId}` : `practice_try:${topicId}:${questionId}`
  });

  const updated: StudentDashboardData = {
    ...prev,
    streakDays: progress.streakDays,
    bestStreak: progress.bestStreak,
    activeDays: progress.activeDays,
    lastActiveDate: progress.lastActiveDate,
    level: progress.level,
    xp: progress.xp,
    totalXp: progress.totalXp,
    xpToNextLevel: progress.xpToNextLevel,
    coins: progress.coins,
    rewardedActionKeys: progress.rewardedActionKeys,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Handles recording of a completed assessment and updates XP, Tokens, Streak, Radar, and Stats
export const recordCompletedAssessment = (
  prev: StudentDashboardData,
  record: AssessmentRecord
): StudentDashboardData => {
  const scorePct = record.scorePercentage ?? Math.round((record.score / (record.totalQuestions || 10)) * 100);
  const progress = applyDailyStudyProgress(prev, {
    xpDelta: scorePct >= 80 ? 50 : 20,
    coinDelta: scorePct >= 80 ? 15 : 5,
    hoursDelta: 0.25
  });

  // 3. Update Skill Radar by Category
  const topicLower = (record.topicId || record.topic || '').toLowerCase();
  const newRadar: SkillRadarData = { ...prev.radarSkills };

  if (topicLower.includes('f0') || topicLower.includes('foundations')) {
    newRadar.foundations = Math.max(newRadar.foundations, scorePct);
  } else if (topicLower.includes('arr') || topicLower.includes('d01') || topicLower.startsWith('a0')) {
    newRadar.arrays = Math.max(newRadar.arrays, scorePct);
  } else if (topicLower.includes('ll') || topicLower.includes('linked') || topicLower.includes('d02')) {
    newRadar.linkedLists = Math.max(newRadar.linkedLists, scorePct);
  } else if (topicLower.includes('stk') || topicLower.includes('stack') || topicLower.includes('d03')) {
    newRadar.stacks = Math.max(newRadar.stacks, scorePct);
  } else if (topicLower.includes('q') || topicLower.includes('queue') || topicLower.includes('d04')) {
    newRadar.queues = Math.max(newRadar.queues, scorePct);
  } else {
    newRadar.foundations = Math.max(newRadar.foundations, scorePct);
  }

  // 4. Update Module Metrics
  const updatedModules = prev.moduleMetrics.map((m) => {
    let matches = false;
    if (m.id === 'foundations' && (topicLower.includes('f0') || topicLower.includes('foundations'))) matches = true;
    if (m.id === 'arrays' && (topicLower.includes('arr') || topicLower.includes('d01') || topicLower.startsWith('a0'))) matches = true;
    if (m.id === 'linked-lists' && (topicLower.includes('ll') || topicLower.includes('linked') || topicLower.includes('d02'))) matches = true;
    if (m.id === 'stacks' && (topicLower.includes('stk') || topicLower.includes('stack') || topicLower.includes('d03'))) matches = true;
    if (m.id === 'queues' && (topicLower.includes('q') || topicLower.includes('queue') || topicLower.includes('d04'))) matches = true;

    if (matches) {
      const newCompleted = Math.min(m.totalLessons, m.completedLessons + 1);
      const newTheory = Math.min(100, Math.max(m.theoryProgress, scorePct));
      return {
        ...m,
        completedLessons: newCompleted,
        theoryProgress: newTheory,
        status: newTheory === 100 ? ('completed' as const) : ('in_progress' as const)
      };
    }
    return m;
  });

  const { theoryScore, codingScore, overall } = calculateAggregateMastery(updatedModules);

  // 5. Update Strong vs Weak Concepts
  let updatedStrong = [...prev.strongConcepts];
  let updatedWeak = [...prev.weakConcepts];

  if (scorePct >= 80) {
    if (!updatedStrong.some((s) => s.concept === record.title)) {
      updatedStrong.unshift({
        concept: record.title,
        category: 'theory',
        status: 'mastered',
        masteryPercentage: scorePct,
        diagnosticEvidence: `Scored ${scorePct}% in ${record.mode} mode on ${record.date}`
      });
    }
    // Remove from weak if previously failing
    updatedWeak = updatedWeak.filter((w) => w.concept !== record.title);
  } else if (record.misconceptionsDetected && record.misconceptionsDetected.length > 0) {
    record.misconceptionsDetected.forEach((mTag) => {
      if (!updatedWeak.some((w) => w.concept === mTag)) {
        updatedWeak.unshift({
          concept: mTag,
          category: 'theory',
          status: 'weak',
          masteryPercentage: scorePct,
          diagnosticEvidence: `Diagnosed misconception during ${record.title} evaluation`
        });
      }
    });
  }

  // 7. Update Evaluation quality stats (keep Coding Lab problem solved count separate)
  const isPass = scorePct >= 80;
  const totalSubmissions = prev.recentAssessments.length + 1;
  const passedSubmissions = prev.recentAssessments.filter(a => (a.scorePercentage || 0) >= 80).length + (isPass ? 1 : 0);
  const newAcceptance = Math.round((passedSubmissions / totalSubmissions) * 100);

  // Code quality score based on accuracy
  const newQuality = Math.round(Math.min(100, Math.max(60, scorePct)));

  const updatedData: StudentDashboardData = {
    ...prev,
    streakDays: progress.streakDays,
    bestStreak: progress.bestStreak,
    activeDays: progress.activeDays,
    lastActiveDate: progress.lastActiveDate,
    diagnosticCompleted: prev.diagnosticCompleted,
    levelBadge: prev.levelBadge,
    level: progress.level,
    xp: progress.xp,
    totalXp: progress.totalXp,
    xpToNextLevel: progress.xpToNextLevel,
    coins: progress.coins,
    rewardedActionKeys: progress.rewardedActionKeys,
    overallMasteryScore: overall,
    theoryMasteryScore: theoryScore,
    codingProficiencyScore: codingScore,
    radarSkills: newRadar,
    moduleMetrics: updatedModules,
    recentAssessments: [record, ...prev.recentAssessments],
    strongConcepts: updatedStrong.slice(0, 8),
    weakConcepts: updatedWeak.slice(0, 8),
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory,
    codingStats: {
      ...prev.codingStats,
      acceptanceRate: newAcceptance,
      compilationPassRate: Math.round(Math.min(100, newAcceptance * 1.1)),
      codeQualityScore: newQuality,
      optimalComplexityRate: Math.round(newQuality * 0.9)
    }
  };

  saveStudentDashboardData(updatedData);
  return updatedData;
};

// Records a successful C++ Coding Lab execution / benchmark
export const recordCodingLabExecution = (
  prev: StudentDashboardData,
  details: {
    programId: string;
    title: string;
    category: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Hard';
    timeComplexity: string;
    spaceComplexity: string;
    isOptimal: boolean;
  }
): StudentDashboardData => {
  const progress = applyDailyStudyProgress(prev, {
    xpDelta: 45,
    coinDelta: 15,
    hoursDelta: 0.4,
    actionKey: `coding:${details.programId}`
  });
  const isFirstSolve = !progress.alreadyRewarded;

  const newSolved = isFirstSolve ? prev.codingStats.totalSolved + 1 : prev.codingStats.totalSolved;
  const isBeginner = details.difficulty === 'Beginner';
  const isIntermediate = details.difficulty === 'Intermediate';

  const newEasy = prev.codingStats.easyCount + (isFirstSolve && isBeginner ? 1 : 0);
  const newMedium = prev.codingStats.mediumCount + (isFirstSolve && isIntermediate ? 1 : 0);
  const newHard = prev.codingStats.hardCount + (isFirstSolve && !isBeginner && !isIntermediate ? 1 : 0);

  // Update Radar Skills by program category
  const catLower = details.category.toLowerCase();
  const progLower = details.programId.toLowerCase();
  const newRadar: SkillRadarData = { ...prev.radarSkills };

  const boostSkill = (currentVal: number) => Math.min(100, Math.max(75, currentVal + 25));

  if (catLower.includes('arr') || progLower.includes('array') || progLower.includes('unique')) {
    newRadar.arrays = boostSkill(newRadar.arrays);
  } else if (catLower.includes('link') || progLower.includes('link')) {
    newRadar.linkedLists = boostSkill(newRadar.linkedLists);
  } else if (catLower.includes('stack') || progLower.includes('stack')) {
    newRadar.stacks = boostSkill(newRadar.stacks);
  } else if (catLower.includes('queue') || progLower.includes('queue')) {
    newRadar.queues = boostSkill(newRadar.queues);
  } else {
    newRadar.foundations = boostSkill(newRadar.foundations);
  }

  const updatedData: StudentDashboardData = {
    ...prev,
    streakDays: progress.streakDays,
    bestStreak: progress.bestStreak,
    activeDays: progress.activeDays,
    lastActiveDate: progress.lastActiveDate,
    level: progress.level,
    xp: progress.xp,
    totalXp: progress.totalXp,
    xpToNextLevel: progress.xpToNextLevel,
    coins: progress.coins,
    rewardedActionKeys: progress.rewardedActionKeys,
    radarSkills: newRadar,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory,
    codingStats: {
      ...prev.codingStats,
      totalSolved: newSolved,
      easyCount: newEasy,
      mediumCount: newMedium,
      hardCount: newHard,
      acceptanceRate: 100,
      compilationPassRate: 100,
      codeQualityScore: 96,
      optimalComplexityRate: details.isOptimal ? 100 : 85,
      timeComplexityGrade: details.timeComplexity,
      spaceComplexityGrade: details.spaceComplexity
    }
  };

  saveStudentDashboardData(updatedData);
  return updatedData;
};

// Helper to safely merge raw or cached data with full schema defaults
export const sanitizeStudentData = (raw: any, userEmail: string, userName: string): StudentDashboardData => {
  const baseline = createInitialStudentData(raw?.studentId || `usr_${Date.now()}`, userEmail, userName);
  if (!raw) return baseline;

  // Clear stale legacy tier/32-Q diagnostic calibration when user hasn't completed new onboarding
  const isLegacyUncalibrated =
    raw.levelBadge === 'Uncalibrated (Select Tier)' ||
    (Boolean(raw.diagnosticCompleted) && !raw.onboardingProfile && (!raw.recentAssessments || raw.recentAssessments.length === 0));

  return {
    ...baseline,
    ...raw,
    studentId: raw.studentId || baseline.studentId,
    email: raw.email || userEmail,
    name: raw.name || userName || baseline.name,
    levelBadge: isLegacyUncalibrated ? baseline.levelBadge : (raw.levelBadge || baseline.levelBadge),
    streakDays: typeof raw.streakDays === 'number' ? raw.streakDays : baseline.streakDays,
    bestStreak: typeof raw.bestStreak === 'number' ? raw.bestStreak : (raw.streakDays || baseline.bestStreak),
    activeDays: typeof raw.activeDays === 'number' ? raw.activeDays : baseline.activeDays,
    lastActiveDate: raw.lastActiveDate || baseline.lastActiveDate,
    selfAssessedTier: isLegacyUncalibrated ? null : (raw.selfAssessedTier || baseline.selfAssessedTier),
    diagnosticCompleted: isLegacyUncalibrated ? false : Boolean(raw.diagnosticCompleted),
    diagnosticScore: isLegacyUncalibrated ? null : (typeof raw.diagnosticScore === 'number' ? raw.diagnosticScore : null),
    onboardingProfile: raw.onboardingProfile || null,

    dsaEloRating: typeof raw.dsaEloRating === 'number' ? raw.dsaEloRating : 800,
    level: typeof raw.level === 'number' ? raw.level : 1,
    xp: typeof raw.xp === 'number' ? raw.xp : 0,
    totalXp: typeof raw.totalXp === 'number' ? raw.totalXp : (typeof raw.xp === 'number' ? raw.xp : 0),
    xpToNextLevel: typeof raw.xpToNextLevel === 'number' ? raw.xpToNextLevel : 100,
    coins: typeof raw.coins === 'number' ? raw.coins : 20,
    rewardedActionKeys: Array.isArray(raw.rewardedActionKeys) ? raw.rewardedActionKeys : [],

    overallMasteryScore: typeof raw.overallMasteryScore === 'number' ? raw.overallMasteryScore : baseline.overallMasteryScore,
    theoryMasteryScore: typeof raw.theoryMasteryScore === 'number' ? raw.theoryMasteryScore : baseline.theoryMasteryScore,
    codingProficiencyScore: typeof raw.codingProficiencyScore === 'number' ? raw.codingProficiencyScore : baseline.codingProficiencyScore,

    radarSkills: {
      foundations: typeof raw.radarSkills?.foundations === 'number' ? raw.radarSkills.foundations : 0,
      arrays: typeof raw.radarSkills?.arrays === 'number' ? raw.radarSkills.arrays : 0,
      linkedLists: typeof raw.radarSkills?.linkedLists === 'number' ? raw.radarSkills.linkedLists : 0,
      stacks: typeof raw.radarSkills?.stacks === 'number' ? raw.radarSkills.stacks : 0,
      queues: typeof raw.radarSkills?.queues === 'number' ? raw.radarSkills.queues : 0,
    },

    codingStats: {
      totalSolved: typeof raw.codingStats?.totalSolved === 'number' ? raw.codingStats.totalSolved : 0,
      totalAvailable: typeof raw.codingStats?.totalAvailable === 'number' ? raw.codingStats.totalAvailable : 42,
      easyCount: typeof raw.codingStats?.easyCount === 'number' ? raw.codingStats.easyCount : 0,
      mediumCount: typeof raw.codingStats?.mediumCount === 'number' ? raw.codingStats.mediumCount : 0,
      hardCount: typeof raw.codingStats?.hardCount === 'number' ? raw.codingStats.hardCount : 0,
      acceptanceRate: typeof raw.codingStats?.acceptanceRate === 'number' ? raw.codingStats.acceptanceRate : null,
      compilationPassRate: typeof raw.codingStats?.compilationPassRate === 'number' ? raw.codingStats.compilationPassRate : null,
      codeQualityScore: typeof raw.codingStats?.codeQualityScore === 'number' ? raw.codingStats.codeQualityScore : null,
      optimalComplexityRate: typeof raw.codingStats?.optimalComplexityRate === 'number' ? raw.codingStats.optimalComplexityRate : null,
      timeComplexityGrade: typeof raw.codingStats?.timeComplexityGrade === 'string' ? raw.codingStats.timeComplexityGrade : null,
      spaceComplexityGrade: typeof raw.codingStats?.spaceComplexityGrade === 'string' ? raw.codingStats.spaceComplexityGrade : null,
    },

    moduleMetrics: Array.isArray(raw.moduleMetrics) && raw.moduleMetrics.length > 0 ? raw.moduleMetrics : baseline.moduleMetrics,
    strongConcepts: Array.isArray(raw.strongConcepts) ? raw.strongConcepts : [],
    weakConcepts: Array.isArray(raw.weakConcepts) ? raw.weakConcepts : [],
    recentAssessments: Array.isArray(raw.recentAssessments) ? raw.recentAssessments : [],
    weeklyActivity: Array.isArray(raw.weeklyActivity) && raw.weeklyActivity.length > 0 ? raw.weeklyActivity : baseline.weeklyActivity,
    activityHistory: Array.isArray(raw.activityHistory) && raw.activityHistory.length > 0 ? raw.activityHistory : baseline.activityHistory,
    recommendation: raw.recommendation || baseline.recommendation,
    revisionItems: Array.isArray(raw.revisionItems) ? raw.revisionItems : []
  };
};

export const fetchStudentDashboardData = async (userEmail: string, userName: string): Promise<StudentDashboardData> => {
  // Read local storage first so Supabase profile hydration never wipes onboardingProfile or local milestones
  let localData: any = null;
  const cached = localStorage.getItem(DASHBOARD_STORAGE_KEY) || localStorage.getItem('algopath_learner_dashboard_data');
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (parsed && (!userEmail || parsed.email === userEmail)) {
        localData = parsed;
      }
    } catch {
      // Ignore corrupt cache
    }
  }

  // 1. Try fetching from Supabase if configured
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profile) {
          const remoteAssessments = Array.isArray(profile.recent_assessments) ? profile.recent_assessments : [];
          const localAssessments = Array.isArray(localData?.recentAssessments) ? localData.recentAssessments : [];
          const mergedAssessments =
            localAssessments.length >= remoteAssessments.length ? localAssessments : remoteAssessments;

          const rawData = {
            ...(localData || {}),
            studentId: user.id,
            email: user.email || userEmail,
            name: profile.name || localData?.name || userName,
            levelBadge: profile.level_badge ?? localData?.levelBadge,
            streakDays:
              typeof localData?.streakDays === 'number' && localData.streakDays > (profile.streak_days || 0)
                ? localData.streakDays
                : profile.streak_days ?? localData?.streakDays,
            bestStreak:
              typeof localData?.bestStreak === 'number' && localData.bestStreak > (profile.best_streak || 0)
                ? localData.bestStreak
                : profile.best_streak ?? localData?.bestStreak,
            activeDays:
              typeof localData?.activeDays === 'number' && localData.activeDays > (profile.active_days || 0)
                ? localData.activeDays
                : profile.active_days ?? localData?.activeDays,
            lastActiveDate: localData?.lastActiveDate ?? profile.last_active_date,
            onboardingProfile: profile.onboarding_profile !== undefined ? profile.onboarding_profile : (localData?.onboardingProfile ?? null),
            selfAssessedTier: profile.self_assessed_tier ?? localData?.selfAssessedTier ?? null,
            diagnosticCompleted:
              typeof profile.diagnostic_completed === 'boolean'
                ? profile.diagnostic_completed
                : Boolean(localData?.diagnosticCompleted || localData?.onboardingProfile),
            diagnosticScore: profile.diagnostic_score ?? localData?.diagnosticScore ?? null,
            dsaEloRating: profile.dsa_elo ?? localData?.dsaEloRating,
            level: Math.max(profile.level || 1, localData?.level || 1),
            xp: (localData?.totalXp || 0) >= (profile.xp || 0) ? (localData?.xp ?? profile.xp) : profile.xp,
            totalXp: Math.max(profile.total_xp || 0, localData?.totalXp || 0, localData?.xp || 0, profile.xp || 0),
            xpToNextLevel: profile.xp_to_next ?? localData?.xpToNextLevel,
            coins: Math.max(profile.coins ?? 20, localData?.coins ?? 20),
            rewardedActionKeys: Array.isArray(localData?.rewardedActionKeys) ? localData.rewardedActionKeys : [],
            overallMasteryScore: localData?.overallMasteryScore ?? profile.overall_mastery,
            theoryMasteryScore: localData?.theoryMasteryScore ?? profile.theoretical_mastery,
            codingProficiencyScore: localData?.codingProficiencyScore ?? profile.coding_proficiency,
            radarSkills: localData?.radarSkills || profile.radar_skills,
            moduleMetrics: (Array.isArray(localData?.moduleMetrics) && localData.moduleMetrics.length > 0) ? localData.moduleMetrics : profile.module_stats,
            strongConcepts: (Array.isArray(localData?.strongConcepts) && localData.strongConcepts.length > 0) ? localData.strongConcepts : profile.strong_concepts,
            weakConcepts: (Array.isArray(localData?.weakConcepts) && localData.weakConcepts.length > 0) ? localData.weakConcepts : profile.weak_concepts,
            recentAssessments: mergedAssessments,
            codingStats: (localData?.codingStats?.totalSolved || 0) >= (profile.coding_stats?.totalSolved || 0) ? localData?.codingStats : profile.coding_stats,
            weeklyActivity: localData?.weeklyActivity || profile.weekly_activity,
            activityHistory: localData?.activityHistory || profile.activity_history,
            recommendation: localData?.recommendation || profile.recommendation,
            revisionItems: profile.revision_items || localData?.revisionItems
          };
          const sanitized = sanitizeStudentData(rawData, userEmail, userName);
          localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(sanitized));
          return sanitized;
        }
      }
    } catch (err) {
      console.warn('Supabase profile fetch failed, using local storage fallback:', err);
    }
  }

  // 2. Local Storage Persistence with Schema Sanitization
  if (localData) {
    const sanitized = sanitizeStudentData(localData, userEmail, userName);
    saveStudentDashboardData(sanitized);
    return sanitized;
  }

  // 3. Generate structured baseline student data with clean 0 / null defaults
  const freshData = createInitialStudentData(`usr_${Date.now()}`, userEmail, userName);
  saveStudentDashboardData(freshData);
  return freshData;
};

// Clears old calibrated level / diagnostic baseline before setting a fresh onboarding path
export const clearOnboardingLevelData = (prev: StudentDashboardData): StudentDashboardData => {
  const clearedModules: ModuleMetric[] = DEFAULT_MODULE_METRICS.map((m) => ({ ...m }));
  const { theoryScore, codingScore, overall } = calculateAggregateMastery(clearedModules);

  const cleared: StudentDashboardData = {
    ...prev,
    levelBadge: 'Uncalibrated (Choose Level)',
    selfAssessedTier: null,
    diagnosticCompleted: false,
    diagnosticScore: null,
    onboardingProfile: null,
    overallMasteryScore: overall,
    theoryMasteryScore: theoryScore,
    codingProficiencyScore: codingScore,
    radarSkills: {
      foundations: 0,
      arrays: 0,
      linkedLists: 0,
      stacks: 0,
      queues: 0
    },
    moduleMetrics: clearedModules,
    strongConcepts: [],
    weakConcepts: [],
    recommendation: {
      topic: 'Variables, Memory & Data Types (F01)',
      module: 'Programming Foundations',
      dimension: 'theory',
      whyRecommended: 'Choose your starting level and topics to generate a personalized path.',
      weaknessAddressed: 'Initial calibration pending.',
      concreteEvidence: 'Level baseline reset.',
      estimatedMinutes: 15
    }
  };

  saveStudentDashboardData(cleared);
  return cleared;
};

// Computes initial dashboard metrics & personalized path recommendation from 3-step onboarding
// Rule: Self-assessment opens selected modules & sets NEXT entry point, without faking earned Mastery or Completed Lessons.
export const applyOnboardingAssessment = (
  prev: StudentDashboardData,
  input: {
    level: OnboardingLevel;
    selectedTopics: string[];
    confidenceByTopic: Record<string, OnboardingConfidence>;
  }
): StudentDashboardData => {
  const isFresher = input.level === 'fresher';
  const selected = isFresher ? [] : input.selectedTopics;

  const scoreMap: Record<OnboardingConfidence, number> = {
    needs_revision: 40,
    can_implement: 65,
    solve_basic: 85,
    solve_complex: 95
  };

  const topicScores: Record<string, number> = {};
  selected.forEach((topicId) => {
    const conf = input.confidenceByTopic[topicId];
    // If Step 3 rating is omitted/skipped, mark 0 (unverified) rather than falsely penalizing or inflating
    topicScores[topicId] = conf ? (scoreMap[conf] ?? 0) : 0;
  });

  // Concept-level overlap mapping so coarse module cards aren't falsely flagged weak
  const TOPIC_TO_CONCEPT_IDS: Record<string, string[]> = {
    fundamentals: Array.from({ length: 19 }, (_, i) => `PF${String(i + 1).padStart(2, '0')}`),
    complexity: ['PF12', 'PF19', 'AR05', 'AR08'],
    arrays: [
      'AR01', 'AR02', 'AR03', 'AR04', 'AR05', 'AR06', 'AR07', 'AR09',
      'AR11', 'AR12', 'AR13', 'AR14', 'AR15', 'AR16', 'AR18',
      'AR22', 'AR23', 'AR24', 'AR25', 'AR26', 'AR27', 'AR28', 'AR29'
    ],
    searching: ['AR08', 'AR30'],
    sorting: ['AR10', 'AR17'],
    two_pointers: ['AR19', 'AR20', 'AR21'],
    strings: ['AR19', 'AR20', 'AR21'],
    linked_lists: Array.from({ length: 25 }, (_, i) => `LL${String(i + 1).padStart(2, '0')}`),
    stacks: Array.from({ length: 34 }, (_, i) => `ST${String(i + 1).padStart(2, '0')}`),
    queues: Array.from({ length: 32 }, (_, i) => `QU${String(i + 1).padStart(2, '0')}`)
  };

  const conceptRatings: Record<string, OnboardingConfidence | 'unverified'> = {};
  const confPriority: Record<OnboardingConfidence | 'unverified', number> = {
    needs_revision: 4,
    unverified: 3,
    can_implement: 2,
    solve_basic: 1,
    solve_complex: 0
  };
  selected.forEach((topicId) => {
    const rating: OnboardingConfidence | 'unverified' =
      input.confidenceByTopic[topicId] || 'unverified';
    (TOPIC_TO_CONCEPT_IDS[topicId] || []).forEach((cid) => {
      const existing = conceptRatings[cid];
      if (!existing || confPriority[rating] > confPriority[existing]) {
        conceptRatings[cid] = rating;
      }
    });
  });

  // Aggregate per-module baseline only for skill radar & module preview without faking completed lessons
  const moduleTopicBuckets: Record<string, number[]> = {
    foundations: [],
    arrays: [],
    'linked-lists': [],
    stacks: [],
    queues: []
  };

  ONBOARDING_TOPICS.forEach((topic) => {
    if (topicScores[topic.id] !== undefined && topicScores[topic.id] > 0) {
      moduleTopicBuckets[topic.moduleId].push(topicScores[topic.id]);
    }
  });

  const avg = (arr: number[]) =>
    arr.length > 0 ? Math.round(arr.reduce((s, v) => s + v, 0) / arr.length) : 0;

  const newRadar: SkillRadarData = {
    foundations: isFresher ? 0 : Math.max(prev.radarSkills?.foundations || 0, avg(moduleTopicBuckets.foundations)),
    arrays: isFresher ? 0 : Math.max(prev.radarSkills?.arrays || 0, avg(moduleTopicBuckets.arrays)),
    linkedLists: isFresher ? 0 : Math.max(prev.radarSkills?.linkedLists || 0, avg(moduleTopicBuckets['linked-lists'])),
    stacks: isFresher ? 0 : Math.max(prev.radarSkills?.stacks || 0, avg(moduleTopicBuckets.stacks)),
    queues: isFresher ? 0 : Math.max(prev.radarSkills?.queues || 0, avg(moduleTopicBuckets.queues))
  };

  // Preserve real earned completedLessons / theoryProgress when user updates onboarding
  const existingModuleById: Record<string, ModuleMetric> = {};
  (prev.moduleMetrics || []).forEach((m) => {
    existingModuleById[m.id] = m;
  });

  const newModules: ModuleMetric[] = DEFAULT_MODULE_METRICS.map((baseMod) => {
    const existing = existingModuleById[baseMod.id];
    const hasSelectedForMod = ONBOARDING_TOPICS.some(
      (t) => t.moduleId === baseMod.id && selected.includes(t.id)
    );
    const earnedCompleted = existing?.completedLessons || 0;
    const earnedTheory = existing?.theoryProgress || 0;
    return {
      ...baseMod,
      theoryProgress: earnedTheory,
      completedLessons: earnedCompleted,
      status:
        earnedTheory >= 80
          ? 'completed'
          : earnedCompleted > 0 || earnedTheory > 0 || hasSelectedForMod
            ? 'in_progress'
            : baseMod.id === 'foundations'
              ? 'in_progress'
              : 'not_started'
    };
  });

  const { theoryScore, codingScore, overall } = calculateAggregateMastery(newModules);

  // Build Strong & Weak concept indicators from explicit ratings
  const strongConcepts = ONBOARDING_TOPICS.filter(
    (t) => (topicScores[t.id] || 0) >= 80
  ).map((t) => ({
    concept: t.title,
    category: 'theory' as const,
    status: 'mastered' as const,
    masteryPercentage: 0,
    diagnosticEvidence: `Self-assessed: ${CONFIDENCE_OPTIONS.find((c) => c.id === input.confidenceByTopic[t.id])?.label || 'Strong'
      } (Verify via Graded Assessment)`
  }));

  const weakConcepts = ONBOARDING_TOPICS.filter(
    (t) => input.confidenceByTopic[t.id] === 'needs_revision'
  ).map((t) => ({
    concept: t.title,
    category: 'theory' as const,
    status: 'weak' as const,
    masteryPercentage: 0,
    diagnosticEvidence: 'Marked as needing revision during onboarding.'
  }));

  // Determine exact recommended next step honoring non-linear subset & confidence tier
  let recommendedNodeId = 'F01';
  let recommendedNoteId = 'F01';
  let recommendedModuleName = 'Programming Foundations';
  let recommendedTopicLabel = 'Variables, Data Types & Foundations (F01)';
  let recommendedPathSummary =
    'New to C++ & DSA — start at Foundations (F01) and unlock levels by passing Graded Assessments.';

  const entryForTopic = (topicId: string, conf?: OnboardingConfidence): { noteId: string; nodeId: string } => {
    const solveBasicMap: Record<string, string> = {
      fundamentals: 'F05',
      complexity: 'A01',
      arrays: 'A03',
      searching: 'A02',
      sorting: 'A03',
      two_pointers: 'A05',
      strings: 'STR',
      linked_lists: 'LL03',
      stacks: 'ST04',
      queues: 'Q04'
    };
    const solveComplexMap: Record<string, string> = {
      fundamentals: 'F07',
      complexity: 'A02',
      arrays: 'A06',
      searching: 'A02',
      sorting: 'A05',
      two_pointers: 'A05',
      strings: 'STR',
      linked_lists: 'LL05',
      stacks: 'ST06',
      queues: 'Q06'
    };
    const implMap: Record<string, string> = {
      fundamentals: 'F02',
      complexity: 'A01',
      arrays: 'A02',
      searching: 'A02',
      sorting: 'A03',
      two_pointers: 'A05',
      strings: 'STR',
      linked_lists: 'LL02',
      stacks: 'ST02',
      queues: 'Q02'
    };

    const topic = ONBOARDING_TOPICS.find((t) => t.id === topicId);
    const fallback = topic?.defaultStartNoteId || 'F01';
    let noteId = fallback;
    if (conf === 'solve_complex') noteId = solveComplexMap[topicId] || fallback;
    else if (conf === 'solve_basic') noteId = solveBasicMap[topicId] || fallback;
    else if (conf === 'can_implement') noteId = implMap[topicId] || fallback;

    return { noteId, nodeId: noteId === 'STR' ? 'A02-TP' : noteId };
  };

  if (!isFresher) {
    if (selected.length === 0) {
      if (input.level === 'advanced') {
        recommendedNodeId = 'F07';
        recommendedNoteId = 'F07';
        recommendedModuleName = 'Programming Foundations';
        recommendedTopicLabel = 'Structures & References (F07)';
        recommendedPathSummary =
          'Advanced calibration (F01–F07) — challenge Foundations Capstone (F07) Graded Evaluation or choose studied DSA topics in Step 2.';
      } else {
        recommendedNodeId = 'F05';
        recommendedNoteId = 'F05';
        recommendedModuleName = 'Programming Foundations';
        recommendedTopicLabel = 'Functions & Recursion Basics (F05)';
        recommendedPathSummary =
          'Foundations syntax pre-opened (F01–F05) — verify F05 or select studied DSA topics in Step 2 to open downstream branches.';
      }
    } else {
      const firstWeakTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && input.confidenceByTopic[t.id] === 'needs_revision'
      );
      const firstUnratedTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && !input.confidenceByTopic[t.id]
      );
      const firstImplTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && input.confidenceByTopic[t.id] === 'can_implement'
      );
      const firstBasicTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && input.confidenceByTopic[t.id] === 'solve_basic'
      );
      const firstComplexTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && input.confidenceByTopic[t.id] === 'solve_complex'
      );

      const chosenTopic =
        firstWeakTopic ||
        firstUnratedTopic ||
        firstImplTopic ||
        firstBasicTopic ||
        firstComplexTopic;

      if (chosenTopic) {
        const chosenConf = input.confidenceByTopic[chosenTopic.id];
        const target = entryForTopic(chosenTopic.id, chosenConf);
        recommendedNodeId = target.nodeId;
        recommendedNoteId = target.noteId;
        recommendedModuleName =
          DEFAULT_MODULE_METRICS.find((m) => m.id === chosenTopic.moduleId)?.name ||
          'Linear DSA Track';
        recommendedTopicLabel = `${chosenTopic.title} (${target.noteId})`;
        if (chosenConf === 'needs_revision') {
          recommendedPathSummary = `Revise ${chosenTopic.title} first (${target.noteId}), while your other selected topics stay open to explore.`;
        } else if (chosenConf === 'solve_complex') {
          recommendedPathSummary = `Challenge ${chosenTopic.title} Capstone Evaluation (${target.noteId}) to verify mastery and unlock downstream levels.`;
        } else if (chosenConf === 'solve_basic') {
          recommendedPathSummary = `Skip intro notes — verify ${chosenTopic.title} via Graded Evaluation & Problem Solving (${target.noteId}).`;
        } else {
          recommendedPathSummary = `Verify ${chosenTopic.title} (${target.noteId}) via Practice & Graded Assessment to lock in Mastery.`;
        }
      }
    }
  }

  const levelBadgeMap: Record<OnboardingLevel, string> = {
    fresher: 'Fresher • Foundations Track',
    familiar: 'Familiar • Structured Track',
    intermediate: 'Intermediate • Linear DSA',
    advanced: 'Advanced • Pattern Mastery'
  };

  const selfAssessedTier: 'basic' | 'intermediate' | 'advanced' =
    input.level === 'advanced'
      ? 'advanced'
      : input.level === 'intermediate'
        ? 'intermediate'
        : 'basic';

  const ratedValues = selected
    .map((id) => topicScores[id])
    .filter((v) => typeof v === 'number' && v > 0);
  const overallOnboardingScore = isFresher
    ? 0
    : ratedValues.length > 0
      ? Math.round(ratedValues.reduce((a, b) => a + b, 0) / ratedValues.length)
      : 0;

  const onboardingProfile: OnboardingProfile = {
    level: input.level,
    isFresher,
    selectedTopics: selected,
    confidenceByTopic: input.confidenceByTopic,
    topicScores,
    conceptRatings,
    recommendedStartNodeId: recommendedNodeId,
    recommendedStartNoteId: recommendedNoteId,
    recommendedPathSummary,
    completedAt: new Date().toISOString()
  };

  const updated: StudentDashboardData = {
    ...prev,
    selfAssessedTier,
    diagnosticCompleted: true,
    diagnosticScore: overallOnboardingScore,
    levelBadge: levelBadgeMap[input.level],
    onboardingProfile,
    overallMasteryScore: overall,
    theoryMasteryScore: theoryScore,
    codingProficiencyScore: codingScore,
    radarSkills: newRadar,
    moduleMetrics: newModules,
    strongConcepts,
    weakConcepts,
    recommendation: {
      topic: recommendedTopicLabel,
      module: recommendedModuleName,
      dimension: 'theory',
      whyRecommended: recommendedPathSummary,
      weaknessAddressed:
        weakConcepts[0]?.concept || (isFresher ? 'Starting C++ & DSA from scratch' : 'Next sequential Linear DSA milestone'),
      concreteEvidence: isFresher
        ? 'Onboarding: New to C++ / Beginner track.'
        : `Calibrated from ${selected.length} selected topic(s) (${overallOnboardingScore}% avg confidence).`,
      estimatedMinutes: 20
    }
  };

  saveStudentDashboardData(updated);
  return updated;
};

