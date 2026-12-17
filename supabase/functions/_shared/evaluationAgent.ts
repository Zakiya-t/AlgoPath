// =========================================================================
// AlgoPath DoubtTrace Evaluation Agent — Shared Dynamic Planner, Verifier & Guardrails
// Used by `start-evaluation` and `grade-evaluation` Supabase Edge Functions.
// Features:
//   - Strict Progress-Based Difficulty Gating: `Medium` by default,
//     escalates to `Complex` ONLY when user progress demonstrates complex mastery.
//   - Dynamic AI Question Generation (Gemini 2.5 Flash) tailored to topic,
//     unresolved Mistake Vault gaps, Coding Lab errors, and prior attempts.
//   - C++17 Self-Verification Guardrail: compiles generated reference code
//     and verifies test case outputs BEFORE serving to the learner.
// =========================================================================

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
};

export const TOPIC_SYLLABUS_GUIDE: Record<string, { name: string; focus: string }> = {
  F01: { name: 'Variables and Data Types', focus: 'C++ primitive types, signed/unsigned bounds, long long overflow safety, static_cast, const' },
  F02: { name: 'Declaration, Initialization & Scope', focus: 'zero-initialization, block scope, variable shadowing, immutable thresholds' },
  F03: { name: 'Operators and Conditionals', focus: 'if/else-if boundaries, operator precedence, short-circuit logic, ternary invariants' },
  F04: { name: 'Loops & Iteration', focus: 'for/while/do-while sentinels, nested loop bounds, break/continue, O(sqrt(N)) iteration' },
  F05: { name: 'Functions, References & Recursion', focus: 'pass-by-reference (&), base case guards, fast binary recursion, call stack behavior' },
  F06: { name: 'Pointers & Memory Addresses', focus: 'nullptr guards, dereferencing, pointer swaps, pointer arithmetic on contiguous buffers' },
  F07: { name: 'Structures & Const References', focus: 'struct design, vector<Struct>, const reference zero-copy traversal, custom comparator tie-breaks' },
  A01: { name: 'Introduction to Arrays', focus: 'contiguous array indexing, single-pass min/max/sum invariants, O(N) traversal' },
  A02: { name: 'Array Operations and Searching', focus: 'insertion/deletion shifts, linear search, binary search bounds in sorted arrays' },
  A03: { name: 'Basic Array Problem Solving', focus: 'second maximum, monotonicity/sorted checks, reverse, zero-moving, missing element' },
  A04: { name: 'Subarrays and Array Transformations', focus: 'prefix/suffix sums, cyclic rotation, subarray sum queries' },
  A05: { name: 'Array Problem-Solving Techniques', focus: 'two-pointer convergence, fixed/variable sliding window, frequency counting/hashing' },
  A06: { name: 'Advanced Array Problems', focus: "Kadane's max subarray, Boyer-Moore majority, trapping rain water, equilibrium/next permutation" },
  STR: { name: 'Strings Coding Practice', focus: 'in-place two-pointer string manipulation, ASCII frequency counting, sliding window substrings, size_t safety' },
  LL01: { name: 'Introduction to Linked Lists', focus: 'Node structs, head/nullptr traversal, counting, searching in O(N) time / O(1) space' },
  LL02: { name: 'Singly Linked List Operations', focus: 'head/tail/position insert and delete, dummy nodes, empty/single-node pointer updates' },
  LL03: { name: 'Linked List Problem Solving', focus: 'in-place reversal, fast/slow middle finding, cycle detection, merge sorted lists' },
  LL04: { name: 'Doubly & Circular Linked Lists', focus: 'prev/next relinking, circular sentinel termination, O(1) node eviction' },
  LL05: { name: 'Advanced Linked List Problems', focus: 'k-group reversal, intersection/LRU mechanics, deep copy / partition invariants' },
  ST01: { name: 'Introduction to Stacks & Operations', focus: 'LIFO push/pop/top invariants, empty-stack guards, overflow/underflow checks' },
  ST02: { name: 'Stack Implementation Using Arrays', focus: 'contiguous array stack, top index bounds, dynamic capacity resizing' },
  ST03: { name: 'Stack Implementation Using Linked Lists', focus: 'head-based O(1) push/pop without shifting, memory cleanup' },
  ST04: { name: 'Expression Conversion & Evaluation', focus: 'balanced delimiters, postfix evaluation, operator precedence / infix-to-postfix' },
  ST05: { name: 'Recursion and Stack Applications', focus: 'monotonic stack next-greater element, histogram/span, undo/call-stack simulation' },
  ST06: { name: 'Advanced Stack Problems', focus: 'min-stack O(1), trapping water via monotonic stack, largest rectangle / asteroid collision' },
  Q01: { name: 'Introduction to Queues & Operations', focus: 'FIFO enqueue/dequeue/front invariants, empty queue checks' },
  Q02: { name: 'Queue Implementation Using Arrays', focus: 'linear queue pitfalls vs modular wraparound index arithmetic' },
  Q03: { name: 'Queue Implementation Using Linked Lists', focus: 'front & rear pointer maintenance, empty-to-single-node transitions' },
  Q04: { name: 'Circular Queues, Deques & Priority Queues', focus: 'circular buffer full/empty disambiguation, double-ended deque invariants, heap priority queues' },
  Q05: { name: 'Queue Applications', focus: 'BFS level traversal, binary string generation, first non-repeating stream' },
  Q06: { name: 'Advanced Queue Problems', focus: 'sliding window maximum monotonic deque, circular tour surplus, multi-source BFS' }
};

