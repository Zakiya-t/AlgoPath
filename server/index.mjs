// =========================================================================
// AlgoPath Production C++17 Online Judge Microservice (Step 3 — Option A)
// Zero external npm dependencies; runs identically on Docker/Linux (GCC)
// and Windows dev machines (g++ 16.1.0), with sandbox limits & rate limiting.
// =========================================================================

import http from 'node:http';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';
const MAX_BODY_BYTES = Number(process.env.MAX_BODY_BYTES || 1024 * 1024); // 1 MB
const COMPILE_TIMEOUT_MS = Number(process.env.COMPILE_TIMEOUT_MS || 12000);
const RUN_TIMEOUT_MS = Number(process.env.RUN_TIMEOUT_MS || 3500);
const MAX_STDOUT_BYTES = Number(process.env.MAX_STDOUT_BYTES || 4 * 1024 * 1024); // 4 MB
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX || 40);
const JUDGE_SECRET = process.env.JUDGE_SECRET || '';
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '*')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const rateBuckets = new Map();

function detectCompilerVersion() {
  try {
    const res = spawnSync('g++', ['--version'], { encoding: 'utf-8', timeout: 3000 });
    if (res.status === 0 && res.stdout) {
      return res.stdout.split(/\r?\n/)[0].trim();
    }
  } catch {
    // ignore
  }
  return 'g++ (Unavailable)';
}

const COMPILER_BANNER = detectCompilerVersion();

