import { getNoteById } from './learningNotes';
import { getProblemsForNote, PROBLEM_CONCEPT_MAP } from './problemConceptMapping';
import { PLACEMENT_QUESTION_BANK } from './placementQuestionBank';
import { AssessmentRecord, OnboardingConfidence, OnboardingProfile, StudentDashboardData } from '../types';
import { TopicPracticeProgress } from '../components/TopicPracticeTest';

export type MapStatus = 'done' | 'act' | 'weak' | 'lock';
export type LinkKind = 'p' | 'a' | 's' | 'c';

export interface MapConceptItem {
  id: string; // e.g. PF01, AR19, LL15, ST32, QU18
  moduleCode: 'PF' | 'AR' | 'LL' | 'ST' | 'QU';
  name: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
  noteId: string;
  code: string; // e.g. PF-C01, AR-C19
  connections: {
    target: MapConceptItem;
    kind: LinkKind;
    outgoing: boolean;
  }[];
}

export interface MapNodePlacement {
  id: string;
  title: string;
  moduleLabel: string;
  moduleColor: string;
  colIndex: number;
  yOffset: number;
  rowStep?: number;
  isCodingTrackOnly?: boolean;
  subHeader?: string;
}

export interface MapColumnDef {
  header: string;
  nodes: { id: string; ri: number; subHeader?: string }[];
  yStart: number;
  rowSpacing?: number;
}

export const LINK_LABELS: Record<LinkKind, [string, string]> = {
  p: ['prerequisite for', 'builds on'],
  a: ['applied in', 'applies'],
  s: ['analogous to', 'analogous to'],
  c: ['contrasts with', 'contrasts with']
};

export const NODE_TITLES: Record<string, string> = {
  F01: 'Variables & Data Types',
  F02: 'Declaration & Initialization',
  F03: 'Operators & Conditionals',
  F04: 'Loops & Iteration',
  F05: 'Functions & Recursion',
  F06: 'Pointers & Memory Addresses',
  F07: 'Structures & References',
  A01: 'Introduction to Arrays',
  A02: 'Array Operations and Searching',
  A03: 'Basic Array Problem Solving',
  A04: 'Subarrays and Array Transformations',
  A05: 'Array Problem-Solving Techniques',
  A06: 'Advanced Array Problems',
  STR: 'Strings Coding Practice (12 Qs)',
  LL01: 'Introduction to Linked Lists',
  LL02: 'Singly Linked List Operations',
  LL03: 'Linked List Problem Solving',
  LL04: 'Doubly and Circular Linked Lists',
  LL05: 'Advanced Linked List Problems',
  ST01: 'Introduction to Stacks and Operations',
  ST02: 'Stack Implementation Using Arrays',
  ST03: 'Stack Implementation Using Linked Lists',
  ST04: 'Expression Conversion and Evaluation',
  ST05: 'Recursion and Stack Applications',
  ST06: 'Advanced Stack Problems',
  Q01: 'Introduction to Queues and Operations',
  Q02: 'Queue Implementation Using Arrays',
  Q03: 'Queue Implementation Using Linked Lists',
  Q04: 'Circular Queues, Deques and Priority Queues',
  Q05: 'Queue Applications',
  Q06: 'Advanced Queue Problems'
};

export const getNodeModuleInfo = (id: string): { label: string; color: string } => {
  if (id === 'STR') return { label: 'Strings (Coding)', color: '#0EA5E9' };
  if (id.startsWith('F')) return { label: 'Foundation', color: '#7F77DD' };
  if (id.startsWith('A')) return { label: 'Arrays', color: '#1D9E75' };
  if (id.startsWith('L')) return { label: 'Linked Lists', color: '#D85A30' };
  if (id.startsWith('ST')) return { label: 'Stack', color: '#378ADD' };
  return { label: 'Queue', color: '#BA7517' };
};

export const MAP_COLUMNS: MapColumnDef[] = [
  {
    header: 'Foundation',
    yStart: 0,
    nodes: [
      { id: 'F01', ri: 0 },
      { id: 'F02', ri: 1 },
      { id: 'F03', ri: 2 },
      { id: 'F04', ri: 3 },
      { id: 'F05', ri: 4 }
    ]
  },
  {
    header: 'Memory & Structures',
    yStart: 0.9,
    rowSpacing: 1.8,
    nodes: [
      { id: 'F06', ri: 0 },
      { id: 'F07', ri: 1 }
    ]
  },
  {
    header: 'Arrays',
    yStart: 0,
    nodes: [
      { id: 'A01', ri: 0 },
      { id: 'A02', ri: 1 },
      { id: 'A03', ri: 2 },
      { id: 'A04', ri: 3 },
      { id: 'A05', ri: 4 },
      { id: 'A06', ri: 5 }
    ]
  },
  {
    header: 'Linked Lists',
    yStart: 0,
    nodes: [
      { id: 'LL01', ri: 0 },
      { id: 'LL02', ri: 1 },
      { id: 'LL03', ri: 2 },
      { id: 'LL04', ri: 3 },
      { id: 'LL05', ri: 4 },
      { id: 'STR', ri: 5.2, subHeader: 'Strings (Coding Track)' }
    ]
  },
  {
    header: 'Stack',
    yStart: 0,
    nodes: [
      { id: 'ST01', ri: 0 },
      { id: 'ST02', ri: 1 },
      { id: 'ST03', ri: 2 },
      { id: 'ST04', ri: 3 },
      { id: 'ST05', ri: 4 },
      { id: 'ST06', ri: 5 }
    ]
  },
  {
    header: 'Queue',
    yStart: 0.5,
    nodes: [
      { id: 'Q01', ri: 0 },
      { id: 'Q02', ri: 1 },
      { id: 'Q03', ri: 2 },
      { id: 'Q04', ri: 3 },
      { id: 'Q05', ri: 4 },
      { id: 'Q06', ri: 5 }
    ]
  }
];

/**
 * Explicit Prerequisite Unlock Graph with AND / OR boolean clauses (CNF):
 * Each node's rule is an array of OR-clauses (`string[][]`) that are ANDed together.
 * Example: LL03 = [['LL02'], ['F05', 'A05']] means LL02 AND (F05 OR A05).
 */
export const PREREQ_RULES: Record<string, string[][]> = {
  F01: [],
  F02: [['F01']],
  F03: [['F02']],
  F04: [['F03']],
  F05: [['F04']],
  F06: [['F01'], ['F04']],
  F07: [['F05'], ['F06']],
  A01: [['F04', 'F06', 'F07']],
  A02: [['A01']],
  A03: [['A02']],
  A04: [['A02', 'A03']],
  A05: [['A03'], ['A04']],
  A06: [['A04'], ['A05']],
  STR: [['F04', 'A03', 'A05', 'A06']],
  LL01: [['F06'], ['F07']],
  LL02: [['LL01']],
  LL03: [['LL02'], ['F05', 'A05']],
  LL04: [['LL02']],
  LL05: [['LL03'], ['LL04']],
  ST01: [['F04', 'F05', 'F07']],
  ST02: [['ST01'], ['A01', 'A02']],
  ST03: [['ST01'], ['LL02']],
  ST04: [['ST01'], ['ST02', 'ST03']],
  ST05: [['ST01'], ['F05']],
  ST06: [['ST04', 'ST05']],
  Q01: [['F04', 'F05', 'F07']],
  Q02: [['Q01'], ['A01', 'A02']],
  Q03: [['Q01'], ['LL02']],
  Q04: [['Q02', 'Q03']],
  Q05: [['Q01'], ['Q02', 'Q03']],
  Q06: [['Q04', 'Q05']],
  HP01: [['Q04', 'A06']],
  TR01: [['LL02', 'LL05'], ['ST05'], ['Q05']],
  GR01: [['Q05'], ['Q06', 'TR01', 'ST06']],
  DP01: [['ST05'], ['A06', 'TR01', 'GR01']]
};

export const arePrereqsSatisfied = (
  nodeId: string,
  masteredSet: Set<string>
): boolean => {
  const clauses = PREREQ_RULES[nodeId];
  if (!clauses || clauses.length === 0) return true;
  return clauses.every((orGroup) => orGroup.some((reqId) => masteredSet.has(reqId)));
};

export const formatMissingPrereqs = (
  nodeId: string,
  masteredSet: Set<string>
): string => {
  const clauses = PREREQ_RULES[nodeId];
  if (!clauses || clauses.length === 0) return '';
  const unmet = clauses.filter((orGroup) => !orGroup.some((reqId) => masteredSet.has(reqId)));
  if (unmet.length === 0) return '';
  return unmet
    .map((group) => (group.length > 1 ? `(${group.join(' OR ')})` : group[0]))
    .join(' AND ');
};

/**
 * Single-Source Bidirectional Relationship Registry:
 * - 'prerequisite' (Type 1): Concept foundation required before target
 * - 'application'  (Type 2): Reuses data structure / technique from source inside target
 * - 'association'  (Type 3): Shared idea or contrast, non-blocking & bidirectional
 * Every edge is stored once; Forward, Backward, and Association views derive from it.
 */