export const TOPIC_TO_CODING_PROBLEMS: Record<string, string[]> = {
  A01: ['ARR-001', 'ARR-002', 'ARR-003'],
  A02: ['ARR-005', 'ARR-009', 'ARR-001'],
  A03: ['ARR-002', 'ARR-003', 'ARR-004', 'ARR-006', 'ARR-007', 'ARR-008', 'ARR-010'],
  A04: ['ARR-008', 'ARR-013', 'ARR-016'],
  A05: [
    'ARR-006', 'ARR-007', 'ARR-009', 'ARR-011', 'ARR-012', 'ARR-015',
    'STR-002', 'STR-003', 'STR-004', 'STR-006', 'STR-007', 'STR-011', 'STR-012'
  ],
  A06: ['ARR-014', 'ARR-016', 'ARR-015'],
  STR: [
    'STR-001', 'STR-002', 'STR-003', 'STR-004', 'STR-005', 'STR-006',
    'STR-007', 'STR-008', 'STR-009', 'STR-010', 'STR-011', 'STR-012'
  ],
  LL01: ['LL-001', 'LL-002'],
  LL02: ['LL-001', 'LL-002', 'LL-003'],
  LL03: ['LL-004', 'LL-005', 'LL-009', 'LL-010', 'LL-012'],
  LL04: ['LL-006', 'LL-007', 'LL-008', 'LL-004'],
  LL05: ['LL-006', 'LL-007', 'LL-008', 'LL-011', 'LL-012'],
  ST01: ['STK-001', 'STK-002', 'STK-003', 'STK-004', 'STK-008'],
  ST02: ['STK-001', 'STK-002'],
  ST03: ['STK-001', 'STK-002', 'STK-003'],
  ST04: ['STK-003', 'STK-007'],
  ST05: ['STK-002', 'STK-003', 'STK-004', 'STK-008'],
  ST06: ['STK-005', 'STK-006', 'STK-008', 'STK-009', 'STK-010'],
  Q01: ['QUE-001', 'QUE-002', 'QUE-003', 'QUE-004', 'QUE-005', 'QUE-007', 'QUE-010'],
  Q02: ['QUE-001', 'QUE-002'],
  Q03: ['QUE-001', 'QUE-002', 'QUE-006'],
  Q04: ['QUE-001', 'QUE-006', 'QUE-008'],
  Q05: ['QUE-002', 'QUE-007', 'QUE-009'],
  Q06: ['QUE-003', 'QUE-004', 'QUE-005', 'QUE-008', 'QUE-009', 'QUE-010']
};

