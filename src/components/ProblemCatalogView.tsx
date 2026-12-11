import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Search,
  ChevronRight,
  Shuffle,
  Terminal,
  Sparkles,
  ArrowUpRight,
  X
} from 'lucide-react';
import {
  PLACEMENT_QUESTION_BANK,
  PlacementProblem
} from '../data/placementQuestionBank';
import {
  fetchPublishedProblems,
  fetchStudentProblemProgress,
  ProblemProgressEntry
} from '../services/questionBankService';
import {
  getProblemMapping,
  getConceptInfo
} from '../data/problemConceptMapping';
import { getNoteById } from '../data/learningNotes';
import { NavigationTab } from '../types';
import { loadSolvedProblemIds } from '../services/userStorage';

interface ProblemCatalogViewProps {
  onSelectProblem: (problemId: string) => void;
  onNavigateToNote?: (noteId: string, conceptId?: string) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const ProblemCatalogView: React.FC<ProblemCatalogViewProps> = ({
  onSelectProblem,
  onNavigateToNote,
  onNavigateTab
}) => {
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'Solved' | 'Todo'>('All');
  const [selectedCompany, setSelectedCompany] = useState<string>('All');

  // Load DB-backed problem catalog + student progress (with instant metadata fallback)
  const [problemsCatalog, setProblemsCatalog] = useState<PlacementProblem[]>(PLACEMENT_QUESTION_BANK);
  const [dbProgressMap, setDbProgressMap] = useState<Record<string, ProblemProgressEntry>>({});
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>([]);
  const [previewProblem, setPreviewProblem] = useState<PlacementProblem | null>(null);

  useEffect(() => {
    let cancelled = false;
    const localSolved = loadSolvedProblemIds();
    setSolvedProblemIds(localSolved);

    Promise.all([fetchPublishedProblems(), fetchStudentProblemProgress()])
      .then(([catalogRes, progressMap]) => {
        if (cancelled) return;
        if (catalogRes.problems.length > 0) {
          setProblemsCatalog(catalogRes.problems);
        }
        setDbProgressMap(progressMap);
        const dbSolved = Object.values(progressMap)
          .filter((entry) => entry.status === 'solved')
          .map((entry) => entry.problemId);
        if (dbSolved.length > 0) {
          setSolvedProblemIds(Array.from(new Set([...localSolved, ...dbSolved])));
        }
      })
      .catch(() => {
        // Keep fallback metadata
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Compute Unique List of Companies
  const allCompanies = useMemo(() => {
    const set = new Set<string>();
    problemsCatalog.forEach((p) => {
      p.companies.forEach((c) => set.add(c));
    });
    return Array.from(set).sort();
  }, [problemsCatalog]);

  // Compute Statistics
  const stats = useMemo(() => {
    const total = problemsCatalog.length;
    const solvedCount = solvedProblemIds.length;
    const easyTotal = problemsCatalog.filter((p) => p.difficulty === 'Beginner').length;
    const easySolved = problemsCatalog.filter(
      (p) => p.difficulty === 'Beginner' && solvedProblemIds.includes(p.id)
    ).length;
    const medTotal = problemsCatalog.filter((p) => p.difficulty === 'Intermediate').length;
    const medSolved = problemsCatalog.filter(
      (p) => p.difficulty === 'Intermediate' && solvedProblemIds.includes(p.id)
    ).length;
    const hardTotal = problemsCatalog.filter((p) => p.difficulty === 'Advanced').length;
    const hardSolved = problemsCatalog.filter(
      (p) => p.difficulty === 'Advanced' && solvedProblemIds.includes(p.id)
    ).length;

    return {
      total,
      solvedCount,
      percentage: total > 0 ? Math.round((solvedCount / total) * 100) : 0,
      easyTotal,
      easySolved,
      medTotal,
      medSolved,
      hardTotal,
      hardSolved
    };
  }, [solvedProblemIds, problemsCatalog]);

  // Filter Problems
  const filteredProblems = useMemo(() => {
    return problemsCatalog.filter((p) => {
      const mapping = getProblemMapping(p.id);

      // Search matching (Title, ID, Scenario, Companies, Pattern, Concept IDs, Concept Names, Note IDs)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(query);
        const matchesId = p.id.toLowerCase().includes(query);
        const matchesPattern = p.pattern.toLowerCase().includes(query);
        const matchesScenario = p.scenario.toLowerCase().includes(query);
        const matchesCompany = p.companies.some((c) => c.toLowerCase().includes(query));
        const matchesConcept =
          mapping?.conceptIds.some((cid) => {
            const cInfo = getConceptInfo(cid);
            return (
              cid.toLowerCase().includes(query) ||
              (cInfo?.name.toLowerCase().includes(query) ?? false)
            );
          }) ?? false;
        const matchesNote =
          mapping?.noteIds.some((nid) => {
            const note = getNoteById(nid);
            return (
              nid.toLowerCase().includes(query) ||
              (note?.title.toLowerCase().includes(query) ?? false)
            );
          }) ?? false;

        if (
          !matchesTitle &&
          !matchesId &&
          !matchesPattern &&
          !matchesScenario &&
          !matchesCompany &&
          !matchesConcept &&
          !matchesNote
        ) {
          return false;
        }
      }

      // Topic Filter
      if (selectedTopic !== 'All' && p.topic !== selectedTopic) {
        return false;
      }

      // Difficulty Filter
      if (selectedDifficulty !== 'All' && p.difficulty !== selectedDifficulty) {
        return false;
      }

      // Status Filter
      if (selectedStatus === 'Solved' && !solvedProblemIds.includes(p.id)) {
        return false;
      }
      if (selectedStatus === 'Todo' && solvedProblemIds.includes(p.id)) {
        return false;
      }

      // Company Filter
      if (selectedCompany !== 'All' && !p.companies.includes(selectedCompany)) {
        return false;
      }

      return true;
    });
  }, [
    searchQuery,
    selectedTopic,
    selectedDifficulty,
    selectedStatus,
    selectedCompany,
    solvedProblemIds,
    problemsCatalog
  ]);

  // Pick Random Unsolved Problem
  const handlePickRandom = () => {
    const unsolved = problemsCatalog.filter((p) => !solvedProblemIds.includes(p.id));
    const pool = unsolved.length > 0 ? unsolved : problemsCatalog;
    const random = pool[Math.floor(Math.random() * pool.length)];
    if (random) {
      onSelectProblem(random.id);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] shrink-0 w-full bg-[#0a0a0c] text-slate-100 font-sans p-4 sm:p-6 lg:p-8 space-y-6">
      
      {/* ===================================================================
          1. HEADER BANNER: LEETCODE / CODEFORCES PROBLEMSET HERO
          =================================================================== */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#131722] to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-mono text-xs font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>60 Curated Master Placement Bank</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono text-xs font-bold">
                GCC C++17 Online Judge
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              DSA Placement Problemset
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              Structured LeetCode-style questionnaire covering fundamental to advanced patterns across Arrays, Strings, Linked Lists, Stacks, and Queues with authentic standard input/output evaluation.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePickRandom}
              className="px-4 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-950 transition-all cursor-pointer hover:scale-[1.02]"
              title="Pick a random unsolved problem"
            >
              <Shuffle className="w-4 h-4" />
              <span>Pick Random</span>
            </button>

            <button
              onClick={() => onNavigateTab('coding-lab')}
              className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-950 transition-all cursor-pointer hover:scale-[1.02]"
              title="Open the C++ Coding Lab workspace"
            >
              <Terminal className="w-4 h-4" />
              <span>Open Coding Lab</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================
          2. LEETCODE PROGRESS & DIFFICULTY COUNTERS STRIP
          =================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        {/* Overall Progress Card */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              Total Solved
            </span>
            <div className="text-2xl font-black text-white">
              {stats.solvedCount} <span className="text-sm text-slate-500 font-normal">/ {stats.total}</span>
            </div>
            <span className="text-[10px] text-cyan-400 font-semibold">
              {stats.percentage}% Placement Readiness
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-sm text-cyan-400">
            {stats.percentage}%
          </div>
        </div>

        {/* Beginner (Easy) Card */}
        <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              Beginner (Easy)
            </span>
            <span className="text-emerald-300 font-black text-sm">
              {stats.easySolved} / {stats.easyTotal}
            </span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(stats.easySolved / stats.easyTotal) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 block">Core syntax, linear scan &amp; pointers</span>
        </div>

        {/* Intermediate (Medium) Card */}
        <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-900/40 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-amber-400 font-bold uppercase tracking-wider text-[11px]">
              Intermediate (Medium)
            </span>
            <span className="text-amber-300 font-black text-sm">
              {stats.medSolved} / {stats.medTotal}
            </span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(stats.medSolved / stats.medTotal) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 block">Two pointers, sliding window &amp; stacks</span>
        </div>

        {/* Advanced (Hard) Card */}
        <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-rose-400 font-bold uppercase tracking-wider text-[11px]">
              Advanced (Hard)
            </span>
            <span className="text-rose-300 font-black text-sm">
              {stats.hardSolved} / {stats.hardTotal}
            </span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-rose-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(stats.hardSolved / stats.hardTotal) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 block">Monotonic queues &amp; complex optimizations</span>
        </div>
      </div>

      {/* ===================================================================
          3. TOPIC CAROUSEL FILTER PILLS
          =================================================================== */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none font-mono text-xs">
        {[
          { label: 'All Topics', count: 60, val: 'All' },
          { label: 'Arrays', count: 16, val: 'Arrays' },
          { label: 'Strings', count: 12, val: 'Strings' },
          { label: 'Linked Lists', count: 12, val: 'Linked Lists' },
          { label: 'Stacks', count: 10, val: 'Stacks' },
          { label: 'Queues & Deques', count: 10, val: 'Queues & Deques' }
        ].map((t) => (
          <button
            key={t.val}
            onClick={() => setSelectedTopic(t.val)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              selectedTopic === t.val
                ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-950/50'
                : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <span>{t.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                selectedTopic === t.val ? 'bg-cyan-950/40 text-slate-950 font-black' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* ===================================================================
          4. SEARCH & FILTER TOOLBAR (LEETCODE STYLE)
          =================================================================== */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        
        {/* Search Input */}
        <div className="relative flex-1 min-w-[280px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, ID (ARR-001), concept (AR-C20), pattern, company..."
            className="w-full pl-10 pr-8 py-2 bg-slate-950 rounded-xl border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Difficulty Dropdown */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400">Difficulty:</span>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner (Easy)</option>
            <option value="Intermediate">Intermediate (Medium)</option>
            <option value="Advanced">Advanced (Hard)</option>
          </select>
        </div>

        {/* Status Dropdown */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400">Status:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Solved">Solved (✓)</option>
            <option value="Todo">Todo (○)</option>
          </select>
        </div>

        {/* Company Filter Dropdown */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400">Company:</span>
          <select
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer max-w-[160px]"
          >
            <option value="All">All Companies</option>
            {allCompanies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters Button */}
        {(searchQuery || selectedTopic !== 'All' || selectedDifficulty !== 'All' || selectedStatus !== 'All' || selectedCompany !== 'All') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTopic('All');
              setSelectedDifficulty('All');
              setSelectedStatus('All');
              setSelectedCompany('All');
            }}
            className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer text-xs"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* ===================================================================
          5. THE LEETCODE-STYLE QUESTIONNAIRE TABLE
          =================================================================== */}
      <div className="rounded-3xl border border-slate-800 bg-[#121215] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 text-[11px] text-slate-400 uppercase tracking-wider select-none">
                <th className="py-3.5 px-4 w-12 text-center">Status</th>
                <th className="py-3.5 px-4">Problem &amp; Pattern</th>
                <th className="py-3.5 px-4 hidden md:table-cell">Concepts</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">Companies</th>
                <th className="py-3.5 px-4 text-center">Difficulty</th>
                <th className="py-3.5 px-4 w-28 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredProblems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-mono">
                    <p className="text-sm font-bold">No questions found matching your filter criteria.</p>
                    <p className="text-xs text-slate-600 mt-1">Try clearing filters or searching for another topic, concept, or note ID.</p>
                  </td>
                </tr>
              ) : (
                filteredProblems.map((prob) => {
                  const isSolved = solvedProblemIds.includes(prob.id);
                  const mapping = getProblemMapping(prob.id);
                  const visibleConcepts = mapping?.conceptIds.slice(0, 2) ?? [];
                  const extraConceptsCount = (mapping?.conceptIds.length ?? 0) - visibleConcepts.length;

                  return (
                    <tr
                      key={prob.id}
                      onClick={() => setPreviewProblem(prob)}
                      className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                    >
                      {/* Status Icon */}
                      <td className="py-3.5 px-4 text-center align-middle">
                        {isSolved ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                        ) : dbProgressMap[prob.id]?.status === 'attempted' ? (
                          <span title={`${dbProgressMap[prob.id]?.attemptsCount || 1} attempt(s)`}>
                            <Clock className="w-4 h-4 text-amber-400 mx-auto" />
                          </span>
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-600 mx-auto group-hover:text-slate-400" />
                        )}
                      </td>

                      {/* Problem Title & ID & Pattern */}
                      <td className="py-3.5 px-4 space-y-1 align-middle max-w-[380px]">
                        <div className="flex items-start gap-2">
                          <span className="shrink-0 mt-0.5 text-[10px] text-cyan-400 font-bold bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800/60">
                            {prob.id}
                          </span>
                          <span className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors leading-snug">
                            {prob.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 truncate">
                          <span className="text-slate-300 font-semibold truncate">{prob.pattern}</span>
                          <span className="text-slate-700 shrink-0">•</span>
                          <span className="text-emerald-400/90 shrink-0">{prob.timeComplexity}</span>
                          <span className="text-slate-700 shrink-0">•</span>
                          <span className="text-cyan-400/90 shrink-0">{prob.spaceComplexity}</span>
                        </div>
                      </td>

                      {/* Clickable Concept IDs */}
                      <td className="py-3.5 px-4 hidden md:table-cell align-middle" onClick={(e) => e.stopPropagation()}>
                        {mapping ? (
                          <div className="flex flex-nowrap items-center gap-1.5 whitespace-nowrap">
                            {visibleConcepts.map((cid) => {
                              const cInfo = getConceptInfo(cid);
                              const cNotes = cInfo?.noteIds ?? [];
                              const isProv = cInfo?.isProvisional;

                              if (cNotes.length === 1) {
                                const nid = cNotes[0];
                                return (
                                  <button
                                    key={cid}
                                    type="button"
                                    onClick={() => onNavigateToNote?.(nid, cid)}
                                    title={`${cid}: ${cInfo?.name ?? ''} — Open in ${nid}`}
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors cursor-pointer shrink-0 ${
                                      isProv
                                        ? 'bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 border-amber-800/60'
                                        : 'bg-zinc-900 hover:bg-emerald-950/70 text-emerald-300 border-zinc-700 hover:border-emerald-700'
                                    }`}
                                  >
                                    <span>{cid}</span>
                                    <span className="text-[9px] text-zinc-400">{nid}</span>
                                    <ArrowUpRight className="w-2.5 h-2.5 opacity-75" />
                                  </button>
                                );
                              }

                              if (cNotes.length > 1) {
                                return (
                                  <span
                                    key={cid}
                                    title={`${cid}: ${cInfo?.name ?? ''} (Present in ${cNotes.join(' & ')})`}
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border shrink-0 ${
                                      isProv
                                        ? 'bg-amber-950/30 text-amber-300 border-amber-800/60'
                                        : 'bg-zinc-900 text-zinc-200 border-zinc-700'
                                    }`}
                                  >
                                    <span className={isProv ? 'text-amber-300' : 'text-emerald-300'}>{cid}</span>
                                    {cNotes.map((nid) => (
                                      <button
                                        key={nid}
                                        type="button"
                                        onClick={() => onNavigateToNote?.(nid, cid)}
                                        title={`Open ${cid} in ${nid}`}
                                        className="px-1 rounded bg-zinc-800 hover:bg-emerald-700 text-zinc-200 hover:text-white text-[9px] cursor-pointer transition-colors"
                                      >
                                        {nid}↗
                                      </button>
                                    ))}
                                  </span>
                                );
                              }

                              return (
                                <span
                                  key={cid}
                                  title={`${cid}: ${cInfo?.name ?? ''} (Notes coming soon)`}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-bold border bg-zinc-900 text-zinc-400 border-zinc-800 shrink-0"
                                >
                                  {cid}
                                </span>
                              );
                            })}
                            {extraConceptsCount > 0 && (
                              <button
                                type="button"
                                onClick={() => setPreviewProblem(prob)}
                                title={mapping.conceptIds.map((id) => getConceptInfo(id)?.name || id).join(', ')}
                                className="text-[10px] text-slate-400 hover:text-white bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 cursor-pointer shrink-0"
                              >
                                +{extraConceptsCount}
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-600 text-[10px]">—</span>
                        )}
                      </td>

                      {/* Companies */}
                      <td className="py-3.5 px-4 hidden sm:table-cell align-middle">
                        <div className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
                          {prob.companies.slice(0, 2).map((comp, cIdx) => (
                            <span
                              key={cIdx}
                              className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/50 shrink-0"
                            >
                              {comp}
                            </span>
                          ))}
                          {prob.companies.length > 2 && (
                            <span className="text-[10px] text-slate-500 shrink-0">
                              +{prob.companies.length - 2}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Difficulty Badge */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-block ${
                            prob.difficulty === 'Beginner'
                              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                              : prob.difficulty === 'Intermediate'
                              ? 'bg-amber-950/60 text-amber-400 border border-amber-800/60'
                              : 'bg-rose-950/60 text-rose-400 border border-rose-800/60'
                          }`}
                        >
                          {prob.difficulty}
                        </span>
                      </td>

                      {/* Action Button: Solve ➔ */}
                      <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onSelectProblem(prob.id)}
                          className={`w-full py-1.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition-all cursor-pointer shadow-sm ${
                            isSolved
                              ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950'
                          }`}
                        >
                          <span>{isSolved ? 'Review' : 'Solve'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>Showing {filteredProblems.length} of {problemsCatalog.length} problems</span>
          <span className="text-[11px]">C++17 Standard Evaluation</span>
        </div>
      </div>

      {/* ===================================================================
          6. QUICK PREVIEW MODAL (WHEN A STUDENT CLICKS A ROW)
          =================================================================== */}
      {previewProblem && (() => {
        const previewMapping = getProblemMapping(previewProblem.id);

        return (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
            <div className="bg-[#18181b] rounded-3xl border border-slate-800 shadow-2xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden text-slate-100 font-mono">
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                      {previewProblem.id}
                    </span>
                    <h3 className="text-base font-black text-white">
                      {previewProblem.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
                    <span>{previewProblem.topic}</span>
                    <span>•</span>
                    <span>{previewProblem.pattern}</span>
                    <span>•</span>
                    <span className={
                      previewProblem.difficulty === 'Beginner' ? 'text-emerald-400' :
                      previewProblem.difficulty === 'Intermediate' ? 'text-amber-400' : 'text-rose-400'
                    }>
                      {previewProblem.difficulty}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setPreviewProblem(null)}
                  className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto space-y-4 text-xs">
                {/* Clean Clickable Concept ID Mapping */}
                {previewMapping && (
                  <div className="space-y-2">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                      Concepts ({previewMapping.conceptIds.length}) — Click to jump to concept note
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {previewMapping.conceptIds.map((cid) => {
                        const cInfo = getConceptInfo(cid);
                        const cNotes = cInfo?.noteIds ?? [];
                        const isProv = cInfo?.isProvisional;

                        if (cNotes.length === 1) {
                          const nid = cNotes[0];
                          const note = getNoteById(nid);
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => {
                                setPreviewProblem(null);
                                onNavigateToNote?.(nid, cid);
                              }}
                              title={`Open ${cid} in ${note?.title ?? nid}`}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] border transition-colors cursor-pointer ${
                                isProv
                                  ? 'bg-amber-950/30 hover:bg-amber-950/60 text-amber-200 border-amber-800/60'
                                  : 'bg-zinc-900 hover:bg-emerald-950/60 text-zinc-200 border-zinc-700/80 hover:border-emerald-700'
                              }`}
                            >
                              <span className={isProv ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                                {cid}
                              </span>
                              {cInfo && <span>— {cInfo.name}</span>}
                              <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-emerald-300 text-[10px] font-bold inline-flex items-center gap-0.5">
                                {nid}
                                <ArrowUpRight className="w-3 h-3" />
                              </span>
                            </button>
                          );
                        }

                        if (cNotes.length > 1) {
                          return (
                            <div
                              key={cid}
                              className={`inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] border ${
                                isProv
                                  ? 'bg-amber-950/30 text-amber-200 border-amber-800/60'
                                  : 'bg-zinc-900 text-zinc-200 border-zinc-700/80'
                              }`}
                            >
                              <span className={isProv ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                                {cid}
                              </span>
                              {cInfo && <span>— {cInfo.name}</span>}
                              <div className="inline-flex items-center gap-1 ml-0.5">
                                {cNotes.map((nid) => {
                                  const note = getNoteById(nid);
                                  return (
                                    <button
                                      key={nid}
                                      type="button"
                                      onClick={() => {
                                        setPreviewProblem(null);
                                        onNavigateToNote?.(nid, cid);
                                      }}
                                      title={`Open ${cid} in ${note?.title ?? nid}`}
                                      className="px-1.5 py-0.5 rounded bg-emerald-950/80 hover:bg-emerald-700 text-emerald-300 hover:text-white border border-emerald-800/70 text-[10px] font-bold inline-flex items-center gap-0.5 cursor-pointer transition-colors"
                                    >
                                      {nid}
                                      <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        }

                        return (
                          <span
                            key={cid}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] border bg-zinc-900/70 text-zinc-400 border-zinc-800"
                          >
                            <span className="font-bold text-zinc-300">{cid}</span>
                            {cInfo && <span>— {cInfo.name}</span>}
                            <span className="text-[10px] text-zinc-500">(Notes soon)</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Placement Scenario */}
                <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-900/40 text-cyan-200 space-y-1.5 leading-relaxed">
                  <span className="font-bold text-cyan-400 block uppercase text-[10px]">
                    Real-World Engineering Scenario
                  </span>
                  <p className="whitespace-pre-line text-slate-300">
                    {previewProblem.scenario.replace(/### Real-World Placement Scenario\n/, '')}
                  </p>
                </div>

                {/* Problem Statement */}
                <div className="space-y-1.5">
                  <span className="font-bold text-slate-400 uppercase text-[10px]">
                    Problem Statement
                  </span>
                  <p className="text-slate-200 leading-relaxed whitespace-pre-line bg-slate-900 p-3.5 rounded-xl border border-slate-800">
                    {previewProblem.problemStatement}
                  </p>
                </div>

                {/* Target Complexity & Constraints */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Constraints</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-[11px]">
                      {previewProblem.constraints.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Companies Hiring</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {previewProblem.companies.map((c, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[11px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                <span className="text-slate-500 text-xs">
                  Target: {previewProblem.timeComplexity} Time • {previewProblem.spaceComplexity} Space
                </span>
                <button
                  onClick={() => {
                    onSelectProblem(previewProblem.id);
                    setPreviewProblem(null);
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-950 transition-all cursor-pointer"
                >
                  <span>Launch in C++ Coding Lab</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
};