export type RelationshipType = 'prerequisite' | 'application' | 'association';

export interface LevelRelationship {
  id: string;
  from: string;
  to: string;
  type: RelationshipType;
  unlockRequired: boolean;
  reason: string;
}

const NEXT_STAGE_IDS = new Set(['HP01', 'TR01', 'GR01', 'DP01']);

const rel = (
  from: string,
  to: string,
  type: RelationshipType,
  unlockRequired: boolean,
  reason: string
): LevelRelationship => ({
  id: `${from}-${to}`,
  from,
  to,
  type,
  unlockRequired,
  reason
});

export const LEVEL_RELATIONSHIPS: LevelRelationship[] = [
  // Foundations (F01 -> F07)
  rel('F01', 'F02', 'prerequisite', true, 'Data types & identifiers prepare declaration and initialization.'),
  rel('F02', 'F03', 'prerequisite', true, 'Initialized variables are evaluated in operators and conditionals.'),
  rel('F03', 'F04', 'prerequisite', true, 'Boolean conditions control loop repetition and termination.'),
  rel('F04', 'F05', 'prerequisite', true, 'Iterative control prepares functions, calls, and recursion.'),
  rel('F01', 'F06', 'prerequisite', true, 'Variable sizes and addresses ground memory pointers.'),
  rel('F05', 'F07', 'prerequisite', true, 'References and parameter passing carry into structures.'),
  rel('F06', 'F07', 'prerequisite', true, 'Pointers enable structure pointers and self-referential nodes.'),

  // Foundations -> Independent Core Linear Tracks
  rel('F04', 'A01', 'prerequisite', true, 'Loop traversal underpins sequential array processing.'),
  rel('F06', 'A01', 'prerequisite', true, 'Pointer arithmetic explains contiguous array memory layout.'),
  rel('F06', 'LL01', 'prerequisite', true, 'Memory addresses and pointers form dynamic node links.'),
  rel('F07', 'LL01', 'prerequisite', true, 'Structures define Linked List node data and link pointers.'),
  rel('F04', 'ST01', 'prerequisite', true, 'Iteration and conditionals support Stack ADT control flow.'),
  rel('F05', 'ST01', 'prerequisite', true, 'Function call mechanics introduce LIFO stack behavior.'),
  rel('F04', 'Q01', 'prerequisite', true, 'Looping drives sequential FIFO enqueue/dequeue processing.'),
  rel('F05', 'Q01', 'prerequisite', true, 'Modular functions encapsulate Queue ADT operations.'),
  rel('F07', 'Q01', 'prerequisite', true, 'Structures group queue front, rear, and buffer fields.'),
  rel('F03', 'ST04', 'application', false, 'Operator precedence and associativity govern expression parsing.'),
  rel('F05', 'ST05', 'prerequisite', true, 'Recursion relies directly on call stack frames.'),

  // Arrays & Strings
  rel('A01', 'A02', 'prerequisite', true, 'Array indexing & complexity prepare insertion, deletion, and search.'),
  rel('A02', 'A03', 'prerequisite', true, 'Search and updates power core array problem solving.'),
  rel('A02', 'A04', 'prerequisite', true, 'Traversal and indexing support subarray & prefix-sum transforms.'),
  rel('A03', 'A05', 'prerequisite', true, 'Write-index & reversal habits generalize into Two Pointers & Hashing.'),
  rel('A04', 'A05', 'prerequisite', true, 'Subarray prefix reasoning pairs with Sliding Window & Hashing.'),
  rel('A04', 'A06', 'prerequisite', true, 'Subarray sums underlie Kadane and equilibrium problems.'),
  rel('A05', 'A06', 'prerequisite', true, 'Two Pointers & Hashing power Trapping Rain Water & Next Permutation.'),
  rel('A03', 'STR', 'application', false, 'Reversal and array scanning transfer directly to Strings problems.'),
  rel('A05', 'STR', 'application', false, 'Two Pointers, Sliding Window & Freq Hashing power Strings quests.'),

  // Linked Lists
  rel('LL01', 'LL02', 'prerequisite', true, 'Head/tail/null concepts transition to Singly LL CRUD operations.'),
  rel('LL02', 'LL03', 'prerequisite', true, 'Traversal & pointer updates enable reversal and middle-node search.'),
  rel('LL02', 'LL04', 'prerequisite', true, 'Singly linked manipulation scales to Doubly & Circular lists.'),
  rel('LL03', 'LL05', 'prerequisite', true, 'Pointer chasing & reversal build Cycle Detection & Merge Sorted.'),
  rel('LL04', 'LL05', 'prerequisite', true, 'Bidirectional & circular pointers complete LL mastery.'),

  // Stacks (Array + LL dual convergence)
  rel('ST01', 'ST02', 'prerequisite', true, 'LIFO push/pop semantics map onto array TOP indexing.'),
  rel('A02', 'ST02', 'application', true, 'Array insertion & deletion implement static Stack buffers.'),
  rel('ST01', 'ST03', 'prerequisite', true, 'LIFO push/pop semantics map onto linked node head pointers.'),
  rel('LL02', 'ST03', 'application', true, 'Singly LL head insertion & deletion implement dynamic Stacks.'),
  rel('ST01', 'ST04', 'prerequisite', true, 'Push/pop operations drive infix/postfix/prefix evaluation.'),
  rel('ST02', 'ST04', 'prerequisite', true, 'Array-backed stack provides an implementation for expressions.'),
  rel('ST03', 'ST04', 'prerequisite', true, 'Linked-list stack provides an implementation for expressions.'),
  rel('ST01', 'ST05', 'prerequisite', true, 'Undo and parenthesis balancing rely on Stack LIFO behavior.'),
  rel('ST04', 'ST06', 'prerequisite', true, 'Expression stack traces prepare monotonic stack patterns.'),
  rel('ST05', 'ST06', 'prerequisite', true, 'Call stack & balancing lead to Next Greater & Histogram.'),

  // Queues (Independent from ST01 lock; converges from A02 / LL02)
  rel('Q01', 'Q02', 'prerequisite', true, 'FIFO enqueue/dequeue semantics map onto array indices.'),
  rel('A02', 'Q02', 'application', true, 'Array indexing & element updates implement array-based Queues.'),
  rel('Q01', 'Q03', 'prerequisite', true, 'FIFO enqueue/dequeue semantics map onto front/rear linked nodes.'),
  rel('LL02', 'Q03', 'application', true, 'Linked-list tail insertion & head deletion implement dynamic Queues.'),
  rel('Q02', 'Q04', 'prerequisite', true, 'Linear array queue waste motivates Circular Queue & Deque.'),
  rel('Q03', 'Q04', 'prerequisite', true, 'Dynamic node links support Deque and Priority Queue designs.'),
  rel('Q01', 'Q05', 'prerequisite', true, 'FIFO Queue ADT powers scheduling, buffering, and BFS traversal.'),
  rel('Q04', 'Q06', 'prerequisite', true, 'Deque & circular indexing solve Sliding Window Max & Circular Tour.'),
  rel('Q05', 'Q06', 'prerequisite', true, 'Streaming & scheduling applications scale into Advanced Queue problems.'),

  // After Queues: Next DSA (Clean, transitive-reduced bridges)
  rel('Q04', 'HP01', 'application', true, 'Priority Queue ADT directly motivates Binary Heaps.'),
  rel('A05', 'HP01', 'application', false, 'Frequency counting concepts pair naturally with HashMaps.'),
  rel('A06', 'HP01', 'prerequisite', true, 'Advanced array techniques carry into Heap & Hashing challenges.'),
  rel('LL02', 'TR01', 'prerequisite', true, 'Dynamic node pointers scale from Linked Lists into Tree nodes.'),
  rel('LL05', 'TR01', 'prerequisite', true, 'Pointer mastery accelerates BST & Linked Tree algorithms.'),
  rel('ST05', 'TR01', 'prerequisite', true, 'Recursion & call stack power DFS tree traversals.'),
  rel('Q05', 'TR01', 'prerequisite', true, 'Queue BFS directly powers Tree level-order traversal.'),
  rel('Q05', 'GR01', 'prerequisite', true, 'Queue BFS explores unweighted graph layers.'),
  rel('Q06', 'GR01', 'prerequisite', true, 'Advanced queue/deque patterns extend into graph traversal.'),
  rel('ST06', 'GR01', 'application', true, 'Iterative stack mastery transfers into iterative Graph DFS.'),
  rel('TR01', 'GR01', 'prerequisite', true, 'Trees generalize directly into cyclic and weighted Graphs.'),
  rel('HP01', 'GR01', 'application', false, 'Priority queues power Dijkstra shortest-path exploration.'),
  rel('ST05', 'DP01', 'prerequisite', true, 'Recursion call trees transition to Backtracking & Memoization.'),
  rel('A06', 'DP01', 'application', true, 'Kadane & subproblem arrays generalize into 1D/2D DP states.'),
  rel('STR', 'DP01', 'application', false, 'String matching patterns extend into String DP (LCS / Edit Distance).'),
  rel('TR01', 'DP01', 'prerequisite', true, 'Tree recursion extends into Tree DP over subtrees.'),
  rel('GR01', 'DP01', 'prerequisite', true, 'Graph topological paths generalize DAG DP transitions.'),

  // Type 3: Conceptual Associations (Bidirectional, non-blocking comparisons & shared patterns)
  rel('ST01', 'Q01', 'association', false, 'Contrasts LIFO Stack vs FIFO Queue ADT discipline.'),
  rel('ST02', 'Q02', 'association', false, 'Compares single TOP array index vs front/rear Queue indices.'),
  rel('ST03', 'Q03', 'association', false, 'Compares head-only linked Stack vs head/tail linked Queue.'),
  rel('A05', 'LL03', 'association', false, 'Shared Slow/Fast Two-Pointer pattern across Arrays & Linked Lists.'),
  rel('LL04', 'Q04', 'association', false, 'Circular wrap-around links parallel Circular Queue wrap indexing.'),
  rel('STR', 'ST05', 'association', false, 'Parentheses balancing & string reversal apply Stack LIFO rules.'),
  rel('A05', 'Q06', 'association', false, 'Sliding-window technique bridges Array windows and Monotonic Deque.'),
  rel('ST02', 'Q06', 'association', false, 'Two-stack Queue & Queue-backed Stack implementation trade-offs.'),
  rel('HP01', 'TR01', 'association', false, 'Binary Heaps are complete binary trees stored in arrays.')
];

