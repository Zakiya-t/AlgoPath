import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Code2,
  FileText,
  HelpCircle,
  Loader2,
  Lock,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
  Wrench,
  XCircle
} from 'lucide-react';
import { LEARNING_NOTES, getNoteById } from '../data/learningNotes';
import { NodeProgressSnapshot } from '../data/conceptMapGraph';
import { LearningNote, ModuleId, PracticeQuestion, SavedQuestionItem } from '../types';
import {
  loadTopicPracticeScoped,
  PracticeAiEvaluation,
  PracticeAttemptRecord,
  PracticeVerdict,
  saveTopicPracticeScoped,
  ScopedPracticeEntry
} from '../services/userStorage';
import {
  evaluatePracticeAnswerWithAI,
  PracticeAttemptAnswerItem,
  savePracticeAttemptToDb
} from '../services/questionBankService';

export type TopicPracticeProgress = ScopedPracticeEntry;

const MODULE_GROUPS: { id: ModuleId; label: string }[] = [
  { id: 'foundations', label: 'Foundations (F01–F07)' },
  { id: 'arrays', label: 'Arrays (A01–A06)' },
  { id: 'linked-lists', label: 'Linked Lists (LL01–LL05)' },
  { id: 'stacks', label: 'Stacks (ST01–ST06)' },
  { id: 'queues', label: 'Queues (Q01–Q06)' }
];

const QUESTION_TYPE_META: Record<
  PracticeQuestion['type'],
  { label: string; badgeClass: string; placeholder: string }
> = {
  conceptual: {
    label: 'Conceptual / Descriptive',
    badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    placeholder: 'Write your explanation in your own words before checking...'
  },
  predict_output: {
    label: 'Predict Output',
    badgeClass: 'bg-cyan-50 text-cyan-900 border-cyan-300',
    placeholder: 'Type the exact output this C++ snippet prints...'
  },
  find_error: {
    label: 'Find & Fix Error',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-300',
    placeholder: 'Explain the bug and write the corrected line(s)...'
  },
  coding: {
    label: 'C++ Coding Exercise',
    badgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-300',
    placeholder: 'Write your C++17 solution here...'
  }
};

const CODING_STARTER_TEMPLATE = `#include <iostream>
using namespace std;

int main() {
    // Write your C++ solution here

    return 0;
}`;

const normalizeText = (value: string): string =>
  value
    .trim()
    .replace(/^output\s*:\s*/i, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();

const normalizeCode = (value: string): string =>
  value
    .replace(/\/\/.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, '')
    .toLowerCase();

const STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'it', 'its', 'for',
  'on', 'with', 'that', 'this', 'as', 'be', 'are', 'was', 'were', 'by', 'at',
  'from', 'can', 'will', 'not', 'only', 'gives', 'give', 'valid', 'invalid',
  'difference', 'between', 'answer', 'output', 'fix', 'error', 'correct'
]);

const extractKeywords = (text: string): string[] => {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9_<>+\-*/='".:\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.,:;()]+|[.,:;()]+$/g, ''))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  return Array.from(new Set(tokens));
};