export interface AssessmentTimingPolicy {
  tier: 'small' | 'standard' | 'capstone';
  label: string;
  codingMinutes: number;
  theoryMinutes: number;
  totalMinutes: number;
}

const SMALL_CONCEPT_NODES = new Set(['F01', 'F02', 'F03', 'LL01', 'ST01', 'Q01']);
const CAPSTONE_NODES = new Set(['A06', 'STR', 'LL05', 'ST06', 'Q06']);

export function getAssessmentTimingPolicy(
  topicId: string,
  difficultyMode: 'Medium' | 'Complex'
): AssessmentTimingPolicy {
  const upper = (topicId || '').toUpperCase();
  if (CAPSTONE_NODES.has(upper) || difficultyMode === 'Complex') {
    return {
      tier: 'capstone',
      label: 'Large Capstone Evaluation',
      codingMinutes: 90,
      theoryMinutes: 30,
      totalMinutes: 120
    };
  }
  if (SMALL_CONCEPT_NODES.has(upper)) {
    return {
      tier: 'small',
      label: 'Small Concept Assessment',
      codingMinutes: 30,
      theoryMinutes: 15,
      totalMinutes: 45
    };
  }
  return {
    tier: 'standard',
    label: 'Standard Level Evaluation',
    codingMinutes: 75,
    theoryMinutes: 25,
    totalMinutes: 100
  };
}

export interface AgentTraceStep {
  step: number;
  tool: string;
  phase: string;
  decision: string;
  signalsUsed: string[];
  timestamp: string;
}

function extractGeminiJsonText(payload: any): string {
  const parts = payload?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  const combined = parts
    .filter((p: any) => p && p.thought !== true && typeof p.text === 'string')
    .map((p: any) => p.text)
    .join('\n')
    .trim();
  if (!combined) return '';
  const stripped = combined
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const firstBrace = stripped.indexOf('{');
  const lastBrace = stripped.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return stripped.slice(firstBrace, lastBrace + 1);
  }
  return stripped;
}

let cachedEdgeWorkingModel: string | null = null;