export const PREREQ_EDGES: [string, string][] = LEVEL_RELATIONSHIPS.filter(
  (r) =>
    r.type !== 'association' &&
    !NEXT_STAGE_IDS.has(r.from) &&
    !NEXT_STAGE_IDS.has(r.to)
).map((r) => [r.from, r.to]);

export const getNodeRelationships = (
  nodeId: string
): {
  backward: LevelRelationship[];
  forward: LevelRelationship[];
  associations: LevelRelationship[];
} => ({
  backward: LEVEL_RELATIONSHIPS.filter(
    (r) => r.to === nodeId && r.type !== 'association'
  ),
  forward: LEVEL_RELATIONSHIPS.filter(
    (r) => r.from === nodeId && r.type !== 'association'
  ),
  associations: LEVEL_RELATIONSHIPS.filter(
    (r) => r.type === 'association' && (r.from === nodeId || r.to === nodeId)
  )
});

export interface NodeRelationshipLink {
  targetId: string;
  edgeType: 'related' | 'pattern';
  reason: string;
}

export const NODE_RELATIONS: Record<string, NodeRelationshipLink[]> = (() => {
  const rec: Record<string, NodeRelationshipLink[]> = {};
  const addLink = (src: string, targetId: string, edgeType: 'related' | 'pattern', reason: string) => {
    rec[src] = rec[src] || [];
    if (!rec[src].some((x) => x.targetId === targetId)) {
      rec[src].push({ targetId, edgeType, reason });
    }
  };

  LEVEL_RELATIONSHIPS.forEach((r) => {
    if (r.type === 'association') {
      const kind = r.reason.toLowerCase().includes('contrast') || r.reason.toLowerCase().includes('compare')
        ? 'related'
        : 'pattern';
      addLink(r.from, r.to, kind, r.reason);
      addLink(r.to, r.from, kind, r.reason);
    } else if (r.type === 'application' && !r.unlockRequired) {
      addLink(r.from, r.to, 'pattern', r.reason);
      addLink(r.to, r.from, 'pattern', r.reason);
    }
  });
  return rec;
})();

const RAW_CONCEPT_DATA: Record<'PF' | 'AR' | 'LL' | 'ST' | 'QU', string> = {
  PF: `Variables and identifiers|B|F01
C++ data types|B|F01
Constants and type conversion|B|F01
Declaration and initialization|B|F02
Operators and expressions|B|F03
Conditional statements|B|F03
Loop fundamentals|B|F04
Nested loops and loop control|I|F04
Functions and function calls|B|F05
Parameters and return values|B|F05
References and parameter passing|I|F05
Recursion fundamentals|I|F05
Memory addresses and pointers|I|F06
Pointer dereferencing and null pointers|I|F06
Pointer arithmetic and arrays|I|F06
Dynamic memory allocation|I|F06
Structures and member access|B|F07
Structure pointers and references|I|F07
Linked-list node representation|I|F06`,
  AR: `Introduction and properties of arrays|B|A01
Array memory layout and indexing|B|A01
Array declaration and initialization|B|A01
Array traversal|B|A01
Array operation complexity|I|A01
Accessing and updating elements|B|A02
Insertion in arrays|B|A02
Deletion from arrays|B|A02
Linear search|B|A02
Finding maximum and second maximum|B|A03
Checking whether an array is sorted|B|A03
Reversing an array|B|A03
Moving zeros and removing duplicates|I|A03
Missing, repeating elements and leaders|I|A03
Subarrays and subsequences|I|A04
Generating subarrays and calculating sums|I|A04
Array rotation|I|A04
Prefix and suffix sums|I|A04
Two-pointer technique|I|A05
Sliding-window technique|I|A05
Frequency counting and basic hashing|I|A05
In-place array operations|I|A05
Kadane's algorithm|A|A06
Stock buy and sell|I|A06
Majority element|I|A06
Equilibrium index|I|A06
Maximum circular subarray sum|A|A06
Trapping rain water|A|A06
Next permutation|A|A06
Binary search|I|A02`,
  LL: `Introduction to linked lists|B|LL01
Node structure and data/link fields|B|LL01
Head, tail and null termination|B|LL01
Linked-list memory representation|B|LL01
Creating and connecting nodes|B|LL02
Traversing a singly linked list|B|LL02
Searching in a linked list|B|LL02
Insertion at the beginning|B|LL02
Insertion at the end|B|LL02
Insertion at a given position|I|LL02
Deletion at the beginning|B|LL02
Deletion at the end|I|LL02
Deletion at a given position|I|LL02
Updating and calculating list length|B|LL02
Reversing a singly linked list|I|LL03
Finding the middle node|I|LL03
Finding the nth node from the end|I|LL03
Doubly linked-list structure|I|LL04
Doubly linked-list insertion and deletion|I|LL04
Circular linked-list structure|I|LL04
Circular linked-list traversal and operations|I|LL04
Detecting a cycle|A|LL05
Finding the starting point of a cycle|A|LL05
Merging two sorted linked lists|A|LL05
Removing duplicates from a linked list|I|LL05`,
  ST: `Introduction to Stack ADT|B|ST01
LIFO principle|B|ST01
Push operation|B|ST01
Pop operation|B|ST01
Peek/Top operation|B|ST01
Checking stack status: IsEmpty and IsFull|B|ST01
Stack overflow and underflow|B|ST01
Array representation of a stack|B|ST02
Stack initialization and TOP pointer/index|B|ST02
Push and pop using arrays|B|ST02
Peek and display using arrays|B|ST02
Array-based stack complexity analysis|I|ST02
Linked-list representation of a stack|I|ST03
TOP pointer and node management|I|ST03
Push using a linked list|I|ST03
Pop using a linked list|I|ST03
Linked-list-based stack complexity analysis|I|ST03
Infix, prefix and postfix expressions|B|ST04
Operator precedence and associativity|B|ST04
Parentheses handling in expressions|B|ST04
Infix to postfix conversion|I|ST04
Infix to prefix conversion|I|ST04
Postfix expression evaluation|I|ST04
Prefix expression evaluation|A|ST04
Function call stack and stack frames|I|ST05
Recursion and stack memory|I|ST05
Matching and balancing parentheses|I|ST05
Reversing data using a stack|B|ST05
Undo and backtracking applications|I|ST05
Next greater element|I|ST06
Stock span problem|I|ST06
Monotonic stack|A|ST06
Min stack|A|ST06
Largest rectangle in histogram|A|ST06`,
  QU: `Introduction to Queue ADT|B|Q01
FIFO principle|B|Q01
Enqueue operation|B|Q01
Dequeue operation|B|Q01
Front and rear operations|B|Q01
Checking queue status: IsEmpty and IsFull|B|Q01
Queue overflow and underflow|B|Q01
Array representation of a queue|B|Q02
Front and rear index management|B|Q02
Enqueue and dequeue using arrays|B|Q02
Linear queue limitations|B|Q02
Array-based queue complexity analysis|I|Q02
Linked-list representation of a queue|I|Q03
Front and rear pointer management|I|Q03
Enqueue using a linked list|I|Q03
Dequeue using a linked list|I|Q03
Linked-list-based queue complexity analysis|I|Q03
Circular queue structure and working|I|Q04
Circular queue operations|I|Q04
Deque structure and operations|I|Q04
Input-restricted and output-restricted deque|A|Q04
Priority queue structure and working|I|Q04
Priority queue operations and implementation|A|Q04
CPU scheduling using queues|B|Q05
Buffering and data streaming|B|Q05
Breadth-first search (BFS)|I|Q05
Level-order traversal of trees|I|Q05
Implementing a queue using stacks|A|Q06
Implementing a stack using queues|A|Q06
Sliding window maximum using deque|A|Q06
First non-repeating character in a stream|I|Q06
Gas station / circular tour problem|A|Q06`
};

