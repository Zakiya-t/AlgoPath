import React, { useState } from 'react';
import {
  Compass,
  Search,
  BookOpen,
  Target,
  TrendingUp,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const StudentJourney: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const journeySteps = [
    {
      step: 1,
      title: 'Discover your starting level',
      tagline: 'Baseline calibration',
      icon: Compass,
      description:
        'Start with a short calibration check across C++ fundamentals and Linear DSA. TraceON learns where you stand so you begin at the right level instead of guessing.',
      accent: 'emerald',
      preview: {
        badge: 'Phase 01 • Calibration',
        headline: 'Guided Entry Into Your Learning Path',
        details: [
          'Assesses real C++ memory, pointer, and complexity understanding',
          'Highlights which foundational topics are solid and where to focus first',
          'Sets your personalized Recommended Next step from day one'
        ],
        visualNote: 'Outcome: A clear starting roadmap tailored to your current level'
      }
    },
    {
      step: 2,
      title: 'Follow a structured concept path',
      tagline: 'Prerequisites & notes',
      icon: BookOpen,
      description:
        'Progress through Linear Data Structures in logical dependency order — from Foundations and Arrays to Linked Lists, Stacks, and Queues — with clear interactive notes.',
      accent: 'cyan',
      preview: {
        badge: 'Phase 02 • Structured Learning',
        headline: 'Concept Map & Interactive Study Notes',
        details: [
          'Visual prerequisite map shows how each topic unlocks the next',
          'Concise C++ explanations with clear code examples and takeaways',
          'Bookmark important notes and save tricky questions to your personal space'
        ],
        visualNote: 'Outcome: Build strong foundations before advancing to harder pointer patterns'
      }
    },
    {
      step: 3,
      title: 'Practice with intelligent feedback',
      tagline: 'AI-assisted drills',
      icon: Search,
      description:
        'Strengthen each topic with conceptual, output-prediction, debugging, and coding drills that evaluate your reasoning — recognizing valid alternatives and partial understanding.',
      accent: 'teal',
      preview: {
        badge: 'Phase 03 • Smart Practice',
        headline: 'Understands What You Got Right — And What Was Missing',
        details: [
          'Evaluates your written C++ logic and accepts valid alternative solutions',
          'Shows clear Attempted, Correct, Partial, Wrong, and Skipped feedback',
          'Saves your practice attempt history so you can track improvement over time'
        ],
        visualNote: 'Outcome: Immediate clarity on partially right vs incorrect reasoning'
      }
    },
    {
      step: 4,
      title: 'Solve hands-on in the C++ Lab',
      tagline: 'Live compiler & Big-O',
      icon: Target,
      description:
        'Apply what you learned inside an interactive C++ coding workspace. Test against sample and custom inputs, submit solutions, and review time and space complexity.',
      accent: 'emerald',
      preview: {
        badge: 'Phase 04 • Coding Workspace',
        headline: 'Real C++ Execution & Memory Insight',
        details: [
          'Run your code interactively with custom test cases before submitting',
          'Get verified test results along with time and space complexity feedback',
          'Explore step-by-step memory & pointer execution with TraceON Pro'
        ],
        visualNote: 'Outcome: Turn conceptual clarity into clean, efficient C++ code'
      }
    },
    {
      step: 5,
      title: 'Verify mastery & close gaps',
      tagline: 'Evaluations & Mistake Vault',
      icon: TrendingUp,
      description:
        'Take adaptive graded evaluations that generate fresh coding and theory questions tailored to your progress. Every missed gap is saved to your Mistake Vault for targeted revision.',
      accent: 'cyan',
      preview: {
        badge: 'Phase 05 • Mastery Verification',
        headline: 'Fresh Assessments That Prove Retention',
        details: [
          'Dynamically generated assessments combine coding skills with conceptual reasoning',
          'Passing unlocks downstream modules and updates your Skill Radar & streaks',
          'Wrong answers and bugs are logged into Mistake Vault with direct study links'
        ],
        visualNote: 'Outcome: Verified mastery with zero guesswork on what to revise next'
      }
    }
  ];

  return (
    <section id="journey" className="py-12 md:py-16 relative">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-xs">
            <Compass className="w-3.5 h-3.5 text-emerald-600" />
            <span>The Student&apos;s Learning Journey</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            How TraceON Guides You to <span className="text-emerald-600">Mastery</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Instead of dropping you into a static checklist, TraceON works like a personal mentor that diagnoses your level, guides your learning, and adapts as you grow.
          </p>
        </div>

        {/* Interactive 5-Step Storytelling Journey */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Step Navigation List */}
          <div className="lg:col-span-5 space-y-3">
            {journeySteps.map((s, index) => {
              const Icon = s.icon;
              const isActive = activeStep === index;
              return (
                <div
                  key={s.step}
                  onClick={() => setActiveStep(index)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'border-emerald-500 bg-white shadow-lg shadow-emerald-500/10 translate-x-1.5 ring-1 ring-emerald-500'
                      : 'border-slate-200/80 bg-white/70 hover:bg-white hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        isActive
                          ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                            isActive ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          Phase 0{s.step}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">&bull; {s.tagline}</span>
                      </div>
                      <h3
                        className={`text-base font-bold ${
                          isActive ? 'text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {s.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Deep-Dive Stage Card */}
          <div className="lg:col-span-7 sticky top-28">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">

              {/* Top Accent Ribbon */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center font-mono shadow-sm">
                    {journeySteps[activeStep].step}
                  </span>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 font-bold">
                      {journeySteps[activeStep].preview.badge}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {journeySteps[activeStep].title}
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-mono text-cyan-800 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200 font-semibold">
                  {journeySteps[activeStep].tagline}
                </span>
              </div>

              {/* Full Description */}
              <p className="text-sm text-slate-700 leading-relaxed">
                {journeySteps[activeStep].description}
              </p>

              {/* Detailed Breakdown List */}
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
                <span className="text-xs font-mono text-slate-700 uppercase tracking-wider font-bold">
                  How DoubtTrace Executes This:
                </span>
                <div className="space-y-2.5">
                  {journeySteps[activeStep].preview.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real Simulation Note */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-xs text-emerald-800 font-mono font-medium">
                  {journeySteps[activeStep].preview.visualNote}
                </span>
              </div>

              {/* Step indicator */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-mono">
                <span>Phase 0{journeySteps[activeStep].step} of 05 &bull; {journeySteps[activeStep].tagline}</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
