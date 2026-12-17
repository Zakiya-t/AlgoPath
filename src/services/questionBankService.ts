// =========================================================================
// AlgoPath Production Question Bank, Submissions & Server Evaluation Client
// Reads public problems/hints/samples from Supabase (`coding_problems`,
// `problem_hints`, public `problem_test_cases`), records every submission in
// `coding_submissions` + `student_problem_progress`, and calls Edge Functions
// (`judge-submission`, `grade-evaluation`) when deployed.
// =========================================================================

import { supabase, isSupabaseConfigured } from './supabase';
import {
  PLACEMENT_QUESTION_BANK,
  PlacementProblem,
  DifficultyLevel,
  ProblemTopic,
  LearningTag,
  TestCase
} from '../data/placementQuestionBank';
import { FOUNDATIONS_EVAL_TASKS, TOPIC_TO_DSA_CODING_IDS } from '../data/foundationsEvalTasks';
import { analyzeCppComplexity } from '../utils/cppComplexityAnalyzer';
import { getNoteById, LEARNING_NOTES } from '../data/learningNotes';
import {
  LEVEL_RELATIONSHIPS,
  NODE_TITLES,
  NodeProgressSnapshot,
  PREREQ_RULES
} from '../data/conceptMapGraph';
import { MistakeVaultItem, OnboardingProfile, PracticeQuestion, StudentDashboardData } from '../types';
import { PracticeAiEvaluation, PracticeVerdict } from './userStorage';
import { registerQuestionFingerprint, expireAssessmentFingerprints } from './semanticFingerprint';

export interface CodingSubmissionRow {
  id: string;
  problemId: string;
  language: string;
  status: 'accepted' | 'wrong_answer' | 'time_limit_exceeded' | 'compilation_error' | 'runtime_error';
  testsPassed: number;
  testsTotal: number;
  executionTimeMs: number;
  timeComplexity?: string | null;
  spaceComplexity?: string | null;
  isOptimal: boolean;
  submittedCode: string;
  createdAt: string;
}

export interface ProblemProgressEntry {
  problemId: string;
  status: 'unattempted' | 'attempted' | 'solved';
  attemptsCount: number;
  bestTimeComplexity?: string | null;
  bestSpaceComplexity?: string | null;
  solvedAt?: string | null;
  lastAttemptedAt?: string | null;
}

export interface EvaluationServerGradeResult {
  gradedBy: 'edge_function' | 'local_fallback';
  scorePercentage: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  misconceptions: {
    questionId: string;
    topicId: string;
    misconception: string;
    question: string;
    userPick: string;
    correctPick: string;
    explanation: string;
    noteId: string;
    section: string;
  }[];
}

export interface AgentTraceStepItem {
  step: number;
  tool: string;
  phase: string;
  decision: string;
  signalsUsed: string[];
  timestamp: string;
}

export interface AssessmentTimingPolicy {
  tier: 'small' | 'standard' | 'capstone';
  label: string;
  codingMinutes: number;
  theoryMinutes: number;
  totalMinutes: number;
}

const SMALL_CONCEPT_NODES = new Set(['F01', 'F02', 'F03', 'LL01', 'ST01', 'Q01']);
const CAPSTONE_NODES = new Set(['A06', 'STR', 'LL05', 'ST06', 'Q06']);

export const getClientTimingPolicy = (
  topicId: string,
  difficultyMode: 'Medium' | 'Complex'
): AssessmentTimingPolicy => {
  const upper = (topicId || '').toUpperCase();
  if (CAPSTONE_NODES.has(upper) || difficultyMode === 'Complex') {
    return {
      tier: 'capstone',
      label: 'Large Capstone Evaluation',
      codingMinutes: 90,
      theoryMinutes: 30,
      totalMinutes: 120
    };
  }
  if (SMALL_CONCEPT_NODES.has(upper)) {
    return {
      tier: 'small',
      label: 'Small Concept Assessment',
      codingMinutes: 30,
      theoryMinutes: 15,
      totalMinutes: 45
    };
  }
  return {
    tier: 'standard',
    label: 'Standard Level Evaluation',
    codingMinutes: 75,
    theoryMinutes: 25,
    totalMinutes: 100
  };
};

export const estimateEvaluationTimingForNode = (params: {
  topicId: string;
  onboardingProfile?: OnboardingProfile | null;
  solvedProblemIds?: string[];
  priorEvalScore?: number | null;
}): {
  difficultyMode: 'Medium' | 'Complex';
  timingPolicy: AssessmentTimingPolicy;
} => {
  const topicUpper = (params.topicId || '').toUpperCase();
  const confidence = params.onboardingProfile?.confidenceByTopic?.[topicUpper] || '';
  const solvedSet = new Set(params.solvedProblemIds || []);
  const advancedIds = new Set(
    PLACEMENT_QUESTION_BANK.filter((p) => p.difficulty === 'Advanced').map((p) => p.id)
  );
  const solvedAdvancedCount = Array.from(solvedSet).filter((id) => advancedIds.has(id)).length;
  const topicBankIds = TOPIC_TO_DSA_CODING_IDS[topicUpper] || [];
  const solvedTopicCount = topicBankIds.filter((id) => solvedSet.has(id)).length;
  const priorBest = Number(params.priorEvalScore || 0);

  const isComplex =
    solvedAdvancedCount >= 1 ||
    (confidence === 'solve_complex' && solvedTopicCount >= 1) ||
    priorBest >= 90;

  const difficultyMode: 'Medium' | 'Complex' = isComplex ? 'Complex' : 'Medium';
  return {
    difficultyMode,
    timingPolicy: getClientTimingPolicy(topicUpper, difficultyMode)
  };
};

export interface EvalCodingProblemPayload {
  id: string;
  source: 'agent_dynamic' | 'coding_problems' | 'evaluation_coding_tasks';
  weightPoints: number;
  correctnessPoints: number;
  complexityPoints: number;
  title: string;
  pattern: string;
  conceptsCovered?: string[];
  difficulty: string;
  problemStatement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  starterCode: string;
  targetTimeComplexity: string;
  targetSpaceComplexity: string;
  hints: string[];
  publicTestCases: { input: string; expectedOutput: string }[];
}

export interface EvalMcqPayload {
  id: string;
  topicId: string;
  topicName: string;
  type: 'concept' | 'output' | 'error' | 'reasoning';
  difficultyTier?: string;
  question: string;
  codeSnippet?: string | null;
  options: string[];
  hint: string;
  recommendedNoteId: string;
  recommendedNoteSection: string;
}

export interface AgentEvaluationSession {
  sessionId: string;
  startedAt: string;
  source: 'edge_function' | 'local_agent';
  topicId: string;
  topicName: string;
  difficultyMode: 'Medium' | 'Complex';
  difficultyReason: string;
  timingPolicy: AssessmentTimingPolicy;
  generatorSource: string;
  attemptNumber: number;
  strategyLabel: string;
  adaptiveFocusNote: string;
  agentPlanTrace: AgentTraceStepItem[];
  groundedContextSummary: {
    questionBlueprint: string;
    conceptMapPrereqs: string[];
    conceptMapUnlocks: string[];
    noteSectionsUsed: string[];
    mappedBankProblemsCount: number;
    unresolvedMistakesCount: number;
    completedNotesCount: number;
    solvedProblemsCount: number;
  };
  codingProblems: EvalCodingProblemPayload[];
  codingProblem: EvalCodingProblemPayload;
  mcqs: EvalMcqPayload[];
  descriptivePrompt: {
    id: string;
    topicId: string;
    question: string;
    hint: string;
    recommendedNoteId: string;
  };
  _localKeys?: {
    codingProblemSecrets: Record<
      string,
      {
        referenceCode?: string;
        hiddenTestCases: { input: string; expectedOutput: string }[];
        targetTime: string;
        targetSpace: string;
        correctnessPoints: number;
        complexityPoints: number;
        conceptsCovered: string[];
      }
    >;
    mcqSecrets: Record<
      string,
      {
        correctAnswer: string;
        explanation: string;
        misconceptionTag: string;
        recommendedNoteId: string;
        recommendedNoteSection: string;
      }
    >;
    descriptiveKeywords: string[];
    descriptiveSampleKeyPoints: string;
    descriptiveMisconceptionTag: string;
  };
}

export interface EvalQuestionReviewItem {
  id: string;
  question: string;
  codeSnippet?: string | null;
  userPick: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
}

export interface CodingProblemGradeItem {
  problemId: string;
  problemIndex: number;
  title: string;
  pattern: string;
  conceptsCovered: string[];
  maxPoints: number;
  earnedPoints: number;
  correctnessScore: number;
  maxCorrectnessPoints: number;
  complexityScore: number;
  maxComplexityPoints: number;
  compileStatus: string;
  compilerErrorDetail?: string | null;
  testsPassed: number;
  testsTotal: number;
  testCaseResults: any[];
  analyzedTimeComplexity: string;
  analyzedSpaceComplexity: string;
  targetTimeComplexity: string;
  targetSpaceComplexity: string;
  isComplexityOptimal: boolean;
  submittedCode: string;
  reviewNotes: string[];
}

export interface AgentEvaluationGradeResult {
  attemptId?: string | null;
  sessionId: string;
  topicId: string;
  topicName: string;
  difficultyMode: 'Medium' | 'Complex';
  assessmentTier?: string;
  durationMinutes?: number;
  timeTakenSeconds?: number;
  gradedBy: 'edge_function' | 'local_fallback';
  scorePercentage: number;
  codingScore: number;
  quizScore: number;
  quizMcqScore: number;
  descriptiveScore: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  misconceptions: EvaluationServerGradeResult['misconceptions'];
  mcqResults: Record<string, { isCorrect: boolean; correctAnswer: string; explanation: string }>;
  questionReviews: EvalQuestionReviewItem[];
  codingProblemResults: CodingProblemGradeItem[];
  agentReview: {
    difficultyMode?: 'Medium' | 'Complex';
    assessmentTier?: string;
    durationMinutes?: number;
    timeTakenSeconds?: number;
    codingProblemTitle?: string;
    codingProblemResults?: CodingProblemGradeItem[];
    submittedCode?: string;
    codingScore: number;
    codingCorrectnessScore: number;
    codingComplexityScore: number;
    quizMcqScore: number;
    descriptiveScore: number;
    compileStatus: string;
    compilerErrorDetail?: string | null;
    testsPassed: number;
    testsTotal: number;
    testCaseResults: any[];
    analyzedTimeComplexity: string;
    analyzedSpaceComplexity: string;
    targetTimeComplexity: string;
    targetSpaceComplexity: string;
    isComplexityOptimal: boolean;
    codingReviewNotes: string[];
    questionReviews?: EvalQuestionReviewItem[];
    descriptiveQuestion?: string;
    descriptiveAnswer?: string;
    descriptiveFeedback: string;
    matchedConcepts: string[];
    missingConcepts: string[];
    reviewSource: string;
  };
  agentTrace: AgentTraceStepItem[];
}

export interface EvaluationHistoryEntry {
  id: string;
  topicId: string;
  topicName: string;
  difficultyMode: string;
  scorePercentage: number;
  codingScore: number | null;
  quizScore: number | null;
  descriptiveScore: number | null;
  codingProblemId: string | null;
  codingTestsPassed: number;
  codingTestsTotal: number;
  codingTimeComplexity: string | null;
  passed: boolean;
  submittedCode: string;
  submittedAnswers: Record<string, any>;
  agentReview: Record<string, any>;
  agentTrace: AgentTraceStepItem[];
  createdAt: string;
}

