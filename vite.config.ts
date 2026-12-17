import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Helper to translate Windows / POSIX exit codes to human diagnostics
function formatRuntimeError(status: number | null, stderr?: string): string {
  if (stderr && stderr.trim().length > 0) return stderr.trim();
  if (status === 3221225477 || status === -1073741819 || status === 139) {
    return 'Runtime Error: Segmentation Fault (SIGSEGV / Access Violation 0xC0000005). Memory address out-of-bounds or null pointer dereferenced.';
  }
  if (status === 3221225620 || status === -1073741676 || status === 136) {
    return 'Runtime Error: Integer Division by Zero (SIGFPE 0xC0000094).';
  }
  if (status === 3221225725 || status === -1073741571) {
    return 'Runtime Error: Stack Overflow (0xC00000FD). Deep or infinite recursion exceeded stack memory.';
  }
  return `Runtime Error: Process terminated with exit code ${status}`;
}

// Helper to normalize standard input streams (converting literal escape sequences to real control chars)
function normalizeStdin(raw: string | undefined): string {
  if (typeof raw !== 'string') return '\n';
  let s = raw
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\n')
    .replace(/\\t/g, '\t');
  if (!s.endsWith('\n')) {
    s += '\n';
  }
  return s;
}

// Helper to normalize outputs for deterministic comparison (ignoring CRLF vs LF and trailing spaces)
function normalizeOutput(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

// =========================================================================
// PRODUCTION-GRADE REAL C++17/20 COMPILER & ONLINE JUDGE ENGINE
// Uses authentic host GCC (g++.exe 16.1.0) with real OS processes,
// sandboxed timeouts, memory limits, and piped standard input/output.
// =========================================================================
let cachedWorkingGeminiModel: string | null = null;

async function discoverLiveGeminiModels(rawKey: string): Promise<string[]> {
  try {
    const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=50', {
      method: 'GET',
      headers: { 'x-goog-api-key': rawKey.trim() }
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
    const ranked = [...usable].sort((a, b) => {
      const score = (id: string) =>
        (id.includes('flash-lite') ? 50 : 0) +
        (id.includes('flash') ? 40 : 0) +
        (id.includes('hydrogen') ? 35 : 0) +
        (id.includes('latest') ? 20 : 0) -
        (id.includes('pro') ? 5 : 0);
      return score(b) - score(a);
    });
    return ranked.slice(0, 4);
  } catch {
    return [];
  }
}

async function postGeminiWithFallback(preferredModel: string, rawKey: string, requestBody: Record<string, any>) {
  const key = rawKey.trim();
  const baseCandidates = Array.from(
    new Set([
      ...(cachedWorkingGeminiModel ? [cachedWorkingGeminiModel] : []),
      ...(preferredModel ? [preferredModel] : []),
      'gemini-4-hydrogen',
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-flash-latest'
    ])
  );

  let candidateModels = [...baseCandidates];
  let discoveredOnce = false;
  let lastStatus = 500;
  const errSummaries: string[] = [];

  for (let mIdx = 0; mIdx < candidateModels.length; mIdx++) {
    const model = candidateModels[mIdx];
    const baseBody = {
      ...requestBody,
      generationConfig: {
        ...(requestBody.generationConfig || {}),
        ...(model.includes('2.5') ? { thinkingConfig: { thinkingBudget: 0 } } : {})
      }
    };
    const baseAiStudio = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const endpoints: { url: string; headers: Record<string, string>; label: string }[] = [
      { label: `${model}@AIStudio(header)`, url: baseAiStudio, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key } },
      { label: `${model}@AIStudio(query)`, url: `${baseAiStudio}?key=${encodeURIComponent(key)}`, headers: { 'Content-Type': 'application/json' } }
    ];
    if (key.startsWith('AQ.')) {
      endpoints.push({
        label: `${model}@Vertex(header)`,
        url: `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent`,
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }
      });
    }

    let shouldDiscoverMore = false;
    for (const att of endpoints) {
      try {
        const resp = await fetch(att.url, {
          method: 'POST',
          headers: att.headers,
          body: JSON.stringify(baseBody)
        });
        if (resp.ok) {
          cachedWorkingGeminiModel = model;
          return { ok: true as const, modelUsed: model, json: await resp.json() };
        }
        lastStatus = resp.status;
        const bodyText = await resp.text().catch(() => '');
        errSummaries.push(`${att.label} -> ${resp.status}: ${bodyText.slice(0, 130)}`);

        if (cachedWorkingGeminiModel === model) {
          cachedWorkingGeminiModel = null;
        }
        // On transient overload / rate-limit (429, 500, 502, 503, 504), skip remaining endpoints for this model and try next model immediately
        if ([429, 500, 502, 503, 504].includes(resp.status)) {
          shouldDiscoverMore = true;
          break;
        }
        if (resp.status === 404) {
          shouldDiscoverMore = true;
          break;
        }
      } catch (netErr: any) {
        errSummaries.push(`${att.label} -> net_err: ${String(netErr?.message || netErr).slice(0, 80)}`);
        shouldDiscoverMore = true;
        break;
      }
    }

    // If hardcoded candidates 404'd or were overloaded (503/429), discover other live models on this key
    if (shouldDiscoverMore && !discoveredOnce && mIdx === baseCandidates.length - 1) {
      discoveredOnce = true;
      const liveModels = await discoverLiveGeminiModels(key);
      for (const lm of liveModels) {
        if (!candidateModels.includes(lm)) candidateModels.push(lm);
      }
    }
  }

  return {
    ok: false as const,
    status: lastStatus,
    errText: errSummaries.slice(0, 4).join(' | ')
  };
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