const CROSS_MODULE_LINKS =
  'PF02AR03p PF04AR03p PF07AR04p PF08AR16p PF15AR02p PF06AR09p PF11AR22p PF12AR30a ' +
  'PF13LL04p PF14LL03p PF16LL05p PF17LL02p PF19LL02p PF18LL09p PF12LL15a PF11LL08p ' +
  'PF09ST25p PF12ST26p PF05ST19p PF16ST13p PF18ST14p PF16QU13p PF18QU14p PF15QU08p ' +
  'AR01ST08p AR06ST10p AR07ST03a AR08ST04a AR12ST28a AR05ST12s AR14ST30a AR28ST32a AR24ST31s ' +
  'AR01QU08p AR07QU10a AR08QU11p AR20QU30a AR21QU31a AR17QU18a AR05QU12s ' +
  'AR01LL01c AR02LL04c AR04LL06s AR07LL10c AR08LL13c AR09LL07s AR12LL15s AR13LL25s AR19LL16a AR19LL17a AR19LL22a ' +
  'LL01ST13p LL08ST15a LL11ST16a LL03ST14p LL15ST28a ' +
  'LL01QU13p LL09QU15a LL11QU16a LL03QU14p LL20QU18a LL19QU20a ' +
  'ST01QU01c ST02QU02c ST03QU03c ST04QU04c ST05QU05c ST06QU06s ST07QU07s ST08QU08s ST12QU12s ST13QU13s ST32QU30s ST03QU28p ST04QU28p ST02QU29p';

const pad2 = (n: number) => String(n).padStart(2, '0');
const LV_MAP: Record<string, 'Basic' | 'Intermediate' | 'Advanced'> = {
  B: 'Basic',
  I: 'Intermediate',
  A: 'Advanced'
};

export const buildConceptGraphData = () => {
  const conceptsById: Record<string, MapConceptItem> = {};
  const conceptsByNote: Record<string, MapConceptItem[]> = {};

  (Object.keys(RAW_CONCEPT_DATA) as ('PF' | 'AR' | 'LL' | 'ST' | 'QU')[]).forEach(
    (moduleCode) => {
      RAW_CONCEPT_DATA[moduleCode].split('\n').forEach((line, idx) => {
        const [name, lvChar, noteId] = line.split('|');
        const id = moduleCode + pad2(idx + 1);
        const item: MapConceptItem = {
          id,
          moduleCode,
          name,
          level: LV_MAP[lvChar] || 'Basic',
          noteId,
          code: `${moduleCode}-C${pad2(idx + 1)}`,
          connections: []
        };
        conceptsById[id] = item;
        conceptsByNote[noteId] = conceptsByNote[noteId] || [];
        conceptsByNote[noteId].push(item);
      });
    }
  );

  // Cross-link STR to the shared A05 concepts (Two Pointers, Sliding Window, Frequency Counting)
  conceptsByNote['STR'] = ['AR19', 'AR20', 'AR21']
    .map((id) => conceptsById[id])
    .filter(Boolean);

  CROSS_MODULE_LINKS.split(/\s+/).forEach((tok) => {
    const a = conceptsById[tok.slice(0, 4)];
    const b = conceptsById[tok.slice(4, 8)];
    const kind = tok[8] as LinkKind;
    if (a && b && kind) {
      a.connections.push({ target: b, kind, outgoing: true });
      b.connections.push({ target: a, kind, outgoing: false });
    }
  });

  const prerequisitesByNode: Record<string, string[]> = {};
  const unlocksByNode: Record<string, string[]> = {};
  Object.keys(NODE_TITLES).forEach((k) => {
    prerequisitesByNode[k] = [];
    unlocksByNode[k] = [];
  });
  PREREQ_EDGES.forEach(([a, b]) => {
    if (prerequisitesByNode[b] && !prerequisitesByNode[b].includes(a)) {
      prerequisitesByNode[b].push(a);
    }
    if (unlocksByNode[a] && !unlocksByNode[a].includes(b)) {
      unlocksByNode[a].push(b);
    }
  });

  return {
    conceptsById,
    conceptsByNote,
    prerequisitesByNode,
    unlocksByNode
  };
};

export const BRANCH_ENTRY_NODES = new Set(['A01', 'LL01', 'ST01', 'Q01']);

export type AccessState = 'locked' | 'open';
export type LearningState =
  | 'not_started'
  | 'notes'
  | 'practice'
  | 'coding'
  | 'eval_attempted';
export type MasteryState = 'unverified' | 'needs_revision' | 'mastered';
export type RecommendationState = 'recommended' | 'challenge' | 'revisit' | 'optional';

export interface NodeProgressSnapshot {
  nodeId: string;
  // Legacy-compatible fields used by cards/badges
  mastery: number;
  status: MapStatus;
  // 4 Independent Axes
  accessState: AccessState;
  learningState: LearningState;
  masteryState: MasteryState;
  recommendationState: RecommendationState;
  // Concept-level rollup (prevents coarse weak bleed)
  weakConceptCount: number;
  assessedConceptCount: number;
  weakConceptNames: string[];
  missingPrereqsLabel?: string;
  selectedByOnboarding: boolean;
  onboardingConfidence: OnboardingConfidence | 'unverified' | null;
  canChallengeUnlock: boolean;
  // Detailed evidence counters
  noteCompleted: boolean;
  practiceGotIt: number;
  practiceNeedsReview: number;
  practiceTotal: number;
  practiceAttempts: number;
  evalScore: number | null;
  codingSolved: number;
  codingTotal: number;
  codingProblemIds: string[];
  onboardingBaseline: number | null;
}

export interface OnboardingGuidanceSummary {
  ruleId:
  | 'uncalibrated'
  | 'retake_failed'
  | 'revise_weak'
  | 'fresher'
  | 'familiar_warmup'
  | 'verify_implement'
  | 'challenge_basic'
  | 'challenge_complex'
  | 'unlock_frontier'
  | 'explore_related'
  | 'beyond_linear';
  trackLabel: string;
  ruleTitle: string;
  ruleExplanation: string;
  nextStepsQueue: string[];
  pathFocusNodeIds: string[];
}

export const statusFromMastery = (mastery: number, hasWeakSignal = false): MapStatus => {
  if (mastery >= 80 && !hasWeakSignal) return 'done';
  if (mastery >= 50) return 'act';
  if (mastery > 0 || hasWeakSignal) return 'weak';
  return 'lock';
};

export const normalizeOnboardingNoteId = (id: string): string => {
  if (id === 'D01-A01') return 'A01';
  if (id === 'D02-L01') return 'LL01';
  if (id === 'D03-S01') return 'ST01';
  if (id === 'D04-Q01') return 'Q01';
  if (id === 'A02-TP') return 'STR';
  return id;
};

const TOPIC_TO_CONCEPT_IDS: Record<string, string[]> = {
  fundamentals: Array.from({ length: 19 }, (_, i) => `PF${String(i + 1).padStart(2, '0')}`),
  complexity: ['PF12', 'PF19', 'AR05', 'AR08'],
  arrays: [
    'AR01', 'AR02', 'AR03', 'AR04', 'AR05', 'AR06', 'AR07', 'AR09',
    'AR11', 'AR12', 'AR13', 'AR14', 'AR15', 'AR16', 'AR18',
    'AR22', 'AR23', 'AR24', 'AR25', 'AR26', 'AR27', 'AR28', 'AR29'
  ],
  searching: ['AR08', 'AR30'],
  sorting: ['AR10', 'AR17'],
  two_pointers: ['AR19', 'AR20', 'AR21'],
  strings: ['AR19', 'AR20', 'AR21'],
  linked_lists: Array.from({ length: 25 }, (_, i) => `LL${String(i + 1).padStart(2, '0')}`),
  stacks: Array.from({ length: 34 }, (_, i) => `ST${String(i + 1).padStart(2, '0')}`),
  queues: Array.from({ length: 32 }, (_, i) => `QU${String(i + 1).padStart(2, '0')}`)
};

const CONF_PRIORITY: Record<OnboardingConfidence | 'unverified', number> = {
  needs_revision: 4,
  unverified: 3,
  can_implement: 2,
  solve_basic: 1,
  solve_complex: 0
};

/**
 * Step-3 Confidence-Gated Level Access:
 * Determines WHICH nodes open inside a topic selected in Step 2 based on Step 3 confidence.
 * Unselected topics stay locked; higher confidence opens deeper levels inside the chosen topic
 * (all starting at 0% verified mastery until Graded Eval >= 80%).
 */