export interface PracticeAttemptAnswerItem {
  questionId: string;
  questionNumber: number;
  questionType: string;
  questionPrompt: string;
  userAnswer: string;
  verdict: PracticeVerdict;
  scorePct?: number;
  feedback?: string;
  whatWasRight?: string;
  whatWasMissing?: string;
  referenceAnswer?: string;
  evaluatedBy?: string;
  compilerStatus?: string | null;
}

export interface PracticeHistoryEntry {
  id: string;
  topicId: string;
  topicName: string;
  attemptNumber: number;
  attemptedCount: number;
  notAttemptedCount: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  totalQuestions: number;
  scorePercentage: number;
  attemptedItems: PracticeAttemptAnswerItem[];
  finishedAt: string;
  createdAt: string;
}

let cachedCatalog: { problems: PlacementProblem[]; source: 'supabase' | 'local' } | null = null;

const VALID_LEARNING_TAGS = new Set<LearningTag>([
  'CONCEPT',
  'IMPLEMENTATION',
  'PATTERN',
  'DEBUGGING',
  'OPTIMIZATION',
  'PLACEMENT'
]);

const mapDbDifficulty = (raw?: string): DifficultyLevel => {
  const v = (raw || '').toLowerCase();
  if (v === 'intermediate') return 'Intermediate';
  if (v === 'advanced' || v === 'expert') return 'Advanced';
  return 'Beginner';
};

const mapDbTopic = (raw?: string): ProblemTopic => {
  if (
    raw === 'Arrays' ||
    raw === 'Strings' ||
    raw === 'Linked Lists' ||
    raw === 'Stacks' ||
    raw === 'Queues & Deques'
  ) {
    return raw;
  }
  return 'Arrays';
};

const parseScenarioAndStatement = (combined: string, fallbackScenario: string): { scenario: string; problemStatement: string } => {
  const scenHeader = '### Real-World Placement Scenario';
  const probHeader = '### Problem Statement';
  if (combined.includes(scenHeader) && combined.includes(probHeader)) {
    const afterScen = combined.split(scenHeader)[1] || '';
    const [scenPart, stmtPart] = afterScen.split(probHeader);
    return {
      scenario: (scenPart || '').trim() || fallbackScenario,
      problemStatement: (stmtPart || '').trim() || combined
    };
  }
  return {
    scenario: fallbackScenario || 'Placement Engineering Scenario',
    problemStatement: combined
  };
};

// Public fallback strip (keeps public catalog UI metadata only; never exposes hidden tests in DB mode)
const toPublicCatalogMeta = (p: PlacementProblem): PlacementProblem => ({
  ...p,
  referenceSolution: '',
  testCases: p.testCases.filter((tc) => tc.isPublic)
});

export const clearQuestionBankCache = (): void => {
  cachedCatalog = null;
};

/**
 * Fetches published coding problems, hints, and ONLY public test cases from Supabase.
 * Hidden test cases and reference solutions remain protected by RLS in Postgres.
 */
export const fetchPublishedProblems = async (
  forceRefresh = false
): Promise<{ problems: PlacementProblem[]; source: 'supabase' | 'local' }> => {
  if (cachedCatalog && !forceRefresh) {
    return cachedCatalog;
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const [{ data: rows, error: probErr }, { data: hintRows }, { data: tcRows }] = await Promise.all([
        supabase
          .from('coding_problems')
          .select(
            'id, slug, title, topic, subtopic, difficulty_level, pattern_tags, learning_objective, problem_statement, input_format, output_format, constraints, starter_code, visualization_profile, source_audit'
          )
          .eq('published', true)
          .order('id', { ascending: true }),
        supabase
          .from('problem_hints')
          .select('problem_id, hint_order, content')
          .order('hint_order', { ascending: true }),
        supabase
          .from('problem_test_cases')
          .select('problem_id, input_text, expected_output, visibility, test_order')
          .eq('visibility', 'public')
          .order('test_order', { ascending: true })
      ]);

      if (!probErr && Array.isArray(rows) && rows.length > 0) {
        const localById = new Map(PLACEMENT_QUESTION_BANK.map((p) => [p.id, p]));
        const hintsMap = new Map<string, string[]>();
        (hintRows || []).forEach((h: any) => {
          const list = hintsMap.get(h.problem_id) || [];
          if (h.content) list.push(String(h.content));
          hintsMap.set(h.problem_id, list);
        });

        const publicTcMap = new Map<string, TestCase[]>();
        (tcRows || []).forEach((tc: any) => {
          const list = publicTcMap.get(tc.problem_id) || [];
          list.push({
            input: String(tc.input_text || ''),
            expectedOutput: String(tc.expected_output || ''),
            isPublic: true
          });
          publicTcMap.set(tc.problem_id, list);
        });

        const dbProblems: PlacementProblem[] = rows.map((r: any) => {
          const fallbackMeta = localById.get(r.id);
          const patternTags: string[] = Array.isArray(r.pattern_tags) ? r.pattern_tags : [];
          const pattern = patternTags[0] || fallbackMeta?.pattern || r.subtopic || 'Core Pattern';
          const tags = patternTags
            .slice(1)
            .filter((t): t is LearningTag => VALID_LEARNING_TAGS.has(t as LearningTag));
          const parsedText = parseScenarioAndStatement(
            String(r.problem_statement || ''),
            fallbackMeta?.scenario || String(r.learning_objective || '')
          );
          const publicTests = publicTcMap.get(r.id) || fallbackMeta?.testCases.filter((t) => t.isPublic) || [];

          return {
            id: r.id,
            slug: r.slug,
            title: r.title,
            topic: mapDbTopic(r.topic),
            subtopic: r.subtopic || fallbackMeta?.subtopic || r.topic,
            pattern,
            difficulty: mapDbDifficulty(r.difficulty_level),
            companies: Array.isArray(r.source_audit?.companies)
              ? r.source_audit.companies
              : fallbackMeta?.companies || [],
            tags: tags.length > 0 ? tags : fallbackMeta?.tags || ['CONCEPT', 'PLACEMENT'],
            scenario: parsedText.scenario,
            problemStatement: parsedText.problemStatement,
            inputFormat: String(r.input_format || ''),
            outputFormat: String(r.output_format || ''),
            constraints: Array.isArray(r.constraints) ? r.constraints.map(String) : [],
            starterCode: String(r.starter_code || ''),
            // Never expose referenceSolution from unauthenticated catalog fetch
            referenceSolution: '',
            timeComplexity: fallbackMeta?.timeComplexity || 'Optimal',
            spaceComplexity: fallbackMeta?.spaceComplexity || 'O(1) / O(N)',
            hints: hintsMap.get(r.id) || fallbackMeta?.hints || [],
            commonMisconceptions: fallbackMeta?.commonMisconceptions || [],
            testCases: publicTests,
            visualizationProfile: String(
              r.visualization_profile?.profile || fallbackMeta?.visualizationProfile || 'array'
            ),
            conceptMapNodeId: String(
              r.visualization_profile?.conceptMapNode || fallbackMeta?.conceptMapNodeId || 'A01'
            ),
            recommendedNextId: String(
              r.source_audit?.recommendedNextId || fallbackMeta?.recommendedNextId || ''
            )
          };
        });

        // Sort cleanly using bank order when IDs match
        const orderIndex = new Map(PLACEMENT_QUESTION_BANK.map((p, i) => [p.id, i]));
        dbProblems.sort(
          (a, b) => (orderIndex.get(a.id) ?? 999) - (orderIndex.get(b.id) ?? 999)
        );

        cachedCatalog = { problems: dbProblems, source: 'supabase' };
        return cachedCatalog;
      }
    } catch (err) {
      console.warn('Supabase coding_problems fetch fell back to public catalog metadata:', err);
    }
  }

  cachedCatalog = {
    problems: PLACEMENT_QUESTION_BANK.map(toPublicCatalogMeta),
    source: 'local'
  };
  return cachedCatalog;
};

/**
 * Fetches editorial/reference solution from Supabase (RLS permits ONLY after user has solved the problem).
 */
export const fetchSolvedProblemSolution = async (
  problemId: string
): Promise<{ referenceCode: string; timeComplexity: string; spaceComplexity: string } | null> => {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('problem_solutions')
      .select('reference_code, time_complexity, space_complexity')
      .eq('problem_id', problemId)
      .maybeSingle();

    if (error || !data) return null;
    return {
      referenceCode: data.reference_code,
      timeComplexity: data.time_complexity,
      spaceComplexity: data.space_complexity
    };
  } catch {
    return null;
  }
};

/**
 * Fetches the signed-in student's per-problem progress (`unattempted` / `attempted` / `solved`) from Supabase.
 */
export const fetchStudentProblemProgress = async (): Promise<Record<string, ProblemProgressEntry>> => {
  if (!isSupabaseConfigured || !supabase) return {};
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return {};

    const { data, error } = await supabase
      .from('student_problem_progress')
      .select('problem_id, status, attempts_count, best_time_complexity, best_space_complexity, solved_at, last_attempted_at')
      .eq('student_id', user.id);

    if (error || !Array.isArray(data)) return {};
    const out: Record<string, ProblemProgressEntry> = {};
    data.forEach((row: any) => {
      out[row.problem_id] = {
        problemId: row.problem_id,
        status: row.status,
        attemptsCount: row.attempts_count || 0,
        bestTimeComplexity: row.best_time_complexity,
        bestSpaceComplexity: row.best_space_complexity,
        solvedAt: row.solved_at,
        lastAttemptedAt: row.last_attempted_at
      };
    });
    return out;
  } catch {
    return {};
  }
};

/**
 * Fetches submission history for a specific problem from `coding_submissions`.
 */
export const fetchProblemSubmissions = async (problemId: string): Promise<CodingSubmissionRow[]> => {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    let { data, error } = await supabase
      .from('coding_submissions')
      .select('id, problem_id, language, status, tests_passed, tests_total, execution_time_ms, time_complexity, space_complexity, is_optimal, submitted_code, created_at')
      .eq('student_id', user.id)
      .eq('problem_id', problemId)
      .order('created_at', { ascending: false })
      .limit(20);

    // Fallback if optional complexity columns from Step 3 migration are not yet applied
    if (error) {
      const legacyRes = await supabase
        .from('coding_submissions')
        .select('id, problem_id, language, status, tests_passed, tests_total, execution_time_ms, is_optimal, submitted_code, created_at')
        .eq('student_id', user.id)
        .eq('problem_id', problemId)
        .order('created_at', { ascending: false })
        .limit(20);
      data = legacyRes.data as any;
      error = legacyRes.error;
    }

    if (error || !Array.isArray(data)) return [];
    return data.map((r: any) => ({
      id: r.id,
      problemId: r.problem_id,
      language: r.language || 'cpp17',
      status: r.status,
      testsPassed: r.tests_passed ?? 0,
      testsTotal: r.tests_total ?? 0,
      executionTimeMs: r.execution_time_ms ?? 0,
      timeComplexity: r.time_complexity || null,
      spaceComplexity: r.space_complexity || null,
      isOptimal: Boolean(r.is_optimal),
      submittedCode: r.submitted_code || '',
      createdAt: r.created_at
    }));
  } catch {
    return [];
  }
};

/**
 * Fetches all coding submissions for the signed-in student (across all problems)
 * so the Dashboard computes real Acceptance, Compilation, Optimal Big-O & Skill Map metrics.
 */
