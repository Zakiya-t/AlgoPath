import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Lightbulb,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Award,
  Lock,
  ShieldCheck,
  Bookmark,
  Play,
  Terminal,
  Cpu,
  Code2,
  Clock,
  Flag,
  LogOut,
  Sparkles,
  Loader2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  AssessmentRecord,
  MistakeVaultItem,
  NavigationTab,
  OnboardingProfile,
  SavedQuestionItem,
  StudentDashboardData
} from '../types';
import { getNoteById, LEARNING_NOTES } from '../data/learningNotes';
import {
  arePrereqsSatisfied,
  formatMissingPrereqs,
  LEVEL_RELATIONSHIPS,
  NODE_TITLES,
  NodeProgressSnapshot
} from '../data/conceptMapGraph';
import { ScopedPracticeEntry } from '../services/userStorage';
import { TopicPracticeTest } from './TopicPracticeTest';
import {
  AgentEvaluationGradeResult,
  AgentEvaluationSession,
  estimateEvaluationTimingForNode,
  EvaluationHistoryEntry,
  fetchEvaluationAttemptHistory,
  flagEvaluationDispute,
  runEvaluationPublicTests,
  startAgentEvaluationSession,
  submitAgentEvaluationSession
} from '../services/questionBankService';

interface EvaluationViewProps {
  initialTopicId?: string;
  initialEntryMode?: 'overview' | 'practice' | 'evaluation';
  dashboardData?: StudentDashboardData | null;
  nodeProgress?: Record<string, NodeProgressSnapshot>;
  onboardingProfile?: OnboardingProfile | null;
  completedNoteIds?: string[];
  solvedProblemIds?: string[];
  mistakeVault?: MistakeVaultItem[];
  savedQuestions?: SavedQuestionItem[];
  onToggleSaveQuestion?: (item: SavedQuestionItem) => void;
  onNavigateToNote: (noteId: string) => void;
  onNavigateTab?: (tab: NavigationTab) => void;
  onRecordAssessment?: (record: AssessmentRecord) => void;
  onPracticeAttempt?: (topicId: string, questionId: string, isCorrect: boolean) => void;
  onPracticeFinish?: (topicId: string, entry: ScopedPracticeEntry) => void;
  onExamLockChange?: (locked: boolean) => void;
}

interface EvaluationQuestion {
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
}

const EVALUATION_BANK: EvaluationQuestion[] = [
  // F01 Questions
  {
    id: 'f01_e1',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'output',
    question: 'What is the output of the following C++ code snippet?',
    codeSnippet: `int totalMarks = 5;
int students = 2;
double avg = totalMarks / students;
std::cout << avg;`,
    options: ['2.5', '2', '2.0', 'Compilation error'],
    correctAnswer: '2',
    hint: 'Look closely at the types of totalMarks and students on the right side of the division operator.',
    misconceptionTag: 'Integer Division Truncation',
    explanation: 'Both totalMarks and students are int. Therefore, C++ performs integer division (5 / 2 = 2) BEFORE assigning the result to double avg. To preserve decimals, at least one operand must be cast: static_cast<double>(totalMarks) / students.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 10: Type Conversion & static_cast'
  },
  {
    id: 'f01_e2',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'concept',
    question: 'Which of the following is a valid identifier name in standard C++?',
    options: ['2ndAttempt', 'student-score', '_userScore', 'class'],
    correctAnswer: '_userScore',
    hint: 'Recall the rules: cannot start with a digit, cannot contain hyphens, and cannot match reserved keywords like class.',
    misconceptionTag: 'Identifier Naming Rules',
    explanation: 'Identifiers may contain letters, digits, and underscores, and cannot start with a digit. Hyphens (-) are treated as subtraction operators, and "class" is a reserved C++ keyword.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 5: Naming rules: identifiers'
  },
  {
    id: 'f01_e3',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'error',
    question: 'What error will the C++ compiler generate for this code?',
    codeSnippet: `const int maxCapacity;
maxCapacity = 100;`,
    options: [
      'Warning only, runtime crash',
      'Compile-time error: uninitialized const object',
      'Segmentation fault',
      'Stack overflow'
    ],
    correctAnswer: 'Compile-time error: uninitialized const object',
    hint: 'const objects are immutable once created. When must their value be assigned?',
    misconceptionTag: 'Const Object Immutability',
    explanation: 'A const variable must be initialized at the moment of declaration (const int maxCapacity = 100;). Leaving it uninitialized is an immediate compile-time error.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 9: Constants: const and constexpr'
  },
  {
    id: 'f01_e4',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'reasoning',
    question: 'Why does sizeof(int) report 4 bytes on typical 64-bit systems, while sizeof(char) always reports 1 byte?',
    options: [
      'char is guaranteed by the C++ standard to be exactly 1 byte; int sizes depend on platform architecture',
      'int is a pointer type while char is a primitive value',
      'Compilers compress char variables into half a register',
      'char can store up to 16 bits of Unicode directly'
    ],
    correctAnswer: 'char is guaranteed by the C++ standard to be exactly 1 byte; int sizes depend on platform architecture',
    hint: 'Review Section 8: Memory sizes & the C++ standard definitions of sizeof.',
    misconceptionTag: 'Data Type Bit Widths',
    explanation: 'By the ISO C++ standard, sizeof(char) is defined to be 1 byte (typically 8 bits). The sizes of int, long, and pointers are platform-dependent (ILP32 vs LP64 data models).',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 8: sizeof operator and memory sizes'
  },
  {
    id: 'f01_e5',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'output',
    question: 'What will be output by this code testing uniform initialization?',
    codeSnippet: `int counter{5};
counter += 3;
std::cout << counter;`,
    options: ['5', '8', 'Compilation error due to braces', 'Undefined behavior'],
    correctAnswer: '8',
    hint: 'C++11 brace initialization int x{5} directly initializes x with 5.',
    misconceptionTag: 'Uniform Brace Initialization',
    explanation: 'Uniform brace initialization (int counter{5};) assigns 5 to counter without narrowing conversions. counter += 3 updates the value to 8.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 4: Initialization methods'
  }
];

