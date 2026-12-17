import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Pencil,
  Code2,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Zap,
  Keyboard,
  Terminal,
  Crown,
  Lock,
  ArrowLeft,
  Sparkles,
  Layers
} from 'lucide-react';
import { NavigationTab } from '../types';
import { traceCppCode, TraceStep } from '../services/cppTracerEngine';
import { getProblemById } from '../data/placementQuestionBank';

interface VisualizerPageViewProps {
  initialCode?: string;
  initialInput?: string;
  problemId?: string;
  isProMember?: boolean;
  onOpenProUpgrade?: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const VisualizerPageView: React.FC<VisualizerPageViewProps> = ({
  initialCode,
  initialInput = '',
  problemId = 'ARR-001',
  isProMember = false,
  onOpenProUpgrade,
  onNavigateTab
}) => {
  const currentProblem = getProblemById(problemId) || getProblemById('ARR-001')!;

  const PRO_DEMO_CODE = `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<long long> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    long long minVal = arr[0];
    long long maxVal = arr[0];

    for (int i = 1; i < n; i++) {
        if (arr[i] < minVal) minVal = arr[i];
        if (arr[i] > maxVal) maxVal = arr[i];
    }

    cout << minVal << " " << maxVal << "\\n";
    return 0;
}`;

  const PRO_DEMO_INPUT = '5\n10 1 7 6 8';

  const defaultCode = isProMember
    ? initialCode || currentProblem.starterCode || PRO_DEMO_CODE
    : PRO_DEMO_CODE;

  const defaultInput = isProMember
    ? initialInput || (currentProblem.testCases && currentProblem.testCases[0]?.input) || PRO_DEMO_INPUT
    : PRO_DEMO_INPUT;

  const [code, setCode] = useState<string>(defaultCode);
  const [stdinInput, setStdinInput] = useState<string>(defaultInput);
  const [draftCode, setDraftCode] = useState<string>(defaultCode);
  const [draftInput, setDraftInput] = useState<string>(defaultInput);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [byteDetails, setByteDetails] = useState<'show' | 'hide'>('show');
  const [steps, setSteps] = useState<TraceStep[]>(() => traceCppCode(defaultCode, defaultInput));
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [hoveredCell, setHoveredCell] = useState<{ varName: string; index: number; val: any; addr?: string } | null>(null);

  // Stepping & Playback State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.5 | 1 | 2>(1);

  // Update trace whenever code or stdin changes
  const handleRetrace = (targetCode: string = code, targetInput: string = stdinInput) => {
    const newSteps = traceCppCode(targetCode, targetInput);
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setIsPlaying(false);
  };

  // Synchronize when initial props or Pro tier change
  useEffect(() => {
    const nextCode = isProMember ? initialCode || defaultCode : PRO_DEMO_CODE;
    const nextInput = isProMember ? initialInput || defaultInput : PRO_DEMO_INPUT;
    setCode(nextCode);
    setDraftCode(nextCode);
    setStdinInput(nextInput);
    setDraftInput(nextInput);
    if (!isProMember) setIsEditMode(false);
    handleRetrace(nextCode, nextInput);
  }, [initialCode, initialInput, isProMember]);

  const handleRunVisualization = () => {
    setCode(draftCode);
    setStdinInput(draftInput);
    handleRetrace(draftCode, draftInput);
    setIsEditMode(false);
  };

  const totalSteps = steps.length;
  const activeStep: TraceStep = steps[currentStepIdx] || {
    stepNumber: 1,
    totalSteps: 1,
    executedLine: 1,
    nextLine: 2,
    stdout: '',
    stackFrames: [{ name: 'main', variables: [] }],
    heapObjects: [],
    explanation: 'Ready to trace execution.'
  };

  const codeLines = code.split('\n');

  const handleFirst = () => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    setCurrentStepIdx((s) => Math.max(0, s - 1));
  };

  const handleNext = () => {
    setCurrentStepIdx((s) => Math.min(totalSteps - 1, s + 1));
  };