async function discoverEdgeLiveModels(apiKey: string): Promise<string[]> {
  try {
    const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=50', {
      method: 'GET',
      headers: { 'x-goog-api-key': apiKey }
    });
    if (!resp.ok) return [];
    const data = await resp.json();
    const models = Array.isArray(data?.models) ? data.models : [];
    const usable = models
      .filter(
        (m: any) =>
          Array.isArray(m?.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes('generateContent') &&
          typeof m?.name === 'string' &&
          !m.name.includes('embedding') &&
          !m.name.includes('tts') &&
          !m.name.includes('image')
      )
      .map((m: any) => m.name.replace(/^models\//, ''));
    return [...usable]
      .sort((a, b) => {
        const score = (id: string) =>
          (id.includes('flash-lite') ? 50 : 0) +
          (id.includes('flash') ? 40 : 0) +
          (id.includes('hydrogen') ? 35 : 0) +
          (id.includes('latest') ? 20 : 0);
        return score(b) - score(a);
      })
      .slice(0, 4);
  } catch {
    return [];
  }
}

export async function callGeminiJson<T = Record<string, any>>(
  systemPrompt: string,
  userPrompt: string,
  timeoutMs = 18000,
  maxOutputTokens = 2600,
  temperature = 0.45
): Promise<{ data: T | null; modelUsed: string | null; error?: string }> {
  const apiKey = (Deno.env.get('GEMINI_API_KEY') || Deno.env.get('AGENT_LLM_API_KEY') || '').trim();
  if (!apiKey) return { data: null, modelUsed: null, error: 'GEMINI_API_KEY secret is missing.' };

  const envModel = (Deno.env.get('GEMINI_MODEL') || '').trim();
  const baseCandidates = Array.from(
    new Set([
      ...(cachedEdgeWorkingModel ? [cachedEdgeWorkingModel] : []),
      ...(envModel ? [envModel] : []),
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-flash-latest',
      'gemini-2.0-flash',
      'gemini-3.5-flash-lite',
      'gemini-3.8-flash'
    ])
  );
  const candidateModels = [...baseCandidates];
  let discoveredOnce = false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(timeoutMs, 18000));

  try {
    let lastStatus = 500;
    const errSummaries: string[] = [];

    for (let mIdx = 0; mIdx < candidateModels.length; mIdx++) {
      const model = candidateModels[mIdx];
      const baseAiStudio = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const attempts: { url: string; headers: Record<string, string>; label: string }[] = [
        { label: `${model}@AIStudio(header)`, url: baseAiStudio, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey } },
        { label: `${model}@AIStudio(query)`, url: `${baseAiStudio}?key=${encodeURIComponent(apiKey)}`, headers: { 'Content-Type': 'application/json' } }
      ];
      if (apiKey.startsWith('AQ.')) {
        attempts.push({
          label: `${model}@Vertex(header)`,
          url: `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent`,
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
        });
      }

      let shouldDiscoverMore = false;
      for (const att of attempts) {
        const resp = await fetch(att.url, {
          method: 'POST',
          signal: controller.signal,
          headers: att.headers,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature,
              maxOutputTokens,
              ...(model.includes('2.5') ? { thinkingConfig: { thinkingBudget: 0 } } : {})
            }
          })
        });

        if (resp.ok) {
          const payload = await resp.json();
          const rawText = extractGeminiJsonText(payload);
          if (!rawText) {
            errSummaries.push(`${att.label} -> empty JSON`);
            break;
          }
          cachedEdgeWorkingModel = model;
          const parsed = JSON.parse(rawText) as T;
          return { data: parsed, modelUsed: model };
        }

        lastStatus = resp.status;
        const errBody = await resp.text().catch(() => '');
        errSummaries.push(`${att.label} -> ${resp.status}: ${errBody.slice(0, 130)}`);
        if (cachedEdgeWorkingModel === model) {
          cachedEdgeWorkingModel = null;
        }
        // On transient overload / rate-limit (429, 500, 502, 503, 504), immediately try next Gemini model
        if ([429, 500, 502, 503, 504].includes(resp.status)) {
          shouldDiscoverMore = true;
          break;
        }
        if (resp.status === 404) shouldDiscoverMore = true;
      }

      if (shouldDiscoverMore && !discoveredOnce && mIdx === baseCandidates.length - 1) {
        discoveredOnce = true;
        const live = await discoverEdgeLiveModels(apiKey);
        for (const lm of live) {
          if (!candidateModels.includes(lm)) candidateModels.push(lm);
        }
      }
    }

    return {
      data: null,
      modelUsed: null,
      error: `Gemini HTTP ${lastStatus}: ${errSummaries.slice(0, 4).join(' | ')}`
    };
  } catch (err: any) {
    return { data: null, modelUsed: null, error: err?.message || 'Gemini request failed' };
  } finally {
    clearTimeout(timer);
  }
}

export function stripCommentsAndStrings(code: string): string {
  return (code || '')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, ' ')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
}

export function normalizeComplexityRank(expr?: string | null): number {
  if (!expr) return 99;
  const s = expr.toLowerCase().replace(/\s+/g, '');
  if (s.includes('o(1)')) return 1;
  if (s.includes('o(log')) return 2;
  if (s.includes('o(nlogn)') || s.includes('o(nlog(n))') || s.includes('o(klog')) return 4;
  if (s.includes('o(n^3)')) return 6;
  if (s.includes('o(n^2)') || s.includes('o(n*m)') || s.includes('o(mn)')) return 5;
  if (s.includes('o(2^n)') || s.includes('o(n!)')) return 7;
  if (s.includes('o(n)') || s.includes('o(v+e)') || s.includes('o(m+n)')) return 3;
  return 3;
}

