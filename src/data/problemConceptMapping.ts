import { ProblemTopic } from './placementQuestionBank';

export type MappingCoverageStatus =
  | 'MAPPED_TO_EXISTING_NOTES'
  | 'PREREQUISITE_COVERAGE'
  | 'TAXONOMY_NOTE_GAP'
  | 'MISSING_MODULE_NOTES';

export interface ConceptDefinition {
  id: string;
  name: string;
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'Provisional';
  noteIds: string[];
  isProvisional?: boolean;
}

export interface ProblemConceptMapping {
  questionId: string;
  primaryTopic: ProblemTopic;
  conceptIds: string[];
  noteIds: string[];
  coverageStatus: MappingCoverageStatus;
  rationale: string;
  implementationNote?: string;
  foundationHint: string;
  foundationNoteIds: string[];
  sourcePages: string;
}

/**
 * Authoritative AlgoPath concept taxonomy (mapping.docx + provisional gap markers).
 * Existing IDs use -Cxx; proposed gap IDs use -Pxx and are kept strictly separate.
 */
export const CONCEPT_TAXONOMY: Record<string, ConceptDefinition> = {
  // Programming Fundamentals (F01 - F07)
  'PF-C01': { id: 'PF-C01', name: 'Variables and identifiers', level: 'Basic', noteIds: ['F01'] },
  'PF-C02': { id: 'PF-C02', name: 'C++ data types', level: 'Basic', noteIds: ['F01'] },
  'PF-C03': { id: 'PF-C03', name: 'Constants and type conversion', level: 'Basic', noteIds: ['F01'] },
  'PF-C04': { id: 'PF-C04', name: 'Declaration and initialization', level: 'Basic', noteIds: ['F02'] },
  'PF-C05': { id: 'PF-C05', name: 'Operators and expressions', level: 'Basic', noteIds: ['F03'] },
  'PF-C06': { id: 'PF-C06', name: 'Conditional statements', level: 'Basic', noteIds: ['F03'] },
  'PF-C07': { id: 'PF-C07', name: 'Loop fundamentals', level: 'Basic', noteIds: ['F04'] },
  'PF-C08': { id: 'PF-C08', name: 'Nested loops and loop control', level: 'Intermediate', noteIds: ['F04'] },
  'PF-C09': { id: 'PF-C09', name: 'Functions and function calls', level: 'Basic', noteIds: ['F05'] },
  'PF-C10': { id: 'PF-C10', name: 'Parameters and return values', level: 'Basic', noteIds: ['F05'] },
  'PF-C11': { id: 'PF-C11', name: 'References and parameter passing', level: 'Intermediate', noteIds: ['F05', 'F07'] },
  'PF-C12': { id: 'PF-C12', name: 'Recursion fundamentals', level: 'Intermediate', noteIds: ['F05'] },
  'PF-C13': { id: 'PF-C13', name: 'Memory addresses and pointers', level: 'Intermediate', noteIds: ['F06'] },
  'PF-C14': { id: 'PF-C14', name: 'Pointer dereferencing and null pointers', level: 'Intermediate', noteIds: ['F06'] },
  'PF-C15': { id: 'PF-C15', name: 'Pointer arithmetic and arrays', level: 'Intermediate', noteIds: ['F06'] },
  'PF-C16': { id: 'PF-C16', name: 'Dynamic memory allocation', level: 'Intermediate', noteIds: ['F06'] },
  'PF-C17': { id: 'PF-C17', name: 'Structures and member access', level: 'Basic', noteIds: ['F07'] },
  'PF-C18': { id: 'PF-C18', name: 'Structure pointers and references', level: 'Intermediate', noteIds: ['F07'] },
  'PF-C19': { id: 'PF-C19', name: 'Linked-list node representation', level: 'Intermediate', noteIds: ['F06', 'F07'] },

  // Arrays (A01 - A06)
  'AR-C01': { id: 'AR-C01', name: 'Introduction and properties of arrays', level: 'Basic', noteIds: ['A01'] },
  'AR-C02': { id: 'AR-C02', name: 'Array memory layout and indexing', level: 'Basic', noteIds: ['A01'] },
  'AR-C03': { id: 'AR-C03', name: 'Array declaration and initialization', level: 'Basic', noteIds: ['A01'] },
  'AR-C04': { id: 'AR-C04', name: 'Array traversal', level: 'Basic', noteIds: ['A01', 'A02'] },
  'AR-C05': { id: 'AR-C05', name: 'Array operation complexity', level: 'Intermediate', noteIds: ['A01', 'A02'] },
  'AR-C06': { id: 'AR-C06', name: 'Accessing and updating elements', level: 'Basic', noteIds: ['A02'] },
  'AR-C07': { id: 'AR-C07', name: 'Insertion in arrays', level: 'Basic', noteIds: ['A02'] },
  'AR-C08': { id: 'AR-C08', name: 'Deletion from arrays', level: 'Basic', noteIds: ['A02'] },
  'AR-C09': { id: 'AR-C09', name: 'Linear search', level: 'Basic', noteIds: ['A02'] },
  'AR-C10': { id: 'AR-C10', name: 'Finding maximum and second maximum', level: 'Basic', noteIds: ['A03'] },
  'AR-C11': { id: 'AR-C11', name: 'Checking whether an array is sorted', level: 'Basic', noteIds: ['A03'] },
  'AR-C12': { id: 'AR-C12', name: 'Reversing an array', level: 'Basic', noteIds: ['A03'] },
  'AR-C13': { id: 'AR-C13', name: 'Moving zeros and removing duplicates', level: 'Intermediate', noteIds: ['A03'] },
  'AR-C14': { id: 'AR-C14', name: 'Missing, repeating elements and leaders', level: 'Intermediate', noteIds: ['A03'] },
  'AR-C15': { id: 'AR-C15', name: 'Subarrays and subsequences', level: 'Intermediate', noteIds: ['A04'] },
  'AR-C16': { id: 'AR-C16', name: 'Generating subarrays and calculating sums', level: 'Intermediate', noteIds: ['A04'] },
  'AR-C17': { id: 'AR-C17', name: 'Array rotation', level: 'Intermediate', noteIds: ['A04'] },
  'AR-C18': { id: 'AR-C18', name: 'Prefix and suffix sums', level: 'Intermediate', noteIds: ['A04'] },
  'AR-C19': { id: 'AR-C19', name: 'Two-pointer technique', level: 'Intermediate', noteIds: ['A05'] },
  'AR-C20': { id: 'AR-C20', name: 'Sliding-window technique', level: 'Intermediate', noteIds: ['A05'] },
  'AR-C21': { id: 'AR-C21', name: 'Frequency counting and basic hashing', level: 'Intermediate', noteIds: ['A05'] },
  'AR-C22': { id: 'AR-C22', name: 'In-place array operations', level: 'Intermediate', noteIds: ['A05'] },
  'AR-C23': { id: 'AR-C23', name: "Kadane's algorithm", level: 'Advanced', noteIds: ['A06'] },
  'AR-C24': { id: 'AR-C24', name: 'Stock buy and sell', level: 'Intermediate', noteIds: ['A06'] },
  'AR-C25': { id: 'AR-C25', name: 'Majority element', level: 'Intermediate', noteIds: ['A06'] },
  'AR-C26': { id: 'AR-C26', name: 'Equilibrium index', level: 'Intermediate', noteIds: ['A06'] },
  'AR-C27': { id: 'AR-C27', name: 'Maximum circular subarray sum', level: 'Advanced', noteIds: ['A06'] },
  'AR-C28': { id: 'AR-C28', name: 'Trapping rain water', level: 'Advanced', noteIds: ['A06'] },
  'AR-C29': { id: 'AR-C29', name: 'Next permutation', level: 'Advanced', noteIds: ['A06'] },
  'AR-C30': { id: 'AR-C30', name: 'Binary Search', level: 'Intermediate', noteIds: ['A02'] },
  'AR-P01': { id: 'AR-P01', name: 'Prefix and suffix products (provisional)', level: 'Provisional', noteIds: ['A04', 'A06'], isProvisional: true },
  'AR-P02': { id: 'AR-P02', name: 'Merging two sorted arrays (provisional)', level: 'Provisional', noteIds: ['A02', 'A05'], isProvisional: true },

  // Strings (Provisional only — no Strings Learning Notes in syllabus yet)
  'STR-P01': { id: 'STR-P01', name: 'String traversal and character filtering (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P02': { id: 'STR-P02', name: 'Palindrome verification with two pointers (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P03': { id: 'STR-P03', name: 'Character frequency counting and first unique character (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P04': { id: 'STR-P04', name: 'Anagram verification using frequency counts (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P05': { id: 'STR-P05', name: 'Run-length encoding / string compression (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P06': { id: 'STR-P06', name: 'Longest substring without repeating characters (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P07': { id: 'STR-P07', name: 'Word-order reversal and whitespace normalization (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P08': { id: 'STR-P08', name: 'String-to-integer parsing and overflow handling (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P09': { id: 'STR-P09', name: 'Longest common prefix (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P10': { id: 'STR-P10', name: 'Longest palindromic substring (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P11': { id: 'STR-P11', name: 'Minimum window substring (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },
  'STR-P12': { id: 'STR-P12', name: 'Grouping anagrams using canonical keys (provisional)', level: 'Provisional', noteIds: [], isProvisional: true },

  // Linked Lists (LL01 - LL05)
  'LL-C01': { id: 'LL-C01', name: 'Introduction to linked lists', level: 'Basic', noteIds: ['LL01'] },
  'LL-C02': { id: 'LL-C02', name: 'Node structure and data/link fields', level: 'Basic', noteIds: ['LL01'] },
  'LL-C03': { id: 'LL-C03', name: 'Head, tail and null termination', level: 'Basic', noteIds: ['LL01'] },
  'LL-C04': { id: 'LL-C04', name: 'Linked-list memory representation', level: 'Basic', noteIds: ['LL01'] },
  'LL-C05': { id: 'LL-C05', name: 'Creating and connecting nodes', level: 'Basic', noteIds: ['LL02'] },
  'LL-C06': { id: 'LL-C06', name: 'Traversing a singly linked list', level: 'Basic', noteIds: ['LL02'] },
  'LL-C07': { id: 'LL-C07', name: 'Searching in a linked list', level: 'Basic', noteIds: ['LL02'] },
  'LL-C08': { id: 'LL-C08', name: 'Insertion at the beginning', level: 'Basic', noteIds: ['LL02'] },
  'LL-C09': { id: 'LL-C09', name: 'Insertion at the end', level: 'Basic', noteIds: ['LL02'] },
  'LL-C10': { id: 'LL-C10', name: 'Insertion at a given position', level: 'Intermediate', noteIds: ['LL02'] },
  'LL-C11': { id: 'LL-C11', name: 'Deletion at the beginning', level: 'Basic', noteIds: ['LL02'] },
  'LL-C12': { id: 'LL-C12', name: 'Deletion at the end', level: 'Intermediate', noteIds: ['LL02'] },
  'LL-C13': { id: 'LL-C13', name: 'Deletion at a given position', level: 'Intermediate', noteIds: ['LL02'] },
  'LL-C14': { id: 'LL-C14', name: 'Updating and calculating list length', level: 'Basic', noteIds: ['LL02'] },
  'LL-C15': { id: 'LL-C15', name: 'Reversing a singly linked list', level: 'Intermediate', noteIds: ['LL03'] },
  'LL-C16': { id: 'LL-C16', name: 'Finding the middle node', level: 'Intermediate', noteIds: ['LL03'] },
  'LL-C17': { id: 'LL-C17', name: 'Finding the nth node from the end', level: 'Intermediate', noteIds: ['LL03'] },
  'LL-C18': { id: 'LL-C18', name: 'Doubly linked-list structure', level: 'Intermediate', noteIds: ['LL04'] },
  'LL-C19': { id: 'LL-C19', name: 'Doubly linked-list insertion and deletion', level: 'Intermediate', noteIds: ['LL04'] },
  'LL-C20': { id: 'LL-C20', name: 'Circular linked-list structure', level: 'Intermediate', noteIds: ['LL04'] },
  'LL-C21': { id: 'LL-C21', name: 'Circular linked-list traversal and operations', level: 'Intermediate', noteIds: ['LL04'] },
  'LL-C22': { id: 'LL-C22', name: 'Detecting a cycle', level: 'Advanced', noteIds: ['LL05'] },
  'LL-C23': { id: 'LL-C23', name: 'Finding the starting point of a cycle', level: 'Advanced', noteIds: ['LL05'] },
  'LL-C24': { id: 'LL-C24', name: 'Merging two sorted linked lists', level: 'Advanced', noteIds: ['LL05'] },
  'LL-C25': { id: 'LL-C25', name: 'Removing duplicates from a linked list', level: 'Intermediate', noteIds: ['LL05'] },
  'LL-P01': { id: 'LL-P01', name: 'Intersection of two linked lists (provisional)', level: 'Provisional', noteIds: ['LL05'], isProvisional: true },
  'LL-P02': { id: 'LL-P02', name: 'Reversing linked-list nodes in groups of K (provisional)', level: 'Provisional', noteIds: ['LL03', 'LL05'], isProvisional: true },

  // Stacks (ST01 - ST06)
  'ST-C01': { id: 'ST-C01', name: 'Introduction to Stack ADT', level: 'Basic', noteIds: ['ST01'] },
  'ST-C02': { id: 'ST-C02', name: 'LIFO principle', level: 'Basic', noteIds: ['ST01'] },
  'ST-C03': { id: 'ST-C03', name: 'Push operation', level: 'Basic', noteIds: ['ST01'] },
  'ST-C04': { id: 'ST-C04', name: 'Pop operation', level: 'Basic', noteIds: ['ST01'] },
  'ST-C05': { id: 'ST-C05', name: 'Peek/Top operation', level: 'Basic', noteIds: ['ST01'] },
  'ST-C06': { id: 'ST-C06', name: 'Checking stack status: IsEmpty and IsFull', level: 'Basic', noteIds: ['ST01'] },
  'ST-C07': { id: 'ST-C07', name: 'Stack overflow and underflow', level: 'Basic', noteIds: ['ST01'] },
  'ST-C08': { id: 'ST-C08', name: 'Array representation of a stack', level: 'Basic', noteIds: ['ST02'] },
  'ST-C09': { id: 'ST-C09', name: 'Stack initialization and TOP pointer/index', level: 'Basic', noteIds: ['ST02'] },
  'ST-C10': { id: 'ST-C10', name: 'Push and pop using arrays', level: 'Basic', noteIds: ['ST02'] },
  'ST-C11': { id: 'ST-C11', name: 'Peek and display using arrays', level: 'Basic', noteIds: ['ST02'] },
  'ST-C12': { id: 'ST-C12', name: 'Array-based stack complexity analysis', level: 'Intermediate', noteIds: ['ST02'] },
  'ST-C13': { id: 'ST-C13', name: 'Linked-list representation of a stack', level: 'Intermediate', noteIds: ['ST03'] },
  'ST-C14': { id: 'ST-C14', name: 'TOP pointer and node management', level: 'Intermediate', noteIds: ['ST03'] },
  'ST-C15': { id: 'ST-C15', name: 'Push using a linked list', level: 'Intermediate', noteIds: ['ST03'] },
  'ST-C16': { id: 'ST-C16', name: 'Pop using a linked list', level: 'Intermediate', noteIds: ['ST03'] },
  'ST-C17': { id: 'ST-C17', name: 'Linked-list-based stack complexity analysis', level: 'Intermediate', noteIds: ['ST03'] },
  'ST-C18': { id: 'ST-C18', name: 'Infix, Prefix and Postfix expressions', level: 'Basic', noteIds: ['ST04'] },
  'ST-C19': { id: 'ST-C19', name: 'Operator precedence and associativity', level: 'Basic', noteIds: ['ST04'] },
  'ST-C20': { id: 'ST-C20', name: 'Parentheses handling in expressions', level: 'Basic', noteIds: ['ST04'] },
  'ST-C21': { id: 'ST-C21', name: 'Infix to Postfix conversion', level: 'Intermediate', noteIds: ['ST04'] },
  'ST-C22': { id: 'ST-C22', name: 'Infix to Prefix conversion', level: 'Intermediate', noteIds: ['ST04'] },
  'ST-C23': { id: 'ST-C23', name: 'Postfix expression evaluation', level: 'Intermediate', noteIds: ['ST04'] },
  'ST-C24': { id: 'ST-C24', name: 'Prefix expression evaluation', level: 'Advanced', noteIds: ['ST04'] },
  'ST-C25': { id: 'ST-C25', name: 'Function call stack and stack frames', level: 'Intermediate', noteIds: ['ST05'] },
  'ST-C26': { id: 'ST-C26', name: 'Recursion and stack memory', level: 'Intermediate', noteIds: ['ST05'] },
  'ST-C27': { id: 'ST-C27', name: 'Matching and balancing parentheses', level: 'Intermediate', noteIds: ['ST05'] },
  'ST-C28': { id: 'ST-C28', name: 'Reversing data using a stack', level: 'Basic', noteIds: ['ST05'] },
  'ST-C29': { id: 'ST-C29', name: 'Undo and backtracking applications', level: 'Intermediate', noteIds: ['ST05'] },
  'ST-C30': { id: 'ST-C30', name: 'Next Greater Element', level: 'Intermediate', noteIds: ['ST06'] },
  'ST-C31': { id: 'ST-C31', name: 'Stock Span Problem', level: 'Intermediate', noteIds: ['ST06'] },
  'ST-C32': { id: 'ST-C32', name: 'Monotonic Stack', level: 'Advanced', noteIds: ['ST06'] },
  'ST-C33': { id: 'ST-C33', name: 'Min Stack', level: 'Advanced', noteIds: ['ST06'] },
  'ST-C34': { id: 'ST-C34', name: 'Largest Rectangle in Histogram', level: 'Advanced', noteIds: ['ST06'] },
  'ST-P01': { id: 'ST-P01', name: 'Removing adjacent duplicate characters using a stack (provisional)', level: 'Provisional', noteIds: ['ST01', 'ST05'], isProvisional: true },
  'ST-P02': { id: 'ST-P02', name: 'Trapping rainwater using a monotonic stack (provisional)', level: 'Provisional', noteIds: ['ST06'], isProvisional: true },

  // Queues & Deques (Q01 - Q06)
  'QU-C01': { id: 'QU-C01', name: 'Introduction to Queue ADT', level: 'Basic', noteIds: ['Q01'] },
  'QU-C02': { id: 'QU-C02', name: 'FIFO principle', level: 'Basic', noteIds: ['Q01'] },
  'QU-C03': { id: 'QU-C03', name: 'Enqueue operation', level: 'Basic', noteIds: ['Q01'] },
  'QU-C04': { id: 'QU-C04', name: 'Dequeue operation', level: 'Basic', noteIds: ['Q01'] },
  'QU-C05': { id: 'QU-C05', name: 'Front and Rear operations', level: 'Basic', noteIds: ['Q01'] },
  'QU-C06': { id: 'QU-C06', name: 'Checking queue status: IsEmpty and IsFull', level: 'Basic', noteIds: ['Q01'] },
  'QU-C07': { id: 'QU-C07', name: 'Queue overflow and underflow', level: 'Basic', noteIds: ['Q01'] },
  'QU-C08': { id: 'QU-C08', name: 'Array representation of a queue', level: 'Basic', noteIds: ['Q02'] },
  'QU-C09': { id: 'QU-C09', name: 'Front and Rear index management', level: 'Basic', noteIds: ['Q02'] },
  'QU-C10': { id: 'QU-C10', name: 'Enqueue and Dequeue using arrays', level: 'Basic', noteIds: ['Q02'] },
  'QU-C11': { id: 'QU-C11', name: 'Linear queue limitations', level: 'Basic', noteIds: ['Q02'] },
  'QU-C12': { id: 'QU-C12', name: 'Array-based queue complexity analysis', level: 'Intermediate', noteIds: ['Q02'] },
  'QU-C13': { id: 'QU-C13', name: 'Linked-list representation of a queue', level: 'Intermediate', noteIds: ['Q03'] },
  'QU-C14': { id: 'QU-C14', name: 'Front and Rear pointer management', level: 'Intermediate', noteIds: ['Q03'] },
  'QU-C15': { id: 'QU-C15', name: 'Enqueue using a linked list', level: 'Intermediate', noteIds: ['Q03'] },
  'QU-C16': { id: 'QU-C16', name: 'Dequeue using a linked list', level: 'Intermediate', noteIds: ['Q03'] },
  'QU-C17': { id: 'QU-C17', name: 'Linked-list-based queue complexity analysis', level: 'Intermediate', noteIds: ['Q03'] },
  'QU-C18': { id: 'QU-C18', name: 'Circular queue structure and working', level: 'Intermediate', noteIds: ['Q04'] },
  'QU-C19': { id: 'QU-C19', name: 'Circular queue operations', level: 'Intermediate', noteIds: ['Q04'] },
  'QU-C20': { id: 'QU-C20', name: 'Deque structure and operations', level: 'Intermediate', noteIds: ['Q04'] },
  'QU-C21': { id: 'QU-C21', name: 'Input-restricted and output-restricted deque', level: 'Advanced', noteIds: ['Q04'] },
  'QU-C22': { id: 'QU-C22', name: 'Priority queue structure and working', level: 'Intermediate', noteIds: ['Q04'] },
  'QU-C23': { id: 'QU-C23', name: 'Priority queue operations and implementation', level: 'Advanced', noteIds: ['Q04'] },
  'QU-C24': { id: 'QU-C24', name: 'CPU scheduling using queues', level: 'Basic', noteIds: ['Q05'] },
  'QU-C25': { id: 'QU-C25', name: 'Buffering and data streaming', level: 'Basic', noteIds: ['Q05'] },
  'QU-C26': { id: 'QU-C26', name: 'Breadth-First Search (BFS)', level: 'Intermediate', noteIds: ['Q05'] },
  'QU-C27': { id: 'QU-C27', name: 'Level-order traversal of trees', level: 'Intermediate', noteIds: ['Q05'] },
  'QU-C28': { id: 'QU-C28', name: 'Implementing a queue using stacks', level: 'Advanced', noteIds: ['Q06'] },
  'QU-C29': { id: 'QU-C29', name: 'Implementing a stack using queues', level: 'Advanced', noteIds: ['Q06'] },
  'QU-C30': { id: 'QU-C30', name: 'Sliding Window Maximum using deque', level: 'Advanced', noteIds: ['Q06'] },
  'QU-C31': { id: 'QU-C31', name: 'First non-repeating character in a stream', level: 'Intermediate', noteIds: ['Q06'] },
  'QU-C32': { id: 'QU-C32', name: 'Gas Station / Circular Tour problem', level: 'Advanced', noteIds: ['Q06'] },
  'QU-P01': { id: 'QU-P01', name: 'First negative integer in each sliding window (provisional)', level: 'Provisional', noteIds: ['Q01', 'Q06'], isProvisional: true }
};

const ARRAYS_FOUNDATION_HINT =
  'PF-C01–PF-C10 (variables, data types, initialization, operators, conditions, loops, functions) & PF-C15 (array memory)';
const ARRAYS_FOUNDATION_NOTES = ['F01', 'F02', 'F03', 'F04', 'F05', 'F06'];

const STRINGS_FOUNDATION_HINT =
  'PF-C01–PF-C10 (character variables, conditions, loops, functions). Dedicated Strings notes are not yet added.';
const STRINGS_FOUNDATION_NOTES = ['F01', 'F02', 'F03', 'F04', 'F05'];

const LINKED_LISTS_FOUNDATION_HINT =
  'PF-C01–PF-C10 plus PF-C13–PF-C19 (addresses, pointers, dereferencing, nullptr, dynamic allocation, structs & node representation)';
const LINKED_LISTS_FOUNDATION_NOTES = ['F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07'];

const STACKS_FOUNDATION_HINT =
  'PF-C01–PF-C10 (control flow, functions, array/vector or string handling; PF-C12 for recursive stack concepts)';
const STACKS_FOUNDATION_NOTES = ['F01', 'F02', 'F03', 'F04', 'F05'];

const QUEUES_FOUNDATION_HINT =
  'PF-C01–PF-C10 (loops, conditions, functions, array indexing, classes/structures & operation tracing)';
const QUEUES_FOUNDATION_NOTES = ['F01', 'F02', 'F03', 'F04', 'F05', 'F07'];

const MAPPINGS_LIST: ProblemConceptMapping[] = [
  // ========================== ARRAYS (ARR-001 .. ARR-016) ==========================
  {
    questionId: 'ARR-001',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C01', 'AR-C02', 'AR-C03', 'AR-C04', 'AR-C10'],
    noteIds: ['A01'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Single-pass traversal; initialize min/max from first element; update two running extremes; handle negative and duplicate values.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 2-3'
  },
  {
    questionId: 'ARR-002',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C04', 'AR-C12', 'AR-C19', 'AR-C22'],
    noteIds: ['A03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Opposite-direction two pointers; swap symmetric elements; in-place reversal; stop when pointers meet/cross.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 4-5'
  },
  {
    questionId: 'ARR-003',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C04', 'AR-C11'],
    noteIds: ['A03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Adjacent pair comparison; non-decreasing order permits equal neighbours; detect any inversion in one pass.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 6-7'
  },
  {
    questionId: 'ARR-004',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C04', 'AR-C10'],
    noteIds: ['A03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Track largest and second-largest distinct values; handle duplicates, negative values and absence of a second distinct value.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 8-9'
  },
  {
    questionId: 'ARR-005',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C04', 'AR-C09'],
    noteIds: ['A02'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Linear scan; equality test; frequency counting with a scalar counter; do not stop at first match.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 10-11'
  },
  {
    questionId: 'ARR-006',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C04', 'AR-C13', 'AR-C19', 'AR-C22'],
    noteIds: ['A03', 'A05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Read/write two-pointer compaction; stable relative order; overwrite non-zero values then fill tail with zeroes.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 12-13'
  },
  {
    questionId: 'ARR-007',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C13', 'AR-C19', 'AR-C22'],
    noteIds: ['A03', 'A05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Fast/slow unique-boundary pointers on sorted input; overwrite duplicates in-place; maintain logical length.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 14-15'
  },
  {
    questionId: 'ARR-008',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C12', 'AR-C17', 'AR-C22'],
    noteIds: ['A04', 'A03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Right rotation by k using three reversals; normalize k; reason about array segments and in-place transformations.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 16-17'
  },
  {
    questionId: 'ARR-009',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C19', 'AR-P02'],
    noteIds: ['A02', 'A05'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'Merge two sorted arrays with independent read indices; compare current heads; append remaining tail; output needs O(N+M) space.',
    implementationNote:
      'Prerequisite coverage in A02/A05: AR-P02 (Merging two sorted arrays) is a proposed taxonomy addition not yet covered as a standalone pattern in existing notes.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 18-19'
  },
  {
    questionId: 'ARR-010',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C14'],
    noteIds: ['A03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Missing-number invariant over range 0..N; arithmetic-series sum or XOR; distinguish domain assumptions and avoid overflow.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 20-21'
  },
  {
    questionId: 'ARR-011',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C19'],
    noteIds: ['A05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Pair sum in sorted array; inward-moving two pointers; use comparison to decide which pointer advances.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 22-23'
  },
  {
    questionId: 'ARR-012',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C20'],
    noteIds: ['A05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Fixed-size sliding window; initialize first K sum; add incoming and subtract outgoing element; maintain maximum window sum.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 24-25'
  },
  {
    questionId: 'ARR-013',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C15', 'AR-C16', 'AR-C18'],
    noteIds: ['A04'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Prefix-sum preprocessing; inclusive range-sum query using prefix[right+1]-prefix[left]; trade preprocessing/storage for O(1) query.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 26-27'
  },
  {
    questionId: 'ARR-014',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C15', 'AR-C16', 'AR-C23'],
    noteIds: ['A06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Maximum-sum contiguous subarray; Kadane recurrence; decide extend-current vs restart; maintain global best.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 28-29'
  },
  {
    questionId: 'ARR-015',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C15', 'AR-C16', 'AR-C20'],
    noteIds: ['A05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Variable-size sliding window for longest subarray with sum <= K; expand right and shrink left while constraint fails (relies on non-negative values).',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 30-31'
  },
  {
    questionId: 'ARR-016',
    primaryTopic: 'Arrays',
    conceptIds: ['AR-C18', 'AR-P01'],
    noteIds: ['A04', 'A06'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'Prefix and suffix products; two passes; output product except self without division; clarify whether output storage is excluded from auxiliary-space count.',
    implementationNote:
      'Prerequisite coverage in A04/A06: A04 teaches prefix/suffix sums (AR-C18); AR-P01 (Prefix and suffix products) is a proposed taxonomy addition.',
    foundationHint: ARRAYS_FOUNDATION_HINT,
    foundationNoteIds: ARRAYS_FOUNDATION_NOTES,
    sourcePages: 'pp. 32-33'
  },

  // ========================== STRINGS (STR-001 .. STR-012) ==========================
  {
    questionId: 'STR-001',
    primaryTopic: 'Strings',
    conceptIds: ['STR-P01'],
    noteIds: [],
    coverageStatus: 'MISSING_MODULE_NOTES',
    rationale:
      'Character-by-character traversal; ASCII/character classification; filter allowed DNA symbols and construct a cleaned output.',
    implementationNote:
      'Dedicated Strings learning notes are not yet published. Provisional concept tag STR-P01; use Foundations F01-F05 for C++ loops & conditionals.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 34-35'
  },
  {
    questionId: 'STR-002',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C19', 'STR-P02'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Opposite-end two pointers; compare mirrored characters; palindrome verification; optional character normalization only if specified.',
    implementationNote:
      'Cross-linked to A05 (AR-C19 Two-Pointer Technique). Dedicated Strings notes are omitted for now; STR-P02 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 36-37'
  },
  {
    questionId: 'STR-003',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C21', 'STR-P03'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Frequency counting with fixed-size character table; identify first character with count one; return its original index.',
    implementationNote:
      'Cross-linked to A05 (AR-C21 Frequency Counting & Basic Hashing). Dedicated Strings notes are omitted for now; STR-P03 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 38-39'
  },
  {
    questionId: 'STR-004',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C21', 'STR-P04'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Anagram verification using frequency differences; count characters in one string and decrement using the other; lengths and character set matter.',
    implementationNote:
      'Cross-linked to A05 (AR-C21 Frequency Counting & Basic Hashing). Dedicated Strings notes are omitted for now; STR-P04 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 40-41'
  },
  {
    questionId: 'STR-005',
    primaryTopic: 'Strings',
    conceptIds: ['STR-P05'],
    noteIds: [],
    coverageStatus: 'MISSING_MODULE_NOTES',
    rationale:
      'Run-length encoding; count consecutive equal characters; construct compressed representation; manage multi-digit counts.',
    implementationNote:
      'Dedicated Strings learning notes are not yet published. Provisional concept tag STR-P05.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 42-43'
  },
  {
    questionId: 'STR-006',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C20', 'STR-P06'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Variable sliding window; last-seen index table; move left boundary past repeated character; track maximum substring length.',
    implementationNote:
      'Cross-linked to A05 (AR-C20 Sliding-Window Technique). Dedicated Strings notes are omitted for now; STR-P06 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 44-45'
  },
  {
    questionId: 'STR-007',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C19', 'STR-P07'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'String traversal and two-pointer/reversal operations; normalize spaces; reverse word order while preserving required single-space formatting.',
    implementationNote:
      'Cross-linked to A05 (AR-C19 Two-Pointer Technique). Dedicated Strings notes are omitted for now; STR-P07 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 46-47'
  },
  {
    questionId: 'STR-008',
    primaryTopic: 'Strings',
    conceptIds: ['STR-P08'],
    noteIds: [],
    coverageStatus: 'MISSING_MODULE_NOTES',
    rationale:
      'String parsing state machine; skip leading whitespace; sign handling; digit accumulation; 32-bit overflow detection and saturation.',
    implementationNote:
      'Dedicated Strings learning notes are not yet published. Provisional concept tag STR-P08.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 48-49'
  },
  {
    questionId: 'STR-009',
    primaryTopic: 'Strings',
    conceptIds: ['STR-P09'],
    noteIds: [],
    coverageStatus: 'MISSING_MODULE_NOTES',
    rationale:
      'Common-prefix comparison across strings; scan characters until mismatch/end; account for shortest string.',
    implementationNote:
      'Dedicated Strings learning notes are not yet published. Provisional concept tag STR-P09.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 50-51'
  },
  {
    questionId: 'STR-010',
    primaryTopic: 'Strings',
    conceptIds: ['STR-P10'],
    noteIds: [],
    coverageStatus: 'MISSING_MODULE_NOTES',
    rationale:
      'Expand-around-centre palindrome search; odd/even centres; compare outward; maintain longest range and tie-breaking.',
    implementationNote:
      'Dedicated Strings learning notes are not yet published. Provisional concept tag STR-P10.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 52-53'
  },
  {
    questionId: 'STR-011',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C20', 'STR-P11'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Variable sliding window with character-frequency requirements; expand until all target counts satisfied, then shrink to minimum valid window.',
    implementationNote:
      'Cross-linked to A05 (AR-C20 Sliding-Window Technique). Dedicated Strings notes are omitted for now; STR-P11 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 54-55'
  },
  {
    questionId: 'STR-012',
    primaryTopic: 'Strings',
    conceptIds: ['AR-C21', 'STR-P12'],
    noteIds: ['A05'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Group anagrams by canonical frequency-count key; hashing/map grouping; sorting within groups and ordering groups as required.',
    implementationNote:
      'Cross-linked to A05 (AR-C21 Frequency Counting & Basic Hashing). Dedicated Strings notes are omitted for now; STR-P12 is provisional.',
    foundationHint: STRINGS_FOUNDATION_HINT,
    foundationNoteIds: STRINGS_FOUNDATION_NOTES,
    sourcePages: 'pp. 56-57'
  },

  // ========================== LINKED LISTS (LL-001 .. LL-012) ==========================
  {
    questionId: 'LL-001',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C01', 'LL-C02', 'LL-C03', 'LL-C04', 'LL-C05', 'LL-C06', 'LL-C14'],
    noteIds: ['LL01', 'LL02'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Node structure and data/next link; head-to-null traversal; count nodes and print values; distinguish list length from array length.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 58-59'
  },
  {
    questionId: 'LL-002',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C02', 'LL-C03', 'LL-C05', 'LL-C08', 'LL-C09', 'LL-C10'],
    noteIds: ['LL01', 'LL02'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Create/connect nodes; insert at head, tail and zero-based position; update head/tail links; handle empty list and boundary positions.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 60-62'
  },
  {
    questionId: 'LL-003',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C03', 'LL-C06', 'LL-C11', 'LL-C12', 'LL-C13'],
    noteIds: ['LL02'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Delete all matching nodes; predecessor/current pointer handling; dummy/sentinel node simplifies head deletions; safely unlink and free nodes.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 63-64'
  },
  {
    questionId: 'LL-004',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C06', 'LL-C16'],
    noteIds: ['LL03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Slow/fast pointers; fast moves twice as quickly; second middle for even-length list depends on loop condition.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 65-66'
  },
  {
    questionId: 'LL-005',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C02', 'LL-C03', 'LL-C15'],
    noteIds: ['LL03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Iterative reversal using prev/current/next; rewire links without losing remainder; update head; O(1) auxiliary space.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 67-68'
  },
  {
    questionId: 'LL-006',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C06', 'LL-C22'],
    noteIds: ['LL05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Floyd tortoise-and-hare cycle detection; compare slow and fast pointers; distinguish cycle from null termination.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 69-70'
  },
  {
    questionId: 'LL-007',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C22', 'LL-C23'],
    noteIds: ['LL05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Floyd cycle detection phase 1 plus phase 2; reset one pointer to head and advance both one step to locate cycle entry.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 71-72'
  },
  {
    questionId: 'LL-008',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C02', 'LL-C24'],
    noteIds: ['LL05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Merge two sorted lists by pointer splicing; dummy head; compare current nodes; attach remaining list; preserve node order.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 73-74'
  },
  {
    questionId: 'LL-009',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C06', 'LL-C11', 'LL-C12', 'LL-C13', 'LL-C17'],
    noteIds: ['LL03'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Leader/follower pointers separated by K nodes; one pass to remove K-th from end; dummy node handles deletion of head.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 75-76'
  },
  {
    questionId: 'LL-010',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C06', 'LL-C15', 'LL-C16'],
    noteIds: ['LL03'],
    coverageStatus: 'PREREQUISITE_COVERAGE',
    rationale:
      'Find midpoint, reverse second half, compare both halves; O(1) auxiliary space; optionally restore list if required by interface.',
    implementationNote:
      'Prerequisite revision: LL03 teaches the middle-node (LL-C16) and reversal (LL-C15) building blocks combined to solve palindrome verification.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 77-78'
  },
  {
    questionId: 'LL-011',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-P01'],
    noteIds: ['LL05'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'Find intersection node by pointer switching/length equalization; compare node identity/address, not merely equal data values.',
    implementationNote:
      'Prerequisite coverage in LL05: LL-P01 (Intersection of two linked lists) is a proposed taxonomy addition not yet covered directly in LL05.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 79-80'
  },
  {
    questionId: 'LL-012',
    primaryTopic: 'Linked Lists',
    conceptIds: ['LL-C15', 'LL-P02'],
    noteIds: ['LL03', 'LL05'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'Reverse each complete K-sized block; reconnect group boundaries and tails; leave final incomplete group unchanged.',
    implementationNote:
      'Prerequisite coverage in LL03/LL05: LL03 covers single-list reversal (LL-C15); LL-P02 (Reverse nodes in K-group) is a proposed taxonomy addition.',
    foundationHint: LINKED_LISTS_FOUNDATION_HINT,
    foundationNoteIds: LINKED_LISTS_FOUNDATION_NOTES,
    sourcePages: 'pp. 81-82'
  },

  // ========================== STACKS (STK-001 .. STK-010) ==========================
  {
    questionId: 'STK-001',
    primaryTopic: 'Stacks',
    conceptIds: [
      'ST-C01', 'ST-C02', 'ST-C03', 'ST-C04', 'ST-C05',
      'ST-C06', 'ST-C07', 'ST-C08', 'ST-C09', 'ST-C10', 'ST-C11'
    ],
    noteIds: ['ST01', 'ST02'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Array-backed bounded stack; TOP index invariant; push/pop/top/empty; detect overflow and underflow.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 83-84'
  },
  {
    questionId: 'STK-002',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C02', 'ST-C03', 'ST-C04', 'ST-C28'],
    noteIds: ['ST01', 'ST05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'LIFO order reverses input; push each character then pop to construct reverse; stack application.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 85-86'
  },
  {
    questionId: 'STK-003',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C02', 'ST-C03', 'ST-C04', 'ST-C20', 'ST-C27'],
    noteIds: ['ST01', 'ST04', 'ST05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Use stack to match bracket types; most recently opened bracket must close first; reject mismatched and leftover open brackets.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 87-88'
  },
  {
    questionId: 'STK-004',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C01', 'ST-P01'],
    noteIds: ['ST01', 'ST05'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'Stack as a cancellation buffer; compare incoming character with top; pop matching adjacent duplicate or push otherwise; cascading removals.',
    implementationNote:
      'Prerequisite coverage in ST01/ST05: ST-P01 (Adjacent duplicate cancellation using stack) is a proposed taxonomy addition.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 89-90'
  },
  {
    questionId: 'STK-005',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C30', 'ST-C32'],
    noteIds: ['ST06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Monotonic decreasing stack of unresolved indices; next strictly warmer day; pop and resolve distances; remaining indices have no answer.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 91-92'
  },
  {
    questionId: 'STK-006',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C31', 'ST-C32'],
    noteIds: ['ST06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Monotonic stack of indices/prices; find previous strictly greater price; pop smaller/equal prices according to span definition; calculate distance.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 93-94'
  },
  {
    questionId: 'STK-007',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C18', 'ST-C23'],
    noteIds: ['ST04'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Postfix/RPN evaluation; push operands; on operator pop right then left operand; apply operation and push result; integer division semantics.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 95-96'
  },
  {
    questionId: 'STK-008',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C02', 'ST-C03', 'ST-C04', 'ST-C05', 'ST-C33'],
    noteIds: ['ST01', 'ST05', 'ST06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Augment stack with minimum tracking; preserve previous minimum across pushes/pops; all operations O(1).',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 97-98'
  },
  {
    questionId: 'STK-009',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-C32', 'ST-C34'],
    noteIds: ['ST06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Monotonic increasing stack; nearest smaller boundaries; compute width x height for each bar; handle equal heights and sentinel flush.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 99-100'
  },
  {
    questionId: 'STK-010',
    primaryTopic: 'Stacks',
    conceptIds: ['ST-P02'],
    noteIds: ['ST06'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'Monotonic decreasing stack identifies basin boundaries and water depth (two-pointer approach in A06 AR-C28 is also valid).',
    implementationNote:
      'Prerequisite coverage in ST06 (and A06 AR-C28): ST-P02 (Trapping rainwater using monotonic stack) is a proposed stack-module taxonomy addition.',
    foundationHint: STACKS_FOUNDATION_HINT,
    foundationNoteIds: STACKS_FOUNDATION_NOTES,
    sourcePages: 'pp. 101-102'
  },

  // ========================== QUEUES & DEQUES (QUE-001 .. QUE-010) ==========================
  {
    questionId: 'QUE-001',
    primaryTopic: 'Queues & Deques',
    conceptIds: [
      'QU-C01', 'QU-C02', 'QU-C03', 'QU-C04', 'QU-C05', 'QU-C06',
      'QU-C07', 'QU-C08', 'QU-C09', 'QU-C10', 'QU-C18', 'QU-C19'
    ],
    noteIds: ['Q01', 'Q02', 'Q04'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Fixed-capacity circular FIFO buffer; front/rear index wrap-around with modulo; distinguish empty/full states and overflow/underflow.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 103-104'
  },
  {
    questionId: 'QUE-002',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C01', 'QU-C02', 'QU-C24'],
    noteIds: ['Q01', 'Q05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'FIFO service simulation; track current service completion time and each customer waiting time; queueing/scheduling model.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 105-106'
  },
  {
    questionId: 'QUE-003',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C02', 'QU-C03', 'QU-C04', 'QU-C28'],
    noteIds: ['Q01', 'Q06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Implement FIFO using two LIFO stacks; lazy transfer from input to output stack; amortized O(1) operations.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 107-108'
  },
  {
    questionId: 'QUE-004',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C02', 'QU-C03', 'QU-C04', 'QU-C29'],
    noteIds: ['Q01', 'Q06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Implement LIFO using one FIFO queue; rotate older elements behind newly enqueued element after push.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 109-110'
  },
  {
    questionId: 'QUE-005',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C02', 'QU-C04', 'QU-C31'],
    noteIds: ['Q01', 'Q06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Queue stores candidate character indices/values in arrival order; frequency table removes repeated candidates from front; report first unique so far.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 111-112'
  },
  {
    questionId: 'QUE-006',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C18', 'QU-C19', 'QU-C20'],
    noteIds: ['Q04'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Circular deque; insertion/removal at both ends; front/rear wrap-around; capacity and empty/full invariants.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 113-114'
  },
  {
    questionId: 'QUE-007',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C02', 'QU-C03', 'QU-C26'],
    noteIds: ['Q01', 'Q05'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Breadth-first generation of binary strings; dequeue in FIFO order; append 0 and 1 children; output level-order sequence.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 115-116'
  },
  {
    questionId: 'QUE-008',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C20', 'QU-C30'],
    noteIds: ['Q04', 'Q06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Monotonic decreasing deque of indices; remove expired indices from front and dominated values from back; front is each window maximum.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 117-118'
  },
  {
    questionId: 'QUE-009',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C32'],
    noteIds: ['Q05', 'Q06'],
    coverageStatus: 'MAPPED_TO_EXISTING_NOTES',
    rationale:
      'Circular tour feasibility; cumulative gas-cost surplus; reset candidate start when running tank becomes negative; global total determines whether any solution exists.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 119-120'
  },
  {
    questionId: 'QUE-010',
    primaryTopic: 'Queues & Deques',
    conceptIds: ['QU-C02', 'QU-P01'],
    noteIds: ['Q01', 'Q06'],
    coverageStatus: 'TAXONOMY_NOTE_GAP',
    rationale:
      'FIFO queue of indices of negative elements; expire indices outside current window; front gives first negative in each window.',
    implementationNote:
      'Prerequisite coverage in Q01/Q06: Q06 covers sliding-window deque patterns; QU-P01 (First negative integer in each sliding window) is a proposed taxonomy addition.',
    foundationHint: QUEUES_FOUNDATION_HINT,
    foundationNoteIds: QUEUES_FOUNDATION_NOTES,
    sourcePages: 'pp. 121-122'
  }
];

export const PROBLEM_CONCEPT_MAP: Record<string, ProblemConceptMapping> = Object.fromEntries(
  MAPPINGS_LIST.map((m) => [m.questionId, m])
);

export const getProblemMapping = (questionId: string): ProblemConceptMapping | undefined =>
  PROBLEM_CONCEPT_MAP[questionId];

export const getConceptInfo = (conceptId: string): ConceptDefinition | undefined =>
  CONCEPT_TAXONOMY[conceptId];

export const getProblemsForNote = (noteId: string): ProblemConceptMapping[] =>
  MAPPINGS_LIST.filter((m) => m.noteIds.includes(noteId));

export const getProblemsForConcept = (conceptId: string): ProblemConceptMapping[] =>
  MAPPINGS_LIST.filter((m) => m.conceptIds.includes(conceptId));

export const getDistinctMappedNoteIds = (): string[] => {
  const ordered = [
    'A01', 'A02', 'A03', 'A04', 'A05', 'A06',
    'LL01', 'LL02', 'LL03', 'LL04', 'LL05',
    'ST01', 'ST02', 'ST03', 'ST04', 'ST05', 'ST06',
    'Q01', 'Q02', 'Q03', 'Q04', 'Q05', 'Q06'
  ];
  const present = new Set<string>();
  MAPPINGS_LIST.forEach((m) => m.noteIds.forEach((n) => present.add(n)));
  return ordered.filter((id) => present.has(id));
};