  const handleLast = () => {
    setCurrentStepIdx(totalSteps - 1);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (currentStepIdx >= totalSteps - 1) {
      setCurrentStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  // Auto-play timer
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      const intervalMs = Math.round(1100 / playbackSpeed);
      timer = setInterval(() => {
        setCurrentStepIdx((s) => {
          if (s >= totalSteps - 1) {
            setIsPlaying(false);
            return s;
          }
          return s + 1;
        });
      }, intervalMs);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying, playbackSpeed, totalSteps]);

  // Keyboard navigation (Arrow keys ← / →, Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLInputElement ||
        isEditMode
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentStepIdx((s) => Math.min(totalSteps - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentStepIdx((s) => Math.max(0, s - 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentStepIdx(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentStepIdx(totalSteps - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSteps, isEditMode]);

  const activeStackFrame = activeStep.stackFrames[0] || { name: 'main', variables: [] };

  return (
    <div className="flex-1 py-4 sm:py-6 px-3 sm:px-6 max-w-7xl mx-auto w-full font-sans select-none space-y-5 animate-in fade-in duration-300">

      {/* 0. TRACEON PRO FEATURE BANNER + DEMO INDICATOR (Shown when not Pro) */}
      {!isProMember && (
        <div className="space-y-3">
          <div className="w-full bg-slate-950 text-white rounded-3xl border-2 border-amber-500/40 shadow-xl p-6 sm:p-8 relative overflow-hidden space-y-5">
            <div className="absolute -right-16 -top-16 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-mono font-black uppercase tracking-wider">
                <Crown className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                <span>TraceON Pro Feature</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-300 text-[11px] font-mono font-bold">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Pro Tier Required for Custom Code</span>
              </span>
            </div>

            <div className="relative z-10 space-y-2.5 max-w-3xl">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Interactive C++ Memory &amp; Pointer Visualizer
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Custom C++17 code &amp; Coding Lab memory tracing is reserved for <strong className="text-amber-300">TraceON Pro</strong> users. Explore the live interactive sample demo below to see how stack frames, array RAM tiles, and step-by-step execution work when you upgrade.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  icon: Layers,
                  title: 'Stack & Heap Frames',
                  desc: 'Inspect local variables, pointers, and dynamic objects frame by frame.'
                },
                {
                  icon: Terminal,
                  title: 'Line-by-Line Stepper',
                  desc: 'Step forward/backward through C++ control flow with live stdin.'
                },
                {
                  icon: Sparkles,
                  title: 'RAM Address & Hex Tiles',
                  desc: 'Visualize contiguous array indices and memory address offsets.'
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1"
                  >
                    <Icon className="w-4 h-4 text-amber-400" />
                    <div className="text-xs font-black text-white">{item.title}</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="relative z-10 pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => (onOpenProUpgrade ? onOpenProUpgrade() : onNavigateTab('profile-settings'))}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-mono text-xs font-black shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer transition-all"
              >
                <Crown className="w-4 h-4" />
                <span>Unlock in Profile &amp; Settings &rarr; TraceON Pro</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('coding-lab')}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Coding Lab</span>
              </button>
            </div>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Interactive Pro Demo Preview &bull; Step through the sample Min/Max C++17 trace below</span>
            </span>
            <span className="text-[11px] font-bold text-amber-800">
              Custom code editing locked (PRO)
            </span>
          </div>
        </div>
      )}

      {/* 1. UPSIDE SLIDING EDIT DRAWER (Sleek Blue Tech Style — Pro Unlocked) */}
      {isProMember && isEditMode && (
        <div className="bg-[#0f172a] text-slate-100 rounded-2xl border border-blue-900/80 p-4 sm:p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-4 duration-200 ring-1 ring-blue-500/20">
          <div className="flex items-center justify-between border-b border-blue-900/60 pb-3">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-mono font-bold text-sky-100 tracking-wide">
                Edit C++ Source Code &amp; Program Input (stdin)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRunVisualization}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all cursor-pointer active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Update &amp; Re-trace</span>
              </button>
              <button
                onClick={() => setIsEditMode(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* C++ Source Code */}
            <div className="lg:col-span-8 space-y-1.5">
              <label className="text-xs font-mono text-sky-300 block font-bold">
                C++ Source Code
              </label>
              <textarea
                value={draftCode}
                onChange={(e) => setDraftCode(e.target.value)}
                rows={11}
                spellCheck={false}
                className="w-full p-3.5 bg-[#070e1e] text-sky-100 rounded-xl font-mono text-xs leading-5 border border-blue-900/80 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-inner selection:bg-blue-600 selection:text-white"
                placeholder="Write or paste your C++ code here..."
              />
            </div>

            {/* Program Input (stdin for cin) */}
            <div className="lg:col-span-4 space-y-1.5">
              <label className="text-xs font-mono text-sky-300 block font-bold">
                Program Input (stdin for cin &gt;&gt;)
              </label>
              <p className="text-[11px] text-slate-400 leading-normal">
                Supplied to <code className="text-emerald-400 font-mono font-bold bg-emerald-950/40 px-1 py-0.5 rounded border border-emerald-800/60">cin &gt;&gt;</code>. Space or newline separated.
              </p>
              <textarea
                value={draftInput}
                onChange={(e) => setDraftInput(e.target.value)}
                rows={10}
                spellCheck={false}
                className="w-full p-3.5 bg-[#070e1e] text-emerald-300 rounded-xl font-mono text-xs border border-blue-900/80 focus:outline-none focus:ring-2 focus:ring-emerald-400 leading-relaxed font-bold shadow-inner selection:bg-emerald-600 selection:text-white"
                placeholder="e.g.&#10;5&#10;10 1 7 6 8"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. MAIN VISUALIZER CARD (Full-Width Stepper Deck + Expansive Visualizer Stage) */}
      <div className="bg-white border border-slate-300 rounded-2xl shadow-md overflow-hidden">

        {/* ===============================================================
            MASTER EXECUTION CONTROL DECK (TOP FULL-WIDTH STEPPER BAR)
            Placed prominently where the user can see code & whole visualization!
            =============================================================== */}
        <div className="bg-slate-50 border-b border-slate-200 p-3 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3 shadow-2xs select-none">

          {/* Group 1: 3D Physical Mechanical Stepper Buttons & Auto-Play */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={handleFirst}
              disabled={currentStepIdx === 0}
              className="px-3 py-1.5 bg-white border border-slate-300 border-b-2 border-b-slate-400 hover:bg-slate-100 active:border-b active:translate-y-0.5 disabled:opacity-40 disabled:hover:bg-white rounded-lg text-xs font-mono font-bold text-slate-700 shadow-2xs transition-all cursor-pointer flex items-center gap-1"
              title="First step (Home key)"
            >
              <ChevronFirst className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">First</span>
            </button>

            <button
              onClick={handlePrev}
              disabled={currentStepIdx === 0}
              className="px-3.5 py-1.5 bg-white border border-slate-300 border-b-2 border-b-slate-400 hover:bg-slate-100 active:border-b active:translate-y-0.5 disabled:opacity-40 disabled:hover:bg-white rounded-lg text-xs font-mono font-bold text-slate-700 shadow-2xs transition-all cursor-pointer flex items-center gap-1"
              title="Previous step (Left Arrow ←)"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            {/* Primary Action Button: Next > (Emerald Glow & Mechanical Press) */}
            <button
              onClick={handleNext}
              disabled={currentStepIdx >= totalSteps - 1}
              className="px-4 py-1.5 bg-emerald-50 border border-emerald-400 border-b-3 border-b-emerald-600 hover:bg-emerald-100 active:border-b active:translate-y-0.5 disabled:opacity-40 disabled:bg-slate-100 disabled:border-slate-300 disabled:text-slate-400 rounded-lg text-xs font-mono font-bold text-emerald-950 shadow-xs transition-all cursor-pointer flex items-center gap-1.5 ring-1 ring-emerald-500/20"
              title="Next step (Right Arrow → or Space)"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={handleLast}
              disabled={currentStepIdx >= totalSteps - 1}
              className="px-3 py-1.5 bg-white border border-slate-300 border-b-2 border-b-slate-400 hover:bg-slate-100 active:border-b active:translate-y-0.5 disabled:opacity-40 disabled:hover:bg-white rounded-lg text-xs font-mono font-bold text-slate-700 shadow-2xs transition-all cursor-pointer flex items-center gap-1"
              title="Last step (End key)"
            >
              <span className="hidden sm:inline">Last</span>
              <ChevronLast className="w-3.5 h-3.5" />
            </button>

            {/* Auto Play / Pause Toggle */}
            <div className="h-5 w-px bg-slate-300 mx-1 hidden sm:block" />

            <button
              onClick={handleTogglePlay}
              disabled={currentStepIdx >= totalSteps - 1 && !isPlaying}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${isPlaying
                ? 'bg-amber-100 border-amber-400 text-amber-900 border-b-2 border-b-amber-500 shadow-2xs animate-pulse'
                : 'bg-white border-slate-300 border-b-2 border-b-slate-400 text-slate-700 hover:bg-slate-100 shadow-2xs'
                }`}
              title={isPlaying ? 'Pause Auto-Play' : 'Auto-Step through execution'}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-amber-700" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-slate-700" />
                  <span>Auto</span>
                </>
              )}
            </button>

            {/* Speed selector */}
            {isPlaying && (
              <div className="flex items-center gap-1 bg-slate-200/80 p-0.5 rounded-lg text-[10px] font-mono">
                {[0.5, 1, 2].map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setPlaybackSpeed(sp as 0.5 | 1 | 2)}
                    className={`px-1.5 py-0.5 rounded ${playbackSpeed === sp ? 'bg-white font-bold shadow-2xs text-slate-900' : 'text-slate-600'}`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Group 2: Full Scrubber Track with Real-Time Step Counter */}
          <div className="flex-1 max-w-md w-full px-2 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={Math.max(0, totalSteps - 1)}
              value={currentStepIdx}
              onChange={(e) => setCurrentStepIdx(parseInt(e.target.value, 10))}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 hover:accent-emerald-700 transition-all"
              title="Scrub smoothly across execution steps"
            />
            <div className="text-xs font-mono text-slate-700 font-bold whitespace-nowrap bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs">
              Step <span className="text-emerald-700 font-extrabold">{currentStepIdx + 1}</span> / {Math.max(1, totalSteps)}
            </div>
          </div>

          {/* Group 3: Keyboard Navigation Tip & Master Edit Code Button */}
          <div className="flex items-center gap-2 text-xs">
            {/* Keyboard shortcut hint */}
            <div className="hidden xl:flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-200/60 px-2 py-1 rounded" title="Use Arrow Keys or Space to step">
              <Keyboard className="w-3 h-3 text-slate-400" />
              <span>← / →</span>
            </div>

            {/* "Edit Code" Master Button (Gated in Demo Preview unless Pro) */}
            <button
              onClick={() => {
                if (!isProMember) {
                  if (onOpenProUpgrade) onOpenProUpgrade();
                  else onNavigateTab('profile-settings');
                  return;
                }
                setDraftCode(code);
                setDraftInput(stdinInput);
                setIsEditMode((prev) => !prev);
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                isProMember
                  ? 'border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
              title={
                isProMember
                  ? 'Edit C++ source code & input'
                  : 'Upgrade to TraceON Pro to edit & trace custom C++ code'
              }
            >
              {isProMember ? (
                <>
                  <Pencil className="w-3.5 h-3.5 text-sky-700" />
                  <span>Edit Code</span>
                </>
              ) : (
                <>
                  <Crown className="w-3.5 h-3.5 text-amber-600" />
                  <span>Edit Code &bull; PRO</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* ===============================================================
            MAIN SPLIT WORKSPACE:
            LEFT: Compact C++ Code Terminal (33% width)
            RIGHT: Expansive Real-Time 3D Data Structure Stage (67% width)
            =============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px] divide-y lg:divide-y-0 lg:divide-x divide-slate-200">

          {/* ===============================================================
              LEFT PANEL (4 COLS): DARK C++ CODE IDE
              =============================================================== */}
          <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between bg-[#0b1324] text-slate-100 border-r border-slate-800">
            <div className="space-y-3">

              <div className="flex items-center justify-between text-xs pb-1.5 border-b border-slate-800/80">
                <span className="font-mono font-bold text-sky-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <Code2 className="w-3.5 h-3.5 text-sky-400" />
                  C++ Source IDE
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                  {codeLines.length} lines
                </span>
              </div>

              {/* Code Window with Python Tutor Arrow Gutter & 3D Execution Beam (Dark Theme) */}
              <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#050914] shadow-inner">
                <div className="p-2 font-mono text-[11.5px] leading-5.5 select-text overflow-x-auto max-h-[500px]">
                  {codeLines.map((line, idx) => {
                    const lineNum = idx + 1;
                    const isExecuted = activeStep.executedLine === lineNum;
                    const isNext = activeStep.nextLine === lineNum;

                    return (
                      <div
                        key={lineNum}
                        className={`flex items-center min-h-[22px] transition-all duration-200 ${isExecuted
                          ? 'bg-[#064e3b]/40 border-l-4 border-emerald-400 text-emerald-100 font-semibold'
                          : isNext
                            ? 'bg-[#881337]/40 border-l-4 border-rose-500 text-rose-100 font-semibold'
                            : 'hover:bg-slate-800/40 text-slate-300'
                          }`}
                      >
                        {/* Animated Arrow Gutter */}
                        <div className="w-7 flex-shrink-0 flex items-center justify-center select-none text-base font-bold leading-none">
                          {isExecuted && (
                            <span
                              className="text-emerald-400 font-black text-sm transition-transform duration-200 scale-110 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)]"
                              title="line that just executed"
                            >
                              ➔
                            </span>
                          )}
                          {isNext && !isExecuted && (
                            <span
                              className="text-rose-400 font-black text-sm transition-transform duration-200 animate-pulse drop-shadow-[0_0_6px_rgba(244,63,94,0.6)]"
                              title="next line to execute"
                            >
                              ➡
                            </span>
                          )}
                        </div>

                        {/* Line Number */}
                        <span
                          className={`w-7 text-right pr-2 select-none text-[11px] flex-shrink-0 font-mono ${isExecuted
                            ? 'text-emerald-400 font-bold'
                            : isNext
                              ? 'text-rose-400 font-bold'
                              : 'text-slate-600'
                            }`}
                        >
                          {lineNum}
                        </span>

                        {/* Code Content */}
                        <span
                          className={`whitespace-pre font-mono text-[11.5px] pr-2 ${isExecuted
                            ? 'text-emerald-100'
                            : isNext
                              ? 'text-rose-100'
                              : 'text-slate-200'
                            }`}
                        >
                          {line || ' '}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Status Indicator Legend */}
              <div className="flex items-center justify-start gap-4 text-[11px] font-sans text-slate-400 pt-0.5 pl-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-400 font-extrabold text-sm">➔</span>
                  <span className="text-slate-300">executed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-rose-400 font-extrabold text-sm">➡</span>
                  <span className="text-slate-300">next line</span>
                </div>
              </div>

              {/* C/C++ details dropdown (Dark Standard) */}
              <div className="pt-2 pl-1 border-t border-slate-800/80 flex items-center gap-2 text-xs font-sans text-slate-300">
                <span className="font-medium text-slate-400">C/C++ details:</span>
                <select
                  value={byteDetails}
                  onChange={(e) => setByteDetails(e.target.value as 'show' | 'hide')}
                  className="px-2 py-1 bg-[#060a14] border border-slate-700 rounded-lg text-xs font-sans text-slate-200 shadow-2xs hover:border-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                >
                  <option value="show">show byte representations</option>
                  <option value="hide">hide byte representations</option>
                </select>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-500 pt-4 border-t border-slate-800/80 text-center">
              Stepping shortcuts: <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-300 font-bold">←</kbd> / <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-300 font-bold">→</kbd>
            </div>
          </div>

          {/* ===============================================================
              RIGHT PANEL (8 COLS): EXPANSIVE 3D VISUALIZATION STAGE
              Sufficient space for all memory, vectors, pointers, stack and heap
              =============================================================== */}
          <div className="lg:col-span-8 p-4 sm:p-6 bg-white flex flex-col justify-between space-y-5">
            <div className="space-y-5">

              {/* Row 1: Program Input (stdin) & Output (stdout) Streams */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

                {/* Program Input Box */}
                <div className="space-y-1">
                  <div className="text-[11px] font-sans text-slate-700 font-bold flex items-center gap-1">
                    <Terminal className="w-3.5 h-3.5 text-slate-500" />
                    Program input (stdin):
                  </div>
                  <div className="border border-slate-300 rounded-lg p-2.5 font-mono text-xs text-slate-800 bg-[#fafafa] min-h-[46px] max-h-[85px] overflow-y-auto whitespace-pre shadow-2xs">
                    {stdinInput || <span className="text-slate-400 italic">No stdin provided</span>}
                  </div>
                </div>

                {/* Print Output Terminal */}
                <div className="space-y-1">
                  <div className="text-[11px] font-sans text-slate-700 font-bold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    Print output (stdout)
                  </div>
                  <div className="border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-emerald-400 bg-[#070e1e] min-h-[46px] max-h-[85px] overflow-y-auto whitespace-pre shadow-inner">
                    {activeStep.stdout || <span className="text-slate-600 italic font-sans">// awaiting output...</span>}
                  </div>
                </div>
              </div>

              {/* Row 2: Architecture Stage Headers (Stack & Heap) */}
              <div className="flex items-center justify-between text-xs font-sans text-slate-700 pt-1 pb-1 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-800 uppercase tracking-wide text-[11px]">
                    Stack Memory &amp; Local Frames
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    (Variables &amp; Vectors)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-800 uppercase tracking-wide text-[11px]">
                    Dynamic Heap
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    (Allocations &amp; Nodes)
                  </span>
                </div>
              </div>

              {/* Row 3: 3D Stack Frame Box (#eaf2fa background with 3D Depth) & Heap Space */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

                {/* Stack Main Frame (Takes 8 of 12 cols in wide view) */}
                <div className="xl:col-span-8 bg-[#eaf2fa] border border-[#bcd4ed] shadow-[0_4px_0_0_#9bbddb,0_6px_14px_rgba(0,0,0,0.03)] rounded-2xl p-4 space-y-3.5">

                  {/* Frame Header */}
                  <div className="flex items-center justify-between font-sans text-xs font-bold text-slate-800 pb-2 border-b border-[#ccdff2]">
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-600 text-white font-mono text-[10px] px-2 py-0.5 rounded-md font-bold">
                        FRAME
                      </span>
                      <span className="text-sm">{activeStackFrame.name || 'main'}()</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 font-normal bg-white/70 px-2 py-0.5 rounded border border-[#ccdff2]">
                      Stack Pointer (SP): 0x7ffd98
                    </span>
                  </div>

                  {/* Frame Variables with 3D Elements */}
                  <div className="space-y-3.5">
                    {activeStackFrame.variables.length === 0 ? (
                      <div className="text-[11px] font-mono text-slate-400 italic py-2 text-center">
                        No local variables allocated yet.
                      </div>
                    ) : (
                      activeStackFrame.variables.map((v, vIdx) => {
                        // ===================================================
                        // VECTOR / ARRAY: TACTILE 3D CONTIGUOUS RAM CELLS
                        // ===================================================
                        if (v.isArray && v.arrayElements) {
                          const elemType = v.elementType || 'long long';

                          return (
                            <div
                              key={vIdx}
                              className="pt-2 border-t border-[#ccdff2] first:border-t-0 space-y-2"
                            >
                              <div className="flex items-baseline justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-blue-200 shadow-2xs">
                                    {v.name}
                                  </span>
                                  <span className="font-sans text-[11px] text-slate-600 font-medium">
                                    {v.type} (length {v.arrayElements.length})
                                  </span>
                                </div>
                              </div>

                              {/* 3D Array Memory Blocks Deck (Wide Canvas with dedicated unclipped pointer slots) */}
                              <div className="overflow-x-auto pb-2 pt-1 px-1">
                                <div className="flex items-end gap-2.5 min-w-max p-1">
                                  {v.arrayElements.map((val, i) => {
                                    const isHighlighted = v.highlightIndices?.includes(i);

                                    // Detect dynamic pointer markers pointing to this index (e.g. i=0, left=0, minVal, etc.)
                                    const matchingMarkers = (v.pointerMarkers || []).filter(
                                      (m) => m.targetIndex === i
                                    );

                                    return (
                                      <div
                                        key={i}
                                        className="flex flex-col items-center gap-1.5"
                                        style={{ minWidth: '60px' }}
                                      >
                                        {/* Dedicated Pointer Indicator Slot (Never clipped, always 100% visible) */}
                                        <div className="h-6 flex items-center justify-center">
                                          {matchingMarkers.length > 0 ? (
                                            <div className="flex items-center gap-1 bg-amber-500 text-white text-[9.5px] font-extrabold font-mono px-2 py-0.5 rounded-full shadow-md whitespace-nowrap animate-bounce">
                                              <span>{matchingMarkers.map((m) => m.label || m.varName).join(', ')}</span>
                                              <span className="text-[10px]">↓</span>
                                            </div>
                                          ) : isHighlighted ? (
                                            <div className="bg-amber-500 text-white text-[9px] font-extrabold font-mono px-2 py-0.5 rounded-full shadow-xs whitespace-nowrap">
                                              *{v.name}[{i}] ↓
                                            </div>
                                          ) : null}
                                        </div>

                                        {/* 3D Array Cell Tile */}
                                        <div
                                          onMouseEnter={() => setHoveredCell({ varName: v.name, index: i, val })}
                                          onMouseLeave={() => setHoveredCell(null)}
                                          className={`w-full flex flex-col items-center rounded-xl border transition-all duration-200 select-none cursor-pointer ${isHighlighted
                                            ? 'scale-105 bg-amber-50 border-amber-400 shadow-[0_6px_12px_rgba(245,158,11,0.25)] ring-2 ring-amber-400'
                                            : 'bg-white border-slate-300 shadow-[0_3px_0_0_#cbd5e1] hover:-translate-y-0.5 hover:shadow-[0_5px_0_0_#94a3b8]'
                                            }`}
                                        >
                                          {/* Index Header */}
                                          <div className="text-[10px] font-mono text-slate-500 font-bold pt-1 pb-0.5">
                                            [{i}]
                                          </div>

                                          {/* Yellow Type Header (#fff9c4) */}
                                          <div className="text-[8.5px] font-mono text-slate-800 bg-[#fff9c4] w-full text-center py-0.5 border-y border-slate-200 font-semibold">
                                            {elemType}
                                          </div>

                                          {/* Cell Value */}
                                          <div className={`font-mono text-sm py-1.5 px-2.5 ${isHighlighted ? 'font-black text-amber-950' : 'font-bold text-slate-900'}`}>
                                            {val}
                                          </div>

                                          {/* Byte Representation (Hex) */}
                                          {byteDetails === 'show' && (
                                            <div className="text-[8px] font-mono text-slate-600 bg-slate-100 w-full text-center py-0.5 border-t border-slate-200 font-medium" title="Hexadecimal Byte Representation">
                                              0x{Math.abs(Number(val) || 0).toString(16).toUpperCase().padStart(4, '0')}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Interactive Cell Tooltip Indicator */}
                              {hoveredCell && hoveredCell.varName === v.name && (
                                <div className="text-[11px] font-mono text-emerald-900 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 flex items-center justify-between animate-in fade-in">
                                  <div>
                                    <strong className="text-emerald-700">{v.name}[{hoveredCell.index}]</strong> = {hoveredCell.val} ({elemType})
                                  </div>
                                  <span className="text-emerald-800 font-semibold">
                                    Element [{hoveredCell.index}] of {v.arrayElements.length}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        }

                        // ===================================================
                        // SCALAR VARIABLE (n, minVal, maxVal, i, ans)
                        // ===================================================
                        return (
                          <div
                            key={vIdx}
                            className="pt-2 border-t border-[#ccdff2] first:border-t-0 flex items-center justify-between text-xs font-mono"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-blue-200">
                                {v.name}
                              </span>
                              <span className="text-[10px] font-sans text-slate-500">
                                {v.type}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              {byteDetails === 'show' && typeof v.value === 'number' && (
                                <span className="text-[9.5px] font-mono text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                                  0x{Math.abs(v.value).toString(16).toUpperCase().padStart(4, '0')}
                                </span>
                              )}
                              {/* 3D Elevated Tile */}
                              <div className="bg-white border border-[#bcd4ed] shadow-[0_2px_0_0_#9bbddb] rounded-md px-3 py-1 font-extrabold text-slate-900 hover:scale-105 transition-transform text-sm">
                                {String(v.value)}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Dynamic Heap Space & Nodes (Takes 4 of 12 cols in wide view) */}
                <div className="xl:col-span-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>Heap Allocations</span>
                    <span className="text-[10px] font-mono text-slate-400">new / malloc</span>
                  </div>

                  {(!activeStep.heapObjects || activeStep.heapObjects.length === 0) ? (
                    <div className="border border-dashed border-slate-300 rounded-2xl p-5 text-center space-y-2 bg-slate-50/60 min-h-[140px] flex flex-col justify-center">
                      <div className="text-xs font-mono text-slate-400 italic">
                        &lt;empty heap&gt;
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Dynamic memory allocations (<code className="font-mono text-emerald-700 font-bold">new Node</code>, pointers) appear here in 3D.
                      </p>
                    </div>
                  ) : (
                    activeStep.heapObjects.map((h, hIdx) => (
                      <div
                        key={hIdx}
                        className="bg-emerald-50/90 border border-emerald-300 shadow-[0_3px_0_0_#6ee7b7] rounded-xl p-3 text-xs font-mono space-y-1.5 animate-in zoom-in-95 duration-200"
                      >
                        <div className="flex items-center justify-between border-b border-emerald-200 pb-1">
                          <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            {h.type}
                          </span>
                          <span className="text-[10px] text-emerald-800 font-bold bg-white px-1.5 py-0.5 rounded border border-emerald-200">
                            {h.address}
                          </span>
                        </div>
                        {h.fields.map((f, fIdx) => (
                          <div key={fIdx} className="flex justify-between items-center text-[11.5px] pt-1">
                            <span className="text-slate-600 font-medium">{f.name}:</span>
                            <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-emerald-100 shadow-2xs">
                              {f.isPointer ? (
                                <span className="text-cyan-700 font-bold">
                                  ➔ {f.targetAddress || 'nullptr'}
                                </span>
                              ) : (
                                String(f.value)
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Row 4: Bottom Step Execution Insight Banner */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-sans text-slate-700 flex items-start gap-2.5 shadow-2xs">
              <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-700 mt-0.5 flex-shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-xs leading-relaxed">
                <strong className="text-slate-900 font-mono font-bold mr-1.5">
                  Step {activeStep.stepNumber} Insight:
                </strong>
                {activeStep.explanation || `Executing line ${activeStep.executedLine}. Next is line ${activeStep.nextLine}.`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
