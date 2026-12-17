import React from 'react';
import { GitMerge, Code2, Cpu, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/90 py-12 bg-white/90 backdrop-blur-md mt-16">
      <div className="max-w-7xl mx-auto px-6 space-y-8">

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo & Philosophy */}
          <div className="space-y-2.5 max-w-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-500 p-[1px]">
                <div className="w-full h-full bg-white rounded-[7px] flex items-center justify-center">
                  <GitMerge className="w-4 h-4 text-emerald-600 rotate-90" />
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900 tracking-tight">
                Trace<span className="text-emerald-600">ON</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              A personal C++ Linear Data Structures platform that understands where you stand, guides your practice, and helps you build lasting mastery.
            </p>
          </div>

          {/* High-Level Platform Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div className="space-y-2">
              <span className="text-emerald-700 font-bold uppercase tracking-wider text-[11px]">
                Core Tracks
              </span>
              <ul className="space-y-1.5 text-slate-600">
                <li><a href="#journey" className="hover:text-emerald-600 transition-colors">Foundations &amp; Pointers</a></li>
                <li><a href="#journey" className="hover:text-emerald-600 transition-colors">Arrays &amp; Strings</a></li>
                <li><a href="#journey" className="hover:text-emerald-600 transition-colors">Linked Lists</a></li>
                <li><a href="#journey" className="hover:text-emerald-600 transition-colors">Stacks &amp; Queues</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-cyan-700 font-bold uppercase tracking-wider text-[11px]">
                How It Guides You
              </span>
              <ul className="space-y-1.5 text-slate-600">
                <li><a href="#features" className="hover:text-cyan-600 transition-colors">Baseline Calibration</a></li>
                <li><a href="#features" className="hover:text-cyan-600 transition-colors">C++ Coding Workspace</a></li>
                <li><a href="#features" className="hover:text-cyan-600 transition-colors">Adaptive Evaluations</a></li>
                <li><a href="#tracer-demo" className="hover:text-cyan-600 transition-colors">Memory Visualizer</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                Learning Approach
              </span>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Hands-On C++ Practice</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Misconception Diagnosis</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Verified Mastery Path</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <span>&copy; 2026 TraceON. Guided C++ Linear Data Structure Mastery.</span>
          <div className="flex items-center gap-5 text-xs">
            <a href="#hero" className="hover:text-slate-800">Overview</a>
            <a href="#journey" className="hover:text-slate-800">Student Journey</a>
            <a href="#features" className="hover:text-slate-800">Capabilities</a>
            <a href="#tracer-demo" className="hover:text-slate-800">Memory Tracer</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
