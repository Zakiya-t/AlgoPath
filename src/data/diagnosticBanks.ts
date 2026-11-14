// TraceON Comprehensive Multi-Tier Diagnostic Banks
// Tier 1: Basic (Foundation Check - 30 MCQ + 2 Coding)
// Tier 2: Intermediate (Data Structures Core - 30 MCQ + 2 Coding)
// Tier 3: Advanced (Algorithmic Mastery - 30 MCQ + 2 Coding)

import type { DiagnosticBank, DiagnosticQuestion, DiagnosticCodingTask } from './basicDiagnosticBank';
import { BASIC_DIAGNOSTIC_BANK } from './basicDiagnosticBank';

export { BASIC_DIAGNOSTIC_BANK };
export type { DiagnosticBank, DiagnosticQuestion, DiagnosticCodingTask };

export const INTERMEDIATE_DIAGNOSTIC_BANK: DiagnosticBank = {
  bank_id: "traceon_intermediate_v1",
  version: "1.0.0",
  title: "TraceON Intermediate Potential Check: Core Data Structures",
  language: "C++17",
  total_items: 32,
  time_limit_minutes: 60,
  rubric: {
    passing_score: 70,
    tier_thresholds: {
      basic: 0,
      intermediate: 60,
      advanced: 85
    }
  },
  concepts: ["pointers", "dynamic_memory", "linked_lists", "stacks", "queues", "two_pointers", "sliding_window", "recursion"],
  questions: [
  {
    "id": "INT-001",
    "section": "1",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "pointers",
      "dereferencing",
      "memory"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is printed by this C++ pointer reassignment snippet?",
    "code": [
      "#include <iostream>",
      "int main() {",
      "    int a = 10, b = 20;",
      "    int *p = &a;",
      "    *p = 30;",
      "    p = &b;",
      "    *p += 5;",
      "    std::cout << a << \" \" << b;",
      "    return 0;",
      "}"
    ],
    "expected_output": "30 25",
    "options": [
      {
        "id": "A",
        "text": "30 25",
        "misconception": null
      },
      {
        "id": "B",
        "text": "10 25",
        "misconception": "Believes *p = 30 does not modify variable a directly"
      },
      {
        "id": "C",
        "text": "30 20",
        "misconception": "Confuses pointer address reassignment with value assignment"
      },
      {
        "id": "D",
        "text": "10 20",
        "misconception": "Believes pointer dereference creates a local copy"
      }
    ],
    "answer": "A",
    "explanation": "*p = 30 modifies a, so a becomes 30. Then p is redirected to b (&b), and *p += 5 increments b from 20 to 25. Thus output is '30 25'."
  },
  {
    "id": "INT-002",
    "section": "1",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "pointer_arithmetic",
      "arrays",
      "decay"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the printed value of the expression *(arr + 3)?",
    "code": [
      "#include <iostream>",
      "int main() {",
      "    int arr[] = {12, 24, 36, 48, 60};",
      "    int *ptr = arr;",
      "    std::cout << *(ptr + 3) << \" \" << *ptr + 3;",
      "    return 0;",
      "}"
    ],
    "expected_output": "48 15",
    "options": [
      {
        "id": "A",
        "text": "48 15",
        "misconception": null
      },
      {
        "id": "B",
        "text": "48 48",
        "misconception": "Confuses *(ptr + 3) with *ptr + 3 operator precedence"
      },
      {
        "id": "C",
        "text": "36 15",
        "misconception": "Assumes pointer addition uses 1-based indexing"
      },
      {
        "id": "D",
        "text": "60 15",
        "misconception": "Assumes ptr + 3 advances by 3 elements past index 1"
      }
    ],
    "answer": "A",
    "explanation": "*(ptr + 3) dereferences the element at index 3 (48). *ptr + 3 dereferences arr[0] (12) and adds 3 (15). Output is '48 15'."
  },
  {
    "id": "INT-003",
    "section": "1",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "const_correctness",
      "pointers"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In C++, which of the following declarations describes a pointer whose target value cannot be modified through this pointer, but the pointer itself can point to another address?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "const int* ptr;",
        "misconception": null
      },
      {
        "id": "B",
        "text": "int* const ptr = &x;",
        "misconception": "Confuses const pointer (pointer is const) with pointer to const"
      },
      {
        "id": "C",
        "text": "const int* const ptr = &x;",
        "misconception": "Chooses pointer where both address and value are immutable"
      },
      {
        "id": "D",
        "text": "int const* const ptr;",
        "misconception": "Believes both address and value must be locked"
      }
    ],
    "answer": "A",
    "explanation": "const int* ptr (or int const* ptr) means pointer to a const int: the value *ptr is read-only, but ptr can be reassigned to point elsewhere."
  },
  {
    "id": "INT-004",
    "section": "1",
    "format": "find_bug",
    "difficulty": 3,
    "concepts": [
      "dangling_pointer",
      "dynamic_memory"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.3,
      "debugging": 0.5,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What critical runtime bug exists in this C++ snippet?",
    "code": [
      "int* createArray() {",
      "    int localBuffer[5] = {1, 2, 3, 4, 5};",
      "    return localBuffer;",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "Returns address of a stack-allocated local array that is destroyed on function exit (dangling pointer)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Memory leak because localBuffer was not explicitly freed with delete[]",
        "misconception": "Believes stack memory requires explicit delete"
      },
      {
        "id": "C",
        "text": "Compilation error because arrays cannot decay into pointers",
        "misconception": "Believes array-to-pointer decay is disallowed in return statements"
      },
      {
        "id": "D",
        "text": "Buffer overflow because localBuffer size is fixed at 5",
        "misconception": "Confuses lifetime invalidation with size bounds violations"
      }
    ],
    "answer": "A",
    "explanation": "localBuffer is allocated on the stack frame of createArray. When the function returns, that stack frame is popped and invalidated, causing undefined behavior (dangling pointer)."
  },
  {
    "id": "INT-005",
    "section": "2",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "dynamic_memory",
      "heap",
      "new_delete"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "When memory is allocated with 'new int[100]', which operator must be used to deallocate it properly to avoid undefined behavior and resource leaks?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "delete[]",
        "misconception": null
      },
      {
        "id": "B",
        "text": "delete",
        "misconception": "Believes scalar delete can be used for array allocations"
      },
      {
        "id": "C",
        "text": "free()",
        "misconception": "Mixes C malloc/free with C++ new/delete"
      },
      {
        "id": "D",
        "text": "destruct()",
        "misconception": "Invents non-existent deallocation operator"
      }
    ],
    "answer": "A",
    "explanation": "Array allocations created with 'new T[N]' must be released with 'delete[] ptr'. Using scalar 'delete' leads to undefined behavior."
  },
  {
    "id": "INT-006",
    "section": "2",
    "format": "find_bug",
    "difficulty": 3,
    "concepts": [
      "memory_leak",
      "heap",
      "loop_allocation"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.3,
      "debugging": 0.5,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Identify the defect in this loop processing dynamically allocated integers:",
    "code": [
      "void processData(int n) {",
      "    int* p = nullptr;",
      "    for (int i = 0; i < n; ++i) {",
      "        p = new int[100];",
      "        p[0] = i;",
      "    }",
      "    delete[] p;",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "Memory leak: Each iteration overwrites pointer p with a new heap allocation, leaving (n - 1) arrays orphaned",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Double-free error because delete[] is called on pointer p",
        "misconception": "Confuses re-allocation overwrite with double-free"
      },
      {
        "id": "C",
        "text": "Null pointer dereference because p was initialized to nullptr",
        "misconception": "Fails to see p is allocated inside the loop before dereference"
      },
      {
        "id": "D",
        "text": "Stack overflow because 100 ints are allocated in each step",
        "misconception": "Confuses heap allocations with stack frame usage"
      }
    ],
    "answer": "A",
    "explanation": "In each iteration, 'p = new int[100]' reassigns p without deallocating the previously allocated 100 ints. Only the last array is freed, leaking (n - 1) arrays."
  },
  {
    "id": "INT-007",
    "section": "3",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "linked_list",
      "nodes",
      "nullptr"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In a singly linked list, what constitutes the correct terminating condition when traversing from head to end?",
    "code": [
      "struct Node { int val; Node* next; };",
      "Node* curr = head;",
      "while (/* Condition */) {",
      "    curr = curr->next;",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "curr != nullptr",
        "misconception": null
      },
      {
        "id": "B",
        "text": "curr->next != nullptr (which misses visiting the last node)",
        "misconception": "Stops one node early before processing the tail node"
      },
      {
        "id": "C",
        "text": "curr->val != 0",
        "misconception": "Confuses sentinel integer values with null pointer termination"
      },
      {
        "id": "D",
        "text": "curr == head",
        "misconception": "Applies circular linked list condition to linear singly linked list"
      }
    ],
    "answer": "A",
    "explanation": "To visit every node in a singly linked list, the loop runs while curr != nullptr. Using curr->next != nullptr terminates while pointing to the last node."
  },
  {
    "id": "INT-008",
    "section": "3",
    "format": "predict_output",
    "difficulty": 3,
    "concepts": [
      "linked_list",
      "insertion",
      "head_pointer"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the sequence of elements in the linked list after executing these prepends?",
    "code": [
      "#include <iostream>",
      "struct Node { int val; Node* next; Node(int v, Node* n = nullptr) : val(v), next(n) {} };",
      "int main() {",
      "    Node* head = nullptr;",
      "    head = new Node(10, head);",
      "    head = new Node(20, head);",
      "    head = new Node(30, head);",
      "    for (Node* cur = head; cur; cur = cur->next) std::cout << cur->val << \" \";",
      "    return 0;",
      "}"
    ],
    "expected_output": "30 20 10",
    "options": [
      {
        "id": "A",
        "text": "30 20 10",
        "misconception": null
      },
      {
        "id": "B",
        "text": "10 20 30",
        "misconception": "Assumes prepend maintains insertion order instead of reversing order"
      },
      {
        "id": "C",
        "text": "20 30 10",
        "misconception": "Loses track of pointer reassignment sequence"
      },
      {
        "id": "D",
        "text": "30 10 20",
        "misconception": "Assumes new node points to previous head's next"
      }
    ],
    "answer": "A",
    "explanation": "Each prepend places the new node before current head. 10 -> (20, 10) -> (30, 20, 10). Output is '30 20 10 '."
  },
  {
    "id": "INT-009",
    "section": "3",
    "format": "find_bug",
    "difficulty": 3,
    "concepts": [
      "linked_list",
      "deletion",
      "memory_leak"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.3,
      "debugging": 0.5,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What bug occurs when deleting the head node in this C++ function?",
    "code": [
      "void deleteHead(Node*& head) {",
      "    head = head->next;",
      "    delete head;",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "Deletes the second node instead of the original head, leaking the original head's memory",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Compilation error because head is passed by reference",
        "misconception": "Believes passing pointers by reference is invalid in C++"
      },
      {
        "id": "C",
        "text": "Null pointer exception on every list of size > 1",
        "misconception": "Fails to see head->next is valid when size >= 2"
      },
      {
        "id": "D",
        "text": "Stack overflow due to recursive deallocation",
        "misconception": "Confuses pointer reassignment with recursion"
      }
    ],
    "answer": "A",
    "explanation": "Reassigning head to head->next before deleting advances the pointer. Calling delete head then deletes the second node, leaving the original head leaked."
  },
  {
    "id": "INT-010",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "cycle_detection",
      "floyd_algorithm",
      "two_pointers"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In Floyd's Cycle-Finding Algorithm (Tortoise and Hare), how do the slow and fast pointers advance?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Slow advances by 1 node; Fast advances by 2 nodes per step",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Slow advances by 1 node; Fast advances by 3 nodes per step",
        "misconception": "Believes fast pointer must move at 3x speed"
      },
      {
        "id": "C",
        "text": "Slow stays at head; Fast traverses until it circles back",
        "misconception": "Confuses two-pointer cycle check with nested traversal"
      },
      {
        "id": "D",
        "text": "Slow moves from head; Fast moves backward from tail",
        "misconception": "Assumes linked list is doubly linked with tail pointer"
      }
    ],
    "answer": "A",
    "explanation": "Floyd's algorithm uses slow moving 1 step and fast moving 2 steps. If a cycle exists, the relative speed difference of 1 node/step guarantees they will meet in O(N) steps."
  },
  {
    "id": "INT-011",
    "section": "3",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "linked_list",
      "middle_node",
      "two_pointers"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "To find the middle of a singly linked list in a single pass without knowing its length, what technique is optimal?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Two pointers where slow moves 1 step and fast moves 2 steps until fast reaches end",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Count total nodes in first pass, then traverse N/2 steps in second pass (requires 2 passes)",
        "misconception": "Misses the single-pass requirement"
      },
      {
        "id": "C",
        "text": "Copy all node values to an auxiliary vector and access v[v.size()/2] (uses O(N) extra memory)",
        "misconception": "Violates O(1) auxiliary space requirement"
      },
      {
        "id": "D",
        "text": "Store pointers in a hash table keyed by index",
        "misconception": "Uses unnecessary O(N) hashing overhead"
      }
    ],
    "answer": "A",
    "explanation": "When fast pointer (moving at 2x) reaches the end or null, the slow pointer (moving at 1x) will be exactly at the middle node in O(N) time and O(1) space."
  },
  {
    "id": "INT-012",
    "section": "3",
    "format": "predict_output",
    "difficulty": 3,
    "concepts": [
      "linked_list",
      "reversal",
      "pointer_swap"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Which pointer assignment correctly captures the next node before breaking the forward link when reversing a singly linked list?",
    "code": [
      "Node* reverse(Node* head) {",
      "    Node *prev = nullptr, *curr = head, *nxt = nullptr;",
      "    while (curr) {",
      "        /* Line X */",
      "        curr->next = prev;",
      "        prev = curr;",
      "        curr = nxt;",
      "    }",
      "    return prev;",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "nxt = curr->next;",
        "misconception": null
      },
      {
        "id": "B",
        "text": "nxt = prev->next;",
        "misconception": "Dereferences prev which is initially nullptr"
      },
      {
        "id": "C",
        "text": "nxt = curr;",
        "misconception": "Sets nxt to curr, causing an infinite cycle"
      },
      {
        "id": "D",
        "text": "nxt = head->next;",
        "misconception": "Always references original head, breaking traversal"
      }
    ],
    "answer": "A",
    "explanation": "Before overwriting curr->next with prev, we must preserve the forward reference: nxt = curr->next. Then curr->next can safely be redirected."
  },
  {
    "id": "INT-013",
    "section": "4",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "stack",
      "lifo",
      "stl"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the printed output of this C++ std::stack sequence?",
    "code": [
      "#include <iostream>",
      "#include <stack>",
      "int main() {",
      "    std::stack<int> s;",
      "    s.push(5);",
      "    s.push(10);",
      "    s.push(15);",
      "    std::cout << s.top() << \" \";",
      "    s.pop();",
      "    s.push(20);",
      "    while (!s.empty()) {",
      "        std::cout << s.top() << \" \";",
      "        s.pop();",
      "    }",
      "    return 0;",
      "}"
    ],
    "expected_output": "15 20 10 5",
    "options": [
      {
        "id": "A",
        "text": "15 20 10 5",
        "misconception": null
      },
      {
        "id": "B",
        "text": "15 10 5 20",
        "misconception": "Confuses LIFO top with FIFO front order"
      },
      {
        "id": "C",
        "text": "5 10 15 20",
        "misconception": "Assumes elements are extracted in insertion order"
      },
      {
        "id": "D",
        "text": "20 15 10 5",
        "misconception": "Overlooks that 15 was already popped before the loop"
      }
    ],
    "answer": "A",
    "explanation": "s.top() is 15 (printed). s.pop() removes 15. Then 20 is pushed. The stack now contains [5, 10, 20]. Popping prints 20, then 10, then 5."
  },
  {
    "id": "INT-014",
    "section": "4",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "stack",
      "parentheses_matching",
      "validation"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "When validating balanced parentheses in string '([{}])', when does the algorithm declare the string INVALID?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "When encountering a closing bracket with an empty stack or mismatched top bracket, or if the stack is non-empty at the end",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Only if total count of '(' equals count of ')'",
        "misconception": "Relies solely on counting, ignoring nesting and order"
      },
      {
        "id": "C",
        "text": "Only when stack has more than 10 elements",
        "misconception": "Invents arbitrary stack capacity limit"
      },
      {
        "id": "D",
        "text": "Whenever an opening bracket immediately follows a closing bracket",
        "misconception": "Believes adjacent patterns like '()[]' are invalid"
      }
    ],
    "answer": "A",
    "explanation": "A string is invalid if: (1) closing bracket encountered when stack is empty, (2) closing bracket does not match stack.top(), or (3) stack remains non-empty after reading all characters."
  },
  {
    "id": "INT-015",
    "section": "4",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "monotonic_stack",
      "next_greater_element"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the time complexity of finding the Next Greater Element for all N array elements using a monotonic stack?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "O(N) because each element is pushed and popped at most once",
        "misconception": null
      },
      {
        "id": "B",
        "text": "O(N^2) because of the inner while loop inside the for loop",
        "misconception": "Analyzes nested loops without amortized accounting"
      },
      {
        "id": "C",
        "text": "O(N log N) due to stack ordering",
        "misconception": "Assumes stack performs comparison-based sorting"
      },
      {
        "id": "D",
        "text": "O(1) auxiliary space and O(N) time",
        "misconception": "Ignores the O(N) memory consumed by the stack"
      }
    ],
    "answer": "A",
    "explanation": "Although the inner while loop pops elements, each element enters the stack once and leaves at most once. The total amortized operations are 2N, giving O(N) time."
  },
  {
    "id": "INT-016",
    "section": "4",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "queue",
      "fifo",
      "stl"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the printed output of this C++ std::queue sequence?",
    "code": [
      "#include <iostream>",
      "#include <queue>",
      "int main() {",
      "    std::queue<int> q;",
      "    q.push(100);",
      "    q.push(200);",
      "    std::cout << q.front() << \" \";",
      "    q.pop();",
      "    q.push(300);",
      "    std::cout << q.front() << \" \" << q.back();",
      "    return 0;",
      "}"
    ],
    "expected_output": "100 200 300",
    "options": [
      {
        "id": "A",
        "text": "100 200 300",
        "misconception": null
      },
      {
        "id": "B",
        "text": "100 300 200",
        "misconception": "Swaps front and back values"
      },
      {
        "id": "C",
        "text": "200 200 300",
        "misconception": "Assumes front advanced before the first print"
      },
      {
        "id": "D",
        "text": "100 100 300",
        "misconception": "Assumes pop did not remove 100"
      }
    ],
    "answer": "A",
    "explanation": "q.front() is 100. q.pop() removes 100. Then 300 is pushed. Queue is [200, 300]. q.front() is 200, q.back() is 300. Output is '100 200 300'."
  },
  {
    "id": "INT-017",
    "section": "4",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "circular_queue",
      "modulo_arithmetic"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In an array of capacity C implementing a circular queue with front and rear pointers, which formula detects if the queue is full (assuming one slot is left empty to distinguish full from empty)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "(rear + 1) % C == front",
        "misconception": null
      },
      {
        "id": "B",
        "text": "rear == front",
        "misconception": "Confuses full condition with empty condition"
      },
      {
        "id": "C",
        "text": "rear == C - 1",
        "misconception": "Applies linear queue condition without circular wraparound"
      },
      {
        "id": "D",
        "text": "(front + 1) % C == rear",
        "misconception": "Reverses the roles of front and rear"
      }
    ],
    "answer": "A",
    "explanation": "When circular queue reserves one empty slot, the full condition is (rear + 1) % C == front. If rear == front, the queue is empty."
  },
  {
    "id": "INT-018",
    "section": "5",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "two_pointers",
      "sorted_array",
      "two_sum"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Given a sorted array of size N, why does the two-pointer approach find two numbers summing to target in O(N) time instead of O(N^2)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Because if sum < target we increment left, and if sum > target we decrement right, eliminating an entire row/column of candidates in each step",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because it uses binary search inside the loop",
        "misconception": "Confuses two-pointer linear scan with binary search"
      },
      {
        "id": "C",
        "text": "Because it uses hash table lookups in O(1) space",
        "misconception": "Conflates hash-based Two Sum with two-pointer sorted array algorithm"
      },
      {
        "id": "D",
        "text": "Because the array must be sorted in O(1) time first",
        "misconception": "Assumes sorting takes O(1) time"
      }
    ],
    "answer": "A",
    "explanation": "On a sorted array, if arr[left] + arr[right] > target, no element paired with arr[right] can reach target, so right must decrement. Each step eliminates a candidate, taking at most N steps."
  },
  {
    "id": "INT-019",
    "section": "5",
    "format": "predict_output",
    "difficulty": 3,
    "concepts": [
      "two_pointers",
      "in_place_removal",
      "duplicates"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the return value of removeDuplicates on this sorted vector?",
    "code": [
      "#include <iostream>",
      "#include <vector>",
      "int removeDuplicates(std::vector<int>& nums) {",
      "    if (nums.empty()) return 0;",
      "    int k = 1;",
      "    for (size_t i = 1; i < nums.size(); ++i) {",
      "        if (nums[i] != nums[i - 1]) {",
      "            nums[k++] = nums[i];",
      "        }",
      "    }",
      "    return k;",
      "}",
      "int main() {",
      "    std::vector<int> v = {1, 1, 2, 2, 2, 3, 4, 4};",
      "    std::cout << removeDuplicates(v);",
      "    return 0;",
      "}"
    ],
    "expected_output": "4",
    "options": [
      {
        "id": "A",
        "text": "4",
        "misconception": null
      },
      {
        "id": "B",
        "text": "8",
        "misconception": "Returns original array length instead of distinct count"
      },
      {
        "id": "C",
        "text": "3",
        "misconception": "Misses counting the first distinct element"
      },
      {
        "id": "D",
        "text": "5",
        "misconception": "Double counts an edge boundary"
      }
    ],
    "answer": "A",
    "explanation": "Distinct elements in {1, 1, 2, 2, 2, 3, 4, 4} are {1, 2, 3, 4}. The function compacts them into the first 4 indices and returns k = 4."
  },
  {
    "id": "INT-020",
    "section": "5",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "sliding_window",
      "fixed_window",
      "subarray_sum"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "When updating the sum of a sliding window of fixed size K as it moves one step to the right, how is the new sum calculated in O(1) time?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "new_sum = old_sum - arr[left_out] + arr[right_in]",
        "misconception": null
      },
      {
        "id": "B",
        "text": "new_sum = old_sum + arr[right_in] (without subtracting arr[left_out])",
        "misconception": "Forgets to subtract the outgoing element, causing window to grow"
      },
      {
        "id": "C",
        "text": "Sum all K elements from scratch using a for loop",
        "misconception": "Reverts to O(K) brute force recomputation"
      },
      {
        "id": "D",
        "text": "new_sum = arr[left_out] * arr[right_in]",
        "misconception": "Applies multiplication instead of addition"
      }
    ],
    "answer": "A",
    "explanation": "Sliding window avoids recomputing the sum: simply subtract the element exiting the window on the left and add the new element entering on the right in O(1) time."
  },
  {
    "id": "INT-021",
    "section": "5",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "prefix_sum",
      "range_query"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Given a 1-indexed prefix sum array pref where pref[i] = arr[1] + ... + arr[i], what is the formula for the sum of elements from index L to R (inclusive)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "pref[R] - pref[L - 1]",
        "misconception": null
      },
      {
        "id": "B",
        "text": "pref[R] - pref[L]",
        "misconception": "Subtracts arr[L], incorrectly excluding index L from the sum"
      },
      {
        "id": "C",
        "text": "pref[R + 1] - pref[L]",
        "misconception": "Applies off-by-one error to upper bound"
      },
      {
        "id": "D",
        "text": "pref[R] + pref[L - 1]",
        "misconception": "Adds prefix sums instead of subtracting"
      }
    ],
    "answer": "A",
    "explanation": "The sum in range [L, R] is (arr[1]+...+arr[R]) - (arr[1]+...+arr[L-1]) = pref[R] - pref[L - 1]."
  },
  {
    "id": "INT-022",
    "section": "6",
    "format": "predict_output",
    "difficulty": 3,
    "concepts": [
      "recursion",
      "call_stack",
      "unwinding"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the exact output of this recursive function call f(3)?",
    "code": [
      "#include <iostream>",
      "void f(int n) {",
      "    if (n <= 0) return;",
      "    std::cout << n << \" \";",
      "    f(n - 1);",
      "    std::cout << n << \" \";",
      "}",
      "int main() {",
      "    f(3);",
      "    return 0;",
      "}"
    ],
    "expected_output": "3 2 1 1 2 3",
    "options": [
      {
        "id": "A",
        "text": "3 2 1 1 2 3",
        "misconception": null
      },
      {
        "id": "B",
        "text": "3 2 1 3 2 1",
        "misconception": "Fails to trace stack unwinding (LIFO return order)"
      },
      {
        "id": "C",
        "text": "3 2 1",
        "misconception": "Overlooks the print statement that executes after recursive call returns"
      },
      {
        "id": "D",
        "text": "1 2 3 3 2 1",
        "misconception": "Inverts the pre-recursive print order"
      }
    ],
    "answer": "A",
    "explanation": "f(3) prints 3, calls f(2). f(2) prints 2, calls f(1). f(1) prints 1, calls f(0) which returns. Then f(1) prints 1, f(2) prints 2, f(3) prints 3. Total output: '3 2 1 1 2 3 '."
  },
  {
    "id": "INT-023",
    "section": "6",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "recursion",
      "call_stack_overflow"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What causes a Stack Overflow runtime crash in recursive C++ functions?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Missing or unreachable base case causing infinite call frame allocation that exhausts stack memory",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Allocating too much memory on the heap with 'new'",
        "misconception": "Confuses heap exhaustion (std::bad_alloc) with stack overflow"
      },
      {
        "id": "C",
        "text": "Returning a reference to a global variable",
        "misconception": "Believes global references cause stack exhaustion"
      },
      {
        "id": "D",
        "text": "Passing parameters by const reference",
        "misconception": "Const references optimize stack frame size"
      }
    ],
    "answer": "A",
    "explanation": "Every recursive call allocates a stack frame (return address, local variables). Without a valid base case, frames accumulate until the operating system's thread stack limit is exceeded, triggering stack overflow."
  },
  {
    "id": "INT-024",
    "section": "6",
    "format": "find_bug",
    "difficulty": 3,
    "concepts": [
      "recursion",
      "fibonacci",
      "exponential_complexity"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.2,
      "debugging": 0.3,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Why does this naive recursive Fibonacci function fail for N = 50?",
    "code": [
      "long long fib(int n) {",
      "    if (n <= 1) return n;",
      "    return fib(n - 1) + fib(n - 2);",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "Time complexity is O(2^N) due to redundant overlapping subproblems, making 2^50 operations infeasible without memoization",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Integer overflow because long long cannot hold Fib(50)",
        "misconception": "Fib(50) = 12586269025 which easily fits in 64-bit signed integer (max ~9*10^18)"
      },
      {
        "id": "C",
        "text": "Stack overflow because recursion depth is 2^50",
        "misconception": "Recursion depth is only O(N) = 50 frames; problem is time complexity"
      },
      {
        "id": "D",
        "text": "Incorrect base case for n = 0",
        "misconception": "fib(0)=0 and fib(1)=1 are correct base cases"
      }
    ],
    "answer": "A",
    "explanation": "The recursion tree has O(2^N) nodes because subproblems like fib(n-2) are recomputed exponentially many times. For N=50, 2^50 ~ 10^15 ops takes weeks to complete without DP."
  },
  {
    "id": "INT-025",
    "section": "1",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "pass_by_reference",
      "vectors",
      "mutation"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the final size of vector v after calling modifyVector?",
    "code": [
      "#include <iostream>",
      "#include <vector>",
      "void modifyVector(std::vector<int> v) {",
      "    v.push_back(99);",
      "}",
      "int main() {",
      "    std::vector<int> vec = {1, 2, 3};",
      "    modifyVector(vec);",
      "    std::cout << vec.size();",
      "    return 0;",
      "}"
    ],
    "expected_output": "3",
    "options": [
      {
        "id": "A",
        "text": "3",
        "misconception": null
      },
      {
        "id": "B",
        "text": "4",
        "misconception": "Believes std::vector is passed by reference by default like Java/Python arrays"
      },
      {
        "id": "C",
        "text": "1",
        "misconception": "Believes vector was reset"
      },
      {
        "id": "D",
        "text": "0",
        "misconception": "Believes parameter goes out of scope and clears original"
      }
    ],
    "answer": "A",
    "explanation": "In C++, std::vector is passed by value unless & is explicitly specified. modifyVector receives a deep copy; modifying the copy does not alter vec in main. Size remains 3."
  },
  {
    "id": "INT-026",
    "section": "2",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "vector",
      "reserve_vs_resize"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the critical difference between std::vector::reserve(100) and std::vector::resize(100)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "reserve(100) allocates capacity without creating elements (size = 0); resize(100) changes size to 100 and default-constructs 100 elements",
        "misconception": null
      },
      {
        "id": "B",
        "text": "reserve(100) changes size to 100; resize(100) only allocates memory",
        "misconception": "Inverts the roles of reserve and resize"
      },
      {
        "id": "C",
        "text": "Both do the exact same thing; reserve is just an alias",
        "misconception": "Believes reserve and resize are interchangeable"
      },
      {
        "id": "D",
        "text": "resize works on stack; reserve works on heap",
        "misconception": "Both vector operations allocate memory on the heap"
      }
    ],
    "answer": "A",
    "explanation": "reserve(N) only grows capacity to prevent future reallocations, leaving size unchanged. resize(N) actually modifies size, constructing or destroying elements."
  },
  {
    "id": "INT-027",
    "section": "5",
    "format": "find_bug",
    "difficulty": 3,
    "concepts": [
      "binary_search",
      "integer_overflow",
      "mid_calculation"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.3,
      "debugging": 0.5,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Why is 'int mid = (low + high) / 2;' considered a potential bug in binary search?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "When low + high exceeds 2^31 - 1, signed integer overflow occurs resulting in a negative mid value",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because it rounds down instead of rounding up",
        "misconception": "Integer division floor is standard in binary search and not an overflow bug"
      },
      {
        "id": "C",
        "text": "Because mid can never reach high",
        "misconception": "Confuses search range reduction with overflow"
      },
      {
        "id": "D",
        "text": "Because division by 2 is an invalid pointer arithmetic operator",
        "misconception": "low and high are integer indices, not pointers"
      }
    ],
    "answer": "A",
    "explanation": "If low + high > INT_MAX, the sum overflows into a negative value, causing index out of bounds. The safe formula is 'low + (high - low) / 2'."
  },
  {
    "id": "INT-028",
    "section": "5",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "binary_search",
      "lower_bound",
      "upper_bound"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In C++ STL, given sorted vector {10, 20, 20, 20, 30}, what do std::lower_bound and std::upper_bound return for value 20?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "lower_bound returns iterator to first 20 (index 1); upper_bound returns iterator to first element > 20, which is 30 (index 4)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "lower_bound returns index 1; upper_bound returns index 3 (the last 20)",
        "misconception": "Believes upper_bound points to the last equal element rather than first strictly greater"
      },
      {
        "id": "C",
        "text": "Both return iterator to index 1",
        "misconception": "Believes lower_bound and upper_bound are identical"
      },
      {
        "id": "D",
        "text": "lower_bound returns index 0; upper_bound returns index 4",
        "misconception": "Confuses bounds with preceding and succeeding indices"
      }
    ],
    "answer": "A",
    "explanation": "lower_bound returns the first position where val could be inserted without violating order (first element >= val). upper_bound returns the first element strictly > val."
  },
  {
    "id": "INT-029",
    "section": "2",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "raii",
      "destructors",
      "resource_management"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the core guarantee of the RAII (Resource Acquisition Is Initialization) pattern in modern C++?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Resources bound to stack objects are automatically released by the destructor when execution leaves the enclosing scope, even if an exception is thrown",
        "misconception": null
      },
      {
        "id": "B",
        "text": "All heap allocations are automatically garbage-collected at regular time intervals",
        "misconception": "Confuses RAII deterministic scope destruction with JVM garbage collection"
      },
      {
        "id": "C",
        "text": "Pointers never become null in C++",
        "misconception": "Believes RAII prevents nullptr assignments"
      },
      {
        "id": "D",
        "text": "Code executes twice as fast by avoiding destructor calls",
        "misconception": "Destructors execute at scope exit; RAII is for resource safety, not avoiding destructors"
      }
    ],
    "answer": "A",
    "explanation": "RAII ties resource lifetimes (heap memory, file handles, mutexes) to object lifetimes. When the stack unwinds or scope exits, destructors run automatically, guaranteeing zero resource leaks."
  },
  {
    "id": "INT-030",
    "section": "1",
    "format": "predict_output",
    "difficulty": 3,
    "concepts": [
      "fast_io",
      "cin_cout",
      "sync_with_stdio"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In competitive C++ programming, why is 'std::cin.tie(nullptr);' used alongside 'std::ios_base::sync_with_stdio(false);'?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "It unties std::cin from std::cout, preventing automatic flushing of std::cout buffer before every input operation",
        "misconception": null
      },
      {
        "id": "B",
        "text": "It enables multi-threading for standard input streams",
        "misconception": "Confuses stream untying with concurrency"
      },
      {
        "id": "C",
        "text": "It forces std::cin to read binary files instead of ASCII text",
        "misconception": "cin remains a formatted text stream"
      },
      {
        "id": "D",
        "text": "It automatically catches runtime exceptions from std::cin",
        "misconception": "Stream ties do not handle exceptions"
      }
    ],
    "answer": "A",
    "explanation": "By default, std::cin is tied to std::cout: any cin read flushes cout. Untying cin prevents costly repeated flushes during high-volume I/O, accelerating execution by 5-10x."
  }
],
  coding_tasks: [
  {
    "id": "INT-C01",
    "title": "Reverse a Singly Linked List In-Place",
    "difficulty": 2,
    "concepts": [
      "linked_list",
      "pointers",
      "in_place"
    ],
    "skills": {
      "knowledge": 0.1,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.2,
      "implementation": 0.3
    },
    "statement": "Given the `head` of a singly linked list, reverse the list in-place and return the new head pointer. You must modify the existing node pointers directly without allocating new nodes.",
    "input_format": "Line 1: An integer N representing number of nodes.\nLine 2: N space-separated integers representing node values.",
    "output_format": "Print the reversed list values space-separated on a single line.",
    "constraints": "0 <= N <= 10^5\n-10^9 <= Node.val <= 10^9\nAuxiliary Space Complexity must be O(1).",
    "starter_code": [
      "struct ListNode {",
      "    int val;",
      "    ListNode *next;",
      "    ListNode(int x) : val(x), next(nullptr) {}",
      "};",
      "",
      "ListNode* reverseList(ListNode* head) {",
      "    // TODO: Reverse list in O(N) time and O(1) space",
      "    return nullptr;",
      "}"
    ],
    "reference_solution": [
      "ListNode* reverseList(ListNode* head) {",
      "    ListNode* prev = nullptr;",
      "    ListNode* curr = head;",
      "    while (curr != nullptr) {",
      "        ListNode* nextTemp = curr->next;",
      "        curr->next = prev;",
      "        prev = curr;",
      "        curr = nextTemp;",
      "    }",
      "    return prev;",
      "}"
    ],
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "tests": [
      {
        "category": "standard",
        "input": "5\n1 2 3 4 5",
        "expected": "5 4 3 2 1"
      },
      {
        "category": "single_node",
        "input": "1\n42",
        "expected": "42"
      },
      {
        "category": "empty_list",
        "input": "0\n",
        "expected": ""
      }
    ],
    "rubric": {
      "correctness": 0.6,
      "edge_cases": 0.2,
      "efficiency": 0.1,
      "code_quality": 0.1
    }
  },
  {
    "id": "INT-C02",
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": 3,
    "concepts": [
      "sliding_window",
      "hash_map",
      "two_pointers"
    ],
    "skills": {
      "knowledge": 0.1,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.2,
      "implementation": 0.3
    },
    "statement": "Given a string `s`, find the length of the longest substring without duplicate characters using a sliding window.",
    "input_format": "A single line containing string s.",
    "output_format": "Print an integer representing the maximum substring length.",
    "constraints": "0 <= s.length <= 10^5\ns consists of standard ASCII characters.\nTarget Time Complexity: O(N).",
    "starter_code": [
      "int lengthOfLongestSubstring(string s) {",
      "    // TODO: Sliding window algorithm",
      "    return 0;",
      "}"
    ],
    "reference_solution": [
      "int lengthOfLongestSubstring(string s) {",
      "    vector<int> lastPos(256, -1);",
      "    int maxLen = 0, left = 0;",
      "    for (int right = 0; right < (int)s.size(); ++right) {",
      "        unsigned char c = s[right];",
      "        if (lastPos[c] >= left) {",
      "            left = lastPos[c] + 1;",
      "        }",
      "        lastPos[c] = right;",
      "        maxLen = max(maxLen, right - left + 1);",
      "    }",
      "    return maxLen;",
      "}"
    ],
    "complexity": {
      "time": "O(N)",
      "space": "O(1) [fixed 256 array]"
    },
    "tests": [
      {
        "category": "standard",
        "input": "abcabcbb",
        "expected": "3"
      },
      {
        "category": "all_identical",
        "input": "bbbbb",
        "expected": "1"
      },
      {
        "category": "mixed_unique",
        "input": "pwwkew",
        "expected": "3"
      }
    ],
    "rubric": {
      "correctness": 0.6,
      "edge_cases": 0.2,
      "efficiency": 0.1,
      "code_quality": 0.1
    }
  }
]
};

