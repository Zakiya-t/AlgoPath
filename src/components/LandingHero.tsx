import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Brain,
  CheckCircle2,
  XCircle,
  ShieldCheck
} from 'lucide-react';

interface LandingHeroProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onOpenAuth
}) => {
  return (
    <section id="hero" className="relative pt-10 pb-14 md:py-16">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        {/* Left Column: High-Level Value Proposition */}
        <div className="lg:col-span-7 space-y-6">

          {/* Tag Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>TraceON &bull; Guided C++ Linear DSA Platform</span>
          </div>

          {/* Main Title — Clean Sans Typography */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            A personal DSA mentor that{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              understands you first.
            </span>
          </h1>

          <p className="text-base text-slate-600 leading-relaxed max-w-xl">
            TraceON calibrates your current C++ foundation, guides you step by step through structured concepts and hands-on coding, diagnoses why mistakes happen, and adapts every evaluation to help you reach true mastery.
          </p>

          {/* Clean High-Level Guidance Flow */}
          <div className="space-y-2 pt-1">
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-700 block">
              How TraceON Guides You
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">Calibrate</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="px-3 py-1.5 rounded-xl bg-cyan-50 text-cyan-800 border border-cyan-200">Learn</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200">Practice</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">Code</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="px-3 py-1.5 rounded-xl bg-cyan-50 text-cyan-800 border border-cyan-200">Evaluate</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white shadow-xs">Master</span>
            </div>
          </div>

          {/* Key Promises */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Adapts to your actual C++ skill level</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Diagnoses mistakes &amp; guides your next step</span>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onOpenAuth('signup')}
              className="neon-btn-primary px-7 py-3.5 rounded-2xl text-sm sm:text-base font-extrabold flex items-center gap-2.5 shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Get Started for Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#journey"
              className="px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 shadow-xs transition-all"
            >
              Explore How It Works
            </a>
          </div>

        </div>

        {/* Right Column: Structured Mentor vs Generic Platform Overview */}
        <div className="lg:col-span-5 relative">

          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-200/40 via-teal-200/30 to-cyan-200/40 rounded-3xl blur-2xl"></div>

          <div className="relative bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xl space-y-5">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">How TraceON Guides You</h3>
                  <span className="text-xs text-emerald-600 font-medium">Adaptive Learning Architecture</span>
                </div>
              </div>
              <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200">
                Guided Path
              </span>
            </div>

            {/* Comparison Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50/60 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-800">
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Typical Static Platforms</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Give every learner the exact same list of problems with binary pass/fail feedback and no clarity on what concept to fix next.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-emerald-300 bg-emerald-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>TraceON Personal Mentor</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Understands your strengths and weak spots, connects theory with real C++ coding, and shows you clearly{' '}
                  <strong className="text-emerald-800">what to study, practice, and revise next</strong>.
                </p>
              </div>
            </div>

            {/* High-Level Calibration Snapshot */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-700 font-semibold">Personalized Study Snapshot</span>
                <span className="text-[11px] text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full font-semibold">
                  Adaptive
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/70">
                  <span className="text-slate-700 font-medium">Foundations &amp; Pointers</span>
                  <span className="text-emerald-700 font-bold">Strong</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/70">
                  <span className="text-slate-700 font-medium">Arrays &amp; Sliding Patterns</span>
                  <span className="text-cyan-700 font-bold">In Progress</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/70">
                  <span className="text-slate-700 font-medium">Linked Lists, Stacks &amp; Queues</span>
                  <span className="text-amber-700 font-bold">Recommended Next</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
