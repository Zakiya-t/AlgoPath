// =========================================================================
// Per-User In-Memory Session Cache (Zero localStorage; DB is Source of Truth)
// Hydrated directly from Supabase `profiles` on sign-in / refresh.
// =========================================================================

export type PracticeVerdict = 'correct' | 'partial' | 'incorrect';

export interface PracticeAiEvaluation {
  verdict: PracticeVerdict;
  scorePct: number;
  feedback: string;
  whatWasRight?: string;
  whatWasMissing?: string;
  evaluatedBy: string;
  compilerStatus?: string | null;
}

export interface PracticeAttemptRecord {
  attemptNumber: number;
  attemptedCount: number;
  correctCount: number;
  partialCount?: number;
  wrongCount: number;
  totalQuestions: number;
  scorePct: number;
  finishedAt: string;
}

export interface ScopedPracticeEntry {
  submitted: Record<string, boolean>;
  answers: Record<string, string>;
  ratings: Record<string, 'got_it' | 'review'>;
  verdicts?: Record<string, PracticeVerdict>;
  aiFeedback?: Record<string, PracticeAiEvaluation>;
  attempts?: number;
  publishedSubmitted?: Record<string, boolean>;
  publishedAnswers?: Record<string, string>;
  publishedRatings?: Record<string, 'got_it' | 'review'>;
  publishedVerdicts?: Record<string, PracticeVerdict>;
  publishedAiFeedback?: Record<string, PracticeAiEvaluation>;
  lastAttemptedCount?: number;
  lastCorrectCount?: number;
  lastWrongCount?: number;
  lastScorePct?: number;
  lastFinishedAt?: string;
  attemptHistory?: PracticeAttemptRecord[];
  needsFreshDraftOnReenter?: boolean;
}

let activeScope = 'guest';

const memoryDashboards = new Map<string, any>();
const memoryNotes = new Map<string, Record<string, boolean>>();
const memorySolved = new Map<string, string[]>();
const memoryPractice = new Map<string, Record<string, ScopedPracticeEntry>>();

const normalizeScope = (raw?: string | null): string => {
  const cleaned = (raw || '').trim().toLowerCase();
  return cleaned.length > 0 ? cleaned : 'guest';
};

export const setActiveUserScope = (emailOrId?: string | null): string => {
  activeScope = normalizeScope(emailOrId);
  return activeScope;
};

export const getActiveUserScope = (): string => activeScope;

export const clearAllSessionMemoryCaches = (): void => {
  memoryDashboards.clear();
  memoryNotes.clear();
  memorySolved.clear();
  memoryPractice.clear();
  activeScope = 'guest';
};

// ---- In-Memory Scoped Dashboard Cache (Synced from/to Supabase DB) ----
export const loadScopedDashboardRaw = (userEmail?: string | null, userId?: string | null): any | null => {
  const emailScope = normalizeScope(userEmail);
  const idScope = normalizeScope(userId);
  if (emailScope !== 'guest' && memoryDashboards.has(emailScope)) {
    return memoryDashboards.get(emailScope);
  }
  if (idScope !== 'guest' && memoryDashboards.has(idScope)) {
    return memoryDashboards.get(idScope);
  }
  return null;
};

export const saveScopedDashboardRaw = (data: any): void => {
  const scope = normalizeScope(data?.email || data?.studentId || activeScope);
  if (scope !== 'guest') {
    memoryDashboards.set(scope, data);
  }
  if (data?.studentId && normalizeScope(data.studentId) !== scope) {
    memoryDashboards.set(normalizeScope(data.studentId), data);
  }
};

// ---- Completed Notes (DB-backed) ----
export const loadCompletedNotes = (scope?: string | null): Record<string, boolean> => {
  const resolved = scope ? normalizeScope(scope) : activeScope;
  return { ...(memoryNotes.get(resolved) || {}) };
};

export const saveCompletedNotes = (
  notes: Record<string, boolean>,
  scope?: string | null
): void => {
  const resolved = scope ? normalizeScope(scope) : activeScope;
  if (resolved !== 'guest') {
    memoryNotes.set(resolved, { ...notes });
  }
};

// ---- Solved Problem IDs (DB-backed) ----
export const loadSolvedProblemIds = (scope?: string | null): string[] => {
  const resolved = scope ? normalizeScope(scope) : activeScope;
  return [...(memorySolved.get(resolved) || [])];
};

export const saveSolvedProblemIds = (ids: string[], scope?: string | null): void => {
  const resolved = scope ? normalizeScope(scope) : activeScope;
  if (resolved !== 'guest') {
    memorySolved.set(resolved, Array.from(new Set(ids)));
  }
};

// ---- Topic Practice Store (DB-backed) ----
export const loadTopicPracticeScoped = (
  scope?: string | null
): Record<string, ScopedPracticeEntry> => {
  const resolved = scope ? normalizeScope(scope) : activeScope;
  return { ...(memoryPractice.get(resolved) || {}) };
};

export const saveTopicPracticeScoped = (
  store: Record<string, ScopedPracticeEntry>,
  scope?: string | null
): void => {
  const resolved = scope ? normalizeScope(scope) : activeScope;
  if (resolved !== 'guest') {
    memoryPractice.set(resolved, { ...store });
  }
};

// Hydrate all in-memory user caches directly from Supabase database payload
export const hydrateScopedCachesFromDashboard = (data: {
  email?: string;
  studentId?: string;
  completedNoteIds?: string[];
  solvedProblemIds?: string[];
  topicPracticeProgress?: Record<string, ScopedPracticeEntry>;
}): void => {
  const emailScope = normalizeScope(data.email);
  const idScope = normalizeScope(data.studentId);
  const scopes = Array.from(new Set([emailScope, idScope].filter((s) => s !== 'guest')));
  if (scopes.length === 0) return;

  const notesMap: Record<string, boolean> = {};
  if (Array.isArray(data.completedNoteIds)) {
    data.completedNoteIds.forEach((id) => {
      notesMap[id] = true;
    });
  }

  const solvedArr = Array.isArray(data.solvedProblemIds)
    ? Array.from(new Set(data.solvedProblemIds))
    : [];

  const practiceObj =
    data.topicPracticeProgress && typeof data.topicPracticeProgress === 'object'
      ? { ...data.topicPracticeProgress }
      : {};

  scopes.forEach((sc) => {
    memoryNotes.set(sc, { ...notesMap });
    memorySolved.set(sc, [...solvedArr]);
    memoryPractice.set(sc, { ...practiceObj });
  });
};