export const fetchAllStudentSubmissions = async (): Promise<CodingSubmissionRow[]> => {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    let { data, error } = await supabase
      .from('coding_submissions')
      .select('id, problem_id, language, status, tests_passed, tests_total, execution_time_ms, time_complexity, space_complexity, is_optimal, submitted_code, created_at')
      .eq('student_id', user.id)
      .order('created_at', { ascending: false })
      .limit(250);

    if (error) {
      const legacyRes = await supabase
        .from('coding_submissions')
        .select('id, problem_id, language, status, tests_passed, tests_total, execution_time_ms, is_optimal, submitted_code, created_at')
        .eq('student_id', user.id)
        .order('created_at', { ascending: false })
        .limit(250);
      data = legacyRes.data as any;
      error = legacyRes.error;
    }

    if (error || !Array.isArray(data)) return [];
    return data.map((r: any) => ({
      id: r.id,
      problemId: r.problem_id,
      language: r.language || 'cpp17',
      status: r.status,
      testsPassed: r.tests_passed ?? 0,
      testsTotal: r.tests_total ?? 0,
      executionTimeMs: r.execution_time_ms ?? 0,
      timeComplexity: r.time_complexity || null,
      spaceComplexity: r.space_complexity || null,
      isOptimal: Boolean(r.is_optimal),
      submittedCode: r.submitted_code || '',
      createdAt: r.created_at
    }));
  } catch {
    return [];
  }
};

/**
 * Records a C++ submission verdict into `coding_submissions` and updates `student_problem_progress`
 * via atomic `record_coding_verdict` RPC (or direct insert/upsert fallback).
 */
export const recordCodingSubmissionInDB = async (params: {
  problemId: string;
  submittedCode: string;
  status: 'accepted' | 'wrong_answer' | 'time_limit_exceeded' | 'compilation_error' | 'runtime_error';
  testsPassed: number;
  testsTotal: number;
  executionTimeMs: number;
  timeComplexity?: string;
  spaceComplexity?: string;
  isOptimal?: boolean;
}): Promise<void> => {
  if (!isSupabaseConfigured || !supabase) return;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error: rpcError } = await supabase.rpc('record_coding_verdict', {
      p_problem_id: params.problemId,
      p_language: 'cpp17',
      p_submitted_code: params.submittedCode,
      p_status: params.status,
      p_tests_passed: params.testsPassed,
      p_tests_total: params.testsTotal,
      p_execution_time_ms: Math.round(params.executionTimeMs),
      p_best_time_complexity: params.timeComplexity || null,
      p_best_space_complexity: params.spaceComplexity || null,
      p_is_optimal: Boolean(params.isOptimal)
    });

    if (!rpcError) return;

    // Direct insert + upsert fallback if RPC isn't present or signature changed
    const { error: insertWithCompErr } = await supabase.from('coding_submissions').insert({
      student_id: user.id,
      problem_id: params.problemId,
      language: 'cpp17',
      submitted_code: params.submittedCode,
      status: params.status,
      tests_passed: params.testsPassed,
      tests_total: params.testsTotal,
      execution_time_ms: Math.round(params.executionTimeMs),
      time_complexity: params.timeComplexity || null,
      space_complexity: params.spaceComplexity || null,
      code_quality_score: params.status === 'accepted' ? (params.isOptimal ? 100 : 85) : 0,
      is_optimal: Boolean(params.isOptimal)
    });

    if (insertWithCompErr) {
      await supabase.from('coding_submissions').insert({
        student_id: user.id,
        problem_id: params.problemId,
        language: 'cpp17',
        submitted_code: params.submittedCode,
        status: params.status,
        tests_passed: params.testsPassed,
        tests_total: params.testsTotal,
        execution_time_ms: Math.round(params.executionTimeMs),
        code_quality_score: params.status === 'accepted' ? (params.isOptimal ? 100 : 85) : 0,
        is_optimal: Boolean(params.isOptimal)
      });
    }

    const { data: existing } = await supabase
      .from('student_problem_progress')
      .select('status, attempts_count, solved_at')
      .eq('student_id', user.id)
      .eq('problem_id', params.problemId)
      .maybeSingle();

    const nextStatus =
      existing?.status === 'solved' || params.status === 'accepted' ? 'solved' : 'attempted';

    await supabase.from('student_problem_progress').upsert(
      {
        student_id: user.id,
        problem_id: params.problemId,
        status: nextStatus,
        attempts_count: (existing?.attempts_count || 0) + 1,
        best_time_complexity: params.timeComplexity || null,
        best_space_complexity: params.spaceComplexity || null,
        solved_at:
          existing?.solved_at || (params.status === 'accepted' ? new Date().toISOString() : null),
        last_attempted_at: new Date().toISOString()
      },
      { onConflict: 'student_id,problem_id' }
    );
  } catch (err) {
    console.warn('Could not persist coding submission to Supabase:', err);
  }
};

/**
 * Attempts server-side Run Code evaluation via `judge-submission` Edge Function (`mode: 'run'`),
 * allowing custom test cases to compute Expected Output against `problem_solutions.reference_code`
 * on the server without leaking reference solutions to the browser.
 */
export const invokeServerJudgeRun = async (
  problemId: string,
  code: string,
  testCases: { input: string; expectedOutput?: string; isCustom?: boolean }[]
): Promise<any | null> => {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return null;

    const { data, error } = await supabase.functions.invoke('judge-submission', {
      body: { problemId, code, language: 'cpp17', mode: 'run', testCases }
    });
    if (error || !data || data.error) return null;
    return data;
  } catch {
    return null;
  }
};

/**
 * Attempts server-side submission judging via `judge-submission` Edge Function when deployed.
 * Returns null when not deployed so local dev compiler fallback can run cleanly.
 */
export const invokeServerJudgeSubmission = async (
  problemId: string,
  code: string
): Promise<any | null> => {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return null;

    const { data, error } = await supabase.functions.invoke('judge-submission', {
      body: { problemId, code, language: 'cpp17', mode: 'submit' }
    });
    if (error || !data || data.error) return null;
    return data;
  } catch {
    return null;
  }
};

/**
 * Grades a Graded Evaluation via `grade-evaluation` Edge Function when deployed,
 * otherwise logs to `evaluation_attempts` and returns deterministic grading result.
 */
export const submitEvaluationAttempt = async (params: {
  topicId: string;
  topicName: string;
  mode: string;
  answers: Record<string, string>;
  questions: {
    id: string;
    topicId: string;
    question: string;
    correctAnswer: string;
    misconceptionTag: string;
    explanation: string;
    recommendedNoteId: string;
    recommendedNoteSection: string;
  }[];
}): Promise<EvaluationServerGradeResult> => {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data, error } = await supabase.functions.invoke('grade-evaluation', {
          body: {
            topicId: params.topicId,
            topicName: params.topicName,
            mode: params.mode,
            answers: params.answers
          }
        });
        if (!error && data && typeof data.scorePercentage === 'number') {
          return {
            gradedBy: 'edge_function',
            scorePercentage: data.scorePercentage,
            correctCount: data.correctCount,
            totalQuestions: data.totalQuestions,
            passed: Boolean(data.passed),
            misconceptions: Array.isArray(data.misconceptions) ? data.misconceptions : []
          };
        }
      }
    } catch {
      // Edge function not yet deployed; record verified attempt row below if table exists
    }
  }

  let correctCount = 0;
  const misconceptions: EvaluationServerGradeResult['misconceptions'] = [];
  params.questions.forEach((q) => {
    if (params.answers[q.id] === q.correctAnswer) {
      correctCount += 1;
    } else {
      misconceptions.push({
        questionId: q.id,
        topicId: q.topicId,
        misconception: q.misconceptionTag,
        question: q.question,
        userPick: params.answers[q.id] || 'Not answered',
        correctPick: q.correctAnswer,
        explanation: q.explanation,
        noteId: q.recommendedNoteId,
        section: q.recommendedNoteSection
      });
    }
  });

  const scorePercentage =
    params.questions.length > 0 ? Math.round((correctCount / params.questions.length) * 100) : 0;
  const passed = scorePercentage >= 80;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('evaluation_attempts').insert({
          user_id: user.id,
          topic_id: params.topicId,
          topic_name: params.topicName,
          mode: params.mode,
          score_percentage: scorePercentage,
          correct_count: correctCount,
          total_questions: params.questions.length,
          passed,
          misconceptions_detected: misconceptions.map((m) => m.misconception),
          submitted_answers: params.answers,
          graded_by: 'client_fallback'
        });
      }
    } catch {
      // ignore if `evaluation_attempts` table hasn't been created yet
    }
  }

  return {
    gradedBy: 'local_fallback',
    scorePercentage,
    correctCount,
    totalQuestions: params.questions.length,
    passed,
    misconceptions
  };
};

// =========================================================================
// DoubtTrace Hybrid 75/25 Evaluation Agent Client SDK
// =========================================================================

const scoreDescriptiveLocal = (
  answerText: string,
  keywords: string[],
  samplePoints: string
) => {
  const cleaned = (answerText || '').trim().toLowerCase();
  if (cleaned.length < 12) {
    return {
      scoreOutOf10: 0,
      matchedConcepts: [],
      missingConcepts: keywords.slice(0, 4),
      feedback: `Response too brief (${cleaned.length} chars). Aim for 2-4 sentences covering: ${samplePoints || 'Big-O complexity & edge cases.'}`
    };
  }
  const kw = keywords.length > 0 ? keywords : ['time', 'space', 'complexity', 'edge', 'loop'];
  const matched = kw.filter((k) => cleaned.includes(k.toLowerCase()));
  const missing = kw.filter((k) => !cleaned.includes(k.toLowerCase())).slice(0, 3);
  const ratio = matched.length / Math.max(1, Math.min(kw.length, 4));
  const hasBigO = /o\([^)]+\)/i.test(answerText) || /\b(constant|linear|logarithmic|quadratic)\b/i.test(answerText);
  const words = cleaned.split(/\s+/).filter(Boolean).length;
  let pts = Math.round(ratio * 6);
  if (hasBigO) pts += 2;
  if (words >= 14) pts += 2;
  else if (words >= 8) pts += 1;
  const scoreOutOf10 = Math.max(2, Math.min(10, pts));
  return {
    scoreOutOf10,
    matchedConcepts: matched.slice(0, 5),
    missingConcepts: missing,
    feedback:
      scoreOutOf10 >= 8
        ? `Clear explanation covering core concepts (${matched.slice(0, 4).join(', ')}).`
        : `Covered ${matched.length} concept point(s). Strengthen by addressing: ${missing.join(', ') || 'Big-O bounds & boundary inputs'}. Expected: ${samplePoints}`
  };
};

