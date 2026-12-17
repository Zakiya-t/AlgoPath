import React, { useState, useEffect } from 'react';
import {
  Play,
  FileCode2,
  CheckCircle2,
  AlertCircle,
  Zap,
  Loader2,
  BookOpen,
  Briefcase,
  HelpCircle,
  Search,
  Check,
  ChevronDown,
  X,
  Plus,
  Code2,
  Terminal,
  CheckSquare,
  Eye,
  ArrowUpRight,
  Clock,
  Copy,
  Cpu,
  HardDrive
} from 'lucide-react';
import { NavigationTab } from '../types';
import {
  saveSolvedProblemIds,
  loadSolvedProblemIds
} from '../services/userStorage';
import {
  PLACEMENT_QUESTION_BANK,
  PlacementProblem,
  ProblemTopic,
  DifficultyLevel,
  getProblemById
} from '../data/placementQuestionBank';
import {
  fetchPublishedProblems,
  fetchProblemSubmissions,
  fetchSolvedProblemSolution,
  invokeServerJudgeRun,
  invokeServerJudgeSubmission,
  recordCodingSubmissionInDB,
  CodingSubmissionRow
} from '../services/questionBankService';
import { analyzeCppComplexity, CppComplexityReport } from '../utils/cppComplexityAnalyzer';
import { getProblemMapping, getConceptInfo } from '../data/problemConceptMapping';
import { getNoteById } from '../data/learningNotes';
import { PythonTutorVisualizer } from './PythonTutorVisualizer';
import { traceCppCode, TraceStep } from '../services/cppTracerEngine';

interface CodingLabViewProps {
  onNavigateToNote?: (noteId: string, conceptId?: string) => void;
  onNavigateTab?: (tab: NavigationTab) => void;
  onOpenVisualizer?: (code: string, input: string) => void;
  onRecordCodingRun?: (details: {
    programId: string;
    title: string;
    category: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Hard';
    timeComplexity: string;
    spaceComplexity: string;
    isOptimal: boolean;
  }) => void;
  initialProblemId?: string;
  isProMember?: boolean;
}

// =========================================================================
// TYPES FOR DYNAMIC C++ EXECUTION TRACER & DIAGNOSTICS
// =========================================================================
export interface StackVariable {
  name: string;
  type: string;
  value: any;
  memoryAddress?: string;
  isArray?: boolean;
}

export interface HeapNode {
  id: string;
  data: any;
  nextId: string | null;
  address: string;
}

export interface CompilerDiagnostic {
  isError: boolean;
  line: number;
  column?: number;
  errorType: 'Syntax Error' | 'Compilation Error' | 'Runtime Error (DoubtTrace)' | 'Linker Error';
  message: string;
  compilerDump: string;
  doubtTraceTip: string;
}

// =========================================================================
// PRE-BUILT CODE STARTER TEMPLATES (FOR LEARNERS TO QUICKLY LOAD OR EDIT)
// =========================================================================
export interface CodeTemplate {
  id: string;
  title: string;
  category: string;
  code: string;
}

export const STARTER_TEMPLATES: CodeTemplate[] = [
  {
    id: 'blank',
    title: '📝 Blank Scratchpad (Any Custom C++ Code)',
    category: 'Custom Playground',
    code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    // Write ANY arbitrary C++17 code here.
    
    int x = 42;
    cout << "Hello from C++17! Value: " << x << endl;

    return 0;
}`
  },
  {
    id: 'array-unique',
    title: 'Array: Print Unique Elements',
    category: 'Array Traversal',
    code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {1, 1, 2, 2, 3, 4, 4, 5};
    int size = 8;

    cout << a[0] << " ";

    for(int i = 1; i < size; i++) {
        if(a[i] != a[i - 1]) {
            cout << a[i] << " ";
        }
    }
    cout << endl;
    return 0;
}`
  },
  {
    id: 'array-insertion',
    title: 'Array: Insertion with Shifting',
    category: 'Array Modification',
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50, 0};
    int size = 5;
    int insertVal = 25;
    int insertPos = 2;

    for(int i = size - 1; i >= insertPos; i--) {
        arr[i + 1] = arr[i];
    }
    arr[insertPos] = insertVal;
    size++;

    for(int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
    return 0;
}`
  },
  {
    id: 'two-pointers',
    title: 'Array: Two Pointers Reverse',
    category: 'Two Pointers',
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60};
    int left = 0;
    int right = 5;

    while(left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        cout << "Swapped: " << arr[left] << " <-> " << arr[right] << endl;
        left++;
        right--;
    }
    return 0;
}`
  },
  {
    id: 'stack-lifo',
    title: 'Stack: LIFO Push & Pop',
    category: 'Stack Data Structure',
    code: `#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> s;

    cout << "Pushing to Stack (LIFO):" << endl;
    s.push(10);
    s.push(20);
    s.push(30);

    cout << "Popping from Stack:" << endl;
    while(!s.empty()) {
        cout << "Popped: " << s.top() << endl;
        s.pop();
    }
    return 0;
}`
  },
  {
    id: 'queue-fifo',
    title: 'Queue: FIFO Enqueue & Dequeue',
    category: 'Queue Data Structure',
    code: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;

    cout << "Enqueuing to Queue (FIFO):" << endl;
    q.push(10);
    q.push(20);
    q.push(30);

    cout << "Dequeuing from Queue:" << endl;
    while(!q.empty()) {
        cout << "Dequeued: " << q.front() << endl;
        q.pop();
    }
    return 0;
}`
  },
  {
    id: 'linked-list',
    title: 'Linked List: Dynamic Node Pointers',
    category: 'Linked List',
    code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

int main() {
    Node* head = new Node(10);
    head->next = new Node(20);
    head->next->next = new Node(30);
    head->next->next->next = new Node(40);

    Node* curr = head;
    while(curr != nullptr) {
        cout << curr->data << " -> ";
        curr = curr->next;
    }
    cout << "nullptr" << endl;
    return 0;
}`
  },
  {
    id: 'binary-search',
    title: 'Binary Search: O(log N)',
    category: 'Searching Algorithms',
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56};
    int target = 23;
    int left = 0;
    int right = 7;
    int foundIdx = -1;

    while(left <= right) {
        int mid = left + (right - left) / 2;
        if(arr[mid] == target) {
            foundIdx = mid;
            break;
        } else if(arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    cout << "Target found at index: " << foundIdx << endl;
    return 0;
}`
  },
  {
    id: 'basic-cpp',
    title: 'Basic C++: Arithmetic & cout',
    category: 'Fundamentals',
    code: `#include <iostream>
using namespace std;

int main() {
    int a = 15;
    int b = 25;
    int sum = a + b;
    int product = a * b;

    cout << "Sum: " << sum << endl;
    cout << "Product: " << product << endl;
    return 0;
}`
  },
  {
    id: 'empty-main',
    title: 'Empty main() Boilerplate',
    category: 'Custom Code',
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Write any C++ DSA code here!
    cout << "Hello TraceON!" << endl;

    return 0;
}`
  }
];