export const ADVANCED_DIAGNOSTIC_BANK: DiagnosticBank = {
  bank_id: "traceon_advanced_v1",
  version: "1.0.0",
  title: "TraceON Advanced Potential Check: Non-Linear Structures & Algorithmic Mastery",
  language: "C++17",
  total_items: 32,
  time_limit_minutes: 60,
  rubric: {
    passing_score: 75,
    tier_thresholds: {
      basic: 0,
      intermediate: 50,
      advanced: 75
    }
  },
  concepts: ["binary_search_trees", "avl_trees", "heaps", "priority_queues", "graph_traversal", "topological_sort", "dijkstra", "dynamic_programming", "bit_manipulation"],
  questions: [
  {
    "id": "ADV-001",
    "section": "1",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "binary_search_tree",
      "inorder_traversal"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Which tree traversal of a valid Binary Search Tree (BST) produces keys in strictly ascending sorted order?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Inorder Traversal (Left, Root, Right)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Preorder Traversal (Root, Left, Right)",
        "misconception": "Confuses prefix serialization with sorted output"
      },
      {
        "id": "C",
        "text": "Postorder Traversal (Left, Right, Root)",
        "misconception": "Confuses bottom-up evaluation with sorted output"
      },
      {
        "id": "D",
        "text": "Level-order Traversal (BFS)",
        "misconception": "Believes breadth-first search traverses keys in sorted order"
      }
    ],
    "answer": "A",
    "explanation": "By definition of a BST, all keys in the left subtree are smaller than root, and all in right are greater. Traversing Left -> Root -> Right (Inorder) yields keys in ascending sorted order."
  },
  {
    "id": "ADV-002",
    "section": "1",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "bst_complexity",
      "skewed_trees"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the worst-case time complexity of searching for a key in an unbalanced Binary Search Tree of N nodes?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "O(N) when keys are inserted in sorted order forming a degenerate linked list",
        "misconception": null
      },
      {
        "id": "B",
        "text": "O(log N) in all cases",
        "misconception": "Assumes standard BST is always self-balancing like an AVL or Red-Black tree"
      },
      {
        "id": "C",
        "text": "O(N log N)",
        "misconception": "Confuses tree sorting with single key search"
      },
      {
        "id": "D",
        "text": "O(1)",
        "misconception": "Confuses BST with hash table lookup"
      }
    ],
    "answer": "A",
    "explanation": "If elements are inserted in ascending order (1, 2, 3, ...), each node has only a right child. The tree degenerates into a linear linked list of height N, making search O(N)."
  },
  {
    "id": "ADV-003",
    "section": "1",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "lowest_common_ancestor",
      "bst"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In a BST with distinct values, given nodes p and q with p.val < q.val, when is node curr guaranteed to be their Lowest Common Ancestor (LCA)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "When p.val <= curr.val <= q.val",
        "misconception": null
      },
      {
        "id": "B",
        "text": "When curr.val > q.val (which means both are in the left subtree)",
        "misconception": "Stops search prematurely before descending into left child"
      },
      {
        "id": "C",
        "text": "When curr.val < p.val (which means both are in the right subtree)",
        "misconception": "Stops search prematurely before descending into right child"
      },
      {
        "id": "D",
        "text": "Only when curr is the global root of the tree",
        "misconception": "Believes LCA must always be root"
      }
    ],
    "answer": "A",
    "explanation": "In a BST, if curr.val is between p.val and q.val, p lies in curr's left subtree (or is curr) and q lies in curr's right subtree (or is curr). curr is the split point and hence their LCA."
  },
  {
    "id": "ADV-004",
    "section": "2",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "avl_trees",
      "balance_factor"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In an AVL tree, what are the permissible values for the Balance Factor (BF = height(left) - height(right)) of any node?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "-1, 0, or +1",
        "misconception": null
      },
      {
        "id": "B",
        "text": "0 only",
        "misconception": "Confuses AVL height-balanced tree with perfectly full binary tree"
      },
      {
        "id": "C",
        "text": "-2, -1, 0, +1, or +2",
        "misconception": "Considers unbalanced state as valid"
      },
      {
        "id": "D",
        "text": "Any value <= log(N)",
        "misconception": "Confuses tree height with local node balance factor"
      }
    ],
    "answer": "A",
    "explanation": "The AVL invariant strictly requires that for every node, |height(left) - height(right)| <= 1, meaning BF in {-1, 0, +1}. Any deviation triggers a rotation."
  },
  {
    "id": "ADV-005",
    "section": "2",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "avl_rotations",
      "double_rotation"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Which rotation sequence rebalances an AVL node with balance factor +2 whose left child has balance factor -1 (Left-Right heavy case)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Left rotation on the left child, followed by Right rotation on the parent (LR double rotation)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "A single Right rotation on the parent",
        "misconception": "Applies single rotation meant for Left-Left case (+2, +1)"
      },
      {
        "id": "C",
        "text": "Right rotation on left child, followed by Left rotation on parent",
        "misconception": "Reverses the rotation directions"
      },
      {
        "id": "D",
        "text": "A single Left rotation on the parent",
        "misconception": "Applies rotation meant for Right-Right case"
      }
    ],
    "answer": "A",
    "explanation": "The Left-Right zigzag shape cannot be resolved with a single rotation. First, rotate left on child to transform into Left-Left line shape, then rotate right on parent."
  },
  {
    "id": "ADV-006",
    "section": "2",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "red_black_tree",
      "invariants"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Which of the following is a mandatory invariant of Red-Black Trees?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "If a node is red, both of its children must be black (no two consecutive red nodes)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "The root node must always be red",
        "misconception": "Root must be black in Red-Black trees"
      },
      {
        "id": "C",
        "text": "Every leaf (NIL node) must be colored red",
        "misconception": "NIL leaves must be black"
      },
      {
        "id": "D",
        "text": "All nodes in the left subtree must be black and right red",
        "misconception": "Misunderstands black-height uniformity"
      }
    ],
    "answer": "A",
    "explanation": "Red-Black tree properties: 1. Nodes are red or black; 2. Root is black; 3. NIL leaves are black; 4. No adjacent red nodes (red node has black children); 5. Equal black-height for all paths."
  },
  {
    "id": "ADV-007",
    "section": "2",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "binary_heap",
      "array_indexing"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.2,
      "debugging": 0.1,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In a 0-indexed binary heap array, what are the formulas for parent, left child, and right child of index i?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Parent: (i - 1) / 2, Left: 2*i + 1, Right: 2*i + 2",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Parent: i / 2, Left: 2*i, Right: 2*i + 1",
        "misconception": "Applies 1-based indexing formulas to a 0-indexed array"
      },
      {
        "id": "C",
        "text": "Parent: (i + 1) / 2, Left: 2*i - 1, Right: 2*i",
        "misconception": "Incorrect sign in parent/child index math"
      },
      {
        "id": "D",
        "text": "Parent: i - 1, Left: i + 1, Right: i + 2",
        "misconception": "Confuses binary tree array layout with linear linked list"
      }
    ],
    "answer": "A",
    "explanation": "In 0-indexing, root is 0. Children are 2*0+1=1 and 2*0+2=2. In general: Left = 2i+1, Right = 2i+2, Parent = (i - 1) / 2."
  },
  {
    "id": "ADV-008",
    "section": "2",
    "format": "concept",
    "difficulty": 4,
    "concepts": [
      "heapify",
      "build_heap",
      "complexity"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.1,
      "debugging": 0.1,
      "reasoning": 0.2,
      "implementation": 0.0
    },
    "stem": "Why does building a binary heap bottom-up from an arbitrary array of N elements take O(N) time instead of O(N log N)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Most nodes reside near the leaves with small heights; the mathematical summation sum (N / 2^(h+1)) * h converges to O(N)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because heapify does not perform element comparisons",
        "misconception": "Heapify uses standard comparisons"
      },
      {
        "id": "C",
        "text": "Because it uses hash tables internally",
        "misconception": "Heaps are array-based without hashing"
      },
      {
        "id": "D",
        "text": "Because the array must be pre-sorted before heapifying",
        "misconception": "Pre-sorting takes O(N log N), which defeats the purpose"
      }
    ],
    "answer": "A",
    "explanation": "N/2 nodes are leaves (height 0, 0 swaps), N/4 nodes have height 1 (1 swap), etc. The sum N * sum (h / 2^h) converges to 2N = O(N)."
  },
  {
    "id": "ADV-009",
    "section": "2",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "priority_queue",
      "stl",
      "max_heap"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the printed output of this C++ std::priority_queue snippet?",
    "code": [
      "#include <iostream>",
      "#include <queue>",
      "int main() {",
      "    std::priority_queue<int> pq;",
      "    pq.push(30);",
      "    pq.push(10);",
      "    pq.push(50);",
      "    pq.push(20);",
      "    while (!pq.empty()) {",
      "        std::cout << pq.top() << \" \";",
      "        pq.pop();",
      "    }",
      "    return 0;",
      "}"
    ],
    "expected_output": "50 30 20 10",
    "options": [
      {
        "id": "A",
        "text": "50 30 20 10",
        "misconception": null
      },
      {
        "id": "B",
        "text": "10 20 30 50",
        "misconception": "Assumes std::priority_queue defaults to min-heap rather than max-heap"
      },
      {
        "id": "C",
        "text": "30 10 50 20",
        "misconception": "Assumes priority_queue preserves insertion order like FIFO queue"
      },
      {
        "id": "D",
        "text": "50 10 30 20",
        "misconception": "Mishandles intermediate percolation ordering"
      }
    ],
    "answer": "A",
    "explanation": "C++ std::priority_queue defaults to std::less<T>, which forms a Max-Heap. Elements are popped in descending order: 50, 30, 20, 10."
  },
  {
    "id": "ADV-010",
    "section": "3",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "graph_representation",
      "adjacency_list"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "For a sparse graph with V vertices and E edges where E << V^2, which representation is most space-efficient?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Adjacency List, requiring O(V + E) space",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Adjacency Matrix, requiring O(V^2) space",
        "misconception": "Adjacency matrix wastes memory storing 0s for missing edges in sparse graphs"
      },
      {
        "id": "C",
        "text": "Complete Incidence Matrix, requiring O(V * E) space",
        "misconception": "V * E is larger than V + E"
      },
      {
        "id": "D",
        "text": "Edge List with linear scans, requiring O(V^2) space",
        "misconception": "Edge list requires O(E) space, not O(V^2)"
      }
    ],
    "answer": "A",
    "explanation": "Adjacency list stores only existing edges, consuming O(V + E) memory. In sparse graphs (E ~ V), this is far superior to O(V^2) matrix."
  },
  {
    "id": "ADV-011",
    "section": "3",
    "format": "concept",
    "difficulty": 2,
    "concepts": [
      "bfs",
      "shortest_path",
      "unweighted_graph"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Why does Breadth-First Search (BFS) guarantee finding the shortest path from source to target in an unweighted graph?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Because it explores vertices in strictly non-decreasing order of distance (levels 0, 1, 2, ...)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because it uses backtracking to undo longer paths",
        "misconception": "Confuses BFS queue traversal with DFS backtracking"
      },
      {
        "id": "C",
        "text": "Because edge weights are relaxed using priority queue",
        "misconception": "Conflates BFS with Dijkstra's algorithm"
      },
      {
        "id": "D",
        "text": "Because it runs in O(1) space",
        "misconception": "BFS uses O(V) queue and visited memory"
      }
    ],
    "answer": "A",
    "explanation": "BFS uses a FIFO queue, visiting all nodes at distance k before any node at distance k + 1. The first time target is reached, the path length is guaranteed to be minimal."
  },
  {
    "id": "ADV-012",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "cycle_detection",
      "directed_graph",
      "dfs"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In a directed graph, how does Depth-First Search detect a cycle?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "By encountering a back-edge to an ancestor vertex currently active on the recursion call stack (Gray node)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Whenever an already visited node is encountered (Cross edge)",
        "misconception": "Re-visiting a fully processed (Black) node via a cross-edge does not imply a cycle in directed graphs"
      },
      {
        "id": "C",
        "text": "When the recursion depth exceeds V",
        "misconception": "Arbitrary heuristic; does not prove cycle detection"
      },
      {
        "id": "D",
        "text": "When out-degree of every vertex is >= 1",
        "misconception": "Confuses degree conditions with traversal edge types"
      }
    ],
    "answer": "A",
    "explanation": "In 3-color DFS (White = unvisited, Gray = on current stack, Black = completed), a directed cycle exists if and only if a node has an edge to a Gray node (back-edge)."
  },
  {
    "id": "ADV-013",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "topological_sort",
      "kahns_algorithm",
      "indegree"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In Kahn's Algorithm for topological sorting using in-degrees and a queue, how is a cycle detected?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "The count of topologically sorted vertices popped from the queue is strictly less than V",
        "misconception": null
      },
      {
        "id": "B",
        "text": "The queue becomes empty after processing exactly V vertices",
        "misconception": "Processing exactly V vertices means the graph is a valid DAG"
      },
      {
        "id": "C",
        "text": "An edge has negative weight",
        "misconception": "Topological sort does not depend on edge weights"
      },
      {
        "id": "D",
        "text": "A node has in-degree of 0",
        "misconception": "Nodes with in-degree 0 are normal starting points for topological sort"
      }
    ],
    "answer": "A",
    "explanation": "Vertices involved in a cycle never reach in-degree 0, so they never enter the queue. If total processed vertices < V, a directed cycle exists."
  },
  {
    "id": "ADV-014",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "dijkstra_algorithm",
      "negative_weights"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Why does Dijkstra's algorithm fail to guarantee optimal shortest paths on graphs with negative edge weights?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "It greedily assumes once a vertex is finalized (popped from min-heap), its distance cannot be further reduced, which negative edges violate",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because std::priority_queue cannot store negative numbers",
        "misconception": "std::priority_queue stores negative values without issue"
      },
      {
        "id": "C",
        "text": "Because negative edges crash the recursion stack",
        "misconception": "Dijkstra is iterative, not recursive"
      },
      {
        "id": "D",
        "text": "Because it runs in O(V^3) time",
        "misconception": "Dijkstra runs in O((V + E) log V) with min-heap"
      }
    ],
    "answer": "A",
    "explanation": "Dijkstra's greedy proof relies on non-negative weights: adding edges cannot decrease path distance. A negative edge can provide a shorter path to an already finalized vertex, breaking the invariant."
  },
  {
    "id": "ADV-015",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "bellman_ford",
      "negative_cycles"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "How does Bellman-Ford detect reachable negative weight cycles?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "After relaxing all edges (V - 1) times, if any edge can still be relaxed on the V-th pass, a negative cycle exists",
        "misconception": null
      },
      {
        "id": "B",
        "text": "If the sum of all edge weights is negative",
        "misconception": "Total edge sum does not imply a reachable directed cycle is negative"
      },
      {
        "id": "C",
        "text": "If source vertex distance becomes 0",
        "misconception": "Source distance is 0 by initialization"
      },
      {
        "id": "D",
        "text": "If any vertex has in-degree > 2",
        "misconception": "In-degree does not indicate negative cycles"
      }
    ],
    "answer": "A",
    "explanation": "In a graph with no negative cycles, any shortest simple path contains at most V - 1 edges. If dist[u] + wt < dist[v] still holds on the V-th relaxation, an infinitely decreasing cycle exists."
  },
  {
    "id": "ADV-016",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "disjoint_set_union",
      "path_compression",
      "ackermann"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the amortized time complexity per find/union operation in Disjoint Set Union (DSU) when both Path Compression and Union by Rank are used?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "O(alpha(N)), where alpha is the Inverse Ackermann function (effectively <= 4 for all practical N)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "O(log N)",
        "misconception": "Union by Rank alone gives O(log N); adding Path Compression reduces it to O(alpha(N))"
      },
      {
        "id": "C",
        "text": "O(N)",
        "misconception": "Naive DSU without optimizations is O(N); both optimizations eliminate this"
      },
      {
        "id": "D",
        "text": "O(1 / N)",
        "misconception": "Sub-constant complexity is mathematically impossible"
      }
    ],
    "answer": "A",
    "explanation": "Tarjan proved that combining union by rank/size with path compression bounds the amortized cost per operation to O(alpha(N)), which is practically constant."
  },
  {
    "id": "ADV-017",
    "section": "3",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "kruskal_algorithm",
      "minimum_spanning_tree"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the overall time complexity of Kruskal's algorithm on a graph with V vertices and E edges?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "O(E log E) or O(E log V), dominated by sorting the edges",
        "misconception": null
      },
      {
        "id": "B",
        "text": "O(V^2) regardless of edge count",
        "misconception": "Confuses Kruskal with naive matrix-based Prim"
      },
      {
        "id": "C",
        "text": "O(V + E) linear time",
        "misconception": "Sorting edges requires comparison-based O(E log E)"
      },
      {
        "id": "D",
        "text": "O(V * E)",
        "misconception": "DSU find/union takes near O(1) amortized, not O(V)"
      }
    ],
    "answer": "A",
    "explanation": "Sorting E edges takes O(E log E). Since E <= V^2, log(E) <= 2 log(V), so sorting is O(E log V). DSU operations take O(E * alpha(V)), leaving sorting as the bottleneck."
  },
  {
    "id": "ADV-018",
    "section": "4",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "dynamic_programming",
      "subproblems",
      "memoization"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What two core properties must a computational problem exhibit to be solvable via Dynamic Programming?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Optimal Substructure and Overlapping Subproblems",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Greedy Choice Property and Independent Subproblems",
        "misconception": "Describes Greedy algorithms and Divide-and-Conquer, not DP"
      },
      {
        "id": "C",
        "text": "Sorted Inputs and Binary Branching",
        "misconception": "Applies to Binary Search Trees"
      },
      {
        "id": "D",
        "text": "Polynomial Space and Monotonic Queues",
        "misconception": "Specific data structure techniques, not core DP prerequisites"
      }
    ],
    "answer": "A",
    "explanation": "Dynamic Programming requires Optimal Substructure (an optimal solution contains optimal solutions to subproblems) and Overlapping Subproblems (the same subproblems are solved repeatedly)."
  },
  {
    "id": "ADV-019",
    "section": "4",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "01_knapsack",
      "dp_recurrence"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In the standard 0/1 Knapsack problem where dp[i][w] represents max value using a subset of first i items with capacity w, what is the recurrence when item i (weight wt[i], value val[i]) fits in capacity w?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "dp[i][w] = max(dp[i - 1][w], val[i] + dp[i - 1][w - wt[i]])",
        "misconception": null
      },
      {
        "id": "B",
        "text": "dp[i][w] = val[i] + dp[i][w - wt[i]]",
        "misconception": "This is the recurrence for Unbounded Knapsack (infinite supply of item i)"
      },
      {
        "id": "C",
        "text": "dp[i][w] = dp[i - 1][w] + val[i]",
        "misconception": "Ignores the capacity deduction w - wt[i]"
      },
      {
        "id": "D",
        "text": "dp[i][w] = max(dp[i][w - 1], val[i])",
        "misconception": "Confuses item count state with capacity decrement"
      }
    ],
    "answer": "A",
    "explanation": "For each item we choose between: (1) Excluding item i: dp[i-1][w], or (2) Including item i: val[i] + dp[i-1][w - wt[i]]. We take the maximum."
  },
  {
    "id": "ADV-020",
    "section": "4",
    "format": "concept",
    "difficulty": 4,
    "concepts": [
      "01_knapsack",
      "space_optimization"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.3,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "When optimizing the 0/1 Knapsack DP space to a 1D array dp[w], why MUST the weight loop run backwards from W down to wt[i]?",
    "code": [
      "for (int i = 0; i < n; ++i) {",
      "    for (int w = W; w >= wt[i]; --w) {",
      "        dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);",
      "    }",
      "}"
    ],
    "options": [
      {
        "id": "A",
        "text": "Iterating backwards ensures dp[w - wt[i]] holds the value from the previous item (i - 1), preventing item i from being reused multiple times",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because cache locality is better backwards",
        "misconception": "Forward iteration actually has better hardware prefetching"
      },
      {
        "id": "C",
        "text": "To prevent negative array indexing",
        "misconception": "The loop condition w >= wt[i] prevents negative indices in both directions"
      },
      {
        "id": "D",
        "text": "Because C++ does not allow forward 1D DP loops",
        "misconception": "Forward loops are valid C++ but solve Unbounded Knapsack"
      }
    ],
    "answer": "A",
    "explanation": "If iterated forward, dp[w - wt[i]] would already be updated with item i in the current step, allowing item i to be included multiple times (unbounded knapsack)."
  },
  {
    "id": "ADV-021",
    "section": "4",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "longest_common_subsequence",
      "lcs"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "For strings S1 of length M and S2 of length N, if S1[i] == S2[j], how does the LCS DP table update?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "dp[i][j] = 1 + dp[i - 1][j - 1]",
        "misconception": null
      },
      {
        "id": "B",
        "text": "dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])",
        "misconception": "This is the recurrence when characters do NOT match"
      },
      {
        "id": "C",
        "text": "dp[i][j] = 1 + max(dp[i - 1][j], dp[i][j - 1])",
        "misconception": "Mixes matching and non-matching transitions"
      },
      {
        "id": "D",
        "text": "dp[i][j] = dp[i - 1][j - 1]",
        "misconception": "Forgets to increment the length by 1 for the matching character"
      }
    ],
    "answer": "A",
    "explanation": "When characters match, both characters can be matched together, contributing 1 to the optimal solution of remaining prefixes: 1 + dp[i-1][j-1]."
  },
  {
    "id": "ADV-022",
    "section": "4",
    "format": "concept",
    "difficulty": 4,
    "concepts": [
      "longest_increasing_subsequence",
      "patience_sorting",
      "binary_search"
    ],
    "skills": {
      "knowledge": 0.5,
      "tracing": 0.2,
      "debugging": 0.1,
      "reasoning": 0.2,
      "implementation": 0.0
    },
    "stem": "How is the Longest Increasing Subsequence (LIS) solved in O(N log N) time?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Maintain an array tails where tails[len] is the smallest tail of an increasing subsequence of length len, updated using std::lower_bound",
        "misconception": null
      },
      {
        "id": "B",
        "text": "2D dynamic programming table with nested loops (O(N^2))",
        "misconception": "O(N^2) is the standard DP approach, not the O(N log N) approach"
      },
      {
        "id": "C",
        "text": "Sort the array and run BFS",
        "misconception": "Sorting destroys the original index sequence needed for subsequences"
      },
      {
        "id": "D",
        "text": "Store all elements in a priority queue and pop",
        "misconception": "Priority queue does not track subsequence ordering"
      }
    ],
    "answer": "A",
    "explanation": "By maintaining the smallest tail element for every subsequence length, tails remains sorted. For each element x, std::lower_bound finds its replacement slot in O(log N)."
  },
  {
    "id": "ADV-023",
    "section": "5",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "bit_manipulation",
      "power_of_two"
    ],
    "skills": {
      "knowledge": 0.3,
      "tracing": 0.5,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What does expression (n > 0 && (n & (n - 1)) == 0) evaluate to for positive integer n?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "true if and only if n is a power of 2 (e.g. 1, 2, 4, 8, 16...)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "true if and only if n is an odd number",
        "misconception": "Odd numbers have lowest bit set (n & 1 == 1), not (n & (n - 1)) == 0"
      },
      {
        "id": "C",
        "text": "true if and only if n is a prime number",
        "misconception": "Powers of 2 like 4, 8, 16 are not prime"
      },
      {
        "id": "D",
        "text": "true if and only if n is divisible by 3",
        "misconception": "Bitwise & (n - 1) removes the lowest set bit, unrelated to modulo 3"
      }
    ],
    "answer": "A",
    "explanation": "A power of 2 has exactly one bit set: e.g. 8 is 1000_2. 8 - 1 = 7 is 0111_2. 1000 & 0111 = 0. For any other positive integer with multiple bits, the result is non-zero."
  },
  {
    "id": "ADV-024",
    "section": "5",
    "format": "predict_output",
    "difficulty": 2,
    "concepts": [
      "bit_manipulation",
      "xor",
      "single_number"
    ],
    "skills": {
      "knowledge": 0.2,
      "tracing": 0.6,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In an array where every element appears twice except one single unique element, what is the output of XOR-ing all elements together?",
    "code": [
      "#include <iostream>",
      "#include <vector>",
      "int main() {",
      "    std::vector<int> nums = {4, 1, 2, 1, 2};",
      "    int ans = 0;",
      "    for (int x : nums) ans ^= x;",
      "    std::cout << ans;",
      "    return 0;",
      "}"
    ],
    "expected_output": "4",
    "options": [
      {
        "id": "A",
        "text": "4",
        "misconception": null
      },
      {
        "id": "B",
        "text": "0",
        "misconception": "Assumes all numbers cancel out including the unique element"
      },
      {
        "id": "C",
        "text": "10",
        "misconception": "Adds the numbers instead of XOR-ing bits"
      },
      {
        "id": "D",
        "text": "1",
        "misconception": "Loses track of commutative XOR cancellation"
      }
    ],
    "answer": "A",
    "explanation": "XOR is commutative and associative: x ^ x = 0, and x ^ 0 = x. (1 ^ 1) ^ (2 ^ 2) ^ 4 = 0 ^ 0 ^ 4 = 4."
  },
  {
    "id": "ADV-025",
    "section": "5",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "master_theorem",
      "divide_and_conquer"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "According to the Master Theorem, what is the asymptotic solution of the recurrence T(N) = 2*T(N/2) + O(N)?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Theta(N log N) (MergeSort case)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Theta(N)",
        "misconception": "Applies case 1 where work at root is sublinear"
      },
      {
        "id": "C",
        "text": "Theta(N^2)",
        "misconception": "Applies to naive nested loops or bubble sort"
      },
      {
        "id": "D",
        "text": "Theta(log N)",
        "misconception": "Applies to binary search T(N) = T(N/2) + O(1)"
      }
    ],
    "answer": "A",
    "explanation": "Here a = 2, b = 2, so N^(log_b(a)) = N^(log_2(2)) = N^1. Since f(N) = O(N) matches N^(log_b(a)), Master Theorem Case 2 applies: Theta(N log N)."
  },
  {
    "id": "ADV-026",
    "section": "5",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "amortized_analysis",
      "vector_capacity"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "Why does std::vector::push_back have an amortized time complexity of O(1), even though reallocation copies all N elements?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Geometric capacity doubling ensures reallocations occur exponentially less frequently; copying N elements is amortized across the N/2 cheap insertions preceding it",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Because C++ vectors never reallocate memory once constructed",
        "misconception": "Vectors automatically reallocate when size exceeds capacity"
      },
      {
        "id": "C",
        "text": "Because memory copying is executed at O(1) hardware speed",
        "misconception": "Copying N elements requires O(N) memory writes"
      },
      {
        "id": "D",
        "text": "Because vector uses a linked list internally",
        "misconception": "std::vector is a contiguous dynamic array"
      }
    ],
    "answer": "A",
    "explanation": "When capacity doubles (2, 4, 8, 16...), total copies across N insertions sum to 1 + 2 + 4 + ... + N = 2N. 2N copies divided by N insertions gives amortized cost <= 2 = O(1)."
  },
  {
    "id": "ADV-027",
    "section": "6",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "segment_tree",
      "range_query"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What are the time complexities for point update and range query in a Segment Tree of N elements?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "Point Update: O(log N), Range Query: O(log N)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Point Update: O(1), Range Query: O(N)",
        "misconception": "Describes a standard unmodified array"
      },
      {
        "id": "C",
        "text": "Point Update: O(N), Range Query: O(1)",
        "misconception": "Describes a naive prefix sum array"
      },
      {
        "id": "D",
        "text": "Point Update: O(1), Range Query: O(log N)",
        "misconception": "Segment tree point updates must propagate to root in O(log N)"
      }
    ],
    "answer": "A",
    "explanation": "A segment tree has height log_2(N). Point updates modify one leaf and its log N ancestors. Any range query decomposes into at most 2*log(N) canonical nodes, yielding O(log N)."
  },
  {
    "id": "ADV-028",
    "section": "6",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "fenwick_tree",
      "binary_indexed_tree"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "In a Fenwick Tree (Binary Indexed Tree), which bitwise operation isolates the lowest set bit (LSB) of index i to traverse parent/child nodes?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "i & (-i)",
        "misconception": null
      },
      {
        "id": "B",
        "text": "i | (i - 1)",
        "misconception": "This sets trailing zeros to 1, not isolating LSB"
      },
      {
        "id": "C",
        "text": "i ^ (i + 1)",
        "misconception": "XOR does not isolate lowest set bit"
      },
      {
        "id": "D",
        "text": "i >> 1",
        "misconception": "Division by 2 loses the lowest bit"
      }
    ],
    "answer": "A",
    "explanation": "In two's complement, -i = ~i + 1. Bitwise AND i & (-i) zeroes out all bits except the single lowest set bit."
  },
  {
    "id": "ADV-029",
    "section": "6",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "strongly_connected_components",
      "tarjan_kosaraju"
    ],
    "skills": {
      "knowledge": 0.7,
      "tracing": 0.1,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What does Kosaraju's algorithm require to find Strongly Connected Components (SCCs) in a directed graph in O(V + E) time?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "First DFS on original graph to record finishing times on a stack; then second DFS on the transposed (reversed edge) graph in stack order",
        "misconception": null
      },
      {
        "id": "B",
        "text": "Run Dijkstra from every single vertex",
        "misconception": "Dijkstra is for shortest paths, taking O(V * E log V)"
      },
      {
        "id": "C",
        "text": "Sort all vertices by in-degree and remove vertices with in-degree 0",
        "misconception": "In-degree peeling does not separate cyclic SCC components"
      },
      {
        "id": "D",
        "text": "Convert the graph into an undirected graph and find connected components",
        "misconception": "Undirected conversion destroys the directed reachability definition of SCC"
      }
    ],
    "answer": "A",
    "explanation": "Kosaraju's algorithm uses finishing order on the original graph, then traverses the reversed/transposed graph. This prevents leaking between components, isolating SCCs in O(V + E)."
  },
  {
    "id": "ADV-030",
    "section": "6",
    "format": "concept",
    "difficulty": 3,
    "concepts": [
      "trie",
      "prefix_tree"
    ],
    "skills": {
      "knowledge": 0.6,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.0,
      "implementation": 0.0
    },
    "stem": "What is the time complexity of searching for a word of length L in a Trie containing N stored words?",
    "code": [],
    "options": [
      {
        "id": "A",
        "text": "O(L), completely independent of the total number of words N",
        "misconception": null
      },
      {
        "id": "B",
        "text": "O(N * L)",
        "misconception": "Linear comparison against each word is naive search, not a Trie"
      },
      {
        "id": "C",
        "text": "O(log N)",
        "misconception": "Confuses Trie traversal with BST comparison"
      },
      {
        "id": "D",
        "text": "O(L^2)",
        "misconception": "Each character takes O(1) child pointer lookup, totaling O(L)"
      }
    ],
    "answer": "A",
    "explanation": "Each character of the search query corresponds to one step down a child edge. Looking up the child takes O(1) in a fixed alphabet array, totaling O(L) time regardless of N."
  }
],
  coding_tasks: [
  {
    "id": "ADV-C01",
    "title": "Minimum Jumps to Reach Array End",
    "difficulty": 3,
    "concepts": [
      "greedy",
      "bfs",
      "dynamic_programming"
    ],
    "skills": {
      "knowledge": 0.1,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.2,
      "implementation": 0.3
    },
    "statement": "Given an array of non-negative integers `nums` where each element represents your maximum jump length from that position, return the minimum number of jumps to reach the last index. You are initially positioned at index 0. If impossible, return -1.",
    "input_format": "Line 1: Integer N representing array size.\nLine 2: N space-separated integers representing jump capacities.",
    "output_format": "Print the minimum jump count, or -1 if unreachable.",
    "constraints": "1 <= N <= 10^5\n0 <= nums[i] <= 10^5\nTarget Time Complexity: O(N), Space: O(1).",
    "starter_code": [
      "int jump(vector<int>& nums) {",
      "    // TODO: Greedy O(N) range extension",
      "    return 0;",
      "}"
    ],
    "reference_solution": [
      "int jump(vector<int>& nums) {",
      "    int n = nums.size();",
      "    if (n <= 1) return 0;",
      "    int jumps = 0, currentEnd = 0, farthest = 0;",
      "    for (int i = 0; i < n - 1; ++i) {",
      "        farthest = max(farthest, i + nums[i]);",
      "        if (i == currentEnd) {",
      "            jumps++;",
      "            currentEnd = farthest;",
      "            if (currentEnd >= n - 1) break;",
      "        }",
      "    }",
      "    return currentEnd >= n - 1 ? jumps : -1;",
      "}"
    ],
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "tests": [
      {
        "category": "standard",
        "input": "5\n2 3 1 1 4",
        "expected": "2"
      },
      {
        "category": "single_step_large",
        "input": "5\n2 3 0 1 4",
        "expected": "2"
      },
      {
        "category": "unreachable",
        "input": "5\n0 2 3 1 4",
        "expected": "-1"
      }
    ],
    "rubric": {
      "correctness": 0.6,
      "edge_cases": 0.2,
      "efficiency": 0.1,
      "code_quality": 0.1
    }
  },
  {
    "id": "ADV-C02",
    "title": "Course Schedule: Directed Cycle Detection",
    "difficulty": 3,
    "concepts": [
      "graph",
      "topological_sort",
      "cycle_detection"
    ],
    "skills": {
      "knowledge": 0.1,
      "tracing": 0.2,
      "debugging": 0.2,
      "reasoning": 0.2,
      "implementation": 0.3
    },
    "statement": "There are `numCourses` courses labeled from 0 to numCourses - 1. You are given a list of prerequisite pairs [a, b] indicating that to take course a you must first finish course b. Return true if you can finish all courses, or false if a cyclic dependency exists.",
    "input_format": "Line 1: numCourses and P (number of prerequisites).\nNext P lines: Two integers a and b (b -> a).",
    "output_format": "Print 1 if possible, 0 if cyclic dependency prevents completion.",
    "constraints": "1 <= numCourses <= 10^5\n0 <= P <= 10^5\nTarget Time Complexity: O(V + E).",
    "starter_code": [
      "bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {",
      "    // TODO: Kahn's algorithm or DFS cycle detection",
      "    return true;",
      "}"
    ],
    "reference_solution": [
      "bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {",
      "    vector<vector<int>> adj(numCourses);",
      "    vector<int> inDegree(numCourses, 0);",
      "    for (const auto& p : prerequisites) {",
      "        adj[p[1]].push_back(p[0]);",
      "        inDegree[p[0]]++;",
      "    }",
      "    queue<int> q;",
      "    for (int i = 0; i < numCourses; ++i) {",
      "        if (inDegree[i] == 0) q.push(i);",
      "    }",
      "    int visited = 0;",
      "    while (!q.empty()) {",
      "        int u = q.front(); q.pop();",
      "        visited++;",
      "        for (int v : adj[u]) {",
      "            if (--inDegree[v] == 0) q.push(v);",
      "        }",
      "    }",
      "    return visited == numCourses;",
      "}"
    ],
    "complexity": {
      "time": "O(V + E)",
      "space": "O(V + E)"
    },
    "tests": [
      {
        "category": "valid_dag",
        "input": "2 1\n1 0",
        "expected": "1"
      },
      {
        "category": "cycle_detected",
        "input": "2 2\n1 0\n0 1",
        "expected": "0"
      }
    ],
    "rubric": {
      "correctness": 0.6,
      "edge_cases": 0.2,
      "efficiency": 0.1,
      "code_quality": 0.1
    }
  }
]
};

export function getDiagnosticBank(level: 'basic' | 'intermediate' | 'advanced'): DiagnosticBank {
  if (level === 'intermediate') return INTERMEDIATE_DIAGNOSTIC_BANK;
  if (level === 'advanced') return ADVANCED_DIAGNOSTIC_BANK;
  return BASIC_DIAGNOSTIC_BANK;
}
