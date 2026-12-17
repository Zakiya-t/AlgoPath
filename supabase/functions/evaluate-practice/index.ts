// Supabase Edge Function: `evaluate-practice`
// Semantic AI Practice Answer Evaluator (Right / Partially Right / Wrong)
// Recognizes multiple valid phrasings, examples, and alternative C++17 implementations,
// optionally verifying coding snippets with COMPILER_API_URL before returning verdict & feedback.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { callGeminiJson, corsHeaders, runCppCompiler } from '../_shared/evaluationAgent.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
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

    const body = await req.json();
    const {
      topicId = '',
      topicTitle = '',
      questionType = 'conceptual',
      questionPrompt = '',
      codeSnippet = '',
      referenceAnswer = '',
      explanation = '',
      userAnswer = ''
    } = body || {};

    let compilerStatus: string | null = null;
    let compilerStdout = '';
    let compilerError = '';

    if (
      questionType === 'coding' &&
      typeof userAnswer === 'string' &&
      /\bmain\s*\(/.test(userAnswer)
    ) {
      const judgeRes = await runCppCompiler(
        userAnswer,
        [{ input: '5\n1 2 3 4 5\n', expectedOutput: '' }],
        undefined
      );
      if (judgeRes && !judgeRes.unavailable) {
        if (judgeRes.compilationError || judgeRes.status === 'compilation_error') {
          compilerStatus = 'compilation_error';
          compilerError = String(judgeRes.compilationError || 'Compilation failed').slice(0, 500);
        } else if (Array.isArray(judgeRes.results) && judgeRes.results[0]) {
          compilerStatus = judgeRes.results[0].status === 'runtime_error' ? 'runtime_error' : 'compiled_and_ran';
          compilerStdout = String(judgeRes.results[0].actualOutput || '').slice(0, 300);
        }
      }
    }

    const sysPrompt = `You are an experienced C++ & DSA Practice Tutor evaluating a student's practice answer.
IMPORTANT FAIR GRADING RULES:
1. Multiple different valid answers exist! Accept alternative phrasings, other valid real-world examples, different variable names, vector vs array if valid, for vs range-for, cout vs printf, etc. Do NOT require word-for-word matching to the reference answer.
2. Classify the answer into ONE of three verdicts:
   - "correct" (scorePct 85-100): Fully accurate and answers all parts of the prompt cleanly (even via an alternative valid approach/example).
   - "partial" (scorePct 40-80): Partially right — gets the core concept right but misses a requested example/detail, identifies the bug without showing the fix, writes good C++ logic with a minor syntax/edge-case omission, or answers only part of the prompt.
   - "incorrect" (scorePct 0-35): Conceptually wrong, contradictory, wrong predicted output, or broken C++ logic.
3. Respect real compilerCheck results if present.
Return STRICT valid JSON only:
{"verdict":"correct|partial|incorrect","scorePct":0,"feedback":"1-3 concise tutor sentences tailored to the student's exact answer","whatWasRight":"brief phrase or empty string","whatWasMissing":"brief phrase or empty string"}`;

    const llmRes = await callGeminiJson<{
      verdict?: string;
      scorePct?: number;
      feedback?: string;
      whatWasRight?: string;
      whatWasMissing?: string;
    }>(
      sysPrompt,
      JSON.stringify({
        topicId,
        topicTitle,
        questionType,
        questionPrompt,
        codeSnippet: codeSnippet || null,
        referenceAnswer,
        referenceExplanation: explanation,
        studentAnswer: String(userAnswer || '').slice(0, 4000),
        ...(compilerStatus
          ? {
              compilerCheck: {
                status: compilerStatus,
                stdoutSample: compilerStdout,
                error: compilerError
              }
            }
          : {})
      }),
      12000,
      700,
      0.2
    );

    if (!llmRes.data) {
      return new Response(
        JSON.stringify({ available: false, compilerStatus, compilerStdout, compilerError }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        available: true,
        modelUsed: llmRes.modelUsed || 'gemini',
        compilerStatus,
        compilerStdout,
        compilerError,
        evaluation: llmRes.data
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ available: false, error: err?.message || 'Evaluation failed' }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
