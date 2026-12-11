// Supabase Edge Function: `start-evaluation`
// DoubtTrace Evaluation Agent — Phase 1 & 2 (Diagnose Progress -> Author 2 Coding + 3 MCQs + 1 Descriptive & Self-Verify)
// Enforces tiered timing (Small 45m / Standard 100m / Capstone 120m) & Medium/Complex difficulty gating.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import {
  AgentTraceStep,
  callGeminiJson,
  corsHeaders,
  getAssessmentTimingPolicy,
  getLearnerContextAndHistory,
  runCppCompiler,
  TOPIC_SYLLABUS_GUIDE
} from '../_shared/evaluationAgent.ts';

interface GeneratedCodingTask {
  title: string;
  pattern: string;
  conceptsCovered?: string[];
  difficulty: string;
  problemStatement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  starterCode: string;
  referenceCode: string;
  targetTimeComplexity: string;
  targetSpaceComplexity: string;
  hints: string[];
  publicTestCases: { input: string; expectedOutput: string }[];
  hiddenTestCases: { input: string; expectedOutput: string }[];
}

interface GeneratedDynamicBundle {
  adaptiveFocusNote: string;
  codingProblems: GeneratedCodingTask[];
  mcqs: {
    type: 'concept' | 'output' | 'error' | 'reasoning';
    question: string;
    codeSnippet?: string | null;
    options: string[];
    correctAnswer: string;
    hint: string;
    misconceptionTag: string;
    explanation: string;
    recommendedNoteSection: string;
  }[];
  descriptivePrompt: {
    question: string;
    hint: string;
    rubricKeywords: string[];
    sampleKeyPoints: string;
    misconceptionTag: string;
  };
}

