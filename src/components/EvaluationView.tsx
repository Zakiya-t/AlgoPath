import React, { useState, useEffect } from 'react';
import {
  Timer,
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Award,
  AlertTriangle,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { AssessmentRecord, NavigationTab } from '../types';
import { BASIC_DIAGNOSTIC_BANK, INTERMEDIATE_DIAGNOSTIC_BANK, ADVANCED_DIAGNOSTIC_BANK } from '../data/diagnosticBanks';

interface EvaluationViewProps {
  initialTopicId?: string;
  onNavigateToNote: (noteId: string) => void;
  onNavigateTab?: (tab: NavigationTab) => void;
  onRecordAssessment?: (record: AssessmentRecord) => void;
}

interface EvaluationQuestion {
  id: string;
  topicId: string;
  topicName: string;
  type: 'concept' | 'output' | 'error' | 'reasoning';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  misconceptionTag: string;
  explanation: string;
  recommendedNoteId: string;
  recommendedNoteSection: string;
}

const EVALUATION_BANK: EvaluationQuestion[] = [
  // F01 Questions
  {
    id: 'f01_e1',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'output',
    question: 'What is the output of the following C++ code snippet?',
    codeSnippet: `int totalMarks = 5;
int students = 2;
double avg = totalMarks / students;
std::cout << avg;`,
    options: ['2.5', '2', '2.0', 'Compilation error'],
    correctAnswer: '2',
    hint: 'Look closely at the types of totalMarks and students on the right side of the division operator.',
    misconceptionTag: 'Integer Division Truncation',
    explanation: 'Both totalMarks and students are int. Therefore, C++ performs integer division (5 / 2 = 2) BEFORE assigning the result to double avg. To preserve decimals, at least one operand must be cast: static_cast<double>(totalMarks) / students.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 10: Type Conversion & static_cast'
  },
  {
    id: 'f01_e2',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'concept',
    question: 'Which of the following is a valid identifier name in standard C++?',
    options: ['2ndAttempt', 'student-score', '_userScore', 'class'],
    correctAnswer: '_userScore',
    hint: 'Recall the rules: cannot start with a digit, cannot contain hyphens, and cannot match reserved keywords like class.',
    misconceptionTag: 'Identifier Naming Rules',
    explanation: 'Identifiers may contain letters, digits, and underscores, and cannot start with a digit. Hyphens (-) are treated as subtraction operators, and "class" is a reserved C++ keyword.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 5: Naming rules: identifiers'
  },
  {
    id: 'f01_e3',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'error',
    question: 'What error will the C++ compiler generate for this code?',
    codeSnippet: `const int maxCapacity;
maxCapacity = 100;`,
    options: [
      'Warning only, runtime crash',
      'Compile-time error: uninitialized const object',
      'Segmentation fault',
      'Stack overflow'
    ],
    correctAnswer: 'Compile-time error: uninitialized const object',
    hint: 'const objects are immutable once created. When must their value be assigned?',
    misconceptionTag: 'Const Object Immutability',
    explanation: 'A const variable must be initialized at the moment of declaration (const int maxCapacity = 100;). Leaving it uninitialized is an immediate compile-time error.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 9: Constants: const and constexpr'
  },
  {
    id: 'f01_e4',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'reasoning',
    question: 'Why does sizeof(int) report 4 bytes on typical 64-bit systems, while sizeof(char) always reports 1 byte?',
    options: [
      'char is guaranteed by the C++ standard to be exactly 1 byte; int sizes depend on platform architecture',
      'int is a pointer type while char is a primitive value',
      'Compilers compress char variables into half a register',
      'char can store up to 16 bits of Unicode directly'
    ],
    correctAnswer: 'char is guaranteed by the C++ standard to be exactly 1 byte; int sizes depend on platform architecture',
    hint: 'Review Section 8: Memory sizes & the C++ standard definitions of sizeof.',
    misconceptionTag: 'Data Type Bit Widths',
    explanation: 'By the ISO C++ standard, sizeof(char) is defined to be 1 byte (typically 8 bits). The sizes of int, long, and pointers are platform-dependent (ILP32 vs LP64 data models).',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 8: sizeof operator and memory sizes'
  },
  {
    id: 'f01_e5',
    topicId: 'F01',
    topicName: 'F01: Variables and Data Types',
    type: 'output',
    question: 'What will be output by this code testing uniform initialization?',
    codeSnippet: `int counter{5};
counter += 3;
std::cout << counter;`,
    options: ['5', '8', 'Compilation error due to braces', 'Undefined behavior'],
    correctAnswer: '8',
    hint: 'C++11 brace initialization int x{5} directly initializes x with 5.',
    misconceptionTag: 'Uniform Brace Initialization',
    explanation: 'Uniform brace initialization (int counter{5};) assigns 5 to counter without narrowing conversions. counter += 3 updates the value to 8.',
    recommendedNoteId: 'F01',
    recommendedNoteSection: 'Section 4: Initialization methods'
  }
];

const mapBankToEvaluationQuestions = (
  bank: typeof BASIC_DIAGNOSTIC_BANK,
  topicId: string,
  levelName: string,
  noteId: string = 'F01'
): EvaluationQuestion[] => [
  ...bank.questions.map((q, idx) => ({
    id: q.id,
    topicId,
    topicName: `${levelName} (Q${idx + 1} - Sec ${q.section})`,
    type: (q.format === 'predict_output'
      ? 'output'
      : q.format === 'find_bug'
      ? 'error'
      : 'concept') as 'concept' | 'output' | 'error' | 'reasoning',
    question: q.stem,
    codeSnippet: q.code && q.code.length > 0 ? q.code.join('\n') : undefined,
    options: q.options.map((o) => o.text),
    correctAnswer: q.options.find((o) => o.id === q.answer)?.text || '',
    hint: 'Review C++17 evaluation, memory constraints, and pointer rules.',
    misconceptionTag: q.options.find((o) => o.misconception)?.misconception || 'Concept Reasoning Gap',
    explanation: q.explanation,
    recommendedNoteId: noteId,
    recommendedNoteSection: `${levelName} Foundations`
  })),
  ...bank.coding_tasks.map((t, idx) => ({
    id: t.id,
    topicId,
    topicName: `Coding Task ${idx + 1}: ${t.title}`,
    type: 'reasoning' as const,
    question: `[Practical C++ Task] ${t.statement}\n\nConstraints: ${t.constraints}\n\nInput: ${t.input_format}\nOutput: ${t.output_format}`,
    codeSnippet: `// Reference Solution Implementation:\n${t.reference_solution.join('\n')}`,
    options: [
      'Passes all edge cases (null pointer, empty container, negative bounds, single element)',
      'Partial implementation: Fails edge case / empty input',
      'Partial implementation: Off-by-one boundary on edge cases',
      'Unattempted / Needs guided tutorial'
    ],
    correctAnswer: 'Passes all edge cases (null pointer, empty container, negative bounds, single element)',
    hint: `Optimal Time: ${t.complexity.time}, Space: ${t.complexity.space}`,
    misconceptionTag: 'Coding Implementation & Edge Case Handling',
    explanation: `Target Complexity: Time ${t.complexity.time}, Space ${t.complexity.space}. Notice constraints and boundary cases.`,
    recommendedNoteId: noteId,
    recommendedNoteSection: 'Practical Implementation & Invariants'
  }))
];

const ALL_EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  ...mapBankToEvaluationQuestions(BASIC_DIAGNOSTIC_BANK, 'DIAG_BASIC', 'Basic Foundation Check', 'F01'),
  ...mapBankToEvaluationQuestions(INTERMEDIATE_DIAGNOSTIC_BANK, 'DIAG_INTERMEDIATE', 'Intermediate Diagnostic', 'M02'),
  ...mapBankToEvaluationQuestions(ADVANCED_DIAGNOSTIC_BANK, 'DIAG_ADVANCED', 'Advanced Diagnostic', 'M03'),
  ...EVALUATION_BANK
];