export const getTopicOpenNodesByConfidence = (
  topicId: string,
  conf: OnboardingConfidence | 'unverified'
): string[] => {
  switch (topicId) {
    case 'fundamentals':
      if (conf === 'solve_complex') return ['F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07'];
      if (conf === 'solve_basic') return ['F01', 'F02', 'F03', 'F04', 'F05', 'F06'];
      if (conf === 'can_implement') return ['F01', 'F02', 'F03', 'F04', 'F05'];
      return ['F01', 'F02'];
    case 'complexity':
      if (conf === 'solve_complex' || conf === 'solve_basic') return ['F04', 'A01', 'A02'];
      if (conf === 'can_implement') return ['F04', 'A01'];
      return ['F04'];
    case 'arrays':
      if (conf === 'solve_complex') return ['A01', 'A02', 'A03', 'A04', 'A05', 'A06'];
      if (conf === 'solve_basic') return ['A01', 'A02', 'A03', 'A04'];
      if (conf === 'can_implement') return ['A01', 'A02'];
      return ['A01'];
    case 'searching':
      return ['A02'];
    case 'sorting':
      if (conf === 'solve_complex' || conf === 'solve_basic') return ['A03', 'A05'];
      return ['A03'];
    case 'two_pointers':
      return ['A05'];
    case 'strings':
      return ['STR', 'A05'];
    case 'linked_lists':
      if (conf === 'solve_complex') return ['LL01', 'LL02', 'LL03', 'LL04', 'LL05'];
      if (conf === 'solve_basic') return ['LL01', 'LL02', 'LL03', 'LL04'];
      if (conf === 'can_implement') return ['LL01', 'LL02'];
      return ['LL01'];
    case 'stacks':
      if (conf === 'solve_complex') return ['ST01', 'ST02', 'ST03', 'ST04', 'ST05', 'ST06'];
      if (conf === 'solve_basic') return ['ST01', 'ST02', 'ST03', 'ST04', 'ST05'];
      if (conf === 'can_implement') return ['ST01', 'ST02', 'ST03'];
      return ['ST01'];
    case 'queues':
      if (conf === 'solve_complex') return ['Q01', 'Q02', 'Q03', 'Q04', 'Q05', 'Q06'];
      if (conf === 'solve_basic') return ['Q01', 'Q02', 'Q03', 'Q04', 'Q05'];
      if (conf === 'can_implement') return ['Q01', 'Q02', 'Q03'];
      return ['Q01'];
    default:
      return [];
  }
};