const evaluatePracticeAnswerFallback = (
  q: PracticeQuestion,
  userAnswer: string
): PracticeAiEvaluation => {
  const trimmed = userAnswer.trim();
  if (!trimmed) {
    return {
      verdict: 'incorrect',
      scorePct: 0,
      feedback: 'No answer provided.',
      evaluatedBy: 'offline_fallback'
    };
  }

  if (q.options) {
    const ok = userAnswer === q.correctAnswer;
    return {
      verdict: ok ? 'correct' : 'incorrect',
      scorePct: ok ? 100 : 0,
      feedback: ok ? 'Matches the correct option.' : 'Does not match the expected option.',
      evaluatedBy: 'offline_fallback'
    };
  }

  if (q.type === 'predict_output') {
    const u = normalizeText(trimmed);
    const ref = normalizeText(q.correctAnswer);
    if (u === ref) {
      return {
        verdict: 'correct',
        scorePct: 100,
        feedback: 'Predicted output matches exactly.',
        evaluatedBy: 'offline_fallback'
      };
    }
    const refTokens = extractKeywords(ref);
    const hits = refTokens.filter((t) => u.includes(t)).length;
    if (refTokens.length > 1 && hits >= Math.ceil(refTokens.length * 0.5)) {
      return {
        verdict: 'partial',
        scorePct: 60,
        feedback: 'Partially matched the expected output; check exact values or formatting.',
        whatWasMissing: 'Some expected output tokens or formatting differed.',
        evaluatedBy: 'offline_fallback'
      };
    }
    return {
      verdict: 'incorrect',
      scorePct: 0,
      feedback: 'Predicted output differs from expected trace output.',
      evaluatedBy: 'offline_fallback'
    };
  }

  if (q.type === 'find_error') {
    const userCodeNorm = normalizeCode(trimmed);
    const refCodeNorm = normalizeCode(q.correctAnswer);
    if (refCodeNorm && userCodeNorm.includes(refCodeNorm)) {
      return {
        verdict: 'correct',
        scorePct: 100,
        feedback: 'Bug and corrected code match expected fix.',
        evaluatedBy: 'offline_fallback'
      };
    }

    const keyTokens = extractKeywords(q.correctAnswer);
    const userLower = trimmed.toLowerCase();
    const matched = keyTokens.filter((tok) => userLower.includes(tok));
    if (keyTokens.length > 0 && matched.length >= Math.ceil(keyTokens.length * 0.65)) {
      return {
        verdict: 'correct',
        scorePct: 90,
        feedback: 'Identified the bug and provided key correction details.',
        evaluatedBy: 'offline_fallback'
      };
    }
    if (keyTokens.length > 0 && matched.length >= Math.ceil(keyTokens.length * 0.35)) {
      return {
        verdict: 'partial',
        scorePct: 55,
        feedback: 'Partially identified the bug, but the exact fix or explanation is incomplete.',
        whatWasRight: matched.slice(0, 4).join(', '),
        whatWasMissing: 'Include both why it fails and the exact corrected C++ statement.',
        evaluatedBy: 'offline_fallback'
      };
    }
    return {
      verdict: 'incorrect',
      scorePct: 0,
      feedback: 'Could not verify the bug cause or corrected C++ fix.',
      evaluatedBy: 'offline_fallback'
    };
  }

  if (q.type === 'coding') {
    const refSource = q.codeSnippet || q.correctAnswer || '';
    const userCodeNorm = normalizeCode(trimmed);
    const refCodeNorm = normalizeCode(refSource);
    if (!userCodeNorm || userCodeNorm === normalizeCode(CODING_STARTER_TEMPLATE)) {
      return {
        verdict: 'incorrect',
        scorePct: 0,
        feedback: 'Starter template was not modified.',
        evaluatedBy: 'offline_fallback'
      };
    }
    if (refCodeNorm && userCodeNorm === refCodeNorm) {
      return {
        verdict: 'correct',
        scorePct: 100,
        feedback: 'Solution matches reference implementation.',
        evaluatedBy: 'offline_fallback'
      };
    }

    const hasOutputStmt = /cout|printf|return/.test(trimmed);
    const refLiterals = Array.from(refSource.matchAll(/["']([^"'\n]{2,})["']/g)).map((m) =>
      m[1].toLowerCase().trim()
    );
    const userLower = trimmed.toLowerCase();
    const literalHits = refLiterals.filter((lit) => userLower.includes(lit));
    const hasFloatCastOrDecimal =
      !/static_cast<double>|\.0\b|double\b/.test(refSource) ||
      /static_cast<double>|\d+\.\d+|double\b|float\b/.test(trimmed);

    if (
      hasOutputStmt &&
      hasFloatCastOrDecimal &&
      (refLiterals.length === 0 || literalHits.length >= Math.ceil(refLiterals.length * 0.5))
    ) {
      return {
        verdict: 'correct',
        scorePct: 90,
        feedback: 'Core C++ structure and outputs match the exercise requirements.',
        evaluatedBy: 'offline_fallback'
      };
    }
    if (hasOutputStmt) {
      return {
        verdict: 'partial',
        scorePct: 55,
        feedback: 'Valid C++ output syntax present, but verify logic, edge cases, or types.',
        evaluatedBy: 'offline_fallback'
      };
    }
    return {
      verdict: 'incorrect',
      scorePct: 0,
      feedback: 'Missing required C++ output / computation logic.',
      evaluatedBy: 'offline_fallback'
    };
  }

  // conceptual / descriptive
  if (normalizeText(trimmed) === normalizeText(q.correctAnswer)) {
    return {
      verdict: 'correct',
      scorePct: 100,
      feedback: 'Clear and complete conceptual answer.',
      evaluatedBy: 'offline_fallback'
    };
  }
  const keyTerms = extractKeywords(q.correctAnswer);
  const userLower = trimmed.toLowerCase();
  const matchedTerms = keyTerms.filter((term) => userLower.includes(term));
  const required = Math.max(1, Math.ceil(keyTerms.length * 0.45));
  if (keyTerms.length > 0 && matchedTerms.length >= required) {
    return {
      verdict: 'correct',
      scorePct: 90,
      feedback: 'Covers the expected concept accurately.',
      whatWasRight: matchedTerms.slice(0, 5).join(', '),
      evaluatedBy: 'offline_fallback'
    };
  }
  if (keyTerms.length > 0 && matchedTerms.length >= 1) {
    return {
      verdict: 'partial',
      scorePct: 50,
      feedback: 'Partially right — touches on key idea(s), but misses some details asked in the question.',
      whatWasRight: matchedTerms.slice(0, 4).join(', '),
      whatWasMissing: 'Compare with all parts of the official answer below.',
      evaluatedBy: 'offline_fallback'
    };
  }
  return {
    verdict: 'incorrect',
    scorePct: 0,
    feedback: 'Answer misses the core concept asked in the prompt.',
    evaluatedBy: 'offline_fallback'
  };
};

export const loadTopicPracticeStore = (): Record<string, TopicPracticeProgress> => {
  return loadTopicPracticeScoped();
};

const saveTopicPracticeStore = (store: Record<string, TopicPracticeProgress>) => {
  saveTopicPracticeScoped(store);
};

interface TopicPracticeTestProps {
  initialTopicId?: string;
  startInCatalog?: boolean;
  nodeProgress?: Record<string, NodeProgressSnapshot>;
  savedQuestions?: SavedQuestionItem[];
  onToggleSaveQuestion?: (item: SavedQuestionItem) => void;
  onTopicChange?: (topicId: string) => void;
  onViewModeChange?: (mode: 'catalog' | 'test') => void;
  onNavigateToNote: (noteId: string) => void;
  onProceedToEvaluation: () => void;
  onPracticeAttempt?: (topicId: string, questionId: string, isCorrect: boolean) => void;
  onPracticeFinish?: (topicId: string, entry: TopicPracticeProgress) => void;
}

