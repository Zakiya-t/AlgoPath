import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,

  FileText,
  HelpCircle,
  Lock,
  RotateCcw,
  Send,
  Terminal,
  Wrench,
  XCircle
} from 'lucide-react';
import { LEARNING_NOTES, getNoteById } from '../data/learningNotes';
import { NodeProgressSnapshot } from '../data/conceptMapGraph';
import { LearningNote, ModuleId, PracticeQuestion } from '../types';
import {
  loadTopicPracticeScoped,
  PracticeAttemptRecord,
  saveTopicPracticeScoped,
  ScopedPracticeEntry
} from '../services/userStorage';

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

const evaluatePracticeAnswer = (
  q: PracticeQuestion,
  userAnswer: string
): 'got_it' | 'review' => {
  const trimmed = userAnswer.trim();
  if (!trimmed) return 'review';

  if (q.options) {
    return userAnswer === q.correctAnswer ? 'got_it' : 'review';
  }

  if (q.type === 'predict_output') {
    return normalizeText(trimmed) === normalizeText(q.correctAnswer) ? 'got_it' : 'review';
  }

  if (q.type === 'find_error') {
    const userCodeNorm = normalizeCode(trimmed);
    const refCodeNorm = normalizeCode(q.correctAnswer);
    if (refCodeNorm && userCodeNorm.includes(refCodeNorm)) return 'got_it';

    const keyTokens = extractKeywords(q.correctAnswer);
    if (keyTokens.length === 0) return 'review';
    const userLower = trimmed.toLowerCase();
    const matched = keyTokens.filter((tok) => userLower.includes(tok));
    return matched.length >= Math.ceil(keyTokens.length * 0.65) ? 'got_it' : 'review';
  }

  if (q.type === 'coding') {
    const refSource = q.codeSnippet || q.correctAnswer || '';
    const userCodeNorm = normalizeCode(trimmed);
    const refCodeNorm = normalizeCode(refSource);
    if (!userCodeNorm || userCodeNorm === normalizeCode(CODING_STARTER_TEMPLATE)) {
      return 'review';
    }
    if (refCodeNorm && userCodeNorm === refCodeNorm) return 'got_it';

    // Check essential output / structure markers from the reference solution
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
      return 'got_it';
    }
    return 'review';
  }

  // conceptual / descriptive: keyword coverage against official answer
  if (normalizeText(trimmed) === normalizeText(q.correctAnswer)) return 'got_it';
  const keyTerms = extractKeywords(q.correctAnswer);
  if (keyTerms.length === 0) return 'review';
  const userLower = trimmed.toLowerCase();
  const hitCount = keyTerms.filter((term) => userLower.includes(term)).length;
  const required = Math.max(1, Math.ceil(keyTerms.length * 0.45));
  return hitCount >= required ? 'got_it' : 'review';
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

  const weakCount = useMemo(
    () => allQuestions.filter((q) => progress.ratings[q.id] === 'review').length,
    [allQuestions, progress.ratings]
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

  const handleSubmitAttempt = (q: PracticeQuestion) => {
    const rawAnswer = progress.answers[q.id] || '';
    const verdict = evaluatePracticeAnswer(q, rawAnswer);

    updateProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [q.id]: rawAnswer },
      submitted: { ...prev.submitted, [q.id]: true },
      ratings: { ...prev.ratings, [q.id]: verdict },
      needsFreshDraftOnReenter: false
    }));
  };

  const handleSelectMcqOption = (q: PracticeQuestion, option: string) => {
    const isCorrect = option === q.correctAnswer;
    updateProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [q.id]: option },
      submitted: { ...prev.submitted, [q.id]: true },
      ratings: {
        ...prev.ratings,
        [q.id]: isCorrect ? 'got_it' : 'review'
      },
      needsFreshDraftOnReenter: false
    }));
  };

  const handleRetryQuestion = (questionId: string) => {
    updateProgress((prev) => {
      const nextSubmitted = { ...prev.submitted };
      const nextRatings = { ...prev.ratings };
      delete nextSubmitted[questionId];
      delete nextRatings[questionId];
      return {
        ...prev,
        submitted: nextSubmitted,
        ratings: nextRatings,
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
    const draftRatings = { ...(cur.ratings || {}) };
    const totalQs = allQuestions.length;
    const finishedAttempted = allQuestions.filter((q) => draftSubmitted[q.id]).length;
    const finishedCorrect = allQuestions.filter((q) => draftRatings[q.id] === 'got_it').length;
    const finishedWrong = allQuestions.filter((q) => draftRatings[q.id] === 'review').length;
    const scorePct = totalQs > 0 ? Math.round((finishedCorrect / totalQs) * 100) : 0;
    const nextAttempts = (cur.attempts || 0) + 1;
    const finishedAt = new Date().toISOString();

    const attemptRecord: PracticeAttemptRecord = {
      attemptNumber: nextAttempts,
      attemptedCount: finishedAttempted,
      correctCount: finishedCorrect,
      wrongCount: finishedWrong,
      totalQuestions: totalQs,
      scorePct,
      finishedAt
    };

    const finishedEntry: TopicPracticeProgress = {
      ...cur,
      attempts: nextAttempts,
      publishedSubmitted: draftSubmitted,
      publishedRatings: draftRatings,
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
    setShowSummary(true);
  };

  const handleStartNewAttempt = () => {
    handleResetTopic();
  };

  const gotItCount = allQuestions.filter((q) => progress.ratings[q.id] === 'got_it').length;
  const topicAttempts = progress.attempts || 0;
  const publishedSubmitted = progress.publishedSubmitted || {};
  const publishedRatings = progress.publishedRatings || {};
  const publishedAttemptedCount = allQuestions.filter((q) => publishedSubmitted[q.id]).length;
  const publishedCorrectCount = allQuestions.filter((q) => publishedRatings[q.id] === 'got_it').length;
  const publishedWrongCount = allQuestions.filter((q) => publishedRatings[q.id] === 'review').length;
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
            <span className="text-xs font-mono font-bold text-slate-600">
              Ungraded &bull; Answer First, Then Review Explanation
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
              <span className="mx-2 text-slate-300">|</span>
              Wrong: <strong className="text-rose-600">{weakCount}</strong>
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
              Attempted: <strong className="text-blue-700">{publishedAttemptedCount}/{allQuestions.length}</strong> &bull; Correct:{' '}
              <strong className="text-emerald-700">{publishedCorrectCount}</strong> &bull; Wrong / Needs Retry:{' '}
              <strong className="text-rose-600">{publishedWrongCount}</strong>
            </p>
          </div>

          {progress.attemptHistory && progress.attemptHistory.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-mono font-black uppercase text-slate-600">
                Finished Attempts ({topicAttempts})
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

          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {allQuestions.map((q, idx) => {
              const isSubmitted = Boolean(publishedSubmitted[q.id]);
              const rating = publishedRatings[q.id];
              return (
                <div
                  key={q.id}
                  onClick={() => {
                    updateProgress((prev) => ({ ...prev, needsFreshDraftOnReenter: false }));
                    setTypeFilter('all');
                    setCurrentIdx(idx);
                    setShowSummary(false);
                  }}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-blue-300 bg-slate-50/70 hover:bg-blue-50/40 flex items-center justify-between gap-4 cursor-pointer transition-all"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-500">
                      Q{idx + 1} &bull; {QUESTION_TYPE_META[q.type].label}
                    </span>
                    <p className="text-xs font-bold text-slate-900 truncate">{q.question}</p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase flex-shrink-0 ${rating === 'got_it'
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : rating === 'review'
                          ? 'bg-rose-100 text-rose-900 border border-rose-300'
                          : isSubmitted
                            ? 'bg-blue-100 text-blue-900 border border-blue-300'
                            : 'bg-slate-200 text-slate-600'
                      }`}
                  >
                    {rating === 'got_it'
                      ? 'Correct ✓'
                      : rating === 'review'
                        ? 'Wrong ✗'
                        : isSubmitted
                          ? 'Checked'
                          : 'Not Attempted'}
                  </span>
                </div>
              );
            })}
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
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {filteredItems.map(({ q, num }, idx) => {
                const isCurrent = idx === safeIdx;
                const rating = progress.ratings[q.id];
                const isSub = progress.submitted[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`w-7 h-7 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${isCurrent
                        ? 'bg-blue-600 text-white shadow-xs scale-105'
                        : rating === 'got_it'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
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

              const isAnswerCorrect = progress.ratings[currentQ.id] === 'got_it';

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
                      disabled={isSubmitted}
                      onChange={(e) => handleDraftChange(currentQ.id, e.target.value)}
                      rows={currentQ.type === 'coding' ? 10 : currentQ.type === 'predict_output' ? 2 : 4}
                      placeholder={QUESTION_TYPE_META[currentQ.type].placeholder}
                      spellCheck={false}
                      className={`w-full rounded-2xl border-2 p-4 text-xs sm:text-sm transition-all focus:outline-none ${currentQ.type === 'coding' || currentQ.type === 'predict_output' || currentQ.type === 'find_error'
                          ? 'font-mono bg-slate-950 text-emerald-300 border-slate-700 focus:border-emerald-500'
                          : 'font-sans bg-slate-50 text-slate-900 border-slate-200 focus:border-blue-500 focus:bg-white'
                        } ${isSubmitted ? 'opacity-85' : ''}`}
                    />
                  </div>

                  {!isSubmitted ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={!canSubmit}
                        onClick={() => handleSubmitAttempt(currentQ)}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-extrabold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Answer</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Checked Verdict + Correct Answer + Explanation */}
                      <div
                        className={`p-5 rounded-2xl border-2 space-y-3 ${isAnswerCorrect
                            ? 'bg-emerald-50 border-emerald-400'
                            : 'bg-rose-50/90 border-rose-300'
                          }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 ${isAnswerCorrect ? 'text-emerald-900' : 'text-rose-900'
                              }`}
                          >
                            {isAnswerCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                <span>Correct Answer! ✓</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-rose-600" />
                                <span>Incorrect Answer ✗ — Review Correct Solution</span>
                              </>
                            )}
                          </span>

                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase ${isAnswerCorrect
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600 text-white'
                              }`}
                          >
                            {isAnswerCorrect ? 'Correct' : 'Wrong'}
                          </span>
                        </div>

                        {currentQ.type === 'coding' && currentQ.codeSnippet && (
                          <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
                            <div className="px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[10px] font-mono font-bold text-slate-400 uppercase">
                              Correct C++17 Solution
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
                                  : 'Correct C++17 Solution'
                                : 'Correct Answer'}
                            </span>
                            <pre className="font-mono text-xs font-bold text-emerald-950 whitespace-pre-wrap">
                              {currentQ.correctAnswer}
                            </pre>
                          </div>
                        )}

                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-black uppercase text-slate-600 block">
                            Explanation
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