function buildDynamicGeneratorPrompt(params: {
  topicId: string;
  syllabusName: string;
  syllabusFocus: string;
  difficultyMode: 'Medium' | 'Complex';
  timingLabel: string;
  codingMinutes: number;
  theoryMinutes: number;
  attemptNumber: number;
  unresolvedMistakes: any[];
  hasTleOrRuntimeErrors: boolean;
  priorTitles: string[];
  curriculumContext?: any;
  fullUserProgress?: Record<string, any>;
  compilerRetryError?: string;
}) {
  const diffGuidance =
    params.difficultyMode === 'Complex'
      ? 'COMPLEX difficulty: require strict asymptotic optimization (e.g. O(N) / O(N log N) instead of O(N^2)), non-trivial invariants, subtle boundary inputs (negative values, ties, empty/size-1, overflow), and deep invariant MCQs.'
      : 'MEDIUM difficulty: practical standard C++17 DSA/coding challenges cleanly solvable within the allotted Coding time, fair edge cases, clear stdin/stdout formatting, and clear conceptual/debug MCQs.';

  return {
    system: `You are the DoubtTrace Autonomous Assessment Authoring Agent for AlgoPath (C++17 & DSA Mastery Platform).
EXACT EVALUATION BLUEPRINT (6 TASKS TOTAL = 100% | ${params.timingLabel}: ${params.codingMinutes}m Coding + ${params.theoryMinutes}m Theory):
- Section A — C++17 Coding Lab (75% = 75 pts across 2 complementary coding questions):
  - Problem 1 (35 pts: 28 pts Judge correctness + 7 pts Big-O Review): Focuses on core concepts of ${params.topicId}.
  - Problem 2 (40 pts: 32 pts Judge correctness + 8 pts Big-O Review): Focuses on remaining/applied/edge-case concepts so Q1 + Q2 together cover ALL concepts taught in ${params.topicId}!
- Section B — Conceptual Quiz + Descriptive (25% = 25 pts):
  - 3 original MCQs (5 pts each = 15 pts) testing concept depth, code output tracing, debugging, or Concept Map prerequisites.
  - 1 original Descriptive Reasoning Prompt (10 pts) checking Big-O trade-offs & edge-case root causes.

GROUNDING RULES (MANDATORY):
- Ground every task strictly in the student's AlgoPath Learning Notes sections, Quick Revision rules, Common Mistakes, Concept Map prerequisites/dependents, Coding Lab question bank history, and full User Progress provided in the payload.
- Ensure Q1 + Q2 cover complementary concepts from note sectionTitles & conceptTags without overlapping patterns.
- Prioritize unresolved Mistake Vault tags and Coding Lab TLE/runtime/wrong-answer history.
Topic: ${params.topicId} (${params.syllabusName}: ${params.syllabusFocus}).
${diffGuidance}

TECHNICAL CONSTRAINTS:
1. BOTH coding problems MUST be self-contained standard C++17 reading ONLY std::cin and printing ONLY the answer cleanly to std::cout (NO interactive prompts).
2. Each referenceCode MUST compile cleanly with g++ -std=c++17 -O2 and handle all constraints (use long long when overflow is possible).
3. For EACH coding problem provide 2 publicTestCases and 3 hiddenTestCases with exact input and expectedOutput matching its referenceCode stdout.
4. Provide 3 original MCQs where options has 4 distinct strings and correctAnswer matches one verbatim.
5. UNIQUENESS MANDATE (Seed: ${Date.now().toString(36)}): Invent completely NEW problem scenarios, domain examples, and fresh MCQs on every call. NEVER reuse or paraphrase any title in avoidPreviouslyAskedTitles.
6. Return STRICT valid JSON matching:
{
  "adaptiveFocusNote": "1 concise sentence explaining why Q1+Q2+Quiz match this learner's progress and cover full topic concepts",
  "codingProblems": [
    {
      "title": "...",
      "pattern": "...",
      "conceptsCovered": ["concept1", "concept2"],
      "difficulty": "${params.difficultyMode}",
      "problemStatement": "...",
      "inputFormat": "...",
      "outputFormat": "...",
      "constraints": ["..."],
      "starterCode": "#include <iostream>\\nusing namespace std;\\n...",
      "referenceCode": "#include <iostream>\\nusing namespace std;\\n...",
      "targetTimeComplexity": "O(N)",
      "targetSpaceComplexity": "O(1)",
      "hints": ["..."],
      "publicTestCases": [{"input":"...","expectedOutput":"..."}],
      "hiddenTestCases": [{"input":"...","expectedOutput":"..."}]
    }
  ],
  "mcqs": [
    {
      "type": "concept|output|error|reasoning",
      "question": "...",
      "codeSnippet": "optional C++ snippet or null",
      "options": ["opt1","opt2","opt3","opt4"],
      "correctAnswer": "must match one of options verbatim",
      "hint": "...",
      "misconceptionTag": "...",
      "explanation": "...",
      "recommendedNoteSection": "..."
    }
  ],
  "descriptivePrompt": {
    "question": "...",
    "hint": "...",
    "rubricKeywords": ["keyword1","keyword2","keyword3","keyword4","keyword5"],
    "sampleKeyPoints": "...",
    "misconceptionTag": "..."
  }
}`,
    user: JSON.stringify({
      topicId: params.topicId,
      syllabusName: params.syllabusName,
      difficultyMode: params.difficultyMode,
      attemptNumber: params.attemptNumber,
      fullUserProgress: params.fullUserProgress || {},
      conceptMapContext: params.curriculumContext?.conceptMapContext || {},
      learningNotesContext: params.curriculumContext?.learningNotesContext || {},
      questionBankContext: params.curriculumContext?.questionBankContext || {},
      unresolvedMistakeVaultTags: params.unresolvedMistakes.slice(0, 6).map((m) => m.misconceptionTag),
      hadCodingLabTleOrRuntimeError: params.hasTleOrRuntimeErrors,
      avoidPreviouslyAskedTitles: params.priorTitles.slice(0, 12),
      generationSeed: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      ...(params.compilerRetryError
        ? { previousGenerationCompilerError: params.compilerRetryError }
        : {})
    })
  };
}