export const buildAgentCurriculumPack = (params: {
  topicId: string;
  dashboardData?: StudentDashboardData | null;
  nodeProgress?: Record<string, NodeProgressSnapshot>;
  onboardingProfile?: OnboardingProfile | null;
  solvedProblemIds?: string[];
  completedNoteIds?: string[];
  mistakeVault?: MistakeVaultItem[];
}) => {
  const topicUpper = params.topicId.toUpperCase();
  const noteObj =
    topicUpper === 'STR'
      ? getNoteById('A05') || LEARNING_NOTES[0]
      : getNoteById(topicUpper) || LEARNING_NOTES[0];

  const prereqGroups = PREREQ_RULES[topicUpper] || [];
  const prereqIds = Array.from(new Set(prereqGroups.flat()));
  const outgoingEdges = LEVEL_RELATIONSHIPS.filter((r) => r.from === topicUpper);
  const incomingEdges = LEVEL_RELATIONSHIPS.filter((r) => r.to === topicUpper);

  const npEntries = Object.values(params.nodeProgress || {});
  const masteredNodes = npEntries.filter((n) => n.masteryState === 'mastered').map((n) => n.nodeId);
  const revisionNodes = npEntries.filter((n) => n.masteryState === 'needs_revision').map((n) => n.nodeId);

  const solvedSet = new Set(params.solvedProblemIds || []);
  const mappedBankIds = TOPIC_TO_DSA_CODING_IDS[topicUpper] || [];
  const mappedBankProblems = PLACEMENT_QUESTION_BANK.filter((p) => mappedBankIds.includes(p.id)).map((p) => ({
    id: p.id,
    title: p.title,
    pattern: p.pattern,
    difficulty: p.difficulty,
    targetTime: p.timeComplexity,
    targetSpace: p.spaceComplexity,
    userStatus: solvedSet.has(p.id) ? 'solved' : 'unsolved'
  }));
  const foundationsMapped = FOUNDATIONS_EVAL_TASKS.filter((t) => t.topicId === topicUpper).map((t) => ({
    id: t.id,
    title: t.title,
    pattern: t.pattern,
    difficulty: t.difficulty,
    targetTime: t.targetTimeComplexity
  }));

  const conceptMapContext = {
    nodeId: topicUpper,
    nodeTitle: NODE_TITLES[topicUpper] || noteObj.title,
    prerequisites: prereqIds.map((pid) => ({
      id: pid,
      title: NODE_TITLES[pid] || pid,
      mastered: masteredNodes.includes(pid)
    })),
    incomingRelationships: incomingEdges.map((e) => `${e.from} (${e.type}): ${e.reason}`),
    downstreamUnlocksAndApps: outgoingEdges.map((e) => `${e.to} (${e.type}${e.unlockRequired ? ', unlock-gated' : ''}): ${e.reason}`),
    currentNodeProgress: params.nodeProgress?.[topicUpper] || null,
    masteredNodes,
    needsRevisionNodes: revisionNodes
  };

  const learningNotesContext = {
    noteId: noteObj.id,
    title: noteObj.title,
    purpose: noteObj.purpose,
    keyMotto: noteObj.keyMotto,
    conceptTags: noteObj.conceptTags,
    sectionTitles: noteObj.sections.map((s) => s.title),
    quickRevisionRules: noteObj.quickRevision?.rules || [],
    commonMistakes: (noteObj.commonMistakes || []).map((m) => ({
      mistake: m.mistake,
      fix: m.correction
    })),
    dsaConnection: noteObj.dsaConnection?.explanation || '',
    sampleNotePracticeQuestions: (noteObj.practiceQuestions || []).slice(0, 3).map((pq) => ({
      type: pq.type,
      question: pq.question
    }))
  };

  const questionBankContext = {
    mappedDsaProblems: mappedBankProblems,
    mappedFoundationsProblems: foundationsMapped
  };

  const allUnresolved = (params.mistakeVault || []).filter((m) => !m.resolved);
  const fullUserProgress = {
    level: params.onboardingProfile?.level || 'fresher',
    topicConfidence: params.onboardingProfile?.confidenceByTopic?.[topicUpper] || 'unselected',
    streakDays: params.dashboardData?.streakDays ?? 0,
    xp: params.dashboardData?.xp ?? 0,
    coins: params.dashboardData?.coins ?? 0,
    overallMastery: params.dashboardData?.overallMasteryScore ?? 0,
    topicPracticeSummary: params.dashboardData?.topicPracticeProgress?.[topicUpper] || null,
    completedNoteIds: params.completedNoteIds || [],
    solvedProblemIds: params.solvedProblemIds || [],
    personalNotesCount: params.dashboardData?.personalNotes?.length ?? 0,
    savedQuestionsCount: params.dashboardData?.savedQuestions?.length ?? 0,
    unresolvedMistakesOnTopic: allUnresolved
      .filter((m) => m.topicId?.toUpperCase() === topicUpper)
      .map((m) => m.misconceptionTag),
    unresolvedMistakesAcrossOtherTopics: allUnresolved
      .filter((m) => m.topicId?.toUpperCase() !== topicUpper)
      .slice(0, 6)
      .map((m) => `${m.topicId}: ${m.misconceptionTag}`)
  };

  const summary = {
    questionBlueprint: '6 Tasks Total: 2 C++17 Coding Problems (75%) + 3 Adaptive MCQs (15%) + 1 Descriptive Prompt (10%)',
    conceptMapPrereqs: prereqIds,
    conceptMapUnlocks: outgoingEdges.map((e) => e.to),
    noteSectionsUsed: noteObj.sections.map((s) => s.title).slice(0, 6),
    mappedBankProblemsCount: mappedBankProblems.length + foundationsMapped.length,
    unresolvedMistakesCount: allUnresolved.length,
    completedNotesCount: (params.completedNoteIds || []).length,
    solvedProblemsCount: (params.solvedProblemIds || []).length
  };

  return {
    curriculumContext: {
      conceptMapContext,
      learningNotesContext,
      questionBankContext
    },
    fullUserProgress,
    summary
  };
};

const sessionAskedTitlesByTopic: Record<string, string[]> = {};

const recordSessionAskedTitles = (topicUpper: string, titles: string[]) => {
  const prev = sessionAskedTitlesByTopic[topicUpper] || [];
  const merged = Array.from(new Set([...titles.filter(Boolean), ...prev])).slice(0, 14);
  sessionAskedTitlesByTopic[topicUpper] = merged;
};

