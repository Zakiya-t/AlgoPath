import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  Search,
  Lightbulb,
  FileText,
  RotateCcw,
  X,
  Award,
  ChevronDown,
  ChevronUp,
  Code2,
  History,
  Loader2,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { PersonalNote, MistakeVaultItem, SavedQuestionItem, NavigationTab } from '../types';
import { LEARNING_NOTES } from '../data/learningNotes';
import {
  EvaluationHistoryEntry,
  fetchEvaluationAttemptHistory,
  fetchPracticeAttemptHistory,
  PracticeHistoryEntry
} from '../services/questionBankService';

interface MySpaceViewProps {
  onNavigateToNote: (noteId: string) => void;
  onStartEvaluation: (topicId: string) => void;
  onNavigateTab?: (tab: NavigationTab) => void;
  initialNotes?: PersonalNote[];
  initialMistakes?: MistakeVaultItem[];
  initialSavedQuestions?: SavedQuestionItem[];
  bookmarkedNoteIds?: string[];
  onToggleBookmarkNote?: (noteId: string) => void;
  onSaveMySpace?: (patch: {
    personalNotes?: PersonalNote[];
    mistakeVault?: MistakeVaultItem[];
    savedQuestions?: SavedQuestionItem[];
  }) => void;
}

export const MySpaceView: React.FC<MySpaceViewProps> = ({
  onNavigateToNote,
  onStartEvaluation,
  onNavigateTab,
  initialNotes,
  initialMistakes,
  initialSavedQuestions,
  bookmarkedNoteIds = [],
  onToggleBookmarkNote,
  onSaveMySpace
}) => {
  const [activeTab, setActiveTab] = useState<'notes' | 'mistakes' | 'saved' | 'bookmarks' | 'attempts'>('notes');
  const [notes, setNotes] = useState<PersonalNote[]>([]);
  const [mistakes, setMistakes] = useState<MistakeVaultItem[]>([]);
  const [savedQuestions, setSavedQuestions] = useState<SavedQuestionItem[]>([]);

  // Practice & Graded Evaluation Attempt Archives (on-demand from dedicated Supabase tables)
  const [attemptCategory, setAttemptCategory] = useState<'practice' | 'evaluation'>('practice');
  const [attemptTopicFilter, setAttemptTopicFilter] = useState<string>('all');
  const [practiceHistory, setPracticeHistory] = useState<PracticeHistoryEntry[]>([]);
  const [evaluationHistory, setEvaluationHistory] = useState<EvaluationHistoryEntry[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);
  const [expandedPracticeIds, setExpandedPracticeIds] = useState<Record<string, boolean>>({});
  const [expandedEvalIds, setExpandedEvalIds] = useState<Record<string, boolean>>({});

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicFilter, setSelectedTopicFilter] = useState('all');
  const [mistakeFilter, setMistakeFilter] = useState<'all' | 'unresolved' | 'resolved'>('all');

  // Interactive Quiz state in Saved Questions tab
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizChecked, setQuizChecked] = useState<Record<string, boolean>>({});

  // Note creation drawer/modal
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTopicId, setNewTopicId] = useState('F01');
  const [newContent, setNewContent] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newTags, setNewTags] = useState('Gotcha, C++');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Hydrate personal workspace directly from DB-backed props (zero dummy fallbacks)
  useEffect(() => {
    setNotes(Array.isArray(initialNotes) ? initialNotes : []);
    setMistakes(Array.isArray(initialMistakes) ? initialMistakes : []);
    setSavedQuestions(Array.isArray(initialSavedQuestions) ? initialSavedQuestions : []);
  }, [initialNotes, initialMistakes, initialSavedQuestions]);

  const loadAttemptArchives = async () => {
    setIsLoadingHistory(true);
    try {
      const [pracRows, evalRows] = await Promise.all([
        fetchPracticeAttemptHistory(),
        fetchEvaluationAttemptHistory()
      ]);
      setPracticeHistory(pracRows);
      setEvaluationHistory(evalRows);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  useEffect(() => {
    void loadAttemptArchives();
  }, []);

  useEffect(() => {
    if (activeTab === 'attempts') {
      void loadAttemptArchives();
    }
  }, [activeTab]);

  const savedLearningNotes = LEARNING_NOTES.filter((n) => bookmarkedNoteIds.includes(n.id));

  const saveNotesToStorage = (updatedNotes: PersonalNote[]) => {
    setNotes(updatedNotes);
    onSaveMySpace?.({ personalNotes: updatedNotes });
  };

  const saveMistakesToStorage = (updatedMistakes: MistakeVaultItem[]) => {
    setMistakes(updatedMistakes);
    onSaveMySpace?.({ mistakeVault: updatedMistakes });
  };

  const saveSavedQuestionsToStorage = (updatedSQ: SavedQuestionItem[]) => {
    setSavedQuestions(updatedSQ);
    onSaveMySpace?.({ savedQuestions: updatedSQ });
  };

  // Actions
  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const matchedNote = LEARNING_NOTES.find((n) => n.id === newTopicId);
    const newNote: PersonalNote = {
      id: `note-${Date.now()}`,
      title: newTitle.trim(),
      topicId: newTopicId,
      topicName: matchedNote ? `${matchedNote.id}: ${matchedNote.title}` : newTopicId,
      content: newContent.trim(),
      codeSnippet: newCode.trim() ? newCode.trim() : undefined,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      tags: newTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    };

    const updated = [newNote, ...notes];
    saveNotesToStorage(updated);

    // Reset form
    setNewTitle('');
    setNewContent('');
    setNewCode('');
    setNewTags('Gotcha, C++');
    setIsCreatingNote(false);
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    saveNotesToStorage(updated);
  };

  const handleToggleResolveMistake = (id: string) => {
    const updated = mistakes.map((m) => {
      if (m.id === id) {
        return { ...m, resolved: !m.resolved };
      }
      return m;
    });
    saveMistakesToStorage(updated);
  };

  const handleDeleteSavedQuestion = (id: string) => {
    const updated = savedQuestions.filter((q) => q.id !== id);
    saveSavedQuestionsToStorage(updated);
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtered Notes
  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesTopic = selectedTopicFilter === 'all' || note.topicId === selectedTopicFilter;
    return matchesSearch && matchesTopic;
  });

  // Filtered Mistakes
  const filteredMistakes = mistakes.filter((m) => {
    if (mistakeFilter === 'unresolved') return !m.resolved;
    if (mistakeFilter === 'resolved') return m.resolved;
    return true;
  });

  const unresolvedCount = mistakes.filter((m) => !m.resolved).length;

  return (
    <div className="flex-1 py-8 px-6 sm:px-10 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header & Desk Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200/90">
        <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                My Space
              </span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-xs font-mono text-slate-600 font-bold">
                Student Desk &amp; Knowledge Vault
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Personal Notes &amp; Mistake Vault
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl">
              Your private repository of handwritten revision notes, diagnosed algorithmic misconceptions, bookmarked tricky quiz questions, and verified C++ reference links.
            </p>
          </div>

          <button
            onClick={() => setIsCreatingNote(true)}
            className="lightning-border-emerald p-[2px] rounded-2xl group flex-shrink-0 shadow-sm cursor-pointer"
          >
            <div className="lightning-inner px-5 py-2.5 rounded-[14px] flex items-center gap-2 text-slate-950 font-black text-xs group-hover:text-emerald-700 transition-colors">
              <Plus className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
              <span>Write New Note</span>
            </div>
          </button>
        </div>

      {/* 2. Dynamic Metric Cards (Electric Lightning Borders) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Notes Count */}
        <div className="lightning-border-emerald p-[2px] rounded-2xl shadow-sm">
          <div className="lightning-inner p-5 rounded-[14px] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                Personal Notes
              </span>
              <span className="text-3xl font-black text-slate-950 mt-1 block">
                {notes.length}
              </span>
              <span className="text-[11px] text-emerald-700 font-bold mt-0.5 block">
                {notes.length} Saved to Your Account
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
              <FileText className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Mistakes in Vault */}
        <div className="lightning-border-rainbow p-[2px] rounded-2xl shadow-sm">
          <div className="lightning-inner p-5 rounded-[14px] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                Mistake Vault
              </span>
              <span className="text-3xl font-black text-slate-950 mt-1 block">
                {unresolvedCount}
              </span>
              <span className="text-[11px] text-rose-600 font-bold mt-0.5 block">
                {unresolvedCount > 0 ? `${unresolvedCount} Under Active Review` : 'All Misconceptions Resolved!'}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-rose-50 border-2 border-rose-200 flex items-center justify-center text-rose-600 shadow-xs">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Saved Questions */}
        <div className="lightning-border-cyan p-[2px] rounded-2xl shadow-sm">
          <div className="lightning-inner p-5 rounded-[14px] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                Saved Questions
              </span>
              <span className="text-3xl font-black text-slate-950 mt-1 block">
                {savedQuestions.length}
              </span>
              <span className="text-[11px] text-cyan-700 font-bold mt-0.5 block">
                Ready for Interactive Re-attempt
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-cyan-50 border-2 border-cyan-200 flex items-center justify-center text-cyan-600 shadow-xs">
              <RotateCcw className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Saved Lesson Notes from Learning Path */}
        <div className="lightning-border-emerald p-[2px] rounded-2xl shadow-sm">
          <div className="lightning-inner p-5 rounded-[14px] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                Saved Lessons
              </span>
              <span className="text-3xl font-black text-slate-950 mt-1 block">
                {savedLearningNotes.length}
              </span>
              <span className="text-[11px] text-emerald-700 font-bold mt-0.5 block">
                {savedLearningNotes.length > 0 ? 'Ready to Continue Reading' : 'Bookmark notes in Learning Path'}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-amber-600 shadow-xs">
              <Bookmark className="w-6 h-6" />
            </div>
          </div>
        </div>

      </div>

      {/* 3. Sub-Hub Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 overflow-x-auto">
          
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-xs ${
              activeTab === 'notes'
                ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>My Personal Notes</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold ${
                activeTab === 'notes' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {notes.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('mistakes')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-xs ${
              activeTab === 'mistakes'
                ? 'bg-rose-600 text-white shadow-rose-500/20'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>DoubtTrace Mistake Vault</span>
            {unresolvedCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-rose-100 text-rose-800">
                {unresolvedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-xs ${
              activeTab === 'saved'
                ? 'bg-cyan-600 text-white shadow-cyan-500/20'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Saved Questions &amp; Revision</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold ${
                activeTab === 'saved' ? 'bg-cyan-700 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {savedQuestions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-xs ${
              activeTab === 'bookmarks'
                ? 'bg-slate-900 text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Saved Lessons ({savedLearningNotes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('attempts')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-xs ${
              activeTab === 'attempts'
                ? 'bg-indigo-600 text-white shadow-indigo-500/20'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Attempt History</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold ${
                activeTab === 'attempts' ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {practiceHistory.length + evaluationHistory.length}
            </span>
          </button>

        </div>
      </div>

      {/* =====================================================================
          SUB-HUB 1: MY PERSONAL NOTES
          ===================================================================== */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          
          {/* Controls: Search & Topic Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes by keyword or tag..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                Topic:
              </span>
              <select
                value={selectedTopicFilter}
                onChange={(e) => setSelectedTopicFilter(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Topics ({notes.length})</option>
                {LEARNING_NOTES.map((ln) => (
                  <option key={ln.id} value={ln.id}>
                    {ln.id}: {ln.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes Grid */}
          {filteredNotes.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-4">
              <FileText className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-lg font-black text-slate-900">No Personal Notes Found</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                You haven't written any notes matching this filter. Click &ldquo;Write New Note&rdquo; above to record your own insights, traps, or formulas.
              </p>
              <button
                onClick={() => setIsCreatingNote(true)}
                className="neon-btn-primary px-5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Write First Note</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className="lightning-border-emerald p-[2px] rounded-3xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="lightning-inner p-6 rounded-[22px] space-y-4 h-full flex flex-col justify-between">
                    <div className="space-y-3">
                      
                      {/* Note Header & Actions */}
                      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {note.topicId}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500 font-bold">
                              {note.topicName}
                            </span>
                          </div>
                          <h3 className="text-base font-black text-slate-950 leading-snug">
                            {note.title}
                          </h3>
                        </div>

                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Note"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Content */}
                      <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                        {note.content}
                      </p>

                      {/* Code Snippet */}
                      {note.codeSnippet && (
                        <div className="relative group rounded-xl overflow-hidden border border-slate-800 shadow-inner">
                          <div className="flex items-center justify-between px-3 py-1 bg-slate-950 text-slate-400 text-[10px] font-mono">
                            <span>C++ Snippet</span>
                            <button
                              onClick={() => handleCopyCode(note.id, note.codeSnippet!)}
                              className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
                            >
                              {copiedId === note.id ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  <span className="text-emerald-400">Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-3 bg-slate-900 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                            <code>{note.codeSnippet}</code>
                          </pre>
                        </div>
                      )}
                    </div>

                    {/* Tags & Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {note.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-mono font-bold"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => onNavigateToNote(note.topicId)}
                        className="text-xs font-black text-emerald-700 hover:text-emerald-800 flex items-center gap-1 group/btn"
                      >
                        <span>Lesson</span>
                        <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* =====================================================================
          SUB-HUB 2: DOUBTTRACE MISTAKE VAULT
          ===================================================================== */}
      {activeTab === 'mistakes' && (
        <div className="space-y-6">
          
          {/* Diagnostic Info Banner */}
          <div className="bg-white p-5 rounded-2xl border-2 border-rose-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 flex-shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-950">
                  DoubtTrace Diagnostic Misconception Tracker
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Every incorrect answer during Practice or Timed Tests is cataloged here with its diagnosed mental-model trap so you can eliminate blind spots.
                </p>
              </div>
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-end md:self-auto">
              <button
                onClick={() => setMistakeFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  mistakeFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({mistakes.length})
              </button>
              <button
                onClick={() => setMistakeFilter('unresolved')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  mistakeFilter === 'unresolved'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Under Review ({unresolvedCount})
              </button>
              <button
                onClick={() => setMistakeFilter('resolved')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  mistakeFilter === 'resolved'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Mastered ({mistakes.length - unresolvedCount})
              </button>
            </div>
          </div>

          {/* Mistakes List */}
          <div className="space-y-5">
            {filteredMistakes.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-4">
                <AlertTriangle className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-lg font-black text-slate-900">
                  {mistakes.length === 0 ? 'No Evaluation Errors Logged Yet' : 'No Matching Mistakes'}
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  {mistakes.length === 0
                    ? 'Whenever you answer a question incorrectly in Graded Evaluation, it is automatically captured here with its explanation and recommended study note.'
                    : 'Switch the filter above to view all resolved or active review mistakes.'}
                </p>
                {mistakes.length === 0 && (
                  <button
                    onClick={() => onStartEvaluation('F01')}
                    className="neon-btn-primary px-5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Take an Evaluation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : filteredMistakes.map((m) => (
              <div
                key={m.id}
                className={`p-[2px] rounded-3xl shadow-sm transition-all ${
                  m.resolved ? 'border-2 border-emerald-300 bg-white' : 'lightning-border-rainbow'
                }`}
              >
                <div className="lightning-inner p-6 rounded-[22px] space-y-4 bg-white">
                  
                  {/* Top Bar: Misconception Tag & Resolution Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-extrabold uppercase bg-rose-50 text-rose-800 border border-rose-200">
                        {m.misconceptionTag}
                      </span>
                      <span className="text-slate-300">&bull;</span>
                      <span className="text-xs font-mono font-bold text-slate-600">
                        {m.topicName}
                      </span>
                    </div>

                    <button
                      onClick={() => handleToggleResolveMistake(m.id)}
                      className={`px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all shadow-xs ${
                        m.resolved
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{m.resolved ? 'Mastered & Resolved' : 'Mark as Resolved'}</span>
                    </button>
                  </div>

                  {/* Question Prompt */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Evaluation Question:
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {m.question}
                    </h4>

                    {m.codeSnippet && (
                      <pre className="p-3 bg-slate-900 rounded-xl font-mono text-xs text-emerald-300 overflow-x-auto shadow-inner">
                        <code>{m.codeSnippet}</code>
                      </pre>
                    )}
                  </div>

                  {/* Side-by-side Answer Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                      <div className="overflow-hidden">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-rose-800 font-bold block">
                          What You Answered:
                        </span>
                        <span className="text-xs font-black text-rose-950 line-through">
                          {m.studentAnswer}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div className="overflow-hidden">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 font-bold block">
                          Correct Answer:
                        </span>
                        <span className="text-xs font-black text-emerald-950">
                          {m.correctAnswer}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* DoubtTrace Diagnosis */}
                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                      DoubtTrace Root-Cause Explanation:
                    </span>
                    <p className="text-xs text-amber-950 leading-relaxed font-semibold">
                      {m.explanation}
                    </p>
                  </div>

                  {/* Direct Jump to Learning Path */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <span className="text-[11px] font-mono text-slate-500 font-bold">
                      Recommended Study: {m.recommendedNoteSection}
                    </span>

                    <button
                      onClick={() => onNavigateToNote(m.recommendedNoteId)}
                      className="neon-btn-primary px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2"
                    >
                      <span>Study Note {m.recommendedNoteId}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* =====================================================================
          SUB-HUB 3: SAVED QUESTIONS & REVISION DECK (INTERACTIVE!)
          ===================================================================== */}
      {activeTab === 'saved' && (
        <div className="space-y-6">
          
          <div className="bg-white p-5 rounded-2xl border-2 border-cyan-200 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600 flex-shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-950">
                  Interactive Revision Deck
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Select an answer directly below to re-verify your retention with instant diagnostic feedback.
                </p>
              </div>
            </div>

            <button
              onClick={() => onStartEvaluation('F01')}
              className="neon-btn-cyan px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 flex-shrink-0"
            >
              <span>Take Full Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-8">
            {savedQuestions.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-4">
                <RotateCcw className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-lg font-black text-slate-900">No Saved Evaluation Questions Yet</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Click &ldquo;Save Question&rdquo; while taking any Graded Evaluation or Practice Test to build your personal revision deck here.
                </p>
                <button
                  onClick={() => onStartEvaluation('F01')}
                  className="neon-btn-cyan px-5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Evaluations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              (() => {
                const practiceSaved = savedQuestions.filter((q) => q.source === 'practice');
                const formalSaved = savedQuestions.filter((q) => q.source !== 'practice');

                const renderSavedCard = (q: SavedQuestionItem, badgeLabel: 'PRACTICE' | 'FORMAL') => {
                  const selectedOpt = quizAnswers[q.id];
                  const isChecked = quizChecked[q.id];
                  const isCorrect = selectedOpt === q.correctAnswer;
                  const hasOptions = Array.isArray(q.options) && q.options.length > 0;

                  return (
                    <div
                      key={q.id}
                      className="lightning-border-cyan p-[2px] rounded-3xl shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="lightning-inner p-6 sm:p-7 rounded-[22px] space-y-5 bg-white">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-black border ${
                                badgeLabel === 'PRACTICE'
                                  ? 'bg-blue-50 text-blue-800 border-blue-200'
                                  : 'bg-purple-50 text-purple-800 border-purple-200'
                              }`}
                            >
                              {badgeLabel}
                            </span>
                            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-50 text-cyan-800 border border-cyan-200">
                              {q.topicId}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-600">
                              {q.topicName}
                            </span>
                          </div>

                          <button
                            onClick={() => handleDeleteSavedQuestion(q.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Remove from Saved"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Question */}
                        <div className="space-y-3">
                          <h4 className="text-base font-bold text-slate-900 leading-snug whitespace-pre-line">
                            {q.question}
                          </h4>

                          {q.codeSnippet && (
                            <pre className="p-3 bg-slate-900 rounded-xl font-mono text-xs text-emerald-300 overflow-x-auto shadow-inner">
                              <code>{q.codeSnippet}</code>
                            </pre>
                          )}
                        </div>

                        {/* Interactive Multiple Choice Options */}
                        {hasOptions ? (
                          <div className="space-y-2 pt-1">
                            {q.options.map((opt, optIdx) => {
                              const isChosen = selectedOpt === opt;
                              const isThisCorrect = opt === q.correctAnswer;

                              let style = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                              if (isChosen && !isChecked) {
                                style = 'bg-cyan-50 border-cyan-500 text-cyan-950 font-bold ring-2 ring-cyan-500/20';
                              }
                              if (isChecked) {
                                if (isThisCorrect) {
                                  style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-500/20';
                                } else if (isChosen && !isThisCorrect) {
                                  style = 'bg-rose-50 border-rose-400 text-rose-950 font-bold';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  disabled={isChecked}
                                  onClick={() =>
                                    setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                                  }
                                  className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-3 ${style}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-lg bg-white border border-slate-300 font-mono font-bold text-[11px] flex items-center justify-center text-slate-600">
                                      {String.fromCharCode(65 + optIdx)}
                                    </span>
                                    <span>{opt}</span>
                                  </div>

                                  {isChecked && isThisCorrect && (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                  )}
                                  {isChecked && isChosen && !isThisCorrect && (
                                    <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ) : null}

                        {/* Check Answer / Reset Action */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                          {hasOptions ? (
                            !isChecked ? (
                              <button
                                disabled={!selectedOpt}
                                onClick={() =>
                                  setQuizChecked((prev) => ({ ...prev, [q.id]: true }))
                                }
                                className="px-5 py-2 rounded-xl text-xs font-black bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white shadow-xs transition-colors"
                              >
                                Check Answer
                              </button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-xs font-black px-2.5 py-1 rounded-md ${
                                    isCorrect
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-rose-100 text-rose-800'
                                  }`}
                                >
                                  {isCorrect ? '✅ Correct!' : '❌ Incorrect!'}
                                </span>
                                <button
                                  onClick={() => {
                                    setQuizChecked((prev) => ({ ...prev, [q.id]: false }));
                                    setQuizAnswers((prev) => {
                                      const copy = { ...prev };
                                      delete copy[q.id];
                                      return copy;
                                    });
                                  }}
                                  className="px-3 py-1 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 border border-slate-200"
                                >
                                  Re-try
                                </button>
                              </div>
                            )
                          ) : (
                            <button
                              onClick={() =>
                                setQuizChecked((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                              }
                              className="px-5 py-2 rounded-xl text-xs font-black bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs transition-colors"
                            >
                              {isChecked ? 'Hide Solution / Notes' : 'Show Solution / Notes'}
                            </button>
                          )}

                          <button
                            onClick={() => onNavigateToNote(q.topicId)}
                            className="text-xs font-bold text-cyan-700 hover:text-cyan-800 flex items-center gap-1"
                          >
                            <span>Open Theory Note</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Detailed Explanation when checked */}
                        {isChecked && (
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                            {!hasOptions && q.correctAnswer && (
                              <div className="text-xs font-mono font-bold text-emerald-800 mb-1">
                                Answer: {q.correctAnswer}
                              </div>
                            )}
                            <span className="text-[10px] font-mono font-bold uppercase text-slate-500">
                              Explanation:
                            </span>
                            <p className="text-xs text-slate-800 font-medium leading-relaxed whitespace-pre-line">
                              {q.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                };

                return (
                  <>
                    {/* Subpart 1: Practice Questions */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-blue-50 text-blue-800 border border-blue-200">
                            PART 1
                          </span>
                          <span>Practice Questions ({practiceSaved.length})</span>
                        </h4>
                      </div>
                      {practiceSaved.length === 0 ? (
                        <div className="p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-500 text-center">
                          No Practice Questions saved yet. Click &ldquo;Save Question&rdquo; in Topic Practice Tests to add some here.
                        </div>
                      ) : (
                        <div className="space-y-5">
                          {practiceSaved.map((q) => renderSavedCard(q, 'PRACTICE'))}
                        </div>
                      )}
                    </div>

                    {/* Subpart 2: Formal Assessment Questions */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-50 text-purple-800 border border-purple-200">
                            PART 2
                          </span>
                          <span>Formal Assessment Questions ({formalSaved.length})</span>
                        </h4>
                      </div>
                      {formalSaved.length === 0 ? (
                        <div className="p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-500 text-center">
                          No Formal Assessment questions saved yet. Click &ldquo;Save Question&rdquo; during a Formal Assessment to add some here.
                        </div>
                      ) : (
                        <div className="space-y-5">
                          {formalSaved.map((q) => renderSavedCard(q, 'FORMAL'))}
                        </div>
                      )}
                    </div>
                  </>
                );
              })()
            )}
          </div>

        </div>
      )}

      {/* =====================================================================
          SUB-HUB 4: BOOKMARKS & CURATED RESOURCES
          ===================================================================== */}
      {activeTab === 'bookmarks' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Col 1: Bookmarked Lessons from Learning Path */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-950 flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-emerald-600" />
                <span>Bookmarked Learning Path Notes</span>
              </h3>
              <span className="text-xs font-mono text-slate-500 font-bold">
                Quick Jump
              </span>
            </div>

            <div className="space-y-4">
              {savedLearningNotes.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-slate-300 text-center space-y-3">
                  <Bookmark className="w-10 h-10 text-slate-400 mx-auto" />
                  <h4 className="text-sm font-black text-slate-900">No Bookmarked Notes Yet</h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    Click &ldquo;Save Note&rdquo; inside any lesson in Learning Path and it will appear here so you can jump right back in.
                  </p>
                  <button
                    onClick={() => (onNavigateTab ? onNavigateTab('learning-path') : onNavigateToNote('F01'))}
                    className="neon-btn-primary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Browse Learning Path Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                savedLearningNotes.map((savedNote) => (
                  <div
                    key={savedNote.id}
                    className="bg-white p-5 rounded-2xl border-2 border-emerald-200/90 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {savedNote.id}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          You saved this note &bull; Ready to continue?
                        </span>
                      </div>
                      {onToggleBookmarkNote && (
                        <button
                          onClick={() => onToggleBookmarkNote(savedNote.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                          title="Remove from Saved Lessons"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <h4 className="text-sm font-black text-slate-950">{savedNote.title}</h4>
                    <p className="text-xs text-slate-600 font-medium line-clamp-2">
                      {savedNote.subtitle || savedNote.purpose}
                    </p>
                    <button
                      onClick={() => onNavigateToNote(savedNote.id)}
                      className="w-full neon-btn-primary py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Continue Note {savedNote.id}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Col 2: Curated C++ Reference Links */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-950 flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-cyan-600" />
                <span>Verified External C++ Resources</span>
              </h3>
              <span className="text-xs font-mono text-slate-500 font-bold">
                Standards
              </span>
            </div>

            <div className="space-y-4">
              
              <a
                href="https://en.cppreference.com/w/cpp"
                target="_blank"
                rel="noreferrer"
                className="block bg-white p-5 rounded-2xl border-2 border-slate-200 hover:border-emerald-400 shadow-sm transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-emerald-700">
                    cppreference.com
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                </div>
                <h4 className="text-sm font-black text-slate-950 mt-1">
                  C++ Standard Library &amp; Language Specification
                </h4>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  The definitive authoritative reference for types, algorithms, containers, and Big-O guarantees.
                </p>
              </a>

              <a
                href="https://www.learncpp.com/"
                target="_blank"
                rel="noreferrer"
                className="block bg-white p-5 rounded-2xl border-2 border-slate-200 hover:border-cyan-400 shadow-sm transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-700">
                    learncpp.com
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
                </div>
                <h4 className="text-sm font-black text-slate-950 mt-1">
                  In-Depth Modern C++ Tutorials
                </h4>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Comprehensive, step-by-step programming lessons with modern best practices (C++17/20).
                </p>
              </a>

              <a
                href="https://godbolt.org/"
                target="_blank"
                rel="noreferrer"
                className="block bg-white p-5 rounded-2xl border-2 border-slate-200 hover:border-teal-400 shadow-sm transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-teal-700">
                    godbolt.org
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors" />
                </div>
                <h4 className="text-sm font-black text-slate-950 mt-1">
                  Compiler Explorer (Interactive Assembly)
                </h4>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Inspect how modern GCC, Clang, and MSVC compilers translate your C++ code into machine instructions.
                </p>
              </a>

            </div>
          </div>

        </div>
      )}

      {/* =====================================================================
          SUB-HUB 5: ATTEMPT HISTORY (PRACTICE TESTS & GRADED EVALUATIONS)
          ===================================================================== */}
      {activeTab === 'attempts' && (
        <div className="space-y-6">
          {/* Controls: Practice vs Graded Eval Switch + Module Filter + Refresh */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border-2 border-indigo-200/80 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAttemptCategory('practice')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  attemptCategory === 'practice'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Practice Tests ({practiceHistory.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setAttemptCategory('evaluation')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  attemptCategory === 'evaluation'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Graded Evaluations ({evaluationHistory.length})</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                Topic:
              </span>
              <select
                value={attemptTopicFilter}
                onChange={(e) => setAttemptTopicFilter(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Topics</option>
                {LEARNING_NOTES.map((ln) => (
                  <option key={ln.id} value={ln.id}>
                    {ln.id}: {ln.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => void loadAttemptArchives()}
                disabled={isLoadingHistory}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isLoadingHistory ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5" />
                )}
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* PRACTICE TEST ARCHIVE */}
          {attemptCategory === 'practice' && (() => {
            const visiblePractice = practiceHistory.filter(
              (p) => attemptTopicFilter === 'all' || p.topicId === attemptTopicFilter
            );

            if (isLoadingHistory && practiceHistory.length === 0) {
              return (
                <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center text-xs font-mono text-slate-500 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                  <span>Loading your saved Practice Test attempts...</span>
                </div>
              );
            }

            if (visiblePractice.length === 0) {
              return (
                <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-3">
                  <History className="w-12 h-12 text-slate-400 mx-auto" />
                  <h3 className="text-lg font-black text-slate-900">No Practice Attempt Summaries Saved Yet</h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Complete a topic Practice Test and click &ldquo;Finish Practice Test&rdquo; — Attempt #1, #2, #3 summaries along with your submitted answers and AI feedback will appear here.
                  </p>
                  <button
                    type="button"
                    onClick={() => onStartEvaluation(attemptTopicFilter === 'all' ? 'F01' : attemptTopicFilter)}
                    className="neon-btn-primary px-5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Open Practice / Evaluation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            }

            return (
              <div className="space-y-4">
                {visiblePractice.map((entry) => {
                  const isOpen = Boolean(expandedPracticeIds[entry.id]);
                  const notAttempted = Math.max(
                    0,
                    entry.notAttemptedCount ?? (entry.totalQuestions - entry.attemptedCount)
                  );
                  return (
                    <div
                      key={entry.id}
                      className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPracticeIds((prev) => ({
                            ...prev,
                            [entry.id]: !prev[entry.id]
                          }))
                        }
                        className="w-full p-5 sm:p-6 text-left hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono font-black uppercase text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                              {entry.topicId} Practice Summary
                            </span>
                            <span className="text-xs font-mono font-black px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                              Attempt #{entry.attemptNumber} Completed
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">
                              {new Date(entry.finishedAt).toLocaleString()}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-black text-slate-900 truncate">
                            {entry.topicName}
                          </h4>
                          <p className="text-xs text-slate-600 font-medium">
                            Attempted: <strong className="text-blue-700">{entry.attemptedCount}/{entry.totalQuestions}</strong>
                            {' '}&bull; Not Attempted: <strong className="text-slate-700">{notAttempted}</strong>
                            {' '}&bull; Correct: <strong className="text-emerald-700">{entry.correctCount}</strong>
                            {entry.partialCount > 0 && (
                              <>
                                {' '}&bull; Partial: <strong className="text-amber-600">{entry.partialCount}</strong>
                              </>
                            )}
                            {' '}&bull; Wrong: <strong className="text-rose-600">{entry.wrongCount}</strong>
                          </p>
                        </div>

                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono font-black text-emerald-800">
                            {entry.scorePercentage}%
                          </span>
                          <span className="p-2 rounded-xl bg-slate-100 text-slate-600">
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 space-y-3 bg-slate-50/40">
                          {entry.attemptedItems.length === 0 ? (
                            <p className="text-xs text-slate-500 py-3 font-medium">
                              No questions were attempted in this run ({notAttempted} not attempted).
                            </p>
                          ) : (
                            entry.attemptedItems.map((item, idx) => (
                              <div
                                key={`${entry.id}-${item.questionId}-${idx}`}
                                className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="space-y-1 min-w-0">
                                    <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                                      Q{item.questionNumber} &bull; {item.questionType}
                                    </span>
                                    <p className="text-xs sm:text-sm font-bold text-slate-900">
                                      {item.questionPrompt}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-1.5 flex-shrink-0">
                                    {typeof item.scorePct === 'number' && (
                                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-50 text-slate-700 border border-slate-200">
                                        {item.scorePct}%
                                      </span>
                                    )}
                                    <span
                                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase ${
                                        item.verdict === 'correct'
                                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                          : item.verdict === 'partial'
                                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                            : 'bg-rose-100 text-rose-900 border border-rose-300'
                                      }`}
                                    >
                                      {item.verdict === 'correct'
                                        ? 'Correct ✓'
                                        : item.verdict === 'partial'
                                          ? 'Partial ~'
                                          : 'Wrong ✗'}
                                    </span>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <span className="text-[10px] font-mono font-black uppercase text-slate-500 block">
                                    Your Answer
                                  </span>
                                  {item.questionType === 'Coding' || item.questionType === 'Find Error' ? (
                                    <pre className="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
                                      <code>{item.userAnswer || '(blank)'}</code>
                                    </pre>
                                  ) : (
                                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 whitespace-pre-wrap">
                                      {item.userAnswer || '(blank)'}
                                    </div>
                                  )}
                                </div>

                                {(item.feedback || item.whatWasMissing || item.referenceAnswer) && (
                                  <div className="p-3 rounded-xl bg-indigo-50/40 border border-indigo-200/70 text-xs text-slate-700 space-y-1">
                                    {item.feedback && (
                                      <p>
                                        <strong className="text-indigo-700 font-mono uppercase text-[10px] inline-flex items-center gap-1 mr-1">
                                          <Sparkles className="w-3 h-3" />
                                          AI Feedback:
                                        </strong>
                                        {item.feedback}
                                      </p>
                                    )}
                                    {item.whatWasMissing && (
                                      <p className="text-amber-800 text-[11px]">
                                        <strong>Missing / To improve:</strong> {item.whatWasMissing}
                                      </p>
                                    )}
                                    {item.verdict !== 'correct' && item.referenceAnswer && (
                                      <p className="text-emerald-900 text-[11px]">
                                        <strong>Reference Answer:</strong> {item.referenceAnswer}
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {/* GRADED EVALUATION ARCHIVE */}
          {attemptCategory === 'evaluation' && (() => {
            const visibleEval = evaluationHistory.filter(
              (ev) => attemptTopicFilter === 'all' || ev.topicId === attemptTopicFilter
            );

            if (isLoadingHistory && evaluationHistory.length === 0) {
              return (
                <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center text-xs font-mono text-slate-500 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                  <span>Loading your Graded Evaluation attempts...</span>
                </div>
              );
            }

            if (visibleEval.length === 0) {
              return (
                <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-3">
                  <Award className="w-12 h-12 text-slate-400 mx-auto" />
                  <h3 className="text-lg font-black text-slate-900">No Graded Evaluations Submitted Yet</h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Submitted proctored evaluations, your C++17 solutions, MCQ answers, descriptive responses, and DoubtTrace agent reviews will appear here.
                  </p>
                  <button
                    type="button"
                    onClick={() => onStartEvaluation(attemptTopicFilter === 'all' ? 'F01' : attemptTopicFilter)}
                    className="neon-btn-primary px-5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Start Graded Evaluation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            }

            return (
              <div className="space-y-4">
                {visibleEval.map((h) => {
                  const isOpen = Boolean(expandedEvalIds[h.id]);
                  const codingMap =
                    h.submittedAnswers?.codingAnswers &&
                    typeof h.submittedAnswers.codingAnswers === 'object'
                      ? (h.submittedAnswers.codingAnswers as Record<string, string>)
                      : null;
                  const codingResults = Array.isArray(h.agentReview?.codingProblemResults)
                    ? h.agentReview.codingProblemResults
                    : [];
                  const questionReviews = Array.isArray(h.agentReview?.questionReviews)
                    ? h.agentReview.questionReviews
                    : [];
                  const descriptiveAns =
                    h.submittedAnswers?.descriptiveAnswer ??
                    h.agentReview?.descriptiveAnswer ??
                    '';

                  return (
                    <div
                      key={h.id}
                      className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedEvalIds((prev) => ({
                            ...prev,
                            [h.id]: !prev[h.id]
                          }))
                        }
                        className="w-full p-5 sm:p-6 text-left hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono font-black uppercase text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
                              {h.topicId} &bull; {h.difficultyMode}
                            </span>
                            <span
                              className={`text-xs font-mono font-black px-2.5 py-0.5 rounded-full border ${
                                h.passed
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-amber-50 text-amber-800 border-amber-200'
                              }`}
                            >
                              {h.scorePercentage}% &bull; {h.passed ? 'Mastered ✓' : 'Revise'}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">
                              {new Date(h.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-black text-slate-900 truncate">
                            {h.agentReview?.codingProblemTitle || h.topicName}
                          </h4>
                          <p className="text-xs text-slate-600 font-mono font-medium">
                            Coding: <strong>{h.codingScore ?? 0}/75</strong> ({h.codingTestsPassed}/{h.codingTestsTotal} tests)
                            {' '}&bull; Theory: <strong>{h.quizScore ?? 0}/25</strong>
                            {h.codingTimeComplexity ? ` • Time: ${h.codingTimeComplexity}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="p-2 rounded-xl bg-slate-100 text-slate-600">
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </div>
                      </button>

                      {isOpen && (() => {
                        const isAnsweredEvalPick = (val?: string | null) => {
                          const s = String(val || '').trim();
                          if (!s) return false;
                          const low = s.toLowerCase();
                          return (
                            low !== 'not answered' &&
                            low !== '(unanswered)' &&
                            low !== 'no response written' &&
                            low !== '(no descriptive answer submitted)' &&
                            low !== '// no code submitted'
                          );
                        };

                        const answeredCodingEntries = codingMap
                          ? Object.entries(codingMap).filter(([probId, codeText]) => {
                              const probMeta = codingResults.find((cr: any) => cr.problemId === probId);
                              if (probMeta?.compileStatus === 'unattempted') return false;
                              return Boolean(codeText && codeText.trim().length > 0);
                            })
                          : [];
                        const answeredMcqs = questionReviews.filter((qr: any) =>
                          isAnsweredEvalPick(qr.userPick)
                        );
                        const unattemptedMcqs = Math.max(0, questionReviews.length - answeredMcqs.length);
                        const isDescAnswered = isAnsweredEvalPick(descriptiveAns);

                        return (
                          <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-100 space-y-4 bg-slate-50/40 text-xs">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-600 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                              <span>
                                Coding Attempted: <strong className="text-indigo-700">{answeredCodingEntries.length}</strong>
                              </span>
                              <span>&bull;</span>
                              <span>
                                MCQs Answered: <strong className="text-emerald-700">{answeredMcqs.length}/{questionReviews.length}</strong>
                                {unattemptedMcqs > 0 ? ` (${unattemptedMcqs} not attempted)` : ''}
                              </span>
                              <span>&bull;</span>
                              <span>
                                Descriptive: <strong>{isDescAnswered ? 'Answered' : 'Not Attempted'}</strong>
                              </span>
                            </div>

                            {/* Submitted C++ Code (Only Attempted) */}
                            {answeredCodingEntries.length > 0 ? (
                              <div className="space-y-3">
                                {answeredCodingEntries.map(([probId, codeText], cIdx) => {
                                  const probMeta = codingResults.find((cr: any) => cr.problemId === probId);
                                  return (
                                    <div key={probId} className="space-y-1.5">
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="text-[10px] font-mono font-black uppercase text-slate-600 flex items-center gap-1.5">
                                          <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                                          <span>
                                            C++ Problem {cIdx + 1}: {probMeta?.title || probId}
                                          </span>
                                        </span>
                                        {probMeta && (
                                          <span className="text-[10px] font-mono font-bold text-slate-600">
                                            {probMeta.testsPassed}/{probMeta.testsTotal} tests &bull; {probMeta.analyzedTimeComplexity}
                                          </span>
                                        )}
                                      </div>
                                      <pre className="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] overflow-x-auto max-h-60 whitespace-pre-wrap">
                                        <code>{codeText}</code>
                                      </pre>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : h.submittedCode && isAnsweredEvalPick(h.submittedCode) ? (
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-mono font-black uppercase text-slate-600 block">
                                  Submitted C++17 Code
                                </span>
                                <pre className="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] overflow-x-auto max-h-60 whitespace-pre-wrap">
                                  <code>{h.submittedCode}</code>
                                </pre>
                              </div>
                            ) : null}

                            {Array.isArray(h.agentReview?.codingReviewNotes) &&
                              h.agentReview.codingReviewNotes.length > 0 &&
                              answeredCodingEntries.length > 0 && (
                                <div className="p-3.5 rounded-2xl bg-white border border-slate-200 space-y-1">
                                  <span className="text-[10px] font-mono font-black uppercase text-indigo-700 block">
                                    Agent Coding Review
                                  </span>
                                  <ul className="list-disc list-inside text-slate-700 space-y-1">
                                    {h.agentReview.codingReviewNotes.map((note: string, i: number) => (
                                      <li key={i}>{note}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                            {/* Descriptive Response (Only When Answered) */}
                            {isDescAnswered && (
                              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10px] font-mono font-black uppercase text-slate-600">
                                    Descriptive Answer
                                  </span>
                                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-200">
                                    Score: {h.descriptiveScore ?? 0}/10
                                  </span>
                                </div>
                                {h.agentReview?.descriptiveQuestion && (
                                  <p className="font-bold text-slate-900">
                                    {h.agentReview.descriptiveQuestion}
                                  </p>
                                )}
                                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 whitespace-pre-wrap">
                                  {descriptiveAns}
                                </div>
                                {h.agentReview?.descriptiveFeedback && (
                                  <p className="text-indigo-900 text-[11px]">
                                    <strong>Agent Feedback:</strong> {h.agentReview.descriptiveFeedback}
                                  </p>
                                )}
                              </div>
                            )}

                            {/* Answered MCQ Answers Only */}
                            {answeredMcqs.length > 0 && (
                              <div className="space-y-2">
                                <span className="text-[10px] font-mono font-black uppercase text-slate-600 block">
                                  Answered MCQs ({answeredMcqs.length})
                                </span>
                                <div className="space-y-2">
                                  {answeredMcqs.map((qr: any, qIdx: number) => (
                                    <div
                                      key={qr.questionId || qIdx}
                                      className="p-3 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                                    >
                                      <div className="space-y-0.5 min-w-0">
                                        <p className="font-bold text-slate-900">{qr.question}</p>
                                        <p className="text-[11px] text-slate-600">
                                          Your pick: <strong>{qr.userPick}</strong>
                                          {!qr.isCorrect && qr.correctPick && (
                                            <>
                                              {' '}&bull; Correct: <strong className="text-emerald-700">{qr.correctPick}</strong>
                                            </>
                                          )}
                                        </p>
                                      </div>
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-black uppercase self-start sm:self-center flex-shrink-0 ${
                                          qr.isCorrect
                                            ? 'bg-emerald-100 text-emerald-800'
                                            : 'bg-rose-100 text-rose-800'
                                        }`}
                                      >
                                        {qr.isCorrect ? 'Correct ✓' : 'Wrong ✗'}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* =====================================================================
          NOTE CREATION MODAL / DRAWER
          ===================================================================== */}
      {isCreatingNote && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-950">
                    Write Personal Study Note
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    Saved directly to your account.
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsCreatingNote(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNote} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold text-slate-700">
                  Note Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Off-by-one trap in binary search while condition"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700">
                    Topic / Module *
                  </label>
                  <select
                    value={newTopicId}
                    onChange={(e) => setNewTopicId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {LEARNING_NOTES.map((ln) => (
                      <option key={ln.id} value={ln.id}>
                        {ln.id}: {ln.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    placeholder="Gotcha, Pointer, Big-O"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono font-bold text-slate-700">
                  Note Explanation / Formula *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Explain the mental model, trap to avoid, or key takeaway..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono font-bold text-slate-700">
                  Optional C++ Code Snippet
                </label>
                <textarea
                  rows={4}
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder={`// Paste your C++ snippet here\nint low = 0, high = n - 1;\nwhile (low <= high) { ... }`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs text-emerald-950 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreatingNote(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="neon-btn-primary px-6 py-2.5 rounded-xl text-xs font-black"
                >
                  Save Note to My Space
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
