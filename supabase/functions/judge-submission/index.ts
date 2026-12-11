// Supabase Edge Function: `judge-submission`
// Server-side authoritative C++17 coding judge & submission recorder.
// Supports:
//   - `mode: 'run'`: Evaluates public + custom test cases (computing expected output for custom inputs
//     via protected `problem_solutions.reference_code` without ever leaking reference code to client)
//   - `mode: 'submit'` (default): Verifies student JWT, fetches ALL test cases (public + hidden),
//     runs code in COMPILER_API_URL sandbox, analyzes Time/Space complexity, saves `coding_submissions`,
//     updates `student_problem_progress` & `profiles.solved_problem_ids`, and returns sanitized results.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
};

function stripCommentsAndStrings(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, ' ')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
}

function normalizeComplexityRank(expr?: string | null): number {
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

function estimateCppComplexity(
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
    timeReason = '2 nested linear loops scaling with input size.';
  } else if (hasSort || hasNestedLogOnLinear) {
    timeComplexity = 'O(N log N)';
    timeReason = hasSort ? 'Uses std::sort comparison sorting.' : 'Linear pass with logarithmic halving.';
  } else if (maxLinearDepth === 1) {
    timeComplexity = 'O(N)';
    timeReason = 'Single-pass linear traversal detected.';
  } else if (hasLogLoop || hasBinSearch) {
    timeComplexity = 'O(log N)';
    timeReason = 'Logarithmic halving loop / binary search detected.';
  }

  const has2D = /\bvector\s*<\s*vector/.test(cleaned);
  const has1D =
    /\b(?:unordered_map|unordered_set|map|set|multiset|stack|queue|deque|priority_queue)\s*</.test(cleaned) ||
    (/\bvector\s*</.test(cleaned) && (cleaned.match(/\bvector\s*</g) || []).length >= 2);

  let spaceComplexity = 'O(1)';
  let spaceReason = 'Fixed scalar / in-place pointer state.';
  if (has2D) {
    spaceComplexity = 'O(N^2)';
    spaceReason = 'Allocates 2D DP/matrix memory.';
  } else if (has1D) {
    spaceComplexity = 'O(N)';
    spaceReason = 'Uses auxiliary linear container (map, set, stack, queue, or buffer).';
  }

  const isOptimal = targetTime
    ? normalizeComplexityRank(timeComplexity) <= normalizeComplexityRank(targetTime)
    : true;

  return {
    timeComplexity,
    spaceComplexity,
    timeReason,
    spaceReason,
    isOptimal,
    optimalTimeComplexity: targetTime || undefined,
    optimalSpaceComplexity: targetSpace || undefined
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const compilerApiUrl = Deno.env.get('COMPILER_API_URL');
    const judgeSecret = Deno.env.get('JUDGE_SECRET') || '';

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

    if (!compilerApiUrl) {
      return new Response(
        JSON.stringify({
          error: 'COMPILER_API_URL is not configured on this Supabase project yet.'
        }),
        {
          status: 503,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const { problemId, sessionId, code, language = 'cpp17', mode = 'submit', testCases: clientCases } = await req.json();
    if (!problemId || !code || typeof code !== 'string') {
      return new Response(JSON.stringify({ error: 'problemId and code are required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey);
    const judgeHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (judgeSecret) {
      judgeHeaders['X-Judge-Secret'] = judgeSecret;
    }

    // ---- MODE A: RUN CODE (Public + Custom Cases; server generates reference output cleanly) ----
    if (mode === 'run') {
      const inputCases = Array.isArray(clientCases) && clientCases.length > 0 ? clientCases.slice(0, 20) : [];
      if (inputCases.length === 0) {
        return new Response(JSON.stringify({ error: 'At least one test case is required for Run Code' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      let referenceCode = '';
      const { data: solution } = await admin
        .from('problem_solutions')
        .select('reference_code')
        .eq('problem_id', problemId)
        .maybeSingle();

      referenceCode = solution?.reference_code || '';
      if (!referenceCode && sessionId) {
        const { data: evalSession } = await admin
          .from('evaluation_sessions')
          .select('coding_problem_payload')
          .eq('id', sessionId)
          .eq('user_id', user.id)
          .maybeSingle();
        const payload = evalSession?.coding_problem_payload;
        if (Array.isArray(payload?.problems)) {
          const matched = payload.problems.find((p: any) => p.id === problemId);
          referenceCode = matched?.referenceCode || '';
        } else {
          referenceCode = payload?.referenceCode || '';
        }
      }
      if (!referenceCode) {
        const { data: evalTaskSol } = await admin
          .from('evaluation_coding_tasks')
          .select('reference_code')
          .eq('id', problemId)
          .maybeSingle();
        referenceCode = evalTaskSol?.reference_code || '';
      }

      const judgeRes = await fetch(compilerApiUrl, {
        method: 'POST',
        headers: judgeHeaders,
        body: JSON.stringify({
          code,
          referenceCode: referenceCode || undefined,
          testCases: inputCases.map((tc: any) => ({
            input: String(tc.input || ''),
            expectedOutput: String(tc.expectedOutput || '')
          }))
        })
      });

      if (!judgeRes.ok) {
        return new Response(JSON.stringify({ error: `Judge responded with ${judgeRes.status}` }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const judgeData = await judgeRes.json();
      const results = Array.isArray(judgeData.results)
        ? judgeData.results.map((r: any, idx: number) => ({
            input: inputCases[idx]?.input ?? r.input,
            expectedOutput: r.expectedOutput ?? inputCases[idx]?.expectedOutput ?? '',
            actualOutput: r.actualOutput,
            passed: Boolean(r.passed),
            status: r.status,
            executionTimeMs: r.executionTimeMs || 0,
            isPublic: true,
            isCustom: Boolean(inputCases[idx]?.isCustom)
          }))
        : [];
      const totalPassed = results.filter((r: any) => r.passed).length;

      return new Response(
        JSON.stringify({
          success: judgeData.success,
          status: judgeData.status,
          allPassed: judgeData.allPassed,
          compilationTimeMs: judgeData.compilationTimeMs || 0,
          compilerError: judgeData.compilerError,
          line: judgeData.line,
          column: judgeData.column,
          totalPassed,
          totalCases: results.length,
          results
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // ---- MODE B: AUTHORITATIVE SUBMIT (All Public + Hidden Cases + Complexity + DB Persist) ----
    const [{ data: testCases, error: tcErr }, { data: solution }] = await Promise.all([
      admin
        .from('problem_test_cases')
        .select('id, input_text, expected_output, visibility, test_order')
        .eq('problem_id', problemId)
        .order('test_order', { ascending: true }),
      admin
        .from('problem_solutions')
        .select('time_complexity, space_complexity')
        .eq('problem_id', problemId)
        .maybeSingle()
    ]);

    if (tcErr || !testCases || testCases.length === 0) {
      return new Response(JSON.stringify({ error: 'Problem test cases not found in database' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const judgeRes = await fetch(compilerApiUrl, {
      method: 'POST',
      headers: judgeHeaders,
      body: JSON.stringify({
        code,
        testCases: testCases.map((tc) => ({
          input: tc.input_text,
          expectedOutput: tc.expected_output
        }))
      })
    });

    if (!judgeRes.ok) {
      return new Response(JSON.stringify({ error: `Compiler judge responded with ${judgeRes.status}` }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const judgeData = await judgeRes.json();
    const complexity = estimateCppComplexity(code, solution?.time_complexity, solution?.space_complexity);

    let status: 'accepted' | 'wrong_answer' | 'time_limit_exceeded' | 'compilation_error' | 'runtime_error' =
      'wrong_answer';
    let passedCount = 0;
    let totalRuntimeMs = 0;

    if (!judgeData.success && judgeData.status === 'compilation_error') {
      status = 'compilation_error';
    } else if (Array.isArray(judgeData.results)) {
      passedCount = judgeData.results.filter((r: any) => r.passed).length;
      totalRuntimeMs = Math.round(
        judgeData.results.reduce((acc: number, r: any) => acc + Number(r.executionTimeMs || 0), 0)
      );
      if (passedCount === testCases.length) {
        status = 'accepted';
      } else {
        const firstFail = judgeData.results.find((r: any) => !r.passed);
        status = firstFail?.status || 'wrong_answer';
      }
    }

    const isOptimalPass = status === 'accepted' && complexity.isOptimal;

    // Record submission (gracefully falls back if Step 3 columns aren't migrated yet)
    const { error: subErr } = await admin.from('coding_submissions').insert({
      student_id: user.id,
      problem_id: problemId,
      language,
      submitted_code: code,
      status,
      tests_passed: passedCount,
      tests_total: testCases.length,
      execution_time_ms: totalRuntimeMs,
      time_complexity: complexity.timeComplexity,
      space_complexity: complexity.spaceComplexity,
      code_quality_score: status === 'accepted' ? (isOptimalPass ? 100 : 85) : 0,
      is_optimal: isOptimalPass
    });

    if (subErr) {
      await admin.from('coding_submissions').insert({
        student_id: user.id,
        problem_id: problemId,
        language,
        submitted_code: code,
        status,
        tests_passed: passedCount,
        tests_total: testCases.length,
        execution_time_ms: totalRuntimeMs,
        code_quality_score: status === 'accepted' ? (isOptimalPass ? 100 : 85) : 0,
        is_optimal: isOptimalPass
      });
    }

    const { data: existingProg } = await admin
      .from('student_problem_progress')
      .select('status, attempts_count, solved_at')
      .eq('student_id', user.id)
      .eq('problem_id', problemId)
      .maybeSingle();

    const nextStatus = existingProg?.status === 'solved' || status === 'accepted' ? 'solved' : 'attempted';
    await admin.from('student_problem_progress').upsert(
      {
        student_id: user.id,
        problem_id: problemId,
        status: nextStatus,
        attempts_count: (existingProg?.attempts_count || 0) + 1,
        best_time_complexity: complexity.timeComplexity,
        best_space_complexity: complexity.spaceComplexity,
        solved_at: existingProg?.solved_at || (status === 'accepted' ? new Date().toISOString() : null),
        last_attempted_at: new Date().toISOString()
      },
      { onConflict: 'student_id,problem_id' }
    );

    if (status === 'accepted') {
      const { data: prof } = await admin
        .from('profiles')
        .select('solved_problem_ids')
        .eq('id', user.id)
        .maybeSingle();
      const prevSolved = Array.isArray(prof?.solved_problem_ids) ? prof.solved_problem_ids : [];
      if (!prevSolved.includes(problemId)) {
        await admin
          .from('profiles')
          .update({
            solved_problem_ids: [...prevSolved, problemId],
            updated_at: new Date().toISOString()
          })
          .eq('id', user.id);
      }
    }

    // Never expose hidden test inputs/outputs in the browser response!
    const safeResults = Array.isArray(judgeData.results)
      ? judgeData.results.map((r: any, idx: number) => {
          const tc = testCases[idx];
          const isPublic = tc?.visibility === 'public';
          return {
            input: isPublic ? tc.input_text : '[Hidden Test Case]',
            expectedOutput: isPublic ? tc.expected_output : '[Hidden]',
            actualOutput: isPublic ? r.actualOutput : r.passed ? 'Passed' : 'Failed',
            passed: Boolean(r.passed),
            status: r.status,
            executionTimeMs: r.executionTimeMs || 0,
            isPublic
          };
        })
      : [];

    return new Response(
      JSON.stringify({
        success: judgeData.success,
        status,
        allPassed: status === 'accepted',
        compilationTimeMs: judgeData.compilationTimeMs || 0,
        compilerError: judgeData.compilerError,
        line: judgeData.line,
        column: judgeData.column,
        totalPassed: passedCount,
        totalCases: testCases.length,
        submittedCode: code,
        timeComplexity: complexity.timeComplexity,
        spaceComplexity: complexity.spaceComplexity,
        timeReason: complexity.timeReason,
        spaceReason: complexity.spaceReason,
        isOptimal: isOptimalPass,
        optimalTimeComplexity: complexity.optimalTimeComplexity,
        optimalSpaceComplexity: complexity.optimalSpaceComplexity,
        results: safeResults
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Judge submission error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