export const startAgentEvaluationSession = async (params: {
  topicId: string;
  topicName?: string;
  mode?: string;
  dashboardData?: StudentDashboardData | null;
  nodeProgress?: Record<string, NodeProgressSnapshot>;
  onboardingProfile?: OnboardingProfile | null;
  solvedProblemIds?: string[];
  completedNoteIds?: string[];
  mistakeVault?: MistakeVaultItem[];
  fallbackQuestions: {
    id: string;
    topicId: string;
    topicName: string;
    type: 'concept' | 'output' | 'error' | 'reasoning';
    question: string;
    codeSnippet?: string;
    options: string[];
    correctAnswer: string;
    hint: string;
    misconceptionTag: string;
    explanation: string;
    recommendedNoteId: string;
    recommendedNoteSection: string;
  }[];
}): Promise<AgentEvaluationSession> => {
  const topicUpper = params.topicId.toUpperCase();
  const noteObj = getNoteById(topicUpper) || LEARNING_NOTES[0];
  const syllabusTitle = params.topicName || (topicUpper === 'STR' ? 'STR: Strings Coding Practice' : noteObj.title);
  const syllabusFocus =
    topicUpper === 'STR'
      ? 'in-place two-pointer string manipulation, ASCII frequency counting, sliding window substrings'
      : (noteObj.conceptTags || []).join(', ') || noteObj.purpose;

  const pack = buildAgentCurriculumPack({
    topicId: topicUpper,
    dashboardData: params.dashboardData,
    nodeProgress: params.nodeProgress,
    onboardingProfile: params.onboardingProfile,
    solvedProblemIds: params.solvedProblemIds,
    completedNoteIds: params.completedNoteIds,
    mistakeVault: params.mistakeVault
  });

  let edgeFailureReason = '';

  // 1. Prefer authoritative Supabase Edge Function `start-evaluation` in production
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data, error } = await supabase.functions.invoke('start-evaluation', {
          body: {
            topicId: topicUpper,
            topicName: syllabusTitle,
            mode: params.mode || 'test',
            curriculumContext: pack.curriculumContext
          }
        });
        if (!error && data && data.sessionId && (Array.isArray(data.codingProblems) || data.codingProblem)) {
          const cList: EvalCodingProblemPayload[] = Array.isArray(data.codingProblems) && data.codingProblems.length > 0
            ? data.codingProblems
            : [data.codingProblem];
          recordSessionAskedTitles(
            topicUpper,
            cList.map((p) => p.title)
          );
          return {
            sessionId: data.sessionId,
            startedAt: data.startedAt || new Date().toISOString(),
            source: 'edge_function',
            topicId: data.topicId || topicUpper,
            topicName: data.topicName || syllabusTitle,
            difficultyMode: data.difficultyMode === 'Complex' ? 'Complex' : 'Medium',
            difficultyReason: data.difficultyReason || '',
            timingPolicy: data.timingPolicy || getClientTimingPolicy(topicUpper, data.difficultyMode === 'Complex' ? 'Complex' : 'Medium'),
            generatorSource: data.generatorSource || 'edge_function',
            attemptNumber: data.attemptNumber || 1,
            strategyLabel: data.strategyLabel || 'Dynamic 75/25 Hybrid Evaluation',
            adaptiveFocusNote: data.adaptiveFocusNote || '',
            agentPlanTrace: Array.isArray(data.agentPlanTrace) ? data.agentPlanTrace : [],
            groundedContextSummary: pack.summary,
            codingProblems: cList,
            codingProblem: cList[0],
            mcqs: Array.isArray(data.mcqs) ? data.mcqs : [],
            descriptivePrompt: data.descriptivePrompt
          };
        }
        if (error) {
          edgeFailureReason = error.message || 'Edge Function unreachable';
        } else if (data?.error) {
          edgeFailureReason = String(data.error);
        }
      }
    } catch (e: any) {
      edgeFailureReason = e?.message || 'Edge Function invocation error';
    }
  }

  // 2. Local / Pre-Deploy Mirror: read real prior attempt history from Supabase if signed in
  let attemptNumber = 1;
  let lastFailed = false;
  let bestPriorScore = 0;
  let priorTitles: string[] = [];
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: priorRows } = await supabase
          .from('evaluation_attempts')
          .select('passed, score_percentage, agent_review, topic_name')
          .eq('user_id', user.id)
          .eq('topic_id', topicUpper)
          .order('created_at', { ascending: false })
          .limit(10);
        if (Array.isArray(priorRows) && priorRows.length > 0) {
          attemptNumber = priorRows.length + 1;
          lastFailed = !priorRows[0].passed;
          bestPriorScore = priorRows.reduce((m: number, r: any) => Math.max(m, Number(r.score_percentage || 0)), 0);
          priorTitles = priorRows
            .map((r: any) => r.agent_review?.codingProblemTitle || '')
            .filter((s: string) => s.length > 0);
        }
      }
    } catch {
      // ignore if prior columns haven't been migrated yet
    }
  }

  const confidence = params.onboardingProfile?.confidenceByTopic?.[topicUpper] || '';
  const solvedSet = new Set(params.solvedProblemIds || []);
  const advancedBankIds = new Set(
    PLACEMENT_QUESTION_BANK.filter((p) => p.difficulty === 'Advanced').map((p) => p.id)
  );
  const solvedAdvancedCount = Array.from(solvedSet).filter((id) => advancedBankIds.has(id)).length;
  const topicBankIds = TOPIC_TO_DSA_CODING_IDS[topicUpper] || [];
  const solvedTopicCount = topicBankIds.filter((id) => solvedSet.has(id)).length;

  const unresolvedMistakes = (params.mistakeVault || []).filter(
    (m) => !m.resolved && m.topicId?.toUpperCase() === topicUpper
  );

  // Strict Difficulty Rule: Default Medium; Complex ONLY if proven ability to solve complex problems in user progress
  const hasSolvedComplexInProgress =
    solvedAdvancedCount >= 1 ||
    (confidence === 'solve_complex' && solvedTopicCount >= 1) ||
    bestPriorScore >= 90;

  const difficultyMode: 'Medium' | 'Complex' = hasSolvedComplexInProgress ? 'Complex' : 'Medium';
  const difficultyReason =
    difficultyMode === 'Complex'
      ? solvedAdvancedCount >= 1
        ? `Escalated to Complex (${solvedAdvancedCount} Advanced problem(s) solved in Coding Lab)`
        : bestPriorScore >= 90
          ? `Escalated to Complex (scored ${bestPriorScore}% on prior Medium evaluation)`
          : `Escalated to Complex (verified solve_complex progress on ${topicUpper})`
      : 'Calibrated to Medium (standard baseline until Complex problems are solved in user progress)';

  const timingPolicy = getClientTimingPolicy(topicUpper, difficultyMode);
  const strategyLabel = lastFailed
    ? `${difficultyMode} Remediation Retake (Attempt #${attemptNumber})`
    : difficultyMode === 'Complex'
      ? 'Complex Optimization & Invariant Challenge'
      : 'Medium Core Implementation & Reasoning';

  const signalsUsed: string[] = [
    `difficulty=${difficultyMode}`,
    `timer=${timingPolicy.totalMinutes}m`,
    `solved_advanced=${solvedAdvancedCount}`,
    `solved_total=${solvedSet.size}`
  ];
  if (confidence) signalsUsed.push(`confidence=${confidence}`);
  if (lastFailed) signalsUsed.push('prior_eval_fail');
  if (unresolvedMistakes.length > 0) signalsUsed.push(`mistake_vault=${unresolvedMistakes.length}`);
  if ((params.completedNoteIds || []).includes(topicUpper)) signalsUsed.push(`note_${topicUpper}_done`);

  const nowIso = new Date().toISOString();
  const nowId = `${topicUpper}_DYN_${Date.now().toString(36)}`;
  const generationSeed = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const sessionTitles = sessionAskedTitlesByTopic[topicUpper] || [];
  const combinedAvoidTitles = Array.from(new Set([...sessionTitles, ...priorTitles])).slice(0, 12);

  let localFailureReason = '';

  // 2A. Try Local Dev Dynamic AI Generator (/api/agent/generate using server-side GEMINI_API_KEY + local g++ verifier)
  try {
    const genResp = await fetch('/api/agent/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topicId: topicUpper,
        topicName: syllabusTitle,
        syllabusFocus,
        difficultyMode,
        timingPolicy,
        attemptNumber,
        generationSeed,
        unresolvedMistakes: unresolvedMistakes.map((m) => m.misconceptionTag),
        priorTitles: combinedAvoidTitles,
        fullUserProgress: pack.fullUserProgress,
        conceptMapContext: pack.curriculumContext.conceptMapContext,
        learningNotesContext: pack.curriculumContext.learningNotesContext,
        questionBankContext: pack.curriculumContext.questionBankContext
      })
    });
    if (genResp.ok) {
      const genData = await genResp.json();
      const rawCpList = Array.isArray(genData?.bundle?.codingProblems)
        ? genData.bundle.codingProblems
        : genData?.bundle?.codingProblem
          ? [genData.bundle.codingProblem]
          : [];
      if (genData?.available && rawCpList.length >= 1 && Array.isArray(genData?.bundle?.mcqs)) {
        const b = genData.bundle;
        const noteRef = topicUpper === 'STR' ? 'A05' : topicUpper;
        const codingProblemSecrets: NonNullable<AgentEvaluationSession['_localKeys']>['codingProblemSecrets'] = {};
        const codingProblems: EvalCodingProblemPayload[] = rawCpList.slice(0, 2).map((cp: any, idx: number) => {
          const pid = `${nowId}_Q${idx + 1}`;
          const correctnessPts = rawCpList.length >= 2 ? (idx === 0 ? 28 : 32) : 60;
          const complexityPts = rawCpList.length >= 2 ? (idx === 0 ? 7 : 8) : 15;
          codingProblemSecrets[pid] = {
            referenceCode: cp.referenceCode,
            hiddenTestCases: (cp.hiddenTestCases || []).map((tc: any) => ({
              input: String(tc.input || ''),
              expectedOutput: String(tc.expectedOutput || '')
            })),
            targetTime: cp.targetTimeComplexity || 'O(N)',
            targetSpace: cp.targetSpaceComplexity || 'O(1)',
            correctnessPoints: correctnessPts,
            complexityPoints: complexityPts,
            conceptsCovered: Array.isArray(cp.conceptsCovered) ? cp.conceptsCovered : [cp.pattern || syllabusTitle]
          };
          return {
            id: pid,
            source: 'agent_dynamic',
            weightPoints: correctnessPts + complexityPts,
            correctnessPoints: correctnessPts,
            complexityPoints: complexityPts,
            title: cp.title,
            pattern: cp.pattern || syllabusTitle,
            conceptsCovered: Array.isArray(cp.conceptsCovered) ? cp.conceptsCovered : [],
            difficulty: difficultyMode,
            problemStatement: cp.problemStatement,
            inputFormat: cp.inputFormat,
            outputFormat: cp.outputFormat,
            constraints: Array.isArray(cp.constraints) ? cp.constraints : [],
            starterCode: cp.starterCode,
            targetTimeComplexity: cp.targetTimeComplexity || 'O(N)',
            targetSpaceComplexity: cp.targetSpaceComplexity || 'O(1)',
            hints: Array.isArray(cp.hints) ? cp.hints : [],
            publicTestCases: (cp.publicTestCases || []).map((tc: any) => ({
              input: String(tc.input || ''),
              expectedOutput: String(tc.expectedOutput || '')
            }))
          };
        });

        const mcqs: EvalMcqPayload[] = b.mcqs.slice(0, 3).map((m: any, idx: number) => ({
          id: `${nowId}_mcq_${idx + 1}`,
          topicId: topicUpper,
          topicName: syllabusTitle,
          type: m.type || 'concept',
          difficultyTier: difficultyMode.toLowerCase(),
          question: m.question,
          codeSnippet: m.codeSnippet || null,
          options: Array.isArray(m.options) ? m.options : [],
          hint: m.hint || '',
          recommendedNoteId: noteRef,
          recommendedNoteSection: m.recommendedNoteSection || noteObj.moduleName
        }));
        const mcqSecrets: NonNullable<AgentEvaluationSession['_localKeys']>['mcqSecrets'] = {};
        b.mcqs.slice(0, 3).forEach((m: any, idx: number) => {
          mcqSecrets[`${nowId}_mcq_${idx + 1}`] = {
            correctAnswer: m.correctAnswer,
            explanation: m.explanation,
            misconceptionTag: m.misconceptionTag || topicUpper,
            recommendedNoteId: noteRef,
            recommendedNoteSection: m.recommendedNoteSection || noteObj.moduleName
          };
        });

        const generatorSource = `dynamic_${genData.modelUsed || 'gemini'}`;
        recordSessionAskedTitles(
          topicUpper,
          codingProblems.map((p) => p.title)
        );
        const localSessionId = `local_eval_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

        codingProblems.forEach((p) => {
          registerQuestionFingerprint({
            assessmentId: localSessionId,
            questionId: p.id,
            topic: topicUpper,
            concept: p.title,
            difficulty: p.difficulty || 'Intermediate',
            questionText: `${p.title}\n${p.prompt}\n${p.inputFormat || ''}\n${p.outputFormat || ''}`,
          });
        });

        mcqs.forEach((q) => {
          registerQuestionFingerprint({
            assessmentId: localSessionId,
            questionId: q.id,
            topic: topicUpper,
            concept: q.concept || topicUpper,
            difficulty: 'Intermediate',
            questionText: `${q.question}\n${q.codeSnippet || ''}\n${(q.options || []).join(' ')}`,
          });
        });

        return {
          sessionId: localSessionId,
          startedAt: nowIso,
          source: 'local_agent',
          topicId: topicUpper,
          topicName: syllabusTitle,
          difficultyMode,
          difficultyReason,
          timingPolicy,
          generatorSource,
          attemptNumber,
          strategyLabel,
          adaptiveFocusNote: b.adaptiveFocusNote || `Dynamically generated 2 C++17 challenges (${timingPolicy.totalMinutes}m ${difficultyMode}) covering all ${topicUpper} concepts.`,
          agentPlanTrace: [
            {
              step: 1,
              tool: 'get_learner_context + difficulty_gate + timing_policy',
              phase: 'Diagnose Progress & Set Timer',
              decision: `Attempt #${attemptNumber} on ${topicUpper} -> Difficulty=${difficultyMode}, Policy=${timingPolicy.label} (${timingPolicy.totalMinutes}m). ${difficultyReason}.`,
              signalsUsed,
              timestamp: nowIso
            },
            {
              step: 2,
              tool: 'generate_dynamic_2coding_set + verify_cpp17_reference',
              phase: 'Author & Verify 6-Task Set',
              decision: `Dynamically authored & C++17 verified ${codingProblems.length} coding problems ("${codingProblems.map((p) => p.title).join('" + "')}") + ${mcqs.length} MCQs + 1 descriptive rubric via ${generatorSource}.`,
              signalsUsed: [`source=${generatorSource}`, `difficulty=${difficultyMode}`, `timer=${timingPolicy.totalMinutes}m`],
              timestamp: nowIso
            }
          ],
          groundedContextSummary: pack.summary,
          codingProblems,
          codingProblem: codingProblems[0],
          mcqs,
          descriptivePrompt: {
            id: `${nowId}_desc_1`,
            topicId: topicUpper,
            question: b.descriptivePrompt?.question || `Explain Time/Space complexity & edge cases across both C++17 solutions.`,
            hint: b.descriptivePrompt?.hint || '',
            recommendedNoteId: noteRef
          },
          _localKeys: {
            codingProblemSecrets,
            mcqSecrets,
            descriptiveKeywords: Array.isArray(b.descriptivePrompt?.rubricKeywords) ? b.descriptivePrompt.rubricKeywords : ['time', 'space', 'edge'],
            descriptiveSampleKeyPoints: b.descriptivePrompt?.sampleKeyPoints || '',
            descriptiveMisconceptionTag: b.descriptivePrompt?.misconceptionTag || `${topicUpper} Reasoning Gap`
          }
        };
      } else if (genData?.reason) {
        localFailureReason = String(genData.reason);
      }
    } else {
      localFailureReason = `Local Agent endpoint HTTP ${genResp.status}`;
    }
  } catch (e: any) {
    localFailureReason = e?.message || 'Local Agent endpoint unreachable';
  }

  // Strictly Agent-Only Authoring: never serve static pre-written questions silently
  throw new Error(
    `DoubtTrace Evaluation Agent could not dynamically generate & verify questions for ${topicUpper}. ` +
      (localFailureReason
        ? `Reason: ${localFailureReason}. `
        : edgeFailureReason
          ? `Reason: ${edgeFailureReason}. `
          : '') +
      `Check GEMINI_API_KEY in .env (and Supabase Secrets in production) and ensure the C++17 compiler is running.`
  );
};