export function estimateCppComplexity(
  rawCode: string,
  targetTime?: string | null,
  targetSpace?: string | null
) {
  const cleaned = stripCommentsAndStrings(rawCode || '');
  const tokens = cleaned.match(/\b(?:for|while)\s*\([^)]*\)|\{|\}|;/g) || [];
  const stack: Array<'other' | 'linear' | 'log'> = [];
  let pending: 'linear' | 'log' | null = null;
  let maxLinearDepth = 0;
  let hasLogLoop = false;
  let hasNestedLogOnLinear = false;

  for (const tok of tokens) {
    if (tok.startsWith('for') || tok.startsWith('while')) {
      const isLog = /(\*=|\/=|>>=|<<=)\s*2\b|mid\s*=/.test(tok);
      pending = isLog ? 'log' : 'linear';
      if (isLog) hasLogLoop = true;
      const curLinear = stack.filter((b) => b === 'linear').length + (isLog ? 0 : 1);
      if (curLinear > maxLinearDepth) maxLinearDepth = curLinear;
      if (isLog && stack.some((b) => b === 'linear')) hasNestedLogOnLinear = true;
    } else if (tok === '{') {
      stack.push(pending || 'other');
      pending = null;
    } else if (tok === '}') {
      stack.pop();
      pending = null;
    } else {
      pending = null;
    }
  }

  const hasSort = /\b(?:std::)?sort\s*\(/.test(cleaned) || /\bstable_sort\s*\(/.test(cleaned);
  const hasBinSearch = /\b(?:lower_bound|upper_bound|binary_search)\s*\(/.test(cleaned);

  let timeComplexity = 'O(1)';
  let timeReason = 'Constant operations without scaling loops.';
  if (maxLinearDepth >= 3) {
    timeComplexity = 'O(N^3)';
    timeReason = '3 nested linear loops detected.';
  } else if (maxLinearDepth === 2) {
    timeComplexity = 'O(N^2)';
    timeReason = '2 nested linear loops detected.';
  } else if (hasSort || hasNestedLogOnLinear) {
    timeComplexity = 'O(N log N)';
    timeReason = hasSort ? 'Uses comparison sort O(N log N).' : 'Linear pass combined with binary/log search.';
  } else if (maxLinearDepth === 1) {
    timeComplexity = 'O(N)';
    timeReason = 'Single-pass linear traversal.';
  } else if (hasLogLoop || hasBinSearch) {
    timeComplexity = 'O(log N)';
    timeReason = 'Logarithmic halving / binary search.';
  }

  const has2D = /\bvector\s*<\s*vector/.test(cleaned);
  const has1D =
    /\b(?:unordered_map|unordered_set|map|set|multiset|stack|queue|deque|priority_queue)\s*</.test(cleaned) ||
    (/\bvector\s*</.test(cleaned) && (cleaned.match(/\bvector\s*</g) || []).length >= 2);

  let spaceComplexity = 'O(1)';
  let spaceReason = 'Fixed scalar / in-place pointer state.';
  if (has2D) {
    spaceComplexity = 'O(N^2)';
    spaceReason = '2D dynamic table detected.';
  } else if (has1D) {
    spaceComplexity = 'O(N)';
    spaceReason = 'Auxiliary container scales linearly with N.';
  }

  const targetTimeClean = targetTime || 'O(N)';
  const isTimeOptimal = normalizeComplexityRank(timeComplexity) <= normalizeComplexityRank(targetTimeClean);
  const isSpaceOptimal =
    !targetSpace || normalizeComplexityRank(spaceComplexity) <= normalizeComplexityRank(targetSpace);

  return {
    timeComplexity,
    spaceComplexity,
    timeReason,
    spaceReason,
    isOptimal: isTimeOptimal && isSpaceOptimal
  };
}

export async function runCppCompiler(
  code: string,
  testCases: { input: string; expectedOutput: string }[],
  referenceCode?: string
): Promise<any> {
  const compilerUrl = Deno.env.get('COMPILER_API_URL');
  const judgeSecret = Deno.env.get('JUDGE_SECRET');

  if (!compilerUrl) {
    return {
      unavailable: true,
      error: 'COMPILER_API_URL not configured in Supabase Edge Function Secrets'
    };
  }

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (judgeSecret) headers['X-Judge-Secret'] = judgeSecret;

  try {
    const resp = await fetch(compilerUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        code,
        ...(referenceCode ? { referenceCode } : {}),
        testCases
      })
    });
    if (!resp.ok) {
      return { unavailable: true, error: `Compiler HTTP ${resp.status}` };
    }
    return await resp.json();
  } catch (err: any) {
    return { unavailable: true, error: err?.message || 'Compiler connection failed' };
  }
}

