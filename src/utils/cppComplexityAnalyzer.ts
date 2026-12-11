// =========================================================================
// Static C++17 Time & Space Complexity Analyzer
// Estimates Big-O Time and Auxiliary Space complexity from submitted C++
// source code (comments/strings stripped) and compares against target.
// =========================================================================

export interface CppComplexityReport {
  timeComplexity: string;
  spaceComplexity: string;
  timeReason: string;
  spaceReason: string;
  isOptimal: boolean;
  optimalTimeComplexity?: string;
  optimalSpaceComplexity?: string;
}

function stripCommentsAndStrings(code: string): string {
  // Remove block comments, line comments, and string/char literals safely
  return code
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, ' ')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
}

function normalizeComplexityRank(expr?: string): number {
  if (!expr) return 99;
  const s = expr.toLowerCase().replace(/\s+/g, '');
  if (s.includes('o(1)')) return 1;
  if (s.includes('o(log')) return 2;
  if (s.includes('o(nlogn)') || s.includes('o(nlog(n))') || s.includes('o(klog')) return 4;
  if (s.includes('o(n^3)') || s.includes('o(n³)')) return 6;
  if (s.includes('o(n^2)') || s.includes('o(n²)') || s.includes('o(n*m)') || s.includes('o(mn)')) return 5;
  if (s.includes('o(2^n)') || s.includes('o(n!)')) return 7;
  if (s.includes('o(n)') || s.includes('o(v+e)') || s.includes('o(m+n)')) return 3;
  return 3;
}

function isLogarithmicLoopHeader(header: string): boolean {
  return (
    /(\*=|\/=|>>=|<<=)\s*2\b/.test(header) ||
    /=\s*\w+\s*(\*|\/|>>|<<)\s*2\b/.test(header) ||
    /mid\s*=/.test(header)
  );
}

function analyzeLoopDepth(cleaned: string): {
  maxLinearDepth: number;
  hasLogLoop: boolean;
  hasNestedLogOnLinear: boolean;
} {
  // Strip main() I/O harness lines cleanly while tracking brace depth per loop
  const tokens = cleaned.match(/\b(?:for|while)\s*\([^)]*\)|\{|\}|;/g) || [];

  const blockStack: Array<'other' | 'linear_loop' | 'log_loop'> = [];
  let pendingBlock: 'linear_loop' | 'log_loop' | null = null;
  let maxLinearDepth = 0;
  let hasLogLoop = false;
  let hasNestedLogOnLinear = false;

  for (const tok of tokens) {
    if (tok.startsWith('for') || tok.startsWith('while')) {
      const isLog = isLogarithmicLoopHeader(tok);
      pendingBlock = isLog ? 'log_loop' : 'linear_loop';
      if (isLog) hasLogLoop = true;

      const currentLinear =
        blockStack.filter((b) => b === 'linear_loop').length + (isLog ? 0 : 1);
      if (currentLinear > maxLinearDepth) maxLinearDepth = currentLinear;

      const hasOuterLinear = blockStack.some((b) => b === 'linear_loop');
      if (isLog && hasOuterLinear) hasNestedLogOnLinear = true;
    } else if (tok === '{') {
      blockStack.push(pendingBlock || 'other');
      pendingBlock = null;
    } else if (tok === '}') {
      blockStack.pop();
      pendingBlock = null;
    } else if (tok === ';') {
      // Single-statement loop without braces
      pendingBlock = null;
    }
  }

  return { maxLinearDepth, hasLogLoop, hasNestedLogOnLinear };
}

function detectRecursivePattern(cleaned: string): 'exponential' | 'divide_conquer' | 'linear' | 'none' {
  // Find non-main user helper functions and check self-calls
  const fnRegex = /(?:int|long|void|bool|double|string|vector<[^>]+>|Node\*|ListNode\*)\s+([a-zA-Z_]\w*)\s*\([^)]*\)\s*\{/g;
  let match: RegExpExecArray | null;

  while ((match = fnRegex.exec(cleaned)) !== null) {
    const fnName = match[1];
    if (fnName === 'main') continue;

    // Extract brace-balanced function body
    let depth = 1;
    let i = match.index + match[0].length;
    while (i < cleaned.length && depth > 0) {
      if (cleaned[i] === '{') depth += 1;
      else if (cleaned[i] === '}') depth -= 1;
      i += 1;
    }
    const body = cleaned.slice(match.index + match[0].length, i - 1);
    const callMatches = body.match(new RegExp(`\\b${fnName}\\s*\\(`, 'g')) || [];

    if (callMatches.length >= 2) {
      if (/\/\s*2|>>\s*1|mid\s*[+\-]/.test(body)) {
        return 'divide_conquer';
      }
      return 'exponential';
    }
    if (callMatches.length === 1) {
      if (/\/\s*2|>>\s*1|mid\s*[+\-]/.test(body)) {
        return 'divide_conquer';
      }
      return 'linear';
    }
  }

  return 'none';
}

