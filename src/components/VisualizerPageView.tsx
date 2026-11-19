import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Code2,
  RefreshCw
} from 'lucide-react';
import { NavigationTab } from '../types';
import { traceCppCode, TraceStep } from '../services/cppTracerEngine';
import { getProblemById } from '../data/placementQuestionBank';

interface VisualizerPageViewProps {
  initialCode?: string;
  initialInput?: string;
  problemId?: string;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const VisualizerPageView: React.FC<VisualizerPageViewProps> = ({
  initialCode,
  initialInput = '',
  problemId = 'ARR-001',
  onNavigateTab
}) => {
  const currentProblem = getProblemById(problemId) || getProblemById('ARR-001')!;

  const defaultCode =
    initialCode ||
    currentProblem.starterCode ||
    `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int a[] = {1, 1, 2, 2, 3, 4, 4, 5};
    int size = 8;

    cout << a[0] << " ";

    for(int i = 1; i < size; i++) {
        if(a[i] != a[i - 1]) {
            cout << a[i] << " ";
        }
    }
    return 0;
}`;

  const defaultInput =
    initialInput ||
    (currentProblem.testCases && currentProblem.testCases[0]?.input) ||
    '5\n10 1 7 6 8';

  const [code, setCode] = useState<string>(defaultCode);
  const [stdinInput, setStdinInput] = useState<string>(defaultInput);
  const [steps, setSteps] = useState<TraceStep[]>(() => traceCppCode(defaultCode, defaultInput));
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1000); // ms
  const [isEditingCode, setIsEditingCode] = useState<boolean>(false);
  const playTimerRef = useRef<any>(null);

  // Update trace whenever code or stdin changes
  const handleRetrace = (targetCode: string = code, targetInput: string = stdinInput) => {
    setIsPlaying(false);
    const newSteps = traceCppCode(targetCode, targetInput);
    setSteps(newSteps);
    setCurrentStepIdx(0);
  };

  // Synchronize when initial props change
  useEffect(() => {
    if (initialCode) setCode(initialCode);
    if (initialInput) setStdinInput(initialInput);
    handleRetrace(initialCode || defaultCode, initialInput || defaultInput);
  }, [initialCode, initialInput]);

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