export const TopicPracticeTest: React.FC<TopicPracticeTestProps> = ({
  initialTopicId = 'F01',
  startInCatalog = false,
  nodeProgress,
  savedQuestions = [],
  onToggleSaveQuestion,
  onTopicChange,
  onViewModeChange,
  onNavigateToNote,
  onProceedToEvaluation,
  onPracticeFinish
}) => {
  const initialNote = useMemo(
    () => getNoteById(initialTopicId) || LEARNING_NOTES[0],
    [initialTopicId]
  );

  const [viewMode, setViewMode] = useState<'catalog' | 'test'>(() =>
    startInCatalog ? 'catalog' : 'test'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialNote.id);
  const [catalogModule, setCatalogModule] = useState<'all' | ModuleId>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | PracticeQuestion['type'] | 'weak'>('all');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [store, setStore] = useState<Record<string, TopicPracticeProgress>>(() =>
    loadTopicPracticeStore()
  );
  const [evaluatingQId, setEvaluatingQId] = useState<string | null>(null);

  useEffect(() => {
    const resolved = getNoteById(initialTopicId);
    if (resolved) {
      setSelectedTopicId(resolved.id);
      setCurrentIdx(0);
      setShowSummary(false);
      setTypeFilter('all');
    }
    const nextMode = startInCatalog ? 'catalog' : 'test';
    setViewMode(nextMode);
    onViewModeChange?.(nextMode);
  }, [initialTopicId, startInCatalog]);

  const activeNote: LearningNote = useMemo(
    () => getNoteById(selectedTopicId) || LEARNING_NOTES[0],
    [selectedTopicId]
  );

  const progress: TopicPracticeProgress = store[activeNote.id] || {
    submitted: {},
    answers: {},
    ratings: {}
  };

  const visibleModuleGroups = useMemo(
    () =>
      MODULE_GROUPS.filter((m) => catalogModule === 'all' || m.id === catalogModule),
    [catalogModule]
  );

  const allQuestions = activeNote.practiceQuestions || [];

  const availableTypes = useMemo(() => {
    const counts: Partial<Record<PracticeQuestion['type'], number>> = {};
    allQuestions.forEach((q) => {
      counts[q.type] = (counts[q.type] || 0) + 1;
    });
    return counts;
  }, [allQuestions]);

  const partialCount = useMemo(
    () => allQuestions.filter((q) => progress.verdicts?.[q.id] === 'partial').length,
    [allQuestions, progress.verdicts]
  );

  const wrongOnlyCount = useMemo(
    () =>
      allQuestions.filter(
        (q) => progress.ratings[q.id] === 'review' && progress.verdicts?.[q.id] !== 'partial'
      ).length,
    [allQuestions, progress.ratings, progress.verdicts]
  );

  const indexedQuestions = useMemo(
    () => allQuestions.map((q, idx) => ({ q, num: idx + 1 })),
    [allQuestions]
  );

  const filteredItems = useMemo(() => {
    if (typeFilter === 'all') return indexedQuestions;
    if (typeFilter === 'weak') {
      return indexedQuestions.filter(({ q }) => progress.ratings[q.id] === 'review');
    }
    return indexedQuestions.filter(({ q }) => q.type === typeFilter);
  }, [indexedQuestions, typeFilter, progress.ratings]);

  const safeIdx = Math.min(currentIdx, Math.max(filteredItems.length - 1, 0));
  const currentItem = filteredItems[safeIdx];
  const currentQ = currentItem?.q;

  const updateProgress = (updater: (prev: TopicPracticeProgress) => TopicPracticeProgress) => {
    setStore((prevStore) => {
      const current = prevStore[activeNote.id] || {
        submitted: {},
        answers: {},
        ratings: {}
      };
      const updated = { ...prevStore, [activeNote.id]: updater(current) };
      saveTopicPracticeStore(updated);
      return updated;
    });
  };

  const handleSelectTopic = (note: LearningNote) => {
    if (nodeProgress?.[note.id]?.accessState === 'locked') return;
    if (store[note.id]?.needsFreshDraftOnReenter) {
      setStore((prevStore) => {
        const cur = prevStore[note.id];
        if (!cur) return prevStore;
        const next: Record<string, TopicPracticeProgress> = {
          ...prevStore,
          [note.id]: {
            ...cur,
            submitted: {},
            answers: {},
            ratings: {},
            verdicts: {},
            aiFeedback: {},
            needsFreshDraftOnReenter: false
          }
        };
        saveTopicPracticeStore(next);
        return next;
      });
    }
    setSelectedTopicId(note.id);
    setCurrentIdx(0);
    setShowSummary(false);
    setTypeFilter('all');
    setViewMode('test');
    onViewModeChange?.('test');
    onTopicChange?.(note.id);
  };

  const handleOpenCatalog = () => {
    setViewMode('catalog');
    onViewModeChange?.('catalog');
  };

  const handleDraftChange = (questionId: string, value: string) => {
    updateProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value }
    }));
  };

  const handleSubmitAttempt = async (q: PracticeQuestion) => {
    const rawAnswer = progress.answers[q.id] || '';
    if (!rawAnswer.trim() || evaluatingQId === q.id) return;

    setEvaluatingQId(q.id);
    try {
      const aiEval = await evaluatePracticeAnswerWithAI({
        topicId: activeNote.id,
        topicTitle: activeNote.title,
        question: q,
        userAnswer: rawAnswer,
        fallbackEvaluate: () => evaluatePracticeAnswerFallback(q, rawAnswer)
      });

      const rating: 'got_it' | 'review' = aiEval.verdict === 'correct' ? 'got_it' : 'review';

      updateProgress((prev) => ({
        ...prev,
        answers: { ...prev.answers, [q.id]: rawAnswer },
        submitted: { ...prev.submitted, [q.id]: true },
        ratings: { ...prev.ratings, [q.id]: rating },
        verdicts: { ...(prev.verdicts || {}), [q.id]: aiEval.verdict },
        aiFeedback: { ...(prev.aiFeedback || {}), [q.id]: aiEval },
        needsFreshDraftOnReenter: false
      }));
    } finally {
      setEvaluatingQId((prevId) => (prevId === q.id ? null : prevId));
    }
  };

  const handleSelectMcqOption = (q: PracticeQuestion, option: string) => {
    const isCorrect = option === q.correctAnswer;
    const verdict: PracticeVerdict = isCorrect ? 'correct' : 'incorrect';
    updateProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [q.id]: option },
      submitted: { ...prev.submitted, [q.id]: true },
      ratings: {
        ...prev.ratings,
        [q.id]: isCorrect ? 'got_it' : 'review'
      },
      verdicts: { ...(prev.verdicts || {}), [q.id]: verdict },
      needsFreshDraftOnReenter: false
    }));
  };

  const handleRetryQuestion = (questionId: string) => {
    updateProgress((prev) => {
      const nextSubmitted = { ...prev.submitted };
      const nextRatings = { ...prev.ratings };
      const nextVerdicts = { ...(prev.verdicts || {}) };
      const nextAiFeedback = { ...(prev.aiFeedback || {}) };
      delete nextSubmitted[questionId];
      delete nextRatings[questionId];
      delete nextVerdicts[questionId];
      delete nextAiFeedback[questionId];
      return {
        ...prev,
        submitted: nextSubmitted,
        ratings: nextRatings,
        verdicts: nextVerdicts,
        aiFeedback: nextAiFeedback,
        needsFreshDraftOnReenter: false
      };
    });
  };

  const handleResetTopic = () => {
    setStore((prevStore) => {
      const cur = prevStore[activeNote.id];
      const next: Record<string, TopicPracticeProgress> = {
        ...prevStore,
        [activeNote.id]: {
          ...(cur || {}),
          submitted: {},
          answers: {},
          ratings: {},
          verdicts: {},
          aiFeedback: {},
          needsFreshDraftOnReenter: false
        }
      };
      saveTopicPracticeStore(next);
      return next;
    });
    setCurrentIdx(0);
    setShowSummary(false);
    setTypeFilter('all');
  };

  const handleFinishPracticeTest = () => {
    const cur = store[activeNote.id] || {
      submitted: {},
      answers: {},
      ratings: {}
    };
    const draftSubmitted = { ...(cur.submitted || {}) };
    const draftAnswers = { ...(cur.answers || {}) };
    const draftRatings = { ...(cur.ratings || {}) };
    const draftVerdicts = { ...(cur.verdicts || {}) };
    const draftAiFeedback = { ...(cur.aiFeedback || {}) };
    const totalQs = allQuestions.length;
    const finishedAttempted = allQuestions.filter((q) => draftSubmitted[q.id]).length;
    const finishedNotAttempted = Math.max(0, totalQs - finishedAttempted);
    const finishedCorrect = allQuestions.filter((q) => draftRatings[q.id] === 'got_it').length;
    const finishedPartial = allQuestions.filter((q) => draftVerdicts[q.id] === 'partial').length;
    const finishedWrong = allQuestions.filter(
      (q) => draftRatings[q.id] === 'review' && draftVerdicts[q.id] !== 'partial'
    ).length;
    const scorePct = totalQs > 0 ? Math.round((finishedCorrect / totalQs) * 100) : 0;
    const nextAttempts = (cur.attempts || 0) + 1;
    const finishedAt = new Date().toISOString();

    const attemptedItems: PracticeAttemptAnswerItem[] = [];
    allQuestions.forEach((q, idx) => {
      if (!draftSubmitted[q.id]) return;
      const rating = draftRatings[q.id];
      const verdict: PracticeVerdict =
        draftVerdicts[q.id] || (rating === 'got_it' ? 'correct' : 'incorrect');
      const aiEval = draftAiFeedback[q.id];
      attemptedItems.push({
        questionId: q.id,
        questionNumber: idx + 1,
        questionType: QUESTION_TYPE_META[q.type].label,
        questionPrompt: q.question,
        userAnswer: draftAnswers[q.id] || '',
        verdict,
        scorePct:
          typeof aiEval?.scorePct === 'number'
            ? aiEval.scorePct
            : verdict === 'correct'
              ? 100
              : verdict === 'partial'
                ? 50
                : 0,
        feedback: aiEval?.feedback || (q.options ? q.explanation : undefined),
        whatWasRight: aiEval?.whatWasRight,
        whatWasMissing: aiEval?.whatWasMissing,
        referenceAnswer: q.correctAnswer,
        evaluatedBy: aiEval?.evaluatedBy || (q.options ? 'mcq_check' : undefined),
        compilerStatus: aiEval?.compilerStatus ?? null
      });
    });

    const attemptRecord: PracticeAttemptRecord = {
      attemptNumber: nextAttempts,
      attemptedCount: finishedAttempted,
      correctCount: finishedCorrect,
      partialCount: finishedPartial,
      wrongCount: finishedWrong,
      totalQuestions: totalQs,
      scorePct,
      finishedAt
    };

    const finishedEntry: TopicPracticeProgress = {
      ...cur,
      attempts: nextAttempts,
      publishedSubmitted: draftSubmitted,
      publishedAnswers: draftAnswers,
      publishedRatings: draftRatings,
      publishedVerdicts: draftVerdicts,
      publishedAiFeedback: draftAiFeedback,
      lastAttemptedCount: finishedAttempted,
      lastCorrectCount: finishedCorrect,
      lastWrongCount: finishedWrong,
      lastScorePct: scorePct,
      lastFinishedAt: finishedAt,
      attemptHistory: [attemptRecord, ...(cur.attemptHistory || [])],
      needsFreshDraftOnReenter: true
    };

    const nextStore = { ...store, [activeNote.id]: finishedEntry };
    setStore(nextStore);
    saveTopicPracticeStore(nextStore);
    onPracticeFinish?.(activeNote.id, finishedEntry);
    void savePracticeAttemptToDb({
      topicId: activeNote.id,
      topicName: activeNote.title,
      attemptNumber: nextAttempts,
      attemptedCount: finishedAttempted,
      notAttemptedCount: finishedNotAttempted,
      correctCount: finishedCorrect,
      partialCount: finishedPartial,
      wrongCount: finishedWrong,
      totalQuestions: totalQs,
      scorePercentage: scorePct,
      attemptedItems,
      finishedAt
    });
    setShowSummary(true);
  };

  const handleStartNewAttempt = () => {
    handleResetTopic();
  };

  const gotItCount = allQuestions.filter((q) => progress.ratings[q.id] === 'got_it').length;
  const topicAttempts = progress.attempts || 0;
  const publishedSubmitted = progress.publishedSubmitted || {};
  const publishedAnswers = progress.publishedAnswers || progress.answers || {};
  const publishedRatings = progress.publishedRatings || {};
  const publishedVerdicts = progress.publishedVerdicts || {};
  const publishedAiFeedback = progress.publishedAiFeedback || progress.aiFeedback || {};
  const publishedAttemptedCount = allQuestions.filter((q) => publishedSubmitted[q.id]).length;
  const publishedNotAttemptedCount = Math.max(0, allQuestions.length - publishedAttemptedCount);
  const publishedCorrectCount = allQuestions.filter((q) => publishedRatings[q.id] === 'got_it').length;
  const publishedPartialCount = allQuestions.filter((q) => publishedVerdicts[q.id] === 'partial').length;
  const publishedWrongCount = allQuestions.filter(
    (q) => publishedRatings[q.id] === 'review' && publishedVerdicts[q.id] !== 'partial'
  ).length;
  const publishedPct =
    allQuestions.length > 0 ? Math.round((publishedCorrectCount / allQuestions.length) * 100) : 0;

  const renderTypeIcon = (type: PracticeQuestion['type']) => {
    if (type === 'predict_output') return <Terminal className="w-3.5 h-3.5" />;
    if (type === 'find_error') return <Wrench className="w-3.5 h-3.5" />;
    if (type === 'coding') return <Code2 className="w-3.5 h-3.5" />;
    return <HelpCircle className="w-3.5 h-3.5" />;
  };

  if (viewMode === 'catalog') {
    return (
      <div className="space-y-6">
        {/* Catalog Header */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 via-white to-emerald-50 border-2 border-blue-200/80">
          <div className="space-y-1">
            <span className="text-[11px] font-mono font-black uppercase px-2.5 py-0.5 rounded-md bg-blue-600 text-white">
              Topic Practice Drills &bull; {LEARNING_NOTES.length} Topics
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 pt-1">
              Choose a Module &amp; Topic to Practice
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Select any topic row below to start focused, distraction-free practice for that topic.
            </p>
          </div>
        </div>

        {/* Module Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCatalogModule('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${catalogModule === 'all'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
          >
            All Modules ({LEARNING_NOTES.length})
          </button>
          {MODULE_GROUPS.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setCatalogModule(mod.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${catalogModule === mod.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
            >
              {mod.label}
            </button>
          ))}
        </div>

        {/* Row-Wise Grouped Curriculum List */}
        <div className="space-y-5">
          {visibleModuleGroups.map((mod) => {
            const notesInModule = LEARNING_NOTES.filter((n) => n.moduleId === mod.id);
            const modTotalQs = notesInModule.reduce(
              (sum, n) => sum + (n.practiceQuestions?.length || 0),
              0
            );
            const modAttempted = notesInModule.reduce((sum, n) => {
              const p = store[n.id];
              if (!p || !(p.attempts && p.attempts > 0) || !p.publishedSubmitted) return sum;
              return sum + (n.practiceQuestions || []).filter((q) => p.publishedSubmitted![q.id]).length;
            }, 0);
            const modPct = modTotalQs > 0 ? Math.round((modAttempted / modTotalQs) * 100) : 0;

            return (
              <div
                key={mod.id}
                className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden shadow-xs"
              >
                {/* Module Group Header Row */}
                <div className="px-5 py-4 bg-slate-50/90 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-mono font-black uppercase">
                      {mod.label.split(' ')[0]}
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-slate-900">
                      {notesInModule[0]?.moduleName || mod.label}
                    </h3>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      &bull; {notesInModule.length} Topics
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-28 h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${modPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-600">
                      {modAttempted}/{modTotalQs} Practiced
                    </span>
                  </div>
                </div>

                {/* Topic Rows */}
                <div className="divide-y divide-slate-100">
                  {notesInModule.map((note) => {
                    const qs = note.practiceQuestions || [];
                    const noteProgress = store[note.id];
                    const topicAttemptsCount = noteProgress?.attempts || 0;
                    const hasFinishedResult = topicAttemptsCount > 0 && Boolean(noteProgress?.publishedSubmitted);
                    const pubSub = hasFinishedResult ? noteProgress!.publishedSubmitted! : {};
                    const pubRate = hasFinishedResult ? noteProgress!.publishedRatings || {} : {};
                    const attempted = hasFinishedResult
                      ? qs.filter((q) => pubSub[q.id]).length
                      : 0;
                    const correct = hasFinishedResult
                      ? qs.filter((q) => pubRate[q.id] === 'got_it').length
                      : 0;
                    const pct = qs.length > 0 ? Math.round((attempted / qs.length) * 100) : 0;
                    const isStarted = hasFinishedResult && attempted > 0;
                    const isCompleted = hasFinishedResult && qs.length > 0 && attempted === qs.length;

                    const isLocked = nodeProgress?.[note.id]?.accessState === 'locked';
                    const missingPrereqs = nodeProgress?.[note.id]?.missingPrereqsLabel;

                    return (
                      <div
                        key={note.id}
                        onClick={() => !isLocked && handleSelectTopic(note)}
                        className={`px-5 py-4 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 ${isLocked
                            ? 'bg-slate-50/70 opacity-75 cursor-not-allowed'
                            : 'hover:bg-blue-50/40 cursor-pointer group'
                          }`}
                      >
                        {/* Left: ID + Title + Breakdown */}
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                          <span
                            className={`px-2.5 py-1 rounded-xl text-xs font-mono font-black flex-shrink-0 border ${isLocked
                                ? 'bg-slate-200 text-slate-500 border-slate-300'
                                : isCompleted
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                  : isStarted
                                    ? 'bg-blue-100 text-blue-900 border-blue-300'
                                    : 'bg-slate-100 text-slate-800 border-slate-200'
                              }`}
                          >
                            {note.id}
                          </span>

                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className={`text-sm font-black truncate transition-colors ${isLocked ? 'text-slate-500' : 'text-slate-900 group-hover:text-blue-700'}`}>
                                {note.title.replace(`${note.id} — `, '')}
                              </h4>
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                                {note.level}
                              </span>
                            </div>
                            <p
                              className={`text-[11px] font-mono font-semibold ${
                                isLocked
                                  ? 'text-slate-500'
                                  : topicAttemptsCount > 0
                                    ? 'text-indigo-700'
                                    : 'text-slate-500'
                              }`}
                            >
                              {isLocked
                                ? `Locked — Pass ≥80% eval on: ${missingPrereqs || 'Prerequisites'}`
                                : `${topicAttemptsCount} ${topicAttemptsCount === 1 ? 'Attempt' : 'Attempts'}`}
                            </p>
                          </div>
                        </div>

                        {/* Right: Published Result + Row Action */}
                        <div className="flex items-center justify-between md:justify-end gap-4 flex-shrink-0">
                          {!isLocked && (
                            <div className="flex items-center gap-2.5">
                              <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden hidden sm:block">
                                <div
                                  className={`h-full rounded-full transition-all ${isCompleted ? 'bg-emerald-500' : 'bg-blue-500'
                                    }`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span
                                className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${isCompleted
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : isStarted
                                      ? 'bg-blue-50 text-blue-800 border-blue-200'
                                      : 'bg-slate-50 text-slate-500 border-slate-200'
                                  }`}
                              >
                                {isStarted ? `${attempted}/${qs.length} • ${correct} ✓` : `0/${qs.length}`}
                              </span>
                            </div>
                          )}

                          <span
                            className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${isLocked
                                ? 'bg-slate-200 text-slate-600 border border-slate-300'
                                : isCompleted
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 group-hover:bg-emerald-600 group-hover:text-white'
                                  : isStarted
                                    ? 'bg-blue-600 text-white shadow-xs group-hover:bg-blue-500'
                                    : 'bg-slate-900 text-white group-hover:bg-blue-600'
                              }`}
                          >
                            {isLocked ? (
                              <>
                                <Lock className="w-3.5 h-3.5" />
                                <span>Locked</span>
                              </>
                            ) : (
                              <>
                                <span>
                                  {topicAttemptsCount > 0 ? 'Retake' : 'Start'}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (nodeProgress?.[activeNote.id]?.accessState === 'locked') {
    const missing = nodeProgress[activeNote.id]?.missingPrereqsLabel;
    return (
      <div className="p-8 rounded-3xl bg-white border-2 border-slate-200 shadow-sm text-center space-y-4 max-w-xl mx-auto my-6">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-black text-slate-900">
          Practice Locked: {activeNote.id} &bull; {activeNote.title.replace(`${activeNote.id} — `, '')}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Pass &ge;80% Graded Evaluation on <strong>{missing || 'required prerequisites'}</strong> first
          {nodeProgress[activeNote.id]?.canChallengeUnlock
            ? ', or pass the ≥80% Test-Out Challenge for this branch.'
            : '.'}
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleOpenCatalog}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
          >
            Back to Practice Topics
          </button>
          {nodeProgress[activeNote.id]?.canChallengeUnlock && (
            <button
              type="button"
              onClick={onProceedToEvaluation}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              Take Test-Out Challenge (&ge;80%)
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Focused Single-Topic Practice Header (No Multi-Topic Switcher Clutter) */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50 via-white to-emerald-50 border-2 border-blue-200/80 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-black uppercase px-2.5 py-0.5 rounded-md bg-emerald-600 text-white">
              {activeNote.moduleName}
            </span>
            <span className="text-[11px] font-mono font-black uppercase px-2.5 py-0.5 rounded-md bg-blue-600 text-white">
              Practice Test &bull; {activeNote.id}
            </span>
            <span className="text-xs font-mono font-bold text-slate-600 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              AI-Evaluated &bull; Accepts Valid Alternatives &amp; Partial Answers
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenCatalog}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Practice Topics</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateToNote(activeNote.id)}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-800 flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Back to {activeNote.id} Notes</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          <h2 className="text-lg sm:text-xl font-black text-slate-900">
            {activeNote.title}
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-mono font-bold text-indigo-800">
              Attempts: <strong>{topicAttempts}</strong>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700">
              Correct: <strong className="text-emerald-700">{gotItCount}</strong>
              {partialCount > 0 && (
                <>
                  <span className="mx-2 text-slate-300">|</span>
                  Partial: <strong className="text-amber-600">{partialCount}</strong>
                </>
              )}
              <span className="mx-2 text-slate-300">|</span>
              Wrong: <strong className="text-rose-600">{wrongOnlyCount}</strong>
            </div>

            <button
              onClick={handleResetTopic}
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
              title="Clear current draft answers (preserves finished attempts)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            {!showSummary && (
              <button
                type="button"
                onClick={handleFinishPracticeTest}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Finish Practice Test</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            setTypeFilter('all');
            setCurrentIdx(0);
            setShowSummary(false);
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${typeFilter === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
        >
          All ({allQuestions.length})
        </button>

        {(Object.keys(availableTypes) as PracticeQuestion['type'][]).map((t) => (
          <button
            key={t}
            onClick={() => {
              setTypeFilter(t);
              setCurrentIdx(0);
              setShowSummary(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${typeFilter === t
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
          >
            {renderTypeIcon(t)}
            <span>
              {t === 'conceptual'
                ? 'Conceptual'
                : t === 'predict_output'
                  ? 'Predict Output'
                  : t === 'find_error'
                    ? 'Find Error'
                    : 'Coding'}{' '}
              ({availableTypes[t]})
            </span>
          </button>
        ))}
      </div>

      {/* Main Stage: Summary or Active Question */}
      {showSummary || !currentQ ? (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl border-2 border-slate-200 shadow-lg space-y-6">
          <div className="text-center space-y-2 border-b border-slate-100 pb-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 mx-auto flex items-center justify-center">
              <FileText className="w-7 h-7" />
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-black uppercase tracking-wider text-blue-700">
                {activeNote.id} Practice Summary
              </span>
              <span className="text-xs font-mono font-black px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                Attempt #{topicAttempts} Completed
              </span>
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              Result Updated: {publishedCorrectCount} / {allQuestions.length} Correct ({publishedPct}%)
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              Attempted: <strong className="text-blue-700">{publishedAttemptedCount}/{allQuestions.length}</strong>{' '}
              &bull; Not Attempted:{' '}
              <strong className="text-slate-600">{publishedNotAttemptedCount}</strong> &bull; Correct:{' '}
              <strong className="text-emerald-700">{publishedCorrectCount}</strong>
              {publishedPartialCount > 0 && (
                <>
                  {' '}
                  &bull; Partially Right:{' '}
                  <strong className="text-amber-600">{publishedPartialCount}</strong>
                </>
              )}{' '}
              &bull; Wrong: <strong className="text-rose-600">{publishedWrongCount}</strong>
            </p>
          </div>

          {progress.attemptHistory && progress.attemptHistory.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-mono font-black uppercase text-slate-600">
                Finished Attempts ({topicAttempts}) &bull; Full History Saved in My Space
              </div>
              <div className="flex flex-wrap gap-2">
                {progress.attemptHistory.slice(0, 6).map((att) => (
                  <div
                    key={att.attemptNumber}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 flex items-center gap-2"
                  >
                    <span className="text-indigo-700">Attempt #{att.attemptNumber}</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-emerald-700">{att.correctCount}/{att.totalQuestions} ({att.scorePct}%)</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3 max-h-[30rem] overflow-y-auto pr-1">
            {(() => {
              const attemptedRows = allQuestions
                .map((q, idx) => ({ q, idx }))
                .filter(({ q }) => Boolean(publishedSubmitted[q.id]));

              if (attemptedRows.length === 0) {
                return (
                  <div className="p-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-center text-xs text-slate-600">
                    No questions were attempted in Attempt #{topicAttempts} ({publishedNotAttemptedCount} not attempted).
                  </div>
                );
              }

              return attemptedRows.map(({ q, idx }) => {
                const rating = publishedRatings[q.id];
                const pVerdict = publishedVerdicts[q.id];
                const userAnswer = publishedAnswers[q.id] || '';
                const aiFeedback = publishedAiFeedback[q.id];
                const isCodeStyle =
                  q.type === 'coding' || q.type === 'find_error' || q.type === 'predict_output';

                return (
                  <div
                    key={q.id}
                    onClick={() => {
                      updateProgress((prev) => ({ ...prev, needsFreshDraftOnReenter: false }));
                      setTypeFilter('all');
                      setCurrentIdx(idx);
                      setShowSummary(false);
                    }}
                    className="p-4 rounded-2xl border border-slate-200 hover:border-blue-300 bg-slate-50/70 hover:bg-blue-50/30 space-y-2.5 cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                          Q{idx + 1} &bull; {QUESTION_TYPE_META[q.type].label}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                          {q.question}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {aiFeedback && typeof aiFeedback.scorePct === 'number' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white text-slate-700 border border-slate-200">
                            {aiFeedback.scorePct}%
                          </span>
                        )}
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase ${rating === 'got_it' || pVerdict === 'correct'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : pVerdict === 'partial'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : 'bg-rose-100 text-rose-900 border border-rose-300'
                            }`}
                        >
                          {rating === 'got_it' || pVerdict === 'correct'
                            ? 'Correct ✓'
                            : pVerdict === 'partial'
                              ? 'Partial ~'
                              : 'Wrong ✗'}
                        </span>
                      </div>
                    </div>

                    {userAnswer && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-black uppercase text-slate-500 block">
                          Your Answer
                        </span>
                        {isCodeStyle && !q.options ? (
                          <pre className="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto max-h-40 whitespace-pre-wrap">
                            <code>{userAnswer}</code>
                          </pre>
                        ) : (
                          <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800 whitespace-pre-wrap">
                            {userAnswer}
                          </div>
                        )}
                      </div>
                    )}

                    {(aiFeedback?.feedback || (rating === 'review' && q.correctAnswer)) && (
                      <div className="p-2.5 rounded-xl bg-white/90 border border-slate-200 text-[11px] text-slate-700 space-y-1">
                        {aiFeedback?.feedback && (
                          <p>
                            <strong className="text-indigo-700 font-mono uppercase text-[10px]">
                              AI Feedback:{' '}
                            </strong>
                            {aiFeedback.feedback}
                          </p>
                        )}
                        {aiFeedback?.whatWasMissing && (
                          <p className="text-amber-800">
                            <strong>To improve:</strong> {aiFeedback.whatWasMissing}
                          </p>
                        )}
                        {!aiFeedback?.feedback && q.correctAnswer && (
                          <p>
                            <strong className="text-emerald-800 font-mono uppercase text-[10px]">
                              Expected:{' '}
                            </strong>
                            {q.correctAnswer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              });
            })()}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  updateProgress((prev) => ({ ...prev, needsFreshDraftOnReenter: false }));
                  setShowSummary(false);
                  setCurrentIdx(0);
                }}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold cursor-pointer"
              >
                Review Questions
              </button>
              <button
                type="button"
                onClick={handleStartNewAttempt}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold cursor-pointer"
              >
                Start New Attempt
              </button>
            </div>

            <button
              onClick={onProceedToEvaluation}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Proceed to Part 03: Formal Evaluation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-md space-y-6">
          {/* Question Navigator Ribbon */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-black text-blue-900 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                Question {currentItem.num} of {allQuestions.length}
              </span>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1.5 ${QUESTION_TYPE_META[currentQ.type].badgeClass
                  }`}
              >
                {renderTypeIcon(currentQ.type)}
                <span>{QUESTION_TYPE_META[currentQ.type].label}</span>
              </span>
              {onToggleSaveQuestion && (() => {
                const isSaved = savedQuestions.some(
                  (sq) => sq.id === currentQ.id || sq.question === currentQ.question
                );
                return (
                  <button
                    type="button"
                    onClick={() =>
                      onToggleSaveQuestion({
                        id: currentQ.id,
                        topicId: activeNote.id,
                        topicName: `${activeNote.id}: ${activeNote.title}`,
                        source: 'practice',
                        question: currentQ.question,
                        codeSnippet: currentQ.codeSnippet || undefined,
                        options: currentQ.options || [],
                        correctAnswer: currentQ.correctAnswer || '',
                        explanation: currentQ.explanation || '',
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
                    <span>{isSaved ? 'Saved' : 'Save Question'}</span>
                  </button>
                );
              })()}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {filteredItems.map(({ q, num }, idx) => {
                const isCurrent = idx === safeIdx;
                const rating = progress.ratings[q.id];
                const qVerdict = progress.verdicts?.[q.id];
                const isSub = progress.submitted[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`w-7 h-7 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${isCurrent
                        ? 'bg-blue-600 text-white shadow-xs scale-105'
                        : rating === 'got_it' || qVerdict === 'correct'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : qVerdict === 'partial'
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : rating === 'review'
                              ? 'bg-rose-100 text-rose-900 border border-rose-300'
                              : isSub
                                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                      }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-relaxed">
              {currentQ.question}
            </h3>

            {/* Show codeSnippet BEFORE answering ONLY for trace/debug questions (never spoil coding solutions!) */}
            {currentQ.codeSnippet && currentQ.type !== 'coding' && (
              <div className="rounded-2xl border-2 border-slate-300 bg-slate-950 overflow-hidden shadow-inner">
                <pre className="p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                  <code>{currentQ.codeSnippet}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Interactive Attempt Input */}
          {currentQ.options ? (
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {currentQ.options.map((opt, optIdx) => {
                const picked = progress.answers[currentQ.id];
                const isSubmitted = Boolean(progress.submitted[currentQ.id]);
                const isThisPicked = picked === opt;
                const isThisCorrect = opt === currentQ.correctAnswer;

                let btnClass =
                  'border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold';
                if (isSubmitted) {
                  if (isThisCorrect) {
                    btnClass =
                      'border-2 border-emerald-500 bg-emerald-100 text-emerald-950 font-black ring-2 ring-emerald-500/25';
                  } else if (isThisPicked) {
                    btnClass =
                      'border-2 border-rose-400 bg-rose-50 text-rose-950 line-through font-bold';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectMcqOption(currentQ, opt)}
                    className={`p-3.5 rounded-2xl text-left text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${btnClass}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center font-mono text-xs font-black text-slate-700 flex-shrink-0">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isSubmitted && isThisCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    )}
                    {isSubmitted && isThisPicked && !isThisCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            (() => {
              const userText =
                progress.answers[currentQ.id] !== undefined
                  ? progress.answers[currentQ.id]
                  : currentQ.type === 'coding'
                    ? CODING_STARTER_TEMPLATE
                    : '';
              const isSubmitted = Boolean(progress.submitted[currentQ.id]);
              const canSubmit =
                currentQ.type === 'coding'
                  ? userText.trim().length > 0 &&
                  userText.trim() !== CODING_STARTER_TEMPLATE.trim()
                  : userText.trim().length > 0;

              const isEvaluating = evaluatingQId === currentQ.id;
              const aiResult = progress.aiFeedback?.[currentQ.id];
              const qVerdict: PracticeVerdict =
                progress.verdicts?.[currentQ.id] ||
                (progress.ratings[currentQ.id] === 'got_it' ? 'correct' : 'incorrect');
              const isAnswerCorrect = qVerdict === 'correct';
              const isAnswerPartial = qVerdict === 'partial';

              return (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold uppercase text-slate-600 block">
                      {currentQ.type === 'coding'
                        ? 'Your C++ Solution'
                        : 'Your Answer'}
                    </label>
                    <textarea
                      value={userText}
                      disabled={isSubmitted || isEvaluating}
                      onChange={(e) => handleDraftChange(currentQ.id, e.target.value)}
                      rows={currentQ.type === 'coding' ? 10 : currentQ.type === 'predict_output' ? 2 : 4}
                      placeholder={QUESTION_TYPE_META[currentQ.type].placeholder}
                      spellCheck={false}
                      className={`w-full rounded-2xl border-2 p-4 text-xs sm:text-sm transition-all focus:outline-none ${currentQ.type === 'coding' || currentQ.type === 'predict_output' || currentQ.type === 'find_error'
                          ? 'font-mono bg-slate-950 text-emerald-300 border-slate-700 focus:border-emerald-500'
                          : 'font-sans bg-slate-50 text-slate-900 border-slate-200 focus:border-blue-500 focus:bg-white'
                        } ${isSubmitted || isEvaluating ? 'opacity-85' : ''}`}
                    />
                  </div>

                  {!isSubmitted ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={!canSubmit || isEvaluating}
                        onClick={() => handleSubmitAttempt(currentQ)}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-extrabold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                      >
                        {isEvaluating ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>AI Evaluating Answer...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Submit &amp; Evaluate with AI</span>
                          </>
                        )}
                      </button>
                      <span className="text-[11px] font-mono text-slate-500">
                        Accepts multiple valid explanations, examples &amp; C++ approaches
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* AI Checked Verdict + Personalized Tutor Feedback + Reference Solution */}
                      <div
                        className={`p-5 rounded-2xl border-2 space-y-3 ${isAnswerCorrect
                            ? 'bg-emerald-50 border-emerald-400'
                            : isAnswerPartial
                              ? 'bg-amber-50 border-amber-400'
                              : 'bg-rose-50/90 border-rose-300'
                          }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 ${isAnswerCorrect
                                ? 'text-emerald-900'
                                : isAnswerPartial
                                  ? 'text-amber-900'
                                  : 'text-rose-900'
                              }`}
                          >
                            {isAnswerCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                <span>Right Answer! ✓</span>
                              </>
                            ) : isAnswerPartial ? (
                              <>
                                <Sparkles className="w-4 h-4 text-amber-600" />
                                <span>Partially Right ~ Refine Missing Parts</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-rose-600" />
                                <span>Wrong Answer ✗ — Review Feedback &amp; Solution</span>
                              </>
                            )}
                          </span>

                          <div className="flex items-center gap-2">
                            {aiResult && typeof aiResult.scorePct === 'number' && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/80 text-slate-800 border border-slate-300">
                                {aiResult.scorePct}% Match
                              </span>
                            )}
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase ${isAnswerCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : isAnswerPartial
                                    ? 'bg-amber-600 text-white'
                                    : 'bg-rose-600 text-white'
                                }`}
                            >
                              {isAnswerCorrect ? 'Right' : isAnswerPartial ? 'Partial' : 'Wrong'}
                            </span>
                          </div>
                        </div>

                        {aiResult && (
                          <div className="p-3.5 rounded-xl bg-white/95 border border-slate-200 space-y-2 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[10px] font-mono font-black uppercase text-indigo-700 flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>
                                  AI Practice Evaluation ({aiResult.evaluatedBy === 'offline_fallback' ? 'Local Heuristic' : aiResult.evaluatedBy})
                                </span>
                              </span>
                              {aiResult.compilerStatus && (
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                                  g++ Check: {aiResult.compilerStatus}
                                </span>
                              )}
                            </div>
                            <p className="text-slate-800 font-medium leading-relaxed">
                              {aiResult.feedback}
                            </p>
                            {aiResult.whatWasRight && (
                              <p className="text-emerald-800 text-[11px] font-mono">
                                <strong>What you got right:</strong> {aiResult.whatWasRight}
                              </p>
                            )}
                            {aiResult.whatWasMissing && (
                              <p className="text-amber-800 text-[11px] font-mono">
                                <strong>Missing / To improve:</strong> {aiResult.whatWasMissing}
                              </p>
                            )}
                          </div>
                        )}

                        {currentQ.type === 'coding' && currentQ.codeSnippet && (
                          <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
                            <div className="px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[10px] font-mono font-bold text-slate-400 uppercase">
                              Sample C++17 Solution
                            </div>
                            <pre className="p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                              <code>{currentQ.codeSnippet}</code>
                            </pre>
                          </div>
                        )}

                        {currentQ.correctAnswer && (
                          <div className="p-3 rounded-xl bg-white border border-emerald-300">
                            <span className="text-[10px] font-mono font-black uppercase text-emerald-800 block mb-1">
                              {currentQ.type === 'coding'
                                ? currentQ.codeSnippet
                                  ? 'Expected Output / Key Result'
                                  : 'Sample C++17 Solution'
                                : 'Sample Reference Answer'}
                            </span>
                            <pre className="font-mono text-xs font-bold text-emerald-950 whitespace-pre-wrap">
                              {currentQ.correctAnswer}
                            </pre>
                          </div>
                        )}

                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-black uppercase text-slate-600 block">
                            Reference Explanation
                          </span>
                          <p className="text-xs sm:text-sm font-sans text-slate-800 leading-relaxed font-medium whitespace-pre-line">
                            {currentQ.explanation}
                          </p>
                        </div>

                        {/* Retry Control */}
                        <div className="pt-3 border-t border-slate-200/80 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleRetryQuestion(currentQ.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-extrabold text-slate-800 cursor-pointer"
                          >
                            Edit &amp; Retry Answer
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          )}

          {/* MCQ Explanation Box */}
          {currentQ.options && progress.submitted[currentQ.id] && (
            <div
              className={`p-4 rounded-2xl border-2 text-xs space-y-2 ${progress.answers[currentQ.id] === currentQ.correctAnswer
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-black uppercase text-[11px]">
                  {progress.answers[currentQ.id] === currentQ.correctAnswer
                    ? 'Correct ✓'
                    : `Expected: ${currentQ.correctAnswer}`}
                </span>
                <button
                  type="button"
                  onClick={() => handleRetryQuestion(currentQ.id)}
                  className="text-xs font-bold underline cursor-pointer"
                >
                  Retry
                </button>
              </div>
              <p className="font-sans text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Footer Prev / Next Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2.5">
              {safeIdx < filteredItems.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="neon-btn-primary px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
