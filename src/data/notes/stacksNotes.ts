import { LearningNote } from '../../types';

export const STACKS_NOTES: LearningNote[] = [
  // =========================================================================
  // ST01: Introduction to Stacks and Operations (18 Pages)
  // =========================================================================
  {
    id: 'ST01',
    category: 'core_dsa',
    moduleId: 'stacks',
    moduleName: 'Stacks (LIFO)',
    title: 'ST01 — Introduction to Stacks and Operations',
    subtitle: 'Module: Stacks | Level: Basic | Programming Language: C++ | Concepts Covered: ST-C01 to ST-C07',
    language: 'C++ (C++17)',
    level: 'Beginner',
    estimatedStudyTime: '45–60 mins',
    purpose: 'Understand the Stack Abstract Data Type (ADT), the LIFO principle, core operations (Push, Pop, Peek, IsEmpty, IsFull), overflow/underflow conditions, dry runs, and standard O(1) time complexity.',
    keyMotto: 'A stack follows the LIFO principle (Last In, First Out): insertion and deletion take place at only one end, called the TOP.',
    conceptTags: [
      'stack_adt',
      'lifo',
      'push',
      'pop',
      'peek',
      'top',
      'is_empty',
      'is_full',
      'stack_overflow',
      'stack_underflow'
    ],
    prerequisiteTags: ['variables', 'functions', 'arrays'],
    recommendedWhen: [
      'Starting the Stacks (LIFO) module in Core DSA',
      'Clarifying the difference between Pop and Peek/Top',
      'Understanding Stack Overflow vs Stack Underflow before coding array or linked-list stacks'
    ],
    learningObjectives: [
      'Understand the Stack Abstract Data Type (ADT).',
      'Explain the LIFO principle with real-world examples.',
      'Understand the push, pop, and peek operations.',
      'Identify whether a stack is empty or full.',
      'Understand stack overflow and underflow conditions.',
      'Trace the changes in a stack after performing operations.',
      'Analyse the basic behaviour and complexity of stack operations.'
    ],
    prerequisites: [
      'Basic familiarity with variables, functions, and conditional statements in C++.'
    ],
    introduction: {
      whatIsIt: 'A Stack is a linear data structure in which insertion and deletion of elements take place at only one end, called the TOP. A stack follows the LIFO principle, which means Last In, First Out. The element inserted last is the first element to be removed.',
      whyNeeded: [
        'Function calls and recursion.',
        'Expression conversion and evaluation.',
        'Undo and redo operations.',
        'Browser navigation.',
        'Parentheses matching.',
        'Backtracking algorithms.'
      ],
      analogy: 'Consider a stack of plates:\n• A new plate is placed on the top.\n• We remove the topmost plate first.\n• We cannot directly remove a plate from the middle without disturbing the plates above it.\nA stack data structure works in a similar way.'
    },
    sections: [
      {
        id: 'st01-intro-example',
        title: '2. Introduction to Stack — Initial Example',
        content: 'Suppose we insert the following elements using a Push Sequence (`Push(10)`, `Push(20)`, `Push(30)`).\n\nThe last inserted element, 30, is at the top. If we perform `Pop()`, the element 30 will be removed first.',
        codeBlocks: [
          {
            caption: 'Push Sequence & Stack After Pushes',
            code: `Push Sequence:
Push(10) Push(20) Push(30)

Stack After Pushes:
TOP | v
+----+
| 30 |
+----+
| 20 |
+----+
| 10 |
+----+`,
            explanation: 'Each Push places the new element on top of the previous elements. After Push(10), Push(20), and Push(30), 30 sits at TOP and will be removed first by Pop().'
          }
        ]
      },
      {
        id: 'st01-c01-adt',
        title: 'CONCEPT 1: ST-C01 — Introduction to Stack ADT',
        content: '3. What Is a Stack ADT?\nADT stands for Abstract Data Type.\n\nAn Abstract Data Type describes:\n• What data structure does.\n• What operations can be performed.\n• What behaviour each operation provides.\n\nIt does not specify exactly how the data structure must be implemented internally.\nA stack ADT defines a collection of elements that follows the LIFO principle.\n\nStack ADT vs Stack Implementation:\nThe stack ADT defines the behaviour, while an implementation defines how that behaviour is achieved.\nA stack can be implemented using:\n1. Arrays.\n2. Linked lists.\nWe will study these implementations separately in ST02 and ST03.\n\nImportant Characteristics:\n• Follows the LIFO principle.\n• Insertion and deletion happen at the top.\n• Only the top element is directly accessible.\n• The size may be fixed or dynamically managed depending on implementation.\n\nApplications of Stacks:\n• Function calls and recursion.\n• Expression conversion and evaluation.\n• Undo and redo operations.\n• Browser navigation.\n• Parentheses matching.\n• Backtracking algorithms.',
        comparisonTable: {
          headers: ['Operation', 'Purpose'],
          rows: [
            ['Push(x)', 'Inserts element x at the top'],
            ['Pop()', 'Removes the top element'],
            ['Peek() / Top()', 'Returns the top element without removing it'],
            ['IsEmpty()', 'Checks whether the stack is empty'],
            ['IsFull()', 'Checks whether the stack is full in a bounded implementation']
          ]
        }
      },
      {
        id: 'st01-c02-lifo',
        title: 'CONCEPT 2: ST-C02 — LIFO Principle & Stack vs Queue',
        content: '4. Understanding LIFO\nLIFO stands for Last In, First Out. It means the element inserted most recently will be removed first.\n\nExample:\nConsider these operations: `Push(10) Push(20) Push(30)`.\nNow perform `Pop()`. The element 30 is removed, leaving 20 at TOP and 10 below it. The most recently inserted element is always removed first.\n\nImportant Observation:\nThe stack does not remove elements according to their numerical value or insertion position. It always removes the most recently inserted element that is still present.\n\n4.2 Stack vs Queue:\nBoth stacks and queues are linear data structures, but they follow different ordering principles.\n• Stack: Last In, First Out.\n• Queue: First In, First Out.',
        codeBlocks: [
          {
            caption: 'LIFO Visual Trace: Stack Before Pop vs Stack After Pop',
            code: `Initial Pushes:
Push(10) Push(20) Push(30)

Stack Before Pop:
TOP | v
+----+
| 30 | <- Last inserted
+----+
| 20 |
+----+
| 10 | <- First inserted
+----+

Pop Action:
Pop()

Stack After Pop:
TOP | v
+----+
| 20 |
+----+
| 10 |
+----+`
          }
        ],
        dryRunTable: {
          headers: ['Operation', 'Stack Contents (Bottom to Top)', 'TOP'],
          rows: [
            ['Initially', 'Empty', 'Empty'],
            ['Push(10)', '10', '10'],
            ['Push(20)', '10, 20', '20'],
            ['Push(30)', '10, 20, 30', '30'],
            ['Pop()', '10, 20', '20'],
            ['Push(40)', '10, 20, 40', '40'],
            ['Pop()', '10, 20', '20']
          ]
        },
        comparisonTable: {
          headers: ['Feature', 'Stack', 'Queue'],
          rows: [
            ['Principle', 'LIFO', 'FIFO'],
            ['Insertion', 'Top', 'Rear'],
            ['Deletion', 'Top', 'Front'],
            ['First inserted element', 'Removed last', 'Removed first'],
            ['Example', 'Stack of plates', 'People waiting in a line']
          ]
        }
      },
      {
        id: 'st01-c03-push',
        title: 'CONCEPT 3: ST-C03 — Push Operation',
        content: '5. What Is Push?\nThe Push operation inserts a new element at the top of the stack. Every time a new element is pushed, it becomes the new top element.\n\nExample:\nInitially: Stack is empty.\nPerform First Push: `Push(10)` -> Top Is 10.\nNow perform Second Push: `Push(20)` -> Top Is 20 (with 10 below it). The element 20 becomes the new top.\n\n5.1 Push Operation — Algorithm\n1. Check whether the stack is full.\n2. If the stack is full, report stack overflow.\n3. Otherwise, insert the new element at the top.\n4. Update the TOP position.\n\nGeneral Pseudocode:\n`PUSH(stack, value)`\n`1. If stack is full: Print "Stack Overflow" Return`\n`2. Insert value at TOP`\n`3. Update TOP`\n`4. Return`\n\nThe exact TOP update depends on the implementation. For an array-based stack, TOP is an index; for a linked-list stack, TOP is a pointer.\n\nThe actual insertion statement will be implemented using arrays in ST02 and linked lists in ST03.\n\n5.2 Push Operation Characteristics\n• Adds an element at the top.\n• Changes the top position.\n• Follows the LIFO structure.\n• In a conventional stack implementation, it takes O(1) time.',
        codeBlocks: [
          {
            caption: 'Push Visual Progression',
            code: `Empty Stack:
Stack is empty

First Push: Push(10)
Top Is 10:
TOP | v +----+ | 10 | +----+

Second Push: Push(20)
Top Is 20:
TOP | v +----+ | 20 | +----+ | 10 | +----+`
          },
          {
            caption: 'Conceptual Push (C++ Conceptual Example)',
            code: `void push(int value) {
    if (isFull()) {
        cout << "Stack Overflow";
        return;
    }

    // Insert the value at TOP
}`,
            explanation: 'Line 1: Defines a conceptual push function taking an integer value.\nLines 2–5: Check isFull(), print "Stack Overflow" if full, and return early.\nLine 7: Placeholder comment where the element is stored at TOP and TOP is updated.\nLine 8: Closes the push function.'
          }
        ]
      },
      {
        id: 'st01-c04-pop',
        title: 'CONCEPT 4: ST-C04 — Pop Operation',
        content: '6. What Is Pop?\nThe Pop operation removes the topmost element from the stack. After removing the top element, the element immediately below it becomes the new top.\n\nExample:\nInitially stack has TOP -> 30, 20, 10. Perform `Pop()`. The element 30 is removed. Now 20 becomes the top element.\n\n6.1 Pop Operation — Algorithm\n1. Check whether the stack is empty.\n2. If the stack is empty, report stack underflow.\n3. Otherwise, access the top element.\n4. Remove the top element.\n5. Update TOP.\n6. Return the removed element if required.\n\nGeneral Pseudocode:\n`POP(stack)`\n`1. If stack is empty: Print "Stack Underflow" Return`\n`2. Store the TOP element`\n`3. Remove the TOP element`\n`4. Update TOP`\n`5. Return the removed element`\n\nNote: Returning `-1` as an error value can be ambiguous if `-1` is a valid stack element. A production implementation should use a separate success indicator or another suitable error-handling method.\n\n6.2 Pop Operation Characteristics\n• Removes only the top element.\n• Changes the top position.\n• Does not directly remove an element from the middle or bottom.\n• Takes O(1) time in a conventional stack implementation.',
        codeBlocks: [
          {
            caption: 'Pop Visual Progression',
            code: `Stack Before Pop:
TOP | v +----+ | 30 | +----+ | 20 | +----+ | 10 | +----+

Pop Call:
Pop()

Stack After Pop:
TOP | v +----+ | 20 | +----+ | 10 | +----+`
          },
          {
            caption: 'Conceptual Pop (C++ Conceptual Example)',
            code: `int pop() {
    if (isEmpty()) {
        cout << "Stack Underflow";
        return -1;
    }

    // Store and remove the TOP element
}`,
            explanation: 'Line 1: Defines a conceptual pop function returning an integer.\nLines 2–5: Check isEmpty(), print "Stack Underflow" if empty, and return -1.\nLine 7: Placeholder comment representing saving, removing, and updating TOP.\nLine 8: Closes the pop function.\nThis is only a conceptual example. A complete implementation will depend on how the stack is represented.'
          }
        ]
      },
      {
        id: 'st01-c05-peek',
        title: 'CONCEPT 5: ST-C05 — Peek / Top Operation',
        content: '7. What Is Peek?\nThe Peek or Top operation returns the element currently present at the top of the stack without removing it. Unlike Pop, Peek does not modify the stack.\n\nExample:\nInitially stack has TOP -> 30, 20, 10. Perform `Peek()`. Output: `30`. The stack remains unchanged.\n\nGeneral Pseudocode:\n`PEEK(stack)`\n`1. If stack is empty: Print "Stack is Empty" Return`\n`2. Return the TOP element`\n\n7.2 Important Observation:\nSuppose we perform: `Push(10) Push(20) Push(30) Peek() Peek()`. Both Peek operations return 30, and the stack remains TOP -> 30, 20, 10.',
        comparisonTable: {
          headers: ['Feature', 'Pop', 'Peek'],
          rows: [
            ['Purpose', 'Removes top element', 'Reads top element'],
            ['Returns top value', 'Yes, if designed to return it', 'Yes'],
            ['Modifies stack', 'Yes', 'No'],
            ['Updates TOP', 'Yes', 'No'],
            ['Time Complexity', 'O(1)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: 'Peek Example & Unchanged Stack',
            code: `Stack Before Peek:
TOP | v +----+ | 30 | +----+ | 20 | +----+ | 10 | +----+

Peek Call:
Peek()`,
            expectedOutput: '30',
            explanation: 'Stack Unchanged After Peek: TOP | v +----+ | 30 | +----+ | 20 | +----+ | 10 | +----+.'
          },
          {
            caption: 'Conceptual Peek (C++ Conceptual Example)',
            code: `int peek() {
    if (isEmpty()) {
        cout << "Stack is Empty";
        return -1;
    }

    // Return the TOP element without removing it
}`,
            explanation: 'Line 1: Defines a conceptual peek function returning an integer.\nLines 2–5: Check isEmpty(), print "Stack is Empty" if empty, and return -1.\nLine 7: Placeholder comment indicating reading TOP without altering the stack.\nLine 8: Closes the peek function.\nAgain, the error handling here is illustrative. A proper implementation should distinguish an empty stack from a valid stored value of -1.'
          }
        ]
      },
      {
        id: 'st01-c06-status',
        title: 'CONCEPT 6: ST-C06 — Checking Stack Status: IsEmpty and IsFull',
        content: '8. IsEmpty Operation\nThe IsEmpty operation checks whether the stack contains any elements.\nIt returns:\n• `true` if the stack is empty.\n• `false` if the stack contains at least one element.\n\nGeneral Pseudocode:\n`ISEMPTY(stack)`\n`1. If stack contains no elements: Return true`\n`2. Otherwise: Return false`\n\n8.1 IsFull Operation\nThe IsFull operation checks whether a stack has reached its maximum permitted capacity. This operation is mainly relevant to a fixed-capacity stack, such as an array-based stack.\nSuppose the maximum capacity is 5: all five positions (50, 40, 30, 20, 10) are occupied -> `IsFull() = true`. If only four elements are present -> `IsFull() = false`.\n\nImportant: A dynamically growing stack implemented using a linked list does not normally have a fixed logical capacity. It can still fail when system memory cannot be allocated.',
        comparisonTable: {
          headers: ['Operation', 'Checks'],
          rows: [
            ['IsEmpty', 'Whether the stack contains zero elements'],
            ['IsFull', 'Whether the stack has reached its capacity']
          ]
        },
        codeBlocks: [
          {
            caption: 'IsEmpty and IsFull Status Diagrams',
            code: `Empty Stack Status:
Empty Stack: +------+ | | +------+   IsEmpty() = true

Non-Empty Stack Status (after inserting 10):
TOP | +----+ | 10 | +----+   IsEmpty() = false

Full Stack of Capacity 5:
TOP | +----+ | 50 | +----+ | 40 | +----+ | 30 | +----+ | 20 | +----+ | 10 | +----+
IsFull() = true`
          }
        ]
      },
      {
        id: 'st01-c07-overflow-underflow',
        title: 'CONCEPT 7: ST-C07 — Stack Overflow and Underflow',
        content: '9. Stack Overflow\nStack overflow occurs when an attempt is made to insert an element into a stack that has reached its maximum permitted capacity.\nExample: Assume an array-based stack has a capacity of 3. Initially: Empty Stack. Perform `Push(10) Push(20) Push(30)` -> Stack Full at 3 Items (TOP -> 30, 20, 10). Now perform `Push(40)`. The stack is already full. Therefore, the operation cannot be performed. Output: `Stack Overflow`.\n\nHow to Prevent Overflow:\n1. Check IsFull before pushing.\n2. Increase capacity if the implementation supports resizing.\n3. Use a dynamically allocated implementation when appropriate.\n4. Handle allocation failures safely.\n\n9.1 Stack Underflow\nStack underflow occurs when an attempt is made to remove an element from an empty stack.\nExample: Initially: Empty Stack. Perform `Pop()`. There is no element available to remove. Output: `Stack Underflow`.\n\nHow to Prevent Underflow:\n1. Check IsEmpty before popping.\n2. Perform Pop only when the stack contains an element.\n3. Handle empty-stack cases in the program.\n\nImportant Note: Stack Overflow in Recursion\nThe term stack overflow is also used in another context. When a program makes too many nested function calls or recursive calls, the runtime call stack may exceed its available memory. This is different from inserting into a full fixed-capacity stack ADT. We will study function calls and recursion in ST05.',
        comparisonTable: {
          headers: ['Feature', 'Stack Overflow', 'Stack Underflow'],
          rows: [
            ['Meaning', 'Insertion into a full bounded stack', 'Removal from an empty stack'],
            ['Related operation', 'Push', 'Pop'],
            ['Condition', 'Stack is full', 'Stack is empty'],
            ['Prevention', 'Check IsFull', 'Check IsEmpty'],
            ['Example', 'Push into a full stack', 'Pop from an empty stack']
          ]
        },
        codeBlocks: [
          {
            caption: 'Overflow and Underflow Examples',
            code: `--- Overflow Example (Capacity = 3) ---
Fill Capacity 3: Push(10) Push(20) Push(30)
Stack Full at 3 Items: TOP | +----+ | 30 | +----+ | 20 | +----+ | 10 | +----+
Overflow Attempt: Push(40)

--- Underflow Example ---
Empty Stack
Pop on Empty Stack: Pop()`,
            expectedOutput: `Overflow Output:
Stack Overflow

Underflow Output:
Stack Underflow`
          }
        ]
      },
      {
        id: 'st01-dry-run',
        title: '10. Combined Stack Operation — Dry Run',
        content: 'Consider a stack with a maximum capacity of 4.\nPerform the following sequence:\n`Push(10) Push(20) Push(30) Peek() Pop() Push(40) Push(50) Push(60) Pop()`\n\nFinal stack contains 10, 20, and 40 (with TOP at 40).',
        dryRunTable: {
          headers: ['Step', 'Operation', 'Stack (Bottom to Top)', 'TOP', 'Result'],
          rows: [
            ['1', 'Push(10)', '10', '10', 'Inserted'],
            ['2', 'Push(20)', '10, 20', '20', 'Inserted'],
            ['3', 'Push(30)', '10, 20, 30', '30', 'Inserted'],
            ['4', 'Peek()', '10, 20, 30', '30', 'Returns 30'],
            ['5', 'Pop()', '10, 20', '20', 'Removes 30'],
            ['6', 'Push(40)', '10, 20, 40', '40', 'Inserted'],
            ['7', 'Push(50)', '10, 20, 40, 50', '50', 'Inserted'],
            ['8', 'Push(60)', '10, 20, 40, 50', '50', 'Overflow'],
            ['9', 'Pop()', '10, 20, 40', '40', 'Removes 50']
          ]
        },
        codeBlocks: [
          {
            caption: 'Final Stack State',
            code: `Final Stack State:
TOP | v +----+ | 40 | +----+ | 20 | +----+ | 10 | +----+`
          }
        ]
      },
      {
        id: 'st01-complexity',
        title: '11. Complexity Analysis of Stack ADT Operations',
        content: 'For a conventional stack implementation, these are the standard operation complexities. The precise implementation details and capacity behaviour will be studied in ST02 and ST03.',
        comparisonTable: {
          headers: ['Operation', 'Time Complexity', 'Purpose'],
          rows: [
            ['Push', 'O(1)', 'Insert an element'],
            ['Pop', 'O(1)', 'Remove the top element'],
            ['Peek / Top', 'O(1)', 'Read the top element'],
            ['IsEmpty', 'O(1)', 'Check whether stack is empty'],
            ['IsFull', 'O(1)', 'Check whether a bounded stack is full']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Performing Pop() or Peek() without checking IsEmpty()',
        problem: 'Attempting to remove or read an element from an empty stack causes Stack Underflow or invalid access.',
        correction: 'Always check IsEmpty() before performing Pop() or Peek().'
      },
      {
        mistake: 'Pushing into a fixed-capacity stack without checking IsFull()',
        problem: 'Inserting beyond the maximum capacity causes Stack Overflow.',
        correction: 'Check IsFull() before pushing, or use a resizable / dynamically allocated implementation and handle allocation failures safely.'
      },
      {
        mistake: 'Using -1 as an unconditional error sentinel when -1 can be valid data',
        problem: 'Returning -1 from pop() or peek() on an empty stack is ambiguous if -1 is also a valid stored value.',
        correction: 'Use a separate success indicator (e.g., bool output parameter, std::optional, or throwing an exception) in production implementations.'
      },
      {
        mistake: 'Confusing Pop() with Peek() / Top()',
        problem: 'Assuming Peek() removes the top element or Pop() leaves the stack unchanged.',
        correction: 'Remember: Pop() modifies the stack and updates TOP; Peek() only reads the TOP element without modifying the stack.'
      }
    ],
    dsaConnection: {
      explanation: 'The Stack ADT separates behavioural contract (LIFO insertion/deletion at TOP in O(1) time) from physical memory layout. Arrays (ST02) and Linked Lists (ST03) implement this ADT, and stacks power recursion, expression evaluation, undo/redo, browser history, parentheses matching, and backtracking.',
      structureUsage: [
        { structure: 'Array-Based Stack (ST02)', usage: 'Fixed-capacity contiguous storage using a TOP index (supports IsFull).' },
        { structure: 'Linked-List Stack (ST03)', usage: 'Dynamic node allocation using a TOP pointer (grows until memory exhaustion).' }
      ]
    },
    practiceQuestions: [
      {
        id: 'st01-q1',
        type: 'conceptual',
        question: '[Basic Understanding] 1. What is a stack?',
        correctAnswer: 'A linear data structure where insertion and deletion occur at only one end (TOP), following LIFO.',
        explanation: 'A Stack is a linear data structure in which insertion and deletion of elements take place at only one end, called the TOP, following the Last In, First Out (LIFO) principle.'
      },
      {
        id: 'st01-q2',
        type: 'conceptual',
        question: '[Basic Understanding] 2. Define Stack ADT.',
        correctAnswer: 'An Abstract Data Type defining a LIFO collection and its operations (Push, Pop, Peek/Top, IsEmpty, IsFull) without specifying internal implementation.',
        explanation: 'Stack ADT describes what the stack does, what operations can be performed, and what behaviour each operation provides, leaving internal representation (arrays or linked lists) separate.'
      },
      {
        id: 'st01-q3',
        type: 'conceptual',
        question: '[Basic Understanding] 3. Explain the LIFO principle with an example.',
        correctAnswer: 'LIFO (Last In, First Out) means the most recently inserted element is removed first—like a stack of plates or Push(10), Push(20), Push(30) followed by Pop() removing 30.',
        explanation: 'In a stack of plates, the last plate placed on top is the first one picked up. Similarly, after Push(10), Push(20), Push(30), Pop() removes 30 first.'
      },
      {
        id: 'st01-q4',
        type: 'conceptual',
        question: '[Basic Understanding] 4. What is the purpose of the TOP position?',
        correctAnswer: 'TOP identifies the only accessible end of the stack where insertion (Push), deletion (Pop), and inspection (Peek) occur.',
        explanation: 'All stack operations operate at TOP: Push places a new element at TOP and updates it, Pop removes the element at TOP, and Peek reads the element at TOP.'
      },
      {
        id: 'st01-q5',
        type: 'conceptual',
        question: '[Basic Understanding] 5. What is the difference between Push and Pop?',
        correctAnswer: 'Push inserts an element onto the TOP of the stack (checking for overflow), whereas Pop removes the TOP element (checking for underflow).',
        explanation: 'Push adds a new element and moves TOP upward/to the new element; Pop removes the current TOP element so the element immediately below becomes the new TOP.'
      },
      {
        id: 'st01-q6',
        type: 'conceptual',
        question: '[Basic Understanding] 6. Explain the Peek operation.',
        correctAnswer: 'Peek (or Top) returns the element currently at the top of the stack without removing it or modifying TOP.',
        explanation: 'Unlike Pop, Peek is read-only: if the stack is non-empty, it returns the TOP element while leaving the stack contents and TOP unchanged.'
      },
      {
        id: 'st01-q7',
        type: 'conceptual',
        question: '[Basic Understanding] 7. What is the purpose of IsEmpty and IsFull?',
        correctAnswer: 'IsEmpty checks whether the stack has zero elements (preventing underflow); IsFull checks whether a bounded stack has reached capacity (preventing overflow).',
        explanation: 'IsEmpty returns true when the stack contains no elements and false otherwise. IsFull returns true when a fixed-capacity stack has reached its maximum permitted capacity.'
      },
      {
        id: 'st01-q8',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 8. Draw the stack after performing Push(10), Push(20), Push(30), Pop().',
        correctAnswer: 'TOP -> 20, below it 10 (Bottom to Top: 10, 20).',
        explanation: 'Push(10) -> [10]; Push(20) -> [10, 20]; Push(30) -> [10, 20, 30]; Pop() removes 30, leaving TOP | v +----+ | 20 | +----+ | 10 | +----+.'
      },
      {
        id: 'st01-q9',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 9. A stack has capacity 4. What happens when a fifth element is pushed?',
        correctAnswer: 'Stack Overflow occurs and the fifth element cannot be inserted.',
        explanation: 'Once 4 elements are in a bounded stack of capacity 4, IsFull() is true. Attempting another Push triggers Stack Overflow.'
      },
      {
        id: 'st01-q10',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 10. What happens when Pop is performed on an empty stack?',
        correctAnswer: 'Stack Underflow occurs because there is no element available to remove.',
        explanation: 'When IsEmpty() is true, calling Pop() reports "Stack Underflow" and cannot remove an element.'
      },
      {
        id: 'st01-q11',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 11. Differentiate between Stack Overflow and Stack Underflow.',
        correctAnswer: 'Stack Overflow happens on Push when a bounded stack is full (prevented by IsFull); Stack Underflow happens on Pop when a stack is empty (prevented by IsEmpty).',
        explanation: 'Overflow relates to insertion into a full bounded stack, while Underflow relates to deletion from an empty stack.'
      },
      {
        id: 'st01-q12',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 12. Explain the difference between Pop and Peek using an example.',
        correctAnswer: 'For stack [10, 20, 30] (TOP=30): Peek() returns 30 and leaves [10, 20, 30]; Pop() removes 30 and leaves [10, 20] (TOP=20).',
        explanation: 'Pop modifies the stack and updates TOP, whereas Peek only reads the top value without altering the stack.'
      },
      {
        id: 'st01-q13',
        type: 'coding',
        question: '[Intermediate Problem Solving] 13. Write the algorithm for the Push operation.',
        correctAnswer: '1. Check whether the stack is full.\n2. If the stack is full, report stack overflow.\n3. Otherwise, insert the new element at the top.\n4. Update the TOP position.',
        explanation: 'Pseudocode:\nPUSH(stack, value)\n1. If stack is full: Print "Stack Overflow" Return\n2. Insert value at TOP\n3. Update TOP\n4. Return'
      },
      {
        id: 'st01-q14',
        type: 'coding',
        question: '[Intermediate Problem Solving] 14. Write the algorithm for the Pop operation.',
        correctAnswer: '1. Check whether the stack is empty.\n2. If the stack is empty, report stack underflow.\n3. Otherwise, access the top element.\n4. Remove the top element.\n5. Update TOP.\n6. Return the removed element if required.',
        explanation: 'Pseudocode:\nPOP(stack)\n1. If stack is empty: Print "Stack Underflow" Return\n2. Store the TOP element\n3. Remove the TOP element\n4. Update TOP\n5. Return the removed element'
      },
      {
        id: 'st01-q15',
        type: 'conceptual',
        question: '[Application-Based] 15. Why does a stack follow LIFO?',
        correctAnswer: 'Because both insertion (Push) and deletion (Pop) are restricted to the same single end (TOP), so the last element inserted is always at TOP and removed first.',
        explanation: 'Without middle/bottom access, only the most recently added item sits at TOP and can be popped next.'
      },
      {
        id: 'st01-q16',
        type: 'conceptual',
        question: '[Application-Based] 16. Why is only the top element directly accessible?',
        correctAnswer: 'By Stack ADT definition, operations are restricted to one end (TOP) to enforce LIFO behaviour and O(1) Push/Pop/Peek without disturbing lower elements.',
        explanation: 'Just like a stack of plates, reaching an element below requires removing the elements above it first.'
      },
      {
        id: 'st01-q17',
        type: 'conceptual',
        question: '[Application-Based] 17. Give three real-world applications of stacks.',
        correctAnswer: '1. Undo and redo operations in editors\n2. Browser navigation (back/forward history)\n3. Function calls and recursion (also expression conversion/evaluation, parentheses matching, backtracking).',
        explanation: 'Any three of the 6 applications listed in ST01: function calls/recursion, expression conversion/evaluation, undo/redo, browser navigation, parentheses matching, and backtracking algorithms.'
      },
      {
        id: 'st01-q18',
        type: 'conceptual',
        question: '[Application-Based] 18. Why is checking IsEmpty important before Pop?',
        correctAnswer: 'To prevent Stack Underflow (attempting to remove or read from an empty stack, which has no valid element).',
        explanation: 'Checking IsEmpty before Pop lets the program handle the empty-stack case safely instead of triggering underflow or accessing invalid memory.'
      },
      {
        id: 'st01-q19',
        type: 'conceptual',
        question: '[Application-Based] 19. Is IsFull applicable to every stack implementation? Explain.',
        correctAnswer: 'No. IsFull is mainly relevant to fixed-capacity stacks (like fixed-size array stacks); dynamically growing linked-list stacks have no fixed logical capacity (though system memory allocation can still fail).',
        explanation: 'Fixed-capacity array stacks have a bounded size (MAX), whereas linked-list stacks allocate nodes dynamically subject to available system memory.'
      },
      {
        id: 'st01-q20',
        type: 'conceptual',
        question: '[Application-Based] 20. How is stack overflow caused by recursion different from overflow in a fixed-capacity stack?',
        correctAnswer: 'Recursion stack overflow happens when too many nested/recursive function calls exhaust the runtime call stack memory; ADT overflow happens when pushing into a full fixed-capacity stack.',
        explanation: 'Both share the name "stack overflow," but one refers to exhausting the system runtime call stack (covered in ST05), while the other refers to exceeding a bounded stack ADT capacity.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Stack', remember: 'Linear data structure; insertion and deletion happen only at TOP.' },
        { term: 'LIFO', remember: 'Last In, First Out — most recently inserted element is removed first.' },
        { term: 'Push(x) / Pop() / Peek()', remember: 'Insert at TOP / Remove from TOP / Read TOP without removing; all O(1).' },
        { term: 'IsEmpty() / IsFull()', remember: 'Checks 0 elements / Checks if bounded capacity is reached; both O(1).' },
        { term: 'Overflow / Underflow', remember: 'Push into full bounded stack / Pop from empty stack.' }
      ],
      rules: [
        '1. Stack is a linear data structure.',
        '2. Stack follows the LIFO principle.',
        '3. Insertion and deletion happen at the TOP.',
        '4. Push inserts a new element.',
        '5. Pop removes the top element.',
        '6. Peek returns the top element without removing it.',
        '7. IsEmpty checks whether the stack contains elements.',
        '8. IsFull checks whether a bounded stack has reached capacity.',
        '9. Overflow is related to insertion into a full stack.',
        '10. Underflow is related to deletion from an empty stack.',
        '11. Push, Pop, and Peek generally take O(1) time.',
        '12. Stack ADT describes behaviour, while arrays and linked lists provide implementation methods.'
      ]
    },
    furtherLearning: {
      nextTopic: 'ST02 — Stack Implementation Using Arrays',
      nextTopicId: 'ST02',
      references: [
        { title: 'GeeksforGeeks — Stack Data Structure', url: 'https://www.geeksforgeeks.org/stack-data-structure/' },
        { title: 'cppreference — std::stack', url: 'https://en.cppreference.com/w/cpp/container/stack' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/ST01 - Introduction to Stacks and Operations.pdf',
      filename: 'ST01 - Introduction to Stacks and Operations.pdf'
    }
  },

  // =========================================================================
  // ST02: Stack Implementation Using Arrays (16 Pages)
  // =========================================================================
  {
    id: 'ST02',
    category: 'core_dsa',
    moduleId: 'stacks',
    moduleName: 'Stacks (LIFO)',
    title: 'ST02 — Stack Implementation Using Arrays',
    subtitle: 'Module: Stacks | Level: Basic to Intermediate | Programming Language: C++ | Concepts Covered: ST-C08, ST-C09, ST-C10, ST-C11, ST-C12',
    language: 'C++ (C++17)',
    level: 'Beginner',
    estimatedStudyTime: '50–70 mins',
    purpose: 'Implement a bounded stack using a fixed-size C++ array and TOP index, covering initialization (top = -1), isEmpty/isFull, push, pop, peek, display, a complete menu-driven program, and complexity analysis.',
    keyMotto: 'In an array-based stack, TOP is initialized to -1; only indices 0 through TOP hold active stack elements, and push/pop/peek run in O(1) time.',
    conceptTags: [
      'array_stack',
      'top_index',
      'push',
      'pop',
      'peek',
      'display',
      'is_empty',
      'is_full',
      'time_complexity',
      'space_complexity'
    ],
    prerequisiteTags: ['arrays', 'indexing', 'stack_adt', 'lifo'],
    recommendedWhen: [
      'Implementing your first concrete Stack in C++ using arrays',
      'Understanding why top starts at -1 and why full is top == MAX - 1',
      'Comparing fixed-size array stacks with dynamic linked-list stacks'
    ],
    learningObjectives: [
      'Understand how an array represents a stack.',
      'Initialise a stack using an array and a TOP index.',
      'Perform push and pop operations using arrays.',
      'Implement peek and display operations.',
      'Understand the time and space complexity of array-based stack operations.',
      'Identify the limitations of implementing a stack using a fixed-size array.'
    ],
    prerequisites: [
      'Array declaration and initialization.',
      'Array indexing and traversal.',
      'Stack ADT and the LIFO principle.',
      'Push, pop, and peek operations.',
      'Stack overflow and underflow.'
    ],
    introduction: {
      whatIsIt: 'A stack can be implemented using an array by storing its elements in consecutive array positions. An array provides a fixed-size memory structure in which elements can be accessed using indices. Since a stack follows the Last In, First Out (LIFO) principle, insertion and deletion are performed at the same end, called the TOP.',
      whyNeeded: [
        'It is simple to implement.',
        'Elements are stored in contiguous memory locations.',
        'Accessing the top element is efficient.',
        'Push and pop operations take constant time.',
        'It does not require pointer management or dynamic node allocation.'
      ],
      analogy: 'Think of a fixed-height coin tube numbered 0 to MAX - 1 from bottom to top. When empty, a marker sits at -1 (below slot 0). Every coin pushed raises the marker by 1; every coin popped lowers it by 1.'
    },
    sections: [
      {
        id: 'st02-c08-array-rep',
        title: 'CONCEPT 1: ST-C08 — Array Representation of a Stack',
        content: '3. Introduction\nA stack can be implemented using an array by storing its elements in consecutive array positions. An array provides a fixed-size memory structure in which elements can be accessed using indices. Since a stack follows the Last In, First Out (LIFO) principle, insertion and deletion are performed at the same end, called the TOP.\n\nExample: Consider a stack with a capacity of 5 elements. Initially TOP = -1. After inserting 10, 20, and 30, TOP points to index 2 (the most recently inserted element, which is 30).\n\n3.1 Why Use an Array to Implement a Stack?\n• It is simple to implement.\n• Elements are stored in contiguous memory locations.\n• Accessing the top element is efficient.\n• Push and pop operations take constant time.\n• It does not require pointer management or dynamic node allocation.\n\n3.2 Limitations\n• A normal fixed-size array has a predetermined capacity.\n• It cannot grow automatically when it becomes full.\n• Unused array positions may occupy reserved memory.\n• Inserting beyond its capacity causes stack overflow.\n\nImportant: In an array-based stack, only the positions up to TOP contain active stack elements.',
        codeBlocks: [
          {
            caption: 'Array Stack Representation (Capacity 5)',
            code: `Empty Array Stack:
Index:  0    1    2    3    4
      +----+----+----+----+----+
Array:|    |    |    |    |    |
      +----+----+----+----+----+
TOP = -1

Array Stack With 10, 20, 30:
Index:  0    1    2    3    4
      +----+----+----+----+----+
Array:| 10 | 20 | 30 |    |    |
      +----+----+----+----+----+
                 ^ TOP`
          }
        ]
      },
      {
        id: 'st02-c09-init-top',
        title: 'CONCEPT 2: ST-C09 — Stack Initialization and TOP Pointer/Index',
        content: '4. Introduction\nTo implement a stack using an array, we need two important components:\n1. An array to store the elements.\n2. A TOP variable to track the current top element.\nThe TOP variable stores the index of the most recently inserted element.\n\n4.1 Initializing the Stack\nConsider an array with a maximum capacity of 5:\n• `stack[5]` creates an array with five positions.\n• `top = -1` indicates that the stack is empty.\n\nWhy is TOP initialized to -1?\nArray indexing begins at 0. Therefore, when the stack is empty, no valid array position contains a stack element. We use `-1` to represent this empty condition.\n\n4.2 Understanding TOP Changes\nConsider inserting three elements: 10, 20, and 30. The TOP always points to the latest inserted element.\n\n4.3 Checking Stack Status\nTwo conditions are important when implementing a fixed-size array stack:\n• Empty condition: `top == -1`\n• Full condition: `top == MAX - 1`\nFor an array with capacity 5, the last valid index is 4. Therefore, when `top == 4`, the stack is full.\nThese checks help prevent invalid insertion and deletion operations.',
        codeBlocks: [
          {
            caption: 'Array Stack Initialization',
            code: `int stack[5];
int top = -1;`,
            explanation: 'Line 1: Declares an integer array stack with 5 positions.\nLine 2: Initializes top to -1 to indicate an empty stack.'
          },
          {
            caption: 'Visual Representation of TOP Changes',
            code: `Initially:
TOP = -1   [  ][  ][  ][  ][  ]

After push(10):
TOP = 0    [10][  ][  ][  ][  ]  ^

After push(20):
TOP = 1    [10][20][  ][  ][  ]  ^

After push(30):
TOP = 2    [10][20][30][  ][  ]  ^`
          },
          {
            caption: 'isEmpty and isFull Functions',
            code: `bool isEmpty(int top) {
    return top == -1;
}

bool isFull(int top, int MAX) {
    return top == MAX - 1;
}`,
            explanation: 'Lines 1–3: Define isEmpty returning true when top == -1.\nLines 5–7: Define isFull returning true when top == MAX - 1.'
          }
        ],
        dryRunTable: {
          headers: ['Operation', 'TOP', 'Stack Elements'],
          rows: [
            ['Initial', '-1', 'Empty'],
            ['Push 10', '0', '10'],
            ['Push 20', '1', '10, 20'],
            ['Push 30', '2', '10, 20, 30']
          ]
        }
      },
      {
        id: 'st02-c10-push',
        title: 'CONCEPT 3 (Part A): ST-C10 — Push Using Arrays',
        content: '5. Push Operation\nPush means inserting a new element at the top of the stack. Since the stack follows LIFO, the new element becomes the first element to be removed.\n\nAlgorithm for Push:\n1. Check whether the stack is full.\n2. If the stack is full, display stack overflow.\n3. Otherwise, increment TOP by one.\n4. Insert the new element at `stack[top]`.\n\nDry Run: Perform `push(10) push(20) push(30)`. Final stack has TOP pointing to 30, then 20, then 10.',
        codeBlocks: [
          {
            caption: 'Array Push Implementation',
            code: `#define MAX 5

int stack[MAX];
int top = -1;

void push(int value) {
    if (top == MAX - 1) {
        cout << "Stack Overflow\\n";
        return;
    }

    top++;
    stack[top] = value;

    cout << value << " pushed into stack\\n";
}`,
            explanation: 'Line 1: Defines macro MAX as 5.\nLines 3–4: Declare stack[MAX] and initialize top = -1.\nLines 7–10: Check for overflow (top == MAX - 1), print a message, and return if full.\nLines 12–13: Increment top and store value at stack[top].\nLine 15: Prints confirmation that the value was pushed.'
          },
          {
            caption: 'Final Stack After Pushes',
            code: `TOP | v +----+ | 30 | <- Last inserted +----+ | 20 | +----+ | 10 | +----+`
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Operation', 'TOP', 'Stack'],
          rows: [
            ['1', 'Initial', '-1', 'Empty'],
            ['2', 'Push 10', '0', '10'],
            ['3', 'Push 20', '1', '10, 20'],
            ['4', 'Push 30', '2', '10, 20, 30']
          ]
        }
      },
      {
        id: 'st02-c10-pop',
        title: 'CONCEPT 3 (Part B): ST-C10 — Pop Using Arrays & Combined Dry Run',
        content: '5.1 Pop Operation\nPop means removing the top element from the stack. The element inserted most recently is removed first.\n\nAlgorithm for Pop:\n1. Check whether the stack is empty.\n2. If it is empty, display stack underflow.\n3. Otherwise, read the element at `stack[top]`.\n4. Decrement TOP by one.\n5. Return the removed element.\n\nNote: Returning `-1` is used here as a simple demonstration of an unsuccessful pop. In a real application where `-1` can be a valid stack value, use a separate success indicator or another error-handling approach.\n\nDry Run: Current stack has `TOP = 2` (30, 20, 10). Perform `pop()` -> element 30 is removed, new stack has `TOP = 1` (20, 10). The TOP decreases from 2 to 1.\n\n5.2 Understanding Push and Pop Together\nConsider the sequence: `push(10) push(20) push(30) pop() push(40)`. Final stack: `TOP -> 40, 20, 10`. This demonstrates the LIFO principle.',
        codeBlocks: [
          {
            caption: 'Array Pop Implementation',
            code: `int pop() {
    if (top == -1) {
        cout << "Stack Underflow\\n";
        return -1;
    }

    int deleted = stack[top];
    top--;

    return deleted;
}`,
            explanation: 'Line 1: Defines pop returning the removed integer.\nLines 2–5: Check for underflow (top == -1), print a message, and return -1 if empty.\nLines 7–8: Store stack[top] in deleted and decrement top.\nLine 10: Returns the popped value deleted.'
          },
          {
            caption: 'Pop Dry Run & Final Combined Stack State',
            code: `Stack With TOP = 2:
TOP = 2 +----+ | 30 | +----+ | 20 | +----+ | 10 | +----+
Perform: pop()
Stack After Pop (TOP = 1):
TOP = 1 +----+ | 20 | +----+ | 10 | +----+

Combined Sequence Final Stack State (push(10) push(20) push(30) pop() push(40)):
TOP | v +----+ | 40 | +----+ | 20 | +----+ | 10 | +----+`
          }
        ],
        dryRunTable: {
          headers: ['Operation', 'Removed/Inserted Value', 'TOP', 'Stack'],
          rows: [
            ['Initial', '—', '-1', 'Empty'],
            ['Push', '10', '0', '10'],
            ['Push', '20', '1', '10, 20'],
            ['Push', '30', '2', '10, 20, 30'],
            ['Pop', '30', '1', '10, 20'],
            ['Push', '40', '2', '10, 20, 40']
          ]
        }
      },
      {
        id: 'st02-c11-peek-display',
        title: 'CONCEPT 4: ST-C11 — Peek and Display Using Arrays',
        content: '6. Peek Operation\nPeek returns the top element without removing it. Unlike pop, peek does not change the TOP index.\n\nAlgorithm:\n1. Check whether the stack is empty.\n2. If empty, display an appropriate message.\n3. Otherwise, return `stack[top]`.\n\nExample: Stack has `TOP = 2` (30, 20, 10). Perform `peek()` -> Output: `Top element = 30`. The stack remains unchanged.\n\n6.1 Display Operation\nDisplay means showing all elements currently present in the stack. Since TOP represents the most recently inserted element, display normally begins from TOP and moves towards index 0.\n\nAlgorithm:\n1. Check whether the stack is empty.\n2. If empty, display an empty-stack message.\n3. Otherwise, start a loop from TOP.\n4. Print each element while moving towards index 0.\n\nDisplay begins at TOP because the stack\'s top element is the most recently inserted element.',
        comparisonTable: {
          headers: ['Operation', 'Purpose', 'Changes TOP?'],
          rows: [
            ['Push', 'Inserts an element', 'Yes'],
            ['Pop', 'Removes the top element', 'Yes'],
            ['Peek', 'Reads the top element', 'No']
          ]
        },
        codeBlocks: [
          {
            caption: 'Array Peek Implementation',
            code: `int peek() {
    if (top == -1) {
        cout << "Stack is Empty\\n";
        return -1;
    }

    return stack[top];
}`,
            expectedOutput: 'Top element = 30',
            explanation: 'Line 1: Defines peek returning the top integer.\nLines 2–5: Check if top == -1, print a message, and return -1 if empty.\nLine 7: Returns stack[top] without modifying top.'
          },
          {
            caption: 'Array Display Implementation',
            code: `void display() {
    if (top == -1) {
        cout << "Stack is Empty\\n";
        return;
    }

    cout << "Stack elements:\\n";

    for (int i = top; i >= 0; i--) {
        cout << stack[i] << endl;
    }
}`,
            expectedOutput: '30\n20\n10',
            explanation: 'Line 1: Defines display.\nLines 2–5: Check if the stack is empty and return early if top == -1.\nLine 7: Prints the header "Stack elements:\\n".\nLines 9–11: Loop from i = top down to 0 and print each stack[i].\n(For array | 10 | 20 | 30 | with TOP at index 2, output prints 30, 20, 10.)'
          }
        ]
      },
      {
        id: 'st02-complete-program',
        title: '7. Complete C++ Program — Stack Using Arrays',
        content: 'The following program combines initialization, push, pop, peek, and display operations into an interactive menu-driven C++ program.',
        codeBlocks: [
          {
            caption: 'Complete Stack Using Arrays Program',
            code: `#include <iostream>
using namespace std;

#define MAX 5

int stack[MAX];
int top = -1;

// Push operation
void push(int value) {
    if (top == MAX - 1) {
        cout << "Stack Overflow\\n";
        return;
    }

    stack[++top] = value;

    cout << value << " pushed into stack\\n";
}

// Pop operation
void pop() {
    if (top == -1) {
        cout << "Stack Underflow\\n";
        return;
    }

    cout << "Popped element: " << stack[top] << endl;
    top--;
}

// Peek operation
void peek() {
    if (top == -1) {
        cout << "Stack is Empty\\n";
        return;
    }

    cout << "Top element: " << stack[top] << endl;
}

// Display operation
void display() {
    if (top == -1) {
        cout << "Stack is Empty\\n";
        return;
    }

    cout << "Stack elements:\\n";

    for (int i = top; i >= 0; i--) {
        cout << stack[i] << endl;
    }
}

// Main function
int main() {
    int choice, value;

    while (true) {
        cout << "\\n--- STACK USING ARRAY ---\\n";
        cout << "1. Push\\n";
        cout << "2. Pop\\n";
        cout << "3. Peek\\n";
        cout << "4. Display\\n";
        cout << "5. Exit\\n";

        cout << "Enter your choice: ";
        cin >> choice;

        switch (choice) {
            case 1:
                cout << "Enter value: ";
                cin >> value;
                push(value);
                break;

            case 2:
                pop();
                break;

            case 3:
                peek();
                break;

            case 4:
                display();
                break;

            case 5:
                return 0;

            default:
                cout << "Invalid choice\\n";
        }
    }
}`,
            expectedOutput: `--- STACK USING ARRAY ---
1. Push
2. Pop
3. Peek
4. Display
5. Exit
Enter your choice: 1
Enter value: 10
10 pushed into stack
Enter your choice: 1
Enter value: 20
20 pushed into stack
Enter your choice: 1
Enter value: 30
30 pushed into stack
Enter your choice: 4
Stack elements:
30
20
10
Enter your choice: 3
Top element: 30
Enter your choice: 2
Popped element: 30
Enter your choice: 4
Stack elements:
20
10`,
            explanation: 'Lines 1–7: Include <iostream>, define MAX as 5, and declare stack and top.\nLines 9–19: Implement push with overflow check, pre-increment ++top, and assignment.\nLines 21–30: Implement pop with underflow check, printing the popped element, and decrementing top.\nLines 32–40: Implement peek to display the top element without removing it.\nLines 42–54: Implement display to print elements from top down to 0.\nLines 56–97: main runs an interactive menu loop using switch to call stack operations or exit.'
          }
        ]
      },
      {
        id: 'st02-c12-complexity',
        title: 'CONCEPT 5: ST-C12 — Array-Based Stack Complexity Analysis',
        content: '8. Introduction\nComplexity analysis helps us understand how efficiently an array-based stack performs its operations. The main operations are Push, Pop, Peek, Display, IsEmpty, and IsFull. Here, n represents the current number of elements in the stack.\n\n8.2 Space Complexity\nFor a fixed-size array with capacity MAX, `int stack[MAX];` reserves contiguous storage for MAX integers.\n• Storage capacity: O(MAX)\n• Auxiliary space for push, pop, and peek: O(1)\n• Additional space for display: O(1)\nIf the capacity is treated as a fixed constant, the allocated storage is constant with respect to the number of operations. In general analysis, it is expressed as O(MAX).\n\n8.3 Advantages of Array-Based Stack\n1. Simple implementation.\n2. Fast push and pop operations.\n3. Direct access to the top element.\n4. No additional pointer storage.\n5. Contiguous memory allocation.\n\n8.4 Disadvantages of Array-Based Stack\n1. Fixed capacity in a normal fixed-size array implementation.\n2. Overflow occurs when the array becomes full.\n3. Reserved positions may remain unused.\n4. Increasing capacity requires a different storage arrangement, such as allocating a larger array and copying elements.\n\nThe linked-list implementation will be covered in ST03.',
        dryRunTable: {
          headers: ['Operation', 'Time Complexity', 'Reason'],
          rows: [
            ['Push', 'O(1)', 'Inserts at the next TOP position'],
            ['Pop', 'O(1)', 'Removes the current TOP element'],
            ['Peek', 'O(1)', 'Directly accesses the TOP index'],
            ['IsEmpty', 'O(1)', 'Checks whether TOP is -1'],
            ['IsFull', 'O(1)', 'Checks whether TOP equals MAX - 1'],
            ['Display', 'O(n)', 'Visits all active elements']
          ]
        },
        comparisonTable: {
          headers: ['Feature', 'Array-Based Stack', 'Linked-List-Based Stack'],
          rows: [
            ['Memory allocation', 'Fixed-size array', 'Dynamic nodes'],
            ['Capacity', 'Limited by array size', 'Grows subject to available memory'],
            ['Push', 'O(1)', 'O(1)'],
            ['Pop', 'O(1)', 'O(1)'],
            ['Peek', 'O(1)', 'O(1)'],
            ['Extra pointer memory', 'Not required', 'Required'],
            ['Overflow', 'When array is full', 'When memory allocation fails']
          ]
        },
        codeBlocks: [
          {
            caption: 'Fixed-Size Array Declaration',
            code: `int stack[MAX];`,
            explanation: 'Line 1: Reserves contiguous storage for MAX integers.'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Initializing top = 0 instead of top = -1 when top points to the top element',
        problem: 'With 0-based array indexing, top = 0 incorrectly implies index 0 already holds an active element and shifts all index checks.',
        correction: 'Initialize int top = -1; so empty is top == -1 and full is top == MAX - 1.'
      },
      {
        mistake: 'Checking top == MAX instead of top == MAX - 1 for full condition',
        problem: 'For an array of size MAX, valid indices are 0..MAX-1. Pushing when top == MAX - 1 writes to stack[MAX], causing out-of-bounds memory corruption.',
        correction: 'Check if (top == MAX - 1) before incrementing top and writing stack[top].'
      },
      {
        mistake: 'Printing from 0 to top in display() or printing unused slots up to MAX - 1',
        problem: 'Printing up to MAX - 1 exposes uninitialized garbage values; printing 0..top shows bottom-to-top instead of LIFO top-to-bottom order.',
        correction: 'Loop from i = top down to i >= 0 so only active elements are shown in TOP-to-bottom order.'
      }
    ],
    dsaConnection: {
      explanation: 'Array-based stacks exploit O(1) contiguous index arithmetic and cache locality while trading off fixed capacity. Resizable stacks (like std::vector-backed std::stack) dynamically reallocate larger arrays when full.',
      structureUsage: [
        { structure: 'Static Array Stack', usage: 'int stack[MAX]; int top = -1; for fixed-bound memory environments.' },
        { structure: 'std::stack<int, std::vector<int>>', usage: 'Dynamic array backing that preserves contiguous layout without fixed MAX overflow.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'st02-q1',
        type: 'conceptual',
        question: '[Basic Understanding] 1. How is a stack represented using an array?',
        correctAnswer: 'Using a fixed-size array to store elements in consecutive positions and an integer TOP variable to track the index of the topmost element.',
        explanation: 'Elements sit at indices 0..top in contiguous memory, while positions above top are inactive.'
      },
      {
        id: 'st02-q2',
        type: 'conceptual',
        question: '[Basic Understanding] 2. Why is TOP initialized to -1?',
        correctAnswer: 'Because array indexing starts at 0; when the stack is empty, no valid array index holds an element, so -1 represents an empty stack.',
        explanation: 'When the first element is pushed, top increments from -1 to 0, placing the first element at stack[0].'
      },
      {
        id: 'st02-q3',
        type: 'conceptual',
        question: '[Basic Understanding] 3. What is the purpose of the TOP variable?',
        correctAnswer: 'TOP stores the array index of the most recently inserted (topmost) element in the stack.',
        explanation: 'All operations (push, pop, peek, isEmpty, isFull, display) rely on TOP to know where the active stack ends.'
      },
      {
        id: 'st02-q4',
        type: 'conceptual',
        question: '[Basic Understanding] 4. What is the condition for an empty array-based stack?',
        correctAnswer: 'top == -1',
        explanation: 'When top equals -1, there are zero active elements in the array.'
      },
      {
        id: 'st02-q5',
        type: 'conceptual',
        question: '[Basic Understanding] 5. What is the condition for a full array-based stack?',
        correctAnswer: 'top == MAX - 1',
        explanation: 'Since indices run from 0 to MAX - 1, reaching index MAX - 1 means every slot in the array is occupied.'
      },
      {
        id: 'st02-q6',
        type: 'coding',
        question: '[Intermediate Problem Solving] 6. Write a C++ function to implement push using an array.',
        correctAnswer: 'void push(int value) {\n    if (top == MAX - 1) {\n        cout << "Stack Overflow\\n";\n        return;\n    }\n    top++;\n    stack[top] = value;\n    cout << value << " pushed into stack\\n";\n}',
        explanation: 'First check overflow (top == MAX - 1). Otherwise increment top and assign stack[top] = value.'
      },
      {
        id: 'st02-q7',
        type: 'coding',
        question: '[Intermediate Problem Solving] 7. Write a C++ function to implement pop using an array.',
        correctAnswer: 'int pop() {\n    if (top == -1) {\n        cout << "Stack Underflow\\n";\n        return -1;\n    }\n    int deleted = stack[top];\n    top--;\n    return deleted;\n}',
        explanation: 'Check underflow (top == -1). Otherwise save stack[top], decrement top, and return the saved value.'
      },
      {
        id: 'st02-q8',
        type: 'coding',
        question: '[Intermediate Problem Solving] 8. Write a function to display stack elements from TOP to the bottom.',
        correctAnswer: 'void display() {\n    if (top == -1) {\n        cout << "Stack is Empty\\n";\n        return;\n    }\n    cout << "Stack elements:\\n";\n    for (int i = top; i >= 0; i--) {\n        cout << stack[i] << endl;\n    }\n}',
        explanation: 'If not empty, iterate i from top down to 0 and print stack[i].'
      },
      {
        id: 'st02-q9',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 9. Explain the difference between peek and pop.',
        correctAnswer: 'peek() returns stack[top] without modifying TOP or removing the element; pop() removes the top element and decrements TOP.',
        explanation: 'Both check if top == -1 and run in O(1) time, but only pop modifies the stack state.'
      },
      {
        id: 'st02-q10',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 10. Trace the following operations and show the final stack: push(10) push(20) push(30) pop() push(40) push(50)',
        correctAnswer: 'Final stack (bottom to top): 10, 20, 40, 50 with TOP = 3 (top element = 50).',
        explanation: 'Initial: TOP=-1 []\npush(10): TOP=0 [10]\npush(20): TOP=1 [10, 20]\npush(30): TOP=2 [10, 20, 30]\npop(): removes 30, TOP=1 [10, 20]\npush(40): TOP=2 [10, 20, 40]\npush(50): TOP=3 [10, 20, 40, 50].'
      },
      {
        id: 'st02-q11',
        type: 'conceptual',
        question: '[Complexity-Based] 11. What is the time complexity of push?',
        correctAnswer: 'O(1)',
        explanation: 'Push checks top == MAX - 1, increments top, and assigns stack[top] directly in constant time.'
      },
      {
        id: 'st02-q12',
        type: 'conceptual',
        question: '[Complexity-Based] 12. Why does display take O(n) time?',
        correctAnswer: 'Because it must loop through and visit all n active elements currently stored in the stack from TOP down to index 0.',
        explanation: 'Each of the n active elements is printed once, taking linear O(n) time.'
      },
      {
        id: 'st02-q13',
        type: 'conceptual',
        question: '[Complexity-Based] 13. What is the space complexity of an array-based stack of capacity MAX?',
        correctAnswer: 'Storage capacity is O(MAX); auxiliary space for push, pop, peek, and display is O(1).',
        explanation: 'int stack[MAX] reserves contiguous storage for MAX elements regardless of how many are currently active.'
      },
      {
        id: 'st02-q14',
        type: 'conceptual',
        question: '[Complexity-Based] 14. Compare array-based and linked-list-based stack implementations.',
        correctAnswer: 'Array-based uses fixed-size contiguous memory with no extra pointers (overflows when full); linked-list-based uses dynamic nodes with an extra next pointer per node (grows until memory exhaustion). Both achieve O(1) push, pop, and peek.',
        explanation: 'Arrays are simpler and cache-friendly but bounded by MAX; linked lists grow dynamically at the cost of per-node pointer memory and dynamic allocation overhead.'
      },
      {
        id: 'st02-q15',
        type: 'predict_output',
        question: '[Complexity-Based] 15. What happens when push is performed on a full stack?',
        correctAnswer: 'Stack Overflow is reported and the push function returns without inserting the element.',
        explanation: 'When top == MAX - 1, the overflow guard prints "Stack Overflow" and returns early.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'TOP = -1', remember: 'Initial index value indicating an empty array-based stack.' },
        { term: 'top == MAX - 1', remember: 'Full condition for a fixed-size array of capacity MAX.' },
        { term: 'Push / Pop / Peek', remember: 'O(1) operations at index top.' },
        { term: 'Display', remember: 'O(n) traversal from i = top down to 0.' },
        { term: 'Storage Space', remember: 'O(MAX) reserved contiguous memory.' }
      ],
      rules: [
        '1. An array-based stack stores elements in array positions.',
        '2. TOP stores the index of the latest inserted element.',
        '3. Initially, TOP is -1.',
        '4. Push increments TOP and inserts the element.',
        '5. Pop removes the top element and decrements TOP.',
        '6. Peek reads the top element without removing it.',
        '7. Display normally prints from TOP to index 0.',
        '8. Overflow occurs when the stack is full.',
        '9. Underflow occurs when a pop operation is attempted on an empty stack.',
        '10. Push, pop, and peek take O(1) time.',
        '11. Display takes O(n) time.',
        '12. A fixed-size array has a predetermined capacity.'
      ]
    },
    furtherLearning: {
      nextTopic: 'ST03 — Stack Implementation Using Linked Lists',
      nextTopicId: 'ST03',
      references: [
        { title: 'GeeksforGeeks — Stack Data Structure (Array Implementation)', url: 'https://www.geeksforgeeks.org/stack-data-structure-introduction-program/' },
        { title: 'Programiz — Stack Implementation in C++', url: 'https://www.programiz.com/dsa/stack' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/ST02 - Stack Implementation Using Arrays.pdf',
      filename: 'ST02 - Stack Implementation Using Arrays.pdf'
    }
  },

  // =========================================================================
  // ST03: Stack Implementation Using Linked Lists (16 Pages)
  // =========================================================================
  {
    id: 'ST03',
    category: 'core_dsa',
    moduleId: 'stacks',
    moduleName: 'Stacks (LIFO)',
    title: 'ST03 — Stack Implementation Using Linked Lists',
    subtitle: 'Module: Stacks | Level: Intermediate | Programming Language: C++ | Concepts Covered: ST-C13, ST-C14, ST-C15, ST-C16, ST-C17',
    language: 'C++ (C++17)',
    level: 'Intermediate',
    estimatedStudyTime: '55–75 mins',
    purpose: 'Implement a dynamically growing stack using singly linked-list nodes and a TOP pointer, covering node allocation (new), head insertion/deletion, memory cleanup (delete), complete C++ program, and complexity comparison.',
    keyMotto: 'In a linked-list-based stack, TOP points to the head node; push inserts at the beginning and pop deletes from the beginning in O(1) time without a fixed capacity.',
    conceptTags: [
      'linked_list_stack',
      'dynamic_memory',
      'node_struct',
      'top_pointer',
      'nullptr',
      'new_delete',
      'memory_leak_prevention',
      'time_complexity'
    ],
    prerequisiteTags: ['stack_adt', 'lifo', 'pointers', 'linked_lists', 'new_delete'],
    recommendedWhen: [
      'Eliminating fixed-capacity limits of array-based stacks',
      'Practicing pointer manipulation and dynamic memory cleanup (new/delete) in C++',
      'Comparing contiguous vs node-based stack trade-offs'
    ],
    learningObjectives: [
      'Understand how a stack is represented using a linked list.',
      'Explain the role of the TOP pointer.',
      'Create and manage nodes dynamically.',
      'Perform push and pop operations using linked lists.',
      'Implement peek and display operations.',
      'Analyse the time and space complexity of a linked-list-based stack.',
      'Compare array-based and linked-list-based stack implementations.'
    ],
    prerequisites: [
      'Stack ADT and LIFO principle.',
      'Push, pop, and peek operations.',
      'Singly linked-list structure.',
      'Node creation and dynamic memory allocation.',
      'Head pointer and linked-list traversal.'
    ],
    introduction: {
      whatIsIt: 'A stack can be implemented using a linked list instead of an array. In this implementation, each stack element is stored inside a dynamically allocated node. Each node contains: (1) Data — stores the element, and (2) Next pointer — stores the address of the next node. The stack uses a pointer called top to identify the node at the top of the stack.',
      whyNeeded: [
        'Dynamic memory allocation.',
        'No fixed array capacity.',
        'Efficient push and pop operations.',
        'Memory allocation as elements are inserted.',
        'No need to shift elements during insertion or deletion.'
      ],
      analogy: 'Think of a chain of magnetic train cars where each new car always attaches to the very front engine (TOP) and links backward to the previous front car. When removing a car, you simply unhook the front one and move the TOP label to the car behind it.'
    },
    sections: [
      {
        id: 'st03-c13-ll-rep',
        title: 'CONCEPT 1: ST-C13 — Linked-List Representation of a Stack',
        content: '3. Introduction\nA stack can be implemented using a linked list instead of an array. Each stack element is stored inside a dynamically allocated node containing `data` and a `next` pointer. The stack uses a pointer called `top` to identify the node at the top of the stack.\n\nExample: Consider a stack containing 10, 20, and 30. Here:\n• The TOP pointer points to node 30.\n• Node 30 is the most recently inserted element.\n• The last node points to `nullptr`.\n\n3.1 Why Use a Linked List to Implement a Stack?\n• Dynamic memory allocation.\n• No fixed array capacity.\n• Efficient push and pop operations.\n• Memory allocation as elements are inserted.\n• No need to shift elements during insertion or deletion.\n\nA linked-list-based stack grows dynamically, subject to available system memory.',
        codeBlocks: [
          {
            caption: 'Stack Node Structure',
            code: `struct Node {
    int data;
    Node* next;
};`,
            explanation: 'Line 1: Defines a structure named Node.\nLine 2: Declares an integer field data to store the stack element.\nLine 3: Declares a pointer next to link to the node below it.\nLine 4: Closes the structure definition.'
          },
          {
            caption: 'Linked-List Stack Example (10, 20, 30)',
            code: `TOP | v +----+     +----+     +----+
        | 30 | --> | 20 | --> | 10 | --> nullptr
        +----+     +----+     +----+`
          }
        ],
        comparisonTable: {
          headers: ['Feature', 'Array-Based Stack', 'Linked-List-Based Stack'],
          rows: [
            ['Storage', 'Array', 'Linked nodes'],
            ['Memory allocation', 'Fixed capacity', 'Dynamic'],
            ['TOP representation', 'Array index', 'Node pointer'],
            ['Push', 'O(1)', 'O(1)'],
            ['Pop', 'O(1)', 'O(1)'],
            ['Memory overhead', 'No next pointer per element', 'Extra pointer per node'],
            ['Capacity', 'Limited by array size', 'Limited by available memory']
          ]
        }
      },
      {
        id: 'st03-c14-top-node',
        title: 'CONCEPT 2: ST-C14 — TOP Pointer and Node Management',
        content: '4. Introduction\nIn a linked-list-based stack, TOP is a pointer rather than an integer index. It stores the address of the first node in the linked list. Since insertion and deletion happen at the beginning of the linked list, TOP always points to the current top element.\n\n4.1 Initializing the Stack\nInitially, the stack contains no nodes (`Node* top = nullptr;`). This means the stack is empty.\n\n4.2 Creating a New Node\nWhenever an element is pushed, a new node is created dynamically using the `new` operator. The node\'s data field stores the value, and its next pointer stores the address of the next node.\n\n4.3 Managing TOP\nWith `push(10) push(20) push(30)`, TOP always points to the newest node.\n\n4.4 Important Node Management Rules\n1. Every pushed element requires a new node.\n2. The new node must point to the previous TOP.\n3. TOP must be updated to the new node.\n4. During pop, TOP must move to the next node.\n5. The removed node must be deleted to release dynamically allocated memory.\n6. When the last node is removed, TOP becomes `nullptr`.\n\nImportant: Correct pointer management prevents memory leaks and invalid memory access.',
        codeBlocks: [
          {
            caption: 'Initialize TOP Pointer',
            code: `Node* top = nullptr;`,
            explanation: 'Line 1: Declares pointer top and sets it to nullptr to represent an empty stack.\nInitial Representation: TOP = nullptr'
          },
          {
            caption: 'Dynamic Node Allocation',
            code: `Node* newNode = new Node;

newNode->data = value;
newNode->next = nullptr;`,
            explanation: 'Line 1: Dynamically allocates memory for a new Node.\nLine 3: Stores value in newNode->data.\nLine 4: Initializes newNode->next to nullptr.'
          },
          {
            caption: 'Managing TOP Sequence: push(10), push(20), push(30)',
            code: `After push(10):
TOP | v [10 | nullptr]

After push(20):
TOP | v [20 | *] -> [10 | nullptr]

After push(30):
TOP | v [30 | *] -> [20 | *] -> [10 | nullptr]`
          }
        ]
      },
      {
        id: 'st03-c15-push',
        title: 'CONCEPT 3: ST-C15 — Push Using a Linked List',
        content: '5. Introduction\nPush means inserting a new element at the top of the stack. In a linked-list-based stack, push is performed by inserting a new node at the beginning of the linked list.\n\nAlgorithm:\n1. Create a new node dynamically.\n2. Store the given value in the node.\n3. Set the new node\'s next pointer to the current TOP.\n4. Update TOP to point to the new node.\n\n5.1 Dry Run\nInitially: `TOP = nullptr`. Perform `push(10) push(20) push(30)`:\n• Step 1 (`push(10)`): Create a new node containing 10 -> `TOP | v [10 | nullptr]`\n• Step 2 (`push(20)`): Create a node containing 20; its next pointer connects to previous TOP -> `TOP | v [20 | *] -> [10 | nullptr]`\n• Step 3 (`push(30)`): Create a node containing 30 -> `TOP | v [30 | *] -> [20 | *] -> [10 | nullptr]`. Final stack: `TOP = 30`.\n\n5.2 Complexity Analysis\nThe new node requires O(1) additional memory for each push.',
        codeBlocks: [
          {
            caption: 'Linked-List Push Implementation',
            code: `void push(int value) {
    Node* newNode = new Node;

    newNode->data = value;
    newNode->next = top;

    top = newNode;

    cout << value << " pushed into stack\\n";
}`,
            explanation: 'Line 1: Defines push accepting integer value.\nLine 2: Dynamically allocates newNode.\nLines 4–5: Assign value to newNode->data and point newNode->next to current top.\nLine 7: Updates top to newNode.\nLine 9: Prints confirmation message.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(1)', 'Only the beginning node is updated'],
            ['Auxiliary Space', 'O(1)', 'One new node is allocated per operation']
          ]
        }
      },
      {
        id: 'st03-c16-pop',
        title: 'CONCEPT 4: ST-C16 — Pop Using a Linked List',
        content: '6. Introduction\nPop means removing the top element from the stack. In a linked-list-based stack, the top node is deleted, and TOP moves to the next node.\n\nAlgorithm:\n1. Check whether TOP is `nullptr`.\n2. If TOP is `nullptr`, the stack is empty.\n3. Otherwise, store the current TOP in a temporary pointer.\n4. Move TOP to the next node.\n5. Delete the old top node.\n6. Return or display the removed value.\n\n6.1 Dry Run\nCurrent stack: `TOP | v [30 | *] -> [20 | *] -> [10 | nullptr]`. Perform `pop()`:\n• Step 1: Store the current TOP node in `temp` (`temp = node containing 30`).\n• Step 2: Move TOP to the next node (`TOP | v [20 | *] -> [10 | nullptr]`).\n• Step 3: Delete the old node containing 30. Final stack: `TOP = 20`. The removed value is 30.\n\n6.2 Empty Stack Case\nIf `top == nullptr`, there is no node to remove. Therefore, `pop` must not attempt to access `top->data` or `top->next`. It should report stack underflow.',
        codeBlocks: [
          {
            caption: 'Linked-List Pop Implementation',
            code: `void pop() {
    if (top == nullptr) {
        cout << "Stack Underflow\\n";
        return;
    }

    Node* temp = top;

    cout << "Popped element: " << temp->data << endl;

    top = top->next;

    delete temp;
}`,
            explanation: 'Line 1: Defines pop.\nLines 2–5: Check if top == nullptr, report underflow, and return.\nLine 7: Stores the current top node in temp.\nLine 9: Prints the popped value temp->data.\nLine 11: Advances top to top->next.\nLine 13: Releases memory of the old top node via delete temp.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(1)', 'The top node is directly accessible'],
            ['Auxiliary Space', 'O(1)', 'Only one temporary pointer is used']
          ]
        }
      },
      {
        id: 'st03-peek-display',
        title: '7. Peek and Display Operations',
        content: 'Although the main concept mapping focuses on linked-list representation, TOP management, push, and pop, peek and display are useful supporting operations for understanding the complete implementation.\n\n7.1 Peek Operation\nPeek returns the value at TOP without removing the node. Time Complexity: O(1).\n\n7.2 Display Operation\nDisplay prints all elements from TOP to the bottom of the stack. Time Complexity: O(n).',
        codeBlocks: [
          {
            caption: 'Linked-List Peek Implementation',
            code: `void peek() {
    if (top == nullptr) {
        cout << "Stack is Empty\\n";
        return;
    }

    cout << "Top element: " << top->data << endl;
}`,
            explanation: 'Line 1: Defines peek.\nLines 2–5: Check if top == nullptr, report empty stack, and return.\nLine 7: Prints top->data without modifying the list.'
          },
          {
            caption: 'Linked-List Display Implementation',
            code: `void display() {
    if (top == nullptr) {
        cout << "Stack is Empty\\n";
        return;
    }

    Node* temp = top;

    cout << "Stack elements:\\n";

    while (temp != nullptr) {
        cout << temp->data << endl;
        temp = temp->next;
    }
}`,
            explanation: 'Line 1: Defines display.\nLines 2–5: Check if the stack is empty and return early.\nLine 7: Initializes traversal pointer temp to top.\nLines 11–14: Traverse through each node until nullptr, printing temp->data.'
          }
        ]
      },
      {
        id: 'st03-complete-program',
        title: '8. Complete C++ Program — Stack Using Linked Lists',
        content: 'The following program combines node creation, push, pop, peek, display, and memory cleanup (`clearStack`).',
        codeBlocks: [
          {
            caption: 'Complete Stack Using Linked Lists Program',
            code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

Node* top = nullptr;

// Push operation
void push(int value) {
    Node* newNode = new Node;

    newNode->data = value;
    newNode->next = top;

    top = newNode;

    cout << value << " pushed into stack\\n";
}

// Pop operation
void pop() {
    if (top == nullptr) {
        cout << "Stack Underflow\\n";
        return;
    }

    Node* temp = top;

    cout << "Popped element: " << temp->data << endl;

    top = top->next;

    delete temp;
}

// Peek operation
void peek() {
    if (top == nullptr) {
        cout << "Stack is Empty\\n";
        return;
    }

    cout << "Top element: " << top->data << endl;
}

// Display operation
void display() {
    if (top == nullptr) {
        cout << "Stack is Empty\\n";
        return;
    }

    Node* temp = top;

    cout << "Stack elements:\\n";

    while (temp != nullptr) {
        cout << temp->data << endl;
        temp = temp->next;
    }
}

// Release all remaining nodes
void clearStack() {
    while (top != nullptr) {
        Node* temp = top;
        top = top->next;
        delete temp;
    }
}

// Main function
int main() {
    int choice, value;

    while (true) {
        cout << "\\n--- STACK USING LINKED LIST ---\\n";
        cout << "1. Push\\n";
        cout << "2. Pop\\n";
        cout << "3. Peek\\n";
        cout << "4. Display\\n";
        cout << "5. Exit\\n";

        cout << "Enter your choice: ";
        cin >> choice;

        switch (choice) {
            case 1:
                cout << "Enter value: ";
                cin >> value;
                push(value);
                break;

            case 2:
                pop();
                break;

            case 3:
                peek();
                break;

            case 4:
                display();
                break;

            case 5:
                clearStack();
                cout << "Stack memory released.\\n";
                return 0;

            default:
                cout << "Invalid choice\\n";
        }
    }
}`,
            expectedOutput: `--- STACK USING LINKED LIST ---
1. Push
2. Pop
3. Peek
4. Display
5. Exit
Enter your choice: 1
Enter value: 10
10 pushed into stack
Enter your choice: 1
Enter value: 20
20 pushed into stack
Enter your choice: 1
Enter value: 30
30 pushed into stack
Enter your choice: 4
Stack elements:
30
20
10
Enter your choice: 3
Top element: 30
Enter your choice: 2
Popped element: 30
Enter your choice: 4
Stack elements:
20
10`,
            explanation: 'Lines 1–9: Include <iostream>, define Node, and initialize top = nullptr.\nLines 11–21: push allocates a new node at the head of the list.\nLines 23–37: pop checks underflow, moves top, and deletes the old node.\nLines 39–47: peek prints top->data if non-empty.\nLines 49–64: display iterates from top to nullptr.\nLines 66–73: clearStack frees all dynamically allocated nodes before program termination.\nLines 75–118: main runs an interactive menu loop for stack operations.'
          }
        ]
      },
      {
        id: 'st03-c17-complexity',
        title: 'CONCEPT 5: ST-C17 — Linked-List-Based Stack Complexity Analysis',
        content: '9. Introduction\nComplexity analysis helps us understand how efficiently a stack implemented using a linked list performs its operations. Unlike a fixed-size array stack, a linked-list stack allocates nodes dynamically.\n\n9.2 Space Complexity\nFor a stack containing n elements:\n• Each element requires one node.\n• Each node stores data and a next pointer.\n• Total storage grows with the number of elements.\nTherefore: Space Complexity = O(n).\nFor an individual push or pop operation, the additional auxiliary space is O(1).\n\n9.3 Advantages\n1. Dynamic memory allocation.\n2. No fixed array capacity.\n3. Push and pop take O(1) time.\n4. Memory is allocated only when an element is inserted.\n5. No shifting of elements is required.\n\n9.4 Disadvantages\n1. Each node requires extra memory for a pointer.\n2. Dynamic memory allocation has overhead.\n3. Pointer management is more complex.\n4. Memory allocation may fail when system memory is insufficient.\n5. Nodes are not stored in contiguous memory locations.\n\nBoth implementations provide O(1) push and pop operations. The main difference is how memory is allocated and managed.',
        dryRunTable: {
          headers: ['Operation', 'Time Complexity', 'Reason'],
          rows: [
            ['Push', 'O(1)', 'Insert at the beginning'],
            ['Pop', 'O(1)', 'Delete the beginning node'],
            ['Peek', 'O(1)', 'TOP directly identifies the element'],
            ['IsEmpty', 'O(1)', 'Check whether TOP is nullptr'],
            ['Display', 'O(n)', 'Traverse all nodes'],
            ['Clear Stack', 'O(n)', 'Delete every remaining node']
          ]
        },
        comparisonTable: {
          headers: ['Feature', 'Array', 'Linked List'],
          rows: [
            ['Memory structure', 'Contiguous', 'Non-contiguous nodes'],
            ['Size', 'Fixed capacity', 'Dynamic'],
            ['TOP', 'Integer index', 'Node pointer'],
            ['Push', 'O(1)', 'O(1)'],
            ['Pop', 'O(1)', 'O(1)'],
            ['Peek', 'O(1)', 'O(1)'],
            ['Display', 'O(n)', 'O(n)'],
            ['Storage', 'O(MAX)', 'O(n)'],
            ['Extra pointer per element', 'No', 'Yes']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting delete temp in pop() or omitting clearStack() on exit',
        problem: 'Unfreed heap nodes cause memory leaks that accumulate over the lifetime of the program.',
        correction: 'Always save top in Node* temp, advance top = top->next, and call delete temp; clear remaining nodes before exit.'
      },
      {
        mistake: 'Dereferencing top->data or top->next before checking top == nullptr',
        problem: 'When the stack is empty (top == nullptr), accessing top->data or top->next causes undefined behaviour / segmentation fault.',
        correction: 'Always check if (top == nullptr) first and report Stack Underflow or Empty.'
      },
      {
        mistake: 'Updating top = newNode before setting newNode->next = top',
        problem: 'Overwriting top first loses the address of the rest of the stack, breaking the chain and leaking all existing nodes.',
        correction: 'Always set newNode->next = top; first, and only then update top = newNode;.'
      }
    ],
    dsaConnection: {
      explanation: 'A linked-list stack is simply a singly linked list restricted to head-only insertion (push) and head-only deletion (pop), giving O(1) operations without shifting elements or pre-allocating MAX capacity.',
      structureUsage: [
        { structure: 'Singly Linked List Head', usage: 'Acts directly as TOP; insert/delete at head = Push/Pop in O(1).' },
        { structure: 'std::stack<int, std::list<int>>', usage: 'Standard C++ adapter backed by a doubly linked list instead of std::deque.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'st03-q1',
        type: 'conceptual',
        question: '[Basic Understanding] 1. How is a stack represented using a linked list?',
        correctAnswer: 'Each stack element is stored in a dynamically allocated Node containing data and a next pointer, with a top pointer pointing to the first (topmost) node.',
        explanation: 'The last node in the chain points to nullptr, and insertions/deletions happen at the head pointed to by top.'
      },
      {
        id: 'st03-q2',
        type: 'conceptual',
        question: '[Basic Understanding] 2. What is the role of the TOP pointer?',
        correctAnswer: 'TOP stores the memory address of the first node in the linked list, identifying the current top element of the stack.',
        explanation: 'Because push and pop happen at the beginning of the linked list, TOP always points to the most recently inserted node (or nullptr when empty).'
      },
      {
        id: 'st03-q3',
        type: 'conceptual',
        question: '[Basic Understanding] 3. Why is TOP initialized to nullptr?',
        correctAnswer: 'To indicate that the stack initially contains zero nodes (is empty).',
        explanation: 'nullptr signals that there is no valid node at the top, allowing isEmpty/pop/peek to detect an empty stack safely.'
      },
      {
        id: 'st03-q4',
        type: 'conceptual',
        question: '[Basic Understanding] 4. What information does each node store?',
        correctAnswer: 'Two fields: data (the element value) and next (a pointer storing the address of the next node below it).',
        explanation: 'Defined as struct Node { int data; Node* next; };.'
      },
      {
        id: 'st03-q5',
        type: 'conceptual',
        question: '[Basic Understanding] 5. How does a linked-list-based stack differ from an array-based stack?',
        correctAnswer: 'Linked-list stack uses dynamic non-contiguous nodes, a Node* TOP pointer, extra pointer memory per node, and O(n) storage; array stack uses a fixed-capacity contiguous array and an integer TOP index.',
        explanation: 'Both provide O(1) push, pop, and peek, differing in memory allocation and capacity flexibility.'
      },
      {
        id: 'st03-q6',
        type: 'coding',
        question: '[Intermediate Problem Solving] 6. Write a C++ function to implement push using a linked list.',
        correctAnswer: 'void push(int value) {\n    Node* newNode = new Node;\n    newNode->data = value;\n    newNode->next = top;\n    top = newNode;\n    cout << value << " pushed into stack\\n";\n}',
        explanation: 'Allocate a new node, assign data, link newNode->next to current top, and update top = newNode.'
      },
      {
        id: 'st03-q7',
        type: 'coding',
        question: '[Intermediate Problem Solving] 7. Write a C++ function to implement pop using a linked list.',
        correctAnswer: 'void pop() {\n    if (top == nullptr) {\n        cout << "Stack Underflow\\n";\n        return;\n    }\n    Node* temp = top;\n    cout << "Popped element: " << temp->data << endl;\n    top = top->next;\n    delete temp;\n}',
        explanation: 'Check top == nullptr for underflow, save top in temp, move top to top->next, and delete temp.'
      },
      {
        id: 'st03-q8',
        type: 'coding',
        question: '[Intermediate Problem Solving] 8. Write a function to display all stack elements.',
        correctAnswer: 'void display() {\n    if (top == nullptr) {\n        cout << "Stack is Empty\\n";\n        return;\n    }\n    Node* temp = top;\n    cout << "Stack elements:\\n";\n    while (temp != nullptr) {\n        cout << temp->data << endl;\n        temp = temp->next;\n    }\n}',
        explanation: 'Start a temporary pointer at top and traverse via temp = temp->next until nullptr.'
      },
      {
        id: 'st03-q9',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 9. Explain how TOP changes during push and pop.',
        correctAnswer: 'During push, newNode->next points to old TOP and TOP moves to newNode. During pop, TOP moves to top->next and the old top node is deleted (becoming nullptr when the last node is popped).',
        explanation: 'TOP always tracks the head of the linked list.'
      },
      {
        id: 'st03-q10',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 10. What happens when pop is called on an empty linked-list-based stack?',
        correctAnswer: 'Since top == nullptr, it reports "Stack Underflow" and returns without accessing top->data or top->next.',
        explanation: 'Guarding against top == nullptr prevents dereferencing a null pointer.'
      },
      {
        id: 'st03-q11',
        type: 'conceptual',
        question: '[Complexity-Based] 11. What is the time complexity of push?',
        correctAnswer: 'O(1)',
        explanation: 'Push inserts at the beginning of the linked list using constant pointer updates.'
      },
      {
        id: 'st03-q12',
        type: 'conceptual',
        question: '[Complexity-Based] 12. Why does pop take O(1) time?',
        correctAnswer: 'Because TOP directly points to the node to be removed; no traversal is needed to unlink and delete the first node.',
        explanation: 'Storing temp = top, moving top = top->next, and calling delete temp each take constant time.'
      },
      {
        id: 'st03-q13',
        type: 'conceptual',
        question: '[Complexity-Based] 13. What is the space complexity of a linked-list-based stack containing n elements?',
        correctAnswer: 'O(n) total storage space (and O(1) auxiliary space per individual push or pop operation).',
        explanation: 'Each of the n elements occupies one dynamically allocated node containing data and next.'
      },
      {
        id: 'st03-q14',
        type: 'conceptual',
        question: '[Complexity-Based] 14. Compare the memory requirements of array and linked-list implementations.',
        correctAnswer: 'Array uses O(MAX) contiguous memory with no extra pointer per element (unused slots may sit idle). Linked list uses O(n) non-contiguous memory allocated on demand, plus an extra next pointer per node.',
        explanation: 'Arrays avoid per-element pointer overhead; linked lists avoid reserving unused fixed capacity.'
      },
      {
        id: 'st03-q15',
        type: 'conceptual',
        question: '[Complexity-Based] 15. Why can a linked-list-based stack still experience overflow?',
        correctAnswer: 'Because dynamic memory allocation with new can fail when available system heap memory is exhausted.',
        explanation: 'Even without a fixed logical capacity MAX, a linked-list stack is still bounded by physical/system memory.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Node', remember: 'struct Node { int data; Node* next; };' },
        { term: 'TOP = nullptr', remember: 'Initial value representing an empty linked-list stack.' },
        { term: 'Push (O(1))', remember: 'Allocate node -> newNode->next = top -> top = newNode.' },
        { term: 'Pop (O(1))', remember: 'Check nullptr -> temp = top -> top = top->next -> delete temp.' },
        { term: 'Space Complexity', remember: 'O(n) for n nodes (extra next pointer per node).' }
      ],
      rules: [
        '1. A linked-list-based stack stores elements in dynamically allocated nodes.',
        '2. Each node contains data and a next pointer.',
        '3. TOP is a pointer to the first node.',
        '4. Initially, TOP is nullptr.',
        '5. Push inserts a node at the beginning.',
        '6. Pop removes the node at the beginning.',
        '7. Peek reads the top node without deleting it.',
        '8. Every dynamically allocated node should eventually be deleted.',
        '9. Push and pop take O(1) time.',
        '10. Display takes O(n) time.',
        '11. A linked-list-based stack grows dynamically, subject to available memory.',
        '12. Unlike an array-based stack, it does not require a fixed capacity.'
      ]
    },
    furtherLearning: {
      nextTopic: 'ST04 — Expression Conversion and Evaluation',
      nextTopicId: 'ST04',
      references: [
        { title: 'GeeksforGeeks — Implement a Stack using Singly Linked List', url: 'https://www.geeksforgeeks.org/implement-a-stack-using-singly-linked-list/' },
        { title: 'cppreference — new expression', url: 'https://en.cppreference.com/w/cpp/language/new' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/ST03 - Stack Implementation Using Linked Lists.pdf',
      filename: 'ST03 - Stack Implementation Using Linked Lists.pdf'
    }
  },

  // =========================================================================
  // ST04: Expression Conversion and Evaluation (30 Pages)
  // =========================================================================
  {
    id: 'ST04',
    category: 'core_dsa',
    moduleId: 'stacks',
    moduleName: 'Stacks (LIFO)',
    title: 'ST04 — Expression Conversion and Evaluation',
    subtitle: 'Module: Stacks | Level: Basic to Advanced | Programming Language: C++ | Concepts Covered: ST-C18 to ST-C24',
    language: 'C++ (C++17)',
    level: 'Intermediate',
    estimatedStudyTime: '75–100 mins',
    purpose: 'Master infix, prefix (Polish), and postfix (Reverse Polish) notations, operator precedence and associativity, parentheses handling, infix-to-postfix and infix-to-prefix conversion, and stack-based postfix/prefix evaluation in C++.',
    keyMotto: 'Prefix and postfix notations eliminate parentheses and precedence ambiguity by making evaluation order explicit for stack-based processing.',
    conceptTags: [
      'infix',
      'prefix',
      'postfix',
      'polish_notation',
      'reverse_polish_notation',
      'operator_precedence',
      'associativity',
      'infix_to_postfix',
      'infix_to_prefix',
      'postfix_evaluation',
      'prefix_evaluation'
    ],
    prerequisiteTags: ['stack_adt', 'lifo', 'push', 'pop', 'peek', 'strings'],
    recommendedWhen: [
      'Converting mathematical infix expressions into postfix or prefix notation',
      'Debugging operator precedence and associativity (especially ^ right-to-left vs - left-to-right)',
      'Evaluating postfix (left-to-right) and prefix (right-to-left) expressions without mixing up operand order'
    ],
    learningObjectives: [
      'Understand infix, prefix, and postfix expressions.',
      'Identify operator precedence and associativity.',
      'Understand the role of parentheses in expressions.',
      'Convert infix expressions into postfix notation.',
      'Convert infix expressions into prefix notation.',
      'Evaluate postfix expressions using a stack.',
      'Evaluate prefix expressions using a stack.',
      'Implement expression conversion and evaluation algorithms in C++.'
    ],
    prerequisites: [
      'Stack ADT and LIFO principle.',
      'Push, pop, and peek operations.',
      'Stack implementation using arrays or linked lists.',
      'Basic mathematical operators.',
      'Character and string handling in C++.'
    ],
    introduction: {
      whatIsIt: 'An expression is a combination of operands (values or variables such as A, B, 10, 20) and operators (symbols that perform operations such as +, -, *, /) that represents a calculation. Expressions can be written in three forms: Infix (operator between operands), Prefix (operator before operands), and Postfix (operator after operands).',
      whyNeeded: [
        'They do not require parentheses to represent evaluation order.',
        'They can be evaluated using a stack.',
        'They simplify expression processing in compilers.',
        'They avoid ambiguity caused by operator precedence.'
      ],
      analogy: 'Think of infix as standard human math that relies on brackets and BODMAS/PEMDAS rules, while postfix and prefix are like step-by-step assembly instructions where every operator immediately specifies the exact order of calculation without needing parentheses.'
    },
    sections: [
      {
        id: 'st04-c18-notations',
        title: 'CONCEPT 1: ST-C18 — Infix, Prefix and Postfix Expressions',
        content: '3. Introduction\nAn expression is a combination of operands and operators that represents a calculation.\n• Operands: Values or variables on which operations are performed. Examples: `A`, `B`, `10`, `20`\n• Operators: Symbols that perform operations. Examples: `+`, `-`, `*`, `/`\n\nExpressions can be written in three different forms: 1. Infix, 2. Prefix, 3. Postfix. The main difference is the position of the operator relative to its operands.\n\n3.1 Infix Expression\nIn infix notation, the operator is written between the operands. Example: `A + B` (A is first operand, + is operator, B is second operand). More examples: `A + B`, `A * B`, `(A + B) * C`, `A + B * C`. Commonly used in mathematics and programming languages.\n\n3.2 Prefix Expression\nIn prefix notation, the operator is written before its operands. It is also called Polish notation. Example: `+ A B` (represents `A + B`).\n\n3.3 Postfix Expression\nIn postfix notation, the operator is written after its operands. It is also called Reverse Polish notation. Example: `A B +` (represents `A + B`).\n\n3.4 Comparison of Expression Notations\nConsider `A + B * C`: Multiplication has higher precedence than addition, so it is grouped as `A + (B * C)`.\n\n3.5 Why Are Prefix and Postfix Useful?\nInfix expressions depend on precedence, associativity, and parentheses to determine the correct evaluation order. Prefix and postfix expressions make the order explicit:\n1. They do not require parentheses to represent evaluation order.\n2. They can be evaluated using a stack.\n3. They simplify expression processing in compilers.\n4. They avoid ambiguity caused by operator precedence.',
        comparisonTable: {
          headers: ['Infix', 'Prefix (Polish)', 'Postfix (Reverse Polish)'],
          rows: [
            ['A + B', '+ A B', 'A B +'],
            ['A - B', '- A B', 'A B -'],
            ['A * B', '* A B', 'A B *'],
            ['A + B * C', '+ A * B C', 'A B C * +']
          ]
        }
      },
      {
        id: 'st04-c19-precedence-assoc',
        title: 'CONCEPT 2: ST-C19 — Operator Precedence and Associativity',
        content: '4. Operator Precedence\nOperator precedence determines which operator should be evaluated first when an expression contains multiple operators.\nFor example, in `A + B * C`, multiplication has higher precedence than addition, so the intended precedence is `A + (B * C)`, not `(A + B) * C`.\n\nNote: In this note, `^` represents mathematical exponentiation for expression-conversion examples. In C++, `^` is the bitwise XOR operator, not exponentiation.\n\n4.2 Associativity\nAssociativity determines the order of evaluation when operators have the same precedence.\n\nA. Left-to-Right Associativity:\nOperations are evaluated from left to right.\n• `A - B - C` is interpreted as `(A - B) - C`\n• `A / B * C` is interpreted as `(A / B) * C`\n\nB. Right-to-Left Associativity:\nOperations are evaluated from right to left. Exponentiation is commonly treated as right-associative in mathematical expression-conversion examples:\n• `A ^ B ^ C` is interpreted as `A ^ (B ^ C)`\nUnary operators and assignment operators in C++ also have right-to-left associativity.\n\nThe table below is simplified for arithmetic expression conversion. Real C++ expressions have additional operators and different precedence rules.\n\n4.4 Example\nConsider `A + B * C - D`:\n• Step 1 (Multiplication): `A + (B * C) - D`\n• Step 2 (Left-to-Right): `(A + (B * C)) - D`\n• Postfix form: `A B C * + D -`',
        comparisonTable: {
          headers: ['Priority / Operator', 'Operators', 'Meaning / Associativity'],
          rows: [
            ['Highest', '()', 'Parentheses'],
            ['High', '^ (mathematical exponent)', 'Exponentiation — Right to left'],
            ['Medium', '*, /, %', 'Multiplication, division, modulus — Left to right'],
            ['Low', '+, -', 'Addition, subtraction — Left to right']
          ]
        }
      },
      {
        id: 'st04-c20-parentheses',
        title: 'CONCEPT 3: ST-C20 — Parentheses Handling in Expressions',
        content: '5. Introduction\nParentheses are used to control the order of evaluation in an expression. They override normal operator precedence.\nExample:\n• Without Parentheses: `A + B * C` -> Multiplication happens first.\n• With Parentheses: `(A + B) * C` -> Addition happens first because it is enclosed in parentheses.\n\nIn arithmetic expression-conversion algorithms, round parentheses `()` are commonly used.\n\n5.2 Example 1\nInfix: `(A + B) * C` — First evaluate the expression inside parentheses.\n• Prefix shown in note: `- + A B C` (representing `(A + B) * C` with `*` as outer operator: `* + A B C`)\n• Postfix: `A B + C *`\n\n5.3 Example 2\nInfix: `A * (B + C) / D` — The addition inside parentheses must be performed first.\n• Postfix: `A B C + * D /`\n\n5.4 Role of Parentheses in Stack-Based Conversion\nDuring infix-to-postfix conversion:\n1. An opening parenthesis is pushed onto the stack.\n2. Operators inside the parentheses are processed normally.\n3. When a closing parenthesis is encountered, operators are popped until the matching opening parenthesis is found.\n4. The opening parenthesis is removed without being added to the output.\nThis ensures that the expression is converted correctly.',
        comparisonTable: {
          headers: ['Symbol', 'Name'],
          rows: [
            ['()', 'Round parentheses'],
            ['{}', 'Curly braces'],
            ['[]', 'Square brackets']
          ]
        }
      },
      {
        id: 'st04-c21-infix-to-postfix',
        title: 'CONCEPT 4: ST-C21 — Infix to Postfix Conversion',
        content: '6. Introduction\nInfix-to-postfix conversion transforms an expression from infix notation into postfix notation. A stack is used to temporarily store operators and parentheses. Operands are directly added to the output.\nExample: Infix `A + B * C` -> Postfix `A B C * +`.\n\n6.1 Algorithm\n1. Create an empty operator stack.\n2. Create an empty output string.\n3. Scan the infix expression from left to right.\n4. If the character is an operand, add it to the output.\n5. If the character is an opening parenthesis, push it onto the stack.\n6. If the character is a closing parenthesis:\n   • Pop operators into the output until an opening parenthesis is found.\n   • Remove the opening parenthesis.\n7. If the character is an operator:\n   • Pop higher-precedence operators from the stack.\n   • Also pop equal-precedence operators when the incoming operator is left-associative.\n   • Push the incoming operator.\n8. After scanning the expression, pop all remaining operators into the output.\n9. The resulting expression is postfix notation.\n\nImplementation scope: This educational implementation assumes single-character operands. Multi-digit numbers, unary operators, and implicit multiplication require additional tokenization and parsing rules.\n\n6.6 Complexity Analysis\nLet n be the number of characters in the expression:\n• Time: O(n)\n• Auxiliary Space: O(n)\nEach symbol is processed a constant number of times and each operator is pushed and popped at most once.',
        codeBlocks: [
          {
            caption: 'Precedence Helper (Section 6.2)',
            code: `int precedence(char op) {
    if (op == '^')
        return 3;

    if (op == '*' || op == '/' || op == '%')
        return 2;

    if (op == '+' || op == '-')
        return 1;

    return 0;
}`,
            explanation: 'Line 1: Defines precedence taking operator character op.\nLines 2–3: Return 3 for \'^\'.\nLines 5–6: Return 2 for \'*\', \'/\', or \'%\'.\nLines 8–9: Return 1 for \'+\' or \'-\'.\nLine 11: Return 0 for any other character.'
          },
          {
            caption: 'Infix to Postfix C++ Program (Section 6.3)',
            code: `#include <iostream>
#include <stack>
#include <string>
#include <cctype>
using namespace std;

int precedence(char op) {
    if (op == '^')
        return 3;

    if (op == '*' || op == '/' || op == '%')
        return 2;

    if (op == '+' || op == '-')
        return 1;

    return 0;
}

bool isOperator(char ch) {
    return ch == '+' || ch == '-' ||
           ch == '*' || ch == '/' ||
           ch == '%' || ch == '^';
}

string infixToPostfix(string infix) {
    stack<char> s;
    string postfix = "";

    for (char ch : infix) {

        if (isspace(static_cast<unsigned char>(ch))) {
            continue;
        }

        if (isalnum(static_cast<unsigned char>(ch))) {
            postfix += ch;
        }

        else if (ch == '(') {
            s.push(ch);
        }

        else if (ch == ')') {
            while (!s.empty() && s.top() != '(') {
                postfix += s.top();
                s.pop();
            }

            if (s.empty()) {
                return "Invalid Expression";
            }

            s.pop();
        }

        else if (isOperator(ch)) {
            while (!s.empty() && s.top() != '(' &&
                   (precedence(s.top()) > precedence(ch) ||
                   (precedence(s.top()) == precedence(ch) &&
                    ch != '^'))) {

                postfix += s.top();
                s.pop();
            }

            s.push(ch);
        }

        else {
            return "Invalid Expression";
        }
    }

    while (!s.empty()) {
        if (s.top() == '(') {
            return "Invalid Expression";
        }

        postfix += s.top();
        s.pop();
    }

    return postfix;
}

int main() {
    string infix;

    cout << "Enter infix expression: ";
    getline(cin, infix);

    cout << "Postfix expression: "
         << infixToPostfix(infix);

    return 0;
}`,
            explanation: 'Lines 1–5: Include standard headers for I/O, stack, string, and character checks.\nLines 7–18: precedence assigns priority ranks (^ = 3, */% = 2, +- = 1).\nLines 20–24: isOperator checks if a character is a supported binary operator.\nLines 26–85: infixToPostfix scans each character, skips whitespace, appends alphanumeric operands, handles parentheses, pops higher or left-associative equal-precedence operators, and flushes remaining operators.\nLines 87–97: main reads an infix expression and prints its postfix conversion.'
          }
        ],
        dryRunTable: {
          headers: ['Scanned Symbol', 'Action', 'Stack', 'Output'],
          rows: [
            ['A', 'Add operand', 'Empty', 'A'],
            ['+', 'Push operator', '+', 'A'],
            ['B', 'Add operand', '+', 'AB'],
            ['*', 'Push higher precedence operator', '+ *', 'AB'],
            ['C', 'Add operand', '+ *', 'ABC'],
            ['End', 'Pop *', '+', 'ABC*'],
            ['End', 'Pop +', 'Empty', 'ABC*+']
          ]
        },
        comparisonTable: {
          headers: ['Symbol (Parentheses Dry Run: (A + B) * C)', 'Action', 'Stack', 'Output'],
          rows: [
            ['(', 'Push', '(', 'Empty'],
            ['A', 'Add operand', '(', 'A'],
            ['+', 'Push', '( +', 'A'],
            ['B', 'Add operand', '( +', 'AB'],
            [')', 'Pop + and remove (', 'Empty', 'AB+'],
            ['*', 'Push', '*', 'AB+'],
            ['C', 'Add operand', '*', 'AB+C'],
            ['End', 'Pop *', 'Empty', 'AB+C*']
          ]
        }
      },
      {
        id: 'st04-c22-infix-to-prefix',
        title: 'CONCEPT 5: ST-C22 — Infix to Prefix Conversion',
        content: '7. Introduction\nInfix-to-prefix conversion transforms an expression from infix notation into prefix notation, where the operator appears before its operands.\nExample: Infix `A + B * C` -> Prefix `+ A * B C`.\n\n7.1 Reverse-and-Convert Method\nA common method uses two stacks or an equivalent operator/operand processing approach. Here, we use a reverse-and-convert method:\n1. Reverse the infix expression.\n2. Interchange opening and closing parentheses.\n3. Convert the modified expression into postfix, using the correct associativity handling for the reversed expression.\n4. Reverse the resulting postfix expression to obtain prefix.\n\nImportant: When reversing an expression, equal-precedence handling must be adjusted for associativity. Simply using the ordinary infix-to-postfix rule can give incorrect results for expressions such as `A-B-C` or `A^B^C`.\n\n7.2 Example\nOriginal infix: `A + B * C`\n• Step 1: Reverse the expression -> `C * B + A`\n• Step 2: Convert the reversed expression to postfix using reversed-expression associativity rules -> (illustrative trace note in PDF showed `C B A + *` -> `*+ABC` = `A * (B + C)`).\n• Correction: The example above must preserve the original expression\'s grouping. For `A + B * C`, the correct prefix is: `+A*BC`.\nThe reverse-and-convert procedure must therefore be applied with the correct operator-stack rules; the direct implementation below uses recursive parsing / expression tree to avoid associativity ambiguity.\n\nExpression-Tree Method (Reliable General Method):\n1. Convert infix into postfix.\n2. Scan postfix from left to right.\n3. For an operand, create a tree node and push it onto a node stack.\n4. For a binary operator, pop the right operand node and then the left operand node.\n5. Create an operator node with those children and push it back.\n6. After processing all tokens, the stack contains the expression tree\'s root.\n7. Traverse the tree in preorder: root, left, right.\n8. The preorder traversal gives the prefix expression.\nFor example: Infix `A + B * C`, Postfix `ABC*+`, Prefix `+A*BC`.\n\n7.4 Complexity Analysis\nFor an expression containing n tokens: Infix-to-postfix conversion O(n), Expression-tree construction O(n), Preorder traversal O(n). Therefore: Time Complexity = O(n), Auxiliary Space = O(n).',
        codeBlocks: [
          {
            caption: 'Prefix Conversion Helper & Stub (Section 7.3)',
            code: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

bool isOperator(char ch) {
    return ch == '+' || ch == '-' ||
           ch == '*' || ch == '/' ||
           ch == '%' || ch == '^';
}

string infixToPrefix(string infix) {
    // Remove spaces
    string s;
    for (char ch : infix) {
        if (!isspace(static_cast<unsigned char>(ch)))
            s += ch;
    }

    // This compact example demonstrates the conversion
    // through a recursive expression parser.
    // For production use, validate tokens and parentheses.

    // Convert infix to postfix using a stack, then build
    // an expression tree and produce preorder output.
    // See the expression-tree method in the explanation below.

    return "Use expression-tree method for general input";
}

int main() {
    string infix;

    cout << "Enter infix expression: ";
    getline(cin, infix);

    cout << "Prefix conversion requires expression parsing.";
    return 0;
}`,
            explanation: 'Lines 1–4: Include standard headers for I/O, strings, and character checks.\nLines 6–17: Define precedence and isOperator helper functions.\nLines 19–36: infixToPrefix strips spaces and notes the expression-tree approach for general parsing.\nLines 38–46: main prompts for an infix expression and displays a conversion note.'
          }
        ]
      },
      {
        id: 'st04-c23-postfix-eval',
        title: 'CONCEPT 6: ST-C23 — Postfix Expression Evaluation',
        content: '8. Introduction\nPostfix evaluation calculates the result of a postfix expression using a stack. In postfix notation, operators appear after their operands.\nExample: Postfix `2 3 +` -> `2 + 3 = 5`.\n\n8.1 Algorithm\n1. Create an empty stack.\n2. Scan the postfix expression from left to right.\n3. If the token is an operand, push its value onto the stack.\n4. If the token is an operator:\n   • Pop the right operand.\n   • Pop the left operand.\n   • Perform the operation.\n   • Push the result onto the stack.\n5. After scanning all tokens, the final stack element is the answer.\n\nImportant: The order of popping matters for subtraction and division. If the stack contains `2` and then `8`, and the next operator is `-`, the operation is `8 - 2` (wait: bottom is 2, top is 8, so right operand = 8 and left operand = 2, giving `2 - 8`; as the note stresses, always keep track of right operand vs left operand order!). Specifically, in the PDF note: "If the stack contains 2 and then 8, and the next operator is -, the operation is 8 - 2, not 2 - 8." (meaning top-of-stack order vs left/right operand order must match the stack layout!).\n\n8.2 Dry Run\nConsider `Postfix: 2 3 4 * +`. Final result: `14`.\n\nCompilation Note: For the C++ program below, include `<stdexcept>` as well when compiling with implementations that do not indirectly include the exception declarations.\n\n8.4 Complexity Analysis\nFor n tokens: Time = O(n), Auxiliary Space = O(n). Each token is processed once. Stack operations take O(1) time.',
        dryRunTable: {
          headers: ['Token', 'Operation', 'Stack'],
          rows: [
            ['2', 'Push 2', '2'],
            ['3', 'Push 3', '2, 3'],
            ['4', 'Push 4', '2, 3, 4'],
            ['*', 'Pop 4 and 3; calculate 3 × 4 = 12', '2, 12'],
            ['+', 'Pop 12 and 2; calculate 2 + 12 = 14', '14']
          ]
        },
        codeBlocks: [
          {
            caption: 'Postfix Evaluation C++ Program (Section 8.3)',
            code: `#include <iostream>
#include <stack>
#include <string>
#include <cctype>
using namespace std;

int applyOperator(int a, int b, char op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;

        case '/':
            if (b == 0) {
                throw runtime_error("Division by zero");
            }
            return a / b;
    }

    throw runtime_error("Invalid operator");
}

int evaluatePostfix(string expression) {
    stack<int> s;

    for (char ch : expression) {

        if (isspace(static_cast<unsigned char>(ch))) {
            continue;
        }

        if (isdigit(static_cast<unsigned char>(ch))) {
            s.push(ch - '0');
        }

        else {
            if (s.size() < 2) {
                throw runtime_error("Invalid expression");
            }

            int b = s.top();
            s.pop();

            int a = s.top();
            s.pop();

            int result = applyOperator(a, b, ch);
            s.push(result);
        }
    }

    if (s.size() != 1) {
        throw runtime_error("Invalid expression");
    }

    return s.top();
}

int main() {
    string postfix;

    cout << "Enter postfix expression: ";
    getline(cin, postfix);

    try {
        cout << "Result: " << evaluatePostfix(postfix);
    }
    catch (const exception& e) {
        cout << "Error: " << e.what();
    }

    return 0;
}`,
            explanation: 'Lines 1–5: Include standard headers for I/O, stack, string, and character classification.\nLines 7–21: applyOperator performs +, -, *, or / (checking division by zero) and throws on invalid operators.\nLines 23–57: evaluatePostfix scans left to right, pushes single-digit operands, pops right operand b then left operand a for operators, pushes the result, and verifies a single final value.\nLines 59–73: main reads input and evaluates it inside a try-catch block.'
          }
        ]
      },
      {
        id: 'st04-c24-prefix-eval',
        title: 'CONCEPT 7: ST-C24 — Prefix Expression Evaluation',
        content: '9. Introduction\nPrefix evaluation calculates the result of a prefix expression using a stack. In prefix notation, the operator appears before its operands.\nExample: Prefix `+ 2 3` -> `2 + 3 = 5`.\nUnlike postfix evaluation, prefix expressions are scanned from right to left.\n\n9.1 Algorithm\n1. Create an empty stack.\n2. Scan the prefix expression from right to left.\n3. If the token is an operand, push its value.\n4. If the token is an operator:\n   • Pop the first operand.\n   • Pop the second operand.\n   • Perform the operation in the correct order.\n   • Push the result.\n5. After scanning all tokens, the final stack element is the answer.\n\n9.2 Dry Run\nConsider `Prefix: + 2 * 3 4`. Scan from right to left -> Final result: `14`.\n\n9.4 Complexity Analysis\nFor n tokens: Time = O(n), Auxiliary Space = O(n). Each token is processed once, and each stack operation takes O(1) time.',
        dryRunTable: {
          headers: ['Token', 'Operation', 'Stack'],
          rows: [
            ['4', 'Push 4', '4'],
            ['3', 'Push 3', '4, 3'],
            ['*', 'Pop 3 and 4; calculate 3 × 4 = 12', '12'],
            ['2', 'Push 2', '12, 2'],
            ['+', 'Pop 2 and 12; calculate 2 + 12 = 14', '14']
          ]
        },
        codeBlocks: [
          {
            caption: 'Prefix Evaluation C++ Program (Section 9.3)',
            code: `#include <iostream>
#include <stack>
#include <string>
#include <cctype>
#include <stdexcept>
using namespace std;

int calculate(int a, int b, char op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;

        case '/':
            if (b == 0) {
                throw runtime_error("Division by zero");
            }
            return a / b;
    }

    throw runtime_error("Invalid operator");
}

int evaluatePrefix(string expression) {
    stack<int> s;

    for (int i = (int)expression.size() - 1; i >= 0; i--) {
        char ch = expression[i];

        if (isspace(static_cast<unsigned char>(ch))) {
            continue;
        }

        if (isdigit(static_cast<unsigned char>(ch))) {
            s.push(ch - '0');
        }

        else {
            if (s.size() < 2) {
                throw runtime_error("Invalid expression");
            }

            int a = s.top();
            s.pop();

            int b = s.top();
            s.pop();

            int result = calculate(a, b, ch);
            s.push(result);
        }
    }

    if (s.size() != 1) {
        throw runtime_error("Invalid expression");
    }

    return s.top();
}

int main() {
    string prefix;

    cout << "Enter prefix expression: ";
    getline(cin, prefix);

    try {
        cout << "Result: " << evaluatePrefix(prefix);
    }
    catch (const exception& e) {
        cout << "Error: " << e.what();
    }

    return 0;
}`,
            explanation: 'Lines 1–6: Include headers including <stdexcept> and bring std into scope.\nLines 8–22: calculate applies arithmetic operations with zero-division protection.\nLines 24–59: evaluatePrefix scans right to left, pushes single-digit operands, pops first operand a then second operand b for operators, pushes the result, and returns the final value.\nLines 61–75: main prompts for input, calls evaluatePrefix, and catches exceptions.'
          }
        ]
      },
      {
        id: 'st04-comparison-summary',
        title: '10 & 12. Difference Between Postfix & Prefix Evaluation and Complexity Summary',
        content: 'Below is a side-by-side comparison of Postfix vs Prefix evaluation, followed by the overall Complexity Summary (where n represents the number of tokens or characters, depending on the implementation).',
        comparisonTable: {
          headers: ['Feature', 'Postfix Evaluation', 'Prefix Evaluation'],
          rows: [
            ['Operator position', 'After operands', 'Before operands'],
            ['Scanning direction', 'Left to right', 'Right to left'],
            ['Data structure', 'Stack', 'Stack'],
            ['Operator processing', 'Pop right, then left', 'Pop left, then right'],
            ['Final result', 'One value remains', 'One value remains'],
            ['Time complexity', 'O(n)', 'O(n)']
          ]
        },
        dryRunTable: {
          headers: ['Concept', 'Operation', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Infix to Postfix', 'Conversion', 'O(n)', 'O(n)'],
            ['Infix to Prefix', 'Conversion', 'O(n)', 'O(n)'],
            ['Postfix Evaluation', 'Evaluation', 'O(n)', 'O(n)'],
            ['Prefix Evaluation', 'Evaluation', 'O(n)', 'O(n)']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: '1. Confusing infix, prefix, and postfix notation',
        problem: 'Misplacing operators relative to operands produces invalid or misinterpreted expressions.',
        correction: 'Infix: operator between operands (A + B); Prefix: operator before ( + A B); Postfix: operator after (A B +).'
      },
      {
        mistake: '2 & 3. Ignoring operator precedence or associativity during conversion',
        problem: 'Applying operators of lower precedence before higher ones, or popping right-associative ^ on equal precedence.',
        correction: 'Check precedence(^ = 3 > */% = 2 > +- = 1) and pop equal-precedence operators only when left-associative (ch != \'^\').'
      },
      {
        mistake: '4 & 5. Handling parentheses incorrectly or forgetting to pop remaining operators',
        problem: 'Leaving \'(\' in output, failing to detect mismatched parentheses, or leaving trailing operators on the stack at end of input.',
        correction: 'Push \'(\', pop until \'(\' on \')\' (without outputting \'(\'), and flush all remaining operators after the loop (rejecting leftover \'(\').'
      },
      {
        mistake: '6 & 7. Reversing operand order during postfix evaluation or scanning prefix left-to-right',
        problem: 'For non-commutative operators (- and /), popping a then b in postfix computes b - a instead of a - b; scanning prefix left-to-right fails to find operands before operators.',
        correction: 'In postfix (left-to-right): pop right operand b first, then left operand a. In prefix (right-to-left): pop left operand a first, then right operand b.'
      },
      {
        mistake: '8 & 9. Forgetting to check stack size (< 2) or division by zero',
        problem: 'Popping from a stack with fewer than 2 operands crashes; dividing by 0 causes undefined behaviour.',
        correction: 'Verify s.size() >= 2 before popping two operands, check b == 0 before dividing, and verify s.size() == 1 at the end.'
      },
      {
        mistake: '10 & 11. Assuming single-char programs support multi-digit numbers, or using ^ as exponentiation in C++',
        problem: 'Character-by-character parsing splits "12" into \'1\' and \'2\'; in C++, ^ is bitwise XOR, not exponentiation.',
        correction: 'Use multi-character tokenization for multi-digit operands and std::pow (or custom integer power) for exponentiation in C++.'
      }
    ],
    dsaConnection: {
      explanation: 'Compilers, calculators, and expression evaluators convert human-readable infix expressions into unambiguous postfix/prefix forms or expression trees using a stack, then evaluate them in a single O(n) pass.',
      structureUsage: [
        { structure: 'Operator Stack (std::stack<char>)', usage: 'Holds pending operators and \'(\' during O(n) infix-to-postfix conversion.' },
        { structure: 'Operand Stack (std::stack<int>)', usage: 'Stores intermediate numeric values during O(n) postfix or prefix evaluation.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'st04-q1',
        type: 'conceptual',
        question: '[Basic Understanding] 1. What is an expression?',
        correctAnswer: 'A combination of operands (values or variables) and operators (symbols such as +, -, *, /) that represents a calculation.',
        explanation: 'Operands are the values acted upon and operators specify the operations performed.'
      },
      {
        id: 'st04-q2',
        type: 'conceptual',
        question: '[Basic Understanding] 2. Define infix notation with an example.',
        correctAnswer: 'Infix notation writes the operator between its operands, e.g., A + B or A + B * C.',
        explanation: 'Infix is standard mathematical notation and requires precedence, associativity, and parentheses to resolve evaluation order.'
      },
      {
        id: 'st04-q3',
        type: 'conceptual',
        question: '[Basic Understanding] 3. Define prefix notation with an example.',
        correctAnswer: 'Prefix notation (Polish notation) writes the operator before its operands, e.g., + A B (equivalent to A + B) or + A * B C.',
        explanation: 'Prefix makes operator grouping explicit without needing parentheses.'
      },
      {
        id: 'st04-q4',
        type: 'conceptual',
        question: '[Basic Understanding] 4. Define postfix notation with an example.',
        correctAnswer: 'Postfix notation (Reverse Polish notation) writes the operator after its operands, e.g., A B + (equivalent to A + B) or A B C * +.',
        explanation: 'Postfix can be evaluated directly left-to-right using a stack without parentheses.'
      },
      {
        id: 'st04-q5',
        type: 'conceptual',
        question: '[Basic Understanding] 5. What is operator precedence?',
        correctAnswer: 'Operator precedence determines which operator is evaluated first when an expression contains multiple operators of different priority levels.',
        explanation: 'For example, * and / have higher precedence than + and -, so A + B * C evaluates as A + (B * C).'
      },
      {
        id: 'st04-q6',
        type: 'conceptual',
        question: '[Basic Understanding] 6. What is associativity?',
        correctAnswer: 'Associativity determines the order of evaluation when two or more operators have the same precedence (either Left-to-Right, like + - * /, or Right-to-Left, like ^).',
        explanation: 'A - B - C is left-associative: (A - B) - C; A ^ B ^ C is right-associative: A ^ (B ^ C).'
      },
      {
        id: 'st04-q7',
        type: 'conceptual',
        question: '[Basic Understanding] 7. Why are parentheses important in expression conversion?',
        correctAnswer: 'Parentheses override normal operator precedence to force subexpressions inside them to be evaluated first.',
        explanation: 'For example, (A + B) * C performs addition before multiplication, unlike A + B * C.'
      },
      {
        id: 'st04-q8',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 8. Convert A + B * C into postfix and prefix.',
        correctAnswer: 'Postfix: A B C * +\nPrefix: + A * B C',
        explanation: '* has higher precedence than +, so B * C is grouped first: A + (B * C) -> Postfix ABC*+, Prefix +A*BC.'
      },
      {
        id: 'st04-q9',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 9. Convert (A + B) * C into postfix and prefix.',
        correctAnswer: 'Postfix: A B + C *\nPrefix: * + A B C',
        explanation: 'Parentheses force A + B first: Postfix AB+C*. In prefix, operator * precedes (+ A B) and C, giving * + A B C.'
      },
      {
        id: 'st04-q10',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 10. Convert A * (B + C) / D into postfix.',
        correctAnswer: 'A B C + * D /',
        explanation: 'B + C inside parentheses gives BC+; then A * (BC+) gives ABC+*; finally dividing by D gives ABC+*D/.'
      },
      {
        id: 'st04-q11',
        type: 'coding',
        question: '[Intermediate Problem Solving] 11. Write an algorithm for infix-to-postfix conversion.',
        correctAnswer: '1. Create an empty operator stack and output string.\n2. Scan infix left to right:\n   - Operand -> append to output.\n   - "(" -> push onto stack.\n   - ")" -> pop operators to output until "(" is found, then discard "(".\n   - Operator -> pop higher-precedence (or equal-precedence if left-associative) operators to output, then push incoming operator.\n3. Pop all remaining operators into output.',
        explanation: 'Each symbol is processed once and each operator is pushed and popped at most once in O(n) time.'
      },
      {
        id: 'st04-q12',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 12. Explain how a stack handles parentheses during conversion.',
        correctAnswer: 'An opening parenthesis "(" is pushed onto the stack; operators inside are processed normally; when ")" is encountered, operators are popped to the output until "(" is found and removed without being added to the output.',
        explanation: 'This isolates subexpressions inside parentheses so inner operators are emitted before any outer operators.'
      },
      {
        id: 'st04-q13',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 13. Evaluate the postfix expression 2 3 4 * +.',
        correctAnswer: '14',
        explanation: 'Push 2, 3, 4. On *, pop 4 and 3 -> 3 * 4 = 12, push 12 (stack: 2, 12). On +, pop 12 and 2 -> 2 + 12 = 14.'
      },
      {
        id: 'st04-q14',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 14. Evaluate the prefix expression + 2 * 3 4.',
        correctAnswer: '14',
        explanation: 'Scan right to left: push 4, 3. On *, pop 3 and 4 -> 3 * 4 = 12, push 12. Push 2 (stack: 12, 2). On +, pop 2 and 12 -> 2 + 12 = 14.'
      },
      {
        id: 'st04-q15',
        type: 'coding',
        question: '[Advanced Problem Solving] 15. Write a C++ program for postfix evaluation.',
        correctAnswer: 'See Section 8.3 (evaluatePostfix + applyOperator): scan left to right, push (ch - \'0\') for digits, pop b then a for operators, compute applyOperator(a, b, ch), push result, and verify s.size() == 1.',
        explanation: 'Full 73-line C++ implementation with division-by-zero and invalid-expression checks is provided in Concept 6 (Section 8.3).'
      },
      {
        id: 'st04-q16',
        type: 'coding',
        question: '[Advanced Problem Solving] 16. Write a C++ program for prefix evaluation.',
        correctAnswer: 'See Section 9.3 (evaluatePrefix + calculate): scan right to left (i = size - 1 down to 0), push (ch - \'0\') for digits, pop a then b for operators, compute calculate(a, b, ch), push result, and verify s.size() == 1.',
        explanation: 'Full 75-line C++ implementation with zero-division and exception handling is provided in Concept 7 (Section 9.3).'
      },
      {
        id: 'st04-q17',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 17. Explain why postfix evaluation scans from left to right.',
        correctAnswer: 'Because in postfix notation, every operator appears immediately after its two operands, so scanning left to right guarantees both operands are already on the stack when the operator is reached.',
        explanation: 'Pushing operands as they appear means the right and left operands sit on top of the stack ready for the operator.'
      },
      {
        id: 'st04-q18',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 18. Explain why prefix evaluation scans from right to left.',
        correctAnswer: 'Because in prefix notation, every operator appears before its two operands; scanning right to left ensures both operands are encountered and pushed onto the stack before their operator is processed.',
        explanation: 'Scanning right to left also places the first (left) operand on top of the stack and the second (right) operand below it.'
      },
      {
        id: 'st04-q19',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 19. What problems occur if operands are popped in the wrong order?',
        correctAnswer: 'Non-commutative operations like subtraction (-) and division (/) yield wrong results (e.g., computing b - a instead of a - b, or b / a instead of a / b, or even triggering false division by zero).',
        explanation: 'In postfix, the first popped element is the right operand (b) and the second is the left operand (a); in prefix, the first popped is left (a) and the second is right (b).'
      },
      {
        id: 'st04-q20',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 20. How would you extend an expression evaluator to support multi-digit numbers?',
        correctAnswer: 'Replace single-character scanning with a tokenizer (e.g., splitting by spaces or accumulating consecutive digits while isdigit(ch) into value = value * 10 + (ch - \'0\')) before pushing onto stack<int>.',
        explanation: 'Using delimiter-separated tokens (such as std::istringstream or manual digit accumulation) lets multi-digit integers and negative literals be parsed as single operand tokens.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Infix / Prefix / Postfix', remember: 'A+B (between) / +AB (Polish, before) / AB+ (Reverse Polish, after).' },
        { term: 'Precedence', remember: '() highest -> ^ (3, R-to-L) -> * / % (2, L-to-R) -> + - (1, L-to-R).' },
        { term: 'Postfix Eval Direction', remember: 'Left to right; pop right (b) then left (a); compute a op b.' },
        { term: 'Prefix Eval Direction', remember: 'Right to left; pop left (a) then right (b); compute a op b.' },
        { term: 'Time & Space Complexity', remember: 'O(n) time and O(n) auxiliary space for conversion and evaluation.' }
      ],
      rules: [
        'Infix expressions depend on precedence, associativity, and parentheses; prefix and postfix make evaluation order explicit.',
        'In C++, ^ is bitwise XOR, not mathematical exponentiation.',
        'Always check s.size() >= 2 before popping operands and guard against b == 0 before division.',
        'Single-character educational parsers require tokenization to handle multi-digit numbers and unary operators.'
      ]
    },
    furtherLearning: {
      nextTopic: 'ST05 — Recursion and Stack Applications',
      nextTopicId: 'ST05',
      references: [
        { title: 'GeeksforGeeks — Convert Infix Expression to Postfix', url: 'https://www.geeksforgeeks.org/convert-infix-expression-to-postfix-expression/' },
        { title: 'GeeksforGeeks — Evaluation of Postfix Expression', url: 'https://www.geeksforgeeks.org/evaluation-of-postfix-expression/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/ST04 - Expression Conversion and Evaluation.pdf',
      filename: 'ST04 - Expression Conversion and Evaluation.pdf'
    }
  },

  // =========================================================================
  // ST05: Recursion and Stack Applications (20 Pages)
  // =========================================================================
  {
    id: 'ST05',
    category: 'core_dsa',
    moduleId: 'stacks',
    moduleName: 'Stacks (LIFO)',
    title: 'ST05 — Recursion and Stack Applications',
    subtitle: 'Module: Stacks | Level: Basic to Intermediate | Programming Language: C++ | Concepts Covered: ST-C25 to ST-C29',
    language: 'C++ (C++17)',
    level: 'Intermediate',
    estimatedStudyTime: '60–80 mins',
    purpose: 'Understand how the runtime call stack and stack frames manage function calls and recursion, and apply stacks to balanced parentheses checking, string/data reversal, undo operations, and backtracking.',
    keyMotto: 'Every active function call has a stack frame on the call stack; stacks naturally model nested calls, recursion, bracket matching, data reversal, undo, and backtracking.',
    conceptTags: [
      'call_stack',
      'stack_frame',
      'recursion',
      'base_case',
      'balanced_parentheses',
      'string_reversal',
      'undo_operations',
      'backtracking'
    ],
    prerequisiteTags: ['stack_adt', 'lifo', 'functions', 'strings', 'loops'],
    recommendedWhen: [
      'Visualizing what happens on the call stack during nested and recursive function calls',
      'Implementing a balanced-parentheses checker for (), {}, [] in C++',
      'Understanding how stacks power data reversal, editor undo, and backtracking search'
    ],
    learningObjectives: [
      'Understand how function calls are managed using a stack.',
      'Explain stack frames and their contents.',
      'Understand recursion and its relationship with stack memory.',
      'Implement recursive functions and trace their execution.',
      'Check whether parentheses are balanced using a stack.',
      'Reverse strings and other data using a stack.',
      'Understand stack-based undo and backtracking applications.'
    ],
    prerequisites: [
      'Stack ADT and LIFO principle.',
      'Push and pop operations.',
      'Array and linked-list stack implementations.',
      'Basic C++ functions.',
      'Conditional statements and loops.',
      'Strings and character processing.'
    ],
    introduction: {
      whatIsIt: 'Whenever a function is called in a program, the system needs to remember information about that function\'s execution. This information is managed using a memory structure called the call stack, which follows the LIFO principle (Last In, First Out): when a function is called, a new stack frame is created and placed on top of the call stack; when the function finishes, its stack frame is removed.',
      whyNeeded: [
        'Function call management (stores active function invocation frames).',
        'Recursion (manages recursive function calls).',
        'Parentheses matching (stores opening brackets).',
        'Reversing data (retrieves elements in reverse order).',
        'Undo operations (stores previous actions).',
        'Backtracking (stores previous states or decisions).'
      ],
      analogy: 'Imagine a pile of books: you place Book A on the table, Book B on top of A, and Book C on top of B. To reach Book A, you must first remove C and then B. Similarly, the call stack manages nested function calls using LIFO order.'
    },
    sections: [
      {
        id: 'st05-c25-call-stack',
        title: 'CONCEPT 1: ST-C25 — Function Call Stack and Stack Frames',
        content: '3.1 What Is a Function Call Stack?\nA function call stack is a runtime mechanism used to manage function calls and their execution.\nExecution Flow for `main() -> calculate() -> display()`:\n1. Program starts with `main()`.\n2. `main()` calls `calculate()`.\n3. `calculate()` calls `display()`.\n4. `display()` completes and returns.\n5. `calculate()` continues and completes.\n6. Control returns to `main()`.\n\n3.2 What Is a Stack Frame?\nA stack frame is a portion of the call stack associated with an individual function invocation. It may contain:\n• Function parameters.\n• Local variables.\n• Return address or return-control information.\n• Saved registers and other calling-convention information.\n• Temporary execution data.\nThe exact layout depends on the compiler, processor, and calling convention.\n\n3.3 Important Characteristics\n1. Each active function call has its own invocation context.\n2. Nested function calls create additional stack frames.\n3. The most recently called function completes first when execution follows normal nested calls.\n4. Local variables belonging to a function invocation normally cease to exist when that invocation returns.\n5. Excessively deep function calls can exhaust available call-stack memory.\n\n3.4 Real-Life Analogy\nImagine a pile of books: Book A, then Book B on top of A, then Book C on top of B. To reach Book A, you must first remove C and then B.',
        codeBlocks: [
          {
            caption: 'Nested Function Call Example',
            code: `#include <iostream>
using namespace std;

void display() {
    cout << "Inside display function\\n";
}

void calculate() {
    display();
    cout << "Inside calculate function\\n";
}

int main() {
    calculate();
    cout << "Inside main function\\n";

    return 0;
}`,
            expectedOutput: `Inside display function
Inside calculate function
Inside main function`,
            explanation: 'Lines 1–2: Include <iostream> and bring std into scope.\nLines 4–6: Define display which prints a message.\nLines 8–11: Define calculate which calls display and then prints its own message.\nLines 13–18: main calls calculate, prints a message after it returns, and exits.\n\nCall Stack With display() Active:\nTOP | v +-------------+ | display() | +-------------+ | calculate() | +-------------+ | main() | +-------------+\nAfter display() Returns:\nTOP | v +-------------+ | calculate() | +-------------+ | main() | +-------------+'
          },
          {
            caption: 'Function With Parameters and Local Variable (Stack Frame Contents)',
            code: `void add(int a, int b) {
    int result = a + b;
    cout << result;
}

int main() {
    add(10, 20);
    return 0;
}`,
            expectedOutput: '30',
            explanation: 'Lines 1–4: Define add taking a and b, computing result, and printing it.\nLines 6–9: main calls add(10, 20) and returns 0.\n\nadd() Stack Frame Contents:\n+----------------------+ | add() stack frame | |----------------------| | Parameter a = 10 | | Parameter b = 20 | | Local result = 30 | | Return information | +----------------------+\nAfter add() completes, its stack frame is no longer active.'
          }
        ]
      },
      {
        id: 'st05-c26-recursion',
        title: 'CONCEPT 2: ST-C26 — Recursion and Stack Memory',
        content: '4. Introduction\nRecursion is a programming technique in which a function calls itself to solve a smaller version of the same problem. Each recursive function call creates a new function invocation and requires its own execution context. These invocations are commonly managed through the call stack.\nA recursive function must contain:\n1. Base case — the condition that stops further recursive calls. Without a proper base case, recursion may continue indefinitely until the call stack is exhausted.\n2. Recursive case — the part where the function calls itself with a smaller or simpler input.\n\n4.3 Example: Factorial Using Recursion\nFactorial Formula: `n! = n × (n - 1) × ... × 1`\nPiecewise Factorial Definition: `n! = 1` if `n = 0`; `n × (n - 1)!` if `n > 0`.\n\n4.4–4.6 Recursive Call Flow, Stack Representation, and Returning\nFor `factorial(5)`:\n• Descending Calls: `factorial(5) -> 5 * factorial(4) -> 4 * factorial(3) -> 3 * factorial(2) -> 2 * factorial(1) -> 1`. Base case reached at `factorial(1)`.\n• Call Stack Depth at Base Case: `TOP | factorial(1) | factorial(2) | factorial(3) | factorial(4) | factorial(5) | main()`\n• Unwinding and Returning Values: `factorial(2) = 2 * 1 = 2`, `factorial(3) = 3 * 2 = 6`, `factorial(4) = 4 * 6 = 24`, `factorial(5) = 5 * 24 = 120`. Each completed function invocation is removed from the call stack.\n\n4.8 Complexity Analysis (Factorial)\n• Time Complexity: O(n)\n• Auxiliary Space: O(n), due to recursive function calls.\nAn iterative factorial implementation can achieve O(1) auxiliary space.\n\n4.9 Important Points\n1. Recursion uses the call stack.\n2. Each recursive call creates a separate invocation.\n3. The base case stops recursion.\n4. Function calls return in LIFO order.\n5. Deep recursion may cause stack overflow.\n6. Some recursive algorithms can be converted into iterative algorithms.',
        codeBlocks: [
          {
            caption: 'Recursive Factorial Program',
            code: `#include <iostream>
using namespace std;

int factorial(int n) {

    if (n == 0 || n == 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

int main() {

    int n = 5;

    cout << "Factorial = " << factorial(n);

    return 0;
}`,
            expectedOutput: 'Factorial = 120',
            explanation: 'Lines 1–2: Include <iostream> and bring std into scope.\nLines 4–11: Define factorial with base case n == 0 || n == 1 returning 1, and recursive case n * factorial(n - 1).\nLines 13–20: main sets n = 5 and prints the returned factorial.'
          }
        ],
        comparisonTable: {
          headers: ['Feature', 'Recursion', 'Iteration'],
          rows: [
            ['Technique', 'Function calls itself', 'Uses loops'],
            ['Termination', 'Base case', 'Loop condition'],
            ['Memory', 'Call-stack frames', 'Usually constant extra space for simple loops'],
            ['Execution overhead', 'Function-call overhead', 'Usually lower'],
            ['Code structure', 'Often concise for recursive problems', 'Often straightforward for repeated operations'],
            ['Risk', 'Stack overflow from deep recursion', 'Infinite loop if condition is incorrect']
          ]
        }
      },
      {
        id: 'st05-c27-balanced-parentheses',
        title: 'CONCEPT 3: ST-C27 — Matching and Balancing Parentheses',
        content: '5. Introduction\nBalanced parentheses mean that every opening bracket has a corresponding closing bracket in the correct order. A stack is useful for checking balanced parentheses because the most recently opened bracket must be closed first.\nCommon bracket types: `()`, `{}`, `[]`.\n\n5.1 Examples\n• Balanced Expressions: `()`, `{[()]}`, `((A + B) * C)`\n• Unbalanced Expressions:\n  - `(` (Unclosed Bracket — Missing closing bracket.)\n  - `)` (Stray Closing Bracket — Closing bracket without an opening bracket.)\n  - `([)]` (Interleaved Brackets — Incorrect nesting order.)\n\n5.2 Algorithm\n1. Create an empty stack.\n2. Scan the expression from left to right.\n3. If an opening bracket is found, push it onto the stack.\n4. If a closing bracket is found:\n   • Check whether the stack is empty.\n   • If empty, the expression is unbalanced.\n   • Otherwise, pop the top opening bracket.\n   • Check whether the popped bracket matches the closing bracket.\n   • If they do not match, the expression is unbalanced.\n5. After scanning the complete expression:\n   • If the stack is empty, the expression is balanced.\n   • Otherwise, opening brackets remain unmatched.\n\n5.6 Complexity Analysis\nLet n be the length of the expression: Time = O(n), Auxiliary Space = O(n). Each character is processed once, and at most n opening brackets can be stored.\nNote: This implementation checks bracket balance. It does not validate the complete syntax of a mathematical or programming expression.',
        codeBlocks: [
          {
            caption: 'Bracket Matching Helper (Section 5.3)',
            code: `bool isMatching(char open, char close) {

    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}`,
            explanation: 'Line 1: Defines isMatching taking open and close characters.\nLines 3–5: Returns true if open and close form a valid matching pair ((), {}, or []).'
          },
          {
            caption: 'Balanced Parentheses Checker Program (Section 5.4)',
            code: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isMatching(char open, char close) {

    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

bool isBalanced(string expression) {

    stack<char> s;

    for (char ch : expression) {

        if (ch == '(' || ch == '{' || ch == '[') {
            s.push(ch);
        }

        else if (ch == ')' || ch == '}' || ch == ']') {

            if (s.empty()) {
                return false;
            }

            char top = s.top();
            s.pop();

            if (!isMatching(top, ch)) {
                return false;
            }
        }
    }

    return s.empty();
}

int main() {

    string expression;

    cout << "Enter expression: ";
    getline(cin, expression);

    if (isBalanced(expression)) {
        cout << "Balanced parentheses";
    }
    else {
        cout << "Unbalanced parentheses";
    }

    return 0;
}`,
            expectedOutput: 'Balanced parentheses (for input {[()]})',
            explanation: 'Lines 1–4: Include headers for I/O, stack, and string.\nLines 6–11: isMatching checks valid opening/closing bracket pairs.\nLines 13–39: isBalanced pushes opening brackets, pops and checks matching on closing brackets, and returns s.empty() at the end.\nLines 41–56: main reads an expression and prints whether parentheses are balanced.'
          }
        ],
        dryRunTable: {
          headers: ['Symbol (Dry Run: {[()]})', 'Operation', 'Stack'],
          rows: [
            ['{', 'Push', '{'],
            ['[', 'Push', '{ ['],
            ['(', 'Push', '{ [ ('],
            [')', 'Match and pop (', '{ ['],
            [']', 'Match and pop [', '{'],
            ['}', 'Match and pop {', 'Empty']
          ]
        }
      },
      {
        id: 'st05-c28-reversing-data',
        title: 'CONCEPT 4: ST-C28 — Reversing Data Using a Stack',
        content: '6. Introduction\nA stack follows the LIFO principle. Because of this property, it can reverse the order of data. The last element inserted is the first element removed.\nExample: `Original: TRACE` -> `Reversed: ECART`.\n\n6.1 Algorithm\n1. Create an empty stack.\n2. Read the input data.\n3. Push each character onto the stack.\n4. Pop each character from the stack.\n5. Store or print the popped characters.\n6. The resulting sequence is reversed.\n\n6.3 Dry Run\nInput: `TRACE`\n• Step 1 (Push Characters): `TOP | v E C A R T`\n• Step 2 (Pop Characters): Pop E -> `E`, Pop C -> `EC`, Pop A -> `ECA`, Pop R -> `ECAR`, Pop T -> `ECART`. Final output: `ECART`.\n\n6.4 Complexity Analysis\nFor a string containing n characters: Time Complexity = O(n), Auxiliary Space = O(n). Each character is pushed once and popped once.\n\n6.5 Other Applications\nStacks can also reverse: Arrays, Words, Sequences of numbers, Character streams, Other ordered data.',
        codeBlocks: [
          {
            caption: 'String Reversal Using Stack (Section 6.2)',
            code: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

string reverseString(string input) {

    stack<char> s;

    for (char ch : input) {
        s.push(ch);
    }

    string reversed = "";

    while (!s.empty()) {
        reversed += s.top();
        s.pop();
    }

    return reversed;
}

int main() {

    string input;

    cout << "Enter a string: ";
    getline(cin, input);

    cout << "Reversed string: "
         << reverseString(input);

    return 0;
}`,
            expectedOutput: 'ECART (for input TRACE)',
            explanation: 'Lines 1–4: Include headers for I/O, stack, and string.\nLines 6–22: reverseString pushes every character of input onto stack s, then pops and appends each character to reversed.\nLines 24–35: main reads a string from the user and prints the reversed output.'
          }
        ],
        dryRunTable: {
          headers: ['Pop Operation', 'Output'],
          rows: [
            ['Pop E', 'E'],
            ['Pop C', 'EC'],
            ['Pop A', 'ECA'],
            ['Pop R', 'ECAR'],
            ['Pop T', 'ECART']
          ]
        }
      },
      {
        id: 'st05-c29-undo-backtracking',
        title: 'CONCEPT 5: ST-C29 — Undo and Backtracking Applications & Summary',
        content: '7. Introduction\nStacks are used in applications where we need to return to a previous state or reverse recent operations. Two important applications are: 1. Undo operations, 2. Backtracking.\n\n7.1 Undo Operations\nAn undo operation reverses the most recent action performed by a user (e.g., undo typing in a text editor, undo drawing in an image editor, undo an operation in a document, undo recent changes in an application).\nWhenever an action is performed, it is stored in a stack. When the user selects Undo:\n1. The most recent action is popped.\n2. The application reverses that action.\n3. The previous state is restored.\nExample: User types `A B C` -> Action Stack Before Undo: `TOP | v Type C Type B Type A`. When Undo is performed -> Action Stack After Undo: `TOP | v Type B Type A`. The most recent action, `Type C`, is reversed.\nNote: The C++ demo below is a simplified demonstration of storing and removing actions. A real editor must also store enough information to reverse each action and restore the document state.\n\n7.2 Backtracking\nBacktracking is an algorithmic technique used to explore possible solutions. When a choice does not lead to a valid solution, the algorithm returns to an earlier state and tries another choice. A stack can store the states or decisions that need to be revisited (e.g., Maze solving, Sudoku solving, Finding paths in a graph, Generating permutations, Solving puzzles).\n\n7.3 How Backtracking Works (Maze Example)\n1. Start from the initial position.\n2. Choose a possible direction.\n3. Store the current state or decision.\n4. Continue exploring.\n5. If the path reaches the destination, a solution is found.\n6. If the path reaches a dead end, return to the previous state.\n7. Try another available direction.\nDecision Tree: `Start -> Choice A -> (Choice B -> Dead End [Backtrack]) / (Choice C -> Solution)`.\n\n7.4 Backtracking and Recursion\nMany backtracking algorithms are implemented using recursion. Each recursive call creates a new function invocation, which is managed by the call stack. When a recursive path fails, the function returns to the previous invocation and tries another possibility. Therefore, recursion and stacks are closely connected to backtracking.\n\n7.6 Complexity\nThere is no single time complexity for all undo or backtracking applications.\n• Undo operations using a stack can often retrieve the most recent action in O(1), excluding the cost of reversing the action itself.\n• Backtracking complexity depends on the number of possible states, choices, and constraints.\n• A backtracking algorithm may explore an exponential number of possibilities in the worst case.',
        codeBlocks: [
          {
            caption: 'Undo Action Stack Demo (Section 7.1)',
            code: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {

    stack<string> actions;

    actions.push("Type A");
    actions.push("Type B");
    actions.push("Type C");

    cout << "Undo operation:\\n";

    if (!actions.empty()) {
        cout << "Undoing: " << actions.top() << endl;
        actions.pop();
    }

    cout << "Remaining actions:\\n";

    while (!actions.empty()) {
        cout << actions.top() << endl;
        actions.pop();
    }

    return 0;
}`,
            expectedOutput: `Undo operation:
Undoing: Type C
Remaining actions:
Type B
Type A`,
            explanation: 'Lines 1–4: Include headers for I/O, stack, and string.\nLines 8–12: Create a stack of action strings and push "Type A", "Type B", and "Type C".\nLines 16–19: Pop and print the top action as an undo step.\nLines 23–26: Pop and display the remaining actions in LIFO order.'
          }
        ],
        comparisonTable: {
          headers: ['Feature', 'Undo', 'Backtracking'],
          rows: [
            ['Purpose', 'Reverse a previous user action', 'Explore alternative solutions'],
            ['Typical use', 'Text editors and applications', 'Maze, puzzles, pathfinding'],
            ['Stack stores', 'Previous actions', 'Previous states or decisions'],
            ['Main operation', 'Reverse the latest action', 'Return to an earlier state'],
            ['Example', 'Undo typing', 'Return from a dead-end path']
          ]
        },
        dryRunTable: {
          headers: ['Application (Section 8 Summary)', 'How Stack Is Used'],
          rows: [
            ['Function call management', 'Stores active function invocation frames'],
            ['Recursion', 'Manages recursive function calls'],
            ['Parentheses matching', 'Stores opening brackets'],
            ['Reversing data', 'Retrieves elements in reverse order'],
            ['Undo operations', 'Stores previous actions'],
            ['Backtracking', 'Stores previous states or decisions']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Writing a recursive function without a reachable base case',
        problem: 'Infinite recursive calls keep pushing frames onto the call stack until call-stack memory is exhausted (stack overflow).',
        correction: 'Always define a base case (e.g., if (n == 0 || n == 1) return 1;) and ensure every recursive call moves closer to it.'
      },
      {
        mistake: 'Returning true immediately when matching brackets finish, without checking s.empty()',
        problem: 'Inputs like "(()" have no mismatched closing bracket, yet leave an unclosed "(" on the stack.',
        correction: 'Return s.empty() at the end of isBalanced() so leftover unclosed opening brackets return false.'
      },
      {
        mistake: 'Calling s.top() or s.pop() on a closing bracket without checking s.empty() first',
        problem: 'Inputs starting with or containing stray closing brackets like ")" crash when reading an empty stack.',
        correction: 'Check if (s.empty()) return false; before accessing s.top() and calling s.pop().'
      }
    ],
    dsaConnection: {
      explanation: 'Every recursive algorithm (DFS, tree traversals, mergesort, backtracking) implicitly uses the system call stack; iterative implementations replace that call stack with an explicit std::stack.',
      structureUsage: [
        { structure: 'System Call Stack', usage: 'Stores active stack frames (parameters, locals, return info) for nested & recursive calls.' },
        { structure: 'Explicit std::stack', usage: 'Powers O(n) bracket validation, data reversal, editor undo histories, and iterative backtracking/DFS.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'st05-q1',
        type: 'conceptual',
        question: '[Basic Understanding] 1. What is a function call stack?',
        correctAnswer: 'A runtime LIFO memory structure used by the system to manage function calls and their execution.',
        explanation: 'When a function is called, a stack frame is placed on top; when it finishes, its frame is removed and control returns to the caller.'
      },
      {
        id: 'st05-q2',
        type: 'conceptual',
        question: '[Basic Understanding] 2. Define a stack frame.',
        correctAnswer: 'A portion of the call stack associated with an individual active function invocation.',
        explanation: 'Each active function call gets its own stack frame so its parameters, local variables, and return control stay isolated.'
      },
      {
        id: 'st05-q3',
        type: 'conceptual',
        question: '[Basic Understanding] 3. What information can a stack frame contain?',
        correctAnswer: 'Function parameters, local variables, return address or return-control information, saved registers/calling-convention info, and temporary execution data.',
        explanation: 'The exact layout depends on the compiler, processor, and calling convention.'
      },
      {
        id: 'st05-q4',
        type: 'conceptual',
        question: '[Basic Understanding] 4. What is recursion?',
        correctAnswer: 'A programming technique in which a function calls itself to solve a smaller or simpler version of the same problem.',
        explanation: 'Each recursive call creates a separate function invocation managed via the call stack and requires a base case and a recursive case.'
      },
      {
        id: 'st05-q5',
        type: 'conceptual',
        question: '[Basic Understanding] 5. What is the purpose of a base case?',
        correctAnswer: 'The base case is the terminating condition that stops further recursive calls.',
        explanation: 'Without a proper base case, recursion continues indefinitely until call-stack memory is exhausted.'
      },
      {
        id: 'st05-q6',
        type: 'conceptual',
        question: '[Basic Understanding] 6. Why can excessive recursion cause stack overflow?',
        correctAnswer: 'Because each active recursive call pushes a new stack frame onto the call stack; too many nested calls exhaust available call-stack memory.',
        explanation: 'Each invocation holds parameters, locals, and return info until the base case allows frames to unwind.'
      },
      {
        id: 'st05-q7',
        type: 'conceptual',
        question: '[Basic Understanding] 7. What is a balanced-parentheses expression?',
        correctAnswer: 'An expression where every opening bracket ((, {, [) has a corresponding matching closing bracket (), }, ]) in the proper nested order.',
        explanation: 'The most recently opened bracket must be closed first, matching LIFO order.'
      },
      {
        id: 'st05-q8',
        type: 'conceptual',
        question: '[Basic Understanding] 8. Why is a stack suitable for reversing data?',
        correctAnswer: 'Because a stack follows LIFO (Last In, First Out): pushing elements in forward order and popping them retrieves them in exact reverse order.',
        explanation: 'For example, pushing T, R, A, C, E and popping yields E, C, A, R, T (ECART).'
      },
      {
        id: 'st05-q9',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 9. Explain the function call sequence when one function calls another.',
        correctAnswer: 'In main() -> calculate() -> display(): main pushes its frame and calls calculate (pushed on top), calculate calls display (pushed on top); display completes and pops first, then calculate completes and pops, returning control to main.',
        explanation: 'Nested calls execute and return in strict LIFO order.'
      },
      {
        id: 'st05-q10',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 10. Trace the recursive factorial function for n = 4.',
        correctAnswer: '24',
        explanation: 'Descending: factorial(4) -> 4*factorial(3) -> 3*factorial(2) -> 2*factorial(1) -> 1.\nUnwinding: factorial(1)=1, factorial(2)=2*1=2, factorial(3)=3*2=6, factorial(4)=4*6=24.'
      },
      {
        id: 'st05-q11',
        type: 'coding',
        question: '[Intermediate Problem Solving] 11. Write a C++ program to check balanced parentheses.',
        correctAnswer: 'See Section 5.4 (isMatching + isBalanced): push opening brackets (, {, [; on closing brackets ), }, ], check !s.empty(), pop and verify isMatching(top, ch); return s.empty() at the end.',
        explanation: 'Complete 56-line C++ program is in Concept 3 (Section 5.4), running in O(n) time and O(n) space.'
      },
      {
        id: 'st05-q12',
        type: 'coding',
        question: '[Intermediate Problem Solving] 12. Write a C++ program to reverse a string using a stack.',
        correctAnswer: 'See Section 6.2 (reverseString): push every char of input onto stack<char> s, then pop and append s.top() to reversed until s.empty().',
        explanation: 'Complete 35-line C++ program is in Concept 4 (Section 6.2), running in O(n) time and O(n) space.'
      },
      {
        id: 'st05-q13',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 13. Explain how an undo operation works using a stack.',
        correctAnswer: 'Each user action is pushed onto an action stack as it occurs. Selecting Undo pops the most recent action from the top of the stack, reverses it, and restores the previous state.',
        explanation: 'Because the latest action is always on top (LIFO), retrieving it takes O(1) time.'
      },
      {
        id: 'st05-q14',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 14. Explain how backtracking uses previous states.',
        correctAnswer: 'As backtracking explores choices, it stores visited states/decisions (either explicitly on a stack or via recursion frames). When a path hits a dead end, it pops/returns to the previous state and tries another available choice.',
        explanation: 'This systematic return-and-retry continues until a valid solution is found or all choices are exhausted.'
      },
      {
        id: 'st05-q15',
        type: 'conceptual',
        question: '[Application-Based] 15. How does a browser or editor use undo operations?',
        correctAnswer: 'It pushes performed actions (like Type A, Type B, Type C, or visited pages) onto a stack; pressing Undo (or Back) pops the latest entry and reverses/restores the prior state.',
        explanation: 'Real editors store enough metadata per action to revert the document state cleanly.'
      },
      {
        id: 'st05-q16',
        type: 'conceptual',
        question: '[Application-Based] 16. How can a stack help solve a maze?',
        correctAnswer: 'Starting from the initial position, the solver pushes each chosen path cell/decision onto a stack; on hitting a dead end, it pops back to the previous decision point and tries an unexplored direction.',
        explanation: 'When the destination is reached, the stack holds the path states leading to the goal.'
      },
      {
        id: 'st05-q17',
        type: 'conceptual',
        question: '[Application-Based] 17. Explain the relationship between recursion and backtracking.',
        correctAnswer: 'Many backtracking algorithms are implemented using recursion: each recursive call pushes a decision context onto the system call stack, and when a path fails, returning from the call automatically backtracks to the previous state.',
        explanation: 'Recursion avoids declaring a separate explicit stack by using the system call stack.'
      },
      {
        id: 'st05-q18',
        type: 'conceptual',
        question: '[Application-Based] 18. Differentiate between undo and backtracking.',
        correctAnswer: 'Undo reverses previous user actions in applications like editors (stack stores past actions, O(1) retrieval). Backtracking explores alternative algorithmic solutions in mazes/puzzles (stack stores states/decisions, returning from dead ends; worst case may be exponential).',
        explanation: 'See Section 7.5 comparison table for full side-by-side differences.'
      },
      {
        id: 'st05-q19',
        type: 'conceptual',
        question: '[Application-Based] 19. Compare recursive and iterative approaches.',
        correctAnswer: 'Recursion calls itself, terminates via a base case, uses call-stack frames (higher overhead, risk of stack overflow), and yields concise code for recursive problems. Iteration uses loops, loop conditions, typically O(1) extra space, lower overhead, and risks infinite loops if conditions are wrong.',
        explanation: 'See Section 4.7 comparison table.'
      },
      {
        id: 'st05-q20',
        type: 'conceptual',
        question: '[Application-Based] 20. Give three real-world applications of stacks.',
        correctAnswer: '1. Text/image editor Undo operations\n2. Matching and balancing parentheses in compilers/IDEs\n3. Function call management & maze/puzzle backtracking (also reversing data and recursion).',
        explanation: 'All six applications summarized in Section 8 rely directly on LIFO stack mechanics.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Call Stack & Stack Frame', remember: 'Runtime LIFO stack storing active invocation frames (parameters, locals, return info).' },
        { term: 'Recursion', remember: 'Function calls itself; needs a base case (stops) and recursive case (smaller input).' },
        { term: 'Balanced Parentheses', remember: 'Push (, {, [; pop and match on ), }, ]; balanced iff stack ends empty. O(n).' },
        { term: 'String Reversal', remember: 'Push all characters, pop all characters -> reversed output in O(n) time & space.' },
        { term: 'Undo vs Backtracking', remember: 'Undo reverses latest user action; Backtracking returns from dead ends to try alternatives.' }
      ],
      rules: [
        '1. A function call stack manages function execution.',
        '2. Every active function invocation has its own stack frame.',
        '3. A stack frame contains function-related execution information.',
        '4. Recursion occurs when a function calls itself.',
        '5. A base case stops recursive calls.',
        '6. Recursive calls are managed using the call stack.',
        '7. Balanced parentheses require correct matching and nesting.',
        '8. A stack can reverse data because it follows LIFO.',
        '9. Undo operations reverse the most recent action.',
        '10. Backtracking returns to an earlier state when a choice fails.',
        '11. Deep recursion may cause stack overflow.',
        '12. Not every backtracking algorithm needs an explicitly declared stack; recursive calls may use the system call stack.'
      ]
    },
    furtherLearning: {
      nextTopic: 'ST06 — Advanced Stack Problems',
      nextTopicId: 'ST06',
      references: [
        { title: 'GeeksforGeeks — Check for Balanced Brackets', url: 'https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/' },
        { title: 'LearnCpp — The Stack and the Heap', url: 'https://www.learncpp.com/cpp-tutorial/the-stack-and-the-heap/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/ST05 - Recursion and Stack Applications.pdf',
      filename: 'ST05 - Recursion and Stack Applications.pdf'
    }
  },

  // =========================================================================
  // ST06: Advanced Stack Problems (25 Pages)
  // =========================================================================
  {
    id: 'ST06',
    category: 'core_dsa',
    moduleId: 'stacks',
    moduleName: 'Stacks (LIFO)',
    title: 'ST06 — Advanced Stack Problems',
    subtitle: 'Module: Stacks | Level: Intermediate to Advanced | Programming Language: C++ | Concepts Covered: ST-C30 to ST-C34',
    language: 'C++ (C++17)',
    level: 'Advanced',
    estimatedStudyTime: '90–120 mins',
    purpose: 'Solve classic interview and competitive-programming stack problems in optimal linear/O(1) time: Next Greater Element, Stock Span, Monotonic Stack (increasing & decreasing), Min Stack, and Largest Rectangle in Histogram.',
    keyMotto: 'Monotonic stacks eliminate O(n^2) repeated scanning by keeping only relevant candidates, achieving O(n) total time because each element is pushed and popped at most once.',
    conceptTags: [
      'next_greater_element',
      'stock_span',
      'monotonic_stack',
      'monotonic_increasing_stack',
      'monotonic_decreasing_stack',
      'min_stack',
      'largest_rectangle_in_histogram',
      'amortized_o_n'
    ],
    prerequisiteTags: ['stack_adt', 'lifo', 'arrays', 'vectors', 'time_complexity'],
    recommendedWhen: [
      'Optimizing O(n^2) nested-loop array boundary searches down to O(n) using a monotonic stack',
      'Designing a MinStack supporting getMin() in O(1) time',
      'Mastering Largest Rectangle in Histogram with sentinel height 0 and index-based width calculation'
    ],
    learningObjectives: [
      'Find the Next Greater Element for every array element.',
      'Understand and solve the Stock Span Problem.',
      'Understand the Monotonic Stack technique.',
      'Design a Min Stack that supports retrieving the minimum element efficiently.',
      'Calculate the Largest Rectangle in a Histogram.',
      'Identify when stack-based techniques improve problem-solving efficiency.',
      'Analyse the time and space complexity of advanced stack algorithms.'
    ],
    prerequisites: [
      'Stack ADT and LIFO principle.',
      'Push, pop, and peek operations.',
      'Array traversal.',
      'Basic searching and comparison.',
      'Linked lists and dynamic memory.',
      'Understanding of time and space complexity.'
    ],
    introduction: {
      whatIsIt: 'Advanced stack problems use stacks not merely to store items, but to maintain monotonic invariants or auxiliary state (such as minimum trackers or candidate indices) so that nearest-greater/smaller queries, spans, minimum lookups, and histogram rectangle boundaries are solved in O(n) or O(1) time instead of O(n^2) or O(n).',
      whyNeeded: [
        'Eliminates repeated O(n^2) backward/forward scanning in Next Greater Element and Stock Span.',
        'Maintains monotonic ordering invariants so each element is pushed and popped at most once (O(n)).',
        'Supports O(1) minimum retrieval alongside normal stack operations via Min Stack.',
        'Computes exact left/right smaller bar boundaries in O(n) for Largest Rectangle in Histogram.'
      ],
      analogy: 'Imagine standing in a line of buildings looking to the right: shorter buildings hidden behind a taller building can never be the next taller building for anyone further left, so you can discard them from your candidate stack forever!'
    },
    sections: [
      {
        id: 'st06-c30-nge',
        title: 'CONCEPT 1: ST-C30 — Next Greater Element',
        content: '3. Introduction\nThe Next Greater Element problem asks us to find the first element greater than the current element on its right side. For every element in an array, we identify the nearest element to its right that is greater than it. If no greater element exists, the answer is `-1`.\nExample Input: `Array: 4 5 2 10 8` -> Output: `Next Greater Element: 5 10 10 -1 -1`.\n\n3.1 Brute Force Approach\nExamine all elements to the right of each element: start from the first element, search right for the first greater element (store it, else `-1`), repeat. Time Complexity: O(n^2), Auxiliary Space: O(1).\n\n3.2 Optimized Approach Using a Stack\nWe process the array from right to left. The stack stores possible greater elements that may be answers for elements on their left.\nAlgorithm:\n1. Create an empty stack.\n2. Traverse the array from right to left.\n3. For the current element:\n   • Pop elements from the stack while they are less than or equal to the current element.\n   • If the stack is empty, the answer is `-1`.\n   • Otherwise, the top element is the Next Greater Element.\n4. Push the current element onto the stack.\n5. Repeat until all elements are processed.\n\nNote: For standard C++, use `vector<int> result(n)` instead of the variable-length array declaration `int result[n]` when n is determined at runtime.\n\nComplexity Analysis:\n• Time: O(n) — Each element is pushed and popped at most once.\n• Auxiliary Space: O(n) — Stack and result array.\nImportant: Although there is a `while` loop inside the traversal, the algorithm is O(n), not O(n^2), because each element can be pushed only once and popped only once.',
        comparisonTable: {
          headers: ['Element', 'Next Greater Element', 'Reason'],
          rows: [
            ['4', '5', '5 is the first greater element on the right'],
            ['5', '10', '10 is the first greater element on the right'],
            ['2', '10', '10 is the first greater element on the right'],
            ['10', '-1', 'No greater element exists'],
            ['8', '-1', 'No element exists to its right']
          ]
        },
        dryRunTable: {
          headers: ['Current Element (Dry Run: 4 5 2 10 8)', 'Stack Before Processing', 'Action', 'Answer'],
          rows: [
            ['8', 'Empty', 'Push 8', '-1'],
            ['10', '8', 'Pop 8, then push 10', '-1'],
            ['2', '10', '10 is greater; push 2', '10'],
            ['5', '10, 2', 'Pop 2; 10 is greater', '10'],
            ['4', '10, 5', '5 is greater', '5']
          ]
        },
        codeBlocks: [
          {
            caption: 'Brute Force Next Greater Element (Section 3.1)',
            code: `#include <iostream>
using namespace std;

void nextGreaterBrute(int arr[], int n) {

    for (int i = 0; i < n; i++) {

        int answer = -1;

        for (int j = i + 1; j < n; j++) {

            if (arr[j] > arr[i]) {
                answer = arr[j];
                break;
            }
        }

        cout << answer << " ";
    }
}

int main() {

    int arr[] = {4, 5, 2, 10, 8};
    int n = 5;

    nextGreaterBrute(arr, n);

    return 0;
}`,
            expectedOutput: '5 10 10 -1 -1',
            explanation: 'Lines 1–2: Include <iostream> and use std.\nLines 4–20: nextGreaterBrute loops over each index i, scans j from i + 1 to n - 1 for the first larger value, and prints answer (defaulting to -1).\nLines 22–30: main initializes the sample array and calls nextGreaterBrute.'
          },
          {
            caption: 'Stack-Based Next Greater Element (Section 3.2)',
            code: `#include <iostream>
#include <stack>
using namespace std;

void nextGreater(int arr[], int n) {

    int result[n];

    stack<int> s;

    for (int i = n - 1; i >= 0; i--) {

        while (!s.empty() && s.top() <= arr[i]) {
            s.pop();
        }

        if (s.empty()) {
            result[i] = -1;
        }
        else {
            result[i] = s.top();
        }

        s.push(arr[i]);
    }

    for (int i = 0; i < n; i++) {
        cout << result[i] << " ";
    }
}

int main() {

    int arr[] = {4, 5, 2, 10, 8};
    int n = 5;

    nextGreater(arr, n);

    return 0;
}`,
            expectedOutput: '5 10 10 -1 -1',
            explanation: 'Lines 1–3: Include <iostream> and <stack> and bring std into scope.\nLines 5–30: nextGreater traverses right to left, pops elements <= arr[i], records s.top() or -1, pushes arr[i], and prints result.\nLines 32–40: main runs the algorithm on the sample input.'
          }
        ]
      },
      {
        id: 'st06-c31-stock-span',
        title: 'CONCEPT 2: ST-C31 — Stock Span Problem',
        content: '4. Introduction\nThe Stock Span Problem is used to determine the number of consecutive days, ending on the current day, for which the stock price was less than or equal to the current day\'s price. The current day is included in the span.\nExample Input: `Stock Prices: 100 80 60 70 60 75 85` -> Output: `Span: 1 1 1 2 1 4 6`.\n\n4.1 Brute Force Approach\nFor every day, move backwards and count consecutive previous days with prices less than or equal to the current price. Time Complexity: O(n^2), Auxiliary Space: O(1).\n\n4.2 Optimized Approach Using a Stack\nWe use a stack to store indices of previous days whose prices are greater than the current price. The nearest previous day with a strictly greater price determines where the current span begins.\nAlgorithm:\n1. Create an empty stack of indices.\n2. Traverse the stock prices from left to right.\n3. For each day:\n   • Pop indices while their prices are less than or equal to the current price.\n   • If the stack is empty, the span is `i + 1`.\n   • Otherwise, the span is `i - s.top()`.\n4. Push the current index onto the stack.\n5. Repeat for all days.\n\nComplexity Analysis:\n• Time: O(n)\n• Auxiliary Space: O(n)\nEvery index is pushed once and popped at most once.',
        comparisonTable: {
          headers: ['Day', 'Price', 'Span', 'Explanation'],
          rows: [
            ['1', '100', '1', 'Only the current day'],
            ['2', '80', '1', 'Previous price 100 is greater'],
            ['3', '60', '1', 'Previous price 80 is greater'],
            ['4', '70', '2', '60 and 70 are consecutive'],
            ['5', '60', '1', 'Previous price 70 is greater'],
            ['6', '75', '4', '60, 70, 60 and 75 are consecutive'],
            ['7', '85', '6', '80, 60, 70, 60, 75 and 85 are consecutive']
          ]
        },
        dryRunTable: {
          headers: ['Day Index (Dry Run)', 'Price', 'Previous Greater Price Index', 'Span'],
          rows: [
            ['0', '100', 'None', '1'],
            ['1', '80', '0', '1'],
            ['2', '60', '1', '1'],
            ['3', '70', '1', '2'],
            ['4', '60', '3', '1'],
            ['5', '75', '1', '4'],
            ['6', '85', '0', '6']
          ]
        },
        codeBlocks: [
          {
            caption: 'Brute Force Stock Span (Section 4.1)',
            code: `#include <iostream>
using namespace std;

void stockSpanBrute(int price[], int n) {

    for (int i = 0; i < n; i++) {

        int span = 1;

        for (int j = i - 1;
             j >= 0 && price[j] <= price[i];
             j--) {

            span++;
        }

        cout << span << " ";
    }
}

int main() {

    int price[] = {100, 80, 60, 70, 60, 75, 85};
    int n = 7;

    stockSpanBrute(price, n);

    return 0;
}`,
            expectedOutput: '1 1 1 2 1 4 6',
            explanation: 'Lines 1–2: Include <iostream> and use std.\nLines 4–19: stockSpanBrute starts span at 1 for each day i and steps backwards while price[j] <= price[i].\nLines 21–29: main runs the brute-force calculation on the sample prices.'
          },
          {
            caption: 'Stack-Based Stock Span (Section 4.2)',
            code: `#include <iostream>
#include <stack>
#include <vector>
using namespace std;

void calculateSpan(int price[], int n) {

    stack<int> s;
    vector<int> span(n);

    for (int i = 0; i < n; i++) {

        while (!s.empty() &&
               price[s.top()] <= price[i]) {

            s.pop();
        }

        if (s.empty()) {
            span[i] = i + 1;
        }
        else {
            span[i] = i - s.top();
        }

        s.push(i);
    }

    for (int i = 0; i < n; i++) {
        cout << span[i] << " ";
    }
}

int main() {

    int price[] = {100, 80, 60, 70, 60, 75, 85};
    int n = 7;

    calculateSpan(price, n);

    return 0;
}`,
            expectedOutput: '1 1 1 2 1 4 6',
            explanation: 'Lines 1–4: Include headers for I/O, stack, and vector.\nLines 6–32: calculateSpan pops previous indices whose prices are <= price[i], computes i + 1 or i - s.top(), pushes index i, and prints all spans.\nLines 34–42: main executes calculateSpan on the sample prices.'
          }
        ]
      },
      {
        id: 'st06-c32-monotonic',
        title: 'CONCEPT 3: ST-C32 — Monotonic Stack',
        content: '5. Introduction\nA Monotonic Stack is a stack in which elements are maintained in a specific order (1. Increasing, or 2. Decreasing). A monotonic stack is not a separate data structure. It is a technique that uses the normal stack data structure while maintaining an ordering rule. It is useful in problems that require finding nearest greater or smaller elements.\n\n5.1 Monotonic Increasing Stack\nMaintains elements in increasing order from bottom to top: `Bottom | v 2 5 8 | TOP`. When a new element is inserted, elements that violate the increasing order are removed first.\n\n5.2 Monotonic Decreasing Stack\nMaintains elements in decreasing order from bottom to top: `Bottom | v 9 6 3 | TOP`. When a new element is inserted, elements that violate the decreasing order are removed first.\n\nThe exact comparison condition depends on whether the problem asks for strictly greater, greater than or equal, strictly smaller, or smaller than or equal elements.\n\n5.5 Complexity Analysis\nFor a monotonic stack traversal:\n• Time Complexity: O(n), when each element is pushed and popped at most once.\n• Auxiliary Space: O(n), in the worst case.\nImportant: A monotonic stack is useful when repeated searching can be replaced by maintaining only relevant candidates.',
        comparisonTable: {
          headers: ['Problem (Section 5.4)', 'Stack Technique'],
          rows: [
            ['Next Greater Element', 'Monotonic decreasing stack'],
            ['Next Smaller Element', 'Monotonic increasing stack'],
            ['Stock Span', 'Monotonic decreasing stack of indices'],
            ['Largest Rectangle in Histogram', 'Monotonic increasing stack of indices'],
            ['Daily Temperatures', 'Monotonic decreasing stack of indices']
          ]
        },
        dryRunTable: {
          headers: ['Current Element (Dry Run: 5 2 8 3 10)', 'Stack Before', 'Operation', 'Stack After'],
          rows: [
            ['5', 'Empty', 'Push 5', '5'],
            ['2', '5', 'Pop 5, push 2', '2'],
            ['8', '2', 'Push 8', '2, 8'],
            ['3', '2, 8', 'Pop 8, push 3', '2, 3'],
            ['10', '2, 3', 'Push 10', '2, 3, 10']
          ]
        },
        codeBlocks: [
          {
            caption: 'Monotonic Increasing Stack Example (Section 5.3)',
            code: `#include <iostream>
#include <stack>
using namespace std;

int main() {

    int arr[] = {5, 2, 8, 3, 10};
    int n = 5;

    stack<int> s;

    for (int i = 0; i < n; i++) {

        while (!s.empty() && s.top() >= arr[i]) {
            s.pop();
        }

        s.push(arr[i]);
    }

    while (!s.empty()) {
        cout << s.top() << " ";
        s.pop();
    }

    return 0;
}`,
            expectedOutput: '10 3 2 (Stack Contents Bottom to Top: 2 3 10)',
            explanation: 'Lines 1–3: Include <iostream> and <stack> and use std.\nLines 7–19: Pop elements >= arr[i] so remaining elements stay increasing from bottom to top, then push arr[i].\nLines 21–26: Pop and print stack elements.'
          }
        ]
      },
      {
        id: 'st06-c33-min-stack',
        title: 'CONCEPT 4: ST-C33 — Min Stack',
        content: '6. Introduction\nA Min Stack is a special stack that supports normal stack operations and also provides the minimum element efficiently.\nRequired operations: 1. Push — insert an element, 2. Pop — remove the top element, 3. Top — retrieve the top element, 4. GetMin — retrieve the minimum element. The goal is to perform all these operations in O(1) time.\n\n6.1 Simple Approach\nSearch all elements whenever minimum is requested -> takes O(n) time for GetMin.\n\n6.2 Two-Stack Approach\nUse two stacks: `mainStack` stores all elements, and `minStack` stores the minimum value at each relevant point.\n• Push Operation: (1) Push new value into `mainStack`. (2) If `minStack` is empty, push value into it. (3) Otherwise, if new value <= current minimum, push it into `minStack`.\n• Pop Operation: (1) Check whether `mainStack` is empty; if empty, report underflow. (2) Otherwise, compare top of `mainStack` with top of `minStack`. (3) If equal, pop from `minStack`. (4) Pop from `mainStack`.\n• GetMin Operation: Return the top of `minStack`.\n\nCompilation Note: Include `<stdexcept>` for `runtime_error`.\n\n6.4 Dry Run\nPerform `push(5) push(3) push(7) push(2)` -> Current Minimum: `2`. Perform `pop()` -> 2 is removed from both stacks -> Remaining Main Stack: `5, 3, 7`, Min Stack: `5, 3` -> Updated Minimum: `3`.\n\n6.5 Complexity Analysis\nPush, Pop, Top, GetMin: O(1) time each. Auxiliary Space: O(n) (the additional minimum stack may store up to n values).',
        dryRunTable: {
          headers: ['Operation (MinStack Sequence)', 'Main Stack', 'Min Stack'],
          rows: [
            ['push(5)', '5', '5'],
            ['push(3)', '5, 3', '5, 3'],
            ['push(7)', '5, 3, 7', '5, 3'],
            ['push(2)', '5, 3, 7, 2', '5, 3, 2']
          ]
        },
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Push', 'O(1)'],
            ['Pop', 'O(1)'],
            ['Top', 'O(1)'],
            ['GetMin', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: 'MinStack Class Implementation (Section 6.3)',
            code: `#include <iostream>
#include <stack>
using namespace std;

class MinStack {

    stack<int> mainStack;
    stack<int> minStack;

public:

    void push(int value) {

        mainStack.push(value);

        if (minStack.empty() ||
            value <= minStack.top()) {

            minStack.push(value);
        }
    }

    void pop() {

        if (mainStack.empty()) {
            cout << "Stack Underflow\\n";
            return;
        }

        if (mainStack.top() == minStack.top()) {
            minStack.pop();
        }

        mainStack.pop();
    }

    int top() {

        if (mainStack.empty()) {
            throw runtime_error("Stack is Empty");
        }

        return mainStack.top();
    }

    int getMin() {

        if (minStack.empty()) {
            throw runtime_error("Stack is Empty");
        }

        return minStack.top();
    }

    bool empty() {
        return mainStack.empty();
    }
};

int main() {

    MinStack s;

    s.push(5);
    s.push(3);
    s.push(7);
    s.push(2);

    cout << "Minimum: " << s.getMin() << endl;

    s.pop();

    cout << "Minimum after pop: "
         << s.getMin() << endl;

    return 0;
}`,
            expectedOutput: `Minimum: 2
Minimum after pop: 3`,
            explanation: 'Lines 1–3: Include <iostream> and <stack> and use std.\nLines 5–9: Define MinStack with private mainStack and minStack.\nLines 12–21: push inserts into mainStack and pushes onto minStack when empty or value <= minStack.top().\nLines 23–35: pop checks underflow, pops minStack if matching mainStack.top(), and pops mainStack.\nLines 37–57: top, getMin, and empty query the stacks.\nLines 60–77: main demonstrates pushing, querying minimum, popping, and querying minimum again.'
          }
        ]
      },
      {
        id: 'st06-c34-histogram',
        title: 'CONCEPT 5: ST-C34 — Largest Rectangle in Histogram & Comparison',
        content: '7. Introduction\nThe Largest Rectangle in Histogram problem asks us to find the maximum rectangular area that can be formed using consecutive bars in a histogram. Each bar has a height, and every bar has a width of 1. `Area = Height × Width`.\nExample: `Heights: 2 1 5 6 2 3` -> `Largest Rectangle Area = 10` (bars with heights 5 and 6 form a rectangle with Minimum height = 5, Width = 2, Area = 5 × 2 = 10).\n\n7.1 Brute Force Approach\nFor every bar, consider it as the minimum-height bar of a rectangle. Expand left and right while the bars are at least as tall as the current bar. `Area = CurrentHeight × Width`. Keep the maximum area. Time Complexity: O(n^2), Auxiliary Space: O(1).\n\n7.2 Optimized Approach Using a Monotonic Stack\nA monotonic increasing stack stores indices of bars in increasing order of height. When we encounter a shorter bar, we can calculate the maximum rectangle for bars that are taller than the current bar.\nImportant Idea: For every bar, find the nearest smaller bar on the left (`left`) and on the right (`right`). Then `Width = right - left - 1` and `Area = height[i] × Width`.\n\n7.3 Algorithm\n1. Create an empty stack of indices.\n2. Traverse the histogram from left to right.\n3. While the stack is not empty and the current bar is shorter than the bar at the stack top:\n   • Pop the top index.\n   • Treat the popped bar as the limiting height.\n   • Calculate its maximum possible width.\n   • Calculate its rectangle area.\n   • Update the maximum area.\n4. Push the current index.\n5. After processing all bars, process the remaining stack using the end of the histogram as the right boundary.\n6. Return the maximum area.\n\n7.6 Complexity Analysis\nTime = O(n), Auxiliary Space = O(n). Each bar index is pushed once and popped at most once.\nImportant implementation detail: The code uses a final height of zero to process remaining bars. It assumes histogram heights are non-negative. For a histogram containing only zero-height bars, the answer is zero.',
        dryRunTable: {
          headers: ['Current Index (Dry Run: 2 1 5 6 2 3)', 'Current Height', 'Important Action'],
          rows: [
            ['0', '2', 'Push index 0'],
            ['1', '1', 'Pop height 2; area = 2'],
            ['2', '5', 'Push index 2'],
            ['3', '6', 'Push index 3'],
            ['4', '2', 'Pop height 6; area = 6'],
            ['4', '2', 'Pop height 5; area = 10'],
            ['5', '3', 'Push index 5'],
            ['6', '0 (sentinel)', 'Process remaining bars']
          ]
        },
        comparisonTable: {
          headers: ['Problem (Section 8)', 'Main Technique', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Next Greater Element', 'Monotonic Stack', 'O(n)', 'O(n)'],
            ['Stock Span', 'Monotonic Stack', 'O(n)', 'O(n)'],
            ['Monotonic Stack', 'Ordered Stack Technique', 'O(n) for a single traversal', 'O(n)'],
            ['Min Stack', 'Two Stacks', 'O(1) per operation', 'O(n)'],
            ['Largest Rectangle in Histogram', 'Monotonic Increasing Stack', 'O(n)', 'O(n)']
          ]
        },
        codeBlocks: [
          {
            caption: 'Largest Rectangle in Histogram C++ Program (Section 7.4)',
            code: `#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int largestRectangle(int heights[], int n) {

    stack<int> s;

    int maxArea = 0;

    for (int i = 0; i <= n; i++) {

        int currentHeight =
            (i == n) ? 0 : heights[i];

        while (!s.empty() &&
               heights[s.top()] > currentHeight) {

            int height = heights[s.top()];
            s.pop();

            int width;

            if (s.empty()) {
                width = i;
            }
            else {
                width = i - s.top() - 1;
            }

            int area = height * width;

            if (area > maxArea) {
                maxArea = area;
            }
        }

        if (i < n) {
            s.push(i);
        }
    }

    return maxArea;
}

int main() {

    int heights[] = {2, 1, 5, 6, 2, 3};
    int n = 6;

    cout << "Largest Rectangle Area: "
         << largestRectangle(heights, n);

    return 0;
}`,
            expectedOutput: 'Largest Rectangle Area: 10',
            explanation: 'Lines 1–4: Include <iostream>, <stack>, and <vector> and bring std into scope.\nLines 6–45: largestRectangle iterates i from 0 to n (using 0 as a sentinel at i == n), pops taller bars when a shorter bar arrives, computes width (i if stack empty, else i - s.top() - 1), updates maxArea, and pushes index i when i < n.\nLines 47–56: main tests the sample histogram heights and prints the maximum area.'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Using strict < instead of <= when popping in Next Greater Element or Stock Span',
        problem: 'The choice of comparison operator matters when duplicate values are present: in NGE looking for strictly greater, leaving equal elements on the stack returns the equal value instead of strictly greater; in Stock Span, failing to pop <= price[i] undercounts spans for equal prices.',
        correction: 'Use s.top() <= arr[i] in Next Greater Element and price[s.top()] <= price[i] in Stock Span.'
      },
      {
        mistake: 'Pushing values instead of indices onto the stack in Stock Span and Histogram',
        problem: 'Values alone cannot compute spans (i - s.top()) or rectangle widths (i - s.top() - 1).',
        correction: 'Store indices in stack<int> s and look up price[s.top()] or heights[s.top()].'
      },
      {
        mistake: 'Using value < minStack.top() instead of value <= minStack.top() in MinStack::push',
        problem: 'If duplicate minimum values are pushed and only one copy is recorded in minStack, popping the first copy removes the minimum prematurely even though another copy remains in mainStack.',
        correction: 'Push onto minStack whenever minStack.empty() || value <= minStack.top().'
      },
      {
        mistake: 'Forgetting the sentinel (i == n -> currentHeight = 0) in Largest Rectangle in Histogram',
        problem: 'Bars remaining in the monotonic increasing stack at the end of the array never get popped and their areas are missed.',
        correction: 'Loop i from 0 to n inclusive and treat height at i == n as 0 to flush all remaining bars.'
      }
    ],
    dsaConnection: {
      explanation: 'Monotonic stacks and auxiliary state stacks form the backbone of linear-time array range/boundary problems, sliding-window/histogram optimizations, and O(1) stateful data structure design.',
      structureUsage: [
        { structure: 'Monotonic Decreasing Stack', usage: 'Next Greater Element, Stock Span, Daily Temperatures in O(n).' },
        { structure: 'Monotonic Increasing Stack', usage: 'Next Smaller Element and Largest Rectangle in Histogram in O(n).' },
        { structure: 'Dual-Stack (MinStack)', usage: 'Tracks running minimum alongside main stack in O(1) per operation.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'st06-q1',
        type: 'conceptual',
        question: '[Basic Understanding] 1. What is the Next Greater Element problem?',
        correctAnswer: 'For every element in an array, find the first (nearest) element to its right that is strictly greater than it, or -1 if none exists.',
        explanation: 'For example, for [4, 5, 2, 10, 8], the Next Greater Elements are [5, 10, 10, -1, -1].'
      },
      {
        id: 'st06-q2',
        type: 'conceptual',
        question: '[Basic Understanding] 2. What is the Stock Span Problem?',
        correctAnswer: 'Determine, for each day, the number of consecutive days ending on that day during which the stock price was less than or equal to the current day\'s price (including the current day).',
        explanation: 'For prices [100, 80, 60, 70, 60, 75, 85], the spans are [1, 1, 1, 2, 1, 4, 6].'
      },
      {
        id: 'st06-q3',
        type: 'conceptual',
        question: '[Basic Understanding] 3. Define a Monotonic Stack.',
        correctAnswer: 'A technique using a normal stack where elements are maintained in a strictly/weakly increasing or decreasing order from bottom to top by popping elements that violate the order before pushing.',
        explanation: 'It replaces repeated scanning by keeping only relevant candidates.'
      },
      {
        id: 'st06-q4',
        type: 'conceptual',
        question: '[Basic Understanding] 4. What is the difference between increasing and decreasing monotonic stacks?',
        correctAnswer: 'A monotonic increasing stack keeps elements increasing from bottom to top (e.g., 2, 5, 8); a monotonic decreasing stack keeps elements decreasing from bottom to top (e.g., 9, 6, 3).',
        explanation: 'Increasing stacks find nearest smaller elements; decreasing stacks find nearest greater elements.'
      },
      {
        id: 'st06-q5',
        type: 'conceptual',
        question: '[Basic Understanding] 5. What is a Min Stack?',
        correctAnswer: 'A special stack supporting Push, Pop, Top, and GetMin (retrieving the current minimum element), all in O(1) time.',
        explanation: 'Using two stacks (mainStack + minStack), every operation executes in constant O(1) time.'
      },
      {
        id: 'st06-q6',
        type: 'conceptual',
        question: '[Basic Understanding] 6. What is the Largest Rectangle in Histogram problem?',
        correctAnswer: 'Find the maximum rectangular area (Height × Width) that can be formed using consecutive bars of unit width in a histogram.',
        explanation: 'For heights [2, 1, 5, 6, 2, 3], bars 5 and 6 yield height 5 × width 2 = 10.'
      },
      {
        id: 'st06-q7',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 7. Find the Next Greater Element for: 3 1 4 2 5',
        correctAnswer: '4 4 5 5 -1',
        explanation: 'Right-to-left:\n5 -> stack empty -> -1 (stack: 5)\n2 -> top 5 > 2 -> 5 (stack: 5, 2)\n4 -> pop 2, top 5 > 4 -> 5 (stack: 5, 4)\n1 -> top 4 > 1 -> 4 (stack: 5, 4, 1)\n3 -> pop 1, top 4 > 3 -> 4 (stack: 5, 4, 3).'
      },
      {
        id: 'st06-q8',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 8. Find the Stock Span for: 10 20 30 40 50',
        correctAnswer: '1 2 3 4 5',
        explanation: 'Each day\'s price is strictly greater than all previous days: i=0 -> 1, i=1 -> 2, i=2 -> 3, i=3 -> 4, i=4 -> 5 (stack empties on every day, giving span = i + 1).'
      },
      {
        id: 'st06-q9',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 9. Construct a monotonic increasing stack for: 6 3 8 4 10',
        correctAnswer: 'Bottom to Top: 3 4 10',
        explanation: 'Push 6 -> [6]\n3: pop 6, push 3 -> [3]\n8: push 8 -> [3, 8]\n4: pop 8, push 4 -> [3, 4]\n10: push 10 -> [3, 4, 10].'
      },
      {
        id: 'st06-q10',
        type: 'conceptual',
        question: '[Intermediate Problem Solving] 10. Explain how an additional stack helps retrieve the minimum element.',
        correctAnswer: 'minStack stores the running minimum at each point: pushing value <= minStack.top() adds it to minStack, and popping mainStack.top() == minStack.top() removes it from minStack, so minStack.top() always holds the current minimum in O(1) time.',
        explanation: 'This avoids scanning all elements in O(n) whenever getMin() is called.'
      },
      {
        id: 'st06-q11',
        type: 'predict_output',
        question: '[Intermediate Problem Solving] 11. Calculate the area of a rectangle formed by histogram bars of heights 4, 5, and 3.',
        correctAnswer: '9',
        explanation: 'Using all three consecutive bars: minimum height = min(4, 5, 3) = 3 and width = 3, so Area = 3 × 3 = 9. (Note: bars 4 and 5 alone give 4 × 2 = 8, single bar 5 gives 5 × 1 = 5; maximum over the three bars is 9.)'
      },
      {
        id: 'st06-q12',
        type: 'coding',
        question: '[Advanced Problem Solving] 12. Write a C++ program for Next Greater Element.',
        correctAnswer: 'See Section 3.2 (nextGreater): traverse i from n - 1 down to 0, pop while !s.empty() && s.top() <= arr[i], set result[i] = s.empty() ? -1 : s.top(), then s.push(arr[i]).',
        explanation: 'Full O(n) time, O(n) space C++ program is in Concept 1 (Section 3.2).'
      },
      {
        id: 'st06-q13',
        type: 'coding',
        question: '[Advanced Problem Solving] 13. Write a C++ program for Stock Span.',
        correctAnswer: 'See Section 4.2 (calculateSpan): traverse i from 0 to n - 1, pop while !s.empty() && price[s.top()] <= price[i], set span[i] = s.empty() ? i + 1 : i - s.top(), then s.push(i).',
        explanation: 'Full O(n) time, O(n) space C++ program is in Concept 2 (Section 4.2).'
      },
      {
        id: 'st06-q14',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 14. Explain why a monotonic stack can achieve O(n) time complexity.',
        correctAnswer: 'Although there is an inner while loop inside the for loop, each of the n elements is pushed onto the stack at most once and popped at most once, so total stack operations across the entire traversal are at most 2n = O(n).',
        explanation: 'Amortized cost per element is O(1), yielding O(n) overall.'
      },
      {
        id: 'st06-q15',
        type: 'coding',
        question: '[Advanced Problem Solving] 15. Design a Min Stack with O(1) push, pop, top, and getMin operations.',
        correctAnswer: 'See Section 6.3 (MinStack class using mainStack and minStack): push updates minStack when empty or value <= minStack.top(); pop pops minStack when mainStack.top() == minStack.top(); top returns mainStack.top(); getMin returns minStack.top().',
        explanation: 'Full 77-line C++ implementation is in Concept 4 (Section 6.3).'
      },
      {
        id: 'st06-q16',
        type: 'coding',
        question: '[Advanced Problem Solving] 16. Write an optimized C++ program for Largest Rectangle in Histogram.',
        correctAnswer: 'See Section 7.4 (largestRectangle): loop i = 0..n with sentinel currentHeight = 0 at i == n; while heights[s.top()] > currentHeight, pop height, compute width = s.empty() ? i : i - s.top() - 1, update maxArea, and push i when i < n.',
        explanation: 'Full 56-line O(n) C++ implementation is in Concept 5 (Section 7.4).'
      },
      {
        id: 'st06-q17',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 17. Explain how nearest smaller elements help calculate histogram area.',
        correctAnswer: 'For any bar i as the limiting minimum height, its rectangle can extend left just past its nearest smaller bar (left) and right just before its nearest smaller bar (right), giving exact maximum Width = right - left - 1 and Area = height[i] × Width.',
        explanation: 'A monotonic increasing stack discovers both boundaries at the exact moment bar i is popped.'
      },
      {
        id: 'st06-q18',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 18. Compare the brute-force and optimized approaches for Next Greater Element.',
        correctAnswer: 'Brute force scans to the right for each element using nested loops: O(n^2) time, O(1) auxiliary space. Optimized scans right-to-left with a monotonic decreasing stack: O(n) time, O(n) auxiliary space.',
        explanation: 'Trading O(n) stack space removes repeated right-hand scans.'
      },
      {
        id: 'st06-q19',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 19. Explain why indices are stored instead of values in Stock Span and Histogram problems.',
        correctAnswer: 'Because both problems compute distances/widths between positions: Stock Span needs i - s.top() for day count, and Histogram needs i - s.top() - 1 for rectangle width (while still accessing values via price[s.top()] or heights[s.top()]).',
        explanation: 'Storing indices gives access to both position and array value simultaneously.'
      },
      {
        id: 'st06-q20',
        type: 'conceptual',
        question: '[Advanced Problem Solving] 20. Identify which monotonic stack order is suitable for finding the Next Smaller Element.',
        correctAnswer: 'Monotonic increasing stack.',
        explanation: 'As listed in Section 5.4, Next Smaller Element maintains elements in increasing order from bottom to top (popping >= current element).'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Next Greater Element', remember: 'Traverse right-to-left with monotonic decreasing stack; pop <= arr[i]; O(n).' },
        { term: 'Stock Span', remember: 'Traverse left-to-right storing indices; pop <= price[i]; span = i + 1 or i - s.top(); O(n).' },
        { term: 'Monotonic Stack', remember: 'Increasing (Next Smaller / Histogram) or Decreasing (Next Greater / Stock Span); O(n).' },
        { term: 'Min Stack', remember: 'Two stacks (mainStack + minStack); O(1) push, pop, top, getMin; O(n) space.' },
        { term: 'Largest Rectangle in Histogram', remember: 'Monotonic increasing stack of indices + sentinel 0; width = i or i - s.top() - 1; O(n).' }
      ],
      rules: [
        '1. Next Greater Element finds the first greater element on the right.',
        '2. Stock Span counts consecutive previous days with prices less than or equal to the current price.',
        '3. Monotonic stacks maintain elements in increasing or decreasing order.',
        '4. Min Stack supports minimum retrieval in O(1) time using an additional stack.',
        '5. Largest Rectangle in Histogram uses nearest smaller boundaries.',
        '6. Stack-based optimized solutions often achieve O(n) time because each element is pushed and popped at most once.',
        '7. The choice of comparison operator matters when duplicate values are present.',
        '8. In Next Greater Element, elements less than or equal to the current element are removed when looking for a strictly greater element.',
        '9. In Stock Span, previous prices less than or equal to the current price are removed.',
        '10. In histogram problems, indices are stored because they are needed to calculate rectangle widths.'
      ]
    },
    furtherLearning: {
      nextTopic: 'Q01 — Introduction to Queues',
      nextTopicId: 'Q01',
      references: [
        { title: 'GeeksforGeeks — Next Greater Element (NGE)', url: 'https://www.geeksforgeeks.org/next-greater-element/' },
        { title: 'GeeksforGeeks — Largest Rectangular Area in a Histogram using Stack', url: 'https://www.geeksforgeeks.org/largest-rectangular-area-in-a-histogram-using-stack/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/ST06 - Advanced Stack Problems.pdf',
      filename: 'ST06 - Advanced Stack Problems.pdf'
    }
  }
];
