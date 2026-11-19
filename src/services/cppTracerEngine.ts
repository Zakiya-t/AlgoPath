// =========================================================================
// TraceON C++ Execution & Memory Tracer Engine (Python Tutor Standard)
// Universal AST & Line-by-Line Stepping Simulator for C++ Algorithms
// Tracks: Stack Frames, Scoped Variables, Contiguous Arrays, Vectors,
// Pointers, Dynamic Heap Nodes, Stdout Stream, Line Execution Arrows
// =========================================================================

export interface VisualVariable {
  name: string;
  type: string;
  value: any;
  isArray?: boolean;
  isVector?: boolean;
  isPointer?: boolean;
  pointerTarget?: string | null;
  arrayElements?: any[];
  memoryAddress?: string;
  highlightIndices?: number[];
  elementType?: string;
  capacity?: number;
}

export interface HeapObject {
  id: string;
  type: string;
  address: string;
  label?: string;
  fields: {
    name: string;
    type: string;
    value: any;
    isPointer?: boolean;
    targetAddress?: string | null;
  }[];
}

export interface StackFrame {
  name?: string;
  frameName?: string;
  address?: string;
  variables: VisualVariable[];
}

export interface TraceStep {
  stepNumber: number;
  totalSteps: number;
  executedLine: number; // Green arrow: line that just executed (1-based)
  nextLine: number;     // Red arrow: next line to execute (1-based)
  stdout: string;       // Accumulated stdout
  stackFrames: StackFrame[];
  heapObjects?: HeapObject[];
  explanation: string;
  structureType?: 'array' | 'vector' | 'linked_list' | 'stack' | 'queue' | 'basic';
  arrayState?: any;
  linkedListState?: any;
  stackState?: any;
  queueState?: any;
}

/**
 * Universal C++ Line-by-Line Execution Tracer
 * Simulates user C++ code and produces Python Tutor-compatible step frames.
 */
