import React from 'react';
import {
  Brain,
  Network,
  Code2,
  AlertTriangle,
  Sparkles,
  BarChart2,
  ShieldCheck
} from 'lucide-react';

export const CoreFeatures: React.FC = () => {
  const features = [
    {
      number: 1,
      title: 'Baseline Calibration',
      icon: Brain,
      tag: 'Smart Starting Point',
      description:
        'Evaluates your C++ fundamentals and problem-solving instinct early so your learning path starts at the level that matches what you actually know.',
      highlight: 'Personalized roadmap'
    },
    {
      number: 2,
      title: 'Concept Dependency Map',
      icon: Network,
      tag: 'Guided Progression',
      description:
        'Shows how core topics connect across Foundations, Arrays, Linked Lists, Stacks, and Queues — making prerequisites and unlocked milestones clear.',
      highlight: 'Clear learning order'
    },
    {
      number: 3,
      title: 'AI Practice & Live C++ Lab',
      icon: Code2,
      tag: 'Hands-On Mastery',
      description:
        'Combine AI-evaluated topic drills (that recognize valid alternatives and partial logic) with an interactive C++ coding workspace and complexity checks.',
      highlight: 'Practice + live compilation'
    },
    {
      number: 4,
      title: 'Adaptive Graded Evaluations',
      icon: ShieldCheck,
      tag: 'Fresh Assessments',
      description:
        'Prove true understanding through dynamic evaluations combining C++ coding and conceptual questions — tailored to your progress rather than fixed repeats.',
      highlight: 'Genuine mastery checks'
    },
    {
      number: 5,
      title: 'My Space & Mistake Vault',
      icon: AlertTriangle,
      tag: 'Root-Cause Revision',
      description:
        'Automatically gathers mistakes and weak concepts from your evaluations into a dedicated revision vault, paired with your bookmarked notes and history.',
      highlight: 'Targeted revision links'
    },
    {
      number: 6,
      title: 'Skill Radar & Memory Tracer',
      icon: BarChart2,
      tag: 'Visual Growth',
      description:
        'Watch your skill balance, study activity, and progress grow over time — plus step through live C++ pointers and memory blocks in TraceON Pro.',
      highlight: 'Progress & memory clarity'
    }
  ];

  return (
    <section id="features" className="py-12 md:py-16 relative">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-semibold uppercase tracking-wider shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
            <span>Platform Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Everything Working Together to <span className="text-emerald-600">Guide You</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Every part of TraceON connects into one clear experience — from understanding your starting level to mastering C++ Linear Data Structures.
          </p>
        </div>

        {/* Symmetric 3x2 Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.number}
                className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-400 transition-all duration-300 space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-400 group-hover:text-emerald-600 transition-colors">
                      0{feat.number}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      {feat.tag}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {feat.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold">{feat.highlight}</span>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
