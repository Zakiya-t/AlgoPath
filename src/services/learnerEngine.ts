import {
  StudentDashboardData,
  ModuleMetric,
  AssessmentRecord,
  SkillRadarData,
  ActivityHistoryItem,
  ActivityDay,
  OnboardingConfidence,
  OnboardingLevel,
  OnboardingProfile,
  CalibrationLockState,
  PersonalNote,
  MistakeVaultItem,
  SavedQuestionItem
} from '../types';
import { supabase, isSupabaseConfigured } from './supabase';
import { CONFIDENCE_OPTIONS, ONBOARDING_TOPICS } from '../data/onboardingTopics';
import {
  setActiveUserScope,
  loadScopedDashboardRaw,
  saveScopedDashboardRaw,
  loadCompletedNotes,
  loadSolvedProblemIds,
  loadTopicPracticeScoped,
  hydrateScopedCachesFromDashboard,
  ScopedPracticeEntry
} from './userStorage';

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

// Derives Rank & current Rank-progress directly from unified AlgoTokens (`coins`)
export const computeRankFromAlgoTokens = (
  totalAlgoTokens: number
): { rank: number; tokensInRank: number; tokensForNextRank: number } => {
  let rank = 1;
  let remaining = Math.max(0, Math.round(totalAlgoTokens));
  let needed = 100;
  while (remaining >= needed) {
    remaining -= needed;
    rank += 1;
    needed = rank * 100;
  }
  return {
    rank,
    tokensInRank: remaining,
    tokensForNextRank: needed
  };
};

// Local calendar YYYY-MM-DD key so streak & 7-day window stay aligned in student's timezone
const getLocalDateKey = (date = new Date()): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// Calculates genuine consecutive-day streaks from real activity timestamps
export const calculateRealStreak = (
  currentStreak: number,
  bestStreak: number,
  lastActiveDateStr: string | null | undefined
): { streakDays: number; bestStreak: number; lastActiveDate: string } => {
  const todayStr = getLocalDateKey();
  if (!lastActiveDateStr) {
    return {
      streakDays: 1,
      bestStreak: Math.max(1, bestStreak),
      lastActiveDate: todayStr
    };
  }

  const today = new Date(`${todayStr}T00:00:00`);
  const lastActive = new Date(`${lastActiveDateStr}T00:00:00`);
  const diffDays = Math.round((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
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

// Returns 0 live active streak if more than 1 calendar day has elapsed since lastActiveDate
const getEffectiveActiveStreak = (
  storedStreak: number,
  lastActiveDateStr: string | null | undefined
): number => {
  if (!lastActiveDateStr || storedStreak <= 0) return 0;
  const today = new Date(`${getLocalDateKey()}T00:00:00`);
  const lastActive = new Date(`${lastActiveDateStr}T00:00:00`);
  const diffDays = Math.round((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays > 1 ? 0 : storedStreak;
};

// Generates real date-based activity calendar (past 20 weeks up to today)
const generateInitialActivityHistory = (): ActivityHistoryItem[] => {
  const history: ActivityHistoryItem[] = [];
  const today = new Date();

  // 20 weeks = 140 days, starting clean at 0 until the student completes real study actions
  for (let i = 139; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = getLocalDateKey(d);
    history.push({
      date: dateStr,
      count: 0,
      hours: 0
    });
  }
  return history;
};

// Generates real rolling 7-day week breakdown (only fills when real study actions occur)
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
      activeMinutes: 0,
      submissionsCount: 0,
      hasActivity: false
    });
  }
  return week;
};

// Aligns persisted 7-day bars to today's rolling calendar window without losing prior logged days
export const syncWeeklyActivityWindow = (existing?: ActivityDay[]): ActivityDay[] => {
  const freshWindow = generateWeeklyDays();
  if (!Array.isArray(existing) || existing.length === 0) return freshWindow;
  const byDateKey = new Map(existing.map((d) => [d.date, d]));
  return freshWindow.map((day) => {
    const prevDay = byDateKey.get(day.date);
    if (!prevDay) return day;
    const mins =
      typeof prevDay.activeMinutes === 'number'
        ? prevDay.activeMinutes
        : Math.round((prevDay.hoursSpent || 0) * 60);
    return {
      ...day,
      activeMinutes: mins,
      hoursSpent: +(mins / 60).toFixed(2),
      submissionsCount: prevDay.submissionsCount || 0,
      hasActivity: Boolean(prevDay.hasActivity || mins > 0 || (prevDay.submissionsCount || 0) > 0)
    };
  });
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

    // Unified AlgoTokens Rank Metrics (Rank 1 starts with 20 welcome AlgoTokens -> 100 for Rank 2)
    dsaEloRating: 800,
    level: 1,
    xp: 20,
    totalXp: 20,
    xpToNextLevel: 100,
    coins: 20, // Welcome starter AlgoTokens
    rewardedActionKeys: [],
    completedNoteIds: [],
    solvedProblemIds: [],
    topicPracticeProgress: {},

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
      totalAvailable: 60,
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

const LEVEL_BADGE_MAP: Record<OnboardingLevel, string> = {
  fresher: 'Fresher • Foundations Track',
  familiar: 'Familiar • Structured Track',
  intermediate: 'Intermediate • Linear DSA',
  advanced: 'Advanced • Pattern Mastery'
};

const isUncalibratedBadge = (badge?: string | null): boolean =>
  typeof badge === 'string' && badge.toLowerCase().startsWith('uncalibrated');

// Determines whether a user's initial onboarding calibration is locked (Option A)
export const getCalibrationLockState = (
  data?: Partial<StudentDashboardData> | null,
  extra?: {
    completedNotes?: Record<string, boolean>;
    solvedProblemIds?: string[];
    practiceStore?: Record<string, { submitted?: Record<string, boolean> }>;
  }
): CalibrationLockState => {
  // Never treat legacy/uncalibrated profiles without an actual onboardingProfile.level as calibrated or locked
  const isCalibrated = Boolean(data?.onboardingProfile?.level);
  if (!isCalibrated) {
    return {
      isCalibrated: false,
      hasRealProgress: false,
      isLocked: false,
      canGraceEdit: false,
      lockReason: null
    };
  }

  const hasEval = Array.isArray(data?.recentAssessments) && data!.recentAssessments!.length > 0;
  const hasSolvedCount = (data?.codingStats?.totalSolved || 0) > 0;
  const hasSolvedIds =
    (Array.isArray(data?.solvedProblemIds) && data!.solvedProblemIds!.length > 0) ||
    (Array.isArray(extra?.solvedProblemIds) && extra!.solvedProblemIds!.length > 0);
  const hasNotes =
    (Array.isArray(data?.completedNoteIds) && data!.completedNoteIds!.length > 0) ||
    Object.values(extra?.completedNotes || {}).some(Boolean);
  const hasRewards =
    (Array.isArray(data?.rewardedActionKeys) && data!.rewardedActionKeys!.length > 0) ||
    (data?.coins ?? 20) > 20;

  const practiceFromData = Object.values(data?.topicPracticeProgress || {}).some((entry) =>
    Object.values(entry?.submitted || {}).some(Boolean)
  );
  const practiceFromExtra = Object.values(extra?.practiceStore || {}).some((entry) =>
    Object.values(entry?.submitted || {}).some(Boolean)
  );

  const hasRealProgress =
    hasEval ||
    hasSolvedCount ||
    hasSolvedIds ||
    hasNotes ||
    hasRewards ||
    practiceFromData ||
    practiceFromExtra;

  return {
    isCalibrated: true,
    hasRealProgress,
    isLocked: true,
    canGraceEdit: false,
    lockReason:
      'Starting path locks permanently after your initial setup. You can mark open topics for revision, or pass a >=80% Test-Out Challenge on any locked branch entry node.'
  };
};

// Saves student dashboard data to in-memory session cache and upserts directly to Supabase `profiles` (no localStorage)
export const saveStudentDashboardData = async (data: StudentDashboardData): Promise<void> => {
  setActiveUserScope(data.email || data.studentId);
  saveScopedDashboardRaw(data);

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id || data.studentId;
      const metaEnvelope = {
        levelBadge: data.levelBadge,
        bestStreak: data.bestStreak,
        activeDays: data.activeDays,
        lastActiveDate: data.lastActiveDate || null,
        selfAssessedTier: data.selfAssessedTier || null,
        diagnosticCompleted: Boolean(data.diagnosticCompleted),
        diagnosticScore: data.diagnosticScore ?? null,
        onboardingProfile: data.onboardingProfile || null,
        totalXp: data.totalXp ?? data.xp ?? 0,
        xpToNextLevel: data.xpToNextLevel || 100,
        rewardedActionKeys: data.rewardedActionKeys || [],
        strongConcepts: data.strongConcepts || [],
        weakConcepts: data.weakConcepts || [],
        weeklyActivity: data.weeklyActivity || [],
        recommendation: data.recommendation,
        revisionItems: data.revisionItems || [],
        completedNoteIds: data.completedNoteIds || [],
        solvedProblemIds: data.solvedProblemIds || [],
        topicPracticeProgress: data.topicPracticeProgress || {},
        personalNotes: data.personalNotes,
        mistakeVault: data.mistakeVault,
        savedQuestions: data.savedQuestions,
        preferences: data.preferences || {}
      };

      const fullPayload = {
        id: userId,
        email: data.email,
        name: data.name,
        level_badge: data.levelBadge,
        dsa_elo: data.dsaEloRating,
        level: data.level,
        xp: data.xp,
        total_xp: data.totalXp ?? data.xp ?? 0,
        xp_to_next: data.xpToNextLevel || 100,
        coins: data.coins,
        streak_days: data.streakDays,
        best_streak: data.bestStreak,
        active_days: data.activeDays,
        last_active_date: data.lastActiveDate || null,
        self_assessed_tier: data.selfAssessedTier || null,
        diagnostic_completed: Boolean(data.diagnosticCompleted),
        diagnostic_score: data.diagnosticScore ?? null,
        onboarding_profile: data.onboardingProfile || null,
        rewarded_action_keys: data.rewardedActionKeys || [],
        overall_mastery: data.overallMasteryScore,
        theoretical_mastery: data.theoryMasteryScore,
        coding_proficiency: data.codingProficiencyScore,
        module_stats: data.moduleMetrics,
        coding_stats: data.codingStats,
        recent_assessments: data.recentAssessments,
        strong_concepts: data.strongConcepts,
        weak_concepts: data.weakConcepts,
        weekly_activity: data.weeklyActivity,
        activity_history: data.activityHistory,
        radar_skills: data.radarSkills,
        recommendation: data.recommendation,
        revision_items: data.revisionItems,
        completed_note_ids: data.completedNoteIds || [],
        solved_problem_ids: data.solvedProblemIds || [],
        topic_practice_progress: data.topicPracticeProgress || {},
        personal_notes: data.personalNotes ?? null,
        mistake_vault: data.mistakeVault ?? null,
        saved_questions: data.savedQuestions ?? null,
        preferences: data.preferences || {},
        updated_at: new Date().toISOString()
      };

      const { error: fullError } = await supabase
        .from('profiles')
        .upsert(fullPayload, { onConflict: 'id' });
      if (fullError) {
        console.warn('Supabase full profile upsert fell back to core columns + __algopathMeta:', fullError.message);
        const codingStatsFallback = {
          ...data.codingStats,
          __algopathMeta: metaEnvelope
        };
        const { error: fallbackError } = await supabase
          .from('profiles')
          .upsert(
            {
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
              coding_stats: codingStatsFallback,
              recent_assessments: data.recentAssessments,
              activity_history: data.activityHistory,
              radar_skills: data.radarSkills,
              updated_at: new Date().toISOString()
            },
            { onConflict: 'id' }
          );
        if (fallbackError) {
          console.error('Supabase profile upsert error:', fallbackError.message);
        }
      }
    } catch (err) {
      console.error('Supabase profile save error:', err);
    }
  }
};