const buildQuestionsForTopic = (topicId: string): EvaluationQuestion[] => {
  const direct = EVALUATION_BANK.filter((q) => q.topicId === topicId);
  if (direct.length > 0) return direct;

  const note = getNoteById(topicId) || LEARNING_NOTES[0];
  const sameModuleNotes = LEARNING_NOTES.filter((n) => n.moduleId === note.moduleId);
  const distractorPool = Array.from(
    new Set([
      ...sameModuleNotes.flatMap((n) => (n.practiceQuestions || []).map((pq) => pq.correctAnswer)),
      ...sameModuleNotes.flatMap((n) => (n.commonMistakes || []).map((m) => m.correction)),
      ...(note.quickRevision?.rules || [])
    ])
  ).filter((s) => typeof s === 'string' && s.trim().length > 0 && s.trim().length <= 160);

  const stableRotate = (seed: string, arr: string[]): string[] => {
    const hash = seed.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = (hash + i * 7) % (i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  const generated: EvaluationQuestion[] = [];
  (note.practiceQuestions || []).slice(0, 6).forEach((pq, idx) => {
    let options = Array.isArray(pq.options) && pq.options.length >= 2 ? [...pq.options] : [];
    const correctTrimmed = pq.correctAnswer.trim();
    if (options.length < 2) {
      const candidates = distractorPool.filter((d) => d.trim() !== correctTrimmed);
      const fallbackDistractors = [
        'Causes compile-time error in standard C++17',
        'Results in O(N^2) space allocation at runtime',
        'Leaves memory uninitialized with undefined behavior'
      ];
      const picks = [...candidates, ...fallbackDistractors]
        .filter((d, i, self) => d.trim() !== correctTrimmed && self.indexOf(d) === i)
        .slice(0, 3);
      options = stableRotate(pq.id, [pq.correctAnswer, ...picks]);
    }
    generated.push({
      id: `${note.id}_ev_${idx + 1}`,
      topicId: note.id,
      topicName: `${note.id}: ${note.title.replace(`${note.id} — `, '')}`,
      type: pq.type === 'predict_output' ? 'output' : pq.type === 'find_error' ? 'error' : 'concept',
      question: pq.question,
      codeSnippet: pq.codeSnippet,
      options,
      correctAnswer: pq.correctAnswer,
      hint: `Review ${note.id} (${note.title}) key rules and dry runs.`,
      misconceptionTag: note.conceptTags[idx % Math.max(1, note.conceptTags.length)] || note.moduleName,
      explanation: pq.explanation,
      recommendedNoteId: note.id,
      recommendedNoteSection: note.sections[0]?.title || note.title
    });
  });

  if (generated.length < 5 && Array.isArray(note.commonMistakes)) {
    note.commonMistakes.slice(0, 5 - generated.length).forEach((m, idx) => {
      const others = distractorPool.filter((d) => d !== m.correction).slice(0, 3);
      const fallbackOpts = [
        m.correction,
        m.problem,
        others[0] || 'Ignore bounds and rely on compiler optimization',
        others[1] || 'Allocate an extra O(N) auxiliary buffer unnecessarily'
      ].filter((v, i, a) => a.indexOf(v) === i);
      generated.push({
        id: `${note.id}_err_${idx + 1}`,
        topicId: note.id,
        topicName: `${note.id}: ${note.title.replace(`${note.id} — `, '')}`,
        type: 'error',
        question: `Regarding "${m.mistake}" in ${note.id}, what is the right engineering fix?`,
        options: stableRotate(`${note.id}_err_${idx}`, fallbackOpts),
        correctAnswer: m.correction,
        hint: m.problem,
        misconceptionTag: m.mistake,
        explanation: `${m.problem} Fix: ${m.correction}`,
        recommendedNoteId: note.id,
        recommendedNoteSection: 'Common Mistakes & Fixes'
      });
    });
  }

  return generated.length > 0 ? generated : EVALUATION_BANK;
};

const ALL_EVAL_NODES: { id: string; title: string; moduleName: string }[] = [
  ...LEARNING_NOTES.map((n) => ({
    id: n.id,
    title: n.title.replace(`${n.id} — `, ''),
    moduleName: n.moduleName
  })),
  {
    id: 'STR',
    title: 'Strings Coding Practice (12 Qs)',
    moduleName: 'Strings & Sliding Window'
  }
];

export const EvaluationView: React.FC<EvaluationViewProps> = ({
  initialTopicId = 'F01',
  initialEntryMode = 'overview',
  dashboardData,
  nodeProgress,
  onboardingProfile,
  completedNoteIds = [],
  solvedProblemIds = [],
  mistakeVault = [],
  savedQuestions = [],
  onToggleSaveQuestion,
  onNavigateToNote,
  onNavigateTab,
  onRecordAssessment,
  onPracticeAttempt,
  onPracticeFinish,
  onExamLockChange
}) => {
  const [activePart, setActivePart] = useState<'practice' | 'evaluation'>(() =>
    initialEntryMode === 'evaluation' ? 'evaluation' : 'practice'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId || 'F01');
  const [isInsideTest, setIsInsideTest] = useState<boolean>(() =>
    initialEntryMode === 'practice' || initialEntryMode === 'evaluation'
  );
  const [isTakingEvalQuiz, setIsTakingEvalQuiz] = useState<boolean>(() =>
    initialEntryMode === 'evaluation'
  );
  const [practiceInCatalog, setPracticeInCatalog] = useState<boolean>(() =>
    initialEntryMode !== 'practice'
  );
  const [activeMode, setActiveMode] = useState<'practice' | 'test'>(() =>
    initialEntryMode === 'practice' ? 'practice' : 'test'
  );

  // Agent 75/25 Stateful Session & Workspace State (2 Coding Problems + Live Tiered Timer)
  const [evalSession, setEvalSession] = useState<AgentEvaluationSession | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [hasConfirmedExamStart, setHasConfirmedExamStart] = useState<boolean>(false);
  const [showTimerStartedBanner, setShowTimerStartedBanner] = useState<boolean>(false);
  const [isBootingSession, setIsBootingSession] = useState<boolean>(false);
  const [evalSectionTab, setEvalSectionTab] = useState<'coding' | 'quiz'>('coding');
  const [activeCodingIdx, setActiveCodingIdx] = useState<number>(0);
  const [codingAnswers, setCodingAnswers] = useState<Record<string, string>>({});
  const [showCodingHints, setShowCodingHints] = useState<boolean>(false);
  const [isRunningTests, setIsRunningTests] = useState<boolean>(false);
  const [publicRunResultsByProb, setPublicRunResultsByProb] = useState<Record<string, any>>({});
  const [customInputsByProb, setCustomInputsByProb] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const autoSubmitTriggeredRef = useRef<boolean>(false);
  const submitEvalRef = useRef<() => void>(() => {});
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [descriptiveAnswer, setDescriptiveAnswer] = useState<string>('');
  const [showDescriptiveHint, setShowDescriptiveHint] = useState<boolean>(false);
  const [showPreSubmitConfirm, setShowPreSubmitConfirm] = useState<boolean>(false);
  const [showEndTestConfirm, setShowEndTestConfirm] = useState<boolean>(false);
  const [isGradingEval, setIsGradingEval] = useState<boolean>(false);
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);
  const [gradeResult, setGradeResult] = useState<AgentEvaluationGradeResult | null>(null);
  const [showAgentTrace, setShowAgentTrace] = useState<boolean>(true);
  const [disputeSent, setDisputeSent] = useState<boolean>(false);
  const [disputeReason, setDisputeReason] = useState<string>('');
  const [evalHistory, setEvalHistory] = useState<EvaluationHistoryEntry[]>([]);
  const [selectedHistoryEntry, setSelectedHistoryEntry] = useState<EvaluationHistoryEntry | null>(null);
  const [showSubmittedCode, setShowSubmittedCode] = useState<boolean>(false);
  const [evalCatalogTab, setEvalCatalogTab] = useState<'ready' | 'tracks' | 'mastered' | 'history'>('ready');

  const openExamBriefing = (topicId: string) => {
    if (nodeProgress?.[topicId]?.masteryState === 'mastered') {
      return;
    }
    setSelectedTopicId(topicId);
    setActiveMode('test');
    setSessionError(null);
    setHasConfirmedExamStart(false);
    setEvalSession(null);
    setGradeResult(null);
    setTestSubmitted(false);
    setShowPreSubmitConfirm(false);
    setShowEndTestConfirm(false);
    setIsTakingEvalQuiz(true);
  };

  const isSelectedEvalMastered = Boolean(
    nodeProgress?.[selectedTopicId]?.masteryState === 'mastered'
  );

  const isFormalExamInProgress = Boolean(
    activePart === 'evaluation' &&
      isTakingEvalQuiz &&
      !sessionError &&
      !isSelectedEvalMastered &&
      (hasConfirmedExamStart || isBootingSession || Boolean(evalSession)) &&
      !testSubmitted
  );

  useEffect(() => {
    onExamLockChange?.(isFormalExamInProgress);
    return () => {
      onExamLockChange?.(false);
    };
  }, [isFormalExamInProgress, onExamLockChange]);

  const evalProblems = evalSession
    ? evalSession.codingProblems && evalSession.codingProblems.length > 0
      ? evalSession.codingProblems
      : [evalSession.codingProblem]
    : [];
  const activeCodingProblem = evalProblems[activeCodingIdx] || evalSession?.codingProblem || null;
  const activeCppCode = activeCodingProblem
    ? codingAnswers[activeCodingProblem.id] ?? activeCodingProblem.starterCode ?? ''
    : '';
  const activeCustomInput = activeCodingProblem
    ? customInputsByProb[activeCodingProblem.id] ?? ''
    : '';
  const activePublicRunResult = activeCodingProblem
    ? publicRunResultsByProb[activeCodingProblem.id] ?? null
    : null;

  const formatDurationClock = (sec: number) => {
    const safe = Math.max(0, Math.floor(sec));
    const mins = Math.floor(safe / 60);
    const remSec = safe % 60;
    return `${String(mins).padStart(2, '0')}:${String(remSec).padStart(2, '0')}`;
  };

  const loadEvalHistory = useCallback(() => {
    fetchEvaluationAttemptHistory()
      .then((rows) => setEvalHistory(rows))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (activePart === 'evaluation') {
      loadEvalHistory();
    }
  }, [activePart, testSubmitted, loadEvalHistory]);

  const fallbackQuestions = buildQuestionsForTopic(selectedTopicId);
  const activeTopicMeta =
    ALL_EVAL_NODES.find((n) => n.id === selectedTopicId) || ALL_EVAL_NODES[0];

  const selectedTopicProgress = nodeProgress?.[selectedTopicId];
  const briefingEstimate = estimateEvaluationTimingForNode({
    topicId: selectedTopicId,
    onboardingProfile,
    solvedProblemIds,
    priorEvalScore: selectedTopicProgress?.evalScore ?? null
  });
  const isSelectedEvalBlocked = Boolean(
    selectedTopicProgress &&
      selectedTopicProgress.accessState === 'locked' &&
      !selectedTopicProgress.canChallengeUnlock
  );
  const isSelectedTestOutChallenge = Boolean(
    selectedTopicProgress &&
      selectedTopicProgress.accessState === 'locked' &&
      selectedTopicProgress.canChallengeUnlock
  );

  const launchAgentSession = useCallback(
    async (topicIdToLoad: string) => {
      const targetMeta =
        ALL_EVAL_NODES.find((n) => n.id === topicIdToLoad) || ALL_EVAL_NODES[0];
      const topicBlocked = Boolean(
        nodeProgress?.[topicIdToLoad] &&
          nodeProgress[topicIdToLoad].accessState === 'locked' &&
          !nodeProgress[topicIdToLoad].canChallengeUnlock
      );
      const topicAlreadyMastered = Boolean(
        nodeProgress?.[topicIdToLoad]?.masteryState === 'mastered'
      );
      if (topicBlocked || topicAlreadyMastered) {
        setEvalSession(null);
        return;
      }

      setIsBootingSession(true);
      setSessionError(null);
      setEvalSession(null);
      setActiveCodingIdx(0);
      setCodingAnswers({});
      setPublicRunResultsByProb({});
      setCustomInputsByProb({});
      setGradeResult(null);
      setTestSubmitted(false);
      setShowPreSubmitConfirm(false);
      setShowEndTestConfirm(false);
      setDisputeSent(false);
      setDisputeReason('');
      setEvalSectionTab('coding');
      setShowCodingHints(false);
      setShowDescriptiveHint(false);
      setUserAnswers({});
      setDescriptiveAnswer('');
      autoSubmitTriggeredRef.current = false;

      try {
        const session = await startAgentEvaluationSession({
          topicId: topicIdToLoad,
          topicName: `${targetMeta.id}: ${targetMeta.title}`,
          mode: 'test',
          dashboardData,
          nodeProgress,
          onboardingProfile,
          solvedProblemIds,
          completedNoteIds,
          mistakeVault,
          fallbackQuestions: buildQuestionsForTopic(topicIdToLoad)
        });

        const probs =
          session.codingProblems && session.codingProblems.length > 0
            ? session.codingProblems
            : [session.codingProblem];
        const initAnswers: Record<string, string> = {};
        probs.forEach((p) => {
          initAnswers[p.id] = p.starterCode || '';
        });

        setEvalSession(session);
        setCodingAnswers(initAnswers);
        setSecondsLeft((session.timingPolicy?.totalMinutes || 100) * 60);
        setElapsedSeconds(0);
        setIsBootingSession(false);
        setShowTimerStartedBanner(true);
      } catch (err: any) {
        setSessionError(
          err?.message ||
            'DoubtTrace Evaluation Agent could not dynamically generate & verify questions.'
        );
        setIsBootingSession(false);
      }
    },
    [completedNoteIds, dashboardData, mistakeVault, nodeProgress, onboardingProfile, solvedProblemIds]
  );

  useEffect(() => {
    if (!showTimerStartedBanner) return;
    const t = window.setTimeout(() => setShowTimerStartedBanner(false), 8000);
    return () => window.clearTimeout(t);
  }, [showTimerStartedBanner]);

  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopicId(initialTopicId);
    }
    if (initialEntryMode === 'practice') {
      setActivePart('practice');
      setActiveMode('practice');
      setPracticeInCatalog(false);
      setIsTakingEvalQuiz(false);
      setHasConfirmedExamStart(false);
      setIsInsideTest(true);
    } else if (initialEntryMode === 'evaluation') {
      setActivePart('evaluation');
      setActiveMode('test');
      setIsTakingEvalQuiz(true);
      setHasConfirmedExamStart(false);
      setEvalSession(null);
      setGradeResult(null);
      setTestSubmitted(false);
      setIsInsideTest(true);
    } else {
      setIsInsideTest(false);
      setIsTakingEvalQuiz(false);
      setHasConfirmedExamStart(false);
    }
  }, [initialTopicId, initialEntryMode]);

  const handleSelectOption = (questionId: string, option: string) => {
    if (testSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: option
    }));
  };

  const handleRunPublicTests = async () => {
    if (!evalSession || !activeCodingProblem || isRunningTests) return;
    setIsRunningTests(true);
    const casesToRun: { input: string; expectedOutput?: string; isCustom?: boolean }[] = [
      ...activeCodingProblem.publicTestCases.map((tc) => ({
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        isCustom: false
      })),
      ...(activeCustomInput.trim()
        ? [{ input: activeCustomInput, expectedOutput: '', isCustom: true }]
        : [])
    ];

    const res = await runEvaluationPublicTests(
      activeCodingProblem.id,
      activeCppCode,
      casesToRun,
      evalSession
    );
    setPublicRunResultsByProb((prev) => ({
      ...prev,
      [activeCodingProblem.id]: res || { unavailable: true }
    }));
    setIsRunningTests(false);
  };

  const handleSubmitEvaluation = async () => {
    if (!evalSession || isGradingEval) return;
    setIsGradingEval(true);
    setShowPreSubmitConfirm(false);

    const graded = await submitAgentEvaluationSession({
      session: evalSession,
      mode: activeMode,
      codingAnswers,
      mcqAnswers: userAnswers,
      descriptiveAnswer,
      timeTakenSeconds: elapsedSeconds
    });

    setGradeResult(graded);
    setTestSubmitted(true);
    setIsGradingEval(false);

    const todayDate = new Date().toISOString().split('T')[0];
    const mcqById = new Map(evalSession.mcqs.map((m) => [m.id, m]));

    const mistakeItems: MistakeVaultItem[] = graded.misconceptions.map((m, idx) => {
      const mcqObj = mcqById.get(m.questionId);
      return {
        id: `mis_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        topicId: m.topicId || selectedTopicId,
        topicName: mcqObj?.topicName || evalSession.topicName,
        question: m.question,
        codeSnippet: mcqObj?.codeSnippet || undefined,
        studentAnswer: m.userPick || 'Not answered',
        correctAnswer: m.correctPick,
        misconceptionTag: m.misconception,
        explanation: m.explanation,
        recommendedNoteId: m.noteId || (selectedTopicId === 'STR' ? 'A05' : selectedTopicId),
        recommendedNoteSection: m.section || 'Review Topic Notes',
        resolved: false,
        timestamp: todayDate
      };
    });

    const wrongQuestionSet = new Set(mistakeItems.map((m) => m.question));
    const resolvedQuestionPrompts = evalSession.mcqs
      .filter((m) => userAnswers[m.id] && !wrongQuestionSet.has(m.question))
      .map((m) => m.question);

    if (onRecordAssessment) {
      onRecordAssessment({
        id: `eval_${Date.now()}`,
        title: evalSession.topicName,
        mode: activeMode,
        score: graded.scorePercentage,
        date: 'Just now',
        topic: selectedTopicId,
        topicId: selectedTopicId,
        topicName: evalSession.topicName,
        scorePercentage: graded.scorePercentage,
        totalQuestions: graded.totalQuestions,
        correctCount: graded.correctCount,
        completedAt: 'Just now',
        misconceptionsDetected: graded.misconceptions.map((m) => m.misconception),
        mistakeItems,
        resolvedQuestionPrompts
      });
    }
  };

  submitEvalRef.current = handleSubmitEvaluation;

  useEffect(() => {
    if (
      activePart !== 'evaluation' ||
      !isTakingEvalQuiz ||
      !evalSession ||
      testSubmitted ||
      isGradingEval ||
      isBootingSession
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (!autoSubmitTriggeredRef.current) {
            autoSubmitTriggeredRef.current = true;
            window.setTimeout(() => submitEvalRef.current(), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activePart, isTakingEvalQuiz, evalSession, testSubmitted, isGradingEval, isBootingSession]);

  return (
    <div className="flex-1 py-8 px-6 sm:px-10 max-w-6xl mx-auto w-full space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200/90">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
              Practice &amp; Evaluation Hub
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-xs font-mono text-slate-500 font-semibold">
              {activePart === 'practice'
                ? 'Part 1: Topic Practice Tests'
                : 'Part 2: Formal Evaluation & Lab Exams'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {activePart === 'practice'
              ? 'Topic Practice Tests'
              : 'Formal Evaluation & Lab Exams'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            {activePart === 'practice'
              ? 'Topic-by-topic drill tests to reinforce your understanding during practice.'
              : 'High-stakes milestone examinations and college lab assessments with strict scoring.'}
          </p>
        </div>
      </div>

      {!isInsideTest ? (
        /* =====================================================================
            2. THE 2 ASSESSMENT MODES: PRACTICE & EVALUATION (OVERVIEW SCREEN)
            ===================================================================== */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Box 1: Practice Tests */}
            <div
              onClick={() => {
                setActivePart('practice');
                setSelectedTopicId('F01');
              }}
              className={`p-6 rounded-3xl border-2 transition-all relative flex flex-col justify-between space-y-5 ${
                activePart === 'practice'
                  ? 'bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white border-emerald-500 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400/20'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-emerald-300 shadow-xs cursor-pointer'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border bg-blue-50 text-blue-800 border-blue-200">
                    Part 01 &bull; Drills
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-500">
                    Self-Paced
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    Practice Tests
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Untimed self-practice across all 30 modules. Write your own Conceptual, Output, Debug &amp; C++ Coding answers first, then check the official solution &amp; explanation.
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 font-bold">{LEARNING_NOTES.length} Modules Available</span>
                  <span className="text-blue-700 font-bold">Answer → Explain</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePart('practice');
                    setActiveMode('practice');
                    setPracticeInCatalog(true);
                    setIsInsideTest(true);
                    setUserAnswers({});
                    setTestSubmitted(false);
                  }}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-blue-600/25 transition-all cursor-pointer"
                >
                  <span>Go Inside Practice Drills →</span>
                </button>
              </div>
            </div>

            {/* Box 2: Formal Evaluation & Lab Exams */}
            <div
              onClick={() => {
                setActivePart('evaluation');
              }}
              className={`p-6 rounded-3xl border-2 transition-all relative flex flex-col justify-between space-y-5 ${
                activePart === 'evaluation'
                  ? 'bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white border-emerald-500 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400/20'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-emerald-300 shadow-xs cursor-pointer'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border bg-purple-50 text-purple-800 border-purple-200">
                    Part 02 &bull; Milestone
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-500">
                    Graded &bull; Lab Exams
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    Evaluation Tests
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Agent-guided 75% Live C++17 Coding + 25% Adaptive Quiz &amp; Descriptive assessments across all 31 Concept Map nodes (&ge;80% unlocks downstream modules).
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 font-bold">75% C++17 &bull; 25% Theory</span>
                  <span className="text-purple-700 font-bold">DoubtTrace Agent</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePart('evaluation');
                    setActiveMode('test');
                    setIsTakingEvalQuiz(false);
                    setIsInsideTest(true);
                    setTestSubmitted(false);
                  }}
                  className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-purple-600/25 transition-all cursor-pointer"
                >
                  <span>Go Inside Evaluation Exams →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* =====================================================================
            3. INSIDE TEST VIEW (BREADCRUMB HEADER + QUESTIONS / EXAMS)
            ===================================================================== */
        <div className="space-y-6">
          {/* Breadcrumb Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 flex-wrap">
              {isFormalExamInProgress ? (
                <span className="px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-mono font-bold flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Exam Active &bull; End Test or Submit to Exit</span>
                </span>
              ) : (
                <button
                  onClick={() => {
                    setIsInsideTest(false);
                    setHasConfirmedExamStart(false);
                    setEvalSession(null);
                    setShowTimerStartedBanner(false);
                  }}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Overview</span>
                </button>
              )}
              <div className="h-4 w-px bg-slate-200 hidden sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-black uppercase text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  {activePart === 'practice' ? 'PRACTICE DRILLS' : 'FORMAL EVALUATION'}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {activePart === 'practice'
                    ? practiceInCatalog
                      ? 'Choose Module & Topic'
                      : `${getNoteById(selectedTopicId)?.moduleName || ''} • ${getNoteById(selectedTopicId)?.title || 'Topic Practice'}`
                    : evalSession?.topicName || `${activeTopicMeta.id}: ${activeTopicMeta.title}`}
                </span>
              </div>
            </div>
          </div>

      {/* 3. Main Practice, Evaluation Stage, or Results Screen */}
      {activePart === 'practice' ? (
        <TopicPracticeTest
          initialTopicId={selectedTopicId}
          startInCatalog={practiceInCatalog}
          onTopicChange={(topicId) => setSelectedTopicId(topicId)}
          onViewModeChange={(mode) => setPracticeInCatalog(mode === 'catalog')}
          onNavigateToNote={onNavigateToNote}
          onProceedToEvaluation={() => {
            setActivePart('evaluation');
            setActiveMode('test');
            setIsTakingEvalQuiz(true);
            setHasConfirmedExamStart(false);
            setEvalSession(null);
            setGradeResult(null);
            setTestSubmitted(false);
            setIsInsideTest(true);
          }}
          nodeProgress={nodeProgress}
          onPracticeAttempt={onPracticeAttempt}
          onPracticeFinish={onPracticeFinish}
        />
      ) : activePart === 'evaluation' && !isTakingEvalQuiz ? (
        (() => {
          const evalRows = ALL_EVAL_NODES.map((nodeMeta) => {
            const np = nodeProgress?.[nodeMeta.id];
            const isLocked = np?.accessState === 'locked';
            const canChallenge = Boolean(np?.canChallengeUnlock);
            const isMastered = np?.masteryState === 'mastered';
            const evalScore = np?.evalScore ?? null;
            const disabled = Boolean(isLocked && !canChallenge);
            const timing = estimateEvaluationTimingForNode({
              topicId: nodeMeta.id,
              onboardingProfile,
              solvedProblemIds,
              priorEvalScore: evalScore
            });
            const unresolvedCount = (mistakeVault || []).filter(
              (m) => !m.resolved && m.topicId?.toUpperCase() === nodeMeta.id
            ).length;
            return {
              ...nodeMeta,
              np,
              isLocked,
              canChallenge,
              isMastered,
              evalScore,
              disabled,
              timing,
              unresolvedCount
            };
          });

          const readyRows = evalRows.filter((r) => !r.disabled && !r.isMastered);
          const masteredRows = evalRows.filter((r) => r.isMastered);
          const recommendedRow =
            readyRows.find((r) => r.unresolvedCount > 0 || (r.evalScore !== null && r.evalScore < 80)) ||
            readyRows[0] ||
            evalRows.find((r) => !r.disabled) ||
            evalRows[0];

          const tracks = [
            {
              key: 'foundations',
              title: 'Track 01 · Programming Foundations',
              rows: evalRows.filter((r) => r.id.startsWith('F'))
            },
            {
              key: 'arrays',
              title: 'Track 02 · Arrays & Strings',
              rows: evalRows.filter((r) => r.id.startsWith('A') || r.id === 'STR')
            },
            {
              key: 'linked-lists',
              title: 'Track 03 · Linked Lists',
              rows: evalRows.filter((r) => r.id.startsWith('LL'))
            },
            {
              key: 'stacks',
              title: 'Track 04 · Stacks',
              rows: evalRows.filter((r) => r.id.startsWith('ST') && r.id !== 'STR')
            },
            {
              key: 'queues',
              title: 'Track 05 · Queues',
              rows: evalRows.filter((r) => r.id.startsWith('Q'))
            }
          ];

          const renderExamRow = (row: (typeof evalRows)[number]) => (
            <div
              key={row.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                row.disabled
                  ? 'bg-slate-50/70 border-slate-200/80 opacity-65'
                  : row.canChallenge && row.isLocked
                    ? 'bg-indigo-50/50 border-indigo-200 hover:border-indigo-400'
                    : row.isMastered
                      ? 'bg-emerald-50/35 border-emerald-200 hover:border-emerald-400'
                      : 'bg-white border-slate-200 hover:border-cyan-500 shadow-2xs'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <span
                  className={`shrink-0 w-12 text-center py-1.5 rounded-xl font-mono text-xs font-black ${
                    row.isMastered
                      ? 'bg-emerald-600 text-white'
                      : row.disabled
                        ? 'bg-slate-200 text-slate-600'
                        : 'bg-slate-950 text-white'
                  }`}
                >
                  {row.id}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-black text-slate-900 truncate">{row.title}</h4>
                    {row.canChallenge && row.isLocked && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                        Test-Out Unlock
                      </span>
                    )}
                    {row.isMastered && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Mastered &bull; {row.evalScore}%
                      </span>
                    )}
                    {!row.isMastered && row.evalScore !== null && !row.disabled && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                        Last: {row.evalScore}%
                      </span>
                    )}
                    {row.unresolvedCount > 0 && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
                        {row.unresolvedCount} Vault Gap{row.unresolvedCount > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">
                    {row.disabled
                      ? `Locked — Pass ≥80% on: ${row.np?.missingPrereqsLabel || 'Prerequisites'}`
                      : row.moduleName}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span
                    className={`px-2 py-0.5 rounded font-bold ${
                      row.timing.difficultyMode === 'Complex'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {row.timing.difficultyMode}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold">
                    <Clock className="w-3 h-3 text-slate-500" />
                    {row.timing.timingPolicy.totalMinutes}m
                  </span>
                </div>

                {row.disabled ? (
                  <span className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-mono font-bold inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    Locked
                  </span>
                ) : row.isMastered ? (
                  <span className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-bold inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Completed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => openExamBriefing(row.id)}
                    className="px-4 py-2 rounded-xl text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all bg-slate-950 hover:bg-emerald-600 text-white shadow-xs"
                  >
                    <span>{row.evalScore !== null ? 'Reattempt (<80%)' : 'Enter Exam'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );

          return (
            <div className="space-y-6">
              {/* Full-Width DoubtTrace Agent Examination Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border-2 border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded border border-emerald-400/30">
                    DoubtTrace Evaluation Agent &bull; 6 Tasks Total (75% C++17 Coding + 25% Quiz &amp; Descriptive)
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                    <span className="text-slate-200 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
                      Mastered: {masteredRows.length}/{ALL_EVAL_NODES.length} Nodes
                    </span>
                    <span className="text-emerald-300 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
                      Timed (45m / 100m / 120m) &bull; Pass Gate: &ge;80%
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      Graded Module Examinations (All {ALL_EVAL_NODES.length} Nodes)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                      Every timed exam covers all core concepts using <strong>6 adaptive tasks</strong> (<strong>2 Complementary C++17 Coding Problems [75%] + 3 MCQs [15%] + 1 Descriptive Check [10%]</strong>) built from your <strong>User Progress</strong>, <strong>Concept Map</strong>, <strong>Learning Notes</strong>, and <strong>Question Bank</strong>. The clock starts only after you confirm the briefing.
                    </p>
                  </div>
                  {!recommendedRow.disabled && !recommendedRow.isMastered && (
                    <button
                      type="button"
                      onClick={() => openExamBriefing(recommendedRow.id)}
                      className="shrink-0 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Next Up: {recommendedRow.id} ({recommendedRow.timing.timingPolicy.totalMinutes}m)</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-[11px] font-mono">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-cyan-400 font-bold block">1. Dual Coding Lab</span>
                    <span className="text-slate-300">2 C++17 Problems (35+40 = 75%)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-emerald-400 font-bold block">2. Concept &amp; Bug MCQs</span>
                    <span className="text-slate-300">3 Adaptive MCQs (15%)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-indigo-300 font-bold block">3. Descriptive Check</span>
                    <span className="text-slate-300">1 Rubric Prompt (10%)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-amber-300 font-bold block">4. Tiered Exam Clock</span>
                    <span className="text-slate-300">45m / 100m / 120m Auto-Submit</span>
                  </div>
                </div>
              </div>

              {/* Console View Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'ready' as const, label: `Ready Queue (${readyRows.length})` },
                    { id: 'tracks' as const, label: `Syllabus Tracks (${tracks.length})` },
                    { id: 'mastered' as const, label: `Mastered (${masteredRows.length})` },
                    { id: 'history' as const, label: `Attempt History (${evalHistory.length})` }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setEvalCatalogTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                        evalCatalogTab === tab.id
                          ? 'bg-slate-950 text-white shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  75% C++17 Compiler Judge + 25% Adaptive Theory
                </span>
              </div>

              {/* Active Console View */}
              {evalCatalogTab === 'ready' && (
                <div className="space-y-3">
                  {readyRows.length === 0 ? (
                    <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                      <Award className="w-8 h-8 text-emerald-600 mx-auto" />
                      <h4 className="text-base font-black text-slate-900">All Unlocked Nodes Mastered!</h4>
                      <p className="text-xs text-slate-600">
                        All currently unlocked modules have already passed &ge;80% Mastery. Review past scores under <strong>Attempt History</strong> or study remaining notes.
                      </p>
                    </div>
                  ) : (
                    readyRows.map((row) => renderExamRow(row))
                  )}
                </div>
              )}

              {evalCatalogTab === 'tracks' && (
                <div className="space-y-6">
                  {tracks.map((tr) => {
                    const trMastered = tr.rows.filter((r) => r.isMastered).length;
                    return (
                      <div key={tr.key} className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3 shadow-2xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                          <h4 className="text-sm font-black text-slate-900">{tr.title}</h4>
                          <div className="flex items-center gap-3">
                            <div className="w-28 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full"
                                style={{ width: `${(trMastered / Math.max(1, tr.rows.length)) * 100}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-mono font-bold text-slate-600">
                              {trMastered}/{tr.rows.length} Mastered
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2.5">{tr.rows.map((row) => renderExamRow(row))}</div>
                      </div>
                    );
                  })}
                </div>
              )}

              {evalCatalogTab === 'mastered' && (
                <div className="space-y-3">
                  {masteredRows.length === 0 ? (
                    <div className="p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-2">
                      <ShieldCheck className="w-8 h-8 text-slate-400 mx-auto" />
                      <h4 className="text-sm font-black text-slate-900">No Mastered Evaluations Yet</h4>
                      <p className="text-xs text-slate-500">
                        Pass any timed exam from the <strong>Ready Queue</strong> (&ge;80%) to earn verified mastery.
                      </p>
                    </div>
                  ) : (
                    masteredRows.map((row) => renderExamRow(row))
                  )}
                </div>
              )}

              {evalCatalogTab === 'history' && (
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
                  {evalHistory.length === 0 ? (
                    <div className="text-center py-6 space-y-1.5">
                      <h4 className="text-sm font-black text-slate-900">No Submitted Attempts Yet</h4>
                      <p className="text-xs text-slate-500">
                        Submitted graded evaluations, C++17 solutions, and DoubtTrace reviews will appear here.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2.5">
                        {evalHistory.map((h) => (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() =>
                              setSelectedHistoryEntry((prev) => (prev?.id === h.id ? null : h))
                            }
                            className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                              selectedHistoryEntry?.id === h.id
                                ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                            }`}
                          >
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-2 text-xs font-mono font-bold">
                                <span>{h.topicId}</span>
                                <span>&bull;</span>
                                <span>{h.difficultyMode}</span>
                                <span className={h.passed ? 'text-emerald-500' : 'text-amber-500'}>
                                  {h.scorePercentage}% {h.passed ? 'Passed' : 'Revise'}
                                </span>
                              </div>
                              <div className="text-xs font-bold truncate">
                                {h.agentReview?.codingProblemTitle || h.topicName}
                              </div>
                            </div>
                            <div className="text-[11px] font-mono opacity-80 shrink-0 text-right">
                              <div>Coding {h.codingScore ?? 0}/75 ({h.codingTestsPassed}/{h.codingTestsTotal}) &bull; Quiz {h.quizScore ?? 0}/25</div>
                              <div className="text-[10px] opacity-75">
                                {new Date(h.createdAt).toLocaleString()}
                                {h.agentReview?.durationMinutes ? ` • ${h.agentReview.durationMinutes}m cap` : ''}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      {selectedHistoryEntry && (
                        <div className="mt-3 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-200 pb-2">
                            <div>
                              <strong className="text-sm text-slate-900">
                                {selectedHistoryEntry.topicId}: {selectedHistoryEntry.agentReview?.codingProblemTitle || selectedHistoryEntry.topicName}
                              </strong>
                              <span className="ml-2 px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">
                                {selectedHistoryEntry.difficultyMode}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-slate-500">
                              {new Date(selectedHistoryEntry.createdAt).toLocaleString()}
                            </span>
                          </div>
                          {selectedHistoryEntry.submittedCode && (
                            <div>
                              <strong className="font-mono text-[10px] uppercase text-slate-500 block mb-1">Submitted C++17 Code</strong>
                              <pre className="p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] overflow-x-auto max-h-48">
                                <code>{selectedHistoryEntry.submittedCode}</code>
                              </pre>
                            </div>
                          )}
                          {Array.isArray(selectedHistoryEntry.agentReview?.codingReviewNotes) && (
                            <ul className="list-disc list-inside text-slate-700 space-y-1">
                              {selectedHistoryEntry.agentReview.codingReviewNotes.map((n: string, i: number) => (
                                <li key={i}>{n}</li>
                              ))}
                            </ul>
                          )}
                          {selectedHistoryEntry.agentReview?.descriptiveFeedback && (
                            <p className="text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                              <strong>Descriptive Review ({selectedHistoryEntry.descriptiveScore ?? 0}/10):</strong>{' '}
                              {selectedHistoryEntry.agentReview.descriptiveFeedback}
                            </p>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })()
      ) : isSelectedEvalBlocked ? (
        <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 shadow-md text-center space-y-4 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-black text-slate-900">
            Evaluation Locked: {selectedTopicId}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Pass &ge;80% Graded Evaluation on{' '}
            <strong>{selectedTopicProgress?.missingPrereqsLabel || 'prerequisites'}</strong> before attempting this module.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsTakingEvalQuiz(false);
              setHasConfirmedExamStart(false);
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
          >
            Back to Evaluation Catalog
          </button>
        </div>
      ) : isSelectedEvalMastered ? (
        <div className="bg-white p-8 rounded-3xl border-2 border-emerald-200 shadow-md text-center space-y-4 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <Award className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-black text-slate-900">
            Already Mastered: {selectedTopicId} ({selectedTopicProgress?.evalScore ?? 80}%)
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            You already scored &ge;80% on <strong>{activeTopicMeta.id}: {activeTopicMeta.title}</strong>. No reattempt is needed — proceed to the next unlocked module or view your saved evaluation in <strong>Attempt History</strong>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setEvalCatalogTab('history');
                setIsTakingEvalQuiz(false);
                setHasConfirmedExamStart(false);
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-mono font-bold text-slate-700 cursor-pointer"
            >
              View Attempt History
            </button>
            <button
              type="button"
              onClick={() => {
                setIsTakingEvalQuiz(false);
                setHasConfirmedExamStart(false);
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              Back to Evaluation Catalog
            </button>
          </div>
        </div>
      ) : sessionError ? (
        <div className="bg-white p-8 rounded-3xl border-2 border-rose-200 shadow-md max-w-2xl mx-auto space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-rose-700">
                Agent Authoring Diagnostics
              </span>
              <h3 className="text-lg font-black text-slate-900">
                Evaluation Agent Could Not Generate {selectedTopicId}
              </h3>
            </div>
          </div>
          <p className="text-xs font-mono text-rose-900 bg-rose-50 p-4 rounded-2xl border border-rose-200 leading-relaxed">
            {sessionError}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSessionError(null);
                setHasConfirmedExamStart(false);
                setIsTakingEvalQuiz(false);
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-mono font-bold text-slate-700 cursor-pointer"
            >
              Back to Evaluation Catalog
            </button>
            <button
              type="button"
              onClick={() => launchAgentSession(selectedTopicId)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Agent Authoring</span>
            </button>
          </div>
        </div>
      ) : !hasConfirmedExamStart && !evalSession ? (
        /* FORMAL EXAM BRIEFING GATE (TIMER DOES NOT START UNTIL STUDENT CLICKS START) */
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl max-w-3xl mx-auto overflow-hidden">
          <div className="bg-slate-950 text-white p-6 sm:p-8 border-b border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Timer Paused &bull; Review Instructions Before Starting
              </span>
              <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
                Difficulty: {briefingEstimate.difficultyMode}
              </span>
            </div>
            <h3 className="text-2xl font-black tracking-tight">
              {activeTopicMeta.id}: {activeTopicMeta.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {briefingEstimate.timingPolicy.label} &bull; {activeTopicMeta.moduleName}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid sm:grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800">
                <span className="text-[10px] font-mono uppercase text-slate-400 block">Total Exam Duration</span>
                <span className="text-2xl font-mono font-black text-amber-300">
                  {briefingEstimate.timingPolicy.totalMinutes} min
                </span>
                <span className="text-[11px] font-mono text-slate-300 block mt-0.5">
                  {briefingEstimate.timingPolicy.codingMinutes}m Coding + {briefingEstimate.timingPolicy.theoryMinutes}m Theory
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-200">
                <span className="text-[10px] font-mono uppercase text-cyan-800 block">Part 1 &bull; C++17 Lab</span>
                <span className="text-2xl font-mono font-black text-cyan-950">75%</span>
                <span className="text-[11px] font-mono text-cyan-800 block mt-0.5">
                  Q1 (35 pts) + Q2 (40 pts)
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200">
                <span className="text-[10px] font-mono uppercase text-indigo-800 block">Part 2 &bull; Theory</span>
                <span className="text-2xl font-mono font-black text-indigo-950">25%</span>
                <span className="text-[11px] font-mono text-indigo-800 block mt-0.5">
                  3 MCQs (15) + 1 Descriptive (10)
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700 leading-relaxed">
              <div className="font-mono font-bold text-slate-900 uppercase text-[11px]">
                Examination Timing &amp; Evaluation Rules
              </div>
              <ul className="list-disc list-inside space-y-1.5">
                <li>
                  <strong>When your time starts:</strong> Clicking <strong>Start Timed Evaluation</strong> boots the DoubtTrace Agent to verify your custom C++17 challenges. Your <strong>{briefingEstimate.timingPolicy.totalMinutes}:00 countdown clock starts only after the exam screen opens</strong>.
                </li>
                <li>
                  <strong>Live countdown &amp; auto-submit:</strong> A visible clock and time-remaining bar stay pinned at the top. At <strong>5:00 remaining</strong> it warns in red; at <strong>00:00</strong> your answers submit automatically.
                </li>
                <li>
                  <strong>Passing criteria:</strong> Score <strong>&ge;80% combined</strong> across real C++17 public + hidden test execution, Big-O review, and theory to verify mastery. Mistakes are logged automatically to <strong>My Space &rarr; Mistake Vault</strong>.
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsTakingEvalQuiz(false);
                  setHasConfirmedExamStart(false);
                }}
                className="px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-mono font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Evaluation Catalog</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasConfirmedExamStart(true);
                  launchAgentSession(selectedTopicId);
                }}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Timed Evaluation ({briefingEstimate.timingPolicy.totalMinutes}:00)</span>
              </button>
            </div>
          </div>
        </div>
      ) : isBootingSession || !evalSession ? (
        <div className="bg-white p-10 rounded-3xl border-2 border-slate-200 shadow-md max-w-2xl mx-auto text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
            <Loader2 className="w-7 h-7 animate-spin" />
          </div>
          <h3 className="text-lg font-black text-slate-900">
            DoubtTrace Evaluation Agent Preparing {selectedTopicId}...
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
            Authoring &amp; C++17 compiling 2 adaptive coding challenges + theory questions. Your <strong>{briefingEstimate.timingPolicy.totalMinutes}:00 countdown clock</strong> is paused until preparation completes.
          </p>
        </div>
      ) : !testSubmitted ? (
        <div className="space-y-5 w-full">
          {showTimerStartedBanner && (
            <div className="p-3.5 rounded-2xl bg-emerald-950 text-emerald-100 border-2 border-emerald-500 shadow-md flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
                <span>
                  <strong className="text-white">EXAM TIMER STARTED:</strong>{' '}
                  {evalSession.timingPolicy?.totalMinutes ?? 100}:00 countdown is now running ({evalSession.timingPolicy?.codingMinutes ?? 75}m Coding + {evalSession.timingPolicy?.theoryMinutes ?? 25}m Theory).
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowTimerStartedBanner(false)}
                className="text-[11px] font-bold text-emerald-300 hover:text-white cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {isSelectedTestOutChallenge && (
            <div className="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-300 text-indigo-950 flex items-center gap-3 text-xs font-semibold">
              <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
              <span>
                <strong>Test-Out Challenge ({selectedTopicId}):</strong> Score &ge;80% combined (C++17 Coding 75% + Quiz/Descriptive 25%) to unlock this locked branch.
              </span>
            </div>
          )}

          {/* Top Agent Control & Submit Header Bar */}
          <div className="bg-slate-950 text-white rounded-3xl p-5 sm:p-6 border border-slate-800 shadow-lg space-y-4">
            {/* Live Time Remaining Progress Strip */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="flex items-center gap-1.5 font-bold text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>EXAM TIMER ACTIVE &bull; Elapsed: {formatDurationClock(elapsedSeconds)}</span>
                </span>
                <span className={secondsLeft <= 300 ? 'text-rose-300 font-black' : 'text-amber-300 font-black'}>
                  {formatDurationClock(secondsLeft)} REMAINING / {evalSession.timingPolicy?.totalMinutes ?? 100}:00
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    secondsLeft <= 300 ? 'bg-rose-500' : 'bg-emerald-400'
                  }`}
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(
                        0,
                        (secondsLeft / Math.max(1, (evalSession.timingPolicy?.totalMinutes ?? 100) * 60)) * 100
                      )
                    )}%`
                  }}
                />
              </div>
            </div>
            {/* Top Full-Width Header Metadata */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <Sparkles className="w-3 h-3" />
                    DoubtTrace Agent &bull; Attempt #{evalSession.attemptNumber}
                  </span>
                  <span
                    title={evalSession.difficultyReason}
                    className={`text-[11px] font-mono font-black px-2.5 py-0.5 rounded-full border ${
                      evalSession.difficultyMode === 'Complex'
                        ? 'bg-purple-500/25 text-purple-200 border-purple-400/40'
                        : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                    }`}
                  >
                    Difficulty: {evalSession.difficultyMode}
                  </span>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {evalSession.timingPolicy?.label || 'Standard Level Evaluation'} ({evalSession.timingPolicy?.codingMinutes ?? 75}m Coding + {evalSession.timingPolicy?.theoryMinutes ?? 25}m Theory)
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-black px-2.5 py-0.5 rounded-full border shrink-0 ${
                    secondsLeft <= 300
                      ? 'bg-rose-500/25 text-rose-200 border-rose-400/50 animate-pulse'
                      : 'bg-amber-500/20 text-amber-200 border-amber-400/40'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  <span>
                    {formatDurationClock(secondsLeft)} / {evalSession.timingPolicy?.totalMinutes ?? 100}m
                  </span>
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Agent Focus:</strong> {evalSession.adaptiveFocusNote}
                {evalSession.difficultyReason ? (
                  <span className="text-slate-400 font-mono text-[11px]">
                    {' '} &bull; {evalSession.difficultyReason} &bull;{' '}
                    {evalSession.generatorSource.startsWith('dynamic') ? 'Dynamically Generated' : 'Adaptive Verified Set'}
                  </span>
                ) : null}
              </p>

              {evalSession.groundedContextSummary && (
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                    Notes: {evalSession.groundedContextSummary.noteSectionsUsed.length} sections ({evalSession.groundedContextSummary.completedNotesCount} studied)
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                    Concept Map: {evalSession.groundedContextSummary.conceptMapPrereqs.length} prereqs &rarr; {evalSession.groundedContextSummary.conceptMapUnlocks.length} unlocks
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                    Question Bank: {evalSession.groundedContextSummary.mappedBankProblemsCount} mapped ({evalSession.groundedContextSummary.solvedProblemsCount} solved)
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
                    Mistake Vault: {evalSession.groundedContextSummary.unresolvedMistakesCount} active
                  </span>
                </div>
              )}
            </div>

            {/* Clean Row 2: Section Switcher (Left) + End Test (No Score) & Submit Whole Exam (Right) */}
            <div className="pt-3.5 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEvalSectionTab('coding')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                    evalSectionTab === 'coding'
                      ? 'bg-cyan-500 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Part 1: {evalProblems.length} C++ Problems (75%)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEvalSectionTab('quiz')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                    evalSectionTab === 'quiz'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    Part 2: Quiz + Descriptive (25%) &bull;{' '}
                    {Object.keys(userAnswers).length}/{evalSession.mcqs.length} + {descriptiveAnswer.trim().length >= 12 ? '1/1' : '0/1'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isGradingEval}
                  onClick={() => {
                    setShowPreSubmitConfirm(false);
                    setShowEndTestConfirm((prev) => !prev);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900/80 text-rose-200 border border-rose-500/40 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-all"
                  title="Exit test immediately without calculating marks or saving an attempt"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>End Test</span>
                </button>
                <button
                  type="button"
                  disabled={isGradingEval}
                  onClick={() => {
                    setShowEndTestConfirm(false);
                    setShowPreSubmitConfirm(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer disabled:opacity-60 transition-all"
                  title="Submit both coding problems, MCQs, and descriptive answer for full grading"
                >
                  {isGradingEval ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>{isGradingEval ? 'Grading...' : 'Submit Evaluation'}</span>
                </button>
              </div>
            </div>

            {showEndTestConfirm && (
              <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs space-y-0.5">
                  <div className="font-bold text-rose-200 flex items-center gap-1.5">
                    <LogOut className="w-4 h-4 text-rose-400" />
                    <span>End Test Without Calculating Marks?</span>
                  </div>
                  <p className="text-rose-100/80">
                    Your timer will stop and you will return to the Evaluation Catalog. <strong>No marks will be calculated</strong>, no attempt will be saved, and your mastery &amp; Mistake Vault remain unchanged.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowEndTestConfirm(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                  >
                    Resume Test
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEndTestConfirm(false);
                      setShowPreSubmitConfirm(false);
                      setShowTimerStartedBanner(false);
                      setHasConfirmedExamStart(false);
                      setEvalSession(null);
                      setIsTakingEvalQuiz(false);
                      setTestSubmitted(false);
                      setGradeResult(null);
                      setSecondsLeft(0);
                      setElapsedSeconds(0);
                    }}
                    className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer flex items-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Confirm End Test (No Score)</span>
                  </button>
                </div>
              </div>
            )}

            {showPreSubmitConfirm && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs space-y-0.5">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Pre-Submit HITL Checkpoint — Confirm Final Grading</span>
                  </div>
                  <p className="text-slate-300">
                    {evalProblems.map((p, i) => {
                      const codeVal = codingAnswers[p.id] || '';
                      const edited = codeVal.trim().length > 25 && codeVal.trim() !== (p.starterCode || '').trim();
                      return (
                        <span key={p.id}>
                          Q{i + 1} ({p.weightPoints ?? (i === 0 ? 35 : 40)} pts):{' '}
                          <strong>{edited ? 'Edited' : codeVal.trim().length > 25 ? 'Starter Only' : 'Blank'}</strong> &bull;{' '}
                        </span>
                      );
                    })}
                    MCQs: <strong>{Object.keys(userAnswers).length}/{evalSession.mcqs.length}</strong> answered &bull; Descriptive:{' '}
                    <strong>{descriptiveAnswer.trim().length >= 12 ? 'Written' : 'Blank (0/10)'}</strong> &bull; Elapsed:{' '}
                    <strong>{formatDurationClock(elapsedSeconds)}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowPreSubmitConfirm(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                  >
                    Keep Editing
                  </button>
                  <button
                    type="button"
                    disabled={isGradingEval}
                    onClick={handleSubmitEvaluation}
                    className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Confirm &amp; Grade on C++17 Judge</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {evalSectionTab === 'coding' && activeCodingProblem ? (
            /* PART 1: 75% C++17 CODING LAB (2 COMPLEMENTARY PROBLEMS: Q1=35 PTS + Q2=40 PTS) */
            <div className="space-y-4">
              {evalProblems.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {evalProblems.map((prob, idx) => {
                    const isActive = idx === activeCodingIdx;
                    const probCode = codingAnswers[prob.id] || '';
                    const hasEdited =
                      probCode.trim().length > 25 &&
                      probCode.trim() !== (prob.starterCode || '').trim();
                    const runInfo = publicRunResultsByProb[prob.id];
                    const passedSampleCount = Array.isArray(runInfo?.results)
                      ? runInfo.results.filter((r: any) => r.passed).length
                      : null;
                    return (
                      <button
                        key={prob.id}
                        type="button"
                        onClick={() => {
                          setActiveCodingIdx(idx);
                          setShowCodingHints(false);
                        }}
                        className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isActive
                            ? 'bg-slate-950 text-white border-cyan-500 shadow-md'
                            : 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px] font-mono font-bold">
                            <span className={isActive ? 'text-cyan-400' : 'text-cyan-700'}>
                              Coding Q{idx + 1} &bull; {prob.weightPoints ?? (idx === 0 ? 35 : 40)} pts
                            </span>
                            <span className="opacity-70">({prob.pattern})</span>
                          </div>
                          <div className="text-sm font-black truncate mt-0.5">{prob.title}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0 text-[10px] font-mono">
                          <span
                            className={`px-2 py-0.5 rounded font-bold ${
                              hasEdited
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : isActive
                                  ? 'bg-slate-800 text-slate-300'
                                  : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {hasEdited ? 'Edited' : 'Starter'}
                          </span>
                          {passedSampleCount !== null && (
                            <span className="text-cyan-400 font-bold">
                              Sample: {passedSampleCount}/{runInfo.results.length}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left 5 cols: Active Coding Problem Spec */}
                <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-mono font-black text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded border border-cyan-200">
                      Q{activeCodingIdx + 1}: {activeCodingProblem.id} &bull; {activeCodingProblem.difficulty}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
                      Target: {activeCodingProblem.targetTimeComplexity} / {activeCodingProblem.targetSpaceComplexity}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-slate-900">{activeCodingProblem.title}</h3>
                    <p className="text-[11px] font-mono text-emerald-700 font-bold mt-0.5">
                      Pattern: {activeCodingProblem.pattern} &bull; Weight: {activeCodingProblem.weightPoints ?? (activeCodingIdx === 0 ? 35 : 40)} pts ({activeCodingProblem.correctnessPoints ?? (activeCodingIdx === 0 ? 28 : 32)} Judge + {activeCodingProblem.complexityPoints ?? (activeCodingIdx === 0 ? 7 : 8)} Big-O)
                    </p>
                    {Array.isArray(activeCodingProblem.conceptsCovered) && activeCodingProblem.conceptsCovered.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {activeCodingProblem.conceptsCovered.map((c, ci) => (
                          <span
                            key={ci}
                            className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-200"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                    {activeCodingProblem.problemStatement}
                  </div>

                  <div className="grid grid-cols-1 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                      <strong className="font-mono text-[10px] uppercase text-slate-500 block">Input Format</strong>
                      <span className="text-slate-800 whitespace-pre-line">{activeCodingProblem.inputFormat}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                      <strong className="font-mono text-[10px] uppercase text-slate-500 block">Output Format</strong>
                      <span className="text-slate-800 whitespace-pre-line">{activeCodingProblem.outputFormat}</span>
                    </div>
                  </div>

                  {activeCodingProblem.constraints.length > 0 && (
                    <div className="space-y-1">
                      <strong className="font-mono text-[10px] uppercase text-slate-500 block">Constraints</strong>
                      <ul className="text-xs font-mono text-slate-700 space-y-1 list-disc list-inside">
                        {activeCodingProblem.constraints.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeCodingProblem.publicTestCases.length > 0 && (
                    <div className="space-y-2">
                      <strong className="font-mono text-[10px] uppercase text-slate-500 block">
                        Sample Test Cases (Hidden Tests Verified on Final Submit)
                      </strong>
                      {activeCodingProblem.publicTestCases.map((tc, i) => (
                        <div key={i} className="p-3 rounded-xl bg-slate-900 text-slate-200 font-mono text-[11px] space-y-1">
                          <div><span className="text-slate-400">Input #{i + 1}:</span> <pre className="inline whitespace-pre-wrap">{tc.input}</pre></div>
                          <div><span className="text-emerald-400">Expected:</span> <pre className="inline whitespace-pre-wrap">{tc.expectedOutput}</pre></div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeCodingProblem.hints.length > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowCodingHints((prev) => !prev)}
                        className="text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                        <span>{showCodingHints ? 'Hide Agent Hints' : `View Hints (${activeCodingProblem.hints.length})`}</span>
                      </button>
                      {showCodingHints && (
                        <ul className="mt-2 p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950 space-y-1.5 list-disc list-inside">
                          {activeCodingProblem.hints.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>

                {/* Right 7 cols: C++17 Code Editor & Live Test Runner */}
                <div className="lg:col-span-7 bg-[#18181b] text-zinc-100 rounded-3xl border border-zinc-800 shadow-lg overflow-hidden flex flex-col">
                  <div className="px-5 py-3 bg-[#121214] border-b border-zinc-800 flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <Code2 className="w-4 h-4 text-cyan-400" />
                      <span className="font-bold text-white">q{activeCodingIdx + 1}_solution.cpp</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">C++17 Evaluation Sandbox</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCodingAnswers((prev) => ({
                            ...prev,
                            [activeCodingProblem.id]: activeCodingProblem.starterCode || ''
                          }))
                        }
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                      >
                        Reset Starter
                      </button>
                      <button
                        type="button"
                        disabled={isRunningTests}
                        onClick={handleRunPublicTests}
                        className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-mono font-black flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        {isRunningTests ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                        <span>{isRunningTests ? 'Compiling...' : 'Run Public Tests'}</span>
                      </button>
                    </div>
                  </div>

                  <textarea
                    value={activeCppCode}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCodingAnswers((prev) => ({ ...prev, [activeCodingProblem.id]: val }));
                    }}
                    spellCheck={false}
                    rows={18}
                    aria-label="C++17 Evaluation Code Editor"
                    className="w-full bg-[#18181b] text-emerald-300 font-mono text-xs sm:text-[13px] leading-relaxed p-5 focus:outline-none resize-y border-b border-zinc-800"
                  />

                  {/* Optional Custom Input + Live Execution Output */}
                  <div className="p-4 bg-[#121214] space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                      <input
                        type="text"
                        value={activeCustomInput}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomInputsByProb((prev) => ({ ...prev, [activeCodingProblem.id]: val }));
                        }}
                        placeholder="Optional custom stdin (e.g. 5 2) tested with Run Public Tests..."
                        className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-cyan-500"
                      />
                      {evalProblems.length > 1 && activeCodingIdx === 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCodingIdx(1);
                            setShowCodingHints(false);
                          }}
                          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Next: Coding Q2 (40 pts)</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEvalSectionTab('quiz')}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Proceed to Part 2 (25% Quiz)</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {activePublicRunResult && (
                      <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs font-mono">
                        <div className="flex items-center gap-2 text-zinc-300 font-bold">
                          <Terminal className="w-4 h-4 text-cyan-400" />
                          <span>C++17 Test Console (Q{activeCodingIdx + 1})</span>
                        </div>
                        {activePublicRunResult.unavailable ? (
                          <p className="text-amber-400 text-xs">
                            C++17 execution server is offline in this environment. Ensure `npm run dev` or the remote judge service is running.
                          </p>
                        ) : activePublicRunResult.compilationError || activePublicRunResult.status === 'compilation_error' ? (
                          <pre className="text-rose-300 text-[11px] whitespace-pre-wrap bg-rose-950/50 p-3 rounded-xl border border-rose-800">
                            {activePublicRunResult.compilationError || activePublicRunResult.rawDump || 'Compilation failed.'}
                          </pre>
                        ) : Array.isArray(activePublicRunResult.results) ? (
                          <div className="space-y-2">
                            {activePublicRunResult.results.map((r: any, idx: number) => (
                              <div
                                key={idx}
                                className={`p-2.5 rounded-xl border ${
                                  r.passed
                                    ? 'bg-emerald-950/40 border-emerald-800/70 text-emerald-200'
                                    : 'bg-rose-950/40 border-rose-800/70 text-rose-200'
                                }`}
                              >
                                <div className="flex items-center justify-between font-bold">
                                  <span>{r.isCustom ? `Custom Case` : `Sample Case #${idx + 1}`}: {r.passed ? 'PASSED' : r.status}</span>
                                  <span className="text-[10px] text-zinc-400">{r.executionTimeMs ?? 0}ms</span>
                                </div>
                                <div className="text-[11px] text-zinc-300 mt-1">
                                  Output: <code>{r.actualOutput ?? ''}</code> {r.expectedOutput ? `| Expected: ${r.expectedOutput}` : ''}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* PART 2: 25% ADAPTIVE CONCEPTUAL QUIZ (15 PTS) + DESCRIPTIVE CHECK (10 PTS) */
            <div className="max-w-4xl mx-auto space-y-6 w-full">
              {evalSession.mcqs.map((qItem, idx) => (
                <div key={qItem.id} className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                        MCQ {idx + 1} of {evalSession.mcqs.length} &bull; 5 pts
                      </span>
                      <span className="text-xs font-mono text-slate-500 capitalize font-medium">
                        {qItem.type} check
                      </span>
                    </div>

                    {onToggleSaveQuestion && (() => {
                      const localMatch = fallbackQuestions.find((fq) => fq.question === qItem.question);
                      const isSaved = savedQuestions.some(
                        (sq) => sq.id === qItem.id || sq.question === qItem.question
                      );
                      return (
                        <button
                          type="button"
                          onClick={() =>
                            onToggleSaveQuestion({
                              id: qItem.id,
                              topicId: qItem.topicId,
                              topicName: qItem.topicName,
                              question: qItem.question,
                              codeSnippet: qItem.codeSnippet || undefined,
                              options: qItem.options,
                              correctAnswer: localMatch?.correctAnswer || qItem.options[0] || '',
                              explanation: localMatch?.explanation || qItem.hint,
                              savedAt: new Date().toISOString().split('T')[0]
                            })
                          }
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer ${
                            isSaved
                              ? 'bg-amber-50 border-amber-300 text-amber-800'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current text-amber-500' : ''}`} />
                          <span>{isSaved ? 'Saved in My Space' : 'Save Question'}</span>
                        </button>
                      );
                    })()}
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    {qItem.question}
                  </h4>

                  {qItem.codeSnippet && (
                    <pre className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
                      <code>{qItem.codeSnippet}</code>
                    </pre>
                  )}

                  <div className="space-y-2.5">
                    {qItem.options.map((opt, optIdx) => {
                      const isSelected = userAnswers[qItem.id] === opt;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(qItem.id, opt)}
                          className={`w-full p-3.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-medium transition-all flex items-center gap-3 cursor-pointer ${
                            isSelected
                              ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500/30 text-slate-900 font-bold'
                              : 'border-slate-200 hover:border-slate-300 bg-slate-50/70 text-slate-800'
                          }`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center font-mono text-xs font-bold text-slate-700 shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Short Descriptive Reasoning Check (10 pts) */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-indigo-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200">
                    Descriptive Reasoning Prompt &bull; 10 pts (Agent Rubric Graded)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowDescriptiveHint((p) => !p)}
                    className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 cursor-pointer flex items-center gap-1"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                    <span>{showDescriptiveHint ? 'Hide Hint' : 'Rubric Hint'}</span>
                  </button>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  {evalSession.descriptivePrompt.question}
                </h4>

                {showDescriptiveHint && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <strong>Hint:</strong> {evalSession.descriptivePrompt.hint}
                  </div>
                )}

                <textarea
                  value={descriptiveAnswer}
                  onChange={(e) => setDescriptiveAnswer(e.target.value)}
                  rows={4}
                  placeholder="Write 2–4 crisp engineering sentences explaining Time & Space complexity and edge cases..."
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-xs sm:text-sm text-slate-800"
                />

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setEvalSectionTab('coding')}
                    className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    &larr; Back to C++17 Coding Lab (75%)
                  </button>
                  <button
                    type="button"
                    disabled={isGradingEval}
                    onClick={() => setShowPreSubmitConfirm(true)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-black uppercase tracking-wider cursor-pointer flex items-center gap-2 shadow-md"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Review &amp; Submit Evaluation</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* 4. POST-TEST DOUBTTRACE AGENT REVIEW, 75/25 BREAKDOWN & TRACE SCREEN */
        <div className="bg-white p-6 sm:p-10 rounded-3xl border-2 border-slate-200/90 shadow-xl space-y-8 max-w-5xl mx-auto">
          {gradeResult && (
            <>
              <div className="text-center space-y-3 border-b border-slate-100 pb-6">
                <div
                  className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center border ${
                    gradeResult.passed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                      : 'bg-amber-50 border-amber-200 text-amber-600'
                  }`}
                >
                  <Award className="w-8 h-8" />
                </div>
                <span
                  className={`text-xs font-mono font-bold uppercase tracking-widest ${
                    gradeResult.passed ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {gradeResult.passed ? 'Mastery Verified (>= 80% Unlocked)' : 'Needs Revision (< 80% Threshold)'}
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  Final Evaluation Score:{' '}
                  <span className={gradeResult.passed ? 'text-emerald-600' : 'text-amber-600'}>
                    {gradeResult.scorePercentage}%
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  {gradeResult.topicName} &bull; Graded by DoubtTrace Agent ({gradeResult.agentReview?.reviewSource || gradeResult.gradedBy})
                  {gradeResult.durationMinutes
                    ? ` • Time: ${formatDurationClock(gradeResult.timeTakenSeconds ?? elapsedSeconds)} / ${gradeResult.durationMinutes}m (${gradeResult.assessmentTier || 'Timed'})`
                    : ''}
                </p>
              </div>

              {/* Next-Module Unlock Verdict (Submission Pass >= 80% Check) */}
              {(() => {
                const curId = gradeResult.topicId.toUpperCase();
                const validIds = new Set(ALL_EVAL_NODES.map((n) => n.id));
                const downstreamTargets = Array.from(
                  new Set(
                    LEVEL_RELATIONSHIPS.filter(
                      (r) => r.from === curId && r.unlockRequired && validIds.has(r.to)
                    ).map((r) => r.to)
                  )
                );
                const masteredAfter = new Set(
                  Object.values(nodeProgress || {})
                    .filter((np) => np.masteryState === 'mastered')
                    .map((np) => np.nodeId)
                );
                if (gradeResult.passed) masteredAfter.add(curId);

                const unlockedNext = gradeResult.passed
                  ? downstreamTargets.filter((tid) => arePrereqsSatisfied(tid, masteredAfter))
                  : [];
                const awaitingOtherPrereqs = gradeResult.passed
                  ? downstreamTargets.filter((tid) => !arePrereqsSatisfied(tid, masteredAfter))
                  : [];

                return (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      gradeResult.passed
                        ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50/80 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="space-y-1 text-xs">
                      <div className="font-mono font-black uppercase tracking-wider flex items-center gap-2">
                        {gradeResult.passed ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Progression Check Passed (&ge; 80%)</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 text-amber-700" />
                            <span>Progression Gate Not Cleared (&lt; 80%)</span>
                          </>
                        )}
                      </div>
                      {gradeResult.passed ? (
                        <p className="text-slate-700 leading-relaxed">
                          {unlockedNext.length > 0 ? (
                            <>
                              Unlocked next module(s):{' '}
                              <strong>
                                {unlockedNext.map((id) => `${id} (${NODE_TITLES[id] || id})`).join(', ')}
                              </strong>
                              .
                            </>
                          ) : downstreamTargets.length > 0 ? (
                            <>
                              <strong>{curId}</strong> is now Mastered! Complete remaining prerequisites for{' '}
                              <strong>{awaitingOtherPrereqs.join(', ')}</strong> (
                              {awaitingOtherPrereqs
                                .map((tid) => `${tid}: ${formatMissingPrereqs(tid, masteredAfter)}`)
                                .join('; ')}
                              ).
                            </>
                          ) : (
                            <>Track milestone <strong>{curId}</strong> mastered cleanly!</>
                          )}
                        </p>
                      ) : (
                        <p className="text-slate-700 leading-relaxed">
                          Score <strong>{gradeResult.scorePercentage}%</strong> is below the <strong>80% pass threshold</strong>.{' '}
                          {downstreamTargets.length > 0
                            ? `Next module(s) (${downstreamTargets.join(', ')}) remain locked until you score ≥80% on ${curId}.`
                            : `Retake ${curId} with a fresh Agent set to achieve ≥80% Mastery.`}
                        </p>
                      )}
                    </div>

                    {gradeResult.passed && unlockedNext.length > 0 && (
                      <button
                        type="button"
                        onClick={() => openExamBriefing(unlockedNext[0])}
                        className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <span>Start Next: {unlockedNext[0]}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })()}

              {/* 75% Coding + 25% Quiz/Descriptive Breakdown Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-950 text-white border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase text-cyan-400">Section A &bull; C++17 Coding Lab (75%)</span>
                    <span className="text-lg font-mono font-black text-white">{gradeResult.codingScore} / 75</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Test Correctness</span>
                      <span className="text-white font-bold">
                        {gradeResult.agentReview.codingCorrectnessScore}/60 ({gradeResult.agentReview.testsPassed}/{gradeResult.agentReview.testsTotal} passed)
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Big-O &amp; Code Review</span>
                      <span className="text-emerald-400 font-bold">
                        {gradeResult.agentReview.codingComplexityScore}/15 ({gradeResult.agentReview.analyzedTimeComplexity})
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                    {(gradeResult.agentReview.codingReviewNotes || []).map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase text-indigo-700">Section B &bull; Quiz + Descriptive (25%)</span>
                    <span className="text-lg font-mono font-black text-slate-900">{gradeResult.quizScore} / 25</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Adaptive MCQs</span>
                      <span className="text-slate-900 font-bold">
                        {gradeResult.quizMcqScore}/15 ({gradeResult.correctCount}/{gradeResult.totalQuestions} right)
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Descriptive Rubric</span>
                      <span className="text-indigo-700 font-bold">{gradeResult.descriptiveScore}/10</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                    <strong>Descriptive Feedback:</strong> {gradeResult.agentReview.descriptiveFeedback}
                  </p>
                </div>
              </div>

              {/* Per-Problem Coding Results Breakdown (Q1 = 35 pts, Q2 = 40 pts) */}
              {Array.isArray(gradeResult.codingProblemResults) && gradeResult.codingProblemResults.length > 0 ? (
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold uppercase text-slate-600 block">
                    C++17 Judge Breakdown by Coding Problem (Public + Hidden Suite)
                  </span>
                  <div className="grid md:grid-cols-2 gap-4">
                    {gradeResult.codingProblemResults.map((pr) => (
                      <div key={pr.problemId} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-black text-slate-900">
                            Q{pr.problemIndex}: {pr.title}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded font-mono font-bold ${
                              pr.compileStatus === 'accepted'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {pr.earnedPoints} / {pr.maxPoints} pts
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-600">
                          <span>Tests: <strong>{pr.testsPassed}/{pr.testsTotal}</strong></span>
                          <span>&bull;</span>
                          <span>Big-O: <strong>{pr.analyzedTimeComplexity} / {pr.analyzedSpaceComplexity}</strong></span>
                          <span>&bull;</span>
                          <span>Target: {pr.targetTimeComplexity}</span>
                        </div>
                        {Array.isArray(pr.testCaseResults) && pr.testCaseResults.length > 0 && (
                          <div className="grid grid-cols-2 gap-1.5">
                            {pr.testCaseResults.map((tc: any, idx: number) => (
                              <div
                                key={idx}
                                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-mono flex items-center justify-between ${
                                  tc.passed ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
                                }`}
                              >
                                <span>#{tc.caseNumber} ({tc.isPublic ? 'Pub' : 'Hid'})</span>
                                <strong>{tc.passed ? 'PASS' : 'FAIL'}</strong>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                Array.isArray(gradeResult.agentReview.testCaseResults) && gradeResult.agentReview.testCaseResults.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold uppercase text-slate-600 block">
                      C++17 Judge Execution Results (Public + Hidden Suite)
                    </span>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {gradeResult.agentReview.testCaseResults.map((tc: any, idx: number) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-xl border text-xs font-mono flex items-center justify-between ${
                            tc.passed ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
                          }`}
                        >
                          <span>
                            Case #{tc.caseNumber} ({tc.isPublic ? 'Public' : 'Hidden'}): <strong>{tc.passed ? 'PASSED' : tc.status}</strong>
                          </span>
                          <span className="text-[10px] opacity-75">{tc.executionTimeMs ?? 0}ms</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}

              {/* Saved Submission & Complete Answer Review */}
              <div className="space-y-4 rounded-2xl border border-slate-200 p-5 bg-slate-50/70">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                    Your Saved Submission &amp; Question-by-Question Review ({gradeResult.difficultyMode})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSubmittedCode((p) => !p)}
                    className="px-3 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-mono font-bold cursor-pointer"
                  >
                    {showSubmittedCode ? 'Hide Submitted C++ Code' : 'View Your Submitted C++ Code'}
                  </button>
                </div>

                {showSubmittedCode && (
                  <pre className="p-4 rounded-2xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto max-h-72 border border-slate-800">
                    <code>
                      {gradeResult.agentReview?.submittedCode ||
                        evalProblems
                          .map((p, i) => `// === Q${i + 1}: ${p.title} ===\n${codingAnswers[p.id] || ''}`)
                          .join('\n\n') ||
                        '// No code submitted'}
                    </code>
                  </pre>
                )}

                {Array.isArray(gradeResult.questionReviews) && gradeResult.questionReviews.length > 0 && (
                  <div className="space-y-2.5">
                    {gradeResult.questionReviews.map((qr, idx) => (
                      <div
                        key={qr.id}
                        className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                          qr.isCorrect ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 font-bold">
                          <span className="text-slate-900">MCQ {idx + 1}: {qr.question}</span>
                          <span className={qr.isCorrect ? 'text-emerald-700 shrink-0' : 'text-rose-700 shrink-0'}>
                            {qr.isCorrect ? 'Correct (+5 pts)' : 'Incorrect (0 pts)'}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-slate-700">
                          Your answer: <strong>{qr.userPick}</strong>
                          {!qr.isCorrect && qr.correctAnswer && (
                            <span className="ml-3 text-emerald-800">
                              Correct answer: <strong>{qr.correctAnswer}</strong>
                            </span>
                          )}
                        </div>
                        {qr.explanation && (
                          <p className="text-slate-600">{qr.explanation}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>Descriptive Prompt: {gradeResult.agentReview?.descriptiveQuestion || evalSession?.descriptivePrompt.question}</span>
                    <span className="font-mono text-indigo-700 shrink-0">{gradeResult.descriptiveScore} / 10</span>
                  </div>
                  <p className="text-slate-700 italic">
                    <strong>Your Answer:</strong> {gradeResult.agentReview?.descriptiveAnswer || descriptiveAnswer || 'No response written'}
                  </p>
                  <p className="text-slate-600">
                    <strong>Agent Rubric Review:</strong> {gradeResult.agentReview.descriptiveFeedback}
                  </p>
                </div>
              </div>

              {/* Agent Reasoning Trace (Auditable Tool Calls) */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAgentTrace((p) => !p)}
                  className="w-full px-5 py-3 bg-slate-100 hover:bg-slate-200/70 flex items-center justify-between text-xs font-mono font-bold text-slate-800 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-emerald-600" />
                    DoubtTrace Agent Decision &amp; Tool Execution Trace ({gradeResult.agentTrace.length} Steps)
                  </span>
                  {showAgentTrace ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {showAgentTrace && (
                  <div className="p-4 bg-white space-y-2.5">
                    {gradeResult.agentTrace.map((st) => (
                      <div key={st.step} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-mono font-bold text-slate-900">
                            Step {st.step}: {st.phase}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                            Tool: {st.tool}
                          </span>
                        </div>
                        <p className="text-slate-700">{st.decision}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Diagnosed Gaps & Mistake Vault Sync */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                    DoubtTrace Root-Cause Analysis &amp; Mistake Vault:
                  </span>
                </div>

                {gradeResult.misconceptions.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <h4 className="text-base font-bold text-slate-900">Clean C++17 &amp; Conceptual Execution!</h4>
                    <p className="text-xs text-slate-700 font-medium">
                      Zero coding bugs or quiz misconceptions detected in this evaluation.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {onNavigateTab && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-amber-950">
                          All {gradeResult.misconceptions.length} diagnosed gap(s) saved automatically to <strong>My Space &rarr; Mistake Vault</strong>.
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigateTab('my-space')}
                          className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer"
                        >
                          Open Mistake Vault &rarr;
                        </button>
                      </div>
                    )}
                    {gradeResult.misconceptions.map((dm, idx) => (
                      <div key={idx} className="bg-rose-50/70 p-5 rounded-2xl border border-rose-200 space-y-2.5">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded border border-rose-200 uppercase">
                              Gap: {dm.misconception}
                            </span>
                            <h5 className="text-xs font-bold text-slate-900">{dm.question}</h5>
                          </div>
                          <span className="text-xs font-mono text-rose-700 font-bold">
                            Recorded: <strong className="line-through">{dm.userPick}</strong>
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">{dm.explanation}</p>
                        <div className="pt-2 border-t border-rose-100 flex items-center justify-between text-xs">
                          <span className="text-slate-600 font-mono text-[11px]">
                            Recommended Study: <strong>{dm.noteId} &bull; {dm.section}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigateToNote(dm.noteId)}
                            className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <span>Revisit Note {dm.noteId}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* HITL Dispute Checkpoint */}
              {gradeResult.attemptId && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  {disputeSent ? (
                    <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Dispute note logged to Supabase (`evaluation_attempts.dispute_flag`) for instructor review.
                    </span>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 flex-1">
                        <Flag className="w-4 h-4 text-slate-500 shrink-0" />
                        <input
                          type="text"
                          value={disputeReason}
                          onChange={(e) => setDisputeReason(e.target.value)}
                          placeholder="Disagree with rubric grading? Optional note to flag this attempt..."
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!gradeResult.attemptId) return;
                          const ok = await flagEvaluationDispute(gradeResult.attemptId, disputeReason);
                          if (ok) setDisputeSent(true);
                        }}
                        className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold cursor-pointer shrink-0"
                      >
                        Flag Review (HITL)
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsTakingEvalQuiz(false);
                    setHasConfirmedExamStart(false);
                    setEvalSession(null);
                    setGradeResult(null);
                    setTestSubmitted(false);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-200 px-5 py-3 rounded-2xl text-xs font-bold text-slate-800 flex items-center gap-2 transition-all w-full sm:w-auto justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Evaluation Catalog</span>
                </button>

                {!gradeResult.passed && (
                  <button
                    type="button"
                    onClick={() => {
                      setHasConfirmedExamStart(false);
                      setEvalSession(null);
                      setGradeResult(null);
                      setTestSubmitted(false);
                    }}
                    className="bg-white hover:bg-slate-50 border border-slate-200 shadow-xs px-5 py-3 rounded-2xl text-xs font-bold text-slate-700 flex items-center gap-2 transition-all w-full sm:w-auto justify-center cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reattempt Evaluation (&lt;80%)</span>
                  </button>
                )}

                {onNavigateTab && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('dashboard')}
                    className="w-full sm:w-auto px-7 py-3 rounded-2xl text-xs font-mono font-black uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-500/25 transition-all cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Go to Calibrated Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onNavigateToNote(selectedTopicId === 'STR' ? 'A05' : selectedTopicId)}
                  className="neon-btn-primary px-7 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-all w-full sm:w-auto justify-center cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Review {selectedTopicId} Notes</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
      </div>
    )}

    </div>
  );
};