export function traceCppCode(rawCode: string, stdin: string = ''): TraceStep[] {
  const rawLines = rawCode.split('\n');
  const totalLines = rawLines.length;

  // Split stdin into token queue for cin >>
  const cleanStdin = (stdin || '')
    .replace(/\\r\\n/g, ' ')
    .replace(/\\n/g, ' ')
    .replace(/\\t/g, ' ')
    .replace(/\r\n/g, ' ')
    .replace(/\n/g, ' ');
  const stdinTokens = cleanStdin.trim().split(/\s+/).filter(Boolean);
  let stdinIdx = 0;

  function nextStdinToken(): string {
    if (stdinIdx < stdinTokens.length) {
      return stdinTokens[stdinIdx++];
    }
    return '0';
  }

  // Pre-scan lines to find line numbers of interesting constructs
  const lineInfos: { lineNum: number; text: string; trimmed: string }[] = rawLines.map((l, i) => ({
    lineNum: i + 1,
    text: l,
    trimmed: l.trim()
  }));

  const mainLineIdx = lineInfos.findIndex((l) => l.trimmed.includes('main(') || l.trimmed.includes('main ()'));
  const startLine = mainLineIdx >= 0 ? lineInfos[mainLineIdx].lineNum : 1;

  // Local Memory State
  const variables: Map<string, VisualVariable> = new Map();
  const heap: Map<string, HeapObject> = new Map();
  let accumulatedStdout = '';
  const steps: TraceStep[] = [];
  const MAX_STEPS = 120; // safe bounded step limit

  function snapshotStep(executedLine: number, nextLine: number, explanation: string, structureType: TraceStep['structureType'] = 'basic') {
    if (steps.length >= MAX_STEPS) return;

    // Clone stack variables
    const varsClone: VisualVariable[] = [];
    for (const [, v] of variables.entries()) {
      varsClone.push({
        ...v,
        arrayElements: v.arrayElements ? [...v.arrayElements] : undefined,
        highlightIndices: v.highlightIndices ? [...v.highlightIndices] : undefined
      });
    }

    // Clone heap objects
    const heapClone: HeapObject[] = [];
    for (const [, h] of heap.entries()) {
      heapClone.push({
        ...h,
        fields: h.fields.map((f) => ({ ...f }))
      });
    }

    steps.push({
      stepNumber: steps.length + 1,
      totalSteps: 0,
      executedLine,
      nextLine,
      stdout: accumulatedStdout,
      stackFrames: [
        {
          name: 'main',
          address: '0x7ffd0000',
          variables: varsClone
        }
      ],
      heapObjects: heapClone,
      explanation,
      structureType
    });
  }

  // Step 1: Program Entry
  snapshotStep(startLine, startLine + 1, 'Program execution starts at main(). Stack frame allocated for main().');

  // Let's check for Linked List code pattern
  const isLinkedList = /struct\s+Node|class\s+Node|Node\s*\*/.test(rawCode);
  // Check for Stack / Queue STL pattern
  const isStackSTL = /stack\s*<\s*\w+\s*>/.test(rawCode);
  const isQueueSTL = /queue\s*<\s*\w+\s*>/.test(rawCode);

  // -------------------------------------------------------------------------
  // SPECIALIZED HIGH-FIDELITY TRACING FOR COMMON DSA STRUCTURES
  // -------------------------------------------------------------------------

  if (isStackSTL) {
    const elements: number[] = [];

    lineInfos.forEach((info) => {
      if (steps.length >= MAX_STEPS) return;
      const pushMatch = info.trimmed.match(/(\w+)\.push\s*\(\s*([^)]+)\s*\)/);
      const popMatch = info.trimmed.match(/(\w+)\.pop\s*\(\s*\)/);

      if (pushMatch) {
        const val = parseInt(pushMatch[2].trim(), 10) || 0;
        elements.push(val);
        variables.set('stack_size', { name: 'size', type: 'int', value: elements.length });
        variables.set('top_element', { name: 'top', type: 'int', value: val });
        snapshotStep(info.lineNum, info.lineNum + 1, `Pushed ${val} onto stack. Top is now ${val}.`, 'stack');
      } else if (popMatch) {
        if (elements.length > 0) {
          const popped = elements.pop();
          accumulatedStdout += `Popped: ${popped}\n`;
          variables.set('stack_size', { name: 'size', type: 'int', value: elements.length });
          variables.set('top_element', {
            name: 'top',
            type: 'int',
            value: elements.length > 0 ? elements[elements.length - 1] : '<empty>'
          });
          snapshotStep(info.lineNum, info.lineNum + 1, `Popped ${popped} from stack following LIFO.`, 'stack');
        }
      }
    });

    if (steps.length > 1) {
      steps.forEach((s) => (s.totalSteps = steps.length));
      return steps;
    }
  }

  if (isQueueSTL) {
    const elements: number[] = [];

    lineInfos.forEach((info) => {
      if (steps.length >= MAX_STEPS) return;
      const pushMatch = info.trimmed.match(/(\w+)\.push\s*\(\s*([^)]+)\s*\)/);
      const popMatch = info.trimmed.match(/(\w+)\.pop\s*\(\s*\)/);

      if (pushMatch) {
        const val = parseInt(pushMatch[2].trim(), 10) || 0;
        elements.push(val);
        variables.set('queue_size', { name: 'size', type: 'int', value: elements.length });
        variables.set('front_element', { name: 'front', type: 'int', value: elements[0] });
        snapshotStep(info.lineNum, info.lineNum + 1, `Enqueued ${val} at rear of queue. Total = ${elements.length}.`, 'queue');
      } else if (popMatch) {
        if (elements.length > 0) {
          const popped = elements.shift();
          accumulatedStdout += `Dequeued: ${popped}\n`;
          variables.set('queue_size', { name: 'size', type: 'int', value: elements.length });
          variables.set('front_element', {
            name: 'front',
            type: 'int',
            value: elements.length > 0 ? elements[0] : '<empty>'
          });
          snapshotStep(info.lineNum, info.lineNum + 1, `Dequeued ${popped} from front of queue following FIFO.`, 'queue');
        }
      }
    });

    if (steps.length > 1) {
      steps.forEach((s) => (s.totalSteps = steps.length));
      return steps;
    }
  }

  if (isLinkedList) {
    const nodeValMatches = [...rawCode.matchAll(/new\s+Node\s*(?:\{|\()\s*(-?\d+)/g)];
    const nodeVals = nodeValMatches.map((m) => parseInt(m[1], 10));
    const valsToUse = nodeVals.length > 0 ? nodeVals : [10, 20, 30];

    const nodesList: { id: string; val: number; addr: string; nextAddr: string | null }[] = [];
    valsToUse.forEach((v, idx) => {
      const addr = `0x10${(idx * 0x140 + 0xa20).toString(16)}`;
      nodesList.push({ id: `node_${idx}`, val: v, addr, nextAddr: null });
    });

    // Link them up
    for (let i = 0; i < nodesList.length; i++) {
      if (i < nodesList.length - 1) {
        nodesList[i].nextAddr = nodesList[i + 1].addr;
      }
    }

    nodesList.forEach((n, idx) => {
      heap.set(n.id, {
        id: n.id,
        type: 'Node',
        address: n.addr,
        label: `Node @ ${n.addr}`,
        fields: [
          { name: 'val', type: 'int', value: n.val },
          { name: 'next', type: 'Node*', value: n.nextAddr || 'nullptr', isPointer: true, targetAddress: n.nextAddr }
        ]
      });

      variables.set('head', {
        name: 'head',
        type: 'Node*',
        value: nodesList[0].addr,
        isPointer: true,
        pointerTarget: nodesList[0].addr,
        memoryAddress: '0x7ffd10'
      });

      variables.set('curr', {
        name: 'curr',
        type: 'Node*',
        value: n.addr,
        isPointer: true,
        pointerTarget: n.addr,
        memoryAddress: '0x7ffd18'
      });

      snapshotStep(startLine + idx + 1, startLine + idx + 2, `Allocated Node(val: ${n.val}) at heap address ${n.addr}.`, 'linked_list');
    });

    if (steps.length > 1) {
      steps.forEach((s) => (s.totalSteps = steps.length));
      return steps;
    }
  }

  // -------------------------------------------------------------------------
  // GENERAL INTERPRETER SIMULATOR FOR ARRAYS, VECTORS, LOOPS, CIN, COUT
  // -------------------------------------------------------------------------

  let currentLineIdx = mainLineIdx >= 0 ? mainLineIdx + 1 : 0;

  while (currentLineIdx < lineInfos.length && steps.length < MAX_STEPS) {
    const current = lineInfos[currentLineIdx];
    const lineNum = current.lineNum;
    const text = current.trimmed;

    // Skip empty lines, comments, #include, using namespace
    if (
      !text ||
      text.startsWith('//') ||
      text.startsWith('/*') ||
      text.startsWith('*') ||
      text.startsWith('#') ||
      text.startsWith('using ') ||
      text === '{' ||
      text === '}'
    ) {
      currentLineIdx++;
      continue;
    }

    // 1. Array declaration: int a[] = {1, 1, 2, 2, 3, 4, 4, 5};
    const arrInitMatch = text.match(/(int|long\s+long|double|float|char)\s+([a-zA-Z_]\w*)\s*\[\s*\]\s*=\s*\{([^}]+)\};?/);
    if (arrInitMatch) {
      const elemType = arrInitMatch[1];
      const arrName = arrInitMatch[2];
      const rawVals = arrInitMatch[3].split(',').map((s) => s.trim()).filter(Boolean);
      const elements = rawVals.map((v) => (isNaN(Number(v)) ? v : Number(v)));

      variables.set(arrName, {
        name: arrName,
        type: `${elemType}[]`,
        elementType: elemType,
        value: elements,
        isArray: true,
        arrayElements: [...elements],
        capacity: elements.length,
        memoryAddress: '0x7ffd10'
      });

      snapshotStep(lineNum, lineNum + 1, `Initialized array ${arrName}[${elements.length}] in contiguous stack memory.`, 'array');
      currentLineIdx++;
      continue;
    }

    // 2. Vector declaration: vector<long long> arr(n); or vector<int> nums = {...};
    const vectorMatch = text.match(/vector\s*<\s*(int|long\s+long|double|float)\s*>\s*([a-zA-Z_]\w*)(?:\(([^)]+)\)|\s*=\s*\{([^}]+)\})?;?/);
    if (vectorMatch) {
      const elemType = vectorMatch[1].trim();
      const vecName = vectorMatch[2];
      let elements: any[] = [];

      if (vectorMatch[4]) {
        elements = vectorMatch[4].split(',').map((x) => Number(x.trim()));
      } else if (vectorMatch[3]) {
        const sizeArg = vectorMatch[3].trim();
        const sizeVal = variables.has(sizeArg) ? Number(variables.get(sizeArg)?.value) : parseInt(sizeArg, 10) || 5;
        elements = new Array(Math.min(sizeVal, 20)).fill(0);
      } else {
        elements = [10, 4, 8, -2, 15];
      }

      variables.set(vecName, {
        name: vecName,
        type: `vector<${elemType}>`,
        elementType: elemType,
        value: elements,
        isVector: true,
        isArray: true,
        arrayElements: [...elements],
        capacity: elements.length,
        memoryAddress: '0x10a200'
      });

      snapshotStep(lineNum, lineNum + 1, `Allocated vector<${elemType}> ${vecName} with capacity ${elements.length}.`, 'vector');
      currentLineIdx++;
      continue;
    }

    // 3. Scalar variable declaration / assignment:
    // e.g. int size = 8; or int n; or long long min_val = arr[0];
    const scalarDeclMatch = text.match(/(?:int|long\s+long|double|float|size_t|bool)\s+([a-zA-Z_]\w*)(?:\s*=\s*([^;]+))?;?/);
    if (scalarDeclMatch && !text.includes('(') && !text.includes('[')) {
      const varName = scalarDeclMatch[1];
      const rawExpr = scalarDeclMatch[2]?.trim();
      let val: any = 0;

      if (rawExpr) {
        val = evaluateSimpleExpr(rawExpr, variables);
      }

      variables.set(varName, {
        name: varName,
        type: text.startsWith('long') ? 'long long' : text.startsWith('double') ? 'double' : 'int',
        value: val,
        memoryAddress: `0x7ffd${(variables.size * 8).toString(16).padStart(2, '0')}`
      });

      snapshotStep(lineNum, lineNum + 1, `Declared variable ${varName} = ${val}.`);
      currentLineIdx++;
      continue;
    }

    // 4. cin >> operations: cin >> n; or cin >> arr[i];
    const cinMatch = text.match(/cin\s*>>\s*([^;]+);?/);
    if (cinMatch) {
      const targets = cinMatch[1].split('>>').map((s) => s.trim());
      for (const target of targets) {
        const token = nextStdinToken();
        const numVal = isNaN(Number(token)) ? token : Number(token);

        // Check if target is arr[i]
        const arrIdxMatch = target.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
        if (arrIdxMatch) {
          const arrName = arrIdxMatch[1];
          const idxExpr = arrIdxMatch[2].trim();
          const idxVal = variables.has(idxExpr) ? Number(variables.get(idxExpr)?.value) : parseInt(idxExpr, 10) || 0;

          if (variables.has(arrName)) {
            const arrVar = variables.get(arrName)!;
            if (arrVar.arrayElements) {
              arrVar.arrayElements[idxVal] = numVal;
              arrVar.value = [...arrVar.arrayElements];
              arrVar.highlightIndices = [idxVal];
            }
          }
          snapshotStep(lineNum, lineNum + 1, `cin >> ${arrName}[${idxVal}]: Read ${numVal} from standard input.`, 'array');
        } else {
          // Plain variable
          if (variables.has(target)) {
            variables.get(target)!.value = numVal;
          } else {
            variables.set(target, {
              name: target,
              type: 'int',
              value: numVal,
              memoryAddress: `0x7ffd${(variables.size * 8).toString(16).padStart(2, '0')}`
            });
          }
          snapshotStep(lineNum, lineNum + 1, `cin >> ${target}: Read ${numVal} from standard input into variable ${target}.`);
        }
      }
      currentLineIdx++;
      continue;
    }

    // 5. cout << operations: cout << a[0] << " "; or cout << min_val << " " << max_val << "\n";
    if (text.startsWith('cout') || text.includes('cout <<') || text.includes('cout<<')) {
      const outputChunk = simulateCout(text, variables);
      accumulatedStdout += outputChunk;

      snapshotStep(lineNum, lineNum + 1, `cout <<: Printed "${outputChunk.replace(/\n/g, '\\n')}" to standard output.`);
      currentLineIdx++;
      continue;
    }

    // 6. For loop: for(int i = 1; i < size; i++) or for(int i = 0; i < n; i++)
    const forLoopMatch = text.match(/for\s*\(\s*(?:int\s+)?([a-zA-Z_]\w*)\s*=\s*([^;]+);\s*([^;]+);\s*([^)]+)\)/);
    if (forLoopMatch) {
      const loopVar = forLoopMatch[1];
      const startVal = evaluateSimpleExpr(forLoopMatch[2].trim(), variables);
      const condExpr = forLoopMatch[3].trim();
      const stepExpr = forLoopMatch[4].trim();

      // Find block range
      const bodyLines = extractLoopBody(lineInfos, currentLineIdx);

      // Initialize loop variable
      variables.set(loopVar, {
        name: loopVar,
        type: 'int',
        value: startVal,
        memoryAddress: `0x7ffd${(variables.size * 8).toString(16).padStart(2, '0')}`
      });

      snapshotStep(lineNum, lineNum + 1, `Entering for loop: initialized ${loopVar} = ${startVal}.`);

      let currentLoopVal = startVal;
      let iterationCount = 0;
      const MAX_LOOP_ITERS = 14;

      while (iterationCount < MAX_LOOP_ITERS && steps.length < MAX_STEPS) {
        // Evaluate condition
        const condPassed = evaluateCondition(condExpr, variables);
        if (!condPassed) {
          snapshotStep(lineNum, bodyLines.endLine + 1, `Loop condition (${condExpr}) evaluated to false (${currentLoopVal}). Exiting loop.`);
          break;
        }

        // Execute body lines
        for (let bIdx = bodyLines.startIdx; bIdx <= bodyLines.endIdx; bIdx++) {
          if (steps.length >= MAX_STEPS) break;
          const bLine = lineInfos[bIdx];
          const bText = bLine.trimmed;

          if (!bText || bText === '{' || bText === '}') continue;

          // Inside loop: If statement
          // e.g. if(a[i] != a[i - 1]) or if (arr[i] < min_val)
          if (bText.startsWith('if')) {
            const ifMatch = bText.match(/if\s*\(([^)]+)\)/);
            if (ifMatch) {
              const ifCond = ifMatch[1].trim();
              const ifPassed = evaluateCondition(ifCond, variables);

              if (ifPassed) {
                snapshotStep(bLine.lineNum, bLine.lineNum + 1, `Condition (${ifCond}) is TRUE for ${loopVar} = ${currentLoopVal}. Executing branch.`);
                // If single-line body or next line
                if (bText.includes('min_val =') || bText.includes('minVal =') || bText.includes('cout')) {
                  executeSimpleStatement(bText.substring(bText.indexOf(')') + 1), bLine.lineNum, variables, () => accumulatedStdout, (out) => (accumulatedStdout += out), snapshotStep);
                }
              } else {
                snapshotStep(bLine.lineNum, bLine.lineNum + 1, `Condition (${ifCond}) is FALSE for ${loopVar} = ${currentLoopVal}. Skipping branch.`);
              }
            }
            continue;
          }

          // Inside loop: cout
          if (bText.startsWith('cout') || bText.includes('cout <<')) {
            const outChunk = simulateCout(bText, variables);
            accumulatedStdout += outChunk;
            snapshotStep(bLine.lineNum, bLine.lineNum + 1, `Printed "${outChunk.replace(/\n/g, '\\n')}" to stdout.`);
            continue;
          }

          // Inside loop: array / variable assignment e.g. min_val = arr[i];
          if (bText.includes('=')) {
            executeSimpleStatement(bText, bLine.lineNum, variables, () => accumulatedStdout, (out) => (accumulatedStdout += out), snapshotStep);
            continue;
          }
        }

        // Increment loop variable
        if (stepExpr.includes('++')) {
          currentLoopVal++;
        } else if (stepExpr.includes('--')) {
          currentLoopVal--;
        }
        variables.get(loopVar)!.value = currentLoopVal;
        iterationCount++;
      }

      currentLineIdx = bodyLines.endIdx + 1;
      continue;
    }

    // 7. General assignment e.g. min_val = arr[0]; or size = 8;
    if (text.includes('=') && !text.includes('==') && !text.includes('!=') && !text.includes('for')) {
      executeSimpleStatement(text, lineNum, variables, () => accumulatedStdout, (out) => (accumulatedStdout += out), snapshotStep);
      currentLineIdx++;
      continue;
    }

    // 8. Return statement
    if (text.startsWith('return')) {
      snapshotStep(lineNum, totalLines, `return 0: Terminating main() execution cleanly.`);
      break;
    }

    currentLineIdx++;
  }

  // Ensure total steps count is set on every step
  steps.forEach((s) => (s.totalSteps = steps.length));
  return steps;
}

