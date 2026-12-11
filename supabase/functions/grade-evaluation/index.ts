// Supabase Edge Function: `grade-evaluation`
// DoubtTrace Evaluation Agent — Phase 4 & 5 (Judge 2 Coding Problems + Review -> Save & Mistake Vault)
// Grades Hybrid 75/25 Timed Evaluations:
//   - Section A (75%): 2 C++17 Coding Challenges (`Q1` = 35 pts + `Q2` = 40 pts; real C++17 judge + Big-O review)
//   - Section B (25%): 3 Adaptive MCQs (15 pts) + 1 Descriptive Reasoning Rubric (10 pts)
// Persists full code, per-problem reviews, timing metrics, and Mistake Vault diagnostics.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import {
  AgentTraceStep,
  callGeminiJson,
  corsHeaders,
  deterministicDescriptiveGrade,
  estimateCppComplexity,
  runCppCompiler
} from '../_shared/evaluationAgent.ts';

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

    const body = await req.json();
    const {
      sessionId,
      topicName = '',
      mode = 'test',
      codingAnswers = {},
      codingAnswer = {},
      mcqAnswers = {},
      descriptiveAnswer = '',
      timeTakenSeconds = 0
    } = body || {};

    if (!sessionId) {
      return new Response(JSON.stringify({ error: 'sessionId is required for hybrid 75/25 evaluation grading' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey);
    const { data: sessionRow, error: sessErr } = await admin
      .from('evaluation_sessions')
      .select('*')
      .eq('id', sessionId)
      .eq('user_id', user.id)
      .maybeSingle();

    if (sessErr || !sessionRow) {
      return new Response(JSON.stringify({ error: 'Evaluation session not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (sessionRow.status !== 'active') {
      return new Response(JSON.stringify({ error: 'Evaluation session already submitted' }), {
        status: 409,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const effectiveTopicId = sessionRow.topic_id;
    const effectiveTopicName = topicName || sessionRow.topic_name;
    const difficultyMode = sessionRow.difficulty_mode || 'Medium';
    const durationMinutes = Number(sessionRow.duration_minutes || sessionRow.coding_problem_payload?.timingPolicy?.totalMinutes || 100);
    const assessmentTier = String(sessionRow.assessment_tier || sessionRow.coding_problem_payload?.timingPolicy?.tier || 'standard');
    const codingSource = sessionRow.coding_source;

    // Resolve list of coding problems in session (supports 2-problem payload + single-problem legacy)
    const rawProblems: any[] = Array.isArray(sessionRow.coding_problem_payload?.problems)
      ? sessionRow.coding_problem_payload.problems
      : sessionRow.coding_problem_payload?.title
        ? [sessionRow.coding_problem_payload]
        : [];

    // -------------------------------------------------------------------
    // AGENT TASK 4A & 4B: Compile, Execute & Score Every Coding Problem (75 pts total)
    // -------------------------------------------------------------------
    const codeMap: Record<string, string> = { ...(typeof codingAnswers === 'object' ? codingAnswers : {}) };
    if (codingAnswer?.problemId && typeof codingAnswer?.code === 'string' && !codeMap[codingAnswer.problemId]) {
      codeMap[codingAnswer.problemId] = codingAnswer.code;
    }

    const codingProblemResults: any[] = [];
    const misconceptions: any[] = [];
    let totalCodingScore = 0;
    let totalCodingCorrectnessScore = 0;
    let totalCodingComplexityScore = 0;
    let totalTestsPassed = 0;
    let totalTestsCount = 0;
    const allTestCaseResults: any[] = [];

    for (let idx = 0; idx < rawProblems.length; idx++) {
      const p = rawProblems[idx];
      const pid = String(p.id || `${effectiveTopicId}_Q${idx + 1}`);
      const pTitle = String(p.title || pid);
      const maxCorrectnessPts = Number(p.correctnessPoints ?? (rawProblems.length === 2 ? (idx === 0 ? 28 : 32) : 60));
      const maxComplexityPts = Number(p.complexityPoints ?? (rawProblems.length === 2 ? (idx === 0 ? 7 : 8) : 15));
      const maxProblemPts = maxCorrectnessPts + maxComplexityPts;
      const targetTime = String(p.targetTimeComplexity || 'O(N)');
      const targetSpace = String(p.targetSpaceComplexity || 'O(1)');
      const referenceCode = String(p.referenceCode || '');
      const userCode = String(codeMap[pid] || '');

      const pubCases = Array.isArray(p.publicTestCases) ? p.publicTestCases : [];
      const hidCases = Array.isArray(p.hiddenTestCases) ? p.hiddenTestCases : [];
      const allCases = [
        ...pubCases.map((t: any) => ({ input: String(t.input || ''), expectedOutput: String(t.expectedOutput || ''), isPublic: true })),
        ...hidCases.map((t: any) => ({ input: String(t.input || ''), expectedOutput: String(t.expectedOutput || ''), isPublic: false }))
      ];

      let compileStatus: string = 'unattempted';
      let testsPassed = 0;
      const testsTotal = allCases.length;
      let compilerErrorDetail: string | null = null;
      const perProblemCases: any[] = [];

      if (!userCode || userCode.trim().length < 25) {
        compileStatus = 'unattempted';
        compilerErrorDetail = 'No executable C++17 solution submitted.';
      } else {
        const judgeRes = await runCppCompiler(
          userCode,
          allCases.map((t) => ({ input: t.input, expectedOutput: t.expectedOutput })),
          referenceCode
        );

        if (judgeRes?.unavailable) {
          compileStatus = 'runtime_error';
          compilerErrorDetail = judgeRes.error || 'C++17 compiler unavailable.';
        } else if (judgeRes?.compilationError || judgeRes?.status === 'compilation_error') {
          compileStatus = 'compilation_error';
          compilerErrorDetail = String(judgeRes.compilationError || judgeRes.rawDump || 'C++17 compilation failed.');
        } else if (Array.isArray(judgeRes?.results)) {
          judgeRes.results.forEach((r: any, cIdx: number) => {
            const cObj = {
              problemId: pid,
              problemIndex: idx + 1,
              caseNumber: cIdx + 1,
              isPublic: allCases[cIdx]?.isPublic ?? false,
              passed: Boolean(r.passed),
              status: r.status || (r.passed ? 'accepted' : 'wrong_answer'),
              executionTimeMs: r.executionTimeMs || 0,
              ...(allCases[cIdx]?.isPublic
                ? {
                    input: allCases[cIdx].input,
                    expectedOutput: r.expectedOutput ?? allCases[cIdx].expectedOutput,
                    actualOutput: r.actualOutput
                  }
                : {
                    input: 'Hidden verification case',
                    expectedOutput: 'Protected',
                    actualOutput: r.passed ? 'Matched expected output' : r.status === 'runtime_error' ? r.actualOutput : 'Mismatch'
                  })
            };
            perProblemCases.push(cObj);
            allTestCaseResults.push(cObj);
          });
          testsPassed = perProblemCases.filter((r) => r.passed).length;
          const hasTle = perProblemCases.some((r) => r.status === 'time_limit_exceeded');
          const hasRe = perProblemCases.some((r) => r.status === 'runtime_error');
          compileStatus =
            testsPassed === testsTotal && testsTotal > 0
              ? 'accepted'
              : hasTle
                ? 'time_limit_exceeded'
                : hasRe
                  ? 'runtime_error'
                  : 'wrong_answer';
        }
      }

      const comp = estimateCppComplexity(userCode, targetTime, targetSpace);
      const corrScore = testsTotal > 0 ? Math.round((testsPassed / testsTotal) * maxCorrectnessPts) : 0;
      let compScore = 0;
      if (testsPassed > 0 && testsTotal > 0) {
        const ratio = testsPassed / testsTotal;
        compScore = ratio === 1
          ? (comp.isOptimal ? maxComplexityPts : Math.max(1, Math.round(maxComplexityPts * 0.5)))
          : Math.round(ratio * (comp.isOptimal ? Math.round(maxComplexityPts * 0.7) : Math.round(maxComplexityPts * 0.4)));
      }
      const pScore = Math.min(maxProblemPts, corrScore + compScore);

      totalCodingScore += pScore;
      totalCodingCorrectnessScore += corrScore;
      totalCodingComplexityScore += compScore;
      totalTestsPassed += testsPassed;
      totalTestsCount += testsTotal;

      const deterministicNotes =
        compileStatus === 'accepted'
          ? comp.isOptimal
            ? [
                `Problem ${idx + 1} (${pTitle}): Passed ${testsPassed}/${testsTotal} C++17 test cases cleanly.`,
                `Optimal Big-O verified: Time ${comp.timeComplexity} (Target: ${targetTime}), Space ${comp.spaceComplexity}.`
              ]
            : [
                `Problem ${idx + 1} (${pTitle}): Passed ${testsPassed}/${testsTotal} tests, but complexity is ${comp.timeComplexity} vs optimal ${targetTime}.`,
                comp.timeReason
              ]
          : [
              compileStatus === 'compilation_error'
                ? `Problem ${idx + 1} compilation error: ${(compilerErrorDetail || '').slice(0, 160)}`
                : `Problem ${idx + 1} (${pTitle}): Passed ${testsPassed}/${testsTotal} tests (${compileStatus}).`,
              comp.timeReason
            ];

      if (compileStatus !== 'accepted' || !comp.isOptimal) {
        misconceptions.push({
          questionId: `${pid}_coding`,
          topicId: effectiveTopicId,
          misconception:
            compileStatus === 'compilation_error'
              ? `C++ Compilation Error (${pTitle})`
              : compileStatus !== 'accepted'
                ? `C++ Logic / Boundary Bug (${pTitle}: ${testsPassed}/${testsTotal})`
                : `Suboptimal Big-O (${comp.timeComplexity} vs ${targetTime}) on ${pTitle}`,
          question: `Coding Q${idx + 1} (${difficultyMode}): ${pTitle}`,
          userPick: `${compileStatus} • ${testsPassed}/${testsTotal} tests • ${comp.timeComplexity}`,
          correctPick: `Accepted (${testsTotal}/${testsTotal}) in ${targetTime} Time, ${targetSpace} Space`,
          explanation: deterministicNotes.join(' '),
          noteId: effectiveTopicId === 'STR' ? 'A05' : effectiveTopicId,
          section: (p.conceptsCovered || [])[0] || 'Implementation & Edge Cases'
        });
      }

      codingProblemResults.push({
        problemId: pid,
        problemIndex: idx + 1,
        title: pTitle,
        pattern: p.pattern || '',
        conceptsCovered: p.conceptsCovered || [],
        maxPoints: maxProblemPts,
        earnedPoints: pScore,
        correctnessScore: corrScore,
        maxCorrectnessPoints: maxCorrectnessPts,
        complexityScore: compScore,
        maxComplexityPoints: maxComplexityPts,
        compileStatus,
        compilerErrorDetail,
        testsPassed,
        testsTotal,
        testCaseResults: perProblemCases,
        analyzedTimeComplexity: comp.timeComplexity,
        analyzedSpaceComplexity: comp.spaceComplexity,
        targetTimeComplexity: targetTime,
        targetSpaceComplexity: targetSpace,
        isComplexityOptimal: comp.isOptimal,
        submittedCode: userCode,
        reviewNotes: deterministicNotes
      });
    }

    // -------------------------------------------------------------------
    // AGENT TASK 4C: Grade MCQs (15 pts) + Descriptive Prompt (10 pts)
    // -------------------------------------------------------------------
    const mcqs = Array.isArray(sessionRow.mcq_payload) ? sessionRow.mcq_payload : [];
    const descriptivePrompt = sessionRow.descriptive_prompt || {};
    let mcqCorrectCount = 0;
    const mcqResults: Record<string, any> = {};
    const questionReviews: any[] = [];

    for (const q of mcqs) {
      const userPick = mcqAnswers?.[q.id] || 'Not answered';
      const isCorrect = mcqAnswers?.[q.id] === q.correct_answer;
      if (isCorrect) {
        mcqCorrectCount += 1;
      } else {
        misconceptions.push({
          questionId: q.id,
          topicId: q.topic_id || effectiveTopicId,
          misconception: q.misconception_tag || effectiveTopicId,
          question: q.question,
          userPick,
          correctPick: q.correct_answer,
          explanation: q.explanation,
          noteId: q.recommended_note_id || (effectiveTopicId === 'STR' ? 'A05' : effectiveTopicId),
          section: q.recommended_note_section || 'Core Concepts'
        });
      }
      mcqResults[q.id] = {
        isCorrect,
        correctAnswer: q.correct_answer,
        explanation: q.explanation
      };
      questionReviews.push({
        id: q.id,
        question: q.question,
        codeSnippet: q.code_snippet || null,
        userPick,
        correctAnswer: q.correct_answer,
        isCorrect,
        explanation: q.explanation
      });
    }

    const quizMcqScore = mcqs.length > 0 ? Math.round((mcqCorrectCount / mcqs.length) * 15) : 15;
    const detDesc = deterministicDescriptiveGrade(
      descriptiveAnswer,
      Array.isArray(descriptivePrompt.rubric_keywords) ? descriptivePrompt.rubric_keywords : [],
      String(descriptivePrompt.sample_key_points || '')
    );

    let codingReviewNotes = codingProblemResults.flatMap((pr) => pr.reviewNotes);
    let descScore = detDesc.scoreOutOf10;
    let descFeedback = detDesc.feedback;
    let matchedConcepts = detDesc.matchedConcepts;
    let missingConcepts = detDesc.missingConcepts;
    let reviewSource = 'deterministic_rubric';

    const geminiReview = await callGeminiJson<{
      codingReviewNotes?: string[];
      descriptiveScoreOutOf10?: number;
      matchedConcepts?: string[];
      missingConcepts?: string[];
      descriptiveFeedback?: string;
    }>(
      'You are the DoubtTrace C++ & Algorithms Evaluation Reviewer. Review the student two C++17 coding solutions and descriptive explanation strictly against facts. Never override compiler test counts. Return strictly JSON: {"codingReviewNotes":["...","..."],"descriptiveScoreOutOf10":0..10,"matchedConcepts":["..."],"missingConcepts":["..."],"descriptiveFeedback":"..."}.',
      JSON.stringify({
        topic: effectiveTopicName,
        difficultyMode,
        codingProblemsSummary: codingProblemResults.map((pr) => ({
          title: pr.title,
          compileStatus: pr.compileStatus,
          testsPassed: pr.testsPassed,
          testsTotal: pr.testsTotal,
          analyzedTime: pr.analyzedTimeComplexity,
          targetTime: pr.targetTimeComplexity,
          codePreview: String(pr.submittedCode || '').slice(0, 2200)
        })),
        descriptiveQuestion: descriptivePrompt.question || '',
        expectedKeyPoints: descriptivePrompt.sample_key_points || '',
        rubricKeywords: descriptivePrompt.rubric_keywords || [],
        studentDescriptiveAnswer: String(descriptiveAnswer || '').slice(0, 1500)
      }),
      8000
    );

    if (geminiReview.data) {
      reviewSource = geminiReview.modelUsed || 'gemini';
      if (Array.isArray(geminiReview.data.codingReviewNotes) && geminiReview.data.codingReviewNotes.length > 0) {
        codingReviewNotes = geminiReview.data.codingReviewNotes.map(String).slice(0, 5);
      }
      if (typeof geminiReview.data.descriptiveScoreOutOf10 === 'number') {
        descScore = Math.max(0, Math.min(10, Math.round(geminiReview.data.descriptiveScoreOutOf10)));
      }
      if (Array.isArray(geminiReview.data.matchedConcepts)) {
        matchedConcepts = geminiReview.data.matchedConcepts.map(String).slice(0, 5);
      }
      if (Array.isArray(geminiReview.data.missingConcepts)) {
        missingConcepts = geminiReview.data.missingConcepts.map(String).slice(0, 4);
      }
      if (typeof geminiReview.data.descriptiveFeedback === 'string' && geminiReview.data.descriptiveFeedback.trim()) {
        descFeedback = geminiReview.data.descriptiveFeedback.trim();
      }
    }

    if (descScore < 6) {
      misconceptions.push({
        questionId: descriptivePrompt.id || `${effectiveTopicId}_desc`,
        topicId: effectiveTopicId,
        misconception: descriptivePrompt.misconception_tag || `${effectiveTopicId} Explanation Gap`,
        question: `Descriptive Reasoning (${effectiveTopicId}): ${descriptivePrompt.question}`,
        userPick: String(descriptiveAnswer || '').trim() || 'Not answered',
        correctPick: String(descriptivePrompt.sample_key_points || 'Explain Big-O time & space + edge cases'),
        explanation: descFeedback,
        noteId: descriptivePrompt.recommended_note_id || (effectiveTopicId === 'STR' ? 'A05' : effectiveTopicId),
        section: descriptivePrompt.recommended_note_section || 'Complexity & Edge Cases'
      });
    }

    const codingScore = Math.min(75, Math.max(0, totalCodingScore));
    const quizScore = Math.min(25, Math.max(0, quizMcqScore + descScore));
    const scorePercentage = Math.min(100, Math.max(0, codingScore + quizScore));
    const passed = scorePercentage >= 80;

    // -------------------------------------------------------------------
    // AGENT TASK 5: Trace Logging & Full History Persistence
    // -------------------------------------------------------------------
    const existingTrace: AgentTraceStep[] = Array.isArray(sessionRow.agent_plan_trace)
      ? sessionRow.agent_plan_trace
      : [];

    const serverElapsedSec = Math.max(
      0,
      Math.round((Date.now() - new Date(sessionRow.created_at).getTime()) / 1000)
    );
    const maxAllowedWithGraceSec = durationMinutes * 60 + 60;
    const elapsedSec = Math.min(
      Math.max(Number(timeTakenSeconds) || 0, serverElapsedSec),
      maxAllowedWithGraceSec
    );
    const exceededTimeLimit = serverElapsedSec > maxAllowedWithGraceSec;

    const fullTrace: AgentTraceStep[] = [
      ...existingTrace,
      {
        step: 3,
        tool: 'hitl_pre_submit_checkpoint',
        phase: 'Timed Lab & HITL',
        decision: `Submitted ${codingProblemResults.length} C++17 solutions in ${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s (limit ${durationMinutes}m${exceededTimeLimit ? ' — grace cap reached' : ''}), ${Object.keys(mcqAnswers || {}).length}/${mcqs.length} MCQs, and descriptive prompt.`,
        signalsUsed: [`difficulty=${difficultyMode}`, `elapsed=${elapsedSec}s`, ...(exceededTimeLimit ? ['server_timer_grace_cap'] : [])],
        timestamp: new Date().toISOString()
      },
      {
        step: 4,
        tool: 'run_cpp_judge_batch + review_code_and_descriptive',
        phase: 'Judge & Agent Review',
        decision: `Coding ${codingScore}/75 (${totalTestsPassed}/${totalTestsCount} tests across Q1+Q2), MCQs ${quizMcqScore}/15 (${mcqCorrectCount}/${mcqs.length}), Descriptive ${descScore}/10 via ${reviewSource}.`,
        signalsUsed: [`total=${scorePercentage}%`, `q1=${codingProblemResults[0]?.earnedPoints ?? 0}/35`, `q2=${codingProblemResults[1]?.earnedPoints ?? 0}/40`],
        timestamp: new Date().toISOString()
      },
      {
        step: 5,
        tool: 'finalize_and_persist_evaluation',
        phase: 'Save & Mistake Vault',
        decision: passed
          ? `Mastery verified (>= 80%: ${scorePercentage}%). Node ${effectiveTopicId} mastered & review saved.`
          : `Below 80% (${scorePercentage}%). Saved Q1+Q2 review & logged ${misconceptions.length} gap(s) to My Space -> Mistake Vault.`,
        signalsUsed: [passed ? 'mastered=true' : 'needs_revision=true'],
        timestamp: new Date().toISOString()
      }
    ];

    const primaryProb = codingProblemResults[0];
    const combinedSubmittedCode = codingProblemResults
      .map((pr) => `// === Coding Problem ${pr.problemIndex}: ${pr.title} (${pr.earnedPoints}/${pr.maxPoints} pts) ===\n${pr.submittedCode}`)
      .join('\n\n');

    const agentReview = {
      difficultyMode,
      assessmentTier,
      durationMinutes,
      timeTakenSeconds: elapsedSec,
      exceededTimeLimit,
      codingProblemTitle: codingProblemResults.map((pr) => pr.title).join(' + '),
      codingProblemResults,
      submittedCode: combinedSubmittedCode,
      codingScore,
      codingCorrectnessScore: totalCodingCorrectnessScore,
      codingComplexityScore: totalCodingComplexityScore,
      quizMcqScore,
      descriptiveScore: descScore,
      compileStatus: codingProblemResults.every((p) => p.compileStatus === 'accepted')
        ? 'accepted'
        : primaryProb?.compileStatus || 'wrong_answer',
      testsPassed: totalTestsPassed,
      testsTotal: totalTestsCount,
      testCaseResults: allTestCaseResults,
      analyzedTimeComplexity: primaryProb?.analyzedTimeComplexity || 'O(N)',
      analyzedSpaceComplexity: primaryProb?.analyzedSpaceComplexity || 'O(1)',
      targetTimeComplexity: primaryProb?.targetTimeComplexity || 'O(N)',
      targetSpaceComplexity: primaryProb?.targetSpaceComplexity || 'O(1)',
      isComplexityOptimal: codingProblemResults.every((p) => p.isComplexityOptimal),
      codingReviewNotes,
      questionReviews,
      descriptiveQuestion: descriptivePrompt.question || '',
      descriptiveAnswer: String(descriptiveAnswer || ''),
      descriptiveFeedback: descFeedback,
      matchedConcepts,
      missingConcepts,
      reviewSource
    };

    await admin
      .from('evaluation_sessions')
      .update({ status: 'submitted', submitted_at: new Date().toISOString() })
      .eq('id', sessionId);

    const { data: attemptRow } = await admin
      .from('evaluation_attempts')
      .insert({
        user_id: user.id,
        session_id: sessionId,
        topic_id: effectiveTopicId,
        topic_name: effectiveTopicName,
        mode,
        difficulty_mode: difficultyMode,
        assessment_tier: assessmentTier,
        duration_minutes: durationMinutes,
        time_taken_seconds: elapsedSec,
        score_percentage: scorePercentage,
        coding_score: codingScore,
        quiz_score: quizScore,
        descriptive_score: descScore,
        coding_problem_id: sessionRow.selected_coding_problem_id,
        submitted_code: combinedSubmittedCode,
        coding_tests_passed: totalTestsPassed,
        coding_tests_total: totalTestsCount,
        coding_time_complexity: codingProblemResults.map((p) => p.analyzedTimeComplexity).join(' | '),
        coding_space_complexity: codingProblemResults.map((p) => p.analyzedSpaceComplexity).join(' | '),
        correct_count: mcqCorrectCount,
        total_questions: mcqs.length,
        passed,
        misconceptions_detected: misconceptions.map((m) => m.misconception),
        submitted_answers: {
          codingAnswers: codeMap,
          mcqAnswers,
          descriptiveAnswer: String(descriptiveAnswer || '').slice(0, 2000),
          codingProblemIds: codingProblemResults.map((p) => p.problemId)
        },
        agent_trace: fullTrace,
        agent_review: agentReview,
        graded_by: `doubttrace_agent_${reviewSource}`
      })
      .select('id')
      .single();

    return new Response(
      JSON.stringify({
        attemptId: attemptRow?.id || null,
        sessionId,
        topicId: effectiveTopicId,
        topicName: effectiveTopicName,
        difficultyMode,
        assessmentTier,
        durationMinutes,
        timeTakenSeconds: elapsedSec,
        scorePercentage,
        codingScore,
        quizScore,
        quizMcqScore,
        descriptiveScore: descScore,
        correctCount: mcqCorrectCount,
        totalQuestions: mcqs.length,
        passed,
        misconceptions,
        mcqResults,
        questionReviews,
        codingProblemResults,
        agentReview,
        agentTrace: fullTrace,
        gradedBy: 'edge_function'
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Evaluation grading failed' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