const BLOCKED_PATTERNS = [
  { pattern: /\bsystem\s*\(/, reason: 'system() calls are disabled in the sandbox.' },
  { pattern: /\bpopen\s*\(/, reason: 'popen() calls are disabled in the sandbox.' },
  { pattern: /\bfork\s*\(/, reason: 'fork() calls are disabled in the sandbox.' },
  { pattern: /\bexec(?:v|vp|vpe|l|lp|le|ve)\s*\(/, reason: 'exec*() process spawning is disabled in the sandbox.' },
  { pattern: /#include\s*<\s*sys\/socket\.h\s*>/, reason: 'Network socket headers are disabled in the sandbox.' },
  { pattern: /#include\s*<\s*windows\.h\s*>/, reason: 'OS-specific windows.h APIs are disabled in the sandbox.' },
  { pattern: /#include\s*<\s*filesystem\s*>/, reason: '<filesystem> directory traversal is disabled in the sandbox.' }
];

function validateSourceSafety(code) {
  for (const rule of BLOCKED_PATTERNS) {
    if (rule.pattern.test(code)) {
      return rule.reason;
    }
  }
  return null;
}

function formatRuntimeError(status, stderr) {
  if (stderr && stderr.trim().length > 0) return stderr.trim();
  if (status === 3221225477 || status === -1073741819 || status === 139) {
    return 'Runtime Error: Segmentation Fault (SIGSEGV). Out-of-bounds memory access or null pointer dereference.';
  }
  if (status === 3221225620 || status === -1073741676 || status === 136) {
    return 'Runtime Error: Arithmetic Exception (SIGFPE). Integer division or modulo by zero.';
  }
  if (status === 3221225725 || status === -1073741571) {
    return 'Runtime Error: Stack Overflow. Infinite or overly deep recursion exceeded stack memory.';
  }
  if (status === 137) {
    return 'Runtime Error: Process Killed (SIGKILL / Memory or CPU Limit Exceeded).';
  }
  if (status === 134) {
    return 'Runtime Error: Aborted (SIGABRT). Failed assertion or heap corruption.';
  }
  return `Runtime Error: Process terminated with exit code ${status}`;
}

function normalizeStdin(raw) {
  if (typeof raw !== 'string') return '\n';
  let s = raw
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\n')
    .replace(/\\t/g, '\t');
  if (!s.endsWith('\n')) s += '\n';
  return s;
}

function normalizeOutput(raw) {
  if (!raw) return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function cleanCompilerErrors(rawErr) {
  return (rawErr || 'Compilation failed')
    .replace(/(?:[a-zA-Z]:[\\\/][^:\n]+|[^\s:\n]+)\.cpp:(\d+):(\d+):/g, 'Line $1: Char $2:')
    .replace(/(?:[a-zA-Z]:[\\\/][^:\n]+|[^\s:\n]+)\.cpp:/g, 'solution.cpp:');
}

function runCompiledBinary(exePath, stdin) {
  const cleanInput = normalizeStdin(stdin);
  if (process.platform === 'linux') {
    return spawnSync(
      '/bin/sh',
      ['-c', 'ulimit -t 4 -v 262144 -f 1024 -c 0 && exec "$1"', '_', exePath],
      {
        input: cleanInput,
        timeout: RUN_TIMEOUT_MS,
        encoding: 'utf-8',
        maxBuffer: MAX_STDOUT_BYTES
      }
    );
  }
  return spawnSync(exePath, [], {
    input: cleanInput,
    timeout: RUN_TIMEOUT_MS,
    encoding: 'utf-8',
    maxBuffer: MAX_STDOUT_BYTES
  });
}

function checkRateLimit(clientKey) {
  const now = Date.now();
  const entry = rateBuckets.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.includes('*')) {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Judge-Secret');
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const reqUrl = (req.url || '').split('?')[0];

  if (req.method === 'GET' && (reqUrl === '/' || reqUrl === '/health')) {
    sendJson(res, 200, {
      status: 'ok',
      service: 'algopath-cpp-judge',
      compiler: COMPILER_BANNER,
      platform: process.platform,
      uptimeSeconds: Math.round(process.uptime())
    });
    return;
  }

  if (req.method !== 'POST' || (reqUrl !== '/api/compile' && reqUrl !== '/compile')) {
    sendJson(res, 404, { error: 'Not Found' });
    return;
  }

  // Optional shared-secret enforcement for Edge Function -> Judge calls
  if (JUDGE_SECRET) {
    const supplied = req.headers['x-judge-secret'];
    if (supplied !== JUDGE_SECRET) {
      sendJson(res, 401, { success: false, error: 'Unauthorized judge caller' });
      return;
    }
  }

  const clientIp =
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket.remoteAddress ||
    'unknown';
  if (!checkRateLimit(clientIp)) {
    sendJson(res, 429, {
      success: false,
      error: 'Rate limit exceeded. Please wait a few seconds before submitting again.'
    });
    return;
  }

  let bodyBytes = 0;
  const chunks = [];
  let aborted = false;

  req.on('data', (chunk) => {
    bodyBytes += chunk.length;
    if (bodyBytes > MAX_BODY_BYTES) {
      aborted = true;
      sendJson(res, 413, { success: false, error: 'Payload too large (max 1 MB)' });
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });

  req.on('end', () => {
    if (aborted) return;

    const reqDir = fs.mkdtempSync(path.join(os.tmpdir(), 'algopath_judge_'));
    try {
      const rawBody = Buffer.concat(chunks).toString('utf-8');
      const { code, stdin = '', testCases, referenceCode } = JSON.parse(rawBody || '{}');

      if (!code || typeof code !== 'string') {
        sendJson(res, 400, { success: false, error: 'No C++ source code provided' });
        return;
      }

      const safetyErr = validateSourceSafety(code);
      if (safetyErr) {
        sendJson(res, 200, {
          success: false,
          status: 'compilation_error',
          compilerError: `Security Guardrail: ${safetyErr}`,
          error: `Security Guardrail: ${safetyErr}`,
          line: 1,
          column: 1,
          compiler: COMPILER_BANNER,
          compilationTimeMs: 0
        });
        return;
      }

      const token = crypto.randomBytes(6).toString('hex');
      const ext = process.platform === 'win32' ? '.exe' : '.out';
      const srcPath = path.join(reqDir, `sol_${token}.cpp`);
      const exePath = path.join(reqDir, `sol_${token}${ext}`);

      fs.writeFileSync(srcPath, code, 'utf-8');

      const compileStart = performance.now();
      const compileRes = spawnSync('g++', ['-std=c++17', '-O2', srcPath, '-o', exePath], {
        timeout: COMPILE_TIMEOUT_MS,
        encoding: 'utf-8'
      });
      const compileTimeMs = Math.round(performance.now() - compileStart);

      if (compileRes.status !== 0 || compileRes.error) {
        const cleanErr = cleanCompilerErrors(compileRes.stderr || compileRes.error?.message);
        const lineMatch = cleanErr.match(/Line (\d+): Char (\d+):/);
        sendJson(res, 200, {
          success: false,
          status: 'compilation_error',
          compilerError: cleanErr,
          error: cleanErr,
          line: lineMatch ? parseInt(lineMatch[1], 10) : 1,
          column: lineMatch ? parseInt(lineMatch[2], 10) : 1,
          compiler: COMPILER_BANNER,
          compilationTimeMs: compileTimeMs
        });
        return;
      }

      // Optional Reference Solution Compilation for dynamic custom test cases
      let refExePath = null;
      if (referenceCode && typeof referenceCode === 'string' && !validateSourceSafety(referenceCode)) {
        const refSrc = path.join(reqDir, `ref_${token}.cpp`);
        const candidateRef = path.join(reqDir, `ref_${token}${ext}`);
        fs.writeFileSync(refSrc, referenceCode, 'utf-8');
        const refCompile = spawnSync('g++', ['-std=c++17', '-O2', refSrc, '-o', candidateRef], {
          timeout: COMPILE_TIMEOUT_MS,
          encoding: 'utf-8'
        });
        if (refCompile.status === 0 && !refCompile.error) {
          refExePath = candidateRef;
        }
      }

      // Mode A: Test Case Batch Execution
      if (Array.isArray(testCases) && testCases.length > 0) {
        const results = [];
        let allPassed = true;

        for (const tc of testCases.slice(0, 50)) {
          let expectedOut = normalizeOutput(tc.expectedOutput);
          if (!expectedOut && refExePath) {
            const refRun = runCompiledBinary(refExePath, tc.input);
            if (refRun.status === 0) {
              expectedOut = normalizeOutput(refRun.stdout);
            }
          }

          const runStart = performance.now();
          const runResult = runCompiledBinary(exePath, tc.input);
          const executionTimeMs = Math.round((performance.now() - runStart) * 10) / 10;

          if (runResult.error?.code === 'ETIMEDOUT') {
            allPassed = false;
            results.push({
              input: tc.input,
              expectedOutput: expectedOut,
              actualOutput: `Time Limit Exceeded (> ${RUN_TIMEOUT_MS}ms)`,
              passed: false,
              status: 'time_limit_exceeded',
              executionTimeMs: RUN_TIMEOUT_MS
            });
            continue;
          }

          if (runResult.status !== 0) {
            allPassed = false;
            results.push({
              input: tc.input,
              expectedOutput: expectedOut,
              actualOutput: formatRuntimeError(runResult.status, runResult.stderr),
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

        sendJson(res, 200, {
          success: true,
          status: allPassed ? 'accepted' : 'wrong_answer',
          allPassed,
          compiler: COMPILER_BANNER,
          compilationTimeMs: compileTimeMs,
          results
        });
        return;
      }

      // Mode B: Single Execution with stdin
      const runStart = performance.now();
      const runResult = runCompiledBinary(exePath, stdin);
      const executionTimeMs = Math.round((performance.now() - runStart) * 10) / 10;

      if (runResult.error?.code === 'ETIMEDOUT') {
        sendJson(res, 200, {
          success: false,
          status: 'time_limit_exceeded',
          runtimeError: `Time Limit Exceeded (> ${RUN_TIMEOUT_MS}ms).`,
          compiler: COMPILER_BANNER,
          executionTimeMs: RUN_TIMEOUT_MS
        });
        return;
      }

      if (runResult.status !== 0) {
        sendJson(res, 200, {
          success: false,
          status: 'runtime_error',
          runtimeError: formatRuntimeError(runResult.status, runResult.stderr),
          compiler: COMPILER_BANNER,
          executionTimeMs
        });
        return;
      }

      sendJson(res, 200, {
        success: true,
        status: 'accepted',
        stdout: runResult.stdout || '',
        compiler: COMPILER_BANNER,
        executionTimeMs,
        compilationTimeMs: compileTimeMs
      });
    } catch (err) {
      sendJson(res, 500, {
        success: false,
        error: err?.message || 'Internal Judge Server Error'
      });
    } finally {
      try {
        fs.rmSync(reqDir, { recursive: true, force: true });
      } catch {
        // ignore cleanup failures
      }
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`[AlgoPath Judge] Listening on http://${HOST}:${PORT} | Compiler: ${COMPILER_BANNER}`);
});