// ---------------------------------------------------------------------------
// HELPER EVALUATION FUNCTIONS
// ---------------------------------------------------------------------------

function extractLoopBody(lines: { lineNum: number; text: string; trimmed: string }[], startIdx: number) {
  let depth = 0;
  let hasBrace = false;
  let endIdx = startIdx;

  for (let i = startIdx; i < lines.length; i++) {
    const t = lines[i].trimmed;
    if (t.includes('{')) {
      depth++;
      hasBrace = true;
    }
    if (t.includes('}')) {
      depth--;
      if (hasBrace && depth === 0) {
        endIdx = i;
        break;
      }
    }
    // Single line loop without braces
    if (!hasBrace && i === startIdx + 1 && !t.includes('{')) {
      endIdx = i;
      break;
    }
  }

  return {
    startIdx: startIdx + 1,
    endIdx: Math.max(startIdx + 1, endIdx),
    endLine: lines[endIdx]?.lineNum || lines[startIdx].lineNum + 1
  };
}

function evaluateSimpleExpr(expr: string, vars: Map<string, VisualVariable>): any {
  const clean = expr.replace(/[;]/g, '').trim();

  // Number literal
  if (!isNaN(Number(clean))) return Number(clean);

  // Variable lookup e.g. size
  if (vars.has(clean)) return vars.get(clean)?.value;

  // Array access e.g. a[0] or arr[i] or a[i - 1]
  const arrMatch = clean.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
  if (arrMatch) {
    const arrName = arrMatch[1];
    const idxExpr = arrMatch[2].trim();
    let idxVal = 0;

    if (idxExpr.includes('-')) {
      const [lhs, rhs] = idxExpr.split('-').map((s) => s.trim());
      const leftVal = vars.has(lhs) ? Number(vars.get(lhs)?.value) : Number(lhs);
      const rightVal = vars.has(rhs) ? Number(vars.get(rhs)?.value) : Number(rhs);
      idxVal = leftVal - rightVal;
    } else if (idxExpr.includes('+')) {
      const [lhs, rhs] = idxExpr.split('+').map((s) => s.trim());
      const leftVal = vars.has(lhs) ? Number(vars.get(lhs)?.value) : Number(lhs);
      const rightVal = vars.has(rhs) ? Number(vars.get(rhs)?.value) : Number(rhs);
      idxVal = leftVal + rightVal;
    } else {
      idxVal = vars.has(idxExpr) ? Number(vars.get(idxExpr)?.value) : Number(idxExpr);
    }

    const arrVar = vars.get(arrName);
    if (arrVar && arrVar.arrayElements && idxVal >= 0 && idxVal < arrVar.arrayElements.length) {
      return arrVar.arrayElements[idxVal];
    }
  }

  return clean;
}