export const runEvaluationPublicTests = async (
  problemId: string,
  code: string,
  testCases: { input: string; expectedOutput?: string; isCustom?: boolean }[],
  session?: AgentEvaluationSession | null
): Promise<any | null> => {
  // 1. Try server Edge Function `judge-submission` (`mode: 'run'`)
  if (session?.source === 'edge_function' && isSupabaseConfigured && supabase) {
    try {
      const { data: { session: authSess } } = await supabase.auth.getSession();
      if (authSess) {
        const { data, error } = await supabase.functions.invoke('judge-submission', {
          body: { problemId, sessionId: session.sessionId, code, language: 'cpp17', mode: 'run', testCases }
        });
        if (!error && data && !data.error) return data;
      }
    } catch {
      // fall through cleanly
    }
  } else {
    const serverRes = await invokeServerJudgeRun(problemId, code, testCases);
    if (serverRes) return serverRes;
  }

  // 2. Fallback to Vite / local C++17 compiler proxy (`/api/compile`)
  try {
    const cleanId = problemId.replace(/_Q[12]$/, '');
    const foundTask = FOUNDATIONS_EVAL_TASKS.find((t) => t.id === problemId || t.id === cleanId);
    const bankProb = PLACEMENT_QUESTION_BANK.find((p) => p.id === problemId || p.id === cleanId);
    const refCode =
      session?._localKeys?.codingProblemSecrets?.[problemId]?.referenceCode ||
      foundTask?.referenceCode ||
      bankProb?.referenceSolution;
    const compilerEndpoint = (import.meta as any).env?.VITE_COMPILER_API_URL || '/api/compile';
    const resp = await fetch(compilerEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        ...(refCode ? { referenceCode: refCode } : {}),
        testCases: testCases.map((tc) => ({
          input: tc.input,
          expectedOutput: tc.expectedOutput || ''
        }))
      })
    });
    if (!resp.ok) return null;
    return await resp.json();
  } catch {
    return null;
  }
};