export async function getLearnerContextAndHistory(
  admin: any,
  userId: string,
  topicId: string
) {
  const topicUpper = topicId.toUpperCase();
  const candidateProblemIds = TOPIC_TO_CODING_PROBLEMS[topicUpper] || [];

  const [{ data: profile }, { data: evalAttempts }, { data: recentEvalSessions }, { data: codingSubs }, { data: probProg }, { data: advProblems }, { data: bankForTopic }] =
    await Promise.all([
      admin
        .from('profiles')
        .select(
          'onboarding_profile, level_badge, streak_days, xp, coins, overall_mastery, completed_note_ids, solved_problem_ids, topic_practice_progress, mistake_vault, personal_notes, saved_questions, recent_assessments, mastered_concepts, weak_concepts'
        )
        .eq('id', userId)
        .maybeSingle(),
      admin
        .from('evaluation_attempts')
        .select(
          'id, topic_id, difficulty_mode, score_percentage, passed, coding_problem_id, submitted_answers, misconceptions_detected, agent_review, created_at'
        )
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20),
      admin
        .from('evaluation_sessions')
        .select('topic_id, coding_problem_payload, created_at')
        .eq('user_id', userId)
        .eq('topic_id', topicUpper)
        .order('created_at', { ascending: false })
        .limit(8),
      admin
        .from('coding_submissions')
        .select('problem_id, status, time_complexity, is_optimal, created_at')
        .eq('student_id', userId)
        .order('created_at', { ascending: false })
        .limit(40),
      admin
        .from('student_problem_progress')
        .select('problem_id, status, attempts_count')
        .eq('student_id', userId),
      admin
        .from('coding_problems')
        .select('id')
        .eq('difficulty_level', 'advanced'),
      candidateProblemIds.length > 0
        ? admin
            .from('coding_problems')
            .select('id, title, subtopic, difficulty_level, pattern_tags, learning_objective')
            .in('id', candidateProblemIds)
        : admin
            .from('evaluation_coding_tasks')
            .select('id, title, pattern, difficulty_level, target_time_complexity')
            .eq('topic_id', topicUpper)
    ]);

  const onboarding = profile?.onboarding_profile || {};
  const level = String(onboarding?.level || 'fresher').toLowerCase();
  const topicConfidence = String(onboarding?.confidenceByTopic?.[topicUpper] || '');
  const completedNotes = Array.isArray(profile?.completed_note_ids) ? profile.completed_note_ids : [];
  const solvedSet = new Set<string>(Array.isArray(profile?.solved_problem_ids) ? profile.solved_problem_ids : []);

  (probProg || []).forEach((row: any) => {
    if (row.status === 'solved') solvedSet.add(row.problem_id);
  });

  const advancedProblemIdSet = new Set<string>(
    Array.isArray(advProblems) ? advProblems.map((p: any) => String(p.id)) : []
  );
  const solvedAdvancedCount = Array.from(solvedSet).filter((pid) => advancedProblemIdSet.has(pid)).length;
  const solvedTopicCount = candidateProblemIds.filter((pid) => solvedSet.has(pid)).length;

  const practiceEntry = profile?.topic_practice_progress?.[topicUpper] || null;
  const mistakeVault = Array.isArray(profile?.mistake_vault) ? profile.mistake_vault : [];
  const unresolvedTopicMistakes = mistakeVault.filter(
    (m: any) => !m.resolved && String(m.topicId || '').toUpperCase() === topicUpper
  );
  const allUnresolvedMistakes = mistakeVault.filter((m: any) => !m.resolved).slice(0, 8);

  const allEvalAttempts = Array.isArray(evalAttempts) ? evalAttempts : [];
  const attempts = allEvalAttempts.filter((a: any) => String(a.topic_id || '').toUpperCase() === topicUpper);
  const masteredNodeIds = Array.from(
    new Set(
      allEvalAttempts
        .filter((a: any) => a.passed)
        .map((a: any) => String(a.topic_id || '').toUpperCase())
    )
  );
  const attemptNumber = attempts.length + 1;
  const lastFailed = attempts.length > 0 && !attempts[0].passed;
  const bestPriorScore = attempts.reduce((max: number, a: any) => Math.max(max, Number(a.score_percentage || 0)), 0);

  const seenCodingIds = attempts
    .map((a: any) => a.coding_problem_id)
    .filter((id: any) => typeof id === 'string' && id.length > 0);
  const attemptTitles = attempts
    .map((a: any) => a.agent_review?.codingProblemTitle || a.topic_name || '')
    .filter((s: string) => s.length > 0);
  const sessionTitles: string[] = [];
  (recentEvalSessions || []).forEach((s: any) => {
    const probs = s?.coding_problem_payload?.problems;
    if (Array.isArray(probs)) {
      probs.forEach((p: any) => {
        if (p?.title) sessionTitles.push(String(p.title));
      });
    } else if (s?.coding_problem_payload?.title) {
      sessionTitles.push(String(s.coding_problem_payload.title));
    }
  });
  const priorTitles = Array.from(new Set([...sessionTitles, ...attemptTitles])).slice(0, 12);

  const previouslyAnsweredIds = new Set<string>();
  attempts.forEach((a: any) => {
    if (a.passed && a.submitted_answers?.mcqAnswers && typeof a.submitted_answers.mcqAnswers === 'object') {
      Object.keys(a.submitted_answers.mcqAnswers).forEach((qid) => previouslyAnsweredIds.add(qid));
    }
  });

  const topicSubs = (codingSubs || []).filter((s: any) =>
    candidateProblemIds.length === 0 || candidateProblemIds.includes(s.problem_id)
  );
  const failedCodingProblemIds = new Set<string>(
    topicSubs
      .filter((s: any) => s.status !== 'accepted' || !s.is_optimal)
      .map((s: any) => String(s.problem_id))
  );
  const hasTleOrRuntimeErrors = topicSubs.some(
    (s: any) => s.status === 'time_limit_exceeded' || s.status === 'runtime_error'
  );

  // =========================================================================
  // STRICT DIFFICULTY RULE:
  // Default = 'Medium'. Escalates to 'Complex' ONLY when the user's progress
  // shows ability to solve complex problems (solved advanced coding problems,
  // solve_complex + proven topic mastery, or prior >= 90% Medium mastery).
  // =========================================================================
  const hasSolvedComplexInProgress =
    solvedAdvancedCount >= 1 ||
    (topicConfidence === 'solve_complex' &&
      (solvedTopicCount >= 1 || (practiceEntry?.scorePct ?? 0) >= 80 || bestPriorScore >= 80)) ||
    bestPriorScore >= 90;

  const difficultyMode: 'Medium' | 'Complex' = hasSolvedComplexInProgress ? 'Complex' : 'Medium';
  const difficultyReason =
    difficultyMode === 'Complex'
      ? solvedAdvancedCount >= 1
        ? `Escalated to Complex (${solvedAdvancedCount} Advanced problem(s) solved in Coding Lab)`
        : bestPriorScore >= 90
          ? `Escalated to Complex (scored ${bestPriorScore}% on prior Medium evaluation)`
          : `Escalated to Complex (topic confidence = solve_complex with verified progress)`
      : `Calibrated to Medium (standard baseline until Complex problems are solved in user progress)`;

  const strategyLabel =
    lastFailed
      ? `${difficultyMode} Remediation Retake (Attempt #${attemptNumber})`
      : difficultyMode === 'Complex'
        ? `Complex Optimization & Invariant Challenge`
        : `Medium Core Implementation & Reasoning`;

  const signalsUsed: string[] = [
    `difficulty=${difficultyMode}`,
    `solved_advanced=${solvedAdvancedCount}`,
    `solved_total=${solvedSet.size}`
  ];
  if (topicConfidence) signalsUsed.push(`confidence=${topicConfidence}`);
  if (lastFailed) signalsUsed.push(`prior_eval_fail(${attempts[0]?.score_percentage ?? 0}%)`);
  if (unresolvedTopicMistakes.length > 0) signalsUsed.push(`mistake_vault=${unresolvedTopicMistakes.length}`);
  if (hasTleOrRuntimeErrors) signalsUsed.push('coding_lab_tle_or_runtime_error');
  if (practiceEntry && typeof practiceEntry.scorePct === 'number') signalsUsed.push(`practice=${practiceEntry.scorePct}%`);
  if (completedNotes.includes(topicUpper)) signalsUsed.push(`note_${topicUpper}_done`);

  return {
    level,
    topicConfidence,
    completedNotes,
    solvedSet,
    solvedAdvancedCount,
    practiceEntry,
    unresolvedTopicMistakes,
    allUnresolvedMistakes,
    masteredNodeIds,
    bankForTopic: Array.isArray(bankForTopic) ? bankForTopic : [],
    streakDays: Number(profile?.streak_days || 0),
    xp: Number(profile?.xp || 0),
    coins: Number(profile?.coins || 0),
    overallMastery: Number(profile?.overall_mastery || 0),
    personalNotesCount: Array.isArray(profile?.personal_notes) ? profile.personal_notes.length : 0,
    savedQuestionsCount: Array.isArray(profile?.saved_questions) ? profile.saved_questions.length : 0,
    attemptNumber,
    seenCodingIds,
    priorTitles,
    previouslyAnsweredIds,
    failedCodingProblemIds,
    hasTleOrRuntimeErrors,
    difficultyMode,
    difficultyReason,
    strategyLabel,
    signalsUsed
  };
}