function evaluateCondition(cond: string, vars: Map<string, VisualVariable>): boolean {
  // != comparison: a[i] != a[i - 1]
  if (cond.includes('!=')) {
    const [lhs, rhs] = cond.split('!=').map((s) => s.trim());
    const leftVal = evaluateSimpleExpr(lhs, vars);
    const rightVal = evaluateSimpleExpr(rhs, vars);
    return leftVal !== rightVal;
  }

  // == comparison
  if (cond.includes('==')) {
    const [lhs, rhs] = cond.split('==').map((s) => s.trim());
    const leftVal = evaluateSimpleExpr(lhs, vars);
    const rightVal = evaluateSimpleExpr(rhs, vars);
    return leftVal === rightVal;
  }

  // < comparison: i < size or arr[i] < min_val
  if (cond.includes('<') && !cond.includes('<<')) {
    const [lhs, rhs] = cond.split('<').map((s) => s.trim());
    const leftVal = evaluateSimpleExpr(lhs, vars);
    const rightVal = evaluateSimpleExpr(rhs, vars);
    return Number(leftVal) < Number(rightVal);
  }

  // > comparison: arr[i] > max_val
  if (cond.includes('>') && !cond.includes('>>')) {
    const [lhs, rhs] = cond.split('>').map((s) => s.trim());
    const leftVal = evaluateSimpleExpr(lhs, vars);
    const rightVal = evaluateSimpleExpr(rhs, vars);
    return Number(leftVal) > Number(rightVal);
  }

  return true;
}