export function analyzeCppComplexity(
  rawCode: string,
  optimalTimeTarget?: string,
  optimalSpaceTarget?: string
): CppComplexityReport {
  const cleaned = stripCommentsAndStrings(rawCode || '');

  // Ignore simple I/O reader variable setup in main by keeping full analysis accurate
  const hasSort = /\b(?:std::)?sort\s*\(/.test(cleaned) || /\bstable_sort\s*\(/.test(cleaned);
  const hasBinarySearchFn = /\b(?:lower_bound|upper_bound|binary_search)\s*\(/.test(cleaned);
  const { maxLinearDepth, hasLogLoop, hasNestedLogOnLinear } = analyzeLoopDepth(cleaned);
  const recursion = detectRecursivePattern(cleaned);

  // ---- Estimate Time Complexity ----
  let timeComplexity = 'O(1)';
  let timeReason = 'Constant number of operations with no input-scaling loops or recursion.';

  if (recursion === 'exponential') {
    timeComplexity = 'O(2^N)';
    timeReason = 'Branching recursion makes multiple recursive calls per state.';
  } else if (maxLinearDepth >= 3) {
    timeComplexity = 'O(N^3)';
    timeReason = 'Detected 3 nested linear iteration levels.';
  } else if (maxLinearDepth === 2) {
    timeComplexity = 'O(N^2)';
    timeReason = 'Detected 2 nested linear loops scaling with input size.';
  } else if (hasSort || hasNestedLogOnLinear || (recursion === 'divide_conquer' && maxLinearDepth >= 1)) {
    timeComplexity = 'O(N log N)';
    timeReason = hasSort
      ? 'Uses comparison sorting (std::sort) dominating linear passes.'
      : 'Combines linear iteration with logarithmic halving.';
  } else if (maxLinearDepth === 1 || recursion === 'linear') {
    if (hasLogLoop && maxLinearDepth === 1 && /\bfor\s*\([^)]*cin\b/.test(cleaned)) {
      // Input reading loop + binary search -> search phase O(log N), total O(N) to read input
      timeComplexity = 'O(N)';
      timeReason = 'Single linear pass / input traversal detected.';
    } else {
      timeComplexity = 'O(N)';
      timeReason =
        recursion === 'linear'
          ? 'Single-branch linear recursion across input elements.'
          : 'Single-pass linear loop traversal without nested quadratic loops.';
    }
  } else if (hasLogLoop || hasBinarySearchFn || recursion === 'divide_conquer') {
    timeComplexity = 'O(log N)';
    timeReason = 'Halves the search space at each step (binary / logarithmic loop).';
  }

  // ---- Estimate Auxiliary Space Complexity ----
  const has2DContainer =
    /\b(?:vector\s*<\s*vector|int\s+\w+\s*\[[^\]]+\]\s*\[[^\]]+\])/.test(cleaned);
  const has1DContainer =
    /\b(?:unordered_map|unordered_set|map|set|multiset|stack|queue|deque|priority_queue)\s*</.test(cleaned) ||
    // Note: Exclude trivial vector created purely to read input if we also check aux structures;
    // any additional vector/container or recursion stack indicates O(N)
    (/\bvector\s*</.test(cleaned) && (cleaned.match(/\bvector\s*</g) || []).length >= 2) ||
    /\bnew\s+\w+/.test(cleaned);

  let spaceComplexity = 'O(1)';
  let spaceReason = 'Uses fixed scalar variables / in-place pointers without extra scaling memory.';

  if (has2DContainer) {
    spaceComplexity = 'O(N^2)';
    spaceReason = 'Allocates a 2D matrix/DP table scaling quadratically with input.';
  } else if (has1DContainer) {
    spaceComplexity = 'O(N)';
    spaceReason = 'Allocates auxiliary linear data structures (hash map, stack, queue, or buffer).';
  } else if (recursion === 'exponential' || recursion === 'linear') {
    spaceComplexity = 'O(N)';
    spaceReason = 'Recursive call stack depth grows linearly with input size.';
  } else if (recursion === 'divide_conquer') {
    spaceComplexity = 'O(log N)';
    spaceReason = 'Divide-and-conquer recursion consumes logarithmic call-stack frames.';
  }

  const estimatedRank = normalizeComplexityRank(timeComplexity);
  const targetRank = normalizeComplexityRank(optimalTimeTarget);
  const isOptimal = optimalTimeTarget ? estimatedRank <= targetRank : true;

  return {
    timeComplexity,
    spaceComplexity,
    timeReason,
    spaceReason,
    isOptimal,
    optimalTimeComplexity: optimalTimeTarget,
    optimalSpaceComplexity: optimalSpaceTarget
  };
}
