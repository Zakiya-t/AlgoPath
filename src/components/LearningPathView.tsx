import React, { useState, useEffect, useMemo } from 'react';
import { LEARNING_NOTES } from '../data/learningNotes';
import { LearningNote, ModuleId } from '../types';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  Lightbulb,
  Code2,
  ExternalLink,
  XCircle,
  Zap,
  Clock,
  Download,
  Lock
} from 'lucide-react';
import { NodeProgressSnapshot } from '../data/conceptMapGraph';
import { loadTopicPracticeStore } from './TopicPracticeTest';
import { loadCompletedNotes, saveCompletedNotes } from '../services/userStorage';

interface LearningPathViewProps {
  initialNoteId?: string;
  initialConceptId?: string | null;
  noteNavNonce?: number;
  nodeProgress?: Record<string, NodeProgressSnapshot>;
  bookmarkedNoteIds?: string[];
  onToggleBookmarkNote?: (noteId: string) => void;
  onStartEvaluation: (topicId: string, mode?: 'practice' | 'evaluation') => void;
  onNavigateTab?: (tab: any) => void;
  onNoteCompleted?: (noteId: string, isCompleted?: boolean) => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  initialNoteId = 'F01',
  initialConceptId = null,
  noteNavNonce = 0,
  nodeProgress,
  bookmarkedNoteIds,
  onToggleBookmarkNote,
  onStartEvaluation,
  onNavigateTab,
  onNoteCompleted
}) => {
  // Navigation Mode: 'catalog' (all modules overview) or 'reader' (inside a single full note)
  const [viewMode, setViewMode] = useState<'catalog' | 'reader'>(
    noteNavNonce > 0 ? 'reader' : 'catalog'
  );
  const [selectedNoteId, setSelectedNoteId] = useState<string>(initialNoteId);
  const [highlightedConceptId, setHighlightedConceptId] = useState<string | null>(
    initialConceptId
  );
  const [activeCategory, setActiveCategory] = useState<'all' | ModuleId>('all');
  const [localBookmarks, setLocalBookmarks] = useState<Record<string, boolean>>({});
  const bookmarkedNotes = useMemo(() => {
    if (Array.isArray(bookmarkedNoteIds)) {
      const map: Record<string, boolean> = {};
      bookmarkedNoteIds.forEach((id) => {
        map[id] = true;
      });
      return map;
    }
    return localBookmarks;
  }, [bookmarkedNoteIds, localBookmarks]);
  const [completedNotes, setCompletedNotes] = useState<Record<string, boolean>>(() =>
    loadCompletedNotes()
  );
  const [purposeExpanded, setPurposeExpanded] = useState(false);

  // Sync completed notes whenever scoped DB dashboard data hydrates or updates
  useEffect(() => {
    setCompletedNotes(loadCompletedNotes());
  }, [nodeProgress]);

  useEffect(() => {
    if (noteNavNonce > 0) {
      setSelectedNoteId(initialNoteId);
      setHighlightedConceptId(initialConceptId);
      setViewMode('reader');
      setPurposeExpanded(false);
    }
  }, [initialNoteId, initialConceptId, noteNavNonce]);

  const normalizedSelectedId = selectedNoteId === 'D01-A01' ? 'A01' : selectedNoteId;
  const activeNoteIndex = LEARNING_NOTES.findIndex((n) => n.id === normalizedSelectedId);
  const activeNote: LearningNote =
    activeNoteIndex !== -1 ? LEARNING_NOTES[activeNoteIndex] : LEARNING_NOTES[0];

  const targetSectionId = useMemo(() => {
    if (!highlightedConceptId) return null;
    const upper = highlightedConceptId.toUpperCase();
    const byTitle = activeNote.sections.find((sec) =>
      sec.title.toUpperCase().includes(upper)
    );
    if (byTitle) return byTitle.id;
    const lowerSlug = highlightedConceptId.toLowerCase();
    const byId = activeNote.sections.find((sec) =>
      sec.id.toLowerCase().includes(lowerSlug)
    );
    if (byId) return byId.id;
    const byContent = activeNote.sections.find((sec) =>
      sec.content.toUpperCase().includes(upper)
    );
    return byContent ? byContent.id : null;
  }, [activeNote, highlightedConceptId]);

  useEffect(() => {
    if (viewMode !== 'reader') return;
    if (targetSectionId) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`note-section-${targetSectionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    } else if (noteNavNonce > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [viewMode, targetSectionId, noteNavNonce, activeNote.id]);

  const prevNote = activeNoteIndex > 0 ? LEARNING_NOTES[activeNoteIndex - 1] : null;
  const nextNote =
    activeNoteIndex < LEARNING_NOTES.length - 1
      ? LEARNING_NOTES[activeNoteIndex + 1]
      : null;

  const filteredNotes = LEARNING_NOTES.filter((note) => {
    if (activeCategory === 'all') return true;
    return note.moduleId === activeCategory;
  });

  const toggleBookmark = (id: string) => {
    if (onToggleBookmarkNote) {
      onToggleBookmarkNote(id);
    } else {
      setLocalBookmarks((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const toggleComplete = (id: string) => {
    const willBeDone = !completedNotes[id];
    setCompletedNotes((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveCompletedNotes(next);
      return next;
    });
    onNoteCompleted?.(id, willBeDone);
  };

  const handleOpenNote = (noteId: string) => {
    if (nodeProgress?.[noteId]?.accessState === 'locked') return;
    setSelectedNoteId(noteId);
    setHighlightedConceptId(null);
    setViewMode('reader');
    setPurposeExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] text-slate-900 font-sans">

      {/* =====================================================================
          1. VIEW A: CURRICULUM CATALOG & MODULE HUB (When viewMode === 'catalog')
          ===================================================================== */}
      {viewMode === 'catalog' && (
        <div className="flex-1 py-8 px-6 sm:px-10 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in duration-200">

          {/* In-page Header: Title & Category Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  DSA Knowledge Space
                </span>
                <span className="text-slate-300">&bull;</span>
                <span className="text-xs font-mono text-slate-500 font-semibold">
                  Curriculum Modules &amp; C++ Notes
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Curriculum Modules &amp; Complete C++ Notes
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Structured notes with real-world analogies, verified syntax, memory diagrams, and diagnostic checks.
              </p>
            </div>

            {/* Category Filter Tabs (All 5 Modules) */}
            <div className="flex flex-wrap items-center p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold shadow-xs self-start md:self-auto gap-1">
              {[
                { id: 'all' as const, label: `All (${LEARNING_NOTES.length})` },
                { id: 'foundations' as const, label: 'Foundations (F01–F07)' },
                { id: 'arrays' as const, label: 'Arrays (A01–A06)' },
                { id: 'linked-lists' as const, label: 'Linked Lists (LL01–LL05)' },
                { id: 'stacks' as const, label: 'Stacks (ST01–ST06)' },
                { id: 'queues' as const, label: 'Queues (Q01–Q06)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${activeCategory === tab.id
                    ? tab.id === 'all' || tab.id === 'foundations'
                      ? 'bg-white text-emerald-800 shadow-xs font-black'
                      : 'bg-white text-cyan-800 shadow-xs font-black'
                    : 'text-slate-600 hover:text-slate-950'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-emerald-50 via-teal-50/60 to-white p-8 rounded-3xl border-2 border-emerald-300 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600 fill-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-black uppercase tracking-wider text-emerald-800">
                Structured Educational Notes &bull; High-Confidence C++
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Select a Topic to Dive Deep Into Complete Concepts &amp; Dry Runs
            </h2>
            <p className="text-sm text-slate-700 font-semibold max-w-3xl leading-relaxed">
              Each topic contains beginner-friendly explanations, real-world analogies, verified C++17 syntax, memory tables, common mistake dissections, and instant knowledge checks.
            </p>
          </div>

          {/* Grid of Highlighted Module Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => {
              const isDone = completedNotes[note.id];
              const isFundamental = note.category === 'fundamental';
              const isLocked = nodeProgress?.[note.id]?.accessState === 'locked';
              const missingPrereqs = nodeProgress?.[note.id]?.missingPrereqsLabel;

              return (
                <div
                  key={note.id}
                  onClick={() => !isLocked && handleOpenNote(note.id)}
                  className={`transition-all duration-300 ${
                    isLocked
                      ? 'opacity-65 cursor-not-allowed rounded-3xl border-2 border-slate-200 bg-slate-50'
                      : `cursor-pointer group ${isFundamental ? 'lightning-border-emerald' : 'lightning-border-cyan'}`
                  }`}
                >
                  <div className={`${isLocked ? 'bg-transparent' : 'lightning-inner group-hover:scale-[1.01]'} p-6 space-y-4 flex flex-col justify-between h-full transition-transform`}>

                    <div className="space-y-3">
                      {/* Top Pill Row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-mono font-black px-2.5 py-1 rounded-lg border ${
                            isLocked
                              ? 'bg-slate-200 text-slate-600 border-slate-300'
                              : isFundamental
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
                                : 'bg-cyan-100 text-cyan-950 border-cyan-300'
                            }`}>
                            NOTE {note.id}
                          </span>
                          <span className="text-[11px] font-mono text-slate-600 font-bold flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {note.estimatedStudyTime.split(' ')[0]}
                          </span>
                        </div>

                        {isLocked ? (
                          <span className="text-[10px] font-mono font-black bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Lock className="w-3 h-3 text-amber-700" />
                            Locked
                          </span>
                        ) : isDone ? (
                          <span className="text-[10px] font-mono font-black bg-emerald-100 text-emerald-900 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Mastered
                          </span>
                        ) : null}
                      </div>

                      {/* Title & Subtitle */}
                      <div>
                        <h3 className={`text-lg font-black transition-colors ${isLocked ? 'text-slate-600' : 'text-slate-950 group-hover:text-emerald-700'}`}>
                          {note.title}
                        </h3>
                        <p className="text-xs text-slate-700 font-semibold line-clamp-2 mt-1 leading-relaxed">
                          {isLocked
                            ? `Locked — Pass ≥80% evaluation on: ${missingPrereqs || 'Prerequisites'}`
                            : note.subtitle}
                        </p>
                      </div>

                      {/* Key Motto */}
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-800 italic">
                        &ldquo;{note.keyMotto}&rdquo;
                      </div>

                      {/* Concept Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {note.conceptTags.slice(0, 4).map((tag, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action CTA */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black">
                      {isLocked ? (
                        <span className="text-slate-500 flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Complete prerequisites first</span>
                        </span>
                      ) : (
                        <span className="text-emerald-700 group-hover:text-emerald-800 flex items-center gap-1.5">
                          <span>Read Complete Notes</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      )}
                      <span className="text-[10px] font-mono text-slate-500 uppercase">
                        {note.level}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {viewMode === 'reader' && nodeProgress?.[activeNote.id]?.accessState === 'locked' && (
        <div className="flex-1 py-12 px-4 sm:px-10 max-w-2xl mx-auto w-full">
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 text-center space-y-4 shadow-md">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-black text-slate-900">
              {activeNote.id}: {activeNote.title} is Locked
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Pass &ge;80% Graded Evaluation on{' '}
              <strong>{nodeProgress[activeNote.id]?.missingPrereqsLabel || 'prerequisites'}</strong> to unlock these notes
              {nodeProgress[activeNote.id]?.canChallengeUnlock
                ? ', or pass the ≥80% Test-Out Challenge to skip directly into this branch.'
                : '.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setViewMode('catalog')}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Back to All Notes
              </button>
              {nodeProgress[activeNote.id]?.canChallengeUnlock && (
                <button
                  type="button"
                  onClick={() => onStartEvaluation(activeNote.id, 'evaluation')}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  Take Test-Out Challenge (&ge;80%)
                </button>
              )}
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('concept-maps')}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  View Concept Map
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          2. VIEW B: INSIDE THAT NOTE FULL (When viewMode === 'reader')
          ===================================================================== */}
      {viewMode === 'reader' && nodeProgress?.[activeNote.id]?.accessState !== 'locked' && (
        <div className="flex-1 py-8 px-4 sm:px-10 max-w-5xl mx-auto w-full space-y-8 font-sans text-slate-800 animate-in fade-in duration-200">

          {/* Top In-page Action Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
            <button
              onClick={() => setViewMode('catalog')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-emerald-400 font-bold text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer self-start"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-600" />
              <span>Back to All Modules</span>
            </button>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() => toggleBookmark(activeNote.id)}
                className={`p-2.5 rounded-xl border text-xs flex items-center gap-1.5 font-bold transition-all cursor-pointer ${bookmarkedNotes[activeNote.id]
                  ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                title="Save note"
              >
                <Bookmark
                  className={`w-4 h-4 ${bookmarkedNotes[activeNote.id] ? 'fill-current text-amber-500' : 'text-slate-400'
                    }`}
                />
                <span className="hidden sm:inline">
                  {bookmarkedNotes[activeNote.id] ? 'Saved to My Space' : 'Save Note'}
                </span>
              </button>

              {bookmarkedNotes[activeNote.id] && onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('my-space')}
                  className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold cursor-pointer hidden md:inline-flex items-center gap-1"
                  title="Open this saved note in My Space"
                >
                  <span>Go to My Space</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                onClick={() => toggleComplete(activeNote.id)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${completedNotes[activeNote.id]
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {completedNotes[activeNote.id] ? 'Mastered ✓' : 'Mark Done'}
                </span>
              </button>
            </div>
          </div>

          {/* Note Top Metadata Header Card */}
          <div className="lightning-border-emerald">
            <div className="lightning-inner p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 border-slate-200">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-black uppercase tracking-wider text-emerald-950 bg-emerald-100 px-3 py-1 rounded-lg border border-emerald-300">
                      NOTE {activeNote.id}
                    </span>
                    <span className="text-xs font-mono text-slate-600 font-extrabold">
                      {activeNote.moduleName}
                    </span>
                    <span className="text-slate-300">&bull;</span>
                    <span className="text-xs font-mono text-cyan-900 font-black bg-cyan-100 px-2.5 py-1 rounded-lg border border-cyan-300">
                      {activeNote.language}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950 pt-1">
                    {activeNote.title}
                  </h1>
                  <p className="text-sm italic text-slate-700 font-bold">
                    {activeNote.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto flex-shrink-0">
                  {activeNote.pdfDownload && (
                    <a
                      href={`${encodeURI(activeNote.pdfDownload.path)}?download=${encodeURIComponent(activeNote.pdfDownload.filename)}`}
                      download={activeNote.pdfDownload.filename}
                      className="px-4 py-3 rounded-xl bg-white hover:bg-emerald-50 border-2 border-emerald-400 text-emerald-900 text-xs font-extrabold flex items-center gap-2 shadow-xs hover:scale-105 transition-all cursor-pointer"
                      title={`Download ${activeNote.pdfDownload.filename}`}
                    >
                      <Download className="w-4 h-4 text-emerald-700" />
                      <span>Download Handwritten Notes PDF</span>
                    </a>
                  )}
                  <button
                    onClick={() => onStartEvaluation(activeNote.id, 'evaluation')}
                    className="neon-btn-primary px-5 py-3 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md hover:scale-105 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Take Evaluation Test</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Note Specification Details Table */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">
                    Language Standard
                  </span>
                  <span className="font-black text-emerald-800">
                    {activeNote.language}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">
                    Target Level
                  </span>
                  <span className="font-black text-slate-900">{activeNote.level}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">
                    Estimated Study Time
                  </span>
                  <span className="font-black text-slate-900">{activeNote.estimatedStudyTime}</span>
                </div>
                <div
                  className="col-span-2 sm:col-span-1 cursor-pointer group"
                  onClick={() => setPurposeExpanded(p => !p)}
                >
                  <span className="text-[10px] text-slate-500 block uppercase font-bold flex items-center gap-1">
                    Core Purpose
                    <span className="text-emerald-500 text-[9px] font-bold group-hover:underline">
                      {purposeExpanded ? '▲ collapse' : '▼ read more'}
                    </span>
                  </span>
                  <span className={`font-black text-slate-900 block leading-snug transition-all ${purposeExpanded ? '' : 'truncate'}`}>
                    {activeNote.purpose}
                  </span>
                </div>
              </div>

              {/* Key Motto Banner */}
              <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-center font-black text-sm tracking-wide text-emerald-950">
                &ldquo;{activeNote.keyMotto}&rdquo;
              </div>
            </div>
          </div>

          {/* Section 1: Learning Objectives */}
          <section className="space-y-4">
            <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs flex items-center justify-center font-mono font-black">
                1
              </span>
              <span>Learning Objectives</span>
            </h2>
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-3">
              <p className="text-xs text-slate-700 font-bold uppercase font-mono tracking-wider">
                After completing this topic, a learner should be able to:
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                {activeNote.learningObjectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-800 font-bold leading-relaxed">
                      {obj}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: Prerequisites */}
          <section className="space-y-4">
            <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-cyan-100 border border-cyan-300 text-cyan-900 text-xs flex items-center justify-center font-mono font-black">
                2
              </span>
              <span>Prerequisites</span>
            </h2>
            <div className="bg-white p-5 rounded-3xl border-2 border-slate-200 shadow-sm space-y-2">
              {activeNote.prerequisites.map((pre, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-slate-800 font-bold">
                  <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                  <span>{pre}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Introduction */}
          <section className="space-y-4">
            <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-teal-100 border border-teal-300 text-teal-900 text-xs flex items-center justify-center font-mono font-black">
                3
              </span>
              <span>Introduction: What and Why</span>
            </h2>
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-sm space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm font-black text-slate-950">
                  3.1 Conceptual Overview
                </h3>
                <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed whitespace-pre-line">
                  {activeNote.introduction.whatIsIt}
                </p>
              </div>

              {/* Relatable Real-world Analogy */}
              <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex items-start gap-3.5">
                <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider block text-amber-900">
                    Real-World Analogy
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed font-semibold whitespace-pre-line">
                    {activeNote.introduction.analogy}
                  </p>
                </div>
              </div>

              {/* Why needed bullets */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
                  3.3 Why Programs Need This Concept:
                </h4>
                <ul className="space-y-2 pl-2">
                  {activeNote.introduction.whyNeeded.map((why, idx) => (
                    <li key={idx} className="text-xs sm:text-sm flex items-start gap-2.5 text-slate-800 font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
                      <span>{why}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Detailed Concept Sections */}
          {activeNote.sections.map((sec, idx) => {
            const isTargetConcept = targetSectionId === sec.id && Boolean(highlightedConceptId);
            return (
              <section
                key={sec.id}
                id={`note-section-${sec.id}`}
                className={`space-y-4 scroll-mt-6 rounded-3xl transition-all ${
                  isTargetConcept
                    ? 'ring-2 ring-emerald-500 ring-offset-4 ring-offset-[#F8FAFC] p-2 -m-2 bg-emerald-50/40'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs flex items-center justify-center font-mono font-black">
                      {idx + 4}
                    </span>
                    <span>{sec.title}</span>
                  </h2>
                  {isTargetConcept && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-mono font-bold">
                      Mapped Concept: {highlightedConceptId}
                    </span>
                  )}
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-sm space-y-6">
                <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>

                {/* Comparison Table if present */}
                {sec.comparisonTable && (
                  <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
                    <table className="w-full text-left text-xs font-mono border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-950 border-b border-slate-200">
                          {sec.comparisonTable.headers.map((h, i) => (
                            <th key={i} className="p-3.5 font-black uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {sec.comparisonTable.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`p-3.5 font-bold whitespace-pre-line ${cIdx === 0
                                  ? 'text-emerald-900 font-black'
                                  : 'text-slate-800'
                                  }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Dry-Run Table if present */}
                {sec.dryRunTable && (
                  <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
                    <table className="w-full text-left text-xs font-mono border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-950 border-b border-slate-200">
                          {sec.dryRunTable.headers.map((h, i) => (
                            <th key={i} className="p-3.5 font-black uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {sec.dryRunTable.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`p-3.5 font-bold whitespace-pre-line ${cIdx === 0
                                  ? 'text-emerald-900 font-black'
                                  : 'text-slate-800'
                                  }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Code Examples with Syntax Highlighter Block */}
                {sec.codeBlocks && sec.codeBlocks.length > 0 && (
                  <div className="space-y-4 pt-2">
                    {sec.codeBlocks.map((codeBlock, cIdx) => (
                      <div
                        key={cIdx}
                        className="rounded-2xl border-2 border-slate-300 bg-slate-950 overflow-hidden shadow-inner space-y-0"
                      >
                        <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                          <span className="text-emerald-400 font-bold flex items-center gap-2">
                            <Code2 className="w-4 h-4 text-emerald-400" />
                            {codeBlock.caption}
                          </span>
                          <span className="text-[10px] text-slate-400 uppercase">
                            C++17
                          </span>
                        </div>

                        <pre className="p-5 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{codeBlock.code}</code>
                        </pre>

                        {codeBlock.expectedOutput && (
                          <div className="p-3.5 bg-slate-900/90 border-t border-slate-800 text-xs font-mono text-slate-300 flex items-start gap-2">
                            <span className="text-emerald-400 font-black flex-shrink-0">
                              Output:
                            </span>
                            <pre className="text-slate-200 whitespace-pre-wrap leading-relaxed font-mono">{codeBlock.expectedOutput}</pre>
                          </div>
                        )}

                        {codeBlock.explanation && (
                          <div className="p-3 bg-slate-900 border-t border-slate-800 text-xs font-sans text-slate-300 font-medium whitespace-pre-line">
                            <strong>Execution Logic: </strong>
                            {codeBlock.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
            );
          })}

          {/* Common Mistakes Section */}
          {activeNote.commonMistakes && activeNote.commonMistakes.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-rose-100 border border-rose-300 text-rose-900 text-xs flex items-center justify-center font-mono font-black">
                  !
                </span>
                <span>Common Beginner Traps &amp; Anti-Patterns</span>
              </h2>

              <div className="space-y-4">
                {activeNote.commonMistakes.map((mistake, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-rose-50/70 border-2 border-rose-300 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-rose-950 font-black text-xs uppercase font-mono">
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>Pitfall #{idx + 1}: {mistake.mistake}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed whitespace-pre-line">
                      <strong>Why this happens: </strong>
                      {mistake.problem}
                    </p>
                    <div className="p-3 rounded-xl bg-white border border-emerald-300 text-xs font-bold text-emerald-950 flex items-start gap-2 whitespace-pre-line">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Corrected Approach: </strong>{mistake.correction}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* DSA Connection Section */}
          {activeNote.dsaConnection && (
            <section className="space-y-4">
              <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs flex items-center justify-center font-mono font-black">
                  DSA
                </span>
                <span>Direct Connection to Data Structures &amp; Algorithms</span>
              </h2>

              <div className="p-6 sm:p-8 rounded-3xl bg-indigo-50/50 border-2 border-indigo-300 space-y-4">
                <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed whitespace-pre-line">
                  {activeNote.dsaConnection.explanation}
                </p>

                {activeNote.dsaConnection.codeExample && (
                  <div className="rounded-2xl border-2 border-slate-300 bg-slate-950 overflow-hidden shadow-inner">
                    <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                      <span className="text-emerald-400 font-bold flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-emerald-400" />
                        <span>DSA Connection Example</span>
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase">C++17</span>
                    </div>
                    <pre className="p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                      <code>{activeNote.dsaConnection.codeExample}</code>
                    </pre>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {activeNote.dsaConnection.structureUsage.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white border-2 border-indigo-200 space-y-1 shadow-xs"
                    >
                      <h5 className="text-xs font-black text-indigo-950">
                        {item.structure}
                      </h5>
                      <p className="text-xs font-mono text-slate-700 font-bold">
                        {item.usage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Practice Test Launcher Card (Redirects to Evaluation -> Part 02: Practice Drills) */}
          {activeNote.practiceQuestions && activeNote.practiceQuestions.length > 0 && (() => {
            const pQuestions = activeNote.practiceQuestions;
            const counts = {
              conceptual: pQuestions.filter((q) => q.type === 'conceptual').length,
              predict_output: pQuestions.filter((q) => q.type === 'predict_output').length,
              find_error: pQuestions.filter((q) => q.type === 'find_error').length,
              coding: pQuestions.filter((q) => q.type === 'coding').length
            };
            const savedProgress = loadTopicPracticeStore()[activeNote.id];
            const attemptedCount = savedProgress
              ? pQuestions.filter((q) => savedProgress.submitted?.[q.id]).length
              : 0;
            const gotItCount = savedProgress
              ? pQuestions.filter((q) => savedProgress.ratings?.[q.id] === 'got_it').length
              : 0;

            return (
              <section className="space-y-4">
                <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-blue-100 border border-blue-300 text-blue-900 text-xs flex items-center justify-center font-mono font-black">
                    ?
                  </span>
                  <span>Module Practice Test</span>
                </h2>

                <div className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-6 sm:p-8 rounded-3xl border-2 border-blue-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono font-black uppercase px-2.5 py-0.5 rounded-md bg-blue-600 text-white">
                        {pQuestions.length} Practice Questions
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-600">
                        Ungraded &bull; Write Your Answer First → Reveal Explanation
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-slate-950">
                      Ready to practice {activeNote.id} before Graded Evaluation?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium max-w-2xl leading-relaxed">
                      Solve the full {activeNote.id} practice set in the Practice Test workspace—answer conceptual, trace-output, debug, and C++ coding exercises on your own first, then compare with official answers and explanations.
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {counts.conceptual > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700">
                          {counts.conceptual} Conceptual
                        </span>
                      )}
                      {counts.predict_output > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700">
                          {counts.predict_output} Predict Output
                        </span>
                      )}
                      {counts.find_error > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700">
                          {counts.find_error} Find Error
                        </span>
                      )}
                      {counts.coding > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700">
                          {counts.coding} Coding
                        </span>
                      )}
                      {attemptedCount > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 border border-emerald-300 text-xs font-mono font-black text-emerald-900">
                          Progress: {attemptedCount}/{pQuestions.length} Attempted &bull; {gotItCount} Correct ✓
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartEvaluation(activeNote.id, 'practice')}
                    className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2.5 shadow-md hover:scale-105 transition-all flex-shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {attemptedCount > 0
                        ? `Continue ${activeNote.id} Practice Test`
                        : `Start ${activeNote.id} Practice Test`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </section>
            );
          })()}

          {/* Quick Revision Cheatsheet */}
          {activeNote.quickRevision && (
            <section className="space-y-4">
              <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs flex items-center justify-center font-mono font-black">
                  ✓
                </span>
                <span>Quick Revision Cheatsheet</span>
              </h2>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-sm space-y-5">
                <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-950 border-b border-slate-200">
                        <th className="p-3 font-black uppercase">Term / Syntax</th>
                        <th className="p-3 font-black uppercase">Key Rule to Remember</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeNote.quickRevision.terms.map((t, idx) => (
                        <tr
                          key={idx}
                          className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                        >
                          <td className="p-3 font-black text-emerald-900 whitespace-pre-line">
                            {t.term}
                          </td>
                          <td className="p-3 text-slate-800 font-bold whitespace-pre-line">
                            {t.remember}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-800">
                    Critical Rules to Remember:
                  </span>
                  <div className="space-y-1.5">
                    {activeNote.quickRevision.rules.map((rule, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-800 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Section 17: References */}
          {activeNote.furtherLearning && (
            <section className="space-y-4">
              <h2 className="text-xl font-black text-slate-950 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-cyan-100 border border-cyan-300 text-cyan-900 text-xs flex items-center justify-center font-mono font-black">
                  Ref
                </span>
                <span>Verified Documentation References</span>
              </h2>

              <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
                <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-700">
                  Primary References for Technical Verification:
                </span>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {activeNote.furtherLearning.references.map((ref, idx) => (
                    <a
                      key={idx}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl border-2 border-slate-200 hover:border-emerald-500 bg-slate-50 hover:bg-white text-slate-800 hover:text-emerald-900 font-bold text-xs flex items-center justify-between transition-all"
                    >
                      <span className="truncate pr-2">{ref.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 text-emerald-600" />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* =================================================================
              BOTTOM NAVIGATION BAR (Which FR next? Previous / Next / Test)
              ================================================================= */}
          <div className="lightning-border-rainbow">
            <div className="lightning-inner-lg p-7 sm:p-9 space-y-6 bg-gradient-to-r from-emerald-50 via-teal-50 to-white">

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-6 text-center sm:text-left">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-black text-emerald-900 uppercase tracking-widest bg-emerald-100/70 px-2.5 py-0.5 rounded border border-emerald-300">
                    Topic {activeNote.id} Completed
                  </span>
                  <h3 className="text-xl font-black text-slate-950 pt-1">
                    What would you like to explore next?
                  </h3>
                  <p className="text-xs text-slate-700 font-bold">
                    You can advance to the next note, return to the full module catalog, or evaluate your understanding.
                  </p>
                </div>

                <button
                  onClick={() => onStartEvaluation(activeNote.id, 'evaluation')}
                  className="neon-btn-primary px-6 py-3 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md hover:scale-105 transition-all flex-shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Take Evaluation Test</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                {prevNote ? (
                  <button
                    onClick={() => handleOpenNote(prevNote.id)}
                    className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-extrabold flex items-center gap-2 shadow-xs transition-all"
                  >
                    <ArrowLeft className="w-4 h-4 text-emerald-600" />
                    <span>&larr; Previous: Note {prevNote.id}</span>
                  </button>
                ) : (
                  <div></div>
                )}

                <button
                  onClick={() => {
                    setViewMode('catalog');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-900 text-xs font-black transition-all"
                >
                  <span>View All Modules Catalog</span>
                </button>

                {nextNote ? (
                  <button
                    onClick={() => handleOpenNote(nextNote.id)}
                    className="neon-btn-primary px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-all hover:scale-105"
                  >
                    <span>Next: Note {nextNote.id} ({nextNote.title.split(' ')[0]})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div></div>
                )}
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
};