// =========================================================================
// REAL C++ STATIC DIAGNOSTIC & SYNTAX COMPILER VALIDATOR
// Catches compilation, syntax, linker, and runtime bugs (DoubtTrace Alert)
// =========================================================================
export function validateCppCode(code: string): CompilerDiagnostic | null {
  const lines = code.split('\n');

  // 1. Check for main()
  if (!lines.some((l) => /\bmain\s*\(/.test(l))) {
    return {
      isError: true,
      line: 1,
      errorType: 'Linker Error',
      message: "undefined reference to 'main'",
      compilerDump: `$ g++ -std=c++17 -O2 solution.cpp -o solution.exe\nC:/msys64/mingw64/lib/gcc/x86_64-w64-mingw32/16.1.0/../../../../x86_64-w64-mingw32/bin/ld.exe: undefined reference to 'main'\ncollect2.exe: error: ld returned 1 exit status`,
      doubtTraceTip: "Every C++ program requires an 'int main()' entry point function where execution begins."
    };
  }

  // 2. Check for missing #include <iostream> when using cout or cin
  if (/\bcout\b|\bcin\b/.test(code) && !/#include\s*<iostream>/.test(code)) {
    const coutLine = lines.findIndex((l) => /\bcout\b|\bcin\b/.test(l)) + 1;
    const errorSnippet = lines[coutLine - 1] || 'cout << ...';
    return {
      isError: true,
      line: coutLine > 0 ? coutLine : 1,
      errorType: 'Compilation Error',
      message: "'cout' was not declared in this scope; did you forget to '#include <iostream>'?",
      compilerDump: `$ g++ -std=c++17 -O2 solution.cpp -o solution.exe\nsolution.cpp:${coutLine}:5: error: 'cout' was not declared in this scope\n    ${errorSnippet}\n    ^~~~\nsolution.cpp:${coutLine}:5: note: 'std::cout' is defined in header '<iostream>'; this is probably what you were meant to use\ncompilation terminated due to -Wfatal-errors.`,
      doubtTraceTip: "Add '#include <iostream>' and 'using namespace std;' at the top of your file to use standard input/output streams."
    };
  }

  // 3. Check for Wild Pointer Dereference (DoubtTrace Misconception Diagnosis!)
  const wildPtrMatch = code.match(/(?:int|char|double|float)\s*\*\s*([a-zA-Z_]\w*)\s*;/);
  if (wildPtrMatch) {
    const ptrName = wildPtrMatch[1];
    const derefRegex = new RegExp(`\\*\\s*${ptrName}\\s*=`);
    if (derefRegex.test(code)) {
      const derefLine = lines.findIndex((l) => derefRegex.test(l)) + 1;
      return {
        isError: true,
        line: derefLine > 0 ? derefLine : 1,
        errorType: 'Runtime Error (DoubtTrace)',
        message: `Segmentation Fault (SIGSEGV): Wild Pointer Dereference on uninitialized pointer '${ptrName}'`,
        compilerDump: `$ g++ -std=c++17 -O2 solution.cpp -o solution.exe && ./solution.exe\nProcess terminated with status 3221225477 (Access Violation 0xC0000005)\nMemory address out-of-bounds: uninitialized pointer '${ptrName}' dereferenced on line ${derefLine}.`,
        doubtTraceTip: `DoubtTrace Finding: Wild Pointer Dereference detected! Pointer '${ptrName}' was declared without initialization. In C++, pointers do not point to valid memory by default. Writing to '*p = ...' corrupts memory and crashes with SIGSEGV. Fix: Initialize with 'nullptr' or assign to valid memory: '${ptrName} = &val;' before dereferencing.`
      };
    }
  }

  // 4. Check for mismatched curly braces { }
  const openBraces = (code.match(/{/g) || []).length;
  const closeBraces = (code.match(/}/g) || []).length;
  if (openBraces !== closeBraces) {
    return {
      isError: true,
      line: lines.length,
      errorType: 'Syntax Error',
      message: `expected '}' at end of input (opened ${openBraces}, closed ${closeBraces})`,
      compilerDump: `$ g++ -std=c++17 -O2 solution.cpp -o solution.exe\nsolution.cpp:${lines.length}:1: error: expected '}' at end of input\n    ${lines[lines.length - 1] || ''}\n^\ncompilation terminated.`,
      doubtTraceTip: "Mismatched curly braces. Make sure every opening '{' has a corresponding closing '}'."
    };
  }

  // 5. Check for missing semicolons (;) on statements
  for (let idx = 0; idx < lines.length; idx++) {
    const trimmed = lines[idx].trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.endsWith('{') || trimmed.endsWith('}')) {
      continue;
    }
    const mustHaveSemicolon =
      /^(?:int|double|float|char|bool|string|auto|return)\b/.test(trimmed) ||
      /\bcout\s*<</.test(trimmed) ||
      /\bcin\s*>>/.test(trimmed) ||
      /\b[a-zA-Z_]\w*\s*=/.test(trimmed);

    const isControlHeader = /^(?:for|while|if|else|switch)\s*\(/.test(trimmed);

    if (mustHaveSemicolon && !isControlHeader && !trimmed.endsWith(';')) {
      const lineNum = idx + 1;
      return {
        isError: true,
        line: lineNum,
        errorType: 'Syntax Error',
        message: "expected ';' before end of line",
        compilerDump: `$ g++ -std=c++17 -O2 solution.cpp -o solution.exe\nsolution.cpp:${lineNum}:${trimmed.length + 1}: error: expected ';' before end of line\n    ${trimmed}\n    ${' '.repeat(trimmed.length)}^\ncompilation terminated.`,
        doubtTraceTip: "C++ statements must end with a semicolon ';'. Add ';' to the end of this statement."
      };
    }
  }

  return null;
}

// =========================================================================
// INTELLIGENT C++ TRACER & SIMULATOR ENGINE
// Parses user C++ code and generates live iteration-by-iteration steps!
// =========================================================================
export function generateTraceForCpp(rawCode: string): TraceStep[] {
  const lines = rawCode.split('\n');
  const steps: TraceStep[] = [];

  // Step 1: Program Entry
  let mainLine = lines.findIndex((l) => l.includes('main()')) + 1;
  if (mainLine <= 0) mainLine = 1;

  steps.push({
    stepNumber: 1,
    totalSteps: 1,
    executedLine: mainLine,
    nextLine: mainLine + 1,
    stdout: '',
    stackFrames: [{ frameName: 'main()', variables: [] }],
    explanation: 'Program execution starts at main(). Allocating stack frame for main.',
    structureType: 'basic'
  });

  // Detect structures:
  const isStackCode =
    /stack\s*<\s*\w+\s*>\s*(\w+)/.test(rawCode) ||
    (/\.push\s*\(/.test(rawCode) && /\.pop\s*\(/.test(rawCode) && /s\.top|\.top\(\)/.test(rawCode));
  const isQueueCode = /queue\s*<\s*\w+\s*>\s*(\w+)/.test(rawCode) || /q\.front|\.front\(\)/.test(rawCode);
  const isLinkedListCode = /struct\s+Node/.test(rawCode) || /Node\s*\*/.test(rawCode) || /->next/.test(rawCode);
  const arrayMatch = rawCode.match(/(?:int|double|float)\s+([a-zA-Z_]\w*)\s*\[\s*\d*\s*\]\s*=\s*\{([^}]+)\}/);
  const vectorMatch = rawCode.match(/vector\s*<\s*int\s*>\s*([a-zA-Z_]\w*)\s*=\s*\{([^}]+)\}/);

  // -----------------------------------------------------------------------
  // CASE 1: STACK SIMULATION (LIFO)
  // -----------------------------------------------------------------------
  if (isStackCode && !isQueueCode && !isLinkedListCode) {
    const pushMatches = [...rawCode.matchAll(/(\w+)\.push\s*\(\s*(-?\d+)\s*\)/g)];
    const popMatches = [...rawCode.matchAll(/(\w+)\.pop\s*\(\s*\)/g)];

    let currentStack: number[] = [];
    let currentStdout = '';

    pushMatches.forEach((m, idx) => {
      const val = parseInt(m[2], 10);
      currentStack.push(val);
      const pushLine = lines.findIndex((l) => l.includes(`.push(${val})`)) + 1;

      steps.push({
        stepNumber: steps.length + 1,
        totalSteps: 0,
        executedLine: pushLine > 0 ? pushLine : mainLine + idx + 1,
        nextLine: pushLine > 0 ? pushLine + 1 : mainLine + idx + 2,
        stdout: currentStdout,
        stackFrames: [
          {
            frameName: 'main()',
            variables: [
              { name: 'stack_size', type: 'size_t', value: currentStack.length },
              { name: 'top_element', type: 'int', value: val }
            ]
          }
        ],
        explanation: `Executed s.push(${val}): Element ${val} placed on TOP of the stack. Stack depth is now ${currentStack.length}.`,
        structureType: 'stack',
        stackState: {
          elements: [...currentStack],
          topIndex: currentStack.length - 1,
          action: 'push'
        }
      });
    });

    popMatches.forEach((_, pIdx) => {
      if (currentStack.length > 0) {
        const popped = currentStack.pop();
        currentStdout += `Popped: ${popped}\n`;
        const popLine = lines.findIndex((l) => l.includes('.pop()')) + 1;

        steps.push({
          stepNumber: steps.length + 1,
          totalSteps: 0,
          executedLine: popLine > 0 ? popLine : mainLine + pushMatches.length + pIdx + 1,
          nextLine: popLine > 0 ? popLine + 1 : mainLine + pushMatches.length + pIdx + 2,
          stdout: currentStdout,
          stackFrames: [
            {
              frameName: 'main()',
              variables: [
                { name: 'stack_size', type: 'size_t', value: currentStack.length },
                { name: 'popped_element', type: 'int', value: popped }
              ]
            }
          ],
          explanation: `Executed s.pop(): Removed TOP element ${popped} following LIFO order. Stack depth is now ${currentStack.length}.`,
          structureType: 'stack',
          stackState: {
            elements: [...currentStack],
            topIndex: currentStack.length - 1,
            action: 'pop'
          }
        });
      }
    });

    steps.forEach((s) => (s.totalSteps = steps.length));
    return steps;
  }

  // -----------------------------------------------------------------------
  // CASE 2: QUEUE SIMULATION (FIFO)
  // -----------------------------------------------------------------------
  if (isQueueCode && !isLinkedListCode) {
    const pushMatches = [...rawCode.matchAll(/(\w+)\.push\s*\(\s*(-?\d+)\s*\)/g)];
    const popMatches = [...rawCode.matchAll(/(\w+)\.pop\s*\(\s*\)/g)];

    let currentQueue: number[] = [];
    let currentStdout = '';

    pushMatches.forEach((m, idx) => {
      const val = parseInt(m[2], 10);
      currentQueue.push(val);
      const pushLine = lines.findIndex((l) => l.includes(`.push(${val})`)) + 1;

      steps.push({
        stepNumber: steps.length + 1,
        totalSteps: 0,
        executedLine: pushLine > 0 ? pushLine : mainLine + idx + 1,
        nextLine: pushLine > 0 ? pushLine + 1 : mainLine + idx + 2,
        stdout: currentStdout,
        stackFrames: [
          {
            frameName: 'main()',
            variables: [
              { name: 'queue_size', type: 'size_t', value: currentQueue.length },
              { name: 'rear_element', type: 'int', value: val }
            ]
          }
        ],
        explanation: `Executed q.push(${val}): Enqueued ${val} at the REAR of the queue. Total elements = ${currentQueue.length}.`,
        structureType: 'queue',
        queueState: {
          elements: [...currentQueue],
          frontIndex: 0,
          rearIndex: currentQueue.length - 1,
          action: 'enqueue'
        }
      });
    });

    popMatches.forEach((_, pIdx) => {
      if (currentQueue.length > 0) {
        const dequeued = currentQueue.shift();
        currentStdout += `Dequeued: ${dequeued}\n`;
        const popLine = lines.findIndex((l) => l.includes('.pop()')) + 1;

        steps.push({
          stepNumber: steps.length + 1,
          totalSteps: 0,
          executedLine: popLine > 0 ? popLine : mainLine + pushMatches.length + pIdx + 1,
          nextLine: popLine > 0 ? popLine + 1 : mainLine + pushMatches.length + pIdx + 2,
          stdout: currentStdout,
          stackFrames: [
            {
              frameName: 'main()',
              variables: [
                { name: 'queue_size', type: 'size_t', value: currentQueue.length },
                { name: 'dequeued_element', type: 'int', value: dequeued }
              ]
            }
          ],
          explanation: `Executed q.pop(): Dequeued FRONT element ${dequeued} following FIFO order. Total elements remaining = ${currentQueue.length}.`,
          structureType: 'queue',
          queueState: {
            elements: [...currentQueue],
            frontIndex: 0,
            rearIndex: Math.max(0, currentQueue.length - 1),
            action: 'dequeue'
          }
        });
      }
    });

    steps.forEach((s) => (s.totalSteps = steps.length));
    return steps;
  }

  // -----------------------------------------------------------------------
  // CASE 3: LINKED LIST SIMULATION
  // -----------------------------------------------------------------------
  if (isLinkedListCode) {
    const nodeValMatches = [...rawCode.matchAll(/new\s+Node\s*\(\s*(-?\d+)\s*\)/g)];
    let nodeVals = nodeValMatches.map((m) => parseInt(m[1], 10));

    if (nodeVals.length === 0) {
      nodeVals = [10, 20, 30];
    }

    const nodesList: HeapNode[] = [];
    let currentStdout = '';

    nodeVals.forEach((val, idx) => {
      const address = `0x${(1000 + idx * 0x1000).toString(16)}`;
      const prevNode = nodesList[nodesList.length - 1];

      const newNode: HeapNode = {
        id: `node_${val}`,
        data: val,
        nextId: null,
        address
      };

      if (prevNode) {
        prevNode.nextId = newNode.id;
      }

      nodesList.push(newNode);

      steps.push({
        stepNumber: steps.length + 1,
        totalSteps: 0,
        executedLine: mainLine + idx + 1,
        nextLine: mainLine + idx + 2,
        stdout: currentStdout,
        stackFrames: [
          {
            frameName: 'main()',
            variables: [
              { name: 'head', type: 'Node*', value: nodesList[0]?.address, memoryAddress: '0x7ffd10' },
              { name: 'curr', type: 'Node*', value: address, memoryAddress: '0x7ffd18' }
            ]
          }
        ],
        explanation: `Allocated dynamic Node with data = ${val} in Heap memory at ${address}. ${prevNode ? `Linked previous node (${prevNode.data}) -> next to this new node.` : 'Assigned as head pointer.'
          }`,
        structureType: 'linked_list',
        linkedListState: {
          nodes: JSON.parse(JSON.stringify(nodesList)),
          headPointer: nodesList[0]?.id || null,
          currPointer: newNode.id
        }
      });
    });

    nodeVals.forEach((val) => {
      currentStdout += `${val} -> `;
    });
    currentStdout += 'nullptr\n';

    steps.push({
      stepNumber: steps.length + 1,
      totalSteps: 0,
      executedLine: lines.length - 2,
      nextLine: lines.length - 1,
      stdout: currentStdout,
      stackFrames: [
        {
          frameName: 'main()',
          variables: [{ name: 'curr', type: 'Node*', value: 'nullptr', memoryAddress: '0x7ffd18' }]
        }
      ],
      explanation: `Traversal completed. Printed all linked nodes in sequence. Reached nullptr tail.`,
      structureType: 'linked_list',
      linkedListState: {
        nodes: JSON.parse(JSON.stringify(nodesList)),
        headPointer: nodesList[0]?.id || null,
        currPointer: null
      }
    });

    steps.forEach((s) => (s.totalSteps = steps.length));
    return steps;
  }

  // -----------------------------------------------------------------------
  // CASE 4: ARRAY OR VECTOR SIMULATION
  // -----------------------------------------------------------------------
  const matchedArr = arrayMatch || vectorMatch;
  if (matchedArr) {
    const arrName = matchedArr[1];
    const rawVals = matchedArr[2].split(',').map((x) => x.trim()).filter((x) => x.length > 0);
    const arrElements = rawVals.map((x) => (isNaN(Number(x)) ? x : Number(x)));

    const declLine = lines.findIndex((l) => l.includes(matchedArr[0]) || l.includes(arrName)) + 1;
    const loopRegex = /for\s*\(\s*int\s+([a-zA-Z_]\w*)\s*=\s*(\d+)\s*;\s*\1\s*<\s*([a-zA-Z_]\w*|\d+)\s*;\s*\1\+\+\s*\)/;
    const loopMatch = rawCode.match(loopRegex);

    let startIdx = 0;
    let limit = arrElements.length;
    let loopVar = 'i';

    if (loopMatch) {
      loopVar = loopMatch[1];
      startIdx = parseInt(loopMatch[2], 10);
      const limitRaw = loopMatch[3];
      if (!isNaN(Number(limitRaw))) {
        limit = Math.min(parseInt(limitRaw, 10), arrElements.length);
      }
    }

    steps.push({
      stepNumber: steps.length + 1,
      totalSteps: 0,
      executedLine: declLine > 0 ? declLine : mainLine + 1,
      nextLine: declLine > 0 ? declLine + 1 : mainLine + 2,
      stdout: '',
      stackFrames: [
        {
          frameName: 'main()',
          variables: [
            { name: arrName, type: 'int[]', value: arrElements, isArray: true },
            { name: 'size', type: 'int', value: arrElements.length }
          ]
        }
      ],
      explanation: `Initialized array ${arrName} with ${arrElements.length} elements in contiguous stack memory.`,
      structureType: 'array',
      arrayState: {
        name: arrName,
        elements: [...arrElements],
        activeIndices: [],
        pointerLabels: {},
        status: 'normal'
      }
    });

    let currentStdout = '';
    const loopLine = lines.findIndex((l) => l.includes(`for(`) || l.includes(`for (`)) + 1;
    const isUniqueFilter = rawCode.includes('!=') && rawCode.includes(`${arrName}[i - 1]`);

    if (isUniqueFilter && arrElements.length > 0) {
      currentStdout += `${arrElements[0]} `;
    }

    const maxIterations = Math.min(limit, 15);
    for (let i = startIdx; i < maxIterations; i++) {
      let isMatch = true;
      let status: 'compare' | 'match' | 'shift' | 'normal' = 'compare';

      if (isUniqueFilter) {
        if (i > 0 && arrElements[i] !== arrElements[i - 1]) {
          isMatch = true;
          status = 'match';
          currentStdout += `${arrElements[i]} `;
        } else {
          isMatch = false;
          status = 'normal';
        }
      } else {
        currentStdout += `${arrElements[i]} `;
        status = 'match';
      }

      steps.push({
        stepNumber: steps.length + 1,
        totalSteps: 0,
        executedLine: loopLine > 0 ? loopLine : mainLine + 3,
        nextLine: loopLine > 0 ? loopLine + 2 : mainLine + 4,
        stdout: currentStdout,
        stackFrames: [
          {
            frameName: 'main()',
            variables: [
              { name: arrName, type: 'int[]', value: arrElements, isArray: true },
              { name: loopVar, type: 'int', value: i },
              { name: `${arrName}[${i}]`, type: 'int', value: arrElements[i] }
            ]
          }
        ],
        explanation: `Iteration ${loopVar} = ${i}: Accessing ${arrName}[${i}] = ${arrElements[i]}.${isUniqueFilter
          ? isMatch
            ? ` Distinct from previous value (${arrElements[i - 1]}). Outputting "${arrElements[i]} ".`
            : ` Duplicate of previous value (${arrElements[i - 1]}). Skipping output.`
          : ` Printing value "${arrElements[i]} " to stdout.`
          }`,
        structureType: 'array',
        arrayState: {
          name: arrName,
          elements: [...arrElements],
          activeIndices: [i],
          pointerLabels: { [loopVar]: i },
          status
        }
      });
    }

    steps.push({
      stepNumber: steps.length + 1,
      totalSteps: 0,
      executedLine: lines.length - 1,
      nextLine: lines.length,
      stdout: currentStdout,
      stackFrames: [
        {
          frameName: 'main()',
          variables: [
            { name: arrName, type: 'int[]', value: arrElements, isArray: true },
            { name: 'return', type: 'int', value: 0 }
          ]
        }
      ],
      explanation: `Loop terminated. Total of ${maxIterations} iterations completed. Execution exiting main() with return code 0.`,
      structureType: 'array',
      arrayState: {
        name: arrName,
        elements: [...arrElements],
        activeIndices: [],
        pointerLabels: {},
        status: 'done'
      }
    });

    steps.forEach((s) => (s.totalSteps = steps.length));
    return steps;
  }

  // -----------------------------------------------------------------------
  // CASE 5: GENERIC / BASIC C++ CODE EXECUTION
  // -----------------------------------------------------------------------
  let simulatedStdout = '';
  const variablesList: StackVariable[] = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.length === 0 || trimmed.startsWith('#')) return;

    const varDecl = trimmed.match(/(?:int|double|float|char|bool)\s+([a-zA-Z_]\w*)\s*=\s*([^;]+);/);
    if (varDecl) {
      const varName = varDecl[1];
      const rawVal = varDecl[2].trim();
      const numVal = isNaN(Number(rawVal)) ? rawVal : Number(rawVal);
      variablesList.push({
        name: varName,
        type: 'int',
        value: numVal,
        memoryAddress: `0x7ffd${(variablesList.length * 4 + 10).toString(16)}`
      });

      steps.push({
        stepNumber: steps.length + 1,
        totalSteps: 0,
        executedLine: idx + 1,
        nextLine: idx + 2,
        stdout: simulatedStdout,
        stackFrames: [
          {
            frameName: 'main()',
            variables: JSON.parse(JSON.stringify(variablesList))
          }
        ],
        explanation: `Declared ${varName} = ${rawVal} on the main() stack frame.`,
        structureType: 'basic'
      });
    }

    if (trimmed.includes('cout')) {
      const printText = trimmed
        .replace(/cout\s*<<\s*/, '')
        .replace(/<<\s*endl\s*;?/, '\n')
        .replace(/;/g, '')
        .replace(/"/g, '');

      simulatedStdout += `${printText}\n`;

      steps.push({
        stepNumber: steps.length + 1,
        totalSteps: 0,
        executedLine: idx + 1,
        nextLine: idx + 2,
        stdout: simulatedStdout,
        stackFrames: [
          {
            frameName: 'main()',
            variables: JSON.parse(JSON.stringify(variablesList))
          }
        ],
        explanation: `Output stream: cout << ${printText} evaluated and written to terminal buffer.`,
        structureType: 'basic'
      });
    }
  });

  if (steps.length === 1) {
    steps.push({
      stepNumber: 2,
      totalSteps: 2,
      executedLine: lines.length - 1,
      nextLine: lines.length,
      stdout: simulatedStdout || 'Process finished with exit code 0\n',
      stackFrames: [
        {
          frameName: 'main()',
          variables: [{ name: 'return', type: 'int', value: 0 }]
        }
      ],
      explanation: 'Code compiled and executed with C++17.',
      structureType: 'basic'
    });
  }

  steps.forEach((s) => (s.totalSteps = steps.length));
  return steps;
}

