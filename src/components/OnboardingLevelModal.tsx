import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  X
} from 'lucide-react';
import {
  CONFIDENCE_OPTIONS,
  ONBOARDING_LEVEL_OPTIONS,
  ONBOARDING_TOPICS
} from '../data/onboardingTopics';
import {
  OnboardingConfidence,
  OnboardingLevel,
  OnboardingProfile
} from '../types';

interface OnboardingLevelModalProps {
  isOpen: boolean;
  existingProfile?: OnboardingProfile | null;
  hasExistingCalibration?: boolean;
  onClose: () => void;
  onComplete: (input: {
    level: OnboardingLevel;
    selectedTopics: string[];
    confidenceByTopic: Record<string, OnboardingConfidence>;
  }) => void;
  onResetLevel?: () => void;
}

export const OnboardingLevelModal: React.FC<OnboardingLevelModalProps> = ({
  isOpen,
  existingProfile,
  hasExistingCalibration = false,
  onClose,
  onComplete,
  onResetLevel
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedLevel, setSelectedLevel] = useState<OnboardingLevel>(
    existingProfile?.level || 'fresher'
  );
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    existingProfile?.selectedTopics || []
  );
  const [confidenceByTopic, setConfidenceByTopic] = useState<
    Record<string, OnboardingConfidence>
  >(existingProfile?.confidenceByTopic || {});

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedLevel(existingProfile?.level || 'fresher');
      setSelectedTopics(existingProfile?.selectedTopics || []);
      setConfidenceByTopic(existingProfile?.confidenceByTopic || {});
    }
  }, [isOpen, existingProfile]);

  if (!isOpen) return null;

  const isFresher = selectedLevel === 'fresher';
  const activeTopics = ONBOARDING_TOPICS.filter((t) =>
    selectedTopics.includes(t.id)
  );
  const ratedCount = activeTopics.filter((t) =>
    Boolean(confidenceByTopic[t.id])
  ).length;
  const allRated = activeTopics.length > 0 && ratedCount === activeTopics.length;

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleFinishFresher = () => {
    onComplete({
      level: 'fresher',
      selectedTopics: [],
      confidenceByTopic: {}
    });
    onClose();
  };

  const handleStep1Continue = () => {
    if (isFresher) {
      handleFinishFresher();
      return;
    }
    setStep(2);
  };

  const handleStep2Continue = () => {
    if (selectedTopics.length === 0) {
      onComplete({
        level: selectedLevel,
        selectedTopics: [],
        confidenceByTopic: {}
      });
      onClose();
      return;
    }
    setStep(3);
  };

  const handleStep3Submit = () => {
    onComplete({
      level: selectedLevel,
      selectedTopics,
      confidenceByTopic
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#0B0D10] text-zinc-100 w-full max-w-3xl rounded-3xl border border-zinc-800 shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header — Neutral Charcoal + Subtle Emerald Accent (No Navy Blue) */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#121417] via-[#101413] to-[#0C1712] border-b border-zinc-800/90 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  <span>
                    {step === 1
                      ? 'Step 1 of 3 • TraceON Onboarding'
                      : step === 2
                      ? 'Step 2 of 3 • Topics Studied'
                      : 'Step 3 of 3 • Comfort Level'}
                  </span>
                </span>

                {step > 1 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-200 text-[11px] font-mono font-bold capitalize">
                    {selectedLevel}
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {step === 1
                  ? "Let's understand your DSA journey!"
                  : step === 2
                  ? 'What have you studied so far?'
                  : 'How comfortable are you?'}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                {step === 1
                  ? "Tell us where you're starting from. We'll build your personalized path based on your experience."
                  : step === 2
                  ? 'Select whole topics you have already covered (even if you need revision).'
                  : 'For each selected topic, pick the description that best matches your current confidence.'}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {hasExistingCalibration && onResetLevel && (
                <button
                  type="button"
                  onClick={() => {
                    onResetLevel();
                    setSelectedLevel('fresher');
                    setSelectedTopics([]);
                    setConfidenceByTopic({});
                    setStep(1);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-rose-500/15 border border-zinc-700 hover:border-rose-500/40 text-zinc-300 hover:text-rose-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  title="Clear existing level calibration"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear Level</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
                aria-label="Close onboarding modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Segmented Step Bar */}
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1 rounded-full transition-all ${
                  s <= step ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.4)]' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-5 flex-1 bg-[#0B0D10]">
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-sm font-bold text-zinc-200">
                How would you describe your current C++ &amp; DSA knowledge?
              </div>

              <div className="space-y-2.5">
                {ONBOARDING_LEVEL_OPTIONS.map((opt) => {
                  const isSelected = selectedLevel === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setSelectedLevel(opt.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                        isSelected
                          ? 'bg-emerald-500/[0.08] border-emerald-500/80 ring-1 ring-emerald-400/25 shadow-[0_0_24px_rgba(16,185,129,0.08)]'
                          : 'bg-[#13161B] border-zinc-800 hover:border-zinc-700 hover:bg-[#181C22]'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? 'border-emerald-400 bg-emerald-500'
                            : 'border-zinc-600 bg-zinc-900'
                        }`}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 rounded-full bg-zinc-950" />
                        )}
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-sm font-extrabold ${isSelected ? 'text-white' : 'text-zinc-100'}`}>
                            {opt.title}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md border ${
                              isSelected
                                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                                : 'bg-zinc-900 border-zinc-700/80 text-zinc-400'
                            }`}
                          >
                            {opt.badge}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {opt.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {isFresher && (
                <div className="p-4 rounded-2xl bg-emerald-500/[0.07] border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className="font-medium leading-relaxed">
                    <strong className="text-white">New to C++?</strong> No problem — you won&apos;t be asked advanced topic questions. We&apos;ll start your Concept Map directly at <strong className="text-emerald-300">Programming Foundations (F01)</strong> and guide you cleanly step-by-step.
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-zinc-200">
                  Which of these topics have you studied before?
                </span>
                <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  {selectedTopics.length} selected
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {ONBOARDING_TOPICS.map((topic) => {
                  const checked = selectedTopics.includes(topic.id);
                  return (
                    <div
                      key={topic.id}
                      onClick={() => toggleTopic(topic.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        checked
                          ? 'bg-emerald-500/[0.08] border-emerald-500/80 ring-1 ring-emerald-400/20'
                          : 'bg-[#13161B] border-zinc-800 hover:border-zinc-700 hover:bg-[#181C22]'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                          checked
                            ? 'bg-emerald-500 border-emerald-400 text-zinc-950'
                            : 'bg-zinc-900 border-zinc-600'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <div className="text-xs sm:text-sm font-extrabold text-zinc-100 leading-snug">
                          {topic.title}
                        </div>
                        <p className="text-[11px] text-zinc-400 leading-snug">
                          {topic.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-zinc-200">
                  Select your current confidence for each topic
                </span>
                <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  {ratedCount} / {activeTopics.length} rated
                </span>
              </div>

              <div className="space-y-4">
                {activeTopics.map((topic, idx) => {
                  const picked = confidenceByTopic[topic.id];
                  return (
                    <div
                      key={topic.id}
                      className="p-4 sm:p-5 rounded-2xl bg-[#13161B] border border-zinc-800 space-y-3"
                    >
                      <div>
                        <h4 className="text-sm font-extrabold text-white">
                          {idx + 1}. {topic.title}
                        </h4>
                        <p className="text-[11px] text-zinc-400 font-medium">
                          {topic.subtitle}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {CONFIDENCE_OPTIONS.map((conf) => {
                          const isChosen = picked === conf.id;
                          return (
                            <button
                              key={conf.id}
                              type="button"
                              onClick={() =>
                                setConfidenceByTopic((prev) => ({
                                  ...prev,
                                  [topic.id]: conf.id
                                }))
                              }
                              className={`w-full p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                                isChosen
                                  ? 'bg-emerald-500/15 border-emerald-500/80 text-emerald-100 ring-1 ring-emerald-400/25'
                                  : 'bg-[#181C22] border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white'
                              }`}
                            >
                              <span
                                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                  isChosen
                                    ? 'border-emerald-400 bg-emerald-500'
                                    : 'border-zinc-600 bg-zinc-900'
                                }`}
                              >
                                {isChosen && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                                )}
                              </span>
                              <span>{conf.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#111419] border-t border-zinc-800/90 flex items-center justify-between gap-3">
          {step === 1 ? (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-zinc-700 bg-zinc-900 text-xs font-bold text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep(step === 3 ? 2 : 1)}
              className="px-4 py-2.5 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          )}

          {step === 1 && (
            <button
              type="button"
              onClick={handleStep1Continue}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-500/15 transition-all cursor-pointer"
            >
              <span>
                {isFresher
                  ? 'Start From Foundations (F01)'
                  : 'Continue'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {step === 2 && (
            <button
              type="button"
              onClick={handleStep2Continue}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-500/15 transition-all cursor-pointer"
            >
              <span>
                {selectedTopics.length === 0
                  ? 'None Studied Yet — Start at Foundations'
                  : `Continue (${selectedTopics.length} Topics)`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {step === 3 && (
            <button
              type="button"
              disabled={!allRated}
              onClick={handleStep3Submit}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-zinc-950 text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-500/15 transition-all cursor-pointer"
            >
              <span>Save Level &amp; View Concept Map</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