// Shared helper: updates Streak, Active Days, Unified AlgoTokens -> Rank, and Today's Activity Charts cleanly
const applyDailyStudyProgress = (
  prev: StudentDashboardData,
  opts: {
    xpDelta?: number;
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

  const tokenGain = alreadyRewarded ? 0 : Math.max(0, opts.coinDelta ?? opts.xpDelta ?? 0);
  const newCoins = (prev.coins ?? 20) + tokenGain;
  const rankState = computeRankFromAlgoTokens(newCoins);

  const skipDuplicateActivityLog = Boolean(
    alreadyRewarded && opts.actionKey && opts.actionKey.startsWith('note:')
  );
  const todayStr = getLocalDateKey();
  const streakInfo = calculateRealStreak(prev.streakDays, prev.bestStreak, prev.lastActiveDate);
  const isNewDay = prev.lastActiveDate !== todayStr;
  const newActiveDays = isNewDay
    ? (prev.activeDays || 0) + 1
    : Math.max(1, prev.activeDays || 0);

  const hoursGain = skipDuplicateActivityLog ? 0 : (opts.hoursDelta ?? 0.2);
  const actionIncrement = skipDuplicateActivityLog ? 0 : 1;

  const updatedActivityHistory = [...(prev.activityHistory || [])];
  if (!skipDuplicateActivityLog) {
    const todayIdx = updatedActivityHistory.findIndex((h) => h.date === todayStr);
    if (todayIdx !== -1) {
      updatedActivityHistory[todayIdx] = {
        ...updatedActivityHistory[todayIdx],
        count: (updatedActivityHistory[todayIdx].count || 0) + actionIncrement,
        hours: +((updatedActivityHistory[todayIdx].hours || 0) + hoursGain).toFixed(2)
      };
    } else {
      updatedActivityHistory.push({
        date: todayStr,
        count: actionIncrement,
        hours: +hoursGain.toFixed(2)
      });
    }
  }

  const rolledWeekly = syncWeeklyActivityWindow(prev.weeklyActivity);
  const updatedWeekly = skipDuplicateActivityLog
    ? rolledWeekly
    : rolledWeekly.map((day, idx, arr) => {
        if (idx !== arr.length - 1) return day;
        const prevMins =
          typeof day.activeMinutes === 'number'
            ? day.activeMinutes
            : Math.round((day.hoursSpent || 0) * 60);
        const nextMins = Math.max(prevMins, 1);
        return {
          ...day,
          activeMinutes: nextMins,
          hoursSpent: +(nextMins / 60).toFixed(2),
          submissionsCount: (day.submissionsCount || 0) + actionIncrement,
          hasActivity: true
        };
      });

  return {
    streakDays: streakInfo.streakDays,
    bestStreak: streakInfo.bestStreak,
    activeDays: newActiveDays,
    lastActiveDate: streakInfo.lastActiveDate,
    level: rankState.rank,
    xp: rankState.tokensInRank,
    totalXp: newCoins,
    xpToNextLevel: rankState.tokensForNextRank,
    coins: newCoins,
    rewardedActionKeys: nextKeys,
    weeklyActivity: updatedWeekly,
    activityHistory: updatedActivityHistory,
    alreadyRewarded
  };
};

// Tracks authentic active foreground session minutes on the site (e.g. scrolling/reading/coding)
// Persists to Supabase `weekly_activity` + `activity_history` without faking study streaks or tokens
export const recordActiveSessionMinute = (
  prev: StudentDashboardData,
  minutesDelta = 1
): StudentDashboardData => {
  const safeDelta = Math.max(1, Math.round(minutesDelta));
  const todayStr = getLocalDateKey();
  const rolledWeekly = syncWeeklyActivityWindow(prev.weeklyActivity);
  const updatedWeekly = rolledWeekly.map((day, idx, arr) => {
    if (idx !== arr.length - 1) return day;
    const prevMins =
      typeof day.activeMinutes === 'number'
        ? day.activeMinutes
        : Math.round((day.hoursSpent || 0) * 60);
    const nextMins = prevMins + safeDelta;
    return {
      ...day,
      activeMinutes: nextMins,
      hoursSpent: +(nextMins / 60).toFixed(2),
      hasActivity: true
    };
  });

  const hoursGain = safeDelta / 60;
  const updatedActivityHistory = [...(prev.activityHistory || [])];
  const todayIdx = updatedActivityHistory.findIndex((h) => h.date === todayStr);
  if (todayIdx !== -1) {
    updatedActivityHistory[todayIdx] = {
      ...updatedActivityHistory[todayIdx],
      hours: +((updatedActivityHistory[todayIdx].hours || 0) + hoursGain).toFixed(2)
    };
  } else {
    updatedActivityHistory.push({
      date: todayStr,
      count: 0,
      hours: +hoursGain.toFixed(2)
    });
  }

  const updated: StudentDashboardData = {
    ...prev,
    weeklyActivity: updatedWeekly,
    activityHistory: updatedActivityHistory
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Records completing a Learning Note (+15 AlgoTokens once per note, updates daily streak)
export const recordNoteCompletion = (
  prev: StudentDashboardData,
  noteId: string
): StudentDashboardData => {
  const progress = applyDailyStudyProgress(prev, {
    coinDelta: 15,
    hoursDelta: 0.25,
    actionKey: `note:${noteId}`
  });

  const existingNotes = Array.from(
    new Set([...(prev.completedNoteIds || []), noteId])
  );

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
    completedNoteIds: existingNotes,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Toggles note completion in Supabase DB (preserves already-awarded XP/streak if unchecking)
export const recordNoteToggle = (
  prev: StudentDashboardData,
  noteId: string,
  isCompleted: boolean
): StudentDashboardData => {
  if (isCompleted) {
    return recordNoteCompletion(prev, noteId);
  }
  const nextNotes = (prev.completedNoteIds || []).filter((id) => id !== noteId);
  const updated: StudentDashboardData = {
    ...prev,
    completedNoteIds: nextNotes
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Saves MySpace workspace data (personal notes, mistake vault, saved questions) directly to Supabase DB
export const saveMySpaceToDashboard = (
  prev: StudentDashboardData,
  patch: {
    personalNotes?: PersonalNote[];
    mistakeVault?: MistakeVaultItem[];
    savedQuestions?: SavedQuestionItem[];
  }
): StudentDashboardData => {
  const updated: StudentDashboardData = {
    ...prev,
    ...(patch.personalNotes !== undefined ? { personalNotes: patch.personalNotes } : {}),
    ...(patch.mistakeVault !== undefined ? { mistakeVault: patch.mistakeVault } : {}),
    ...(patch.savedQuestions !== undefined ? { savedQuestions: patch.savedQuestions } : {})
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Saves Profile & Settings preferences directly to Supabase DB
export const saveUserPreferencesToDashboard = async (
  prev: StudentDashboardData,
  preferences: Record<string, any>,
  name?: string
): Promise<StudentDashboardData> => {
  const updated: StudentDashboardData = {
    ...prev,
    ...(name ? { name } : {}),
    preferences
  };
  await saveStudentDashboardData(updated);
  return updated;
};

// Toggles a bookmarked Learning Path note ID inside `preferences.bookmarkedNoteIds` (persisted to Supabase DB)
export const toggleBookmarkedNoteInDashboard = (
  prev: StudentDashboardData,
  noteId: string
): StudentDashboardData => {
  const existing = Array.isArray(prev.preferences?.bookmarkedNoteIds)
    ? (prev.preferences!.bookmarkedNoteIds as string[])
    : [];
  const nextIds = existing.includes(noteId)
    ? existing.filter((id) => id !== noteId)
    : [noteId, ...existing];
  const updated: StudentDashboardData = {
    ...prev,
    preferences: {
      ...(prev.preferences || {}),
      bookmarkedNoteIds: nextIds
    }
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Toggles a bookmarked evaluation question inside `savedQuestions` (persisted to Supabase DB)
export const toggleSavedQuestionInDashboard = (
  prev: StudentDashboardData,
  item: SavedQuestionItem
): StudentDashboardData => {
  const existing = Array.isArray(prev.savedQuestions) ? prev.savedQuestions : [];
  const exists = existing.some((q) => q.id === item.id || q.question === item.question);
  const nextSaved = exists
    ? existing.filter((q) => q.id !== item.id && q.question !== item.question)
    : [item, ...existing];
  const updated: StudentDashboardData = {
    ...prev,
    savedQuestions: nextSaved
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Records submitting a Practice Drill question (+10 AlgoTokens on correct answer, +5 on retry, once per question)
export const recordPracticeAttempt = (
  prev: StudentDashboardData,
  topicId: string,
  questionId: string,
  isCorrect: boolean
): StudentDashboardData => {
  const progress = applyDailyStudyProgress(prev, {
    coinDelta: isCorrect ? 10 : 5,
    hoursDelta: 0.15,
    actionKey: isCorrect ? `practice_ok:${topicId}:${questionId}` : `practice_try:${topicId}:${questionId}`
  });

  const scopedPractice = loadTopicPracticeScoped(prev.email || prev.studentId);
  const existingTopicEntry = scopedPractice[topicId] || prev.topicPracticeProgress?.[topicId] || {
    submitted: {},
    answers: {},
    ratings: {}
  };
  const mergedPractice = {
    ...(prev.topicPracticeProgress || {}),
    ...scopedPractice,
    [topicId]: {
      submitted: { ...(existingTopicEntry.submitted || {}), [questionId]: true },
      answers: { ...(existingTopicEntry.answers || {}) },
      ratings: {
        ...(existingTopicEntry.ratings || {}),
        [questionId]: isCorrect ? ('got_it' as const) : ('review' as const)
      }
    }
  };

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
    topicPracticeProgress: mergedPractice,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory
  };
  saveStudentDashboardData(updated);
  return updated;
};

// Records finishing a Practice Test: updates official published result, increments attempts, awards AlgoTokens once per question, and syncs to DB
export const recordPracticeFinish = (
  prev: StudentDashboardData,
  topicId: string,
  finishedEntry: ScopedPracticeEntry
): StudentDashboardData => {
  const pubSubmitted = finishedEntry.publishedSubmitted || finishedEntry.submitted || {};
  const pubRatings = finishedEntry.publishedRatings || finishedEntry.ratings || {};
  const submittedIds = Object.keys(pubSubmitted).filter((qid) => pubSubmitted[qid]);
  const existingKeys = new Set(prev.rewardedActionKeys || []);

  let coinGain = 0;
  const newActionKeys: string[] = [];

  submittedIds.forEach((qid) => {
    const isCorrect = pubRatings[qid] === 'got_it';
    const okKey = `practice_ok:${topicId}:${qid}`;
    const tryKey = `practice_try:${topicId}:${qid}`;
    if (isCorrect && !existingKeys.has(okKey)) {
      coinGain += 10;
      newActionKeys.push(okKey);
      existingKeys.add(okKey);
    } else if (!isCorrect && !existingKeys.has(tryKey) && !existingKeys.has(okKey)) {
      coinGain += 5;
      newActionKeys.push(tryKey);
      existingKeys.add(tryKey);
    }
  });

  // Always credit active study day/streak when finishing a practice test (minimum +5 AlgoTokens for first finish of an attempt)
  const attemptActionKey = `practice_finish:${topicId}:${finishedEntry.attempts || 1}`;
  const progress = applyDailyStudyProgress(prev, {
    coinDelta: coinGain > 0 ? coinGain : 5,
    hoursDelta: 0.25,
    actionKey: coinGain > 0 ? undefined : attemptActionKey
  });

  const allRewardedKeys = Array.from(
    new Set([...(progress.rewardedActionKeys || []), ...newActionKeys])
  );

  const scopedPractice = loadTopicPracticeScoped(prev.email || prev.studentId);
  const mergedPractice: Record<string, ScopedPracticeEntry> = {
    ...(prev.topicPracticeProgress || {}),
    ...scopedPractice,
    [topicId]: finishedEntry
  };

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
    rewardedActionKeys: allRewardedKeys,
    topicPracticeProgress: mergedPractice,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory
  };
  saveStudentDashboardData(updated);
  return updated;
};

export const recordCompletedAssessment = (
  prev: StudentDashboardData,
  record: AssessmentRecord
): StudentDashboardData => {
  const scorePct = record.scorePercentage ?? Math.round((record.score / (record.totalQuestions || 10)) * 100);
  const evalTopicKey = (record.topicId || record.topic || record.title).toUpperCase();
  const todayStr = getLocalDateKey();
  const progress = applyDailyStudyProgress(prev, {
    coinDelta: scorePct >= 80 ? 50 : 15,
    hoursDelta: 0.25,
    actionKey: scorePct >= 80 ? `eval_pass:${evalTopicKey}` : `eval_try:${evalTopicKey}:${todayStr}`
  });

  // 3. Update Skill Radar by Category
  const topicLower = (record.topicId || record.topic || '').toLowerCase();
  const newRadar: SkillRadarData = { ...prev.radarSkills };

  if (topicLower.includes('f0') || topicLower.includes('foundations')) {
    newRadar.foundations = Math.max(newRadar.foundations, scorePct);
  } else if (topicLower.includes('arr') || topicLower.includes('d01') || topicLower.startsWith('a0') || topicLower === 'str' || topicLower.includes('string')) {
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
    if (m.id === 'arrays' && (topicLower.includes('arr') || topicLower.includes('d01') || topicLower.startsWith('a0') || topicLower === 'str' || topicLower.includes('string'))) matches = true;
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

  // 6. Auto-sync wrong Evaluation answers into DoubtTrace Mistake Vault (real-time + DB-persisted)
  let nextMistakeVault = Array.isArray(prev.mistakeVault) ? [...prev.mistakeVault] : [];
  if (Array.isArray(record.resolvedQuestionPrompts) && record.resolvedQuestionPrompts.length > 0) {
    const resolvedSet = new Set(record.resolvedQuestionPrompts);
    nextMistakeVault = nextMistakeVault.map((m) =>
      resolvedSet.has(m.question) ? { ...m, resolved: true } : m
    );
  }
  if (Array.isArray(record.mistakeItems) && record.mistakeItems.length > 0) {
    record.mistakeItems.forEach((incoming) => {
      const existingIdx = nextMistakeVault.findIndex(
        (m) => m.topicId === incoming.topicId && m.question === incoming.question
      );
      if (existingIdx >= 0) {
        nextMistakeVault[existingIdx] = {
          ...nextMistakeVault[existingIdx],
          studentAnswer: incoming.studentAnswer,
          correctAnswer: incoming.correctAnswer,
          resolved: false,
          timestamp: incoming.timestamp
        };
      } else {
        nextMistakeVault.unshift(incoming);
      }
    });
  }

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
    mistakeVault: nextMistakeVault,
    overallMasteryScore: overall,
    theoryMasteryScore: theoryScore,
    codingProficiencyScore: codingScore,
    radarSkills: newRadar,
    moduleMetrics: updatedModules,
    recentAssessments: [record, ...prev.recentAssessments],
    strongConcepts: updatedStrong.slice(0, 8),
    weakConcepts: updatedWeak.slice(0, 8),
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory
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
    coinDelta: 40,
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

  // Update Radar Skills accurately by module problem share (avoiding inflated onboarding overrides)
  const catLower = details.category.toLowerCase();
  const progLower = details.programId.toLowerCase();
  const newRadar: SkillRadarData = { ...prev.radarSkills };

  const boostSkill = (currentVal: number) => Math.min(100, currentVal + (isFirstSolve ? 12 : 0));

  if (catLower.includes('arr') || progLower.includes('array') || progLower.includes('arr-')) {
    newRadar.arrays = boostSkill(newRadar.arrays || 0);
  } else if (catLower.includes('link') || progLower.includes('ll-')) {
    newRadar.linkedLists = boostSkill(newRadar.linkedLists || 0);
  } else if (catLower.includes('stack') || progLower.includes('st-')) {
    newRadar.stacks = boostSkill(newRadar.stacks || 0);
  } else if (catLower.includes('queue') || progLower.includes('q-')) {
    newRadar.queues = boostSkill(newRadar.queues || 0);
  } else {
    newRadar.foundations = boostSkill(newRadar.foundations || 0);
  }

  const updatedSolvedIds = Array.from(
    new Set([...(prev.solvedProblemIds || []), details.programId])
  );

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
    solvedProblemIds: updatedSolvedIds,
    radarSkills: newRadar,
    weeklyActivity: progress.weeklyActivity,
    activityHistory: progress.activityHistory,
    codingStats: {
      ...prev.codingStats,
      totalSolved: newSolved,
      easyCount: newEasy,
      mediumCount: newMedium,
      hardCount: newHard,
      acceptanceRate: prev.codingStats.acceptanceRate ?? 100,
      compilationPassRate: prev.codingStats.compilationPassRate ?? 100,
      codeQualityScore: details.isOptimal ? 100 : 85,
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

  const hasValidOnboarding = Boolean(raw.onboardingProfile && raw.onboardingProfile.level);
  const rawBadge = typeof raw.levelBadge === 'string' ? raw.levelBadge : '';
  const staleUncalibrated = isUncalibratedBadge(rawBadge);

  // Clear stale legacy tier/32-Q diagnostic calibration when user hasn't completed onboarding
  const isLegacyUncalibrated =
    !hasValidOnboarding &&
    (staleUncalibrated ||
      Boolean(raw.diagnosticCompleted));

  const resolvedLevelBadge = hasValidOnboarding
    ? !rawBadge || staleUncalibrated
      ? LEVEL_BADGE_MAP[raw.onboardingProfile.level as OnboardingLevel] || rawBadge
      : rawBadge
    : isLegacyUncalibrated
      ? baseline.levelBadge
      : rawBadge || baseline.levelBadge;

  const resolvedSelfTier = hasValidOnboarding
    ? raw.selfAssessedTier ||
      (raw.onboardingProfile.level === 'advanced'
        ? 'advanced'
        : raw.onboardingProfile.level === 'intermediate'
          ? 'intermediate'
          : 'basic')
    : isLegacyUncalibrated
      ? null
      : raw.selfAssessedTier || baseline.selfAssessedTier;

  return {
    ...baseline,
    ...raw,
    studentId: raw.studentId || baseline.studentId,
    email: raw.email || userEmail,
    name: raw.name || userName || baseline.name,
    levelBadge: resolvedLevelBadge,
    streakDays: getEffectiveActiveStreak(
      typeof raw.streakDays === 'number' ? raw.streakDays : baseline.streakDays,
      raw.lastActiveDate || baseline.lastActiveDate
    ),
    bestStreak: typeof raw.bestStreak === 'number' ? raw.bestStreak : (raw.streakDays || baseline.bestStreak),
    activeDays: typeof raw.activeDays === 'number' ? raw.activeDays : baseline.activeDays,
    lastActiveDate: raw.lastActiveDate || baseline.lastActiveDate,
    selfAssessedTier: resolvedSelfTier,
    diagnosticCompleted: hasValidOnboarding ? true : (isLegacyUncalibrated ? false : Boolean(raw.diagnosticCompleted)),
    diagnosticScore: isLegacyUncalibrated ? null : (typeof raw.diagnosticScore === 'number' ? raw.diagnosticScore : null),
    onboardingProfile: hasValidOnboarding ? raw.onboardingProfile : null,

    dsaEloRating: typeof raw.dsaEloRating === 'number' ? raw.dsaEloRating : 800,
    ...(() => {
      const resolvedCoins = typeof raw.coins === 'number' ? raw.coins : 20;
      const rankState = computeRankFromAlgoTokens(resolvedCoins);
      return {
        level: rankState.rank,
        xp: rankState.tokensInRank,
        totalXp: resolvedCoins,
        xpToNextLevel: rankState.tokensForNextRank,
        coins: resolvedCoins
      };
    })(),
    rewardedActionKeys: Array.isArray(raw.rewardedActionKeys) ? raw.rewardedActionKeys : [],
    completedNoteIds: Array.isArray(raw.completedNoteIds) ? raw.completedNoteIds : [],
    solvedProblemIds: Array.isArray(raw.solvedProblemIds) ? raw.solvedProblemIds : [],
    personalNotes: Array.isArray(raw.personalNotes) ? raw.personalNotes : undefined,
    mistakeVault: Array.isArray(raw.mistakeVault) ? raw.mistakeVault : undefined,
    savedQuestions: Array.isArray(raw.savedQuestions) ? raw.savedQuestions : undefined,
    preferences:
      raw.preferences && typeof raw.preferences === 'object' ? raw.preferences : undefined,
    topicPracticeProgress:
      raw.topicPracticeProgress && typeof raw.topicPracticeProgress === 'object'
        ? raw.topicPracticeProgress
        : {},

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
      totalAvailable:
        typeof raw.codingStats?.totalAvailable === 'number' && raw.codingStats.totalAvailable >= 60
          ? raw.codingStats.totalAvailable
          : 60,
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
    weeklyActivity: syncWeeklyActivityWindow(
      Array.isArray(raw.weeklyActivity) && raw.weeklyActivity.length > 0
        ? raw.weeklyActivity
        : baseline.weeklyActivity
    ),
    activityHistory: Array.isArray(raw.activityHistory) && raw.activityHistory.length > 0 ? raw.activityHistory : baseline.activityHistory,
    recommendation: raw.recommendation || baseline.recommendation,
    revisionItems: Array.isArray(raw.revisionItems) ? raw.revisionItems : []
  };
};

// Shared mapper converting a Supabase `profiles` row into sanitized StudentDashboardData (used by fetch & Realtime)
export const mapRemoteProfileToDashboard = (
  profile: any,
  userId: string,
  userEmail: string,
  userName: string,
  preferRemote = false
): StudentDashboardData => {
  const localData = preferRemote ? null : loadScopedDashboardRaw(userEmail, userId);
  const meta = profile?.coding_stats?.__algopathMeta || {};
  const cleanRemoteCodingStats = profile?.coding_stats
    ? (() => {
        const { __algopathMeta, ...rest } = profile.coding_stats;
        return rest;
      })()
    : undefined;

  const remoteAssessments = Array.isArray(profile?.recent_assessments) ? profile.recent_assessments : [];
  const localAssessments = Array.isArray(localData?.recentAssessments) ? localData.recentAssessments : [];
  const mergedAssessments =
    !preferRemote && localAssessments.length > remoteAssessments.length
      ? localAssessments
      : remoteAssessments;

  const onboardingCandidates = [
    profile?.onboarding_profile,
    meta.onboardingProfile,
    localData?.onboardingProfile
  ].filter((ob): ob is OnboardingProfile => Boolean(ob && ob.level));
  onboardingCandidates.sort(
    (a, b) => new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
  );
  const mergedOnboarding = onboardingCandidates[0] || null;

  const nonUncalibratedBadge = [
    meta.levelBadge,
    localData?.levelBadge,
    profile?.level_badge
  ].find((b) => typeof b === 'string' && b.trim().length > 0 && !isUncalibratedBadge(b));

  const resolvedRemoteBadge =
    mergedOnboarding?.level
      ? nonUncalibratedBadge || LEVEL_BADGE_MAP[mergedOnboarding.level]
      : profile?.level_badge ?? meta.levelBadge ?? localData?.levelBadge;

  const rawData = {
    ...(localData || {}),
    studentId: userId,
    email: userEmail || profile?.email || '',
    name: profile?.name || localData?.name || userName,
    levelBadge: resolvedRemoteBadge,
    streakDays:
      !preferRemote &&
      typeof localData?.streakDays === 'number' &&
      localData.streakDays > (profile?.streak_days || 0)
        ? localData.streakDays
        : profile?.streak_days ?? localData?.streakDays,
    bestStreak:
      !preferRemote &&
      typeof localData?.bestStreak === 'number' &&
      localData.bestStreak > (profile?.best_streak ?? meta.bestStreak ?? 0)
        ? localData.bestStreak
        : profile?.best_streak ?? meta.bestStreak ?? localData?.bestStreak,
    activeDays:
      !preferRemote &&
      typeof localData?.activeDays === 'number' &&
      localData.activeDays >
        (profile?.active_days ?? (profile as any)?.total_active_days ?? meta.activeDays ?? 0)
        ? localData.activeDays
        : profile?.active_days ??
          (profile as any)?.total_active_days ??
          meta.activeDays ??
          localData?.activeDays,
    lastActiveDate: preferRemote
      ? (profile?.last_active_date ?? meta.lastActiveDate ?? null)
      : (localData?.lastActiveDate ?? profile?.last_active_date ?? meta.lastActiveDate),
    onboardingProfile: mergedOnboarding,
    selfAssessedTier:
      profile?.self_assessed_tier ?? meta.selfAssessedTier ?? localData?.selfAssessedTier ?? null,
    diagnosticCompleted:
      typeof profile?.diagnostic_completed === 'boolean'
        ? profile.diagnostic_completed
        : typeof meta.diagnosticCompleted === 'boolean'
          ? meta.diagnosticCompleted
          : Boolean(mergedOnboarding || localData?.diagnosticCompleted),
    diagnosticScore:
      profile?.diagnostic_score ?? meta.diagnosticScore ?? localData?.diagnosticScore ?? null,
    dsaEloRating: profile?.dsa_elo ?? localData?.dsaEloRating,
    level: Math.max(profile?.level || 1, localData?.level || 1),
    xp: profile?.xp ?? localData?.xp,
    totalXp: profile?.total_xp ?? meta.totalXp ?? profile?.coins ?? localData?.totalXp,
    xpToNextLevel: profile?.xp_to_next ?? meta.xpToNextLevel ?? localData?.xpToNextLevel,
    coins: preferRemote
      ? (profile?.coins ?? 20)
      : Math.max(profile?.coins ?? 20, localData?.coins ?? 20),
    rewardedActionKeys: Array.from(
      new Set([
        ...(Array.isArray(profile?.rewarded_action_keys) ? profile.rewarded_action_keys : []),
        ...(Array.isArray(meta.rewardedActionKeys) ? meta.rewardedActionKeys : []),
        ...(Array.isArray(localData?.rewardedActionKeys) ? localData.rewardedActionKeys : [])
      ])
    ),
    completedNoteIds: preferRemote && Array.isArray(profile?.completed_note_ids)
      ? profile.completed_note_ids
      : Array.from(
          new Set([
            ...(Array.isArray(profile?.completed_note_ids) ? profile.completed_note_ids : []),
            ...(Array.isArray(meta.completedNoteIds) ? meta.completedNoteIds : []),
            ...(Array.isArray(localData?.completedNoteIds) ? localData.completedNoteIds : []),
            ...Object.keys(loadCompletedNotes(userEmail || userId)).filter(
              (k) => loadCompletedNotes(userEmail || userId)[k]
            )
          ])
        ),
    solvedProblemIds: Array.from(
      new Set([
        ...(Array.isArray(profile?.solved_problem_ids) ? profile.solved_problem_ids : []),
        ...(Array.isArray(meta.solvedProblemIds) ? meta.solvedProblemIds : []),
        ...(Array.isArray(localData?.solvedProblemIds) ? localData.solvedProblemIds : []),
        ...loadSolvedProblemIds(userEmail || userId)
      ])
    ),
    topicPracticeProgress: {
      ...(meta.topicPracticeProgress || {}),
      ...(profile?.topic_practice_progress || {}),
      ...(localData?.topicPracticeProgress || {})
    },
    personalNotes: profile?.personal_notes ?? meta.personalNotes ?? localData?.personalNotes,
    mistakeVault: profile?.mistake_vault ?? meta.mistakeVault ?? localData?.mistakeVault,
    savedQuestions: profile?.saved_questions ?? meta.savedQuestions ?? localData?.savedQuestions,
    preferences: profile?.preferences ?? meta.preferences ?? localData?.preferences,
    overallMasteryScore: preferRemote
      ? (profile?.overall_mastery ?? localData?.overallMasteryScore)
      : (localData?.overallMasteryScore ?? profile?.overall_mastery),
    theoryMasteryScore: preferRemote
      ? (profile?.theoretical_mastery ?? localData?.theoryMasteryScore)
      : (localData?.theoryMasteryScore ?? profile?.theoretical_mastery),
    codingProficiencyScore: preferRemote
      ? (profile?.coding_proficiency ?? localData?.codingProficiencyScore)
      : (localData?.codingProficiencyScore ?? profile?.coding_proficiency),
    radarSkills: (preferRemote ? profile?.radar_skills : localData?.radarSkills) || profile?.radar_skills,
    moduleMetrics:
      !preferRemote && Array.isArray(localData?.moduleMetrics) && localData.moduleMetrics.length > 0
        ? localData.moduleMetrics
        : profile?.module_stats,
    strongConcepts:
      !preferRemote && Array.isArray(localData?.strongConcepts) && localData.strongConcepts.length > 0
        ? localData.strongConcepts
        : profile?.strong_concepts || meta.strongConcepts,
    weakConcepts:
      !preferRemote && Array.isArray(localData?.weakConcepts) && localData.weakConcepts.length > 0
        ? localData.weakConcepts
        : profile?.weak_concepts || meta.weakConcepts,
    recentAssessments: mergedAssessments,
    codingStats:
      !preferRemote &&
      (localData?.codingStats?.totalSolved || 0) >= (cleanRemoteCodingStats?.totalSolved || 0)
        ? localData?.codingStats
        : cleanRemoteCodingStats,
    weeklyActivity: preferRemote
      ? (profile?.weekly_activity || meta.weeklyActivity || localData?.weeklyActivity)
      : (localData?.weeklyActivity || profile?.weekly_activity || meta.weeklyActivity),
    activityHistory: preferRemote
      ? (profile?.activity_history || localData?.activityHistory)
      : (localData?.activityHistory || profile?.activity_history),
    recommendation: preferRemote
      ? (profile?.recommendation || meta.recommendation || localData?.recommendation)
      : (localData?.recommendation || profile?.recommendation || meta.recommendation),
    revisionItems: profile?.revision_items || meta.revisionItems || localData?.revisionItems
  };

  const sanitized = sanitizeStudentData(rawData, userEmail || profile?.email || '', userName);
  saveScopedDashboardRaw(sanitized);
  hydrateScopedCachesFromDashboard(sanitized);
  return sanitized;
};

/**
 * Subscribes to live Supabase Realtime Postgres changes for the signed-in student's `profiles` row.
 */
export const subscribeToProfileRealtime = (
  userId: string,
  userEmail: string,
  userName: string,
  onUpdate: (nextData: StudentDashboardData) => void
): (() => void) => {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return () => {};
  }

  const client = supabase;
  const channel = client
    .channel(`profiles_realtime_${userId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'profiles',
        filter: `id=eq.${userId}`
      },
      (payload: any) => {
        if (payload?.new && typeof payload.new === 'object') {
          const updated = mapRemoteProfileToDashboard(
            payload.new,
            userId,
            userEmail,
            userName,
            true
          );
          onUpdate(updated);
        }
      }
    )
    .subscribe();

  return () => {
    try {
      client.removeChannel(channel);
    } catch {
      // ignore cleanup errors
    }
  };
};

export const fetchStudentDashboardData = async (
  userEmail: string,
  userName: string,
  userId?: string
): Promise<StudentDashboardData> => {
  setActiveUserScope(userEmail || userId);
  const localData = loadScopedDashboardRaw(userEmail, userId);

  // 1. Fetch directly from Supabase DB when configured (Database is source of truth)
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile, error: fetchErr } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (fetchErr) {
          console.warn('Supabase profile select error:', fetchErr.message);
        }

        if (!profile) {
          // Create initial row in Supabase `profiles` for brand-new users immediately
          const freshUserRow = createInitialStudentData(
            user.id,
            user.email || userEmail,
            user.user_metadata?.full_name || user.user_metadata?.name || userName
          );
          await saveStudentDashboardData(freshUserRow);
          hydrateScopedCachesFromDashboard(freshUserRow);
          return freshUserRow;
        }

        if (profile) {
          return mapRemoteProfileToDashboard(
            profile,
            user.id,
            user.email || userEmail,
            userName,
            false
          );
        }
      }
    } catch (err) {
      console.warn('Supabase profile fetch failed, using session fallback:', err);
    }
  }

  // 2. Session memory fallback with Schema Sanitization
  if (localData) {
    const sanitized = sanitizeStudentData(localData, userEmail, userName);
    saveScopedDashboardRaw(sanitized);
    hydrateScopedCachesFromDashboard(sanitized);
    return sanitized;
  }

  // 3. Generate structured baseline student data with clean 0 / null defaults
  const freshData = createInitialStudentData(userId || `usr_${Date.now()}`, userEmail, userName);
  saveStudentDashboardData(freshData);
  return freshData;
};

// Clears old calibrated level / diagnostic baseline ONLY if calibration is not yet locked (0 progress)
export const clearOnboardingLevelData = (prev: StudentDashboardData): StudentDashboardData => {
  if (getCalibrationLockState(prev).isLocked) {
    return prev;
  }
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
  // Option A guard: once calibration is locked (after first study action), disallow free tier upgrades or adding locked topics.
  // Only allow downgrading existing calibrated topics to Needs Revision / lower confidence.
  const lockState = getCalibrationLockState(prev);
  const effectiveInput =
    lockState.isLocked && prev.onboardingProfile
      ? (() => {
          const prevProfile = prev.onboardingProfile!;
          const allowedSet = new Set(prevProfile.selectedTopics || []);
          const rankConf: Record<OnboardingConfidence, number> = {
            needs_revision: 0,
            can_implement: 1,
            solve_basic: 2,
            solve_complex: 3
          };
          const safeConf: Record<string, OnboardingConfidence> = {};
          Array.from(allowedSet).forEach((tid) => {
            const oldC = prevProfile.confidenceByTopic[tid];
            const reqC = input.confidenceByTopic[tid];
            if (oldC && reqC) {
              safeConf[tid] = rankConf[reqC] <= rankConf[oldC] ? reqC : oldC;
            } else if (oldC) {
              safeConf[tid] = oldC;
            } else if (reqC === 'needs_revision') {
              safeConf[tid] = 'needs_revision';
            }
          });
          return {
            level: prevProfile.level,
            selectedTopics: prevProfile.selectedTopics || [],
            confidenceByTopic: safeConf
          };
        })()
      : input;

  const isFresher = effectiveInput.level === 'fresher';
  const selected = isFresher ? [] : effectiveInput.selectedTopics;

  const scoreMap: Record<OnboardingConfidence, number> = {
    needs_revision: 40,
    can_implement: 65,
    solve_basic: 85,
    solve_complex: 95
  };

  const topicScores: Record<string, number> = {};
  selected.forEach((topicId) => {
    const conf = effectiveInput.confidenceByTopic[topicId];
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
      effectiveInput.confidenceByTopic[topicId] || 'unverified';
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
    diagnosticEvidence: `Self-assessed: ${CONFIDENCE_OPTIONS.find((c) => c.id === effectiveInput.confidenceByTopic[t.id])?.label || 'Strong'
      } (Verify via Graded Assessment)`
  }));

  const weakConcepts = ONBOARDING_TOPICS.filter(
    (t) => effectiveInput.confidenceByTopic[t.id] === 'needs_revision'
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
      if (effectiveInput.level === 'advanced') {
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
        (t) => selected.includes(t.id) && effectiveInput.confidenceByTopic[t.id] === 'needs_revision'
      );
      const firstUnratedTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && !effectiveInput.confidenceByTopic[t.id]
      );
      const firstImplTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && effectiveInput.confidenceByTopic[t.id] === 'can_implement'
      );
      const firstBasicTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && effectiveInput.confidenceByTopic[t.id] === 'solve_basic'
      );
      const firstComplexTopic = ONBOARDING_TOPICS.find(
        (t) => selected.includes(t.id) && effectiveInput.confidenceByTopic[t.id] === 'solve_complex'
      );

      const chosenTopic =
        firstWeakTopic ||
        firstUnratedTopic ||
        firstImplTopic ||
        firstBasicTopic ||
        firstComplexTopic;

      if (chosenTopic) {
        const chosenConf = effectiveInput.confidenceByTopic[chosenTopic.id];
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
    effectiveInput.level === 'advanced'
      ? 'advanced'
      : effectiveInput.level === 'intermediate'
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
    level: effectiveInput.level,
    isFresher,
    selectedTopics: selected,
    confidenceByTopic: effectiveInput.confidenceByTopic,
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
    levelBadge: levelBadgeMap[effectiveInput.level],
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

// Option A post-lock downgrade: allows marking already-calibrated topics as "needs_revision" without ever unlocking new topics or upgrading tier
export const downgradeOnboardingTopics = (
  prev: StudentDashboardData,
  revisionTopicIds: string[]
): StudentDashboardData => {
  const existingProfile = prev.onboardingProfile;
  if (!existingProfile) return prev;

  const allowedSet = new Set<string>(existingProfile.selectedTopics || []);
  // Foundations is always accessible from the start, so marking fundamentals for revision is always safe
  if (allowedSet.size === 0 || existingProfile.isFresher) {
    allowedSet.add('fundamentals');
  }

  const nextSelected = Array.from(
    new Set([
      ...(existingProfile.selectedTopics || []),
      ...revisionTopicIds.filter((id) => allowedSet.has(id))
    ])
  );

  const nextConfidence: Record<string, OnboardingConfidence> = {
    ...(existingProfile.confidenceByTopic || {})
  };
  const nextScores: Record<string, number> = {
    ...(existingProfile.topicScores || {})
  };

  const revisionSet = new Set(revisionTopicIds);
  nextSelected.forEach((tid) => {
    if (revisionSet.has(tid)) {
      nextConfidence[tid] = 'needs_revision';
      nextScores[tid] = 40;
    }
  });

  // Rebuild weak & strong onboarding indicators without wiping earned mastery
  const nextWeakConcepts = ONBOARDING_TOPICS.filter(
    (t) => nextConfidence[t.id] === 'needs_revision'
  ).map((t) => ({
    concept: t.title,
    category: 'theory' as const,
    status: 'weak' as const,
    masteryPercentage: 0,
    diagnosticEvidence: 'Marked as needing revision.'
  }));

  const updatedProfile: OnboardingProfile = {
    ...existingProfile,
    selectedTopics: nextSelected,
    confidenceByTopic: nextConfidence,
    topicScores: nextScores
  };

  const updated: StudentDashboardData = {
    ...prev,
    onboardingProfile: updatedProfile,
    weakConcepts: nextWeakConcepts.length > 0 ? nextWeakConcepts : prev.weakConcepts
  };

  saveStudentDashboardData(updated);
  return updated;
};

export type ProgressedTierId = OnboardingLevel | 'master';

// Dynamically advances the learner's displayed DSA Level as they verify Concept Map nodes (>=80% evals)
export const computeProgressedLevel = (
  startingLevel: OnboardingLevel | null | undefined,
  masteredNodesCount: number
): {
  tier: ProgressedTierId | null;
  label: string;
  badgeClass: string;
  upgradedFromStart: boolean;
  nextMilestoneLabel: string;
} => {
  const tierRank: Record<ProgressedTierId, number> = {
    fresher: 0,
    familiar: 1,
    intermediate: 2,
    advanced: 3,
    master: 4
  };

  let earnedTier: ProgressedTierId = 'fresher';
  if (masteredNodesCount >= 31) earnedTier = 'master';
  else if (masteredNodesCount >= 23) earnedTier = 'advanced';
  else if (masteredNodesCount >= 13) earnedTier = 'intermediate';
  else if (masteredNodesCount >= 5) earnedTier = 'familiar';

  if (!startingLevel && masteredNodesCount === 0) {
    return {
      tier: null,
      label: 'Set Level',
      badgeClass: 'text-slate-700 bg-slate-100 border-slate-200',
      upgradedFromStart: false,
      nextMilestoneLabel: 'Choose starting level'
    };
  }

  const baseRank = startingLevel ? tierRank[startingLevel] : 0;
  const earnedRank = tierRank[earnedTier];
  const effectiveTier: ProgressedTierId =
    earnedRank > baseRank ? earnedTier : startingLevel || earnedTier;

  const meta: Record<ProgressedTierId, { label: string; badgeClass: string }> = {
    fresher: {
      label: 'Beginner',
      badgeClass: 'text-emerald-800 bg-emerald-50 border-emerald-200'
    },
    familiar: {
      label: 'Familiar',
      badgeClass: 'text-cyan-800 bg-cyan-50 border-cyan-200'
    },
    intermediate: {
      label: 'Intermediate',
      badgeClass: 'text-indigo-800 bg-indigo-50 border-indigo-200'
    },
    advanced: {
      label: 'Advanced',
      badgeClass: 'text-amber-800 bg-amber-50 border-amber-200'
    },
    master: {
      label: 'Master',
      badgeClass: 'text-purple-800 bg-purple-50 border-purple-200'
    }
  };

  let nextMilestoneLabel = 'Linear DSA Mastered!';
  if (effectiveTier === 'fresher') nextMilestoneLabel = `${Math.max(0, 5 - masteredNodesCount)} more verified for Familiar`;
  else if (effectiveTier === 'familiar') nextMilestoneLabel = `${Math.max(0, 13 - masteredNodesCount)} verified for Intermediate`;
  else if (effectiveTier === 'intermediate') nextMilestoneLabel = `${Math.max(0, 23 - masteredNodesCount)} verified for Advanced`;
  else if (effectiveTier === 'advanced') nextMilestoneLabel = `${Math.max(0, 31 - masteredNodesCount)} verified for Master`;

  return {
    tier: effectiveTier,
    label: meta[effectiveTier].label,
    badgeClass: meta[effectiveTier].badgeClass,
    upgradedFromStart: Boolean(startingLevel && earnedRank > baseRank),
    nextMilestoneLabel
  };
};