export const computeAllNodeProgress = (params: {
  dashboardData?: StudentDashboardData | null;
  completedNotes: Record<string, boolean>;
  practiceStore: Record<string, TopicPracticeProgress>;
  solvedProblemIds: string[];
}): {
  nodeProgress: Record<string, NodeProgressSnapshot>;
  nextReadinessById: Record<string, { readiness: number; unlocked: boolean; missingLabel: string }>;
  recommendedNodeId: string;
  recommendedReason: string;
  guidanceSummary: OnboardingGuidanceSummary;
  summaryCounts: {
    done: number;
    act: number;
    weak: number;
    lock: number;
    openCount: number;
    totalNodes: number;
    totalCodingSolved: number;
    totalCodingProblems: number;
  };
} => {
  const { dashboardData, completedNotes, practiceStore, solvedProblemIds } = params;
  const onboarding: OnboardingProfile | null | undefined = dashboardData?.onboardingProfile;
  const assessments: AssessmentRecord[] = dashboardData?.recentAssessments || [];
  const graph = buildConceptGraphData();

  // 1. Build concept-level ratings from Step 2 + Step 3 (prevents overlapping topics from smearing unrelated cards)
  const conceptRatings: Record<string, OnboardingConfidence | 'unverified'> = {
    ...(onboarding?.conceptRatings || {})
  };
  const selectedTopics = onboarding && !onboarding.isFresher ? onboarding.selectedTopics : [];

  if (onboarding && !onboarding.isFresher && Object.keys(conceptRatings).length === 0) {
    selectedTopics.forEach((topicId) => {
      const rating: OnboardingConfidence | 'unverified' =
        onboarding.confidenceByTopic[topicId] || 'unverified';
      (TOPIC_TO_CONCEPT_IDS[topicId] || []).forEach((cid) => {
        const existing = conceptRatings[cid];
        if (!existing || CONF_PRIORITY[rating] > CONF_PRIORITY[existing]) {
          conceptRatings[cid] = rating;
        }
      });
    });
  }

  // Track which node IDs were explicitly opened via Step 2 or Step 1 Level fast-track rules
  const onboardingOpenedNodes = new Set<string>(['F01']); // F01 root is always open
  const selectedTopicNodes = new Set<string>();
  const nodeConfidence: Record<string, OnboardingConfidence | 'unverified' | null> = {};

  if (onboarding && !onboarding.isFresher) {
    const level = onboarding.level;
    const hasExplicitFundamentals = selectedTopics.includes('fundamentals');

    // Step 1 Responsibility: Global experience calibration ONLY (never opens unselected DSA branches!)
    if (!hasExplicitFundamentals) {
      if (level === 'familiar' || level === 'intermediate') {
        ['F01', 'F02', 'F03', 'F04', 'F05'].forEach((id) => onboardingOpenedNodes.add(id));
      } else if (level === 'advanced') {
        ['F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07'].forEach((id) =>
          onboardingOpenedNodes.add(id)
        );
      }
    }

    // Step 2 (Branch selection) + Step 3 (Confidence-gated depth inside each selected branch)
    selectedTopics.forEach((topicId) => {
      const conf: OnboardingConfidence | 'unverified' =
        onboarding.confidenceByTopic[topicId] || 'unverified';
      const gatedNodes = getTopicOpenNodesByConfidence(topicId, conf);

      gatedNodes.forEach((nid) => {
        onboardingOpenedNodes.add(nid);
        // Keep A05 open as shared pattern reading for Strings without turning A05 into a direct Strings-rating target
        if (topicId === 'strings' && nid === 'A05') {
          return;
        }
        selectedTopicNodes.add(nid);
        if (!nodeConfidence[nid] || CONF_PRIORITY[conf] > CONF_PRIORITY[nodeConfidence[nid]!]) {
          nodeConfidence[nid] = conf;
        }
      });

      if (topicId === 'linked_lists') {
        ['F06', 'F07'].forEach((nid) => onboardingOpenedNodes.add(nid));
      }
    });
  }

  const strProblems = PLACEMENT_QUESTION_BANK.filter((p) => p.topic === 'Strings');
  const rawProgress: Record<string, NodeProgressSnapshot> = {};
  const masteredSet = new Set<string>();

  // PASS 1: Compute independent Learning Activity & Authoritative Mastery (Evaluation >= 80%) per node
  Object.keys(NODE_TITLES).forEach((nodeId) => {
    const isStr = nodeId === 'STR';

    const mappedCodingIds = isStr
      ? strProblems.map((p) => p.id)
      : getProblemsForNote(nodeId)
        .filter((m) => m.primaryTopic !== 'Strings')
        .map((m) => m.questionId);
    const codingSolved = mappedCodingIds.filter((pid) =>
      solvedProblemIds.includes(pid)
    ).length;
    const codingTotal = mappedCodingIds.length;

    const obScore =
      isStr && onboarding?.topicScores?.strings !== undefined
        ? onboarding.topicScores.strings
        : onboarding?.topicScores && nodeConfidence[nodeId]
          ? {
            needs_revision: 40,
            can_implement: 65,
            solve_basic: 85,
            solve_complex: 95,
            unverified: 0
          }[nodeConfidence[nodeId]!]
          : null;

    // Concept-level weak rollup ONLY for nodes actually opened via onboarding (never leak weak badges onto locked boxes!)
    const isOnboardingOpen = onboardingOpenedNodes.has(nodeId);
    const nodeConcepts = isStr ? [] : graph.conceptsByNote[nodeId] || [];
    const assessedConcepts = isOnboardingOpen
      ? nodeConcepts.filter((c) => Boolean(conceptRatings[c.id]))
      : [];
    const weakConcepts = isOnboardingOpen
      ? assessedConcepts.filter((c) => conceptRatings[c.id] === 'needs_revision')
      : [];
    const hasStrWeak =
      isStr && isOnboardingOpen && onboarding?.confidenceByTopic?.strings === 'needs_revision';

    if (isStr) {
      const matchingStrEvals = assessments.filter((a) => (a.topicId || '').toUpperCase() === 'STR');
      const latestStrEval = matchingStrEvals.length > 0 ? matchingStrEvals[0] : null;
      const latestStrScore =
        latestStrEval && typeof latestStrEval.scorePercentage === 'number'
          ? latestStrEval.scorePercentage
          : null;
      const bestStrEval =
        matchingStrEvals.length > 0
          ? Math.max(...matchingStrEvals.map((a) => Number(a.scorePercentage ?? 0)))
          : null;
      const codingPct = codingTotal > 0 ? Math.round((codingSolved / codingTotal) * 100) : 0;
      const evalStrPassed = bestStrEval !== null && bestStrEval >= 80;
      const isMastered = evalStrPassed || (codingTotal > 0 && codingPct >= 80);
      const effectivePct = evalStrPassed
        ? Math.max(codingPct, bestStrEval!)
        : latestStrScore !== null
          ? Math.max(codingPct, latestStrScore)
          : codingPct;
      const learningState: LearningState =
        latestStrScore !== null ? 'eval_attempted' : codingSolved > 0 ? 'coding' : 'not_started';
      const masteryState: MasteryState = isMastered
        ? 'mastered'
        : (latestStrScore !== null && latestStrScore < 80) || (hasStrWeak && codingSolved === 0)
          ? 'needs_revision'
          : 'unverified';
      if (isMastered) masteredSet.add(nodeId);

      rawProgress[nodeId] = {
        nodeId,
        mastery: effectivePct,
        status: 'lock',
        accessState: 'locked',
        learningState,
        masteryState,
        recommendationState: 'optional',
        weakConceptCount: hasStrWeak && codingSolved === 0 ? 1 : 0,
        assessedConceptCount: onboarding?.confidenceByTopic?.strings ? 1 : 0,
        weakConceptNames: hasStrWeak ? ['Strings Coding Practice'] : [],
        selectedByOnboarding: selectedTopicNodes.has(nodeId),
        onboardingConfidence: nodeConfidence[nodeId] || null,
        canChallengeUnlock: false,
        noteCompleted: false,
        practiceGotIt: 0,
        practiceNeedsReview: 0,
        practiceTotal: 0,
        practiceAttempts: 0,
        evalScore: evalStrPassed ? bestStrEval : latestStrScore,
        codingSolved,
        codingTotal,
        codingProblemIds: mappedCodingIds,
        onboardingBaseline: obScore
      };
      return;
    }

    const note = getNoteById(nodeId);
    const noteCompleted = Boolean(completedNotes[nodeId]);
    const questions = note?.practiceQuestions || [];
    const practiceTotal = questions.length;
    const topicPractice = practiceStore[nodeId];
    const practiceAttempts = topicPractice?.attempts || 0;
    const hasFinishedResult = practiceAttempts > 0 && Boolean(topicPractice?.publishedSubmitted);
    const subMap = hasFinishedResult ? topicPractice!.publishedSubmitted! : {};
    const rateMap = hasFinishedResult ? topicPractice!.publishedRatings || {} : {};
    let practiceGotIt = 0;
    let practiceNeedsReview = 0;

    questions.forEach((q) => {
      if (subMap[q.id]) {
        if (rateMap[q.id] === 'got_it') practiceGotIt += 1;
        else practiceNeedsReview += 1;
      }
    });

    // Latest + Best Graded Evaluation (mastery once earned at >=80% stays unlocked on Complex retakes)
    const matchingEvals = assessments.filter((a) => (a.topicId || '').toUpperCase() === nodeId);
    const latestEval = matchingEvals.length > 0 ? matchingEvals[0] : null;
    const latestEvalScore =
      latestEval && typeof latestEval.scorePercentage === 'number'
        ? latestEval.scorePercentage
        : null;
    const bestEvalScore =
      matchingEvals.length > 0
        ? Math.max(...matchingEvals.map((a) => Number(a.scorePercentage ?? 0)))
        : null;
    const evalPassed = bestEvalScore !== null && bestEvalScore >= 80;
    const evalScore = evalPassed ? bestEvalScore : latestEvalScore;
    const evalFailed = !evalPassed && latestEvalScore !== null && latestEvalScore < 80;
    const practiceStruggling = practiceNeedsReview > practiceGotIt && practiceNeedsReview >= 2;

    const practiceAttempted = practiceGotIt + practiceNeedsReview;
    let learningState: LearningState = 'not_started';
    if (evalScore !== null) learningState = 'eval_attempted';
    else if (codingSolved > 0) learningState = 'coding';
    else if (practiceAttempted > 0) learningState = 'practice';
    else if (noteCompleted) learningState = 'notes';

    // Honest Activity Progress % (0% if untouched; never >= 80 until Graded Eval passes)
    let activityProgress = 0;
    if (evalPassed) {
      activityProgress = evalScore!;
    } else if (evalFailed) {
      activityProgress = evalScore!;
    } else {
      const noteShare = noteCompleted ? (codingTotal > 0 ? 25 : 40) : 0;
      const pracShare =
        practiceAttempted > 0 && practiceTotal > 0
          ? Math.round((practiceGotIt / practiceTotal) * (codingTotal > 0 ? 25 : 35))
          : 0;
      const codeShare =
        codingSolved > 0 && codingTotal > 0
          ? Math.round((codingSolved / codingTotal) * 25)
          : 0;
      activityProgress = Math.min(75, noteShare + pracShare + codeShare);
    }

    const masteryState: MasteryState = evalPassed
      ? 'mastered'
      : evalFailed || practiceStruggling || weakConcepts.length > 0
        ? 'needs_revision'
        : 'unverified';

    if (evalPassed) masteredSet.add(nodeId);

    rawProgress[nodeId] = {
      nodeId,
      mastery: activityProgress,
      status: 'lock',
      accessState: 'locked',
      learningState,
      masteryState,
      recommendationState: 'optional',
      weakConceptCount: weakConcepts.length,
      assessedConceptCount: assessedConcepts.length,
      weakConceptNames: weakConcepts.map((c) => c.name),
      selectedByOnboarding: selectedTopicNodes.has(nodeId),
      onboardingConfidence: nodeConfidence[nodeId] || null,
      canChallengeUnlock: false,
      noteCompleted,
      practiceGotIt,
      practiceNeedsReview,
      practiceTotal,
      practiceAttempts,
      evalScore,
      codingSolved,
      codingTotal,
      codingProblemIds: mappedCodingIds,
      onboardingBaseline: obScore
    };
  });

  // PASS 2: Resolve Access State independently using Onboarding Open Scope + AND/OR Prerequisite Gates
  const nodeProgress: Record<string, NodeProgressSnapshot> = {};
  Object.keys(NODE_TITLES).forEach((nodeId) => {
    const snap = { ...rawProgress[nodeId] };
    // Failing a Test-Out evaluation (<80%) on a locked branch entry must NOT unlock it; only real learning progress or >=80% mastery opens it.
    const hasUnlockingProgress =
      snap.noteCompleted || snap.practiceGotIt > 0 || snap.codingSolved > 0;
    const prereqSatisfied = arePrereqsSatisfied(nodeId, masteredSet);
    const isOpen =
      onboardingOpenedNodes.has(nodeId) ||
      prereqSatisfied ||
      hasUnlockingProgress ||
      snap.masteryState === 'mastered';

    snap.accessState = isOpen ? 'open' : 'locked';
    snap.canChallengeUnlock = !isOpen && BRANCH_ENTRY_NODES.has(nodeId);
    if (!isOpen) {
      snap.missingPrereqsLabel = formatMissingPrereqs(nodeId, masteredSet);
      snap.status = 'lock';
    } else if (snap.masteryState === 'mastered') {
      snap.status = 'done';
    } else if (snap.masteryState === 'needs_revision') {
      snap.status = 'weak';
    } else {
      snap.status = 'act';
    }

    nodeProgress[nodeId] = snap;
  });

  // Compute induced topological depth from CNF PREREQ_RULES (respecting open/selected paths without detours via locked branches)
  const topoDepth: Record<string, number> = {};
  const allLinearIds = Object.keys(NODE_TITLES);
  allLinearIds.forEach((id) => {
    topoDepth[id] = 0;
  });
  for (let pass = 0; pass < 12; pass++) {
    allLinearIds.forEach((id) => {
      const clauses = PREREQ_RULES[id] || [];
      if (clauses.length === 0) {
        topoDepth[id] = 0;
        return;
      }
      let nextDepth = 0;
      clauses.forEach((orGroup) => {
        const openOrDone = orGroup.filter(
          (reqId) => nodeProgress[reqId]?.accessState === 'open' || masteredSet.has(reqId)
        );
        if (openOrDone.length > 0) {
          const minBranch = Math.min(...openOrDone.map((reqId) => (topoDepth[reqId] ?? 0) + 1));
          nextDepth = Math.max(nextDepth, minBranch);
        } else {
          const fallbackBranch = Math.min(...orGroup.map((reqId) => (topoDepth[reqId] ?? 0) + 1));
          nextDepth = Math.max(nextDepth, fallbackBranch + 8);
        }
      });
      topoDepth[id] = nextDepth;
    });
  }

  // Sort open candidates topologically, prioritizing nodes the user actually selected if tied
  const rankCandidates = (ids: string[]): string[] =>
    [...ids].sort((a, b) => {
      const selA = nodeProgress[a]?.selectedByOnboarding ? 0 : 1;
      const selB = nodeProgress[b]?.selectedByOnboarding ? 0 : 1;
      if (selA !== selB) return selA - selB;
      const dA = topoDepth[a] ?? 99;
      const dB = topoDepth[b] ?? 99;
      if (dA !== dB) return dA - dB;
      return a.localeCompare(b);
    });

  // Confidence-aware entry selectors when recommending inside a selected topic
  const solveBasicTargets = ['F05', 'F06', 'A03', 'A04', 'A02', 'A05', 'STR', 'LL03', 'ST04', 'ST05', 'Q04', 'Q05'];
  const solveComplexTargets = ['F07', 'A06', 'STR', 'LL05', 'ST06', 'Q06'];
  const implementTargets = ['F02', 'F05', 'A02', 'A01', 'STR', 'LL02', 'ST02', 'ST03', 'Q02', 'Q03'];

  const pickByPreferred = (pool: string[], preferredOrder: string[]): string | undefined => {
    const ranked = rankCandidates(pool);
    // Group by module prefix of the earliest topological candidate first, then pick preferred entry inside that group
    if (ranked.length === 0) return undefined;
    const preferredMatches = ranked.filter((id) => preferredOrder.includes(id));
    return preferredMatches[0] || ranked[0];
  };

  // Evaluate Next Frontier (After Queues) readiness & unlocks via AND/OR PREREQ_RULES
  const nextReadinessById: Record<string, { readiness: number; unlocked: boolean; missingLabel: string }> = {};
  NEXT_ROADMAP_NODES.forEach((n) => {
    const linearPrereqs = n.prereqNoteIds.filter((pid) => Boolean(nodeProgress[pid]));
    const readiness =
      linearPrereqs.length > 0
        ? Math.round(
          linearPrereqs.reduce((acc, pid) => acc + (nodeProgress[pid]?.mastery || 0), 0) /
          linearPrereqs.length
        )
        : 0;
    const unlocked = arePrereqsSatisfied(n.id, masteredSet);
    nextReadinessById[n.id] = {
      readiness,
      unlocked,
      missingLabel: unlocked ? '' : formatMissingPrereqs(n.id, masteredSet)
    };
  });

  // 3. Dynamic Graph-Based Priority Queue for NEXT (P0 -> P6)
  const openNotMastered = allLinearIds.filter(
    (id) => nodeProgress[id].accessState === 'open' && nodeProgress[id].masteryState !== 'mastered'
  );
  const failedEvalNodes = rankCandidates(
    openNotMastered.filter((id) => {
      const s = nodeProgress[id];
      return (s.evalScore !== null && s.evalScore < 80) || (s.practiceNeedsReview > s.practiceGotIt && s.practiceNeedsReview >= 2);
    })
  );
  const explicitWeakNodes = rankCandidates(
    openNotMastered.filter((id) => nodeProgress[id].weakConceptCount > 0)
  );
  const unverifiedSelected = openNotMastered.filter((id) => nodeProgress[id].selectedByOnboarding);
  const unratedNodes = rankCandidates(
    unverifiedSelected.filter((id) => nodeProgress[id].onboardingConfidence === 'unverified')
  );
  const implNodes = rankCandidates(
    unverifiedSelected.filter((id) => nodeProgress[id].onboardingConfidence === 'can_implement')
  );
  const basicNodes = rankCandidates(
    unverifiedSelected.filter((id) => nodeProgress[id].onboardingConfidence === 'solve_basic')
  );
  const complexNodes = rankCandidates(
    unverifiedSelected.filter((id) => nodeProgress[id].onboardingConfidence === 'solve_complex')
  );
  const newlyUnlockedFrontier = rankCandidates(
    openNotMastered.filter(
      (id) => !nodeProgress[id].selectedByOnboarding && arePrereqsSatisfied(id, masteredSet)
    )
  );

  const trackMap: Record<string, string> = {
    fresher: 'Fresher Track',
    familiar: 'Familiar Track',
    intermediate: 'Intermediate Track',
    advanced: 'Advanced Track'
  };
  const trackLabel = onboarding ? trackMap[onboarding.level] || 'Personalized Track' : 'Not Calibrated Yet';

  let ruleId: OnboardingGuidanceSummary['ruleId'] = 'fresher';
  let ruleTitle = 'Start Foundations (F01)';
  let ruleExplanation = 'Start at F01 and pass its Graded Evaluation (>= 80%) to unlock downstream topics.';
  let recommendedNodeId = 'F01';

  const hasAnyRealProgress = allLinearIds.some((id) => nodeProgress[id].learningState !== 'not_started');

  if (!onboarding && !hasAnyRealProgress) {
    ruleId = 'uncalibrated';
    recommendedNodeId = 'F01';
    ruleTitle = 'Choose Your Starting Level (3 Steps)';
    ruleExplanation =
      'Complete the 3-step calibration to open your studied topics immediately and generate a personalized graph path.';
  } else if (failedEvalNodes.length > 0) {
    ruleId = 'retake_failed';
    recommendedNodeId = failedEvalNodes[0];
    nodeProgress[recommendedNodeId].recommendationState = 'revisit';
    ruleTitle = `P1: Practice Failed Concepts & Retake (${recommendedNodeId})`;
    ruleExplanation = `${recommendedNodeId} (${NODE_TITLES[recommendedNodeId]}) needs practice on weak areas before retaking its Graded Evaluation (>= 80%).`;
  } else if (explicitWeakNodes.length > 0) {
    ruleId = 'revise_weak';
    recommendedNodeId = explicitWeakNodes[0];
    nodeProgress[recommendedNodeId].recommendationState = 'revisit';
    const weakCount = nodeProgress[recommendedNodeId].weakConceptCount;
    ruleTitle = `P2: Revise Weak Concepts First (${recommendedNodeId})`;
    ruleExplanation =
      weakCount > 0 && nodeProgress[recommendedNodeId].assessedConceptCount > 1
        ? `${recommendedNodeId} has ${weakCount} of ${nodeProgress[recommendedNodeId].assessedConceptCount} assessed concepts marked Needs Revision. Other open topics remain accessible anytime.`
        : `Revise ${recommendedNodeId} (${NODE_TITLES[recommendedNodeId]}) first, then pass its Graded Evaluation to lock in Mastery.`;
  } else if (onboarding?.isFresher && openNotMastered.length > 0) {
    ruleId = 'fresher';
    recommendedNodeId = rankCandidates(openNotMastered)[0] || 'F01';
    nodeProgress[recommendedNodeId].recommendationState = 'recommended';
    ruleTitle = `Fresher Path: Learn & Verify ${recommendedNodeId}`;
    ruleExplanation = `Follow prerequisites step-by-step: read ${recommendedNodeId}, complete practice, and pass Graded Evaluation (>= 80%) to unlock next boxes.`;
  } else if (
    (onboarding?.level === 'familiar' || onboarding?.level === 'intermediate') &&
    selectedTopics.length === 0 &&
    nodeProgress['F05'].accessState === 'open' &&
    nodeProgress['F05'].masteryState !== 'mastered'
  ) {
    ruleId = 'familiar_warmup';
    recommendedNodeId = 'F05';
    nodeProgress['F05'].recommendationState = 'recommended';
    ruleTitle =
      onboarding.level === 'intermediate'
        ? 'Intermediate Foundations Calibration: Start at F05'
        : 'Familiar Syntax Warmup: Start at F05 (or Verify F01–F04)';
    ruleExplanation =
      'F01–F05 are open for syntax verification. No DSA branch is unlocked yet — pass Graded Evaluations (or choose studied topics in Step 2) to open downstream tracks.';
  } else if (
    onboarding?.level === 'advanced' &&
    selectedTopics.length === 0 &&
    nodeProgress['F07'].accessState === 'open' &&
    nodeProgress['F07'].masteryState !== 'mastered'
  ) {
    ruleId = 'challenge_complex';
    recommendedNodeId = 'F07';
    nodeProgress['F07'].recommendationState = 'challenge';
    ruleTitle = 'Advanced Foundations Verification: Challenge F07';
    ruleExplanation =
      'Foundations (F01–F07) are open at 0% verified mastery. Pass F07 Graded Evaluation (>= 80%) or select studied DSA topics in Step 2 to unlock Arrays, Linked Lists, Stacks & Queues.';
  } else if (unratedNodes.length > 0) {
    ruleId = 'verify_implement';
    recommendedNodeId = unratedNodes[0];
    nodeProgress[recommendedNodeId].recommendationState = 'challenge';
    ruleTitle = `P3: Diagnostic Verification (${recommendedNodeId})`;
    ruleExplanation = `Selected topics are open at 0% verified mastery — take Graded Evaluation on ${recommendedNodeId} to establish your baseline.`;
  } else if (implNodes.length > 0) {
    ruleId = 'verify_implement';
    recommendedNodeId = pickByPreferred(implNodes, implementTargets) || implNodes[0];
    nodeProgress[recommendedNodeId].recommendationState = 'recommended';
    ruleTitle = `P3: Verify Implementation (${recommendedNodeId})`;
    ruleExplanation = `You rated this topic Can Implement — run its Practice Drill & pass Graded Evaluation (>= 80%) on ${recommendedNodeId} to turn it Mastered.`;
  } else if (basicNodes.length > 0) {
    ruleId = 'challenge_basic';
    recommendedNodeId = pickByPreferred(basicNodes, solveBasicTargets) || basicNodes[0];
    nodeProgress[recommendedNodeId].recommendationState = 'challenge';
    ruleTitle = `P3: Skip Intro — Verify Intermediate Assessment (${recommendedNodeId})`;
    ruleExplanation = `All cards in your selected topic are open, and ${recommendedNodeId} is highlighted to skip beginner reading and verify problem-solving mastery.`;
  } else if (complexNodes.length > 0) {
    ruleId = 'challenge_complex';
    recommendedNodeId = pickByPreferred(complexNodes, solveComplexTargets) || complexNodes[0];
    nodeProgress[recommendedNodeId].recommendationState = 'challenge';
    ruleTitle = `P3: Fast-Track Capstone Assessment (${recommendedNodeId})`;
    ruleExplanation = `Pass the Capstone Graded Evaluation / Coding Quests on ${recommendedNodeId} (>= 80%) to earn Mastered (Green) and unlock dependent modules.`;
  } else if (newlyUnlockedFrontier.length > 0) {
    ruleId = 'unlock_frontier';
    recommendedNodeId = newlyUnlockedFrontier[0];
    nodeProgress[recommendedNodeId].recommendationState = 'recommended';
    ruleTitle = `P4: Newly Unlocked Frontier (${recommendedNodeId})`;
    ruleExplanation = `Prerequisites are Mastered! Advance directly to newly unlocked ${recommendedNodeId} (${NODE_TITLES[recommendedNodeId]}).`;
  } else if (openNotMastered.length > 0) {
    ruleId = 'explore_related';
    recommendedNodeId = rankCandidates(openNotMastered)[0];
    nodeProgress[recommendedNodeId].recommendationState = 'recommended';
    ruleTitle = `P5: Verify Open Prerequisite (${recommendedNodeId})`;
    ruleExplanation = `Complete Graded Evaluation on ${recommendedNodeId} to verify this open prerequisite and unlock further tracks.`;
  } else {
    const unlockedNext = NEXT_ROADMAP_NODES.find((n) => nextReadinessById[n.id]?.unlocked);
    ruleId = 'beyond_linear';
    recommendedNodeId = unlockedNext ? unlockedNext.id : 'Q06';
    ruleTitle = 'P6: Linear DSA Verified → Advance Beyond Queues';
    ruleExplanation =
      'All Linear DSA nodes are Mastered! Proceed into After Queues (HP01 → TR01 → GR01 → DP01).';
  }

  // Mark challenge tags on other open solve_basic/solve_complex capstone candidates for clarity
  allLinearIds.forEach((id) => {
    const s = nodeProgress[id];
    if (s.recommendationState === 'optional' && s.accessState === 'open' && s.masteryState !== 'mastered') {
      if (s.onboardingConfidence === 'solve_complex' && solveComplexTargets.includes(id)) {
        s.recommendationState = 'challenge';
      } else if (s.onboardingConfidence === 'solve_basic' && solveBasicTargets.includes(id)) {
        s.recommendationState = 'challenge';
      } else if (s.masteryState === 'needs_revision') {
        s.recommendationState = 'revisit';
      }
    }
  });

  // Build ordered next-4 steps along the user's personalized graph path (NO detour into locked unselected modules!)
  const orderedOpenPool = [
    ...failedEvalNodes,
    ...explicitWeakNodes,
    ...unratedNodes,
    ...implNodes,
    ...basicNodes.filter((id) => solveBasicTargets.includes(id)),
    ...complexNodes.filter((id) => solveComplexTargets.includes(id)),
    ...newlyUnlockedFrontier
  ];
  const nextStepsQueue: string[] = [];
  if (NODE_TITLES[recommendedNodeId] && !orderedOpenPool.includes(recommendedNodeId)) {
    nextStepsQueue.push(recommendedNodeId);
  }
  orderedOpenPool.forEach((id) => {
    if (nextStepsQueue.length < 4 && !nextStepsQueue.includes(id)) {
      nextStepsQueue.push(id);
    }
  });
  if (nextStepsQueue.length < 4) {
    NEXT_ROADMAP_NODES.forEach((n) => {
      if (nextStepsQueue.length < 4 && (nextReadinessById[n.id]?.unlocked || openNotMastered.length === 0)) {
        nextStepsQueue.push(n.id);
      }
    });
  }

  const pathFocusSet = new Set<string>([
    ...openNotMastered,
    ...nextStepsQueue
  ]);
  if (recommendedNodeId) pathFocusSet.add(recommendedNodeId);

  const guidanceSummary: OnboardingGuidanceSummary = {
    ruleId,
    trackLabel,
    ruleTitle,
    ruleExplanation,
    nextStepsQueue,
    pathFocusNodeIds: Array.from(pathFocusSet)
  };

  let done = 0;
  let act = 0;
  let weak = 0;
  let lock = 0;
  let openCount = 0;
  Object.values(nodeProgress).forEach((np) => {
    if (np.accessState === 'open') openCount += 1;
    if (np.status === 'done') done += 1;
    else if (np.status === 'act') act += 1;
    else if (np.status === 'weak') weak += 1;
    else lock += 1;
  });

  const validSolvedSet = new Set(
    solvedProblemIds.filter((id) => Boolean(PROBLEM_CONCEPT_MAP[id]))
  );

  return {
    nodeProgress,
    nextReadinessById,
    recommendedNodeId,
    recommendedReason: ruleExplanation,
    guidanceSummary,
    summaryCounts: {
      done,
      act,
      weak,
      lock,
      openCount,
      totalNodes: Object.keys(NODE_TITLES).length,
      totalCodingSolved: validSolvedSet.size,
      totalCodingProblems: PLACEMENT_QUESTION_BANK.length
    }
  };
};