function validateGeneratedBundle(bundle: any): bundle is GeneratedDynamicBundle {
  if (!bundle || typeof bundle !== 'object') return false;
  if (!Array.isArray(bundle.codingProblems) || bundle.codingProblems.length < 2) return false;
  for (const cp of bundle.codingProblems.slice(0, 2)) {
    if (
      !cp ||
      typeof cp.title !== 'string' ||
      typeof cp.referenceCode !== 'string' ||
      cp.referenceCode.length < 30 ||
      !Array.isArray(cp.publicTestCases) ||
      cp.publicTestCases.length === 0 ||
      !Array.isArray(cp.hiddenTestCases) ||
      cp.hiddenTestCases.length === 0
    ) {
      return false;
    }
  }
  if (!Array.isArray(bundle.mcqs) || bundle.mcqs.length < 2) return false;
  for (const m of bundle.mcqs) {
    if (!m || !Array.isArray(m.options) || m.options.length < 3 || !m.options.includes(m.correctAnswer)) {
      return false;
    }
  }
  if (!bundle.descriptivePrompt || typeof bundle.descriptivePrompt.question !== 'string') {
    return false;
  }
  return true;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Missing Authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });
    const {
      data: { user },
      error: authErr
    } = await userClient.auth.getUser();

    if (authErr || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { topicId = 'F01', topicName = '', mode = 'test', curriculumContext = {} } = await req.json();
    const topicUpper = String(topicId || 'F01').toUpperCase();
    const admin = createClient(supabaseUrl, serviceRoleKey);
    const syllabus = TOPIC_SYLLABUS_GUIDE[topicUpper] || {
      name: topicName || topicUpper,
      focus: 'C++17 fundamentals, invariants, and Big-O complexity'
    };

    // -------------------------------------------------------------------
    // AGENT TASK 1: Diagnose Full Progress, Difficulty Gate & Timing Policy
    // -------------------------------------------------------------------
    const ctx = await getLearnerContextAndHistory(admin, user.id, topicUpper);
    const timingPolicy = getAssessmentTimingPolicy(topicUpper, ctx.difficultyMode);

    const fullUserProgress = {
      level: ctx.level,
      topicConfidence: ctx.topicConfidence,
      streakDays: ctx.streakDays,
      xp: ctx.xp,
      coins: ctx.coins,
      overallMastery: ctx.overallMastery,
      completedNotesCount: ctx.completedNotes.length,
      completedNotesSample: ctx.completedNotes.slice(-10),
      masteredConceptMapNodes: ctx.masteredNodeIds,
      topicPracticeProgress: ctx.practiceEntry,
      solvedProblemsCount: ctx.solvedSet.size,
      solvedAdvancedCount: ctx.solvedAdvancedCount,
      failedCodingProblemIds: Array.from(ctx.failedCodingProblemIds),
      allUnresolvedMistakeTags: ctx.allUnresolvedMistakes.map((m: any) => `${m.topicId}: ${m.misconceptionTag}`),
      personalNotesCount: ctx.personalNotesCount,
      savedQuestionsCount: ctx.savedQuestionsCount,
      mappedBankProblemsFromDB: ctx.bankForTopic.slice(0, 8)
    };

    const trace: AgentTraceStep[] = [
      {
        step: 1,
        tool: 'get_learner_context + difficulty_gate + timing_policy',
        phase: 'Diagnose Progress & Set Timer',
        decision: `Attempt #${ctx.attemptNumber} on ${topicUpper} -> Difficulty=${ctx.difficultyMode}, Policy=${timingPolicy.label} (${timingPolicy.codingMinutes}m Coding + ${timingPolicy.theoryMinutes}m Theory = ${timingPolicy.totalMinutes}m). ${ctx.difficultyReason}.`,
        signalsUsed: [...ctx.signalsUsed, `timer=${timingPolicy.totalMinutes}m`],
        timestamp: new Date().toISOString()
      }
    ];

    // -------------------------------------------------------------------
    // AGENT TASK 2: Strictly Dynamic Authoring (2 Coding + 3 MCQs + 1 Descriptive) & C++17 Verify
    // -------------------------------------------------------------------
    let dynamicBundle: GeneratedDynamicBundle | null = null;
    let generatorSource = 'dynamic_gemini';
    let retryCompilerError: string | undefined;
    let lastGenError = '';

    for (let genTry = 0; genTry < 2; genTry++) {
      const prompts = buildDynamicGeneratorPrompt({
        topicId: topicUpper,
        syllabusName: syllabus.name,
        syllabusFocus: syllabus.focus,
        difficultyMode: ctx.difficultyMode,
        timingLabel: timingPolicy.label,
        codingMinutes: timingPolicy.codingMinutes,
        theoryMinutes: timingPolicy.theoryMinutes,
        attemptNumber: ctx.attemptNumber,
        unresolvedMistakes: ctx.unresolvedTopicMistakes,
        hasTleOrRuntimeErrors: ctx.hasTleOrRuntimeErrors,
        priorTitles: ctx.priorTitles,
        curriculumContext,
        fullUserProgress,
        compilerRetryError: retryCompilerError
      });

      const genRes = await callGeminiJson<GeneratedDynamicBundle>(prompts.system, prompts.user, 22000, 5200, 0.72);
      if (genRes.error) lastGenError = genRes.error;
      if (!genRes.data || !validateGeneratedBundle(genRes.data)) {
        if (!genRes.error) lastGenError = 'Agent output failed schema validation (requires 2 C++17 problems, 3 MCQs, 1 descriptive).';
        continue;
      }

      // Self-Verify BOTH referenceCode programs via C++17 Compiler
      let verifyFailedMsg = '';
      for (let pIdx = 0; pIdx < 2; pIdx++) {
        const cp = genRes.data.codingProblems[pIdx];
        const allTests = [...cp.publicTestCases, ...cp.hiddenTestCases];
        const verifyRes = await runCppCompiler(
          cp.referenceCode,
          allTests.map((tc) => ({ input: tc.input, expectedOutput: '' })),
          undefined
        );
        if (verifyRes?.compilationError || verifyRes?.status === 'compilation_error') {
          verifyFailedMsg = `Problem ${pIdx + 1} compile error: ${String(verifyRes.compilationError || 'compile failed')}`;
          break;
        }
        if (!verifyRes?.unavailable && Array.isArray(verifyRes?.results)) {
          const pubLen = cp.publicTestCases.length;
          let allRan = true;
          cp.publicTestCases = cp.publicTestCases.map((tc, idx) => {
            const vr = verifyRes.results[idx];
            if (!vr || vr.status === 'runtime_error' || vr.status === 'time_limit_exceeded') allRan = false;
            return { input: tc.input, expectedOutput: (vr?.actualOutput || tc.expectedOutput || '').trim() };
          });
          cp.hiddenTestCases = cp.hiddenTestCases.map((tc, idx) => {
            const vr = verifyRes.results[pubLen + idx];
            if (!vr || vr.status === 'runtime_error' || vr.status === 'time_limit_exceeded') allRan = false;
            return { input: tc.input, expectedOutput: (vr?.actualOutput || tc.expectedOutput || '').trim() };
          });
          if (!allRan) {
            verifyFailedMsg = `Problem ${pIdx + 1} runtime/TLE failure during self-verification.`;
            break;
          }
        }
      }

      if (verifyFailedMsg) {
        retryCompilerError = verifyFailedMsg;
        lastGenError = verifyFailedMsg;
        continue;
      }

      dynamicBundle = { ...genRes.data, codingProblems: genRes.data.codingProblems.slice(0, 2) };
      generatorSource = genRes.modelUsed ? `dynamic_${genRes.modelUsed}` : 'dynamic_gemini';
      break;
    }

    if (!dynamicBundle) {
      return new Response(
        JSON.stringify({
          error: lastGenError || 'DoubtTrace Agent could not author and verify dynamic evaluation questions. Ensure GEMINI_API_KEY and COMPILER_API_URL are configured.',
          code: 'AGENT_AUTHORING_FAILED'
        }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const nowId = `${topicUpper}_DYN_${Date.now().toString(36)}`;
    const codingSource: 'agent_dynamic' = 'agent_dynamic';
    const noteRef = topicUpper === 'STR' ? 'A05' : topicUpper;
    const codingProblemsFull: any[] = dynamicBundle.codingProblems.slice(0, 2).map((cp, idx) => ({
      id: `${nowId}_Q${idx + 1}`,
      source: 'agent_dynamic',
      weightPoints: idx === 0 ? 35 : 40,
      correctnessPoints: idx === 0 ? 28 : 32,
      complexityPoints: idx === 0 ? 7 : 8,
      title: cp.title,
      pattern: cp.pattern || syllabus.name,
      conceptsCovered: Array.isArray(cp.conceptsCovered) ? cp.conceptsCovered : [],
      difficulty: ctx.difficultyMode,
      problemStatement: cp.problemStatement,
      inputFormat: cp.inputFormat,
      outputFormat: cp.outputFormat,
      constraints: Array.isArray(cp.constraints) ? cp.constraints : [],
      starterCode: cp.starterCode,
      referenceCode: cp.referenceCode,
      targetTimeComplexity: cp.targetTimeComplexity || 'O(N)',
      targetSpaceComplexity: cp.targetSpaceComplexity || 'O(1)',
      hints: Array.isArray(cp.hints) ? cp.hints : [],
      publicTestCases: cp.publicTestCases,
      hiddenTestCases: cp.hiddenTestCases
    }));

    const chosenMcqsFull: any[] = dynamicBundle.mcqs.slice(0, 3).map((m, idx) => ({
      id: `${nowId}_mcq_${idx + 1}`,
      topic_id: topicUpper,
      topic_name: topicName || `${topicUpper}: ${syllabus.name}`,
      type: m.type || 'concept',
      difficulty_tier: ctx.difficultyMode.toLowerCase(),
      question: m.question,
      code_snippet: m.codeSnippet || null,
      options: m.options,
      correct_answer: m.correctAnswer,
      hint: m.hint || '',
      misconception_tag: m.misconceptionTag || topicUpper,
      explanation: m.explanation || '',
      recommended_note_id: noteRef,
      recommended_note_section: m.recommendedNoteSection || syllabus.name
    }));

    const chosenDescFull: any = {
      id: `${nowId}_desc_1`,
      topic_id: topicUpper,
      topic_name: topicName || `${topicUpper}: ${syllabus.name}`,
      type: 'reasoning',
      question: dynamicBundle.descriptivePrompt.question,
      hint: dynamicBundle.descriptivePrompt.hint || '',
      misconception_tag: dynamicBundle.descriptivePrompt.misconceptionTag || `${topicUpper} Reasoning`,
      explanation: dynamicBundle.descriptivePrompt.sampleKeyPoints || '',
      recommended_note_id: noteRef,
      recommended_note_section: syllabus.name,
      rubric_keywords: Array.isArray(dynamicBundle.descriptivePrompt.rubricKeywords)
        ? dynamicBundle.descriptivePrompt.rubricKeywords
        : ['time', 'space', 'complexity', 'edge'],
      sample_key_points: dynamicBundle.descriptivePrompt.sampleKeyPoints || ''
    };

    const adaptiveFocusNote =
      dynamicBundle.adaptiveFocusNote ||
      `2 C++17 problems covering full ${topicUpper} concepts (${timingPolicy.totalMinutes}m limit, ${ctx.difficultyMode}).`;

    const combinedCodingId = codingProblemsFull.map((p) => p.id).join('+');

    trace.push({
      step: 2,
      tool: 'generate_dynamic_2coding_set + verify_cpp17_reference',
      phase: 'Author & Verify 6-Task Timed Set',
      decision: `Generated & C++17 verified 2 Coding Problems ("${codingProblemsFull[0]?.title}" [35 pts] + "${codingProblemsFull[1]?.title}" [40 pts]) + ${chosenMcqsFull.length} MCQs [15 pts] + 1 descriptive [10 pts] (${timingPolicy.totalMinutes} min) via ${generatorSource}.`,
      signalsUsed: [`source=${generatorSource}`, `difficulty=${ctx.difficultyMode}`, `timer=${timingPolicy.totalMinutes}m`],
      timestamp: new Date().toISOString()
    });

    const { data: sessionRow, error: sessErr } = await admin
      .from('evaluation_sessions')
      .insert({
        user_id: user.id,
        topic_id: topicUpper,
        topic_name: topicName || `${topicUpper}: ${syllabus.name}`,
        mode,
        difficulty_mode: ctx.difficultyMode,
        assessment_tier: timingPolicy.tier,
        duration_minutes: timingPolicy.totalMinutes,
        selected_coding_problem_id: combinedCodingId,
        coding_source: codingSource,
        coding_problem_payload: {
          problems: codingProblemsFull,
          timingPolicy
        },
        selected_mcq_ids: chosenMcqsFull.map((m) => m.id),
        mcq_payload: chosenMcqsFull,
        descriptive_prompt: chosenDescFull,
        agent_plan_trace: trace,
        learner_snapshot: {
          level: ctx.level,
          topicConfidence: ctx.topicConfidence,
          attemptNumber: ctx.attemptNumber,
          difficultyMode: ctx.difficultyMode,
          difficultyReason: ctx.difficultyReason,
          timingPolicy,
          strategyLabel: ctx.strategyLabel,
          signalsUsed: ctx.signalsUsed,
          generatorSource
        },
        status: 'active'
      })
      .select('id, created_at')
      .single();

    if (sessErr || !sessionRow) {
      return new Response(JSON.stringify({ error: sessErr?.message || 'Failed to persist evaluation session' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const sanitizedProblems = codingProblemsFull.map((p) => ({
      id: p.id,
      source: codingSource,
      weightPoints: p.weightPoints,
      correctnessPoints: p.correctnessPoints,
      complexityPoints: p.complexityPoints,
      title: p.title,
      pattern: p.pattern,
      conceptsCovered: p.conceptsCovered || [],
      difficulty: ctx.difficultyMode,
      problemStatement: p.problemStatement,
      inputFormat: p.inputFormat,
      outputFormat: p.outputFormat,
      constraints: p.constraints,
      starterCode: p.starterCode,
      targetTimeComplexity: p.targetTimeComplexity,
      targetSpaceComplexity: p.targetSpaceComplexity,
      hints: p.hints,
      publicTestCases: p.publicTestCases
    }));

    return new Response(
      JSON.stringify({
        sessionId: sessionRow.id,
        startedAt: sessionRow.created_at,
        topicId: topicUpper,
        topicName: topicName || `${topicUpper}: ${syllabus.name}`,
        difficultyMode: ctx.difficultyMode,
        difficultyReason: ctx.difficultyReason,
        timingPolicy,
        generatorSource,
        attemptNumber: ctx.attemptNumber,
        strategyLabel: ctx.strategyLabel,
        adaptiveFocusNote,
        agentPlanTrace: trace,
        codingProblems: sanitizedProblems,
        codingProblem: sanitizedProblems[0],
        mcqs: chosenMcqsFull.map((m) => ({
          id: m.id,
          topicId: m.topic_id || topicUpper,
          topicName: m.topic_name || `${topicUpper}: ${syllabus.name}`,
          type: m.type,
          difficultyTier: ctx.difficultyMode.toLowerCase(),
          question: m.question,
          codeSnippet: m.code_snippet || null,
          options: Array.isArray(m.options) ? m.options : [],
          hint: m.hint || '',
          recommendedNoteId: m.recommended_note_id || topicUpper,
          recommendedNoteSection: m.recommended_note_section || syllabus.name
        })),
        descriptivePrompt: {
          id: chosenDescFull.id,
          topicId: chosenDescFull.topic_id || topicUpper,
          question: chosenDescFull.question,
          hint: chosenDescFull.hint || '',
          recommendedNoteId: chosenDescFull.recommended_note_id || topicUpper
        }
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Failed to initialize dynamic evaluation' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