  // Auto-play timer
  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setCurrentStepIdx((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, playbackSpeed);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, totalSteps, playbackSpeed]);

  const handleFirst = () => {
    setIsPlaying(false);
    setCurrentStepIdx(0);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setCurrentStepIdx((s) => Math.max(0, s - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setCurrentStepIdx((s) => Math.min(totalSteps - 1, s + 1));
  };

  const handleLast = () => {
    setIsPlaying(false);
    setCurrentStepIdx(totalSteps - 1);
  };

  const activeStackFrame = activeStep.stackFrames[0] || { name: 'main', variables: [] };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans select-none pb-12">
      {/* 1. TOP DEDICATED HEADER BAR */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('coding-lab')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold text-xs transition-colors cursor-pointer"
            title="Return to Coding Lab"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Coding Lab</span>
          </button>

          <div className="h-5 w-px bg-slate-300 hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <h1 className="text-sm font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
              <span>TraceON</span>
              <span className="text-emerald-600 font-mono">C++ Visualizer</span>
            </h1>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
              Python Tutor Standard
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Current Problem Pill */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-600">
            <span className="font-bold text-slate-900">{currentProblem.id}:</span>
            <span className="truncate max-w-[200px]">{currentProblem.title}</span>
          </div>

          <button
            onClick={() => setIsEditingCode(!isEditingCode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              isEditingCode
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{isEditingCode ? 'Viewing Visualizer' : 'Edit Code / Stdin'}</span>
          </button>
        </div>
      </header>

      {/* 2. OPTIONAL CODE & STDIN EDITOR DRAWER */}
      {isEditingCode && (
        <div className="bg-slate-900 text-slate-200 border-b border-slate-800 p-4 sm:p-6 space-y-4 animate-in slide-in-from-top-3 duration-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 space-y-1.5">
              <label className="text-xs font-mono text-slate-400 block font-bold">
                C++ Source Code
              </label>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={10}
                className="w-full p-3 bg-black/60 text-slate-100 rounded-xl font-mono text-xs border border-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                placeholder="Write or paste your C++ code here..."
              />
            </div>

            <div className="lg:col-span-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 block font-bold">
                  Standard Input (stdin for cin &gt;&gt;)
                </label>
                <textarea
                  value={stdinInput}
                  onChange={(e) => setStdinInput(e.target.value)}
                  rows={6}
                  className="w-full p-3 bg-black/60 text-emerald-300 rounded-xl font-mono text-xs border border-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  placeholder="e.g. 5\n10 1 7 6 8"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => {
                    handleRetrace(code, stdinInput);
                    setIsEditingCode(false);
                  }}
                  className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Update &amp; Re-trace</span>
                </button>
                <button
                  onClick={() => setIsEditingCode(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN FULL-WIDTH PYTHON TUTOR VISUALIZER WORKSPACE */}
      <main className="max-w-7xl mx-auto w-full p-3 sm:p-6 flex-1 flex flex-col space-y-4">
        <div className="bg-white rounded-3xl border border-slate-300 shadow-xl overflow-hidden flex flex-col">
          {/* Header Sub-bar */}
          <div className="px-5 py-3 bg-slate-100/90 border-b border-slate-300 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800">
                C++ (C++20 + GNU extensions)
              </span>
              <span className="text-slate-400">&bull;</span>
              <span className="text-xs font-mono text-slate-600 font-bold">
                Step {currentStepIdx + 1} of {Math.max(1, totalSteps)}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
              <span>Drag slider or click Next to step forward</span>
            </div>
          </div>

          {/* DUAL-PANE BODY: LEFT = CODE & STEPPER, RIGHT = STDIN, STDOUT, STACK & HEAP */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 min-h-[580px]">
            {/* ===============================================================
                LEFT PANEL (6 COLS): CODE WITH LINE EXECUTION ARROWS & STEPPER
                =============================================================== */}
            <div className="lg:col-span-6 p-4 sm:p-6 flex flex-col justify-between bg-slate-50/40">
              <div className="space-y-4">
                {/* Code Window with Python Tutor Arrows */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="p-3 max-h-[440px] overflow-y-auto font-mono text-xs leading-relaxed select-text">
                    {codeLines.map((line, idx) => {
                      const lineNum = idx + 1;
                      const isExecuted = activeStep.executedLine === lineNum;
                      const isNext = activeStep.nextLine === lineNum;

                      return (
                        <div
                          key={lineNum}
                          className={`flex items-center gap-2 px-2 py-0.5 rounded transition-colors ${
                            isExecuted
                              ? 'bg-emerald-100/90 font-bold'
                              : isNext
                              ? 'bg-rose-50/90'
                              : 'hover:bg-slate-50'
                          }`}
                        >
                          {/* Arrow Gutter (Exactly like Python Tutor) */}
                          <div className="w-7 flex items-center justify-end font-bold select-none text-sm">
                            {isExecuted && (
                              <span
                                className="text-emerald-600 font-extrabold"
                                title="line that just executed"
                              >
                                ➔
                              </span>
                            )}
                            {isNext && !isExecuted && (
                              <span
                                className="text-rose-500 font-extrabold"
                                title="next line to execute"
                              >
                                ➡
                              </span>
                            )}
                          </div>

                          {/* Line Number */}
                          <span className="w-6 text-right text-slate-400 select-none text-[11px]">
                            {lineNum}
                          </span>

                          {/* Line Text */}
                          <span
                            className={`whitespace-pre flex-1 ${
                              isExecuted
                                ? 'text-emerald-950 font-bold'
                                : isNext
                                ? 'text-rose-950'
                                : 'text-slate-800'
                            }`}
                          >
                            {line || ' '}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Edit this code Link & Python Tutor Legend */}
                <div className="flex items-center justify-between px-1 text-xs">
                  <button
                    onClick={() => setIsEditingCode(true)}
                    className="text-sky-700 hover:text-sky-900 underline font-mono text-xs cursor-pointer"
                  >
                    Edit this code
                  </button>

                  <div className="flex items-center gap-4 text-[11px] font-sans text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <span className="text-emerald-600 font-extrabold text-sm">➔</span>
                      <span>line that just executed</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-rose-500 font-extrabold text-sm">➡</span>
                      <span>next line to execute</span>
                    </div>
                  </div>
                </div>

                {/* Step Explanation Banner */}
                <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-2xl text-xs text-sky-950 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="font-bold font-mono">Step {activeStep.stepNumber}:</span>
                    <p className="font-sans text-xs leading-relaxed text-sky-900">
                      {activeStep.explanation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stepping Toolbar (Python Tutor Standard) */}
              <div className="pt-4 border-t border-slate-200 mt-4 space-y-3">
                {/* Range Scrubber Slider */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={Math.max(0, totalSteps - 1)}
                    value={currentStepIdx}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setCurrentStepIdx(parseInt(e.target.value, 10));
                    }}
                    className="w-full accent-slate-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Start</span>
                    <span className="font-bold text-slate-700">Step {currentStepIdx + 1} of {totalSteps}</span>
                    <span>End</span>
                  </div>
                </div>

                {/* Stepper Buttons: << First | < Prev | Next > | Last >> */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleFirst}
                      disabled={currentStepIdx === 0}
                      className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white rounded-xl text-xs font-mono font-medium shadow-2xs transition-all cursor-pointer"
                    >
                      &lt;&lt; First
                    </button>
                    <button
                      onClick={handlePrev}
                      disabled={currentStepIdx === 0}
                      className="px-3.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white rounded-xl text-xs font-mono font-bold shadow-2xs transition-all cursor-pointer flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={currentStepIdx >= totalSteps - 1}
                      className="px-4 py-1.5 bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-slate-900 rounded-xl text-xs font-mono font-bold shadow-2xs transition-all cursor-pointer flex items-center gap-1"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleLast}
                      disabled={currentStepIdx >= totalSteps - 1}
                      className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white rounded-xl text-xs font-mono font-medium shadow-2xs transition-all cursor-pointer"
                    >
                      Last &gt;&gt;
                    </button>
                  </div>

                  {/* Auto-play Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        isPlaying
                          ? 'bg-rose-50 border-rose-300 text-rose-700'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      <span>{isPlaying ? 'Pause' : 'Play'}</span>
                    </button>

                    <select
                      value={playbackSpeed}
                      onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
                      className="px-2 py-1.5 bg-white border border-slate-300 rounded-xl text-[11px] font-mono text-slate-600 focus:outline-none"
                    >
                      <option value={1500}>0.7x</option>
                      <option value={1000}>1.0x</option>
                      <option value={500}>2.0x</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* ===============================================================
                RIGHT PANEL (6 COLS): STDIN, STDOUT, STACK & HEAP MEMORY FRAMES
                =============================================================== */}
            <div className="lg:col-span-6 p-4 sm:p-6 space-y-5 bg-white flex flex-col justify-start overflow-y-auto">
              {/* 1. Stdin Input Stream Display (Matching Python Tutor Screenshot) */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-sans font-medium text-slate-500">
                  <span>Standard Input (stdin for cin &gt;&gt;)</span>
                  <button
                    onClick={() => setIsEditingCode(true)}
                    className="text-sky-600 hover:underline font-mono text-[10px] cursor-pointer"
                  >
                    Change input
                  </button>
                </div>
                <div className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs text-slate-800 whitespace-pre shadow-2xs">
                  {stdinInput || '<no input required>'}
                </div>
              </div>

              {/* 2. Print Output Box (Matching Python Tutor Screenshot) */}
              <div className="space-y-1">
                <span className="text-[11px] font-sans font-medium text-slate-500 block">
                  Print output (drag lower right corner to resize)
                </span>
                <div className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs text-slate-900 min-h-[56px] max-h-[140px] overflow-y-auto whitespace-pre shadow-inner">
                  {activeStep.stdout || <span className="text-slate-400 italic">&lt;no stdout output yet&gt;</span>}
                </div>
              </div>

              {/* 3. Stack and Heap Column Header */}
              <div className="grid grid-cols-2 text-center text-xs font-mono font-bold text-slate-700 border-b border-slate-200 pb-1.5 pt-1">
                <div>Stack</div>
                <div>Heap</div>
              </div>

              {/* 4. Memory Frames Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {/* STACK FRAME (main) */}
                <div className="space-y-3">
                  <div className="border border-sky-200 rounded-2xl overflow-hidden bg-sky-50/40 shadow-xs">
                    {/* Frame Header */}
                    <div className="px-3.5 py-2 bg-[#e6f0fa] border-b border-sky-200 text-xs font-mono font-bold text-slate-800 flex items-center justify-between">
                      <span>{activeStackFrame.name}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        {activeStackFrame.address || '0x7ffd0000'}
                      </span>
                    </div>

                    {/* Frame Variables */}
                    <div className="p-3.5 space-y-3.5">
                      {activeStackFrame.variables.length === 0 ? (
                        <div className="text-[11px] font-mono text-slate-400 italic text-center py-2">
                          No local variables allocated yet.
                        </div>
                      ) : (
                        activeStackFrame.variables.map((v, vIdx) => {
                          // Array or Vector
                          if (v.isArray && v.arrayElements) {
                            const elemTypeLabel = v.elementType || 'int';
                            return (
                              <div key={vIdx} className="space-y-1">
                                <div className="flex items-center justify-between">
                                  <span className="font-mono font-bold text-xs text-slate-900">{v.name}</span>
                                  <span className="text-[10px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                                    {v.type}
                                  </span>
                                </div>

                                {/* Python Tutor Vector / Array Visual Table */}
                                <div className="bg-white border border-slate-300 rounded-lg overflow-x-auto shadow-2xs">
                                  <table className="border-collapse text-center font-mono text-xs w-full">
                                    <thead>
                                      {/* Indices row */}
                                      <tr className="bg-slate-100 text-[10px] text-slate-500 border-b border-slate-200">
                                        {v.arrayElements.map((_, iIdx) => (
                                          <th key={iIdx} className="px-2 py-0.5 font-normal border-r border-slate-200 last:border-r-0">
                                            {iIdx}
                                          </th>
                                        ))}
                                      </tr>
                                      {/* Yellow Type Header (Classic Python Tutor styling) */}
                                      <tr className="bg-[#fff9c4] text-[9px] text-amber-900 border-b border-slate-200 font-medium">
                                        {v.arrayElements.map((_, iIdx) => (
                                          <th key={iIdx} className="px-2 py-0.5 border-r border-slate-200 last:border-r-0 font-normal">
                                            {elemTypeLabel}
                                          </th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {/* Values row */}
                                      <tr>
                                        {v.arrayElements.map((val, iIdx) => {
                                          const isHighlighted = v.highlightIndices?.includes(iIdx);
                                          return (
                                            <td
                                              key={iIdx}
                                              className={`px-3 py-1.5 border-r border-slate-200 last:border-r-0 font-bold transition-colors ${
                                                isHighlighted
                                                  ? 'bg-amber-200 text-amber-950 ring-2 ring-amber-400 inset-0'
                                                  : 'text-slate-800'
                                              }`}
                                            >
                                              {val}
                                            </td>
                                          );
                                        })}
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>

                                <span className="text-[9px] font-mono text-slate-400 block pl-0.5">
                                  size {v.arrayElements.length}, capacity {v.capacity || v.arrayElements.length}
                                </span>
                              </div>
                            );
                          }

                          // Pointer
                          if (v.isPointer) {
                            return (
                              <div key={vIdx} className="flex items-center justify-between py-1 border-b border-slate-200/60 last:border-b-0 text-xs font-mono">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-slate-900">{v.name}</span>
                                  <span className="text-[10px] text-slate-500">({v.type})</span>
                                </div>
                                <div className="flex items-center gap-1 text-sky-700 font-bold">
                                  <span>➔</span>
                                  <span>{String(v.value)}</span>
                                </div>
                              </div>
                            );
                          }

                          // Scalar Variable (n, minVal, maxVal, i)
                          return (
                            <div key={vIdx} className="flex items-center justify-between py-1 border-b border-slate-200/60 last:border-b-0 text-xs font-mono">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-slate-900">{v.name}</span>
                                <span className="text-[10px] text-slate-500 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                                  {v.type}
                                </span>
                              </div>
                              <span className="font-bold text-slate-900 bg-white px-2.5 py-0.5 rounded-md border border-slate-200 shadow-2xs">
                                {String(v.value)}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                {/* HEAP FRAME */}
                <div className="space-y-3">
                  {(!activeStep.heapObjects || activeStep.heapObjects.length === 0) ? (
                    <div className="p-8 border border-dashed border-slate-300 rounded-2xl text-center font-mono text-xs text-slate-400">
                      Heap is empty
                      <span className="block text-[10px] text-slate-400 mt-1 font-sans">
                        (No dynamic allocations like `new` or heap nodes)
                      </span>
                    </div>
                  ) : (
                    activeStep.heapObjects.map((h, hIdx) => (
                      <div key={hIdx} className="border border-slate-300 rounded-2xl bg-slate-50 shadow-2xs overflow-hidden">
                        <div className="px-3.5 py-1.5 bg-slate-200 text-[10px] font-mono font-bold text-slate-700 flex items-center justify-between">
                          <span>{h.type}</span>
                          <span className="text-slate-500">{h.address}</span>
                        </div>
                        <div className="p-3 space-y-1.5 font-mono text-xs">
                          {h.fields.map((f, fIdx) => (
                            <div key={fIdx} className="flex items-center justify-between">
                              <span className="text-slate-600">{f.name}:</span>
                              <span className="font-bold text-slate-900">
                                {f.isPointer ? (
                                  <span className="text-sky-700">➔ {f.value}</span>
                                ) : (
                                  String(f.value)
                                )}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