export interface NextRoadmapNode {
  id: 'HP01' | 'TR01' | 'GR01' | 'DP01';
  title: string;
  tierLabel: string;
  tagline: string;
  prereqNoteIds: string[];
  nextConceptTopics: string[];
  perfectionTip: string;
}

export const NEXT_ROADMAP_NODES: NextRoadmapNode[] = [
  {
    id: 'HP01',
    title: 'Heaps & Hashing',
    tierLabel: 'Next Phase • Fast Lookup & Priority',
    tagline: 'Priority Queues, Min/Max Heaps & O(1) HashMaps',
    prereqNoteIds: ['A05', 'A06', 'Q04'],
    nextConceptTopics: [
      'Binary Heaps & Heapify',
      'Top-K Elements & Streaming Median',
      'HashMaps, HashSets & Collision Handling'
    ],
    perfectionTip:
      'Finish Q04 (Priority Queue) and A05 (Frequency Hashing) first so Heaps & HashMaps click immediately.'
  },
  {
    id: 'TR01',
    title: 'Trees & Binary Search Trees',
    tierLabel: 'Next Phase • Hierarchical Structures',
    tagline: 'Recursive Traversals, Level-Order BFS & BSTs',
    prereqNoteIds: ['LL02', 'LL05', 'ST05', 'Q05'],
    nextConceptTopics: [
      'DFS Traversals (Preorder, Inorder, Postorder)',
      'BFS / Level-Order Traversal using Queues',
      'BST Operations, LCA & Balanced Trees'
    ],
    perfectionTip:
      'Trees combine Linked List pointers (LL02/LL05), Recursion call stacks (ST05), and Queue BFS (Q05).'
  },
  {
    id: 'GR01',
    title: 'Graphs & Shortest Paths',
    tierLabel: 'Next Phase • Networks & Traversal',
    tagline: 'Adjacency Lists, BFS/DFS, Topological Sort & Dijkstra',
    prereqNoteIds: ['Q05', 'Q06', 'ST06', 'TR01', 'HP01'],
    nextConceptTopics: [
      'Graph BFS & DFS Connected Components',
      "Topological Sort (Kahn's Queue Algorithm)",
      'Shortest Paths (Dijkstra with Priority Queue) & Union-Find'
    ],
    perfectionTip:
      'Once Q05 (BFS) & Q06 (Advanced Queues) are mastered, Graphs extend BFS/DFS to general networks.'
  },
  {
    id: 'DP01',
    title: 'Backtracking & Dynamic Programming',
    tierLabel: 'Perfectionist Tier • State Optimization',
    tagline: 'Decision Trees, Memoization & Optimal Substructure',
    prereqNoteIds: ['A06', 'ST05', 'TR01', 'GR01'],
    nextConceptTopics: [
      'Backtracking (Subsets, Permutations, N-Queens)',
      '1D/2D Memoization & Tabulation',
      'Knapsack, LCS, LIS & DAG Shortest-Path DP'
    ],
    perfectionTip:
      'Master Kadane/Subarrays (A06) and Recursion Frames (ST05) cleanly before tackling DP transitions.'
  }
];

export const NEXT_ROADMAP_EDGES: [string, string][] = LEVEL_RELATIONSHIPS.filter(
  (r) => r.type !== 'association' && NEXT_STAGE_IDS.has(r.to)
).map((r) => [r.from, r.to]);