export const EvaluationView: React.FC<EvaluationViewProps> = ({
  initialTopicId = 'DIAG_BASIC',
  onNavigateToNote,
  onNavigateTab,
  onRecordAssessment
}) => {
  const [activePart, setActivePart] = useState<'initial' | 'practice' | 'evaluation'>('initial');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId);
  const [selectedLevel, setSelectedLevel] = useState<'basic' | 'intermediate' | 'advanced'>(() => {
    if (initialTopicId === 'DIAG_INTERMEDIATE') return 'intermediate';
    if (initialTopicId === 'DIAG_ADVANCED') return 'advanced';
    return 'basic';
  });
  const [isInsideTest, setIsInsideTest] = useState<boolean>(false);
  const [activeMode, setActiveMode] = useState<'practice' | 'test'>('test');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(3600); // exactly 60 minutes

  // Filter questions for active topic
  const questions = ALL_EVALUATION_QUESTIONS.filter((q) => q.topicId === selectedTopicId);
  const currentQ = questions[currentQuestionIndex] || questions[0];

  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopicId(initialTopicId);
      if (initialTopicId.startsWith('DIAG_')) {
        setActivePart('initial');
        setActiveMode('test');
        setTimeLeftSeconds(3600);
        if (initialTopicId === 'DIAG_INTERMEDIATE') setSelectedLevel('intermediate');
        else if (initialTopicId === 'DIAG_ADVANCED') setSelectedLevel('advanced');
        else setSelectedLevel('basic');
      } else {
        setActivePart('practice');
      }
    }
  }, [initialTopicId]);

  // Timer countdown for Timed Test Mode
  useEffect(() => {
    if (activeMode !== 'test' || testSubmitted) return;

    if (timeLeftSeconds <= 0) {
      handleSubmitTest();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [activeMode, testSubmitted, timeLeftSeconds]);

  const handleSelectOption = (option: string) => {
    if (testSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: option
    }));
  };

  const handleStartTest = () => {
    setActiveMode('test');
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setTestSubmitted(false);
    setShowHint(false);
    setTimeLeftSeconds(300);
  };

  const handleSubmitTest = () => {
    setTestSubmitted(true);

    // Calculate score
    let correctCount = 0;
    const misconceptions: {
      questionId: string;
      topicId: string;
      misconception: string;
      question: string;
      userPick: string;
      correctPick: string;
      explanation: string;
      noteId: string;
      section: string;
    }[] = [];

    questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      } else {
        misconceptions.push({
          questionId: q.id,
          topicId: q.topicId,
          misconception: q.misconceptionTag,
          question: q.question,
          userPick: userAnswers[q.id] || 'Not answered',
          correctPick: q.correctAnswer,
          explanation: q.explanation,
          noteId: q.recommendedNoteId,
          section: q.recommendedNoteSection
        });
      }
    });

    const isDiagnostic = selectedTopicId.startsWith('DIAG_');
    const scorePct = Math.round((correctCount / questions.length) * 100);
    const diagTitle = selectedTopicId === 'DIAG_INTERMEDIATE'
      ? 'TraceON Intermediate Potential Check'
      : selectedTopicId === 'DIAG_ADVANCED'
      ? 'TraceON Advanced Potential Check'
      : 'TraceON Foundation Check: Basic Diagnostic';

    if (onRecordAssessment) {
      onRecordAssessment({
        id: `eval_${Date.now()}`,
        title: isDiagnostic ? diagTitle : currentQ.topicName,
        mode: activeMode,
        score: scorePct,
        date: 'Just now',
        topic: isDiagnostic ? `${selectedLevel.toUpperCase()} Diagnostic` : selectedTopicId,
        topicId: selectedTopicId,
        topicName: isDiagnostic ? diagTitle : currentQ.topicName,
        scorePercentage: scorePct,
        totalQuestions: questions.length,
        correctCount,
        completedAt: 'Just now',
        misconceptionsDetected: misconceptions.map((m) => m.misconception)
      });
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  // Evaluation results calculation
  const correctAnswersCount = questions.filter(
    (q) => userAnswers[q.id] === q.correctAnswer
  ).length;
  const scorePercentage = Math.round((correctAnswersCount / questions.length) * 100);

  const diagnosedMisconceptions = questions
    .filter((q) => userAnswers[q.id] && userAnswers[q.id] !== q.correctAnswer)
    .map((q) => ({
      question: q.question,
      misconception: q.misconceptionTag,
      userPick: userAnswers[q.id],
      explanation: q.explanation,
      noteId: q.recommendedNoteId,
      section: q.recommendedNoteSection
    }));

  return (
    <div className="flex-1 py-8 px-6 sm:px-10 max-w-6xl mx-auto w-full space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200/90">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
              Evaluation &amp; Diagnostics Engine
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-xs font-mono text-slate-500 font-semibold">
              {activePart === 'initial'
                ? 'Part 1: Initial Potential Assessment (60 Min)'
                : activePart === 'practice'
                ? 'Part 2: Topic Practice Tests'
                : 'Part 3: Formal Evaluation & Lab Exams'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {activePart === 'initial'
              ? 'Initial Potential Assessment'
              : activePart === 'practice'
              ? 'Topic Practice Tests'
              : 'Formal Evaluation & Lab Exams'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            {activePart === 'initial'
              ? 'Checking your baseline potential across Knowledge, Tracing, Debugging, Reasoning, and C++ Implementation.'
              : activePart === 'practice'
              ? 'Topic-by-topic drill tests to reinforce your understanding during practice.'
              : 'High-stakes milestone examinations and college lab assessments with strict scoring.'}
          </p>
        </div>
      </div>

      {!isInsideTest ? (
        /* =====================================================================
            2. THE 3 BOX TYPES: INITIAL, PRACTICE, EVALUATION (OVERVIEW SCREEN)
            ===================================================================== */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Box 1: Initial Assessment (Potential Check) */}
            <div
              onClick={() => {
                setActivePart('initial');
                const topic = selectedLevel === 'intermediate' ? 'DIAG_INTERMEDIATE' : selectedLevel === 'advanced' ? 'DIAG_ADVANCED' : 'DIAG_BASIC';
                setSelectedTopicId(topic);
              }}
              className={`p-6 rounded-3xl border-2 transition-all relative flex flex-col justify-between space-y-5 ${
                activePart === 'initial'
                  ? 'bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white border-emerald-500 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400/20'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-emerald-300 shadow-xs cursor-pointer'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border bg-emerald-600 text-white border-emerald-600">
                    Part 01 &bull; Baseline
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-500 flex items-center gap-1">
                    <Timer className="w-3.5 h-3.5 text-emerald-600" />
                    60 Mins Timed
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    Initial Assessment
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Checks your baseline potential based on your chosen starting level. Calibrates tier badge, radar skills, and earns your 1st streak.
                  </p>
                </div>

                {/* ONLY Chosen Level Displayed - Exactly what user requested: "chosen should be level chosen: basic like that, NOT showing others" */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-500 uppercase font-bold">Level Chosen:</span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-black bg-emerald-100 text-emerald-800 border border-emerald-300 capitalize flex items-center gap-1.5 shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {selectedLevel} (Tier {selectedLevel === 'basic' ? '1' : selectedLevel === 'intermediate' ? '2' : '3'})
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-700">32 Items</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePart('initial');
                    const topic = selectedLevel === 'intermediate' ? 'DIAG_INTERMEDIATE' : selectedLevel === 'advanced' ? 'DIAG_ADVANCED' : 'DIAG_BASIC';
                    setSelectedTopicId(topic);
                    setIsInsideTest(true);
                    setCurrentQuestionIndex(0);
                    setUserAnswers({});
                    setTestSubmitted(false);
                    setTimeLeftSeconds(3600);
                  }}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-emerald-600/25 transition-all cursor-pointer"
                >
                  <span>Go Inside {selectedLevel.toUpperCase()} Test (60 Mins, 32 Qs)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Box 2: Practice Tests */}
            <div
              onClick={() => {
                setActivePart('practice');
                setSelectedTopicId('F01');
              }}
              className={`p-6 rounded-3xl border-2 transition-all relative flex flex-col justify-between space-y-5 ${
                activePart === 'practice'
                  ? 'bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white border-emerald-500 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400/20'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-emerald-300 shadow-xs cursor-pointer'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border bg-blue-50 text-blue-800 border-blue-200">
                    Part 02 &bull; Drills
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-500">
                    Self-Paced
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    Practice Tests
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Untimed topic-by-topic drills to reinforce core intuition across Programming Foundations, Arrays, Pointers, Linked Lists, Stacks, and Queues.
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 font-bold">6 Core Topics Available</span>
                  <span className="text-blue-700 font-bold">Instant Explanations</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePart('practice');
                    setSelectedTopicId('F01');
                    setIsInsideTest(true);
                    setCurrentQuestionIndex(0);
                    setUserAnswers({});
                    setTestSubmitted(false);
                  }}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-blue-600/25 transition-all cursor-pointer"
                >
                  <span>Go Inside Practice Drills →</span>
                </button>
              </div>
            </div>

            {/* Box 3: Formal Evaluation & Lab Exams */}
            <div
              onClick={() => {
                setActivePart('evaluation');
              }}
              className={`p-6 rounded-3xl border-2 transition-all relative flex flex-col justify-between space-y-5 ${
                activePart === 'evaluation'
                  ? 'bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white border-emerald-500 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400/20'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-emerald-300 shadow-xs cursor-pointer'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border bg-purple-50 text-purple-800 border-purple-200">
                    Part 03 &bull; Milestone
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-500">
                    Graded &bull; Lab Exams
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    Evaluation Tests
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Formal examination papers with hidden test suites. Complete these to earn verified academic credentials and test your college lab specifications.
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 font-bold">Lab 03 &bull; Midterm &bull; Final</span>
                  <span className="text-purple-700 font-bold">Strict Grading</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePart('evaluation');
                    setIsInsideTest(true);
                    setTestSubmitted(false);
                  }}
                  className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-purple-600/25 transition-all cursor-pointer"
                >
                  <span>Go Inside Evaluation Exams →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* =====================================================================
            3. INSIDE TEST VIEW (BREADCRUMB HEADER + QUESTIONS / EXAMS)
            ===================================================================== */
        <div className="space-y-6">
          {/* Breadcrumb Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsInsideTest(false)}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Overview</span>
              </button>
              <div className="h-4 w-px bg-slate-200 hidden sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-black uppercase text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  {activePart === 'initial'
                    ? `${selectedLevel.toUpperCase()} ASSESSMENT`
                    : activePart === 'practice'
                    ? 'PRACTICE DRILLS'
                    : 'FORMAL EVALUATION'}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {activePart === 'initial' ? '32 Items • 30 MCQs + 2 Coding Tasks' : currentQ.topicName}
                </span>
              </div>
            </div>

            {activePart === 'initial' && !testSubmitted && (
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 px-3.5 py-1.5 rounded-xl font-mono text-xs text-emerald-950 font-bold self-start sm:self-auto">
                <Timer className="w-4 h-4 text-emerald-600 animate-spin" />
                <span>Time Remaining: <strong className="text-sm font-black">{formatTime(timeLeftSeconds)}</strong></span>
              </div>
            )}
          </div>

          {/* Practice Mode Topic Selector Pill Bar */}
          {activePart === 'practice' && (
            <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-100/80 rounded-2xl border border-slate-200">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase px-2">Topic:</span>
              {[
                { id: 'F01', name: 'Foundations (F01)' },
                { id: 'M01', name: 'Arrays & Strings (M01)' },
                { id: 'M02', name: 'Pointers & Dynamic Mem (M02)' },
                { id: 'M03', name: 'Linked Lists (M03)' },
                { id: 'M04', name: 'Stacks & Recursion (M04)' },
                { id: 'M05', name: 'Queues & Deques (M05)' }
              ].map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    setCurrentQuestionIndex(0);
                    setUserAnswers({});
                    setTestSubmitted(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedTopicId === topic.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  {topic.name}
                </button>
              ))}
            </div>
          )}

      {/* 3. Main Evaluation Stage or Results Screen */}
      {activePart === 'evaluation' ? (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border-2 border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded border border-emerald-400/30">
              Formal Milestone &amp; Lab Exams
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">Graded Module Examinations</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Formal timed assessments with hidden test suites. Complete these to earn verified academic credentials, test your college lab specifications, and track gradebook results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Exam 1 */}
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Exam 01
                </span>
                <span className="text-xs font-mono text-slate-500">45 Min &bull; Graded</span>
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">Programming Foundations Milestone</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Variables, memory sizes, 64-bit boundaries, loops, and function frames.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">Pass Score: 70%</span>
                <span className="text-xs font-mono font-bold text-emerald-600">Available</span>
              </div>
            </div>

            {/* Exam 2: Lab 3 College Exam */}
            <div className="p-6 rounded-3xl bg-white border-2 border-emerald-400 shadow-md space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-emerald-600 text-white">
                  College Lab 3
                </span>
                <span className="text-xs font-mono text-slate-500">60 Min &bull; Graded</span>
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">Lab 3: Static &amp; Dynamic Arrays</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  20 original C++17 problems covering traversal, prefix sums, and edge cases.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">20 Problems</span>
                <span className="text-xs font-mono font-bold text-emerald-700">Lab Ready</span>
              </div>
            </div>

            {/* Exam 3 */}
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-md space-y-4 opacity-75">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                  Comprehensive
                </span>
                <span className="text-xs font-mono text-slate-500">90 Min</span>
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900">Midterm: Linear Data Structures</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Arrays, Linked Lists, Stacks, and Queues with full automated grading.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">Prerequisite: Tier 1</span>
                <span className="text-xs font-mono text-slate-500">Locked</span>
              </div>
            </div>
          </div>
        </div>
      ) : !testSubmitted ? (
        <div className="max-w-4xl mx-auto space-y-6 w-full">
          
          {/* Question Stepper & Content */}
          <div className="bg-white p-7 sm:p-9 rounded-3xl border-2 border-slate-200/90 shadow-md space-y-6">
              
              {/* Top Question Progress Ribbon */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span className="text-xs font-mono text-slate-500 capitalize font-medium">
                    &bull; {currentQ.type} check
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1 max-w-full sm:max-w-md justify-start sm:justify-end">
                  {questions.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${
                        currentQuestionIndex === idx
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : userAnswers[questions[idx].id]
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {currentQ.question}
                </h3>

                {currentQ.codeSnippet && (
                  <pre className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto shadow-inner">
                    <code>{currentQ.codeSnippet}</code>
                  </pre>
                )}
              </div>

              {/* Options List */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = userAnswers[currentQ.id] === opt;
                  const isPracticeAnswered = activeMode === 'practice' && userAnswers[currentQ.id] !== undefined;
                  const isThisCorrect = opt === currentQ.correctAnswer;

                  let borderClass = 'border-slate-200 hover:border-slate-300 bg-slate-50/70 hover:bg-slate-50';
                  if (isSelected) {
                    borderClass = 'border-emerald-500 bg-emerald-50 shadow-xs ring-1 ring-emerald-500/30';
                  }

                  if (isPracticeAnswered) {
                    if (isThisCorrect) {
                      borderClass = 'border-emerald-600 bg-emerald-100/70 text-emerald-950 font-bold ring-2 ring-emerald-500/40';
                    } else if (isSelected && !isThisCorrect) {
                      borderClass = 'border-rose-500 bg-rose-50 text-rose-950 line-through';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full p-4 rounded-2xl border-2 text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-4 ${borderClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center font-mono text-xs font-bold text-slate-700 flex-shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="text-slate-800">{opt}</span>
                      </div>

                      {isPracticeAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      )}
                      {isPracticeAnswered && isSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback in Practice Mode */}
              {activeMode === 'practice' && userAnswers[currentQ.id] && (
                <div
                  className={`p-4 rounded-xl border text-xs space-y-1.5 font-mono ${
                    userAnswers[currentQ.id] === currentQ.correctAnswer
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold uppercase tracking-wider">
                    {userAnswers[currentQ.id] === currentQ.correctAnswer ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Correct Understanding Verified</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-rose-600" />
                        <span>Misconception Detected: {currentQ.misconceptionTag}</span>
                      </>
                    )}
                  </div>
                  <p className="font-sans text-xs text-slate-700 leading-relaxed font-medium">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Hint Box (Practice Mode Only) */}
              {activeMode === 'practice' && showHint && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="block font-mono uppercase text-[10px] text-amber-800 font-bold">Tutor Hint:</strong>
                    <span className="font-medium">{currentQ.hint}</span>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => {
                    setCurrentQuestionIndex((prev) => prev - 1);
                    setShowHint(false);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  &larr; Previous Question
                </button>

                <div className="flex items-center gap-3">
                  {activeMode === 'practice' && !showHint && (
                    <button
                      onClick={() => setShowHint(true)}
                      className="px-3 py-1.5 rounded-xl border border-amber-300 text-amber-800 text-xs font-bold bg-amber-50 hover:bg-amber-100 transition-colors flex items-center gap-1.5"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                      <span>Show Hint</span>
                    </button>
                  )}

                  {currentQuestionIndex < questions.length - 1 ? (
                    <button
                      onClick={() => {
                        setCurrentQuestionIndex((prev) => prev + 1);
                        setShowHint(false);
                      }}
                      className="neon-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
                    >
                      <span>Next Question</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitTest}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Complete &amp; Analyze</span>
                    </button>
                  )}
                </div>
              </div>

            </div>
          </div>
      ) : (
        /* 4. Post-Test Evaluation Diagnostic Analysis Screen */
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-slate-200/90 shadow-xl space-y-8 max-w-4xl mx-auto">
          
          <div className="text-center space-y-3 border-b border-slate-100 pb-8">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center shadow-xs">
              <Award className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-700">
              Evaluation Completed
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Your Diagnostic Mastery Score: <span className="text-emerald-600">{scorePercentage}%</span>
            </h2>
            <p className="text-sm text-slate-600 font-medium">
              You correctly answered <strong>{correctAnswersCount} of {questions.length}</strong> questions on {currentQ.topicName}.
            </p>
          </div>

          {/* Diagnosed Gaps & Recommendations */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                DoubtTrace Root-Cause Analysis:
              </span>
            </div>

            {diagnosedMisconceptions.length === 0 ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Flawless Conceptual Mastery!</h4>
                <p className="text-xs text-slate-700 font-medium">
                  You demonstrated rock-solid conceptual understanding of C++ variable semantics, type casting, and constness. You are ready for practical C++ coding challenges!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {diagnosedMisconceptions.map((dm, idx) => (
                  <div key={idx} className="bg-rose-50/70 p-5 rounded-2xl border border-rose-200 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded border border-rose-200 uppercase">
                          Misconception: {dm.misconception}
                        </span>
                        <h5 className="text-xs font-bold text-slate-900">{dm.question}</h5>
                      </div>
                      <span className="text-xs font-mono text-rose-700 flex-shrink-0 font-bold">
                        Your choice: <strong className="line-through">{dm.userPick}</strong>
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                      {dm.explanation}
                    </p>

                    <div className="pt-2 border-t border-rose-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-mono text-[11px]">
                        Recommended Study: <strong>{dm.noteId} &bull; {dm.section}</strong>
                      </span>
                      <button
                        onClick={() => onNavigateToNote(dm.noteId)}
                        className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <span>Revisit Note {dm.noteId}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action CTAs: Retake, Calibrated Dashboard, or Go to Learning Path */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100">
            <button
              onClick={handleStartTest}
              className="bg-white hover:bg-slate-50 border border-slate-200 shadow-xs px-5 py-3 rounded-2xl text-xs font-bold text-slate-700 flex items-center gap-2 transition-all w-full sm:w-auto justify-center cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Evaluation</span>
            </button>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('dashboard')}
                className="w-full sm:w-auto px-7 py-3 rounded-2xl text-xs font-mono font-black uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-500/25 transition-all cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Go to Calibrated Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => onNavigateToNote('F01')}
              className="neon-btn-primary px-7 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-md transition-all w-full sm:w-auto justify-center cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Back to Notes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
      </div>
    )}

    </div>
  );
};
