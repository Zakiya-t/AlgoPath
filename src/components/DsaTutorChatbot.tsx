import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Loader2,
  ArrowRight,
  Play,
  ShieldAlert
} from 'lucide-react';
import { NavigationTab, StudentDashboardData } from '../types';
import { checkQuestionFingerprint } from '../services/semanticFingerprint';
import { LEARNING_NOTES } from '../data/learningNotes';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  refused?: boolean;
  suggestedNavTab?: NavigationTab | null;
  suggestedNoteId?: string | null;
  cppCode?: string | null;
}

interface DsaTutorChatbotProps {
  isFormalExamActive: boolean;
  currentTab: NavigationTab;
  dashboardData: StudentDashboardData | null;
  onNavigateTab: (tab: NavigationTab) => void;
  onNavigateToNote: (noteId: string) => void;
  onOpenVisualizer: (code: string, input: string) => void;
}

const TAB_LABELS: Record<NavigationTab, string> = {
  dashboard: 'Dashboard',
  'learning-path': 'Learning Path',
  evaluation: 'Practice & Evaluation',
  'my-space': 'My Space',
  'concept-maps': 'Concept Maps',
  problemset: 'Problem Catalog',
  'coding-lab': 'Coding Lab',
  visualizer: 'C++ Visualizer',
  'profile-settings': 'Profile Settings'
};

const QUICK_PROMPTS = [
  'Analyze my performance',
  'Explain pointers in C++17',
  'Where do I see my mistakes?',
  'What should I study next?'
];

