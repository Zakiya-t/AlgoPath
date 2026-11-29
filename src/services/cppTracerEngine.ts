// =========================================================================
// TraceON C++ Execution & Memory Tracer Engine (Python Tutor Standard)
// Universal AST & Line-by-Line Stepping Simulator for C++ Algorithms
// Tracks: Stack Frames, Scoped Variables, Contiguous Arrays, Vectors,
// Pointers, Dynamic Heap Nodes, Stdout Stream, Line Execution Arrows
// =========================================================================

export interface PointerMarker {
  varName: string;
  targetIndex: number;
  label?: string;
  color?: string;
}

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
  pointerMarkers?: PointerMarker[];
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
  const lines = rawCode.split('\n');
  const lineInfos = lines.map((text, idx) => {
    // Strip comments while preserving clean code and line numbers
    let codePart = text;
    const commentIdx = text.indexOf('//');
    if (commentIdx >= 0) codePart = text.substring(0, commentIdx);
    return {
      lineNum: idx + 1,
      raw: text,
      clean: codePart.trim()
    };
  });

  // Tokenize standard input (cin >>)
  const stdinClean = (stdin || '')
    .replace(/\\r\\n/g, ' ')
    .replace(/\\n/g, ' ')
    .replace(/\\t/g, ' ')
    .replace(/\r\n/g, ' ')
    .replace(/\n/g, ' ');
  const stdinTokens = stdinClean.trim().split(/\s+/).filter(Boolean);
  let stdinIdx = 0;

  function nextInt(): number {
    if (stdinIdx < stdinTokens.length) {
      const val = parseInt(stdinTokens[stdinIdx++], 10);
      return isNaN(val) ? 0 : val;
    }
    return 0;
  }

  // Memory Environment
  const vars: Map<string, VisualVariable> = new Map();
  const heap: Map<string, HeapObject> = new Map();
  let accumulatedStdout = '';
  const steps: TraceStep[] = [];
  const MAX_STEPS = 160;

  function snapshot(
    execLine: number,
    nextLine: number,
    explanation: string,
    structureType: TraceStep['structureType'] = 'basic'
  ) {
    if (steps.length >= MAX_STEPS) return;

    const varsCopy: VisualVariable[] = [];
    for (const [, v] of vars.entries()) {
      let detectedMarkers: PointerMarker[] = [];
      if ((v.isArray || v.isVector) && v.arrayElements) {
        for (const [otherName, otherVar] of vars.entries()) {
          if (otherName !== v.name && typeof otherVar.value === 'number') {
            const idxVal = otherVar.value;
            if (idxVal >= 0 && idxVal < v.arrayElements.length) {
              const isCommonPointer = /^(i|j|k|l|r|left|right|mid|start|end|low|high|ptr|idx|head|tail|p|cur|minIdx|maxIdx)$/i.test(otherName);
              if (isCommonPointer) {
                detectedMarkers.push({
                  varName: otherName,
                  targetIndex: idxVal,
                  label: `${otherName}=${idxVal}`
                });
              }
            }
          }
        }
      }

      varsCopy.push({
        ...v,
        arrayElements: v.arrayElements ? [...v.arrayElements] : undefined,
        highlightIndices: v.highlightIndices ? [...v.highlightIndices] : undefined,
        pointerMarkers: detectedMarkers.length > 0 ? detectedMarkers : undefined
      });
    }

    const heapCopy: HeapObject[] = [];
    for (const [, h] of heap.entries()) {
      heapCopy.push({
        ...h,
        fields: h.fields.map((f) => ({ ...f }))
      });
    }

    steps.push({
      stepNumber: steps.length + 1,
      totalSteps: 0,
      executedLine: execLine,
      nextLine: Math.max(1, Math.min(nextLine, lines.length)),
      stdout: accumulatedStdout,
      stackFrames: [
        {
          name: 'main',
          address: '0x7ffd0000',
          variables: varsCopy
        }
      ],
      heapObjects: heapCopy,
      explanation,
      structureType
    });
  }

  // Expression Evaluator
  function evalExpr(expr: string): any {
    let s = expr.trim().replace(/;$/, '');
    if (!s) return 0;

    // Number literal
    if (!isNaN(Number(s))) return Number(s);

    // Boolean literals
    if (s === 'true') return true;
    if (s === 'false') return false;

    // Custom helper read_int()
    if (s.includes('read_int()')) {
      return nextInt();
    }

    // std::min(a, b) or min(a, b)
    const minMatch = s.match(/(?:std::)?min\s*\(([^,]+),\s*([^)]+)\)/);
    if (minMatch) {
      return Math.min(Number(evalExpr(minMatch[1])), Number(evalExpr(minMatch[2])));
    }

    // std::max(a, b) or max(a, b)
    const maxMatch = s.match(/(?:std::)?max\s*\(([^,]+),\s*([^)]+)\)/);
    if (maxMatch) {
      return Math.max(Number(evalExpr(maxMatch[1])), Number(evalExpr(maxMatch[2])));
    }

    // Array / Vector methods: arr.size(), arr.empty()
    const sizeMatch = s.match(/([a-zA-Z_]\w*)\.size\(\)/);
    if (sizeMatch) {
      const arrName = sizeMatch[1];
      const arr = vars.get(arrName);
      if (arr && arr.arrayElements) {
        return arr.arrayElements.length;
      }
      return 0;
    }

    const emptyMatch = s.match(/([a-zA-Z_]\w*)\.empty\(\)/);
    if (emptyMatch) {
      const arrName = emptyMatch[1];
      const arr = vars.get(arrName);
      if (arr && arr.arrayElements) {
        return arr.arrayElements.length === 0;
      }
      return true;
    }

    // Array / Vector access: arr[i] or arr[0] or a[i - 1]
    const arrAccess = s.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
    if (arrAccess) {
      const arrName = arrAccess[1];
      const idxVal = Number(evalExpr(arrAccess[2]));
      const arr = vars.get(arrName);
      if (arr && arr.arrayElements && idxVal >= 0 && idxVal < arr.arrayElements.length) {
        return arr.arrayElements[idxVal];
      }
      return 0;
    }

    // Binary operations: +, -, *, /, %
    if (s.includes(' - ') || /^[a-zA-Z_]\w*\s*-\s*\d+$/.test(s)) {
      const parts = s.split('-');
      return Number(evalExpr(parts[0])) - Number(evalExpr(parts[1]));
    }
    if (s.includes(' + ') || /^[a-zA-Z_]\w*\s*\+\s*\d+$/.test(s)) {
      const parts = s.split('+');
      return Number(evalExpr(parts[0])) + Number(evalExpr(parts[1]));
    }
    if (s.includes(' * ')) {
      const parts = s.split('*');
      return Number(evalExpr(parts[0])) * Number(evalExpr(parts[1]));
    }
    if (s.includes(' / ')) {
      const parts = s.split('/');
      const r = Number(evalExpr(parts[1]));
      return r !== 0 ? Math.floor(Number(evalExpr(parts[0])) / r) : 0;
    }
    if (s.includes(' % ')) {
      const parts = s.split('%');
      const r = Number(evalExpr(parts[1]));
      return r !== 0 ? Number(evalExpr(parts[0])) % r : 0;
    }

    // Variable lookup
    if (vars.has(s)) {
      return vars.get(s)!.value;
    }

    return s;
  }

  // Condition Evaluator
  function evalCond(cond: string): boolean {
    let c = cond.trim();
    if (c.startsWith('(') && c.endsWith(')')) {
      c = c.substring(1, c.length - 1).trim();
    }

    if (c.includes('!=')) {
      const [l, r] = c.split('!=').map(evalExpr);
      return l !== r;
    }
    if (c.includes('==')) {
      const [l, r] = c.split('==').map(evalExpr);
      return l === r;
    }
    if (c.includes('<=') && !c.includes('<<')) {
      const [l, r] = c.split('<=').map(evalExpr);
      return Number(l) <= Number(r);
    }
    if (c.includes('>=') && !c.includes('>>')) {
      const [l, r] = c.split('>=').map(evalExpr);
      return Number(l) >= Number(r);
    }
    if (c.includes('<') && !c.includes('<<')) {
      const [l, r] = c.split('<').map(evalExpr);
      return Number(l) < Number(r);
    }
    if (c.includes('>') && !c.includes('>>')) {
      const [l, r] = c.split('>').map(evalExpr);
      return Number(l) > Number(r);
    }

    const single = evalExpr(c);
    return Boolean(single && single !== 0);
  }

  // Linked list special handling
  const isLinkedList = /struct\s+Node|class\s+Node|Node\s*\*/.test(rawCode);
  if (isLinkedList) {
    const nodeValMatches = [...rawCode.matchAll(/new\s+Node\s*(?:\{|\()\s*(-?\d+)/g)];
    const nodeVals = nodeValMatches.map((m) => parseInt(m[1], 10));
    const valsToUse = nodeVals.length > 0 ? nodeVals : [10, 20, 30];

    const nodesList: { id: string; val: number; addr: string; nextAddr: string | null }[] = [];
    valsToUse.forEach((v, idx) => {
      const addr = `0x10${(idx * 0x140 + 0xa20).toString(16)}`;
      nodesList.push({ id: `node_${idx}`, val: v, addr, nextAddr: null });
    });

    for (let i = 0; i < nodesList.length; i++) {
      if (i < nodesList.length - 1) {
        nodesList[i].nextAddr = nodesList[i + 1].addr;
      }
    }

    const mainIdx = lineInfos.findIndex((l) => l.clean.includes('main(') || l.clean.includes('main ()'));
    const startLine = mainIdx >= 0 ? lineInfos[mainIdx].lineNum : 1;
    snapshot(startLine, startLine + 1, 'Program begins execution at main(). Stack frame allocated.', 'linked_list');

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

      vars.set('head', {
        name: 'head',
        type: 'Node*',
        value: nodesList[0].addr,
        isPointer: true,
        pointerTarget: nodesList[0].addr,
        memoryAddress: '0x7ffd10'
      });

      vars.set('curr', {
        name: 'curr',
        type: 'Node*',
        value: n.addr,
        isPointer: true,
        pointerTarget: n.addr,
        memoryAddress: '0x7ffd18'
      });

      snapshot(startLine + idx + 1, startLine + idx + 2, `Allocated Node(val: ${n.val}) at heap address ${n.addr}.`, 'linked_list');
    });

    if (steps.length > 1) {
      steps.forEach((s) => (s.totalSteps = steps.length));
      return steps;
    }
  }

  // Find main() function
  const mainIdx = lineInfos.findIndex((l) => l.clean.includes('main(') || l.clean.includes('main ()'));
  let curIdx = mainIdx >= 0 ? mainIdx : 0;

  // Step-by-step main execution loop
  while (curIdx < lineInfos.length && steps.length < MAX_STEPS) {
    const info = lineInfos[curIdx];
    const lineNum = info.lineNum;
    const text = info.clean;

    // Skip empty lines, standalone braces, comments, include headers
    if (!text || text === '{' || text === '}' || text.startsWith('#') || text.startsWith('using ')) {
      curIdx++;
      continue;
    }

    // 1. main() entry
    if (text.includes('main(') || text.includes('main ()')) {
      snapshot(lineNum, lineNum + 1, 'Program execution starts at main(). Stack frame allocated.');
      curIdx++;
      continue;
    }

    // 2. IO speedups: ios::sync_with_stdio(false); or cin.tie(nullptr);
    if (text.includes('sync_with_stdio') || text.includes('cin.tie')) {
      snapshot(lineNum, lineNum + 1, 'Synchronizing fast standard I/O streams.');
      curIdx++;
      continue;
    }

    // 3. cin inside conditionals: if (!(cin >> n)) return 0;
    if (text.includes('cin >>') && text.startsWith('if')) {
      const matchTarget = text.match(/cin\s*>>\s*([a-zA-Z_]\w*)/);
      if (matchTarget) {
        const varName = matchTarget[1];
        const val = nextInt();
        vars.set(varName, { name: varName, type: 'int', value: val });
        snapshot(lineNum, lineNum + 1, `cin >> ${varName}: Read ${val} from standard input stream.`);
      }
      curIdx++;
      continue;
    }

    // 4. Standalone cin >> operations: cin >> n; or cin >> a >> b;
    if (text.startsWith('cin >>') || text.includes('cin >>')) {
      const targets = text.replace(/^.*cin\s*>>\s*/, '').split('>>').map((s) => s.trim().replace(/;$/, ''));
      for (const target of targets) {
        const arrAccess = target.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
        if (arrAccess) {
          const arrName = arrAccess[1];
          const idxVal = Number(evalExpr(arrAccess[2]));
          const val = nextInt();
          const arr = vars.get(arrName);
          if (arr && arr.arrayElements) {
            arr.arrayElements[idxVal] = val;
            arr.highlightIndices = [idxVal];
          }
          snapshot(lineNum, lineNum + 1, `cin >> ${arrName}[${idxVal}]: Read ${val} into array element.`);
        } else {
          const val = nextInt();
          if (vars.has(target)) {
            vars.get(target)!.value = val;
          } else {
            vars.set(target, { name: target, type: 'int', value: val });
          }
          snapshot(lineNum, lineNum + 1, `cin >> ${target}: Read ${val} from standard input.`);
        }
      }
      curIdx++;
      continue;
    }

    // 5. Vector declaration: vector<long long> arr(n); or vector<int> arr = {...};
    const vecDecl = text.match(/^vector\s*<\s*(long\s+long|int|double|float)\s*>\s*([a-zA-Z_]\w*)(?:\s*\(\s*([^)]+)\s*\)|\s*=\s*\{([^}]+)\})?;?/);
    if (vecDecl) {
      const elemType = vecDecl[1].trim();
      const name = vecDecl[2].trim();
      const sizeExpr = vecDecl[3];
      const inlineVals = vecDecl[4];

      let elements: any[] = [];
      let capacity = 5;

      if (inlineVals) {
        elements = inlineVals.split(',').map((x) => Number(evalExpr(x.trim())));
        capacity = elements.length;
      } else if (sizeExpr) {
        const rawSize = evalExpr(sizeExpr);
        capacity = isNaN(Number(rawSize)) ? 5 : Math.max(1, Math.min(Number(rawSize), 50));
        elements = new Array(capacity).fill(0);
      } else {
        elements = [0, 0, 0, 0, 0];
      }

      vars.set(name, {
        name,
        type: `vector<${elemType} int>`,
        elementType: elemType,
        value: elements,
        isArray: true,
        isVector: true,
        arrayElements: elements,
        capacity
      });
      snapshot(lineNum, lineNum + 1, `Allocated vector<${elemType}> ${name} with capacity ${capacity}.`, 'vector');
      curIdx++;
      continue;
    }

    // 6. C-style Array declaration: int arr[] = {1, 2, 3};
    const arrDecl = text.match(/^(int|long\s+long|double|float|char)\s+([a-zA-Z_]\w*)\s*\[\s*\]\s*=\s*\{([^}]+)\};?/);
    if (arrDecl) {
      const elemType = arrDecl[1].trim();
      const name = arrDecl[2].trim();
      const elements = arrDecl[3].split(',').map((x) => Number(evalExpr(x.trim())));
      vars.set(name, {
        name,
        type: `${elemType}[]`,
        elementType: elemType,
        value: elements,
        isArray: true,
        arrayElements: elements,
        capacity: elements.length
      });
      snapshot(lineNum, lineNum + 1, `Initialized array ${name}[${elements.length}] in stack memory.`, 'array');
      curIdx++;
      continue;
    }

    // 7. Scalar declaration: int n = read_int(); or long long minVal = arr[0]; or int i = 0;
    const scalarDecl = text.match(/^(int|long\s+long|double|float|size_t|bool|char)\s+([a-zA-Z_]\w*)\s*(?:=\s*([^;]+))?;?/);
    if (scalarDecl && !scalarDecl[2].includes('[')) {
      const type = scalarDecl[1].trim();
      const name = scalarDecl[2].trim();
      const expr = scalarDecl[3];
      const val = expr ? evalExpr(expr) : 0;
      vars.set(name, {
        name,
        type: type === 'long long' ? 'long long' : type,
        value: val
      });
      snapshot(lineNum, lineNum + 1, `Declared variable ${name} = ${val}.`);
      curIdx++;
      continue;
    }

    // 8. For loop: for (int i = 0; i < n; i++) { ... }
    const forMatch = text.match(/^for\s*\(\s*(?:(?:int|size_t)\s+)?([a-zA-Z_]\w*)\s*=\s*([^;]+);\s*([^;]+);\s*([^)]+)\)/);
    if (forMatch) {
      const loopVar = forMatch[1];
      const startVal = Number(evalExpr(forMatch[2]));
      const condExpr = forMatch[3];
      const stepExpr = forMatch[4];

      vars.set(loopVar, { name: loopVar, type: 'int', value: startVal });
      snapshot(lineNum, lineNum + 1, `for loop entry: initialized ${loopVar} = ${startVal}.`);

      // Find block boundaries
      let bodyStart = curIdx + 1;
      let bodyEnd = bodyStart;
      let depth = 0;
      let foundBrace = false;

      for (let i = curIdx; i < lineInfos.length; i++) {
        if (lineInfos[i].clean.includes('{')) {
          depth++;
          foundBrace = true;
        }
        if (lineInfos[i].clean.includes('}')) {
          depth--;
          if (foundBrace && depth === 0) {
            bodyEnd = i;
            break;
          }
        }
      }

      // Loop execution
      let curVal = startVal;
      let iter = 0;
      const MAX_ITERS = 30;

      while (iter < MAX_ITERS && steps.length < MAX_STEPS) {
        vars.set(loopVar, { name: loopVar, type: 'int', value: curVal });

        if (!evalCond(condExpr)) {
          snapshot(lineNum, lineInfos[bodyEnd].lineNum + 1, `Loop condition (${condExpr}) is false for ${loopVar} = ${curVal}. Exiting loop.`);
          break;
        }

        // Loop header step
        snapshot(lineNum, lineInfos[bodyStart].lineNum, `Loop iteration: ${loopVar} = ${curVal}.`);

        // Execute body lines
        for (let b = bodyStart; b <= bodyEnd; b++) {
          if (steps.length >= MAX_STEPS) break;
          const bInfo = lineInfos[b];
          const bText = bInfo.clean;
          if (!bText || bText === '{' || bText === '}') continue;

          // cin >> arr[i]; inside loop
          const cinArrMatch = bText.match(/cin\s*>>\s*([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
          if (cinArrMatch) {
            const arrName = cinArrMatch[1];
            const idxVal = Number(evalExpr(cinArrMatch[2]));
            const val = nextInt();
            const arr = vars.get(arrName);
            if (arr && arr.arrayElements) {
              arr.arrayElements[idxVal] = val;
              arr.highlightIndices = [idxVal];
            }
            snapshot(bInfo.lineNum, bInfo.lineNum + 1, `cin >> ${arrName}[${idxVal}]: Read ${val}.`, 'vector');
            continue;
          }

          // if statement inside loop
          // e.g. if (arr[i] < minVal) minVal = arr[i];
          const ifMatch = bText.match(/if\s*\(([^)]+)\)\s*(.*)/);
          if (ifMatch) {
            const ifCond = ifMatch[1];
            const ifBody = ifMatch[2].trim();
            const passed = evalCond(ifCond);

            if (passed) {
              if (ifBody) {
                const assignMatch = ifBody.match(/([a-zA-Z_]\w*)\s*=\s*([^;]+);?/);
                if (assignMatch) {
                  const lhs = assignMatch[1].trim();
                  const rhs = assignMatch[2].trim();
                  const rhsVal = evalExpr(rhs);
                  if (vars.has(lhs)) {
                    vars.get(lhs)!.value = rhsVal;
                  } else {
                    vars.set(lhs, { name: lhs, type: 'long long', value: rhsVal });
                  }
                }
              }
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `Condition (${ifCond}) is TRUE for ${loopVar} = ${curVal}. Branch executed.`);
            } else {
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `Condition (${ifCond}) is FALSE for ${loopVar} = ${curVal}. Skipped.`);
            }
            continue;
          }

          // Array element assignment inside loop: arr[i] = expr;
          const arrAssign = bText.match(/^([a-zA-Z_]\w*)\s*\[([^\]]+)\]\s*=\s*([^;]+);?/);
          if (arrAssign) {
            const arrName = arrAssign[1];
            const idxVal = Number(evalExpr(arrAssign[2]));
            const rhsVal = evalExpr(arrAssign[3]);
            const arr = vars.get(arrName);
            if (arr && arr.arrayElements && idxVal >= 0 && idxVal < arr.arrayElements.length) {
              arr.arrayElements[idxVal] = rhsVal;
              arr.highlightIndices = [idxVal];
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `Updated ${arrName}[${idxVal}] = ${rhsVal}.`, 'vector');
            }
            continue;
          }

          // push_back inside loop
          const pbMatch = bText.match(/^([a-zA-Z_]\w*)\.push_back\s*\(([^)]+)\);?/);
          if (pbMatch) {
            const arrName = pbMatch[1];
            const val = Number(evalExpr(pbMatch[2]));
            const arr = vars.get(arrName);
            if (arr) {
              if (!arr.arrayElements) arr.arrayElements = [];
              arr.arrayElements.push(val);
              arr.highlightIndices = [arr.arrayElements.length - 1];
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `${arrName}.push_back(${val}): dynamically appended element at index ${arr.arrayElements.length - 1}.`, 'vector');
            }
            continue;
          }

          // Plain assignment inside loop e.g. sum += arr[i];
          if (bText.includes('=') && !bText.includes('==') && !bText.includes('!=')) {
            const assignMatch = bText.match(/([a-zA-Z_]\w*)\s*([+\-*/]?=)\s*([^;]+);?/);
            if (assignMatch) {
              const lhs = assignMatch[1].trim();
              const op = assignMatch[2].trim();
              const rhsVal = evalExpr(assignMatch[3].trim());
              if (vars.has(lhs)) {
                if (op === '+=') vars.get(lhs)!.value += rhsVal;
                else if (op === '-=') vars.get(lhs)!.value -= rhsVal;
                else vars.get(lhs)!.value = rhsVal;
              }
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `Updated ${lhs} ${op} ${rhsVal}.`);
            }
            continue;
          }

          // swap inside loop
          const swapMatch = bText.match(/swap\s*\(\s*([^,]+),\s*([^)]+)\)/);
          if (swapMatch) {
            const lExpr = swapMatch[1].trim();
            const rExpr = swapMatch[2].trim();
            const lArr = lExpr.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
            const rArr = rExpr.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
            if (lArr && rArr) {
              const arrName = lArr[1];
              const lIdx = Number(evalExpr(lArr[2]));
              const rIdx = Number(evalExpr(rArr[2]));
              const arr = vars.get(arrName);
              if (arr && arr.arrayElements) {
                const temp = arr.arrayElements[lIdx];
                arr.arrayElements[lIdx] = arr.arrayElements[rIdx];
                arr.arrayElements[rIdx] = temp;
                arr.highlightIndices = [lIdx, rIdx];
              }
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `swap(${arrName}[${lIdx}], ${arrName}[${rIdx}]).`, 'vector');
            }
            continue;
          }
        }

        // Increment loop variable
        if (stepExpr.includes('++')) curVal++;
        else if (stepExpr.includes('--')) curVal--;
        vars.set(loopVar, { name: loopVar, type: 'int', value: curVal });
        iter++;
      }

      curIdx = bodyEnd + 1;
      continue;
    }

    // 9. While loops e.g. while (l < r) { ... }
    const whileMatch = text.match(/^while\s*\(([^)]+)\)/);
    if (whileMatch) {
      const condExpr = whileMatch[1];
      snapshot(lineNum, lineNum + 1, `while (${condExpr}) loop test.`);

      let bodyStart = curIdx + 1;
      let bodyEnd = bodyStart;
      let depth = 0;
      let foundBrace = false;

      for (let i = curIdx; i < lineInfos.length; i++) {
        if (lineInfos[i].clean.includes('{')) {
          depth++;
          foundBrace = true;
        }
        if (lineInfos[i].clean.includes('}')) {
          depth--;
          if (foundBrace && depth === 0) {
            bodyEnd = i;
            break;
          }
        }
      }

      let wIter = 0;
      while (wIter < 25 && steps.length < MAX_STEPS) {
        if (!evalCond(condExpr)) {
          snapshot(lineNum, lineInfos[bodyEnd].lineNum + 1, `while condition (${condExpr}) is false. Exiting loop.`);
          break;
        }

        snapshot(lineNum, lineInfos[bodyStart].lineNum, `while loop condition is true. Running body.`);

        for (let b = bodyStart; b <= bodyEnd; b++) {
          if (steps.length >= MAX_STEPS) break;
          const bInfo = lineInfos[b];
          const bText = bInfo.clean;
          if (!bText || bText === '{' || bText === '}') continue;

          // Variable increments / decrements: l++; r--;
          if (bText.includes('++')) {
            const vName = bText.replace('++', '').replace(';', '').trim();
            if (vars.has(vName)) vars.get(vName)!.value++;
            snapshot(bInfo.lineNum, bInfo.lineNum + 1, `${vName}++: Now ${vars.get(vName)?.value}.`);
            continue;
          }
          if (bText.includes('--')) {
            const vName = bText.replace('--', '').replace(';', '').trim();
            if (vars.has(vName)) vars.get(vName)!.value--;
            snapshot(bInfo.lineNum, bInfo.lineNum + 1, `${vName}--: Now ${vars.get(vName)?.value}.`);
            continue;
          }

          // Swap inside while loop
          const swapMatch = bText.match(/swap\s*\(\s*([^,]+),\s*([^)]+)\)/);
          if (swapMatch) {
            const lExpr = swapMatch[1].trim();
            const rExpr = swapMatch[2].trim();
            const lArr = lExpr.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
            const rArr = rExpr.match(/([a-zA-Z_]\w*)\s*\[([^\]]+)\]/);
            if (lArr && rArr) {
              const arrName = lArr[1];
              const lIdx = Number(evalExpr(lArr[2]));
              const rIdx = Number(evalExpr(rArr[2]));
              const arr = vars.get(arrName);
              if (arr && arr.arrayElements) {
                const temp = arr.arrayElements[lIdx];
                arr.arrayElements[lIdx] = arr.arrayElements[rIdx];
                arr.arrayElements[rIdx] = temp;
                arr.highlightIndices = [lIdx, rIdx];
              }
              snapshot(bInfo.lineNum, bInfo.lineNum + 1, `Swapped elements at index ${lIdx} and ${rIdx}.`, 'vector');
            }
            continue;
          }
        }

        wIter++;
      }

      curIdx = bodyEnd + 1;
      continue;
    }

    // push_back outside loop: arr.push_back(x);
    const pbMatch = text.match(/^([a-zA-Z_]\w*)\.push_back\s*\(([^)]+)\);?/);
    if (pbMatch) {
      const arrName = pbMatch[1];
      const val = Number(evalExpr(pbMatch[2]));
      const arr = vars.get(arrName);
      if (arr) {
        if (!arr.arrayElements) arr.arrayElements = [];
        arr.arrayElements.push(val);
        arr.highlightIndices = [arr.arrayElements.length - 1];
        snapshot(lineNum, lineNum + 1, `${arrName}.push_back(${val}): dynamically appended element at index ${arr.arrayElements.length - 1}.`, 'vector');
      }
      curIdx++;
      continue;
    }

    // Array element assignment outside loop: arr[0] = 5;
    const arrAssignOut = text.match(/^([a-zA-Z_]\w*)\s*\[([^\]]+)\]\s*=\s*([^;]+);?/);
    if (arrAssignOut) {
      const arrName = arrAssignOut[1];
      const idxVal = Number(evalExpr(arrAssignOut[2]));
      const rhsVal = evalExpr(arrAssignOut[3]);
      const arr = vars.get(arrName);
      if (arr && arr.arrayElements && idxVal >= 0 && idxVal < arr.arrayElements.length) {
        arr.arrayElements[idxVal] = rhsVal;
        arr.highlightIndices = [idxVal];
        snapshot(lineNum, lineNum + 1, `Updated ${arrName}[${idxVal}] = ${rhsVal}.`, 'vector');
      }
      curIdx++;
      continue;
    }

    // 10. General Variable Assignment: minVal = arr[0]; or sum += x;
    if (text.includes('=') && !text.includes('==') && !text.includes('!=') && !text.includes('for')) {
      const assignMatch = text.match(/([a-zA-Z_]\w*)\s*([+\-*/]?=)\s*([^;]+);?/);
      if (assignMatch) {
        const lhs = assignMatch[1].trim();
        const op = assignMatch[2].trim();
        const rhsVal = evalExpr(assignMatch[3].trim());

        if (vars.has(lhs)) {
          if (op === '+=') vars.get(lhs)!.value += rhsVal;
          else if (op === '-=') vars.get(lhs)!.value -= rhsVal;
          else vars.get(lhs)!.value = rhsVal;
          snapshot(lineNum, lineNum + 1, `Assigned ${lhs} = ${vars.get(lhs)?.value}.`);
        } else {
          vars.set(lhs, { name: lhs, type: typeof rhsVal === 'number' ? 'int' : 'auto', value: rhsVal });
          snapshot(lineNum, lineNum + 1, `Assigned ${lhs} = ${rhsVal}.`);
        }
      }
      curIdx++;
      continue;
    }

    // 11. cout << stream output
    if (text.startsWith('cout') || text.includes('cout <<') || text.includes('cout<<')) {
      const parts = text.replace(/^.*cout\s*<<\s*/, '').split('<<').map((s) => s.trim().replace(/;$/, ''));
      let chunk = '';
      for (const p of parts) {
        if (!p) continue;
        if (p.startsWith('"') && p.endsWith('"')) {
          chunk += p.slice(1, -1).replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        } else if (p === 'endl') {
          chunk += '\n';
        } else {
          chunk += String(evalExpr(p));
        }
      }
      accumulatedStdout += chunk;
      snapshot(lineNum, lineNum + 1, `cout <<: Printed "${chunk.replace(/\n/g, '\\n')}" to standard output.`);
      curIdx++;
      continue;
    }

    // 12. Return statement: return 0;
    if (text.startsWith('return')) {
      snapshot(lineNum, lineNum + 1, 'return 0: Terminating main() execution cleanly.');
      break;
    }

    curIdx++;
  }

  // Ensure total steps count is set across every step
  steps.forEach((s) => (s.totalSteps = steps.length));
  return steps;
}