export function deterministicDescriptiveGrade(
  answerText: string,
  rubricKeywords: string[],
  sampleKeyPoints: string
): {
  scoreOutOf10: number;
  matchedConcepts: string[];
  missingConcepts: string[];
  feedback: string;
} {
  const cleaned = (answerText || '').trim().toLowerCase();
  if (cleaned.length < 12) {
    return {
      scoreOutOf10: 0,
      matchedConcepts: [],
      missingConcepts: rubricKeywords.slice(0, 4),
      feedback: `Response is too brief (${cleaned.length} chars). Aim for 2–4 sentences covering: ${sampleKeyPoints || 'Big-O time/space complexity and boundary edge cases.'}`
    };
  }

  const keywords = Array.isArray(rubricKeywords) && rubricKeywords.length > 0
    ? rubricKeywords.map((k) => String(k).toLowerCase())
    : ['time', 'space', 'complexity', 'edge', 'loop', 'memory'];

  const matched = keywords.filter((kw) => cleaned.includes(kw));
  const missing = keywords.filter((kw) => !cleaned.includes(kw)).slice(0, 3);

  const coverageRatio = matched.length / Math.max(1, Math.min(keywords.length, 4));
  const hasComplexityNotation = /o\([^)]+\)/i.test(answerText) || /\b(constant|linear|logarithmic|quadratic)\b/i.test(answerText);
  const wordCount = cleaned.split(/\s+/).filter(Boolean).length;

  let raw = Math.round(coverageRatio * 6);
  if (hasComplexityNotation) raw += 2;
  if (wordCount >= 14) raw += 2;
  else if (wordCount >= 8) raw += 1;

  const scoreOutOf10 = Math.max(2, Math.min(10, raw));
  const feedback =
    scoreOutOf10 >= 8
      ? `Strong technical explanation touching key concepts (${matched.slice(0, 4).join(', ')}).`
      : `Partial explanation (${matched.length} core concepts covered). Strengthen by explicitly addressing: ${missing.join(', ') || 'asymptotic complexity and boundary inputs'}. Expected reference: ${sampleKeyPoints}`;

  return {
    scoreOutOf10,
    matchedConcepts: matched.slice(0, 5),
    missingConcepts: missing,
    feedback
  };
}