export const submitAgentEvaluationSession = async (params: {
  session: AgentEvaluationSession;
  mode: string;
  codingAnswers: Record<string, string>;
  mcqAnswers: Record<string, string>;
  descriptiveAnswer: string;
  timeTakenSeconds?: number;
}): Promise<AgentEvaluationGradeResult> => {
  const { session } = params;
  expireAssessmentFingerprints(session.sessionId);
  const problemsList =
    session.codingProblems && session.codingProblems.length > 0
      ? session.codingProblems
      : [session.codingProblem];
  const primaryProblem = problemsList[0];
  const primaryCode = params.codingAnswers[primaryProblem.id] || '';
  const combinedCode = problemsList
    .map(
      (p, idx) =>
        `// === Coding Problem ${idx + 1}: ${p.title} (${p.id}) ===\n${params.codingAnswers[p.id] || ''}`
    )
    .join('\n\n');

  // 1. Prefer authoritative server Edge Function `grade-evaluation` when session came from server
  if (isSupabaseConfigured && supabase && session.source === 'edge_function') {
    try {
      const { data: { session: authSess } } = await supabase.auth.getSession();
      if (authSess) {
        const { data, error } = await supabase.functions.invoke('grade-evaluation', {
          body: {
            sessionId: session.sessionId,
            topicId: session.topicId,
            topicName: session.topicName,
            mode: params.mode,
            codingAnswers: params.codingAnswers,
            codingAnswer: {
              problemId: primaryProblem.id,
              code: primaryCode
            },
            mcqAnswers: params.mcqAnswers,
            descriptiveAnswer: params.descriptiveAnswer,
            timeTakenSeconds: params.timeTakenSeconds ?? 0
          }
        });
        if (!error && data && typeof data.scorePercentage === 'number') {
          return {
            attemptId: data.attemptId || null,
            sessionId: data.sessionId || session.sessionId,
            topicId: data.topicId || session.topicId,
            topicName: data.topicName || session.topicName,
            difficultyMode: data.difficultyMode === 'Complex' ? 'Complex' : session.difficultyMode,
            assessmentTier: data.assessmentTier || session.timingPolicy?.label,
            durationMinutes: data.durationMinutes ?? session.timingPolicy?.totalMinutes,
            timeTakenSeconds: data.timeTakenSeconds ?? params.timeTakenSeconds ?? 0,
            gradedBy: 'edge_function',
            scorePercentage: data.scorePercentage,
            codingScore: data.codingScore ?? 0,
            quizScore: data.quizScore ?? 0,
            quizMcqScore: data.quizMcqScore ?? 0,
            descriptiveScore: data.descriptiveScore ?? 0,
            correctCount: data.correctCount ?? 0,
            totalQuestions: data.totalQuestions ?? session.mcqs.length,
            passed: Boolean(data.passed),
            misconceptions: Array.isArray(data.misconceptions) ? data.misconceptions : [],
            mcqResults: data.mcqResults || {},
            questionReviews: Array.isArray(data.questionReviews) ? data.questionReviews : [],
            codingProblemResults: Array.isArray(data.codingProblemResults)
              ? data.codingProblemResults
              : Array.isArray(data.agentReview?.codingProblemResults)
                ? data.agentReview.codingProblemResults
                : [],
            agentReview: data.agentReview,
            agentTrace: Array.isArray(data.agentTrace) ? data.agentTrace : session.agentPlanTrace
          };
        }
      }
    } catch {
      // fall through cleanly if Edge Function unreachable
    }
  }

  // 2. Local / Pre-Deploy Mirror: Real C++17 compiler verification for BOTH Coding Problems (75 pts total)
  const compilerEndpoint = (import.meta as any).env?.VITE_COMPILER_API_URL || '/api/compile';
  const codingProblemResults: CodingProblemGradeItem[] = [];

  for (let pIdx = 0; pIdx < problemsList.length; pIdx++) {
    const prob = problemsList[pIdx];
    const probSecret = session._localKeys?.codingProblemSecrets?.[prob.id];
    const studentCode = params.codingAnswers[prob.id] || '';
    const foundationTask = FOUNDATIONS_EVAL_TASKS.find((t) => t.id === prob.id);
    const bankProb = PLACEMENT_QUESTION_BANK.find((p) => p.id === prob.id);

    const allCases = probSecret?.hiddenTestCases?.length
      ? [
          ...prob.publicTestCases.map((tc) => ({ ...tc, isPublic: true })),
          ...probSecret.hiddenTestCases.map((tc) => ({ ...tc, isPublic: false }))
        ]
      : foundationTask
        ? foundationTask.testCases
        : bankProb
          ? bankProb.testCases.map((tc) => ({
              input: tc.input,
              expectedOutput: tc.expectedOutput,
              isPublic: tc.isPublic
            }))
          : prob.publicTestCases.map((tc) => ({ ...tc, isPublic: true }));

    const targetTime = probSecret?.targetTime || prob.targetTimeComplexity || 'O(N)';
    const targetSpace = probSecret?.targetSpace || prob.targetSpaceComplexity || 'O(1)';
    const maxCorrectnessPoints =
      prob.correctnessPoints ?? probSecret?.correctnessPoints ?? (problemsList.length === 1 ? 60 : pIdx === 0 ? 28 : 32);
    const maxComplexityPoints =
      prob.complexityPoints ?? probSecret?.complexityPoints ?? (problemsList.length === 1 ? 15 : pIdx === 0 ? 7 : 8);
    const maxPoints = maxCorrectnessPoints + maxComplexityPoints;

    let compileStatus = 'unattempted';
    let compilerErrorDetail: string | null = null;
    let testsPassed = 0;
    const testsTotal = allCases.length;
    let testCaseResults: any[] = [];

    if (studentCode && studentCode.trim().length >= 25) {
      try {
        const resp = await fetch(compilerEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code: studentCode,
            testCases: allCases.map((tc) => ({
              input: tc.input,
              expectedOutput: tc.expectedOutput
            }))
          })
        });
        if (resp.ok) {
          const resJson = await resp.json();
          if (resJson.compilationError || resJson.status === 'compilation_error') {
            compileStatus = 'compilation_error';
            compilerErrorDetail = String(resJson.compilationError || resJson.rawDump || 'Compilation failed.');
          } else if (Array.isArray(resJson.results)) {
            testCaseResults = resJson.results.map((r: any, idx: number) => ({
              caseNumber: idx + 1,
              isPublic: allCases[idx]?.isPublic ?? false,
              passed: Boolean(r.passed),
              status: r.status || (r.passed ? 'accepted' : 'wrong_answer'),
              executionTimeMs: r.executionTimeMs || 0,
              ...(allCases[idx]?.isPublic
                ? {
                    input: allCases[idx].input,
                    expectedOutput: r.expectedOutput ?? allCases[idx].expectedOutput,
                    actualOutput: r.actualOutput
                  }
                : {
                    input: 'Hidden verification case',
                    expectedOutput: 'Protected',
                    actualOutput: r.passed ? 'Matched expected output' : 'Mismatch / Runtime Error'
                  })
            }));
            testsPassed = testCaseResults.filter((r) => r.passed).length;
            compileStatus = testsPassed === testsTotal && testsTotal > 0 ? 'accepted' : 'wrong_answer';
          }
        } else {
          compileStatus = 'runtime_error';
          compilerErrorDetail = `Compiler HTTP ${resp.status}`;
        }
      } catch {
        compileStatus = 'runtime_error';
        compilerErrorDetail = 'Local compiler service unreachable.';
      }
    } else {
      compilerErrorDetail = 'No executable C++17 solution submitted.';
    }

    const complexityReport = analyzeCppComplexity(studentCode, targetTime, targetSpace);
    const correctnessScore = testsTotal > 0 ? Math.round((testsPassed / testsTotal) * maxCorrectnessPoints) : 0;
    let complexityScore = 0;
    if (testsPassed > 0 && testsTotal > 0) {
      const ratio = testsPassed / testsTotal;
      complexityScore =
        ratio === 1
          ? complexityReport.isOptimal
            ? maxComplexityPoints
            : Math.round(maxComplexityPoints * 0.5)
          : Math.round(ratio * (complexityReport.isOptimal ? maxComplexityPoints * 0.65 : maxComplexityPoints * 0.4));
    }
    const earnedPoints = Math.min(maxPoints, Math.max(0, correctnessScore + complexityScore));
    const reviewNotes =
      compileStatus === 'accepted'
        ? complexityReport.isOptimal
          ? [
              `Q${pIdx + 1} (${prob.title}): All ${testsPassed}/${testsTotal} C++17 test cases passed.`,
              `Optimal Big-O achieved: Time ${complexityReport.timeComplexity}, Space ${complexityReport.spaceComplexity}.`
            ]
          : [
              `Q${pIdx + 1} (${prob.title}): Passed ${testsPassed}/${testsTotal}, complexity ${complexityReport.timeComplexity} vs optimal ${targetTime}.`,
              complexityReport.timeReason
            ]
        : [
            compileStatus === 'compilation_error'
              ? `Q${pIdx + 1} Compilation error: ${(compilerErrorDetail || '').slice(0, 160)}`
              : `Q${pIdx + 1} (${prob.title}): Passed ${testsPassed}/${testsTotal} (${compileStatus}). Verify invariants & edge cases.`,
            complexityReport.timeReason
          ];

    codingProblemResults.push({
      problemId: prob.id,
      problemIndex: pIdx + 1,
      title: prob.title,
      pattern: prob.pattern,
      conceptsCovered: prob.conceptsCovered || probSecret?.conceptsCovered || [],
      maxPoints,
      earnedPoints,
      correctnessScore,
      maxCorrectnessPoints,
      complexityScore,
      maxComplexityPoints,
      compileStatus,
      compilerErrorDetail,
      testsPassed,
      testsTotal,
      testCaseResults,
      analyzedTimeComplexity: complexityReport.timeComplexity,
      analyzedSpaceComplexity: complexityReport.spaceComplexity,
      targetTimeComplexity: targetTime,
      targetSpaceComplexity: targetSpace,
      isComplexityOptimal: complexityReport.isOptimal,
      submittedCode: studentCode,
      reviewNotes
    });
  }

  const codingCorrectnessScore = codingProblemResults.reduce((acc, r) => acc + r.correctnessScore, 0);
  const codingComplexityScore = codingProblemResults.reduce((acc, r) => acc + r.complexityScore, 0);
  const codingScore = Math.min(75, Math.max(0, codingProblemResults.reduce((acc, r) => acc + r.earnedPoints, 0)));
  const totalTestsPassed = codingProblemResults.reduce((acc, r) => acc + r.testsPassed, 0);
  const totalTestsTotal = codingProblemResults.reduce((acc, r) => acc + r.testsTotal, 0);
  const overallCompileStatus = codingProblemResults.every((r) => r.compileStatus === 'accepted')
    ? 'accepted'
    : codingProblemResults.some((r) => r.compileStatus === 'compilation_error')
      ? 'compilation_error'
      : codingProblemResults.some((r) => r.compileStatus === 'wrong_answer')
        ? 'wrong_answer'
        : 'unattempted';
  const overallIsOptimal = codingProblemResults.every((r) => r.isComplexityOptimal);
  const firstRes = codingProblemResults[0];

  // Grade MCQs (15 pts)
  const secrets = session._localKeys?.mcqSecrets || {};
  let mcqCorrect = 0;
  const misconceptions: EvaluationServerGradeResult['misconceptions'] = [];
  const mcqResults: Record<string, { isCorrect: boolean; correctAnswer: string; explanation: string }> = {};
  const questionReviews: EvalQuestionReviewItem[] = [];

  session.mcqs.forEach((q) => {
    const sec = secrets[q.id];
    const correctAnswer = sec?.correctAnswer || '';
    const userPick = params.mcqAnswers[q.id] || 'Not answered';
    const isCorrect = Boolean(correctAnswer && params.mcqAnswers[q.id] === correctAnswer);
    if (isCorrect) {
      mcqCorrect += 1;
    } else {
      misconceptions.push({
        questionId: q.id,
        topicId: q.topicId,
        misconception: sec?.misconceptionTag || q.topicName,
        question: q.question,
        userPick,
        correctPick: correctAnswer,
        explanation: sec?.explanation || q.hint,
        noteId: sec?.recommendedNoteId || q.recommendedNoteId,
        section: sec?.recommendedNoteSection || q.recommendedNoteSection
      });
    }
    mcqResults[q.id] = {
      isCorrect,
      correctAnswer,
      explanation: sec?.explanation || q.hint
    };
    questionReviews.push({
      id: q.id,
      question: q.question,
      codeSnippet: q.codeSnippet || null,
      userPick,
      correctAnswer,
      isCorrect,
      explanation: sec?.explanation || q.hint
    });
  });

  const quizMcqScore = session.mcqs.length > 0 ? Math.round((mcqCorrect / session.mcqs.length) * 15) : 15;
  const detDesc = scoreDescriptiveLocal(
    params.descriptiveAnswer,
    session._localKeys?.descriptiveKeywords || [],
    session._localKeys?.descriptiveSampleKeyPoints || ''
  );

  let codingReviewNotes = codingProblemResults.flatMap((r) => r.reviewNotes);
  let descScore = detDesc.scoreOutOf10;
  let descFeedback = detDesc.feedback;
  let matchedConcepts = detDesc.matchedConcepts;
  let missingConcepts = detDesc.missingConcepts;
  let reviewSource = 'local_cpp17_rubric';

  try {
    const revResp = await fetch('/api/agent/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: session.topicName,
        difficultyMode: session.difficultyMode,
        codingProblemsSummary: codingProblemResults.map((r) => ({
          problem: `Q${r.problemIndex}: ${r.title}`,
          targetTime: r.targetTimeComplexity,
          targetSpace: r.targetSpaceComplexity,
          compileStatus: r.compileStatus,
          testsPassed: r.testsPassed,
          testsTotal: r.testsTotal,
          analyzedTime: r.analyzedTimeComplexity,
          analyzedSpace: r.analyzedSpaceComplexity,
          submittedCppCode: r.submittedCode.slice(0, 2200)
        })),
        descriptiveQuestion: session.descriptivePrompt.question,
        expectedKeyPoints: session._localKeys?.descriptiveSampleKeyPoints || '',
        studentDescriptiveAnswer: params.descriptiveAnswer.slice(0, 1500)
      })
    });
    if (revResp.ok) {
      const rJson = await revResp.json();
      if (rJson?.available && rJson?.review) {
        reviewSource = rJson.modelUsed || 'gemini_local';
        if (Array.isArray(rJson.review.codingReviewNotes) && rJson.review.codingReviewNotes.length > 0) {
          codingReviewNotes = rJson.review.codingReviewNotes.map(String).slice(0, 4);
        }
        if (typeof rJson.review.descriptiveScoreOutOf10 === 'number') {
          descScore = Math.max(0, Math.min(10, Math.round(rJson.review.descriptiveScoreOutOf10)));
        }
        if (Array.isArray(rJson.review.matchedConcepts)) {
          matchedConcepts = rJson.review.matchedConcepts.map(String).slice(0, 5);
        }
        if (Array.isArray(rJson.review.missingConcepts)) {
          missingConcepts = rJson.review.missingConcepts.map(String).slice(0, 4);
        }
        if (typeof rJson.review.descriptiveFeedback === 'string' && rJson.review.descriptiveFeedback.trim()) {
          descFeedback = rJson.review.descriptiveFeedback.trim();
        }
      }
    }
  } catch {
    // keep deterministic rubric cleanly
  }

  if (descScore < 6) {
    misconceptions.push({
      questionId: session.descriptivePrompt.id,
      topicId: session.topicId,
      misconception: session._localKeys?.descriptiveMisconceptionTag || `${session.topicId} Explanation Gap`,
      question: `Descriptive Reasoning (${session.topicId}): ${session.descriptivePrompt.question}`,
      userPick: params.descriptiveAnswer.trim() || 'Not answered',
      correctPick: session._localKeys?.descriptiveSampleKeyPoints || `Explain ${firstRes?.targetTimeComplexity || 'O(N)'} time & ${firstRes?.targetSpaceComplexity || 'O(1)'} space + edge cases`,
      explanation: descFeedback,
      noteId: session.descriptivePrompt.recommendedNoteId || (session.topicId === 'STR' ? 'A05' : session.topicId),
      section: 'Complexity & Edge Cases'
    });
  }

  const descEval = { scoreOutOf10: descScore, feedback: descFeedback, matchedConcepts, missingConcepts };

  for (const resItem of [...codingProblemResults].reverse()) {
    if (resItem.compileStatus !== 'accepted' || !resItem.isComplexityOptimal) {
      misconceptions.unshift({
        questionId: `${resItem.problemId}_coding`,
        topicId: session.topicId,
        misconception:
          resItem.compileStatus === 'compilation_error'
            ? `C++ Compilation Error (Q${resItem.problemIndex}: ${resItem.problemId})`
            : resItem.compileStatus !== 'accepted'
              ? `C++ Logic / Boundary Bug (Q${resItem.problemIndex}: ${resItem.testsPassed}/${resItem.testsTotal})`
              : `Suboptimal Complexity Q${resItem.problemIndex} (${resItem.analyzedTimeComplexity} vs ${resItem.targetTimeComplexity})`,
        question: `Coding Assessment Q${resItem.problemIndex} (${resItem.problemId}): ${resItem.title}`,
        userPick: `${resItem.compileStatus} • ${resItem.testsPassed}/${resItem.testsTotal} tests • ${resItem.analyzedTimeComplexity}`,
        correctPick: `Accepted (${resItem.testsTotal}/${resItem.testsTotal}) in ${resItem.targetTimeComplexity} Time, ${resItem.targetSpaceComplexity} Space`,
        explanation: resItem.reviewNotes.join(' '),
        noteId: session.topicId === 'STR' ? 'A05' : session.topicId,
        section: 'Implementation & Edge Cases'
      });
    }
  }

  const quizScore = Math.min(25, Math.max(0, quizMcqScore + descEval.scoreOutOf10));
  const scorePercentage = Math.min(100, Math.max(0, codingScore + quizScore));
  const passed = scorePercentage >= 80;
  const totalLines = combinedCode.split('\n').length;

  const fullTrace: AgentTraceStepItem[] = [
    ...session.agentPlanTrace,
    {
      step: 3,
      tool: 'hitl_pre_submit_checkpoint',
      phase: 'Interactive Lab & HITL',
      decision: `Submitted ${codingProblemResults.length} C++17 solutions (${totalLines} total lines), ${Object.keys(params.mcqAnswers).length}/${session.mcqs.length} MCQs, and descriptive answer.`,
      signalsUsed: [
        `difficulty=${session.difficultyMode}`,
        `tier=${session.timingPolicy?.label || 'Standard Level Evaluation'}`
      ],
      timestamp: new Date().toISOString()
    },
    {
      step: 4,
      tool: 'run_cpp_judge + review_code_and_descriptive',
      phase: 'Judge & Agent Review',
      decision: `Coding ${codingScore}/75 (${totalTestsPassed}/${totalTestsTotal} tests across ${codingProblemResults.length} problems), MCQs ${quizMcqScore}/15, Descriptive ${descEval.scoreOutOf10}/10 via ${reviewSource}.`,
      signalsUsed: [`status=${overallCompileStatus}`, `total=${scorePercentage}%`],
      timestamp: new Date().toISOString()
    },
    {
      step: 5,
      tool: 'finalize_and_persist_evaluation',
      phase: 'Save & Mistake Vault',
      decision: passed
        ? `Mastery verified (${scorePercentage}% >= 80%). Node ${session.topicId} mastered & dual-problem review saved.`
        : `Below 80% (${scorePercentage}%). Saved attempt history & logged ${misconceptions.length} error(s) to My Space -> Mistake Vault.`,
      signalsUsed: [passed ? 'mastered=true' : 'needs_revision=true'],
      timestamp: new Date().toISOString()
    }
  ];

  const agentReview = {
    difficultyMode: session.difficultyMode,
    assessmentTier: session.timingPolicy?.label || 'Standard Level Evaluation',
    durationMinutes: session.timingPolicy?.totalMinutes ?? 100,
    timeTakenSeconds: params.timeTakenSeconds ?? 0,
    codingProblemTitle: problemsList.map((p, i) => `Q${i + 1}: ${p.title}`).join(' + '),
    codingProblemResults,
    submittedCode: combinedCode,
    codingScore,
    codingCorrectnessScore,
    codingComplexityScore,
    quizMcqScore,
    descriptiveScore: descEval.scoreOutOf10,
    compileStatus: overallCompileStatus,
    compilerErrorDetail: codingProblemResults.map((r) => r.compilerErrorDetail).filter(Boolean).join(' | ') || null,
    testsPassed: totalTestsPassed,
    testsTotal: totalTestsTotal,
    testCaseResults: firstRes?.testCaseResults || [],
    analyzedTimeComplexity: codingProblemResults.map((r) => r.analyzedTimeComplexity).join(' / '),
    analyzedSpaceComplexity: codingProblemResults.map((r) => r.analyzedSpaceComplexity).join(' / '),
    targetTimeComplexity: codingProblemResults.map((r) => r.targetTimeComplexity).join(' / '),
    targetSpaceComplexity: codingProblemResults.map((r) => r.targetSpaceComplexity).join(' / '),
    isComplexityOptimal: overallIsOptimal,
    codingReviewNotes,
    questionReviews,
    descriptiveQuestion: session.descriptivePrompt.question,
    descriptiveAnswer: params.descriptiveAnswer,
    descriptiveFeedback: descEval.feedback,
    matchedConcepts: descEval.matchedConcepts,
    missingConcepts: descEval.missingConcepts,
    reviewSource
  };

  let attemptId: string | null = null;
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: inserted } = await supabase
          .from('evaluation_attempts')
          .insert({
            user_id: user.id,
            topic_id: session.topicId,
            topic_name: session.topicName,
            mode: params.mode,
            difficulty_mode: session.difficultyMode,
            assessment_tier: session.timingPolicy?.label || 'Standard Level Evaluation',
            duration_minutes: session.timingPolicy?.totalMinutes ?? 100,
            time_taken_seconds: params.timeTakenSeconds ?? 0,
            score_percentage: scorePercentage,
            coding_score: codingScore,
            quiz_score: quizScore,
            descriptive_score: descEval.scoreOutOf10,
            coding_problem_id: problemsList.map((p) => p.id).join('+'),
            submitted_code: combinedCode,
            coding_tests_passed: totalTestsPassed,
            coding_tests_total: totalTestsTotal,
            coding_time_complexity: codingProblemResults.map((r) => r.analyzedTimeComplexity).join(' / '),
            coding_space_complexity: codingProblemResults.map((r) => r.analyzedSpaceComplexity).join(' / '),
            correct_count: mcqCorrect,
            total_questions: session.mcqs.length,
            passed,
            misconceptions_detected: misconceptions.map((m) => m.misconception),
            submitted_answers: {
              codingAnswers: params.codingAnswers,
              mcqAnswers: params.mcqAnswers,
              descriptiveAnswer: params.descriptiveAnswer,
              codingProblemIds: problemsList.map((p) => p.id),
              codingProblemTitles: problemsList.map((p) => p.title)
            },
            agent_trace: fullTrace,
            agent_review: agentReview,
            graded_by: `local_agent_${reviewSource}`
          })
          .select('id')
          .single();
        attemptId = inserted?.id || null;
      }
    } catch {
      // ignore if Step 4 SQL migration hasn't been executed yet
    }
  }

  return {
    attemptId,
    sessionId: session.sessionId,
    topicId: session.topicId,
    topicName: session.topicName,
    difficultyMode: session.difficultyMode,
    assessmentTier: session.timingPolicy?.label,
    durationMinutes: session.timingPolicy?.totalMinutes,
    timeTakenSeconds: params.timeTakenSeconds ?? 0,
    gradedBy: 'local_fallback',
    scorePercentage,
    codingScore,
    quizScore,
    quizMcqScore,
    descriptiveScore: descEval.scoreOutOf10,
    correctCount: mcqCorrect,
    totalQuestions: session.mcqs.length,
    passed,
    misconceptions,
    mcqResults,
    questionReviews,
    codingProblemResults,
    agentReview,
    agentTrace: fullTrace
  };
};