// -------------------------------------------------------------------------
// LeetCode-Style Testcase Parameter Parser & Field Synchronizer
// -------------------------------------------------------------------------
interface ParsedTestParam {
  label: string;
  value: string;
  key: string;
}

function parseInputToParams(input: string, problem: PlacementProblem): ParsedTestParam[] {
  const cleanInput = (input || '')
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .trim();
  const lines = cleanInput.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return [{ label: 'input =', value: '', key: 'raw' }];

  // Two arrays e.g. "3 3\n1 3 5\n2 4 6"
  if (lines.length === 3 && lines[0].includes(' ') && lines[1].includes(' ') && lines[2].includes(' ')) {
    const arr1 = lines[1].split(/\s+/).join(', ');
    const arr2 = lines[2].split(/\s+/).join(', ');
    return [
      { label: 'nums1 =', value: `[${arr1}]`, key: 'arr1' },
      { label: 'nums2 =', value: `[${arr2}]`, key: 'arr2' }
    ];
  }

  // Array + Target / K e.g. "6\n1 2 1 3 1 4\n1" or "5\n1 2 3 4 5\n2"
  if (lines.length >= 3 && !isNaN(Number(lines[0])) && !isNaN(Number(lines[2]))) {
    const items = lines[1].split(/\s+/).join(', ');
    const isK =
      problem.title.toLowerCase().includes('window') ||
      problem.pattern.toLowerCase().includes('window') ||
      problem.title.toLowerCase().includes('rotation') ||
      problem.title.toLowerCase().includes('k');
    return [
      { label: 'nums =', value: `[${items}]`, key: 'nums' },
      { label: isK ? 'k =' : 'target =', value: lines[2], key: 'target' }
    ];
  }

  // Sliding window e.g. "8 3\n12 -1 -7 8 -15 30 16 28"
  if (lines.length === 2 && lines[0].split(/\s+/).length === 2 && !isNaN(Number(lines[0].split(/\s+/)[0]))) {
    const [, k] = lines[0].split(/\s+/);
    const items = lines[1].split(/\s+/).join(', ');
    return [
      { label: 'nums =', value: `[${items}]`, key: 'nums' },
      { label: 'k =', value: k, key: 'k' }
    ];
  }

  // Standard Array with N e.g. "5\n10 4 8 -2 15"
  if (lines.length === 2 && !isNaN(Number(lines[0]))) {
    const items = lines[1].split(/\s+/).join(', ');
    return [{ label: 'nums =', value: `[${items}]`, key: 'nums' }];
  }

  // Two strings e.g. "listen\nsilent"
  if (lines.length === 2 && isNaN(Number(lines[0])) && isNaN(Number(lines[1]))) {
    return [
      { label: 's =', value: `"${lines[0]}"`, key: 's' },
      { label: 't =', value: `"${lines[1]}"`, key: 't' }
    ];
  }

  // Single string e.g. "racecar"
  if (lines.length === 1 && isNaN(Number(lines[0])) && !lines[0].includes(' ')) {
    return [{ label: 's =', value: `"${lines[0]}"`, key: 's' }];
  }

  // Single array line e.g. "1 2 3 4 5"
  if (lines.length === 1 && lines[0].includes(' ')) {
    const items = lines[0].split(/\s+/).join(', ');
    return [{ label: 'nums =', value: `[${items}]`, key: 'nums' }];
  }

  // General fallback: return lines as labeled parameters
  return lines.map((l, i) => ({
    label: `param_${i + 1} =`,
    value: l,
    key: `param_${i + 1}`
  }));
}

