import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles
} from 'lucide-react';
import { TraceStep } from '../services/cppTracerEngine';

interface PythonTutorVisualizerProps {
  code: string;
  steps: TraceStep[];
  currentStepIdx: number;
  onStepChange: (newStepIdx: number) => void;
  onClose?: () => void;
  isFullScreen?: boolean;
  onToggleFullScreen?: () => void;
}

export const PythonTutorVisualizer: React.FC<PythonTutorVisualizerProps> = ({
  code,
  steps,
  currentStepIdx,
  onStepChange,
  isFullScreen = false,
  onToggleFullScreen
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1000); // ms per step
  const playTimerRef = useRef<any>(null);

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
        if (currentStepIdx >= totalSteps - 1) {
          setIsPlaying(false);
        } else {
          onStepChange(currentStepIdx + 1);
        }
      }, playbackSpeed);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, currentStepIdx, totalSteps, playbackSpeed, onStepChange]);

  const handleFirst = () => {
    setIsPlaying(false);
    onStepChange(0);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    onStepChange(Math.max(0, currentStepIdx - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    onStepChange(Math.min(totalSteps - 1, currentStepIdx + 1));
  };

  const handleLast = () => {
    setIsPlaying(false);
    onStepChange(totalSteps - 1);
  };

  const activeStackFrame = activeStep.stackFrames[0] || { name: 'main', variables: [] };

  return (
    <div className="bg-white rounded-2xl border border-slate-300 shadow-xl overflow-hidden font-sans text-slate-800 flex flex-col transition-all">
      {/* 1. PYTHON TUTOR HEADER BAR */}
      <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono font-bold text-slate-800">
            C++ (C++20 + GNU extensions) Visualizer
          </span>
          <span className="text-[11px] font-mono text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded">
            Step {currentStepIdx + 1} of {Math.max(1, totalSteps)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onToggleFullScreen && (
            <button
              onClick={onToggleFullScreen}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200 text-xs transition-colors cursor-pointer flex items-center gap-1"
              title={isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
            >
              {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* 2. MAIN SPLIT VIEW (LEFT: CODE + STEPPER, RIGHT: STDOUT + STACK & HEAP) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 min-h-[480px]">
        {/* ===================================================================
            LEFT COLUMN (5 COLS): CODE WITH LINE POINTER ARROWS & STEPPER
            =================================================================== */}
        <div className="lg:col-span-6 p-4 flex flex-col justify-between bg-slate-50/50">
          <div className="space-y-4">
            {/* Code Lines with Execution Pointer Arrows */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="p-2 max-h-[380px] overflow-y-auto font-mono text-xs leading-relaxed select-text">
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
                          ? 'bg-rose-50/80'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Arrow Gutter (Exactly like Python Tutor) */}
                      <div className="w-7 flex items-center justify-end font-bold select-none text-sm">
                        {isExecuted && (
                          <span
                            className="text-emerald-600 font-extrabold"
                            title="Line that just executed"
                          >
                            ➔
                          </span>
                        )}
                        {isNext && !isExecuted && (
                          <span
                            className="text-rose-500 font-extrabold"
                            title="Next line to execute"
                          >
                            ➡
                          </span>
                        )}
                      </div>

                      {/* Line Number */}
                      <span className="w-6 text-right text-slate-400 select-none text-[11px]">
                        {lineNum}
                      </span>

                      {/* Code Text */}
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

            {/* Python Tutor Legend */}
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-sans text-slate-600 px-1">
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-extrabold text-sm">➔</span>
                <span>line that just executed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-rose-500 font-extrabold text-sm">➡</span>
                <span>next line to execute</span>
              </div>
            </div>

            {/* Step Explanation Banner */}
            <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-950 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold font-mono">Step {activeStep.stepNumber}:</span>
                <p className="font-sans text-[11px] leading-relaxed text-sky-900">
                  {activeStep.explanation}
                </p>
              </div>
            </div>
          </div>

          {/* Stepping Controls Toolbar (Python Tutor Standard) */}
          <div className="pt-4 border-t border-slate-200 mt-4 space-y-3">
            {/* Range Scrubber */}
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={Math.max(0, totalSteps - 1)}
                value={currentStepIdx}
                onChange={(e) => {
                  setIsPlaying(false);
                  onStepChange(parseInt(e.target.value, 10));
                }}
                className="w-full accent-slate-800 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            {/* Buttons: << First | < Prev | Next > | Last >> */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleFirst}
                  disabled={currentStepIdx === 0}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white rounded-lg text-xs font-mono font-medium shadow-2xs transition-all cursor-pointer"
                  title="First Step"
                >
                  &lt;&lt; First
                </button>
                <button
                  onClick={handlePrev}
                  disabled={currentStepIdx === 0}
                  className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white rounded-lg text-xs font-mono font-bold shadow-2xs transition-all cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentStepIdx >= totalSteps - 1}
                  className="px-3 py-1.5 bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-slate-900 rounded-lg text-xs font-mono font-bold shadow-2xs transition-all cursor-pointer flex items-center gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleLast}
                  disabled={currentStepIdx >= totalSteps - 1}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white rounded-lg text-xs font-mono font-medium shadow-2xs transition-all cursor-pointer"
                  title="Last Step"
                >
                  Last &gt;&gt;
                </button>
              </div>

              {/* Play / Pause Auto-Step */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`p-1.5 rounded-lg border text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isPlaying
                      ? 'bg-rose-50 border-rose-300 text-rose-700'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                  title={isPlaying ? 'Pause Auto-stepping' : 'Auto-play Steps'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <select
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
                  className="px-2 py-1 bg-white border border-slate-300 rounded-lg text-[11px] font-mono text-slate-600 focus:outline-none"
                >
                  <option value={1500}>0.7x</option>
                  <option value={1000}>1.0x</option>
                  <option value={500}>2.0x</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            RIGHT COLUMN (6 COLS): STDOUT + STACK & HEAP MEMORY VISUALIZER
            =================================================================== */}
        <div className="lg:col-span-6 p-4 space-y-4 bg-white flex flex-col justify-start overflow-y-auto">
          {/* Top: Print Output Box (Python Tutor Standard) */}
          <div className="space-y-1">
            <span className="text-[11px] font-sans font-medium text-slate-500 block">
              Print output (drag lower right corner to resize)
            </span>
            <div className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-mono text-xs text-slate-900 min-h-[48px] max-h-[120px] overflow-y-auto whitespace-pre shadow-inner">
              {activeStep.stdout || <span className="text-slate-400 italic">&lt;no stdout output yet&gt;</span>}
            </div>
          </div>

          {/* Stack and Heap Header */}
          <div className="grid grid-cols-2 text-center text-xs font-mono font-bold text-slate-700 border-b border-slate-200 pb-1">
            <div>Stack</div>
            <div>Heap</div>
          </div>

          {/* Memory Frames Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {/* ===============================================================
                STACK COLUMN (Frame: main)
                =============================================================== */}
            <div className="space-y-3">
              <div className="border border-sky-200 rounded-xl overflow-hidden bg-sky-50/40 shadow-xs">
                {/* Frame Header */}
                <div className="px-3 py-1.5 bg-[#e6f0fa] border-b border-sky-200 text-xs font-mono font-bold text-slate-800 flex items-center justify-between">
                  <span>{activeStackFrame.name}</span>
                  <span className="text-[10px] text-slate-400 font-normal">
                    {activeStackFrame.address || '0x7ffd0000'}
                  </span>
                </div>

                {/* Variables in Frame */}
                <div className="p-3 space-y-3">
                  {activeStackFrame.variables.length === 0 ? (
                    <div className="text-[11px] font-mono text-slate-400 italic text-center py-2">
                      No local variables allocated yet.
                    </div>
                  ) : (
                    activeStackFrame.variables.map((v, vIdx) => {
                      // Case A: Array or Vector variable
                      if (v.isArray && v.arrayElements) {
                        return (
                          <div key={vIdx} className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-xs text-slate-900">{v.name}</span>
                              <span className="text-[10px] font-mono text-slate-500 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                                {v.type}
                              </span>
                            </div>

                            {/* Python Tutor Array Visual Grid */}
                            <div className="bg-white border border-slate-300 rounded-md overflow-x-auto shadow-2xs">
                              <div className="text-[9px] font-mono text-slate-500 uppercase px-2 py-0.5 bg-slate-50 border-b border-slate-200">
                                array
                              </div>
                              <table className="border-collapse text-center font-mono text-xs">
                                <thead>
                                  {/* Indices row */}
                                  <tr className="bg-slate-100 text-[10px] text-slate-500 border-b border-slate-200">
                                    {v.arrayElements.map((_, iIdx) => (
                                      <th key={iIdx} className="px-2 py-0.5 font-normal border-r border-slate-200 last:border-r-0">
                                        {iIdx}
                                      </th>
                                    ))}
                                  </tr>
                                  {/* Yellow Type Header (Classic Python Tutor style) */}
                                  <tr className="bg-[#fff9c4] text-[9px] text-amber-900 border-b border-slate-200 font-medium">
                                    {v.arrayElements.map((_, iIdx) => (
                                      <th key={iIdx} className="px-2 py-0.5 border-r border-slate-200 last:border-r-0">
                                        int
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
                                          className={`px-2.5 py-1.5 border-r border-slate-200 last:border-r-0 font-bold transition-colors ${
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
                          </div>
                        );
                      }

                      // Case B: Pointer variable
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

                      // Case C: Scalar variable (int, double, char, etc.)
                      return (
                        <div key={vIdx} className="flex items-center justify-between py-1 border-b border-slate-200/60 last:border-b-0 text-xs font-mono">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900">{v.name}</span>
                            <span className="text-[10px] text-slate-500 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                              {v.type}
                            </span>
                          </div>
                          <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                            {String(v.value)}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* ===============================================================
                HEAP COLUMN (Dynamic Objects & Nodes)
                =============================================================== */}
            <div className="space-y-3">
              {(!activeStep.heapObjects || activeStep.heapObjects.length === 0) ? (
                <div className="p-6 border border-dashed border-slate-300 rounded-xl text-center font-mono text-xs text-slate-400">
                  Heap is empty
                  <span className="block text-[10px] text-slate-400 mt-1 font-sans">
                    (No dynamic allocations like `new` or heap nodes)
                  </span>
                </div>
              ) : (
                activeStep.heapObjects.map((h, hIdx) => (
                  <div key={hIdx} className="border border-slate-300 rounded-xl bg-slate-50 shadow-2xs overflow-hidden">
                    <div className="px-3 py-1 bg-slate-200 text-[10px] font-mono font-bold text-slate-700 flex items-center justify-between">
                      <span>{h.type}</span>
                      <span className="text-slate-500">{h.address}</span>
                    </div>
                    <div className="p-2.5 space-y-1.5 font-mono text-xs">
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
  );
};