export const DsaTutorChatbot: React.FC<DsaTutorChatbotProps> = ({
  isFormalExamActive,
  currentTab,
  dashboardData,
  onNavigateTab,
  onNavigateToNote,
  onOpenVisualizer
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I am the AlgoPath AI Tutor. Ask me any doubt about C++17 Data Structures & Algorithms or how to navigate AlgoPath. (Off-topic subjects are not answered, and I lock automatically during Formal Assessments.)'
    }
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isFormalExamActive && isOpen) {
      setIsOpen(false);
    }
  }, [isFormalExamActive, isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Completely hidden & disabled during Formal Assessment
  if (isFormalExamActive) {
    return null;
  }

  const sendMessage = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!rawText) setInput('');

    // Instant local reply for simple greetings (avoids Gemini API latency)
    const normalizedGreeting = text.toLowerCase().replace(/[!.,?]+/g, '').trim();
    if (/^(hi+|hello+|hey+|hlo+|good\s*(morning|afternoon|evening))$/.test(normalizedGreeting)) {
      const rec = dashboardData?.recommendation;
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: rec
            ? `Hi! Ask me any C++17 DSA doubt, ask me to analyze your performance, or ask where to go in AlgoPath. Your next recommended topic is ${rec.module} (${rec.topic}).`
            : 'Hi! Ask me any C++17 DSA doubt, ask me to analyze your performance, or ask how to navigate AlgoPath.',
          suggestedNavTab: 'learning-path'
        }
      ]);
      return;
    }

    // Fast local off-topic / casual-chat refusal (avoids Gemini API latency)
    const lowerText = text.toLowerCase();
    const isEntertainmentOrCasual = /\b(joke|jokes|funny|meme|poem|story|riddle|song|lyrics|roast)\b/i.test(lowerText);
    const hasDsaOrAppKeyword = /\b(c\+\+|cpp|dsa|algorithm|data\s*structure|array|vector|string|linked\s*list|node|stack|queue|lifo|fifo|pointer|reference|variable|loop|function|recursion|sort|search|binary|complexity|big[\s-]*o|o\(|time|space|compile|g\+\+|segfault|overflow|algopath|traceon|algotokens?|xp|radar|doubttrace|choose\s*level|calibrat|dashboard|learning\s*path|concept\s*map|coding\s*lab|visualizer|my\s*space|mistake|saved\s*question|practice|evaluation|formal|performance|progress|score|mastery|streak|note|f0\d|a0\d|ll0\d|st0\d|q0\d)\b/i.test(lowerText);
    const hasClearlyOffTopicKeyword = /\b(kernel|operating\s*system|os\b|dbms|sql|mysql|mongodb|html|css|react|angular|python|java\b|javascript|typescript|php|history|biology|physics|chemistry|geography|politics|movie|cricket|football|weather|recipe|news|capital\s+of)\b/i.test(lowerText);
    if (isEntertainmentOrCasual || (hasClearlyOffTopicKeyword && !hasDsaOrAppKeyword)) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          refused: true,
          text: 'I can only help with C++17 Data Structures & Algorithms (DSA), analyzing your AlgoPath performance, and navigating AlgoPath.'
        }
      ]);
      return;
    }

    // Fast local app-usage & navigation guide (instant <10ms)
    if (/(how\s+(to|do\s+i|must\s+i)\s+use|guide\s+me|what\s+is\s+(this\s+app|algopath|traceon)|where\s+(do\s+i|can\s+i|are|is)\s+(my\s+)?(mistake|saved|note|practice|formal|exam|coding|visual))/i.test(lowerText)) {
      let navTab: NavigationTab = 'learning-path';
      let reply =
        'How to use AlgoPath:\n1. Learning Path: Study C++17 DSA notes step-by-step.\n2. Coding Lab & Visualizer: Write, run, and trace C++ code.\n3. Practice & Evaluation: Drill topic questions, then pass Formal Evaluations (>=80%) to unlock next topics.\n4. My Space: Review your Mistake Vault, Saved Questions, and personal notes.';

      if (/mistake|saved|personal\s*note/.test(lowerText)) {
        navTab = 'my-space';
        reply = 'Open My Space to view your Mistake Vault, Saved Questions (Practice & Formal), and personal notes.';
      } else if (/practice|formal|exam|test|eval/.test(lowerText)) {
        navTab = 'evaluation';
        reply = 'Go to Practice & Evaluation to take untimed Practice Drills or timed Formal Assessments.';
      } else if (/coding\s*lab|problem/.test(lowerText)) {
        navTab = 'coding-lab';
        reply = 'Open Coding Lab to write and test C++17 solutions against sample and hidden test cases.';
      } else if (/visual/.test(lowerText)) {
        navTab = 'visualizer';
        reply = 'Open C++ Visualizer to step through your C++ code and watch memory/variables change line by line.';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: reply,
          suggestedNavTab: navTab
        }
      ]);
      return;
    }

    // Fast local performance analysis using real dashboardData (instant <10ms)
    if (/(analyze|check|my)\s+(my\s+)?(performance|progress|score|mastery|weakness|weak|strength)|what\s+should\s+i\s+(study|do)\s+next/i.test(lowerText)) {
      const overall = dashboardData?.overallMasteryScore ?? 0;
      const theory = dashboardData?.theoryMasteryScore ?? 0;
      const coding = dashboardData?.codingProficiencyScore ?? 0;
      const streak = dashboardData?.streakDays ?? 0;
      const unresolved = (dashboardData?.mistakeVault || []).filter((m) => !m.resolved);
      const weakList = (dashboardData?.weakConcepts || []).slice(0, 3).map((c) => c.concept);
      const rec = dashboardData?.recommendation;

      const lines = [
        `Your AlgoPath Performance Summary:`,
        `• Overall Mastery: ${overall}% (Theory: ${theory}% | Coding: ${coding}%) • Streak: ${streak} day(s)`,
        weakList.length > 0 ? `• Weak Concepts: ${weakList.join(', ')}` : '• No weak concepts flagged yet.',
        `• Unresolved Mistakes in Vault: ${unresolved.length}`,
        rec ? `• Recommended Next Step: ${rec.module} — ${rec.topic} (${rec.whyRecommended})` : '• Recommended Next Step: Start with F01 in Learning Path.'
      ];

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: lines.join('\n'),
          suggestedNavTab: unresolved.length > 0 ? 'my-space' : 'learning-path',
          suggestedNoteId: unresolved[0]?.recommendedNoteId || null
        }
      ]);
      return;
    }

    // Fast local answer for direct "what is <DSA topic>" questions using AlgoPath's own LEARNING_NOTES
    const conceptMatch = lowerText.match(/^(?:what\s+is|explain|define|tell\s+me\s+about)\s+(?:an?\s+|the\s+)?([a-z0-9+\-\s]{2,35})\??$/i);
    if (conceptMatch && !/performance|mistake|score|progress|debug|error|code|difference|vs/.test(lowerText)) {
      const term = conceptMatch[1].trim().replace(/\s+in\s+c\+\+.*$/i, '').trim();
      const matchedNote = LEARNING_NOTES.find((n) => {
        const hay = `${n.title} ${n.subtitle} ${n.conceptTags.join(' ')}`.toLowerCase();
        return hay.includes(term);
      });
      if (matchedNote) {
        const firstCode = matchedNote.sections.find((s) => s.codeBlocks && s.codeBlocks.length > 0)?.codeBlocks?.[0]?.code || null;
        setMessages((prev) => [
          ...prev,
          {
            id: `a_${Date.now()}`,
            role: 'assistant',
            text: `${matchedNote.id} — ${matchedNote.title}\n\n${matchedNote.purpose}\n\nKey takeaway: ${matchedNote.keyMotto}`,
            suggestedNoteId: matchedNote.id,
            suggestedNavTab: 'learning-path',
            cppCode: firstCode
          }
        ]);
        return;
      }
    }

    // Pre-flight check against protected Formal Assessment fingerprints
    const fpCheck = checkQuestionFingerprint(text);
    if (fpCheck.matched) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          refused: true,
          text:
            fpCheck.refusalMessage ||
            'This question belongs to a protected Formal Assessment. I cannot solve it.'
        }
      ]);
      return;
    }

    setIsLoading(true);
    try {
      const appContext = {
        currentTab,
        overallMasteryScore: dashboardData?.overallMasteryScore ?? 0,
        theoryMasteryScore: dashboardData?.theoryMasteryScore ?? 0,
        codingProficiencyScore: dashboardData?.codingProficiencyScore ?? 0,
        streakDays: dashboardData?.streakDays ?? 0,
        moduleMetrics: (dashboardData?.moduleMetrics || []).map((m) => ({
          name: m.name,
          theoryProgress: m.theoryProgress,
          codingProgress: m.codingProgress,
          status: m.status
        })),
        strongConcepts: (dashboardData?.strongConcepts || []).slice(0, 5).map((c) => c.concept),
        weakConcepts: (dashboardData?.weakConcepts || []).slice(0, 5).map((c) => c.concept),
        unresolvedMistakes: (dashboardData?.mistakeVault || [])
          .filter((m) => !m.resolved)
          .slice(0, 5)
          .map((m) => ({
            topicId: m.topicId,
            tag: m.misconceptionTag,
            recommendedNoteId: m.recommendedNoteId
          })),
        recentAssessments: (dashboardData?.recentAssessments || []).slice(0, 3).map((a) => ({
          topic: a.topicName || a.topic,
          score: a.scorePercentage ?? a.score
        })),
        recommendedNext: dashboardData?.recommendation
          ? `${dashboardData.recommendation.module} - ${dashboardData.recommendation.topic}`
          : null
      };

      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          appContext,
          isFormalExamActive
        })
      });

      const data = await resp.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          refused: Boolean(data?.refused),
          text: data?.reply || 'Sorry, I could not generate a response.',
          suggestedNavTab: data?.suggestedNavTab || null,
          suggestedNoteId: data?.suggestedNoteId || null,
          cppCode: data?.cppCode || null
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: 'Could not reach the local AI Tutor. Ensure `npm run dev` is running and `GEMINI_API_KEY` is set in `.env`.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-2xl bg-slate-950 hover:bg-emerald-600 text-white shadow-xl border border-slate-700 flex items-center gap-2 text-xs font-mono font-black transition-all cursor-pointer"
          title="Ask AlgoPath C++ DSA & Navigation Tutor"
        >
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>DSA Tutor</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] sm:w-[400px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-5rem)] bg-white rounded-3xl border-2 border-slate-200 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3.5 bg-slate-950 text-white flex items-center justify-between gap-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-mono font-black text-white">AlgoPath C++ DSA Tutor</div>
                <div className="text-[10px] font-mono text-emerald-300">
                  Strictly C++17 DSA &amp; App Navigation
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Close DSA Tutor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-slate-950 text-white'
                      : m.refused
                        ? 'bg-amber-50 border border-amber-300 text-amber-950'
                        : 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
                  }`}
                >
                  {m.refused && (
                    <div className="flex items-center gap-1.5 font-mono font-bold text-[10px] text-amber-800 mb-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Scope / Assessment Guard</span>
                    </div>
                  )}
                  <span>{m.text}</span>

                  {m.cppCode && (
                    <div className="mt-2.5 space-y-1.5">
                      <pre className="p-2.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto">
                        <code>{m.cppCode}</code>
                      </pre>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenVisualizer(m.cppCode!, '');
                          setIsOpen(false);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Trace in Visualizer</span>
                      </button>
                    </div>
                  )}

                  {(m.suggestedNoteId || m.suggestedNavTab) && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.suggestedNoteId && (
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToNote(m.suggestedNoteId!);
                            setIsOpen(false);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Open Note {m.suggestedNoteId}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      {m.suggestedNavTab && (
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateTab(m.suggestedNavTab!);
                            setIsOpen(false);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Go to {TAB_LABELS[m.suggestedNavTab] || m.suggestedNavTab}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 px-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                <span>Thinking...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => sendMessage(qp)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 text-[10px] font-mono font-semibold cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about C++ DSA or TraceON..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-emerald-500 focus:outline-none text-xs text-slate-800"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