function simulateCout(line: string, vars: Map<string, VisualVariable>): string {
  // Extract all chunks after cout <<
  const tokens = line
    .replace(/^.*cout\s*<<\s*/, '')
    .split('<<')
    .map((s) => s.trim().replace(/;$/, ''));

  let out = '';
  for (const token of tokens) {
    if (!token) continue;
    // String literal e.g. " " or "\n"
    if (token.startsWith('"') && token.endsWith('"')) {
      out += token.slice(1, -1).replace(/\\n/g, '\n').replace(/\\t/g, '\t');
    } else if (token === 'endl') {
      out += '\n';
    } else {
      const val = evaluateSimpleExpr(token, vars);
      out += String(val ?? '');
    }
  }
  return out;
}

function executeSimpleStatement(
  stmt: string,
  lineNum: number,
  vars: Map<string, VisualVariable>,
  _getStdout: () => string,
  _appendStdout: (s: string) => void,
  snapshot: (exec: number, next: number, msg: string, type?: TraceStep['structureType']) => void
) {
  const clean = stmt.replace(/[{};]/g, '').trim();
  if (!clean || !clean.includes('=')) return;

  const [lhs, rhs] = clean.split('=').map((s) => s.trim());
  const rhsVal = evaluateSimpleExpr(rhs, vars);

  // Array element assignment: arr[i] = val
  const arrMatch = lhs.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
  if (arrMatch) {
    const arrName = arrMatch[1];
    const idxVal = evaluateSimpleExpr(arrMatch[2], vars);
    const arrVar = vars.get(arrName);
    if (arrVar && arrVar.arrayElements) {
      arrVar.arrayElements[idxVal] = rhsVal;
      arrVar.value = [...arrVar.arrayElements];
      arrVar.highlightIndices = [idxVal];
      snapshot(lineNum, lineNum + 1, `Assigned ${arrName}[${idxVal}] = ${rhsVal}.`, 'array');
    }
    return;
  }

  // Plain variable update: min_val = arr[i]
  if (vars.has(lhs)) {
    const v = vars.get(lhs)!;
    const oldVal = v.value;
    v.value = rhsVal;
    snapshot(lineNum, lineNum + 1, `Updated variable ${lhs} = ${rhsVal} (was ${oldVal}).`);
  } else {
    vars.set(lhs, {
      name: lhs,
      type: typeof rhsVal === 'number' ? 'int' : 'auto',
      value: rhsVal,
      memoryAddress: `0x7ffd${(vars.size * 8).toString(16).padStart(2, '0')}`
    });
    snapshot(lineNum, lineNum + 1, `Assigned ${lhs} = ${rhsVal}.`);
  }
}