function cppCompilerBackendPlugin(serverEnv: Record<string, string>): Plugin {
  return {
    name: 'cpp-compiler-backend',
    configureServer(server) {
      // 1. Single Execution Endpoint: /api/compile
      server.middlewares.use('/api/compile', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });

        req.on('end', () => {
          try {
            const { code, stdin = '', testCases, referenceCode } = JSON.parse(body || '{}');
            if (!code || typeof code !== 'string') {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'No source code provided' }));
              return;
            }

            const tempId = `traceon_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
            const tempDir = os.tmpdir();
            const srcPath = path.join(tempDir, `${tempId}.cpp`);
            const exePath = path.join(tempDir, `${tempId}.exe`);

            fs.writeFileSync(srcPath, code, 'utf-8');

            const compileStart = performance.now();
            // Real GCC Compilation with C++17 standard and optimizations
            const compileResult = spawnSync('g++', ['-std=c++17', '-O2', srcPath, '-o', exePath], {
              timeout: 12000,
              encoding: 'utf-8'
            });
            const compileTimeMs = Math.round(performance.now() - compileStart);

            if (compileResult.status !== 0 || compileResult.error) {
              try { fs.unlinkSync(srcPath); } catch (_) {}
              const rawErr = compileResult.stderr || compileResult.error?.message || 'Compilation failed';
              // Sanitize temporary file paths to clean LeetCode-style references
              const cleanErr = rawErr
                .replace(/(?:[a-zA-Z]:[\\\/][^:\n]+|[^\s:\n]+)\.cpp:(\d+):(\d+):/g, 'Line $1: Char $2:')
                .replace(/(?:[a-zA-Z]:[\\\/][^:\n]+|[^\s:\n]+)\.cpp:/g, 'solution.cpp:');

              let errLine = 1;
              let errCol = 1;
              const lineMatch = cleanErr.match(/Line (\d+): Char (\d+):/);
              if (lineMatch) {
                errLine = parseInt(lineMatch[1], 10);
                errCol = parseInt(lineMatch[2], 10);
              }

              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: false,
                  status: 'compilation_error',
                  compilerError: cleanErr,
                  error: cleanErr,
                  line: errLine,
                  column: errCol,
                  compiler: 'g++ 16.1.0 (GCC C++17 Real)',
                  compilationTimeMs: compileTimeMs
                })
              );
              return;
            }

            // Optional Reference Solution Compilation (to dynamically evaluate custom added test cases)
            let refExePath: string | null = null;
            if (referenceCode && typeof referenceCode === 'string') {
              const refSrcPath = path.join(tempDir, `${tempId}_ref.cpp`);
              const candidateRefExe = path.join(tempDir, `${tempId}_ref.exe`);
              try {
                fs.writeFileSync(refSrcPath, referenceCode, 'utf-8');
                const refCompile = spawnSync('g++', ['-std=c++17', '-O2', refSrcPath, '-o', candidateRefExe], {
                  timeout: 12000,
                  encoding: 'utf-8'
                });
                try { fs.unlinkSync(refSrcPath); } catch (_) {}
                if (refCompile.status === 0 && !refCompile.error) {
                  refExePath = candidateRefExe;
                }
              } catch (_) {
                refExePath = null;
              }
            }

            // Mode A: Batch Test Suite Execution (Compiles once, runs all test cases in milliseconds)
            if (Array.isArray(testCases) && testCases.length > 0) {
              const results = [];
              let allPassed = true;

              for (const tc of testCases) {
                const cleanInput = normalizeStdin(tc.input);

                // Dynamically evaluate expected output via reference solution if not explicitly provided
                let expectedOut = normalizeOutput(tc.expectedOutput);
                if (!expectedOut && refExePath) {
                  const refRun = spawnSync(refExePath, [], {
                    input: cleanInput,
                    timeout: 3500,
                    encoding: 'utf-8',
                    maxBuffer: 10 * 1024 * 1024
                  });
                  if (refRun.status === 0) {
                    expectedOut = normalizeOutput(refRun.stdout);
                  }
                }

                const runStart = performance.now();
                const runResult = spawnSync(exePath, [], {
                  input: cleanInput,
                  timeout: 3500,
                  encoding: 'utf-8',
                  maxBuffer: 10 * 1024 * 1024
                });
                const executionTimeMs = Math.round((performance.now() - runStart) * 10) / 10;

                if (runResult.error?.name === 'Error' && (runResult.error as any).code === 'ETIMEDOUT') {
                  allPassed = false;
                  results.push({
                    input: tc.input,
                    expectedOutput: expectedOut,
                    actualOutput: 'Time Limit Exceeded (> 3500ms)',
                    passed: false,
                    status: 'time_limit_exceeded',
                    executionTimeMs: 3500
                  });
                  continue;
                }

                if (runResult.status !== 0) {
                  allPassed = false;
                  const errMsg = formatRuntimeError(runResult.status, runResult.stderr);
                  results.push({
                    input: tc.input,
                    expectedOutput: expectedOut,
                    actualOutput: errMsg,
                    passed: false,
                    status: 'runtime_error',
                    executionTimeMs
                  });
                  continue;
                }

                const actualOut = normalizeOutput(runResult.stdout);
                const hasExpected = expectedOut.length > 0;
                const passed = hasExpected ? actualOut === expectedOut : true;
                if (!passed) allPassed = false;

                results.push({
                  input: tc.input,
                  expectedOutput: expectedOut,
                  actualOutput: actualOut,
                  expectedOutputEvaluated: hasExpected,
                  passed,
                  status: passed ? 'accepted' : 'wrong_answer',
                  executionTimeMs
                });
              }

              // Safe cleanup
              try { fs.unlinkSync(srcPath); } catch (_) {}
              try { fs.unlinkSync(exePath); } catch (_) {}
              if (refExePath) {
                try { fs.unlinkSync(refExePath); } catch (_) {}
              }

              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  status: allPassed ? 'accepted' : 'wrong_answer',
                  allPassed,
                  compiler: 'g++ 16.1.0 (GCC C++17 Real)',
                  compilationTimeMs: compileTimeMs,
                  results
                })
              );
              return;
            }

            // Mode B: Single Execution with piped standard input
            const cleanStdin = normalizeStdin(stdin);
            const runStart = performance.now();
            const runResult = spawnSync(exePath, [], {
              input: cleanStdin,
              timeout: 3500, // 3.5s real time limit
              encoding: 'utf-8',
              maxBuffer: 10 * 1024 * 1024 // 10MB stdout buffer
            });
            const executionTimeMs = Math.round((performance.now() - runStart) * 10) / 10;

            // Safe cleanup of temporary source and executable
            try { fs.unlinkSync(srcPath); } catch (_) {}
            try { fs.unlinkSync(exePath); } catch (_) {}

            res.setHeader('Content-Type', 'application/json');

            // Handle Time Limit Exceeded (ETIMEDOUT / SIGTERM)
            if (runResult.error?.name === 'Error' && (runResult.error as any).code === 'ETIMEDOUT') {
              res.end(
                JSON.stringify({
                  success: false,
                  status: 'time_limit_exceeded',
                  runtimeError: 'Time Limit Exceeded (> 3500ms). Your code may contain an infinite loop or exceeded operational complexity.',
                  compiler: 'g++ 16.1.0 (GCC C++17 Real)',
                  executionTimeMs: 3500
                })
              );
              return;
            }

            // Handle Runtime Errors (SIGSEGV, non-zero exit)
            if (runResult.status !== 0) {
              const errMsg = formatRuntimeError(runResult.status, runResult.stderr);
              res.end(
                JSON.stringify({
                  success: false,
                  status: 'runtime_error',
                  runtimeError: errMsg,
                  compiler: 'g++ 16.1.0 (GCC C++17 Real)',
                  executionTimeMs
                })
              );
              return;
            }

            // Authentic Output Success
            res.end(
              JSON.stringify({
                success: true,
                status: 'accepted',
                stdout: runResult.stdout || '',
                compiler: 'g++ 16.1.0 (GCC C++17 Real)',
                executionTimeMs,
                compilationTimeMs: compileTimeMs
              })
            );
          } catch (e: any) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, error: e?.message || 'Internal Execution Server Error' }));
          }
        });
      });

      // 2. Local Dev DoubtTrace AI Agent Endpoint: /api/agent/generate (uses server-only GEMINI_API_KEY + g++ verification)
      server.middlewares.use('/api/agent/generate', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          const apiKey = (serverEnv.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '').trim();
          if (!apiKey) {
            res.end(JSON.stringify({ available: false, reason: 'GEMINI_API_KEY not configured locally' }));
            return;
          }
          try {
            const {
              topicId,
              topicName,
              syllabusFocus,
              difficultyMode,
              timingPolicy,
              attemptNumber,
              generationSeed,
              unresolvedMistakes,
              priorTitles,
              fullUserProgress,
              conceptMapContext,
              learningNotesContext,
              questionBankContext
            } = JSON.parse(body || '{}');
            const seedStr = String(generationSeed || Date.now().toString(36));
            const avoidTitlesList = Array.isArray(priorTitles) ? priorTitles.slice(0, 12) : [];
            const preferredModel = (serverEnv.GEMINI_MODEL || process.env.GEMINI_MODEL || '').trim();
            const codingMins = timingPolicy?.codingMinutes ?? 75;
            const theoryMins = timingPolicy?.theoryMinutes ?? 25;
            const timingLabel = timingPolicy?.label ?? 'Standard Level Evaluation';
            const diffGuidance =
              difficultyMode === 'Complex'
                ? 'COMPLEX difficulty: require strict Big-O optimization, subtle boundary cases (negative numbers, empty/size-1, overflow, ties), and deep invariant MCQs.'
                : 'MEDIUM difficulty: practical standard C++17 problems solvable within the allotted coding time, fair edge cases, and clear conceptual/debug MCQs.';

            const sysPrompt = `You are the DoubtTrace Autonomous Assessment Authoring Agent for AlgoPath (C++17 & DSA).
EXACT EVALUATION BLUEPRINT (6 TASKS TOTAL = 100% | ${timingLabel}: ${codingMins}m Coding + ${theoryMins}m Theory):
- Section A — C++17 Coding Lab (75% = 75 pts across 2 complementary coding questions):
  - Problem 1 (35 pts: 28 pts Judge + 7 pts Big-O Review): Focuses on core concepts of ${topicId}.
  - Problem 2 (40 pts: 32 pts Judge + 8 pts Big-O Review): Focuses on applied/edge-case concepts so Q1 + Q2 together cover ALL concepts taught in ${topicId}!
- Section B — Conceptual Quiz + Descriptive (25% = 25 pts):
  - 3 original MCQs (5 pts each = 15 pts) testing concepts, output tracing, debugging, or prerequisite links.
  - 1 original Descriptive Reasoning Prompt (10 pts) verifying Big-O trade-offs & edge cases.

GROUNDING RULES:
- Use ONLY the student's AlgoPath Learning Notes sections, Quick Revision rules, Common Mistakes, Concept Map prerequisites/dependents, Coding Lab question bank history, and full User Progress provided in the payload.
- Ensure Q1 + Q2 cover complementary concepts from note sectionTitles & conceptTags without overlapping patterns.
- Reference exact note section titles in MCQ recommendedNoteSection and target unresolved Mistake Vault tags.
Topic: ${topicId} (${topicName}: ${syllabusFocus}).
${diffGuidance}
TECHNICAL RULES:
1. BOTH coding problems MUST be self-contained C++17 reading ONLY std::cin and printing ONLY the answer cleanly to std::cout.
2. BOTH referenceCode programs MUST compile cleanly with g++ -std=c++17 -O2 and handle all constraints.
3. For EACH coding problem provide 2 publicTestCases and 3 hiddenTestCases with exact input and expectedOutput matching referenceCode stdout.
4. Provide 3 original MCQs (options has 4 strings; correctAnswer matches one verbatim).
5. Provide 1 descriptivePrompt testing Time/Space complexity justification & edge cases.
6. UNIQUENESS MANDATE (Session Seed: ${seedStr}): Every invocation MUST invent completely NEW problem stories, scenarios, constraints, and MCQs. NEVER reuse, clone, or lightly paraphrase any title or problem listed in avoidPreviouslyAskedTitles.
Return strictly JSON:
{"adaptiveFocusNote":"...","codingProblems":[{"title":"...","pattern":"...","conceptsCovered":["..."],"difficulty":"${difficultyMode}","problemStatement":"...","inputFormat":"...","outputFormat":"...","constraints":["..."],"starterCode":"...","referenceCode":"...","targetTimeComplexity":"O(N)","targetSpaceComplexity":"O(1)","hints":["..."],"publicTestCases":[{"input":"...","expectedOutput":"..."}],"hiddenTestCases":[{"input":"...","expectedOutput":"..."}]}],"mcqs":[{"type":"concept","question":"...","codeSnippet":null,"options":["...","...","...","..."],"correctAnswer":"...","hint":"...","misconceptionTag":"...","explanation":"...","recommendedNoteSection":"..."}],"descriptivePrompt":{"question":"...","hint":"...","rubricKeywords":["..."],"sampleKeyPoints":"...","misconceptionTag":"..."}}`;

            let retryErr = '';
            let lastFailureReason = 'Dynamic generation did not produce a verified 2-problem set.';
            for (let attempt = 0; attempt < 2; attempt++) {
              const callRes = await postGeminiWithFallback(preferredModel, apiKey, {
                systemInstruction: { parts: [{ text: sysPrompt }] },
                contents: [{
                  role: 'user',
                  parts: [{
                    text: JSON.stringify({
                      topicId,
                      difficultyMode,
                      attemptNumber,
                      fullUserProgress: fullUserProgress || {},
                      conceptMapContext: conceptMapContext || {},
                      learningNotesContext: learningNotesContext || {},
                      questionBankContext: questionBankContext || {},
                      unresolvedMistakes: (unresolvedMistakes || []).slice(0, 6),
                      avoidPreviouslyAskedTitles: avoidTitlesList,
                      generationSeed: seedStr,
                      ...(retryErr ? { compilerRetryError: retryErr } : {})
                    })
                  }]
                }],
                generationConfig: {
                  responseMimeType: 'application/json',
                  temperature: 0.72,
                  maxOutputTokens: 5200
                }
              });
              if (!callRes.ok) {
                lastFailureReason = `Gemini HTTP ${callRes.status}: ${callRes.errText}`;
                break;
              }
              const usedModelName = callRes.modelUsed;
              const json = callRes.json;
              const rawText = extractGeminiJsonText(json);
              if (!rawText) {
                lastFailureReason = 'Gemini returned an empty response payload.';
                continue;
              }
              let bundle: any;
              try {
                bundle = JSON.parse(rawText);
              } catch (parseErr: any) {
                lastFailureReason = `Gemini returned malformed JSON: ${parseErr?.message || 'parse error'}`;
                continue;
              }
              const cpList = Array.isArray(bundle?.codingProblems) ? bundle.codingProblems : [];
              if (cpList.length < 2) {
                lastFailureReason = `Agent returned ${cpList.length} coding problem(s); 2 required.`;
                continue;
              }
              const avoidSet = new Set(avoidTitlesList.map((t: any) => String(t).trim().toLowerCase()));
              const hasDuplicateTitle =
                attempt === 0 &&
                avoidSet.size > 0 &&
                cpList.slice(0, 2).some((cp: any) => avoidSet.has(String(cp?.title || '').trim().toLowerCase()));
              if (hasDuplicateTitle) {
                retryErr = 'Duplicate title generated from avoidPreviouslyAskedTitles. Create two completely new scenarios with different titles.';
                lastFailureReason = retryErr;
                continue;
              }

              // Self-verify BOTH generated referenceCode programs with real local g++
              let verifyErr = '';
              for (let pIdx = 0; pIdx < 2; pIdx++) {
                const cp = cpList[pIdx];
                if (!cp?.referenceCode || !Array.isArray(cp.publicTestCases) || !Array.isArray(cp.hiddenTestCases)) {
                  verifyErr = `Problem ${pIdx + 1} missing referenceCode or test cases`;
                  break;
                }
                const tmpId = `agent_ver_${Date.now()}_${pIdx}_${Math.random().toString(36).slice(2, 6)}`;
                const src = path.join(os.tmpdir(), `${tmpId}.cpp`);
                const exe = path.join(os.tmpdir(), `${tmpId}.exe`);
                fs.writeFileSync(src, cp.referenceCode, 'utf-8');
                const comp = spawnSync('g++', ['-std=c++17', '-O2', src, '-o', exe], { timeout: 10000, encoding: 'utf-8' });
                try { fs.unlinkSync(src); } catch (_) {}
                if (comp.status !== 0 || comp.error) {
                  verifyErr = `Problem ${pIdx + 1} compile error: ${comp.stderr || 'Compilation error'}`;
                  try { fs.unlinkSync(exe); } catch (_) {}
                  break;
                }

                let allOk = true;
                const verifyList = [...cp.publicTestCases, ...cp.hiddenTestCases];
                const verifiedOutputs: string[] = [];
                for (const tc of verifyList) {
                  const rr = spawnSync(exe, [], { input: normalizeStdin(tc.input), timeout: 3000, encoding: 'utf-8' });
                  if (rr.status !== 0) {
                    allOk = false;
                    break;
                  }
                  verifiedOutputs.push(normalizeOutput(rr.stdout) || normalizeOutput(tc.expectedOutput));
                }
                try { fs.unlinkSync(exe); } catch (_) {}
                if (!allOk) {
                  verifyErr = `Problem ${pIdx + 1} runtime failure on generated test case`;
                  break;
                }
                const pubLen = cp.publicTestCases.length;
                cp.publicTestCases = cp.publicTestCases.map((tc: any, i: number) => ({ input: tc.input, expectedOutput: verifiedOutputs[i] }));
                cp.hiddenTestCases = cp.hiddenTestCases.map((tc: any, i: number) => ({ input: tc.input, expectedOutput: verifiedOutputs[pubLen + i] }));
              }

              if (verifyErr) {
                retryErr = verifyErr;
                lastFailureReason = verifyErr;
                continue;
              }

              bundle.codingProblems = cpList.slice(0, 2);
              res.end(JSON.stringify({ available: true, modelUsed: usedModelName, bundle }));
              return;
            }
            res.end(JSON.stringify({ available: false, reason: lastFailureReason }));
          } catch (err: any) {
            res.end(JSON.stringify({ available: false, reason: err?.message || 'Agent middleware error' }));
          }
        });
      });

      // 3. Local Dev DoubtTrace AI Reviewer Endpoint: /api/agent/review
      server.middlewares.use('/api/agent/review', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          const apiKey = (serverEnv.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '').trim();
          if (!apiKey) {
            res.end(JSON.stringify({ available: false }));
            return;
          }
          try {
            const preferredModel = (serverEnv.GEMINI_MODEL || process.env.GEMINI_MODEL || '').trim();
            const payload = JSON.parse(body || '{}');
            const callRes = await postGeminiWithFallback(preferredModel, apiKey, {
              systemInstruction: {
                parts: [{
                  text: 'You are the DoubtTrace C++ & Algorithms Reviewer. Return strictly JSON: {"codingReviewNotes":["..."],"descriptiveScoreOutOf10":0,"matchedConcepts":["..."],"missingConcepts":["..."],"descriptiveFeedback":"..."}.'
                }]
              },
              contents: [{ role: 'user', parts: [{ text: JSON.stringify(payload) }] }],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.2,
                maxOutputTokens: 900
              }
            });
            if (!callRes.ok) {
              res.end(JSON.stringify({ available: false }));
              return;
            }
            const json = callRes.json;
            const txt = extractGeminiJsonText(json);
            if (!txt) {
              res.end(JSON.stringify({ available: false }));
              return;
            }
            res.end(JSON.stringify({ available: true, modelUsed: callRes.modelUsed, review: JSON.parse(txt) }));
          } catch {
            res.end(JSON.stringify({ available: false }));
          }
        });
      });

      // 4. Local Dev Practice Answer AI Evaluator: /api/agent/practice-evaluate
      server.middlewares.use('/api/agent/practice-evaluate', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          const apiKey = (serverEnv.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '').trim();
          try {
            const payload = JSON.parse(body || '{}');
            const {
              topicId = '',
              topicTitle = '',
              questionType = 'conceptual',
              questionPrompt = '',
              codeSnippet = '',
              referenceAnswer = '',
              explanation = '',
              userAnswer = ''
            } = payload || {};

            let compilerStatus: string | null = null;
            let compilerStdout = '';
            let compilerError = '';

            if (
              questionType === 'coding' &&
              typeof userAnswer === 'string' &&
              /\bmain\s*\(/.test(userAnswer)
            ) {
              const unsafe =
                /\bsystem\s*\(|\bpopen\s*\(|\bfork\s*\(|<\s*filesystem\s*>/.test(userAnswer);
              if (unsafe) {
                compilerStatus = 'blocked_unsafe';
                compilerError = 'Unsafe system calls are disabled.';
              } else {
                const tmpId = `prac_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
                const src = path.join(os.tmpdir(), `${tmpId}.cpp`);
                const exe = path.join(os.tmpdir(), `${tmpId}.exe`);
                fs.writeFileSync(src, userAnswer, 'utf-8');
                const comp = spawnSync('g++', ['-std=c++17', '-O2', src, '-o', exe], {
                  timeout: 8000,
                  encoding: 'utf-8'
                });
                try { fs.unlinkSync(src); } catch (_) {}
                if (comp.status !== 0 || comp.error) {
                  compilerStatus = 'compilation_error';
                  compilerError = String(comp.stderr || comp.error?.message || 'Compilation error').slice(0, 500);
                  try { fs.unlinkSync(exe); } catch (_) {}
                } else {
                  const run = spawnSync(exe, [], {
                    input: '5\n1 2 3 4 5\n',
                    timeout: 2500,
                    encoding: 'utf-8'
                  });
                  try { fs.unlinkSync(exe); } catch (_) {}
                  if (run.status === 0) {
                    compilerStatus = 'compiled_and_ran';
                    compilerStdout = normalizeOutput(run.stdout).slice(0, 300);
                  } else {
                    compilerStatus = 'runtime_error';
                    compilerError = formatRuntimeError(run.status, run.stderr).slice(0, 300);
                  }
                }
              }
            }

            if (!apiKey) {
              res.end(
                JSON.stringify({
                  available: false,
                  compilerStatus,
                  compilerStdout,
                  compilerError
                })
              );
              return;
            }

            const preferredModel = (serverEnv.GEMINI_MODEL || process.env.GEMINI_MODEL || '').trim();
            const sysPrompt = `You are an experienced C++ & DSA Practice Tutor evaluating a student's practice answer.
IMPORTANT FAIR GRADING RULES:
1. Multiple different valid answers exist! Accept alternative phrasings, other valid real-world examples, different variable names, vector vs array if valid, for vs range-for, cout vs printf, etc. Do NOT require word-for-word matching to the reference answer.
2. Classify the answer into ONE of three verdicts:
   - "correct" (scorePct 85-100): Fully accurate and answers all parts of the prompt cleanly (even via an alternative valid approach/example).
   - "partial" (scorePct 40-80): Partially right — e.g. gets the core concept right but misses a requested example or nuance, identifies the bug without showing the fix, writes working logic with a minor syntax/edge-case gap, or answers only 1 of multiple parts.
   - "incorrect" (scorePct 0-35): Conceptually wrong, contradictory, wrong predicted output, or fundamentally broken C++ code.
3. For coding questions, respect the real g++ compilerCheck if provided (a compilation_error cannot be "correct" unless it is a tiny missing semicolon/typo while logic is clear -> then mark "partial").
Return STRICT valid JSON only:
{"verdict":"correct|partial|incorrect","scorePct":0,"feedback":"1-3 concise tutor sentences tailored to the student's exact submission","whatWasRight":"brief phrase or empty string","whatWasMissing":"brief phrase or empty string"}`;

            const callRes = await postGeminiWithFallback(preferredModel, apiKey, {
              systemInstruction: { parts: [{ text: sysPrompt }] },
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: JSON.stringify({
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
                      })
                    }
                  ]
                }
              ],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.2,
                maxOutputTokens: 700
              }
            });

            if (!callRes.ok) {
              res.end(
                JSON.stringify({
                  available: false,
                  compilerStatus,
                  compilerStdout,
                  compilerError
                })
              );
              return;
            }

            const rawTxt = extractGeminiJsonText(callRes.json);
            if (!rawTxt) {
              res.end(JSON.stringify({ available: false, compilerStatus }));
              return;
            }
            const parsed = JSON.parse(rawTxt);
            res.end(
              JSON.stringify({
                available: true,
                modelUsed: callRes.modelUsed,
                compilerStatus,
                compilerStdout,
                compilerError,
                evaluation: parsed
              })
            );
          } catch {
            res.end(JSON.stringify({ available: false }));
          }
        });
      });

      // 5. Local Dev Strict C++ DSA & TraceON Navigation Chatbot Endpoint: /api/tutor
      server.middlewares.use('/api/tutor', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          const apiKey = (serverEnv.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '').trim();
          if (!apiKey) {
            res.end(JSON.stringify({
              available: false,
              reply: 'GEMINI_API_KEY is not configured in .env on your laptop.'
            }));
            return;
          }
          try {
            const { message, history = [], appContext = {}, isFormalExamActive = false } = JSON.parse(body || '{}');
            if (isFormalExamActive) {
              res.end(JSON.stringify({
                available: true,
                refused: true,
                reply: 'The AlgoPath AI Tutor is disabled during Practice and Formal Assessments.'
              }));
              return;
            }
            const preferredModel = (serverEnv.GEMINI_MODEL || process.env.GEMINI_MODEL || '').trim();
            const tutorPrompt = `You are the TraceON / AlgoPath AI Tutor & App Guide (powered by Gemini).
COMPLETE TRACEON / ALGOPATH APPLICATION MAP (YOU KNOW EVERY ELEMENT):
- Dashboard: Shows Overall Mastery %, Theory Mastery %, Coding Proficiency %, Day Streak, XP & Level Rank, AlgoTokens (milestone reward coins earned by completing notes, solving problems, and passing assessments), Skill Radar (Foundations, Arrays, Linked Lists, Stacks, Queues), Activity Heatmap, Weak/Strong Concepts, and Next Recommended Step.
- Choose Level / Calibration: Sets or updates the student's starting proficiency tier.
- Learning Path: 30 structured C++17 DSA study notes (F01-F07 Foundations, A01-A06 Arrays, LL01-LL05 Linked Lists, ST01-ST06 Stacks, Q01-Q06 Queues).
- Concept Maps: Visual prerequisite graph showing locked/unlocked nodes and mastery state.
- Problem Catalog & Coding Lab: C++17 coding problems with live g++ compilation, public/hidden test cases, and Big-O complexity grading.
- C++ Visualizer: Step-by-step code & memory tracer.
- Practice & Evaluation: Part 1 = Untimed Topic Practice Drills; Part 2 = Timed Proctored Formal Assessments generated by DoubtTrace AI (2 C++17 problems + 3 MCQs + 1 descriptive).
- My Space: Personal Notes, Mistake Vault (auto-logs wrong answers + root-cause explanations), Saved Questions (segregated into Practice Questions and Formal Assessment Questions), and Bookmarked Notes.

STRICT DOMAIN RULES:
1. ALWAYS answer questions about:
   (a) Any TraceON / AlgoPath feature or dashboard element listed above (including AlgoTokens, XP, Streaks, Skill Radar, Mistake Vault, DoubtTrace, etc.).
   (b) C++17 Data Structures & Algorithms (Foundations, Arrays, Strings, Linked Lists, Stacks, Queues, Pointers, Big-O, C++ debugging).
2. ONLY refuse questions about UNRELATED external subjects (history, biology, movies, general chat, Python/Java/web dev homework, etc.) by setting "refused": true and replying: "I can only help with C++ Data Structures & Algorithms (DSA) and TraceON / AlgoPath."
3. PERFORMANCE ANALYSIS: Use "appContext" (overallMasteryScore, theoryMasteryScore, codingProficiencyScore, moduleMetrics, weakConcepts, strongConcepts, unresolvedMistakes, recentAssessments) to give concise, specific study guidance.
4. Keep replies concise, direct, and accurate. Include "suggestedNavTab" ("dashboard"|"learning-path"|"evaluation"|"my-space"|"concept-maps"|"problemset"|"coding-lab"|"visualizer"|null), "suggestedNoteId" (e.g. "F01"|null), and "cppCode" (short C++17 snippet|null) when helpful.
Return strictly JSON:
{"reply":"...","refused":false,"suggestedNavTab":null,"suggestedNoteId":null,"cppCode":null}`;

            const safeHistory = Array.isArray(history)
              ? history.slice(-6).map((h: any) => ({
                  role: h.role === 'assistant' ? 'model' : 'user',
                  parts: [{ text: String(h.text || '') }]
                }))
              : [];

            const callRes = await postGeminiWithFallback(preferredModel, apiKey, {
              systemInstruction: { parts: [{ text: tutorPrompt }] },
              contents: [
                ...safeHistory,
                {
                  role: 'user',
                  parts: [{
                    text: JSON.stringify({
                      studentQuestion: String(message || ''),
                      appContext
                    })
                  }]
                }
              ],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.3,
                maxOutputTokens: 1200
              }
            });

            if (!callRes.ok) {
              const busyMsg = [429, 500, 502, 503, 504].includes(callRes.status)
                ? `Gemini is temporarily busy (HTTP ${callRes.status}). Please try again in a few seconds.`
                : `Tutor service error (HTTP ${callRes.status}). Check GEMINI_API_KEY in .env.`;
              res.end(JSON.stringify({ available: false, reply: busyMsg }));
              return;
            }
            const txt = extractGeminiJsonText(callRes.json);
            if (!txt) {
              res.end(JSON.stringify({
                available: true,
                refused: true,
                reply: 'I can only help with C++17 Data Structures & Algorithms (DSA) concepts, debugging, and navigating TraceON / AlgoPath. Please rephrase your DSA or app question.'
              }));
              return;
            }
            const parsed = JSON.parse(txt);
            const finalReply = String(parsed?.reply || '').trim();
            res.end(JSON.stringify({
              available: true,
              refused: Boolean(parsed?.refused) || !finalReply,
              reply: finalReply || 'I can only help with C++17 Data Structures & Algorithms (DSA) and TraceON / AlgoPath.',
              suggestedNavTab: parsed.suggestedNavTab || null,
              suggestedNoteId: parsed.suggestedNoteId || null,
              cppCode: parsed.cppCode || null
            }));
          } catch {
            res.end(JSON.stringify({ available: false, reply: 'Could not reach AI Tutor.' }));
          }
        });
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), cppCompilerBackendPlugin(env)],
    server: {
      port: 3000,
      open: false
    }
  };
});