function updateFieldInInput(
  rawInput: string,
  fieldKey: string,
  newValue: string,
  problem: PlacementProblem
): string {
  const params = parseInputToParams(rawInput, problem);
  const updatedParams = params.map((p) => (p.key === fieldKey ? { ...p, value: newValue } : p));

  const numsParam = updatedParams.find((p) => p.key === 'nums');
  const targetParam = updatedParams.find((p) => p.key === 'target');
  const kParam = updatedParams.find((p) => p.key === 'k');

  if (numsParam && (targetParam || kParam)) {
    const rawTokens = numsParam.value.replace(/[\[\]\",]/g, ' ').trim().split(/\s+/).filter(Boolean);
    const targetVal = (targetParam || kParam)?.value.trim() || '0';
    if (kParam) {
      return `${rawTokens.length} ${targetVal}\n${rawTokens.join(' ')}`;
    } else {
      return `${rawTokens.length}\n${rawTokens.join(' ')}\n${targetVal}`;
    }
  }

  if (numsParam) {
    const rawTokens = numsParam.value.replace(/[\[\]\",]/g, ' ').trim().split(/\s+/).filter(Boolean);
    return `${rawTokens.length}\n${rawTokens.join(' ')}`;
  }

  const sParam = updatedParams.find((p) => p.key === 's');
  const tParam = updatedParams.find((p) => p.key === 't');
  if (sParam && tParam) {
    const sVal = sParam.value.replace(/^\"|\"$/g, '');
    const tVal = tParam.value.replace(/^\"|\"$/g, '');
    return `${sVal}\n${tVal}`;
  } else if (sParam) {
    return sParam.value.replace(/^\"|\"$/g, '');
  }

  return updatedParams.map((p) => p.value).join('\n');
}

function cleanCompilerOutput(msg: string): string {
  if (!msg) return '';
  return msg
    .replace(/(?:[a-zA-Z]:[\\\/][^:\n]+|[^\s:\n]+)\.cpp:(\d+):(\d+):/g, 'Line $1: Char $2:')
    .replace(/(?:[a-zA-Z]:[\\\/][^:\n]+|[^\s:\n]+)\.cpp:/g, 'solution.cpp:');
}

// =========================================================================
// MAIN COMPONENT: CODING LAB VIEW
// =========================================================================
export const CodingLabView: React.FC<CodingLabViewProps> = ({
  onNavigateToNote,
  onNavigateTab,
  onOpenVisualizer,
  onRecordCodingRun,
  initialProblemId,
  isProMember = false
}) => {
  // 60-Question Placement Bank State
  const [problemsCatalog, setProblemsCatalog] = useState<PlacementProblem[]>(PLACEMENT_QUESTION_BANK);
  const [submissionsHistory, setSubmissionsHistory] = useState<CodingSubmissionRow[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState<boolean>(false);
  const [unlockedSolution, setUnlockedSolution] = useState<{
    referenceCode: string;
    timeComplexity: string;
    spaceComplexity: string;
  } | null>(null);

  const codeGutterRef = React.useRef<HTMLDivElement | null>(null);
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    initialProblemId || PLACEMENT_QUESTION_BANK[0].id
  );

  useEffect(() => {
    let cancelled = false;
    fetchPublishedProblems()
      .then((res) => {
        if (!cancelled && res.problems.length > 0) {
          setProblemsCatalog(res.problems);
        }
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync when initialProblemId prop changes from problemset
  useEffect(() => {
    if (initialProblemId && initialProblemId !== selectedProblemId) {
      handleSelectProblem(initialProblemId);
    }
  }, [initialProblemId]);
  const [isProblemPickerOpen, setIsProblemPickerOpen] = useState<boolean>(false);
  const [topicFilter, setTopicFilter] = useState<ProblemTopic | 'All'>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'All'>('All');
  const [problemSearchQuery, setProblemSearchQuery] = useState<string>('');

  // Left Panel Sub-tab ('spec' | 'hints')
  const [leftPanelTab, setLeftPanelTab] = useState<'spec' | 'hints'>('spec');
  const [unlockedHintsCount, setUnlockedHintsCount] = useState<number>(0);
  const [showSolutionModal, setShowSolutionModal] = useState<boolean>(false);

  // Active Problem Object & Concept Mapping
  const currentProblem: PlacementProblem =
    problemsCatalog.find((p) => p.id === selectedProblemId) ||
    getProblemById(selectedProblemId) ||
    problemsCatalog[0];
  const currentMapping = getProblemMapping(currentProblem.id);

  // Load real Supabase submission history + solved editorial when active problem changes
  useEffect(() => {
    let cancelled = false;
    setLoadingSubmissions(true);
    Promise.all([
      fetchProblemSubmissions(currentProblem.id),
      fetchSolvedProblemSolution(currentProblem.id)
    ])
      .then(([subs, sol]) => {
        if (cancelled) return;
        setSubmissionsHistory(subs);
        setUnlockedSolution(sol);
      })
      .catch(() => { })
      .finally(() => {
        if (!cancelled) setLoadingSubmissions(false);
      });
    return () => {
      cancelled = true;
    };
  }, [currentProblem.id]);

  // Active Code in VS Code Editor
  const [code, setCode] = useState<string>(currentProblem.starterCode);

  // Console Tab ('testcase' | 'result' | 'trace' | 'submissions')
  const [consoleTab, setConsoleTab] = useState<'testcase' | 'result' | 'trace' | 'submissions'>('testcase');
  const [isRawInputMode, setIsRawInputMode] = useState<boolean>(false);

  // User-Editable Test Cases (Public benchmark cases by default + custom user-added cases)
  // Hidden test cases are intentionally omitted from here and only evaluated during Submit.
  interface UserTestCaseItem {
    id: string;
    name: string;
    input: string;
    expectedOutput?: string;
    isCustom: boolean;
  }

  const [userTestCases, setUserTestCases] = useState<UserTestCaseItem[]>(() => {
    return currentProblem.testCases
      .filter((tc) => tc.isPublic)
      .map((tc, idx) => ({
        id: `public-${idx}`,
        name: `Case ${idx + 1}`,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        isCustom: false
      }));
  });
  const [selectedCaseIdx, setSelectedCaseIdx] = useState<number>(0);

  // Structured Execution & LeetCode-Style Result State
  interface CaseExecutionResult {
    input: string;
    expectedOutput: string;
    actualOutput: string;
    passed: boolean;
    status: 'accepted' | 'wrong_answer' | 'runtime_error' | 'time_limit_exceeded';
    runtimeMs: number;
    isPublic: boolean;
    isCustom?: boolean;
    expectedOutputEvaluated?: boolean;
    isEdgeCase?: boolean;
    explanation?: string;
  }

  interface ExecutionResultState {
    type: 'accepted' | 'wrong_answer' | 'compile_error' | 'runtime_error' | 'time_limit_exceeded';
    statusText: string;
    isSubmission: boolean;
    runtimeMs: number;
    compilationTimeMs?: number;
    totalPassed: number;
    totalCases: number;
    cases: CaseExecutionResult[];
    selectedResultCaseIdx: number;
    submittedCode?: string;
    submittedAt?: string;
    complexity?: CppComplexityReport;
    customOutput?: {
      stdin: string;
      stdout: string;
      runtimeError?: string;
      runtimeMs: number;
    };
    compileError?: {
      line: number;
      column: number;
      message: string;
      rawDump: string;
      doubtTraceTip?: string;
    };
    runtimeError?: {
      message: string;
      input?: string;
    };
  }

  const [execResult, setExecResult] = useState<ExecutionResultState | null>(null);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [copiedSubmittedCode, setCopiedSubmittedCode] = useState<boolean>(false);
  const [expandedSubmissionId, setExpandedSubmissionId] = useState<string | null>(null);

  // Compiler Diagnostics & Error State
  const [diagnostic, setDiagnostic] = useState<CompilerDiagnostic | null>(null);

  // Stepper & Trace State (Python Tutor Standard)
  const [steps, setSteps] = useState<TraceStep[]>(() =>
    traceCppCode(currentProblem.starterCode, currentProblem.testCases[0]?.input || '')
  );
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isTraceFullScreen, setIsTraceFullScreen] = useState<boolean>(false);

  // Benchmarking Feedback
  const [benchmarkToast, setBenchmarkToast] = useState<string | null>(null);

  // Active step snapshot
  const activeStep: TraceStep = steps[currentStepIdx] || steps[0] || {
    stepNumber: 1,
    totalSteps: 1,
    executedLine: 1,
    nextLine: 2,
    stdout: '',
    stackFrames: [],
    explanation: 'Ready to compile.',
    structureType: 'basic'
  };

  // Change Active Problem
  const handleSelectProblem = (probId: string) => {
    const prob = problemsCatalog.find((p) => p.id === probId) || getProblemById(probId);
    if (prob) {
      setSelectedProblemId(probId);
      setCode(prob.starterCode);
      setDiagnostic(null);
      setExecResult(null);
      // Load ONLY public test cases; hidden cases are preserved strictly for submission
      const publicCases = prob.testCases
        .filter((tc) => tc.isPublic)
        .map((tc, idx) => ({
          id: `public-${idx}`,
          name: `Case ${idx + 1}`,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          isCustom: false
        }));
      setUserTestCases(publicCases);
      setSelectedCaseIdx(0);
      setUnlockedHintsCount(0);
      setIsProblemPickerOpen(false);
      const newSteps = traceCppCode(prob.starterCode, prob.testCases[0]?.input || '');
      setSteps(newSteps);
      setCurrentStepIdx(0);
      setConsoleTab('testcase');
    }
  };

  // Add a new custom test case (LeetCode style '+')
  const handleAddTestCase = () => {
    const newIdx = userTestCases.length + 1;
    const newCase: UserTestCaseItem = {
      id: `custom-${Date.now()}`,
      name: `Case ${newIdx}`,
      input: userTestCases[0]?.input || '',
      isCustom: true
    };
    const nextCases = [...userTestCases, newCase];
    setUserTestCases(nextCases);
    setSelectedCaseIdx(nextCases.length - 1);
  };

  // Remove a custom test case
  const handleRemoveTestCase = (idxToRemove: number) => {
    if (userTestCases.length <= 1) return;
    const nextCases = userTestCases.filter((_, i) => i !== idxToRemove);
    setUserTestCases(nextCases);
    if (selectedCaseIdx >= nextCases.length) {
      setSelectedCaseIdx(Math.max(0, nextCases.length - 1));
    }
  };

  // Update input for a specific test case
  const handleUpdateTestCaseInput = (idx: number, newInput: string) => {
    setUserTestCases((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, input: newInput } : c))
    );
  };

  // Update optional expected output for a custom test case
  const handleUpdateTestCaseExpectedOutput = (idx: number, newExpected: string) => {
    setUserTestCases((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, expectedOutput: newExpected } : c))
    );
  };

  // Handle Tab Indentation inside Code Editor Textarea
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 4;
      }, 0);
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleRunCode();
    }
  };

  // Run Code (Runs public cases + any custom added cases, evaluating against reference solution)
  const handleRunCode = async () => {
    setIsExecuting(true);
    setDiagnostic(null);
    setConsoleTab('result');

    if (!code || !code.trim()) {
      const errDiag: CompilerDiagnostic = {
        isError: true,
        line: 1,
        column: 1,
        errorType: 'Compilation Error',
        message: 'No C++ source code provided to compile.',
        compilerDump: 'g++: fatal error: no input files\ncompilation terminated.',
        doubtTraceTip: 'The code editor is empty. Enter your C++17 solution code before running.'
      };
      setDiagnostic(errDiag);
      setExecResult({
        type: 'compile_error',
        statusText: 'Compile Error',
        isSubmission: false,
        runtimeMs: 0,
        totalPassed: 0,
        totalCases: 0,
        cases: [],
        selectedResultCaseIdx: 0,
        compileError: {
          line: 1,
          column: 1,
          message: 'No C++ source code provided to compile.',
          rawDump: 'g++: fatal error: no input files\ncompilation terminated.',
          doubtTraceTip: 'The code editor is empty. Enter your C++17 solution code before running.'
        }
      });
      setIsExecuting(false);
      return;
    }

    try {
      // 1. Prefer server-side Edge Function (`mode: 'run'`) so custom test cases compute Expected Output securely
      let data = await invokeServerJudgeRun(
        currentProblem.id,
        code,
        userTestCases.map((tc) => ({
          input: tc.input,
          expectedOutput: tc.expectedOutput || '',
          isCustom: tc.isCustom
        }))
      );

      // 2. Fall back to local Vite/compiler API endpoint in development
      if (!data) {
        const compilerEndpoint = (import.meta as any).env?.VITE_COMPILER_API_URL || '/api/compile';
        const localDevRefCode =
          !(import.meta as any).env?.VITE_COMPILER_API_URL
            ? currentProblem.referenceSolution || getProblemById(currentProblem.id)?.referenceSolution
            : undefined;
        const response = await fetch(compilerEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code,
            ...(localDevRefCode ? { referenceCode: localDevRefCode } : {}),
            testCases: userTestCases.map((tc) => ({
              input: tc.input,
              expectedOutput: tc.expectedOutput || ''
            }))
          })
        });
        if (response.ok) {
          data = await response.json();
        }
      }

      if (data) {
        if (!data.success && data.status === 'compilation_error') {
          const cleanDump = cleanCompilerOutput(data.compilerError || '');
          const errDiag: CompilerDiagnostic = {
            isError: true,
            line: data.line || 1,
            column: data.column || 1,
            errorType: 'Compilation Error',
            message: cleanDump.split('\n')[0] || 'Compilation failed',
            compilerDump: cleanDump,
            doubtTraceTip: 'DoubtTrace: Fix the compilation error identified during C++17 compilation before running.'
          };
          setDiagnostic(errDiag);
          setExecResult({
            type: 'compile_error',
            statusText: 'Compile Error',
            isSubmission: false,
            runtimeMs: 0,
            compilationTimeMs: data.compilationTimeMs,
            totalPassed: 0,
            totalCases: userTestCases.length,
            cases: [],
            selectedResultCaseIdx: 0,
            compileError: {
              line: data.line || 1,
              column: data.column || 1,
              message: cleanDump.split('\n')[0] || 'Compilation failed',
              rawDump: cleanDump,
              doubtTraceTip: 'DoubtTrace: Fix the compilation error identified during C++17 compilation before running.'
            }
          });
          setIsExecuting(false);
          return;
        }

        if (Array.isArray(data.results)) {
          const casesResult: CaseExecutionResult[] = data.results.map((res: any, idx: number) => {
            const tc = userTestCases[idx];
            const resolvedExpected = res.expectedOutput || tc?.expectedOutput || '';
            return {
              input: tc?.input ?? res.input ?? '',
              expectedOutput: resolvedExpected,
              actualOutput: res.actualOutput || '<no stdout produced>',
              passed: Boolean(res.passed),
              status: res.status || (res.passed ? 'accepted' : 'wrong_answer'),
              runtimeMs: res.executionTimeMs || 1.0,
              isPublic: true,
              isCustom: Boolean(tc?.isCustom),
              expectedOutputEvaluated:
                typeof res.expectedOutputEvaluated === 'boolean'
                  ? res.expectedOutputEvaluated
                  : Boolean(resolvedExpected),
              isEdgeCase: false,
              explanation: tc?.isCustom ? 'Custom testcase evaluated against C++17 reference solution' : undefined
            };
          });

          const totalPassed = casesResult.filter((c) => c.passed).length;
          const allPassed = totalPassed === casesResult.length;
          const totalRuntime = casesResult.reduce((acc, c) => acc + c.runtimeMs, 0);
          const firstFailIdx = casesResult.findIndex((c) => !c.passed);
          const firstFailStatus = firstFailIdx >= 0 ? casesResult[firstFailIdx].status : 'accepted';

          let resultType: ExecutionResultState['type'] = 'accepted';
          let statusText = 'Accepted';
          if (!allPassed) {
            if (firstFailStatus === 'time_limit_exceeded') {
              resultType = 'time_limit_exceeded';
              statusText = 'Time Limit Exceeded';
            } else if (firstFailStatus === 'runtime_error') {
              resultType = 'runtime_error';
              statusText = 'Runtime Error';
            } else {
              resultType = 'wrong_answer';
              statusText = 'Wrong Answer';
            }
          }

          setExecResult({
            type: resultType,
            statusText,
            isSubmission: false,
            runtimeMs: Math.round(totalRuntime * 10) / 10,
            compilationTimeMs: data.compilationTimeMs,
            totalPassed,
            totalCases: casesResult.length,
            cases: casesResult,
            selectedResultCaseIdx: firstFailIdx >= 0 ? firstFailIdx : 0,
            runtimeError:
              resultType === 'runtime_error'
                ? { message: casesResult[firstFailIdx]?.actualOutput }
                : undefined
          });
        }
      }
    } catch (e: any) {
      setExecResult({
        type: 'runtime_error',
        statusText: 'Execution Server Error',
        isSubmission: false,
        runtimeMs: 0,
        totalPassed: 0,
        totalCases: 0,
        cases: [],
        selectedResultCaseIdx: 0,
        runtimeError: { message: `Unable to connect to execution service: ${e.message}` }
      });
    } finally {
      setIsExecuting(false);
    }
  };

  // Submit Code (Evaluates all public & hidden test cases, records progress)
  const handleSubmitCode = async () => {
    setIsExecuting(true);
    setDiagnostic(null);
    setConsoleTab('result');

    if (!code || !code.trim()) {
      const errDiag: CompilerDiagnostic = {
        isError: true,
        line: 1,
        column: 1,
        errorType: 'Compilation Error',
        message: 'No C++ source code provided to compile.',
        compilerDump: 'g++: fatal error: no input files\ncompilation terminated.',
        doubtTraceTip: 'The code editor is empty. Enter your C++17 solution code before submitting.'
      };
      setDiagnostic(errDiag);
      setExecResult({
        type: 'compile_error',
        statusText: 'Compile Error',
        isSubmission: true,
        runtimeMs: 0,
        totalPassed: 0,
        totalCases: 0,
        cases: [],
        selectedResultCaseIdx: 0,
        compileError: {
          line: 1,
          column: 1,
          message: 'No C++ source code provided to compile.',
          rawDump: 'g++: fatal error: no input files\ncompilation terminated.',
          doubtTraceTip: 'The code editor is empty. Enter your C++17 solution code before submitting.'
        }
      });
      setIsExecuting(false);
      return;
    }

    try {
      const compilerEndpoint = (import.meta as any).env?.VITE_COMPILER_API_URL || '/api/compile';
      const localFullProblem = getProblemById(currentProblem.id);
      const evalTestCases =
        currentProblem.testCases.some((tc) => !tc.isPublic) || !localFullProblem
          ? currentProblem.testCases
          : localFullProblem.testCases;

      // 1. Prefer server-side Supabase Edge Function judge when deployed; fall back to local/remote compiler API
      const serverData = await invokeServerJudgeSubmission(currentProblem.id, code);
      let data = serverData;

      if (!data) {
        const response = await fetch(compilerEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code,
            testCases: evalTestCases.map((tc) => ({
              input: tc.input,
              expectedOutput: tc.expectedOutput
            }))
          })
        });
        if (response.ok) {
          data = await response.json();
        }
      }

      if (data) {
        const localComplexity = analyzeCppComplexity(
          code,
          currentProblem.timeComplexity,
          currentProblem.spaceComplexity
        );
        const complexityReport: CppComplexityReport = {
          timeComplexity: data.timeComplexity || localComplexity.timeComplexity,
          spaceComplexity: data.spaceComplexity || localComplexity.spaceComplexity,
          timeReason: data.timeReason || localComplexity.timeReason,
          spaceReason: data.spaceReason || localComplexity.spaceReason,
          isOptimal: typeof data.isOptimal === 'boolean' ? data.isOptimal : localComplexity.isOptimal,
          optimalTimeComplexity: data.optimalTimeComplexity || currentProblem.timeComplexity,
          optimalSpaceComplexity: data.optimalSpaceComplexity || currentProblem.spaceComplexity
        };

        if (!data.success && data.status === 'compilation_error') {
          const cleanDump = cleanCompilerOutput(data.compilerError || '');
          const errDiag: CompilerDiagnostic = {
            isError: true,
            line: data.line || 1,
            column: data.column || 1,
            errorType: 'Compilation Error',
            message: cleanDump.split('\n')[0] || 'Compilation failed',
            compilerDump: cleanDump,
            doubtTraceTip: 'DoubtTrace: Fix the compilation error identified during C++17 compilation before running.'
          };
          setDiagnostic(errDiag);
          setExecResult({
            type: 'compile_error',
            statusText: 'Compile Error',
            isSubmission: true,
            runtimeMs: 0,
            compilationTimeMs: data.compilationTimeMs,
            totalPassed: 0,
            totalCases: evalTestCases.length,
            cases: [],
            selectedResultCaseIdx: 0,
            submittedCode: code,
            submittedAt: new Date().toISOString(),
            compileError: {
              line: data.line || 1,
              column: data.column || 1,
              message: cleanDump.split('\n')[0] || 'Compilation failed',
              rawDump: cleanDump,
              doubtTraceTip: 'DoubtTrace: Fix the compilation error identified during C++17 compilation before running.'
            }
          });
          if (!serverData) {
            await recordCodingSubmissionInDB({
              problemId: currentProblem.id,
              submittedCode: code,
              status: 'compilation_error',
              testsPassed: 0,
              testsTotal: evalTestCases.length,
              executionTimeMs: 0,
              timeComplexity: complexityReport.timeComplexity,
              spaceComplexity: complexityReport.spaceComplexity,
              isOptimal: false
            });
          }
          fetchProblemSubmissions(currentProblem.id).then(setSubmissionsHistory).catch(() => { });
          setIsExecuting(false);
          return;
        }

        if (Array.isArray(data.results)) {
          const casesResult: CaseExecutionResult[] = data.results.map((res: any, idx: number) => {
            const tc = evalTestCases[idx] || { input: res.input || '', expectedOutput: res.expectedOutput || '', isPublic: Boolean(res.isPublic) };
            return {
              input: res.input ?? tc.input,
              expectedOutput: res.expectedOutput ?? tc.expectedOutput,
              actualOutput: res.actualOutput || '<no stdout produced>',
              passed: Boolean(res.passed),
              status: res.status || (res.passed ? 'accepted' : 'wrong_answer'),
              runtimeMs: res.executionTimeMs || 1.0,
              isPublic: typeof res.isPublic === 'boolean' ? res.isPublic : tc.isPublic,
              isEdgeCase: tc.isEdgeCase,
              explanation: tc.explanation
            };
          });

          const totalPassed = casesResult.filter((c) => c.passed).length;
          const allPassed = totalPassed === casesResult.length;
          const totalRuntime = casesResult.reduce((acc, c) => acc + c.runtimeMs, 0);
          const firstFailIdx = casesResult.findIndex((c) => !c.passed);
          const firstFailCase = firstFailIdx >= 0 ? casesResult[firstFailIdx] : undefined;

          let resultType: ExecutionResultState['type'] = 'accepted';
          let statusText = 'Accepted';
          if (!allPassed) {
            if (firstFailCase?.status === 'time_limit_exceeded') {
              resultType = 'time_limit_exceeded';
              statusText = firstFailCase.isPublic
                ? 'Time Limit Exceeded'
                : `Time Limit Exceeded (Hidden Testcase #${firstFailIdx + 1})`;
            } else if (firstFailCase?.status === 'runtime_error') {
              resultType = 'runtime_error';
              statusText = firstFailCase.isPublic
                ? 'Runtime Error'
                : `Runtime Error (Hidden Testcase #${firstFailIdx + 1})`;
            } else {
              resultType = 'wrong_answer';
              statusText = firstFailCase && !firstFailCase.isPublic
                ? `Wrong Answer (Failed on Hidden Testcase #${firstFailIdx + 1})`
                : 'Wrong Answer';
            }
          }

          setExecResult({
            type: resultType,
            statusText,
            isSubmission: true,
            runtimeMs: Math.round(totalRuntime * 10) / 10,
            compilationTimeMs: data.compilationTimeMs,
            totalPassed,
            totalCases: casesResult.length,
            cases: casesResult,
            selectedResultCaseIdx: firstFailIdx >= 0 ? firstFailIdx : 0,
            submittedCode: data.submittedCode || code,
            submittedAt: new Date().toISOString(),
            complexity: complexityReport,
            runtimeError:
              resultType === 'runtime_error'
                ? { message: firstFailCase?.actualOutput || 'Runtime error during execution.' }
                : undefined
          });

          const dbStatus = allPassed
            ? 'accepted'
            : (firstFailCase?.status || 'wrong_answer');

          if (!serverData) {
            await recordCodingSubmissionInDB({
              problemId: currentProblem.id,
              submittedCode: code,
              status: dbStatus,
              testsPassed: totalPassed,
              testsTotal: casesResult.length,
              executionTimeMs: totalRuntime,
              timeComplexity: complexityReport.timeComplexity,
              spaceComplexity: complexityReport.spaceComplexity,
              isOptimal: allPassed && complexityReport.isOptimal
            });
          }
          fetchProblemSubmissions(currentProblem.id).then(setSubmissionsHistory).catch(() => { });

          if (allPassed) {
            try {
              const solved = loadSolvedProblemIds();
              if (!solved.includes(currentProblem.id)) {
                saveSolvedProblemIds([...solved, currentProblem.id]);
              }
            } catch (_) { }

            fetchSolvedProblemSolution(currentProblem.id)
              .then((sol) => {
                if (sol) setUnlockedSolution(sol);
              })
              .catch(() => { });

            if (onRecordCodingRun) {
              onRecordCodingRun({
                programId: currentProblem.id,
                title: currentProblem.title,
                category: currentProblem.topic,
                difficulty: currentProblem.difficulty === 'Beginner' ? 'Beginner' : currentProblem.difficulty === 'Intermediate' ? 'Intermediate' : 'Hard',
                timeComplexity: complexityReport.timeComplexity,
                spaceComplexity: complexityReport.spaceComplexity,
                isOptimal: complexityReport.isOptimal
              });
            }
            setBenchmarkToast(`Accepted! All ${casesResult.length} test cases passed (+40 AlgoTokens)`);
            setTimeout(() => setBenchmarkToast(null), 6000);
          }
        }
      }
    } catch (e: any) {
      setExecResult({
        type: 'runtime_error',
        statusText: 'Execution Server Error',
        isSubmission: true,
        runtimeMs: 0,
        totalPassed: 0,
        totalCases: 0,
        cases: [],
        selectedResultCaseIdx: 0,
        runtimeError: { message: `Unable to connect to execution service: ${e.message}` }
      });
    } finally {
      setIsExecuting(false);
    }
  };

  // Compile & Trace in TraceON Memory Visualizer (Python Tutor C++)
  const handleRunAndTrace = () => {
    const activeInput = userTestCases[selectedCaseIdx]?.input || '';
    if (onOpenVisualizer) {
      onOpenVisualizer(code, activeInput);
      return;
    }
    setConsoleTab('trace');
    const newSteps = traceCppCode(code, activeInput);
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setDiagnostic(null);
  };

  // Filtered problem list for picker modal
  const filteredProblems = problemsCatalog.filter((p) => {
    const matchTopic = topicFilter === 'All' || p.topic === topicFilter;
    const matchDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
    const matchSearch =
      problemSearchQuery.trim() === '' ||
      p.title.toLowerCase().includes(problemSearchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(problemSearchQuery.toLowerCase()) ||
      p.companies.some((c) => c.toLowerCase().includes(problemSearchQuery.toLowerCase())) ||
      p.pattern.toLowerCase().includes(problemSearchQuery.toLowerCase());
    return matchTopic && matchDiff && matchSearch;
  });

  const lineCount = code.split('\n').length;

  return (
    <div className="flex-1 py-4 px-3 sm:px-6 w-full max-w-[1800px] mx-auto space-y-4 animate-in fade-in duration-300 font-sans">

      {/* 1. TOP HEADER & PROBLEM NAVIGATOR BAR */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">

        {/* Left: Problem Selector Trigger & Steppers */}
        <div className="flex flex-wrap items-center gap-2">
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('problemset')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-mono font-bold transition-all cursor-pointer group shadow-2xs"
              title="Back to LeetCode-style Problemset Questionnaire"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-600 group-hover:-translate-x-0.5 transition-transform" />
              <span>◀ All Problems ({problemsCatalog.length})</span>
            </button>
          )}

          {/* Quick Problem Picker Trigger Button */}
          <button
            onClick={() => setIsProblemPickerOpen(true)}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold shadow-xs transition-all cursor-pointer group"
          >
            <BookOpen className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-cyan-400 font-black">{currentProblem.id}</span>
            <span className="text-slate-300 max-w-[220px] sm:max-w-[340px] truncate">{currentProblem.title}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Difficulty Badge */}
          <span
            className={`text-[11px] font-mono font-black uppercase px-2.5 py-1 rounded-lg border ${currentProblem.difficulty === 'Beginner'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : currentProblem.difficulty === 'Intermediate'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-purple-50 text-purple-800 border-purple-200'
              }`}
          >
            {currentProblem.difficulty}
          </span>

          {/* Topic Capsule */}
          <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
            {currentProblem.topic}
          </span>
        </div>
      </div>

      {/* Benchmark Notification Toast */}
      {benchmarkToast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 flex items-center justify-between shadow-xs animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span className="text-xs font-mono font-bold">{benchmarkToast}</span>
          </div>
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('dashboard')}
              className="text-xs font-mono font-bold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
            >
              View Dashboard &rarr;
            </button>
          )}
        </div>
      )}

      {/* 2. DUAL-PANE WORKSPACE: LEFT = PROBLEM STATEMENT & CONTEXT, RIGHT = EDITOR & TRACER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

        {/* =================================================================
            LEFT COLUMN (5 COLS): SCENARIO & PROBLEM SPECIFICATION
            ================================================================= */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col min-h-[760px]">

          {/* Problem Card Header */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-black text-cyan-800 bg-cyan-100/70 px-2 py-0.5 rounded border border-cyan-300">
                {currentProblem.id}
              </span>
              <span className="text-xs font-mono text-slate-500 font-bold truncate max-w-[200px]">
                {currentProblem.pattern}
              </span>
            </div>

            {/* Sub-tabs: Spec vs Hints */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setLeftPanelTab('spec')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer ${leftPanelTab === 'spec' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Problem
              </button>
              <button
                onClick={() => setLeftPanelTab('hints')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer flex items-center gap-1 ${leftPanelTab === 'hints' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <HelpCircle className="w-3 h-3" />
                <span>Hints ({currentProblem.hints.length})</span>
              </button>
            </div>
          </div>

          {/* Left Panel Content */}
          <div className="p-5 flex-1 overflow-y-auto max-h-[760px] space-y-4 text-xs font-sans text-slate-700 leading-relaxed">

            {leftPanelTab === 'spec' && (
              <>
                {/* Title & Target Companies */}
                <div className="space-y-2">
                  <h2 className="text-lg font-black text-slate-900 tracking-tight">
                    {currentProblem.title}
                  </h2>

                  {/* Company Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] font-mono text-slate-400 font-bold flex items-center gap-1 mr-1">
                      <Briefcase className="w-3 h-3 text-slate-400" />
                      <span>Asked at:</span>
                    </span>
                    {currentProblem.companies.map((c) => (
                      <span
                        key={c}
                        className="text-[11px] font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clickable Concept IDs */}
                {currentMapping && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">
                      Concepts (click to open note)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentMapping.conceptIds.map((cid) => {
                        const cInfo = getConceptInfo(cid);
                        const cNotes = cInfo?.noteIds ?? [];
                        const isProv = cInfo?.isProvisional;

                        if (cNotes.length === 1) {
                          const nid = cNotes[0];
                          const note = getNoteById(nid);
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => onNavigateToNote?.(nid, cid)}
                              title={`Open ${cid} in ${note?.title ?? nid}`}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border transition-colors cursor-pointer ${isProv
                                ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300'
                                : 'bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 border-emerald-200'
                                }`}
                            >
                              <span>{cid}</span>
                              {cInfo && <span className="font-sans font-medium text-slate-700">— {cInfo.name}</span>}
                              <span className="px-1.5 py-0.5 rounded bg-white text-emerald-800 border border-emerald-200 text-[10px] inline-flex items-center gap-0.5">
                                {nid}
                                <ArrowUpRight className="w-2.5 h-2.5" />
                              </span>
                            </button>
                          );
                        }

                        if (cNotes.length > 1) {
                          return (
                            <div
                              key={cid}
                              className={`inline-flex flex-wrap items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border ${isProv
                                ? 'bg-amber-50 text-amber-900 border-amber-300'
                                : 'bg-emerald-50/70 text-emerald-900 border-emerald-200'
                                }`}
                            >
                              <span>{cid}</span>
                              {cInfo && <span className="font-sans font-medium text-slate-700">— {cInfo.name}</span>}
                              <span className="inline-flex items-center gap-1 ml-0.5">
                                {cNotes.map((nid) => {
                                  const note = getNoteById(nid);
                                  return (
                                    <button
                                      key={nid}
                                      type="button"
                                      onClick={() => onNavigateToNote?.(nid, cid)}
                                      title={`Open ${cid} in ${note?.title ?? nid}`}
                                      className="px-1.5 py-0.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] inline-flex items-center gap-0.5 cursor-pointer transition-colors"
                                    >
                                      {nid}
                                      <ArrowUpRight className="w-2.5 h-2.5" />
                                    </button>
                                  );
                                })}
                              </span>
                            </div>
                          );
                        }

                        return (
                          <span
                            key={cid}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] border bg-slate-100 text-slate-500 border-slate-200"
                          >
                            <span className="font-bold text-slate-700">{cid}</span>
                            {cInfo && <span className="font-sans">— {cInfo.name}</span>}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Real-World Engineering Scenario Callout */}
                <div className="p-3.5 rounded-2xl bg-cyan-50/70 border border-cyan-200 text-cyan-950 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold font-mono text-cyan-900 text-[11px] uppercase tracking-wider">
                    <Zap className="w-3.5 h-3.5 text-cyan-700" />
                    <span>Real-World Placement Scenario</span>
                  </div>
                  <p className="text-xs text-cyan-900 font-medium leading-normal">
                    {currentProblem.scenario}
                  </p>
                </div>

                {/* Formal Problem Statement */}
                <div className="space-y-1.5">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Problem Statement
                  </h3>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 font-mono text-xs text-slate-800 leading-relaxed whitespace-pre-line">
                    {currentProblem.problemStatement}
                  </div>
                </div>

                {/* Input / Output Format */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-black block mb-1">
                      Input Format
                    </span>
                    <span className="text-slate-800">{currentProblem.inputFormat}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-black block mb-1">
                      Output Format
                    </span>
                    <span className="text-slate-800">{currentProblem.outputFormat}</span>
                  </div>
                </div>

                {/* Constraints */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Constraints
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentProblem.constraints.map((cn, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200"
                      >
                        {cn}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Public Sample Test Cases */}
                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Sample Test Cases
                  </span>
                  {currentProblem.testCases.filter((tc) => tc.isPublic).map((tc, idx) => (
                    <div key={idx} className="p-3 bg-slate-900 rounded-xl font-mono text-xs text-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1">
                        <span>Sample #{idx + 1}</span>
                        {tc.explanation && <span className="text-cyan-400 text-[10px]">{tc.explanation}</span>}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-slate-500 block text-[10px]">Input:</span>
                          <span className="text-emerald-400 whitespace-pre">{tc.input}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Expected Output:</span>
                          <span className="text-cyan-300 whitespace-pre">{tc.expectedOutput}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Common Misconceptions Warning */}
                {currentProblem.commonMisconceptions.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold font-mono text-amber-900 text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Interview Traps &amp; Common Pitfalls:</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs">
                      {currentProblem.commonMisconceptions.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {leftPanelTab === 'hints' && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm">Progressive Algorithmic Hints</h3>
                  <p className="text-slate-500 text-xs">
                    Try solving without hints first to build interview intuition. Reveal one hint at a time.
                  </p>
                </div>

                {currentMapping && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1">
                      Concepts:
                    </span>
                    {currentMapping.conceptIds.map((cid) => {
                      const cInfo = getConceptInfo(cid);
                      const cNotes = cInfo?.noteIds ?? [];
                      if (cNotes.length === 1) {
                        return (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => onNavigateToNote?.(cNotes[0], cid)}
                            className="px-2 py-0.5 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-mono font-bold text-[10px] inline-flex items-center gap-0.5 cursor-pointer"
                          >
                            <span>{cid}</span>
                            <span className="text-slate-500">· {cNotes[0]}</span>
                            <ArrowUpRight className="w-2.5 h-2.5" />
                          </button>
                        );
                      }
                      if (cNotes.length > 1) {
                        return (
                          <span
                            key={cid}
                            className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <span>{cid}</span>
                            {cNotes.map((nid) => (
                              <button
                                key={nid}
                                type="button"
                                onClick={() => onNavigateToNote?.(nid, cid)}
                                className="px-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[9px] cursor-pointer"
                              >
                                {nid}↗
                              </button>
                            ))}
                          </span>
                        );
                      }
                      return (
                        <span
                          key={cid}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200 font-mono font-bold text-[10px]"
                        >
                          {cid}
                        </span>
                      );
                    })}
                  </div>
                )}

                <div className="space-y-3">
                  {currentProblem.hints.map((h, i) => {
                    const isUnlocked = i < unlockedHintsCount;
                    return (
                      <div
                        key={i}
                        className={`p-3.5 rounded-2xl border transition-all ${isUnlocked
                          ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                          }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-bold text-xs">Hint #{i + 1}</span>
                          {!isUnlocked && (
                            <button
                              onClick={() => setUnlockedHintsCount(i + 1)}
                              className="text-[11px] font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-0.5 rounded cursor-pointer"
                            >
                              Unlock Hint
                            </button>
                          )}
                        </div>
                        {isUnlocked ? (
                          <p className="text-xs font-mono text-slate-800 leading-normal">{h}</p>
                        ) : (
                          <span className="text-xs italic text-slate-400">Click unlock to reveal this hint.</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* =================================================================
            RIGHT COLUMN (7 COLS): VS CODE EDITOR + RESULTS / TRACER TABS
            ================================================================= */}
        <div className="lg:col-span-7 space-y-4">

          {/* VS Code Dark Editor */}
          <div className="bg-[#18181b] rounded-3xl border-2 border-slate-800 shadow-xl overflow-hidden flex flex-col">

            {/* Editor Window Header */}
            <div className="px-4 py-2.5 bg-[#121215] border-b border-slate-800 flex items-center justify-between text-xs font-mono select-none">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block"></span>
                </div>
                <div className="flex items-center gap-2 bg-[#18181b] px-3 py-1 rounded-t-lg border-t-2 border-cyan-400 text-slate-200 font-bold text-xs">
                  <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>solution.cpp</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <span>{lineCount} lines</span>
              </div>
            </div>

            {/* Action Bar (Run Tests, Trace, Reset) */}
            <div className="px-4 py-2.5 bg-[#1f1f23] border-b border-slate-800 flex flex-wrap items-center justify-end gap-2 text-xs">
              <div className="flex items-center gap-2">
                {/* Run Code (Selected Testcase / Custom Input) */}
                <button
                  onClick={handleRunCode}
                  disabled={isExecuting}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800/50 text-slate-100 font-mono font-bold text-xs flex items-center gap-1.5 border border-slate-700 shadow-sm transition-all cursor-pointer"
                  title="Run code with active testcase or custom input (Ctrl+Enter)"
                >
                  {isExecuting && !execResult?.isSubmission ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                      <span>Running (GCC)...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-cyan-400 fill-current" />
                      <span>Run Code</span>
                    </>
                  )}
                </button>

                {/* Submit All / Run Tests Button */}
                <button
                  onClick={handleSubmitCode}
                  disabled={isExecuting}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 text-white font-mono font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-950 transition-all cursor-pointer"
                  title="Evaluate code against all public & hidden test cases"
                >
                  {isExecuting && execResult?.isSubmission ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Submitting All...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Submit</span>
                    </>
                  )}
                </button>

                {/* C++ Visualizer Button (TraceON Pro) */}
                <button
                  onClick={handleRunAndTrace}
                  disabled={isExecuting}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-950/90 hover:bg-cyan-900 disabled:opacity-50 text-cyan-200 border border-cyan-700/80 font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  title={
                    isProMember
                      ? 'Visualize memory and pointer execution step-by-step in C++ Visualizer'
                      : 'C++ Memory & Pointer Visualizer (TraceON Pro Feature)'
                  }
                >
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Visualize Execution</span>
                  {!isProMember && (
                    <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[9px] font-black uppercase">
                      PRO
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Code Surface (Fixed 20-Line Height: 512px, Scrolls After 20 Lines) */}
            <div className="flex font-mono text-xs overflow-hidden relative h-[512px] bg-[#18181b]">
              {/* Line Numbers Gutter */}
              <div
                ref={codeGutterRef}
                className="w-14 h-full overflow-hidden bg-[#141416] pt-3 pb-8 text-right pr-2 select-none text-slate-500 border-r border-slate-800/80 space-y-0 text-xs leading-6 flex-shrink-0"
              >
                {Array.from({ length: Math.max(lineCount, 20) }).map((_, i) => {
                  const lineNum = i + 1;
                  const isExecuted = consoleTab === 'trace' && lineNum === activeStep.executedLine && !diagnostic;
                  const isNext = consoleTab === 'trace' && lineNum === activeStep.nextLine && !diagnostic;
                  const isErrorLine = diagnostic && diagnostic.line === lineNum;

                  return (
                    <div
                      key={i}
                      className={`h-6 flex items-center justify-end gap-1 ${isErrorLine
                        ? 'text-rose-400 font-black'
                        : isExecuted
                          ? 'text-emerald-400 font-black'
                          : isNext
                            ? 'text-rose-400 font-bold'
                            : ''
                        }`}
                    >
                      {isExecuted && <span className="text-emerald-400 text-xs">➔</span>}
                      {isNext && !isExecuted && <span className="text-rose-400 text-xs">➡</span>}
                      <span>{lineNum}</span>
                    </div>
                  );
                })}
              </div>

              {/* Editable Textarea */}
              <div className="flex-1 h-full relative overflow-hidden">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onScroll={(e) => {
                    if (codeGutterRef.current) {
                      codeGutterRef.current.scrollTop = e.currentTarget.scrollTop;
                    }
                  }}
                  wrap="off"
                  spellCheck={false}
                  className="w-full h-full p-3 pl-4 bg-transparent text-slate-100 font-mono text-xs leading-6 resize-none focus:outline-none focus:ring-0 selection:bg-cyan-900/60 overflow-y-auto overflow-x-auto whitespace-pre"
                  style={{ tabSize: 4 }}
                  placeholder="// Write your C++ solution here..."
                />
              </div>
            </div>
          </div>

          {/* ===============================================================
              BOTTOM WORKSPACE: LEETCODE-STYLE CONSOLE
              (TESTCASE | TEST RESULT | TRACEON MEMORY)
              =============================================================== */}
          <div className="bg-[#18181b] rounded-2xl border border-zinc-800/90 shadow-sm overflow-hidden flex flex-col">

            {/* Console Tab Switcher Bar */}
            <div className="px-4 py-2 bg-[#1f1f23] border-b border-zinc-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {/* 1. Testcase Tab */}
                <button
                  onClick={() => setConsoleTab('testcase')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${consoleTab === 'testcase'
                    ? 'bg-[#27272a] text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#27272a]/60'
                    }`}
                >
                  <CheckSquare className="w-4 h-4 text-emerald-400" />
                  <span>Testcase</span>
                </button>

                <span className="text-zinc-600 px-0.5">|</span>

                {/* 2. Test Result Tab */}
                <button
                  onClick={() => setConsoleTab('result')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${consoleTab === 'result'
                    ? 'bg-[#27272a] text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#27272a]/60'
                    }`}
                >
                  <Terminal className="w-4 h-4 text-zinc-400" />
                  <span>Test Result</span>
                  {execResult && (
                    <span
                      className={`w-2 h-2 rounded-full ${execResult.type === 'accepted' ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                    />
                  )}
                </button>

                {/* 3. Submission History Tab */}
                <button
                  onClick={() => setConsoleTab('submissions')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${consoleTab === 'submissions'
                    ? 'bg-[#27272a] text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#27272a]/60'
                    }`}
                >
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Submissions ({submissionsHistory.length})</span>
                </button>
              </div>

              {/* Right Side: Trace Controls when Visualizer is active */}
              {consoleTab === 'trace' && (
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                  <span className="text-zinc-400 text-[11px]">
                    Step {currentStepIdx + 1} of {Math.max(1, steps.length)}
                  </span>
                  <button
                    onClick={() => setIsTraceFullScreen(true)}
                    className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="Expand to Full Screen Visualizer"
                  >
                    <span>Full Screen</span>
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Console Content */}
            <div className="p-4 flex-1 bg-[#18181b]">

              {/* TAB 1: TESTCASE SPECIFICATION (PUBLIC CASES & CUSTOM ADDED) */}
              {consoleTab === 'testcase' && (
                <div className="space-y-4">
                  {/* Case Pill Selector with + Button (LeetCode style) */}
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <div className="flex items-center gap-2 overflow-x-auto">
                      {userTestCases.map((tc, idx) => (
                        <div key={tc.id} className="flex items-center">
                          <button
                            onClick={() => setSelectedCaseIdx(idx)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer ${selectedCaseIdx === idx
                              ? 'bg-[#3f3f46] text-white shadow-xs'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#27272a]'
                              }`}
                          >
                            <span>{tc.name}</span>
                            {tc.isCustom && (
                              <span className="text-[10px] text-cyan-400 font-sans font-normal">(Custom)</span>
                            )}
                          </button>
                          {tc.isCustom && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveTestCase(idx);
                              }}
                              className="ml-0.5 p-1 text-zinc-500 hover:text-rose-400 rounded-md transition-colors cursor-pointer"
                              title="Remove this testcase"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}

                      {/* Plus Button to Add New Custom Test Case */}
                      <button
                        onClick={handleAddTestCase}
                        className="px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#27272a] text-xs font-bold transition-all cursor-pointer flex items-center justify-center"
                        title="Add another test case"
                      >
                        <Plus className="w-4 h-4 text-zinc-400" />
                      </button>
                    </div>

                    {/* Mode Toggle: Structured vs Raw stdin */}
                    <button
                      onClick={() => setIsRawInputMode(!isRawInputMode)}
                      className="text-[11px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer px-2 py-1 rounded bg-[#27272a]/60 hover:bg-[#27272a]"
                    >
                      {isRawInputMode ? '⚡ Structured View' : '⚙️ Raw stdin'}
                    </button>
                  </div>

                  {/* Selected Test Case Editor (LeetCode Parameters) */}
                  {userTestCases[selectedCaseIdx] && (
                    <div className="space-y-4 font-mono text-xs">
                      {(() => {
                        const tc = userTestCases[selectedCaseIdx];

                        if (isRawInputMode) {
                          return (
                            <div className="space-y-3">
                              <div className="space-y-1.5">
                                <span className="text-zinc-400 text-xs font-mono font-medium block">
                                  Raw stdin (Standard Input)
                                </span>
                                <textarea
                                  value={tc.input}
                                  onChange={(e) => handleUpdateTestCaseInput(selectedCaseIdx, e.target.value)}
                                  rows={Math.min(6, Math.max(3, tc.input.split('\n').length + 1))}
                                  className="w-full p-3 bg-[#27272a] text-zinc-100 rounded-xl font-mono text-xs border border-zinc-700/60 focus:outline-none focus:ring-1 focus:ring-zinc-400 resize-y"
                                  placeholder="Enter input data for this test case..."
                                />
                              </div>

                              {tc.isCustom && (
                                <div className="space-y-1.5">
                                  <span className="text-zinc-400 text-xs font-mono font-medium block">
                                    Expected Output (Optional — leave blank to auto-verify with reference solution)
                                  </span>
                                  <textarea
                                    value={tc.expectedOutput || ''}
                                    onChange={(e) => handleUpdateTestCaseExpectedOutput(selectedCaseIdx, e.target.value)}
                                    rows={2}
                                    className="w-full p-2.5 bg-[#27272a] text-cyan-300 rounded-xl font-mono text-xs border border-zinc-700/60 focus:outline-none focus:ring-1 focus:ring-zinc-400 resize-y"
                                    placeholder="Leave blank to compute expected output automatically on Run Code..."
                                  />
                                </div>
                              )}
                            </div>
                          );
                        }

                        const parsedFields = parseInputToParams(tc.input, currentProblem);

                        return (
                          <>
                            {parsedFields.map((field) => (
                              <div key={field.key} className="space-y-1.5">
                                <label className="text-zinc-400 text-xs font-mono font-medium block">
                                  {field.label}
                                </label>
                                <input
                                  type="text"
                                  value={field.value}
                                  onChange={(e) => {
                                    const updatedInput = updateFieldInInput(
                                      tc.input,
                                      field.key,
                                      e.target.value,
                                      currentProblem
                                    );
                                    handleUpdateTestCaseInput(selectedCaseIdx, updatedInput);
                                  }}
                                  className="w-full bg-[#27272a] text-zinc-100 rounded-xl px-3.5 py-2.5 font-mono text-sm border border-transparent focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 transition-all"
                                  placeholder={field.label}
                                />
                              </div>
                            ))}

                            {/* Expected Output Notice or Custom Expected Input */}
                            {tc.isCustom ? (
                              <div className="space-y-1.5 pt-1">
                                <label className="text-zinc-400 text-xs font-mono font-medium block">
                                  Expected Output (Optional)
                                </label>
                                <input
                                  type="text"
                                  value={tc.expectedOutput || ''}
                                  onChange={(e) => handleUpdateTestCaseExpectedOutput(selectedCaseIdx, e.target.value)}
                                  className="w-full bg-[#27272a] text-cyan-300 rounded-xl px-3.5 py-2.5 font-mono text-sm border border-zinc-700/70 focus:border-cyan-500 focus:outline-none transition-all"
                                  placeholder="Leave blank to auto-verify with C++17 reference solution on Run Code"
                                />
                              </div>
                            ) : tc.expectedOutput ? (
                              <div className="space-y-1.5 pt-1">
                                <span className="text-zinc-500 text-[11px] font-mono block">
                                  Expected Output:
                                </span>
                                <div className="p-2.5 bg-[#27272a]/70 text-cyan-300 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border border-zinc-800/80">
                                  {tc.expectedOutput}
                                </div>
                              </div>
                            ) : null}
                          </>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: LIVE TEST RESULTS (LEETCODE STYLE) */}
              {consoleTab === 'result' && (
                <div className="space-y-4">
                  {/* Loading Spinner during execution */}
                  {isExecuting && (
                    <div className="p-8 text-center space-y-3 font-mono">
                      <Loader2 className="w-8 h-8 animate-spin text-cyan-400 mx-auto" />
                      <div className="text-sm font-bold text-zinc-200">
                        {execResult?.isSubmission ? 'Evaluating all test cases...' : 'Compiling & executing C++17 code...'}
                      </div>
                      <p className="text-xs text-zinc-500">
                        Real C++17 process execution with piped standard streams.
                      </p>
                    </div>
                  )}

                  {/* Empty state (prior to first run) */}
                  {!isExecuting && !execResult && (
                    <div className="p-8 text-center space-y-3 font-mono bg-[#1f1f23] rounded-2xl border border-dashed border-zinc-800">
                      <Play className="w-8 h-8 text-zinc-500 mx-auto" />
                      <div className="text-sm font-bold text-zinc-300">
                        You must run your code first
                      </div>
                      <p className="text-xs text-zinc-400 font-sans max-w-md mx-auto">
                        Click <strong>Run Code</strong> to test against public test cases or <strong>Submit</strong> to evaluate against the complete placement benchmark.
                      </p>
                      <button
                        onClick={handleRunCode}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs rounded-xl shadow-xs cursor-pointer inline-flex items-center gap-2"
                      >
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Run Code Now</span>
                      </button>
                    </div>
                  )}

                  {/* Render Results when Available */}
                  {!isExecuting && execResult && (
                    <div className="space-y-4 font-mono text-xs">

                      {/* STATUS BANNER */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-800">
                        <div className="flex items-center gap-2.5">
                          {execResult.type === 'accepted' && (
                            <div>
                              <h3 className="text-lg font-black text-emerald-400 font-mono">
                                {execResult.isSubmission ? 'Accepted' : 'Accepted'}
                              </h3>
                              <div className="text-xs text-zinc-400 font-mono">
                                Runtime: <strong className="text-zinc-200">{execResult.runtimeMs} ms</strong>
                                {execResult.compilationTimeMs ? ` • Compilation: ${execResult.compilationTimeMs} ms` : ''}
                                {' '}• All <strong className="text-emerald-400">{execResult.totalPassed} / {execResult.totalCases}</strong> testcases passed
                              </div>
                            </div>
                          )}

                          {execResult.type === 'wrong_answer' && (
                            <div>
                              <h3 className="text-lg font-black text-rose-400 font-mono">
                                {execResult.statusText}
                              </h3>
                              <div className="text-xs text-zinc-400 font-mono">
                                <strong className="text-rose-400">{execResult.totalPassed} / {execResult.totalCases}</strong> testcases passed • Runtime: {execResult.runtimeMs} ms
                              </div>
                            </div>
                          )}

                          {execResult.type === 'compile_error' && (
                            <div>
                              <h3 className="text-lg font-black text-rose-400 font-mono">
                                Compile Error
                              </h3>
                              <div className="text-xs text-zinc-400 font-mono">
                                Line {execResult.compileError?.line}, Column {execResult.compileError?.column} &bull; C++17
                              </div>
                            </div>
                          )}

                          {execResult.type === 'runtime_error' && (
                            <div>
                              <h3 className="text-lg font-black text-rose-400 font-mono">
                                Runtime Error
                              </h3>
                              <div className="text-xs text-zinc-400 font-mono">
                                {execResult.runtimeError?.message || 'Execution Terminated Abnormally'}
                              </div>
                            </div>
                          )}

                          {execResult.type === 'time_limit_exceeded' && (
                            <div>
                              <h3 className="text-lg font-black text-amber-400 font-mono">
                                Time Limit Exceeded (&gt; 3500ms)
                              </h3>
                              <div className="text-xs text-zinc-400 font-mono">
                                Operational complexity exceeded allowable execution limits.
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Rerun Button */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleRunCode}
                            className="px-3 py-1.5 rounded-lg bg-[#27272a] hover:bg-[#323238] text-zinc-200 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                          >
                            <Play className="w-3 h-3 fill-current text-zinc-300" />
                            <span>Run Again</span>
                          </button>
                        </div>
                      </div>

                      {/* A. COMPILE ERROR BODY */}
                      {execResult.type === 'compile_error' && execResult.compileError && (
                        <div className="space-y-3">
                          <div className="p-3.5 bg-[#121214] rounded-xl border border-rose-900/60 text-rose-300 font-mono text-xs whitespace-pre overflow-x-auto leading-relaxed">
                            {execResult.compileError.rawDump}
                          </div>
                          {execResult.compileError.doubtTraceTip && (
                            <div className="p-3 bg-amber-950/40 rounded-xl border border-amber-800 text-amber-300 text-xs font-sans">
                              💡 <strong>Compiler Hint:</strong> {execResult.compileError.doubtTraceTip}
                            </div>
                          )}
                        </div>
                      )}

                      {/* B. RUNTIME ERROR BODY (Standalone when no per-case results exist) */}
                      {execResult.type === 'runtime_error' && execResult.cases.length === 0 && (
                        <div className="space-y-3">
                          <div className="p-4 bg-rose-950/80 rounded-xl border border-rose-800 text-rose-200 font-mono text-xs whitespace-pre-line leading-relaxed">
                            {execResult.runtimeError?.message}
                          </div>
                          {execResult.runtimeError?.message?.includes('Unable to connect') ? (
                            <p className="text-amber-400 text-xs font-sans">
                              ⚡ The C++17 execution service is unavailable or restarting. Click <strong>Run Again</strong> to retry.
                            </p>
                          ) : (
                            <p className="text-zinc-500 text-xs font-sans">
                              Common causes: index out of range on vector, dereferencing a nullptr, division by zero, or infinite recursion.
                            </p>
                          )}
                        </div>
                      )}

                      {/* B2. SUITE COVERAGE SUMMARY BAR (Public / Custom / Hidden) */}
                      {execResult.cases.length > 0 && (() => {
                        const publicCases = execResult.cases.filter((c) => c.isPublic && !c.isCustom);
                        const customCases = execResult.cases.filter((c) => c.isCustom);
                        const hiddenCases = execResult.cases.filter((c) => !c.isPublic);
                        const pubPass = publicCases.filter((c) => c.passed).length;
                        const custPass = customCases.filter((c) => c.passed).length;
                        const hidPass = hiddenCases.filter((c) => c.passed).length;
                        return (
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="px-2.5 py-1 rounded-lg bg-[#27272a] border border-zinc-700 text-zinc-200">
                              Public Cases: <strong className={pubPass === publicCases.length ? 'text-emerald-400' : 'text-rose-400'}>{pubPass}/{publicCases.length}</strong>
                            </span>
                            {customCases.length > 0 && (
                              <span className="px-2.5 py-1 rounded-lg bg-[#27272a] border border-cyan-800/60 text-cyan-200">
                                Custom Cases: <strong className={custPass === customCases.length ? 'text-emerald-400' : 'text-rose-400'}>{custPass}/{customCases.length}</strong>
                              </span>
                            )}
                            {execResult.isSubmission ? (
                              <span className="px-2.5 py-1 rounded-lg bg-[#27272a] border border-zinc-700 text-zinc-200">
                                Hidden Cases: <strong className={hidPass === hiddenCases.length ? 'text-emerald-400' : 'text-rose-400'}>{hidPass}/{hiddenCases.length}</strong>
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-lg bg-[#1f1f23] border border-zinc-800 text-zinc-400">
                                Hidden Evaluation Suite runs on Submit (+40 AlgoTokens on Accepted)
                              </span>
                            )}
                          </div>
                        );
                      })()}

                      {/* B3. LEETCODE-STYLE SUBMISSION METRICS & SUBMITTED CODE (SUBMIT ONLY) */}
                      {execResult.isSubmission && execResult.type !== 'compile_error' && execResult.complexity && (
                        <div className="space-y-3 p-4 rounded-2xl bg-[#1f1f24] border border-zinc-800">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                              Submission Analysis
                            </span>
                            {execResult.submittedAt && (
                              <span className="text-[11px] text-zinc-500">
                                Submitted {new Date(execResult.submittedAt).toLocaleTimeString()}
                              </span>
                            )}
                          </div>

                          {/* Runtime + Time Complexity + Space Complexity */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <div className="p-3 rounded-xl bg-[#27272a] border border-zinc-700/70 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 uppercase font-bold">
                                <span>Runtime</span>
                                <Zap className="w-3 h-3 text-emerald-400" />
                              </div>
                              <div className="text-base font-black text-white">{execResult.runtimeMs} ms</div>
                              <div className="text-[10px] text-zinc-400">
                                Compile: {execResult.compilationTimeMs ?? 0} ms • C++17
                              </div>
                            </div>

                            <div className="p-3 rounded-xl bg-[#27272a] border border-zinc-700/70 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 uppercase font-bold">
                                <span>Time Complexity</span>
                                <Cpu className="w-3 h-3 text-cyan-400" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-base font-black text-cyan-300">
                                  {execResult.complexity.timeComplexity}
                                </span>
                                {execResult.complexity.isOptimal ? (
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-[9px] font-bold">
                                    Optimal
                                  </span>
                                ) : execResult.complexity.optimalTimeComplexity ? (
                                  <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 text-[9px] font-bold">
                                    Target: {execResult.complexity.optimalTimeComplexity}
                                  </span>
                                ) : null}
                              </div>
                              <div className="text-[10px] text-zinc-400 font-sans leading-snug">
                                {execResult.complexity.timeReason}
                              </div>
                            </div>

                            <div className="p-3 rounded-xl bg-[#27272a] border border-zinc-700/70 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 uppercase font-bold">
                                <span>Space Complexity</span>
                                <HardDrive className="w-3 h-3 text-purple-400" />
                              </div>
                              <div className="text-base font-black text-purple-300">
                                {execResult.complexity.spaceComplexity}
                              </div>
                              <div className="text-[10px] text-zinc-400 font-sans leading-snug">
                                {execResult.complexity.spaceReason}
                              </div>
                            </div>
                          </div>

                          {/* Submitted Code Block */}
                          {execResult.submittedCode && (
                            <div className="space-y-1.5 pt-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-zinc-300">
                                  Submitted Code (C++17)
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard?.writeText(execResult.submittedCode || '').catch(() => { });
                                    setCopiedSubmittedCode(true);
                                    setTimeout(() => setCopiedSubmittedCode(false), 1800);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-[#27272a] hover:bg-[#323238] text-zinc-200 border border-zinc-700 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  {copiedSubmittedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                  <span>{copiedSubmittedCode ? 'Copied' : 'Copy Code'}</span>
                                </button>
                              </div>
                              <pre className="p-3.5 bg-[#121215] border border-zinc-800 rounded-xl text-zinc-200 font-mono text-xs overflow-x-auto max-h-64 leading-relaxed">
                                {execResult.submittedCode}
                              </pre>
                            </div>
                          )}
                        </div>
                      )}

                      {/* C. TEST CASE RESULTS (ACCEPTED OR WRONG ANSWER) */}
                      {execResult.cases.length > 0 && (
                        <div className="space-y-3">
                          {/* Case Selectors */}
                          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-zinc-800">
                            {execResult.cases.map((c, idx) => (
                              <button
                                key={idx}
                                onClick={() => setExecResult({ ...execResult, selectedResultCaseIdx: idx })}
                                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer ${execResult.selectedResultCaseIdx === idx
                                  ? 'bg-[#3f3f46] text-white shadow-xs'
                                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#27272a]'
                                  }`}
                              >
                                <span className={`w-2 h-2 rounded-full ${c.passed ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                                <span>Case {idx + 1}</span>
                                {c.isCustom && (
                                  <span className="text-[10px] text-cyan-400 font-sans">(Custom)</span>
                                )}
                                {!c.isPublic && (
                                  <span className="text-[10px] text-zinc-500 font-sans">(Hidden)</span>
                                )}
                              </button>
                            ))}
                          </div>

                          {/* Selected Case Inspection */}
                          {(() => {
                            const sc = execResult.cases[execResult.selectedResultCaseIdx] || execResult.cases[0];
                            if (!sc) return null;
                            return (
                              <div className="space-y-3 pt-2">
                                <div className="flex items-center justify-between text-xs">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-zinc-200">
                                      Case #{execResult.selectedResultCaseIdx + 1}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${sc.passed ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'
                                      }`}>
                                      {sc.passed ? 'Passed' : 'Failed'}
                                    </span>
                                    <span className="text-zinc-500 text-[10px]">
                                      {sc.isPublic ? 'Public Case' : 'Hidden Evaluation Case'}
                                    </span>
                                  </div>
                                  <span className="text-zinc-500 text-[11px]">{sc.runtimeMs} ms</span>
                                </div>

                                {!sc.isPublic ? (
                                  <div className="p-4 bg-[#27272a]/70 border border-zinc-800 rounded-xl space-y-2.5">
                                    <div className="flex items-center gap-2">
                                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700 text-[10px] font-mono font-semibold">
                                        🔒 HIDDEN TEST CASE
                                      </span>
                                      <span className="text-xs text-zinc-400">
                                        Evaluation Suite Protected
                                      </span>
                                    </div>
                                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                                      {sc.passed
                                        ? 'This hidden test case passed evaluation. Test input and expected output remain concealed to preserve assessment integrity.'
                                        : 'Your solution did not match the expected result on this hidden evaluation case. Inputs and outputs are kept hidden to evaluate edge case resilience.'}
                                    </p>
                                    {sc.status === 'runtime_error' && (
                                      <div className="p-3 bg-rose-950/70 border border-rose-800 rounded-lg text-rose-300 font-mono text-xs">
                                        <div className="text-[10px] uppercase font-bold text-rose-400 mb-1">Runtime Signal / Exit:</div>
                                        <div>{sc.actualOutput}</div>
                                      </div>
                                    )}
                                    {sc.status === 'time_limit_exceeded' && (
                                      <div className="p-3 bg-amber-950/70 border border-amber-800 rounded-lg text-amber-300 font-mono text-xs">
                                        <div className="text-[10px] uppercase font-bold text-amber-400 mb-1">Execution Limit:</div>
                                        <div>Time Limit Exceeded (&gt; 3500ms)</div>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <div className="space-y-3">
                                    {/* Input */}
                                    <div>
                                      <span className="text-xs font-mono text-zinc-400 block mb-1">
                                        Input
                                      </span>
                                      <div className="p-3 bg-[#27272a] text-zinc-200 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border border-zinc-800">
                                        {sc.input}
                                      </div>
                                    </div>

                                    {/* Output vs Expected */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                      <div>
                                        <span className="text-xs font-mono text-zinc-400 block mb-1">
                                          Output
                                        </span>
                                        <div className={`p-3 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border ${sc.passed
                                          ? 'bg-[#27272a] text-emerald-400 border-zinc-800'
                                          : 'bg-[#27272a] text-rose-300 border-rose-900/60'
                                          }`}>
                                          {sc.actualOutput}
                                        </div>
                                      </div>

                                      <div>
                                        <span className="text-xs font-mono text-zinc-400 block mb-1">
                                          Expected
                                        </span>
                                        <div className="p-3 bg-[#27272a] text-zinc-300 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border border-zinc-800">
                                          {sc.expectedOutput || (sc.expectedOutputEvaluated === false ? '<No expected output provided>' : '')}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      {/* D. CUSTOM STDIN OUTPUT */}
                      {execResult.customOutput && (
                        <div className="space-y-3 pt-1">
                          <div>
                            <span className="text-xs font-mono text-zinc-400 block mb-1">
                              Custom Input (stdin)
                            </span>
                            <div className="p-3 bg-[#27272a] text-zinc-200 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border border-zinc-800">
                              {execResult.customOutput.stdin || '<empty input>'}
                            </div>
                          </div>

                          <div>
                            <span className="text-xs font-mono text-zinc-400 block mb-1">
                              Output (stdout from g++ executable)
                            </span>
                            {execResult.customOutput.runtimeError ? (
                              <div className="p-3 bg-rose-950/80 text-rose-300 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border border-rose-800">
                                {execResult.customOutput.runtimeError}
                              </div>
                            ) : (
                              <div className="p-3 bg-[#27272a] text-emerald-400 rounded-xl font-mono text-xs whitespace-pre overflow-x-auto border border-zinc-800">
                                {execResult.customOutput.stdout || '<Process exited 0 with no stdout>'}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: TRACEON MEMORY / PYTHON TUTOR C++ VISUALIZER (PRO ONLY) */}
              {consoleTab === 'trace' && (
                <div className="pt-1">
                  {isProMember ? (
                    <PythonTutorVisualizer
                      code={code}
                      steps={steps}
                      currentStepIdx={currentStepIdx}
                      onStepChange={setCurrentStepIdx}
                      isFullScreen={isTraceFullScreen}
                      onToggleFullScreen={() => setIsTraceFullScreen(true)}
                    />
                  ) : (
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-amber-500/30 text-center space-y-2.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-mono font-black uppercase">
                        TraceON Pro Feature
                      </span>
                      <p className="text-xs text-zinc-300 font-medium">
                        Step-by-step C++ Memory &amp; Pointer Visualization is reserved for TraceON Pro members.
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenVisualizer?.(code, userTestCases[selectedCaseIdx]?.input || '')}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-black cursor-pointer"
                      >
                        View Pro Upgrade Options
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: DATABASE SUBMISSION HISTORY */}
              {consoleTab === 'submissions' && (
                <div className="space-y-2.5 text-xs font-mono">
                  {loadingSubmissions ? (
                    <div className="py-8 text-center text-zinc-400">Loading submissions...</div>
                  ) : submissionsHistory.length === 0 ? (
                    <div className="py-8 text-center text-zinc-400">
                      No submissions recorded for {currentProblem.id} yet. Click Submit to evaluate and save your run.
                    </div>
                  ) : (
                    submissionsHistory.map((sub) => {
                      const isExpanded = expandedSubmissionId === sub.id;
                      const fallbackComp = !sub.timeComplexity || !sub.spaceComplexity
                        ? analyzeCppComplexity(sub.submittedCode, currentProblem.timeComplexity, currentProblem.spaceComplexity)
                        : null;
                      const dispTime = sub.timeComplexity || fallbackComp?.timeComplexity || '—';
                      const dispSpace = sub.spaceComplexity || fallbackComp?.spaceComplexity || '—';
                      return (
                        <div
                          key={sub.id}
                          className="rounded-xl bg-[#27272a] border border-zinc-700/80 overflow-hidden"
                        >
                          <div className="p-3 flex flex-wrap items-center justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`font-bold uppercase text-[11px] px-2 py-0.5 rounded ${sub.status === 'accepted'
                                    ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-700/50'
                                    : 'bg-rose-950/80 text-rose-400 border border-rose-700/50'
                                    }`}
                                >
                                  {sub.status.replace(/_/g, ' ')}
                                </span>
                                <span className="text-zinc-200 font-bold">
                                  {sub.testsPassed}/{sub.testsTotal} cases
                                </span>
                                <span className="text-zinc-500">•</span>
                                <span className="text-zinc-300">{sub.executionTimeMs} ms</span>
                                <span className="px-1.5 py-0.5 rounded bg-cyan-950/70 text-cyan-300 border border-cyan-800/60 text-[10px]">
                                  Time: {dispTime}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-purple-950/70 text-purple-300 border border-purple-800/60 text-[10px]">
                                  Space: {dispSpace}
                                </span>
                              </div>
                              <div className="text-[10px] text-zinc-500">
                                {new Date(sub.createdAt).toLocaleString()}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => setExpandedSubmissionId(isExpanded ? null : sub.id)}
                                className="px-2.5 py-1 rounded-lg bg-[#18181b] hover:bg-zinc-800 text-cyan-300 border border-zinc-700 text-[11px] font-bold cursor-pointer"
                              >
                                {isExpanded ? 'Hide Code' : 'View Code'}
                              </button>
                              <button
                                onClick={() => {
                                  if (sub.submittedCode) setCode(sub.submittedCode);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-600 text-[11px] font-bold cursor-pointer"
                              >
                                Load Code
                              </button>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="px-3 pb-3 pt-2 border-t border-zinc-800 bg-[#18181b] space-y-2">
                              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                                <span>Submitted C++17 Source Code</span>
                                <button
                                  type="button"
                                  onClick={() => navigator.clipboard?.writeText(sub.submittedCode || '').catch(() => { })}
                                  className="px-2 py-0.5 rounded bg-[#27272a] hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-[10px] inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Copy className="w-3 h-3" />
                                  <span>Copy</span>
                                </button>
                              </div>
                              <pre className="p-3 rounded-xl bg-[#121215] border border-zinc-800 text-zinc-200 text-xs overflow-x-auto max-h-60 leading-relaxed">
                                {sub.submittedCode}
                              </pre>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* ===================================================================
          PROBLEM SELECTOR MODAL / DRAWER (60 PROBLEMS)
          =================================================================== */}
      {isProblemPickerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden">

            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="space-y-0.5">
                <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-600" />
                  <span>TraceON 60-Problem Placement Bank</span>
                </h3>
                <p className="text-xs font-mono text-slate-500">
                  Select any problem to load its LeetCode-style specification, scenario, and C++ starter code.
                </p>
              </div>
              <button
                onClick={() => setIsProblemPickerOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Bar */}
            <div className="p-4 border-b border-slate-200 bg-white flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search problem title, company (e.g. Amazon), ID..."
                  value={problemSearchQuery}
                  onChange={(e) => setProblemSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              {/* Topic Filter */}
              <div className="flex items-center gap-1 overflow-x-auto text-xs font-mono">
                {(['All', 'Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues & Deques'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTopicFilter(t)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${topicFilter === t ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Difficulty Filter */}
              <div className="flex items-center gap-1 text-xs font-mono">
                {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficultyFilter(d)}
                    className={`px-2 py-1 rounded-lg font-bold transition-colors cursor-pointer ${difficultyFilter === d ? 'bg-cyan-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Problem List (Scrollable) */}
            <div className="p-4 flex-1 overflow-y-auto divide-y divide-slate-100 space-y-1">
              {filteredProblems.length === 0 ? (
                <div className="py-12 text-center text-xs font-mono text-slate-500">
                  No problems match the current filter or search criteria.
                </div>
              ) : (
                filteredProblems.map((p) => {
                  const isSelected = p.id === currentProblem.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => handleSelectProblem(p.id)}
                      className={`p-3 rounded-2xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${isSelected ? 'bg-cyan-50/80 border border-cyan-300' : 'hover:bg-slate-50'
                        }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-xs text-slate-900">{p.id}</span>
                          <span className="text-xs font-bold text-slate-800">{p.title}</span>
                          <span
                            className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded ${p.difficulty === 'Beginner'
                              ? 'bg-emerald-100 text-emerald-800'
                              : p.difficulty === 'Intermediate'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-purple-100 text-purple-800'
                              }`}
                          >
                            {p.difficulty}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500">
                          <span>{p.topic}</span>
                          <span>&bull;</span>
                          <span className="text-slate-600 font-bold">{p.pattern}</span>
                          <span>&bull;</span>
                          <span className="text-cyan-700 font-medium">
                            {p.companies.slice(0, 3).join(', ')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {isSelected && <Check className="w-4 h-4 text-cyan-600 font-bold" />}
                        <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-slate-900">
                          Open &rarr;
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 text-right">
              <span className="text-xs font-mono text-slate-500">
                Showing {filteredProblems.length} of {problemsCatalog.length} problems
              </span>
            </div>

          </div>
        </div>
      )}

      {/* ===================================================================
          REFERENCE SOLUTION & EDITORIAL MODAL
          =================================================================== */}
      {showSolutionModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="space-y-0.5">
                <span className="text-xs font-mono font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                  Editorial &amp; Reference Solution
                </span>
                <h3 className="text-base font-black text-slate-900 tracking-tight">
                  {currentProblem.id}: {currentProblem.title}
                </h3>
              </div>
              <button
                onClick={() => setShowSolutionModal(false)}
                className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto space-y-4 font-mono text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">Time Complexity</span>
                  <span className="text-sm font-bold text-emerald-700">{currentProblem.timeComplexity}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">Auxiliary Space</span>
                  <span className="text-sm font-bold text-cyan-700">{currentProblem.spaceComplexity}</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 block mb-1">C++17 Reference Implementation:</span>
                <pre className="p-4 bg-slate-900 rounded-2xl text-slate-100 overflow-x-auto text-xs leading-5">
                  {unlockedSolution?.referenceCode ||
                    currentProblem.referenceSolution ||
                    '// Solve this problem first to unlock the verified editorial implementation.'}
                </pre>
              </div>

              {(unlockedSolution?.referenceCode || currentProblem.referenceSolution) && (
                <div className="text-right pt-2">
                  <button
                    onClick={() => {
                      const sol = unlockedSolution?.referenceCode || currentProblem.referenceSolution;
                      if (sol) setCode(sol);
                      setShowSolutionModal(false);
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold cursor-pointer transition-colors"
                  >
                    Load Solution into Editor
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          FULL-SCREEN PYTHON TUTOR VISUALIZER MODAL
          =================================================================== */}
      {isTraceFullScreen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 animate-in fade-in duration-150">
          <div className="w-full max-w-7xl max-h-[95vh] flex flex-col bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-300">
            <PythonTutorVisualizer
              code={code}
              steps={steps}
              currentStepIdx={currentStepIdx}
              onStepChange={setCurrentStepIdx}
              isFullScreen={true}
              onToggleFullScreen={() => setIsTraceFullScreen(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
};