export const fetchEvaluationAttemptHistory = async (
  topicId?: string
): Promise<EvaluationHistoryEntry[]> => {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    let query = supabase
      .from('evaluation_attempts')
      .select(
        'id, topic_id, topic_name, difficulty_mode, score_percentage, coding_score, quiz_score, descriptive_score, coding_problem_id, submitted_code, coding_tests_passed, coding_tests_total, coding_time_complexity, passed, submitted_answers, agent_review, agent_trace, created_at'
      )
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20);
    if (topicId) query = query.eq('topic_id', topicId.toUpperCase());
    const { data, error } = await query;
    if (error || !Array.isArray(data)) return [];
    return data.map((row: any) => ({
      id: row.id,
      topicId: row.topic_id,
      topicName: row.topic_name,
      difficultyMode: row.difficulty_mode || row.agent_review?.difficultyMode || 'Medium',
      scorePercentage: row.score_percentage,
      codingScore: row.coding_score ?? row.agent_review?.codingScore ?? null,
      quizScore: row.quiz_score ?? null,
      descriptiveScore: row.descriptive_score ?? row.agent_review?.descriptiveScore ?? null,
      codingProblemId: row.coding_problem_id || null,
      codingTestsPassed: row.coding_tests_passed ?? 0,
      codingTestsTotal: row.coding_tests_total ?? 0,
      codingTimeComplexity: row.coding_time_complexity || null,
      passed: Boolean(row.passed),
      submittedCode: row.submitted_code || row.agent_review?.submittedCode || '',
      submittedAnswers: row.submitted_answers || {},
      agentReview: row.agent_review || {},
      agentTrace: Array.isArray(row.agent_trace) ? row.agent_trace : [],
      createdAt: row.created_at
    }));
  } catch {
    return [];
  }
};

export const flagEvaluationDispute = async (
  attemptId: string,
  reason: string
): Promise<boolean> => {
  if (!isSupabaseConfigured || !supabase || !attemptId) return false;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { error } = await supabase
      .from('evaluation_attempts')
      .update({
        dispute_flag: {
          flagged: true,
          reason: reason.trim() || 'Student flagged grading review for manual verification',
          flaggedAt: new Date().toISOString()
        }
      })
      .eq('id', attemptId)
      .eq('user_id', user.id);
    return !error;
  } catch {
    return false;
  }
};

const normalizePracticeVerdict = (raw?: string, scorePct?: number): PracticeVerdict => {
  const v = (raw || '').trim().toLowerCase();
  if (v === 'correct' || v === 'right' || v === 'got_it') return 'correct';
  if (v === 'partial' || v === 'partially_right' || v === 'partially right') return 'partial';
  if (v === 'incorrect' || v === 'wrong' || v === 'review') return 'incorrect';
  if (typeof scorePct === 'number') {
    if (scorePct >= 85) return 'correct';
    if (scorePct >= 40) return 'partial';
  }
  return 'incorrect';
};

export const evaluatePracticeAnswerWithAI = async (params: {
  topicId: string;
  topicTitle: string;
  question: PracticeQuestion;
  userAnswer: string;
  fallbackEvaluate: () => PracticeAiEvaluation;
}): Promise<PracticeAiEvaluation> => {
  const trimmed = (params.userAnswer || '').trim();
  if (!trimmed) {
    return {
      verdict: 'incorrect',
      scorePct: 0,
      feedback: 'No answer entered yet. Write your reasoning or C++ code and submit again.',
      whatWasRight: '',
      whatWasMissing: 'Empty answer',
      evaluatedBy: 'validation',
      compilerStatus: null
    };
  }

  const reqPayload = {
    topicId: params.topicId,
    topicTitle: params.topicTitle,
    questionType: params.question.type,
    questionPrompt: params.question.question,
    codeSnippet: params.question.codeSnippet || '',
    referenceAnswer:
      params.question.type === 'coding' && params.question.codeSnippet
        ? `${params.question.codeSnippet}\n${params.question.correctAnswer || ''}`
        : params.question.correctAnswer || '',
    explanation: params.question.explanation || '',
    userAnswer: trimmed
  };

  // 1. Try production Supabase Edge Function `evaluate-practice`
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data, error } = await supabase.functions.invoke('evaluate-practice', {
          body: reqPayload
        });
        if (!error && data?.available && data?.evaluation) {
          const ev = data.evaluation;
          const scorePct =
            typeof ev.scorePct === 'number'
              ? Math.max(0, Math.min(100, Math.round(ev.scorePct)))
              : ev.verdict === 'correct'
                ? 100
                : ev.verdict === 'partial'
                  ? 60
                  : 0;
          return {
            verdict: normalizePracticeVerdict(ev.verdict, scorePct),
            scorePct,
            feedback: String(ev.feedback || '').trim() || 'Evaluated by AI Tutor.',
            whatWasRight: String(ev.whatWasRight || '').trim(),
            whatWasMissing: String(ev.whatWasMissing || '').trim(),
            evaluatedBy: String(data.modelUsed || 'edge_ai'),
            compilerStatus: data.compilerStatus || null
          };
        }
      }
    } catch {
      // Fall through cleanly to local Vite endpoint or heuristic fallback
    }
  }

  // 2. Try Local Dev Practice AI Endpoint (/api/agent/practice-evaluate)
  try {
    const resp = await fetch('/api/agent/practice-evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reqPayload)
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data?.available && data?.evaluation) {
        const ev = data.evaluation;
        const scorePct =
          typeof ev.scorePct === 'number'
            ? Math.max(0, Math.min(100, Math.round(ev.scorePct)))
            : ev.verdict === 'correct'
              ? 100
              : ev.verdict === 'partial'
                ? 60
                : 0;
        return {
          verdict: normalizePracticeVerdict(ev.verdict, scorePct),
          scorePct,
          feedback: String(ev.feedback || '').trim() || 'Evaluated by AI Tutor.',
          whatWasRight: String(ev.whatWasRight || '').trim(),
          whatWasMissing: String(ev.whatWasMissing || '').trim(),
          evaluatedBy: String(data.modelUsed || 'gemini'),
          compilerStatus: data.compilerStatus || null
        };
      }
    }
  } catch {
    // Fall through cleanly to offline fallback
  }

  return params.fallbackEvaluate();
};

/**
 * Persist a completed Practice Test attempt (with ONLY attempted questions & user answers)
 * into the dedicated `practice_attempts` Supabase table so `profiles` stays lightweight.
 */
export const savePracticeAttemptToDb = async (params: {
  topicId: string;
  topicName: string;
  attemptNumber: number;
  attemptedCount: number;
  notAttemptedCount: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  totalQuestions: number;
  scorePercentage: number;
  attemptedItems: PracticeAttemptAnswerItem[];
  finishedAt: string;
}): Promise<string | null> => {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: inserted, error } = await supabase
      .from('practice_attempts')
      .insert({
        user_id: user.id,
        topic_id: params.topicId.toUpperCase(),
        topic_name: params.topicName,
        attempt_number: params.attemptNumber,
        attempted_count: params.attemptedCount,
        not_attempted_count: params.notAttemptedCount,
        correct_count: params.correctCount,
        partial_count: params.partialCount,
        wrong_count: params.wrongCount,
        total_questions: params.totalQuestions,
        score_percentage: params.scorePercentage,
        attempted_items: params.attemptedItems,
        finished_at: params.finishedAt
      })
      .select('id')
      .single();

    if (error) {
      return null;
    }
    return inserted?.id || null;
  } catch {
    return null;
  }
};

export const fetchPracticeAttemptHistory = async (
  topicId?: string
): Promise<PracticeHistoryEntry[]> => {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();
    if (!user) return [];

    let query = supabase
      .from('practice_attempts')
      .select(
        'id, topic_id, topic_name, attempt_number, attempted_count, not_attempted_count, correct_count, partial_count, wrong_count, total_questions, score_percentage, attempted_items, finished_at, created_at'
      )
      .eq('user_id', user.id)
      .order('finished_at', { ascending: false })
      .limit(50);

    if (topicId) query = query.eq('topic_id', topicId.toUpperCase());

    const { data, error } = await query;
    if (error || !Array.isArray(data)) return [];

    return data.map((row: any) => ({
      id: row.id,
      topicId: row.topic_id,
      topicName: row.topic_name,
      attemptNumber: Number(row.attempt_number ?? 1),
      attemptedCount: Number(row.attempted_count ?? 0),
      notAttemptedCount: Number(row.not_attempted_count ?? 0),
      correctCount: Number(row.correct_count ?? 0),
      partialCount: Number(row.partial_count ?? 0),
      wrongCount: Number(row.wrong_count ?? 0),
      totalQuestions: Number(row.total_questions ?? 0),
      scorePercentage: Number(row.score_percentage ?? 0),
      attemptedItems: Array.isArray(row.attempted_items) ? row.attempted_items : [],
      finishedAt: row.finished_at || row.created_at,
      createdAt: row.created_at
    }));
  } catch {
    return [];
  }
};
