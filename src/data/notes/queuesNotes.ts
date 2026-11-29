import { LearningNote } from '../../types';

export const QUEUES_NOTES: LearningNote[] = [
  // =========================================================================
  // Q01: Introduction to Queues and Operations (Complete 18-Page PDF Content)
  // =========================================================================
  {
    id: 'Q01',
    category: 'core_dsa',
    moduleId: 'queues',
    moduleName: 'Queues (FIFO)',
    title: 'Introduction to Queues and Operations',
    subtitle: 'Module: Queues • Note ID: Q01 • Programming Language: C++ • Concepts Covered: QU-C01 to QU-C07 • Level: Basic',
    language: 'C++ (C++17 standard)',
    level: 'Beginner',
    estimatedStudyTime: '45-60 mins',
    purpose: 'Understand the Queue Abstract Data Type (ADT), the FIFO principle, front and rear positions, enqueue/dequeue operations, IsEmpty/IsFull status checks, overflow/underflow conditions, and a complete array-based C++ implementation.',
    keyMotto: 'First In, First Out (FIFO): elements are inserted at the rear and removed from the front.',
    conceptTags: [
      'queue_adt',
      'fifo_principle',
      'enqueue',
      'dequeue',
      'front_and_rear',
      'is_empty_is_full',
      'queue_overflow',
      'queue_underflow',
    ],
    prerequisiteTags: [
      'variables',
      'arrays',
      'classes_and_functions',
    ],
    recommendedWhen: [
      'Learning the Queue Abstract Data Type and how FIFO differs from Stack LIFO',
      'Tracing how front and rear indices move during enqueue and dequeue operations',
      'Understanding Queue Overflow vs Queue Underflow and fixed-capacity linear queue limits',
    ],
    learningObjectives: [
      'Understand the Queue Abstract Data Type (ADT).',
      'Explain the FIFO principle with examples.',
      'Understand enqueue and dequeue operations.',
      'Identify the front and rear positions.',
      'Check whether a queue is empty or full.',
      'Understand queue overflow and underflow conditions.',
      'Perform basic queue operations using C++.',
    ],
    prerequisites: [
      'Basic C++ syntax (classes, arrays, functions, conditionals, and loops).',
      'Familiarity with zero-based array indexing.',
    ],
    introduction: {
      whatIsIt: 'A Queue is a linear data structure in which elements are inserted at one end and removed from the other end. It follows the FIFO (First In, First Out) principle: the element inserted first is the first element to be removed.',
      whyNeeded: [
        'CPU scheduling',
        'Printer job scheduling',
        'Network data buffering',
        'Breadth-First Search',
        'Customer service systems',
      ],
      analogy: 'Consider people standing in a ticket-booking line:\n• The first person to enter the line gets the ticket first.\n• New people join at the end of the line.\n• People leave from the front after receiving their tickets.\nA queue works in the same way.',
    },
    sections: [
      {
        id: 'q01-queue-adt',
        title: '2. Introduction to Queue ADT (Concept ID: QU-C01 | Level: Basic)',
        content: '2.1 What is a Queue?\nA Queue is a linear data structure in which elements are inserted at one end and removed from the other end. It follows the FIFO (First In, First Out) principle. The element inserted first is the first element to be removed.\n\n2.2 Real-World Example\nConsider people standing in a ticket-booking line.\n• The first person to enter the line gets the ticket first.\n• New people join at the end of the line.\n• People leave from the front after receiving their tickets.\nA queue works in the same way.\n\n2.3 Queue Representation\nConsider a queue containing four elements:\n• Front points to the first element.\n• Rear points to the last element.\n• Insertion takes place at the rear.\n• Deletion takes place at the front.\n\n2.4 Queue as an Abstract Data Type (ADT)\nAn Abstract Data Type defines what operations a data structure supports without specifying exactly how those operations are implemented. A queue can be implemented using arrays or linked lists. The ADT describes its behavior, not its internal representation.\n\n2.5 Important Characteristics\n• It follows FIFO ordering.\n• Insertion happens at the rear.\n• Deletion happens at the front.\n• Elements are processed in their insertion order.\n• It can be implemented using arrays or linked lists.\n\nApplications:\n• CPU scheduling\n• Printer job scheduling\n• Network data buffering\n• Breadth-First Search\n• Customer service systems',
        codeBlocks: [
          {
            caption: 'Queue Elements With Front and Rear',
            code: `FRONT                 REAR
  |                    |
  v                    v
+------+-----+-----+-----+
|  10  | 20  | 30  | 40  |
+------+-----+-----+-----+`,
            explanation: 'Front points to the first element (10), where deletion takes place. Rear points to the last element (40), where insertion takes place.',
          },
        ],
        comparisonTable: {
          headers: ['Operation', 'Purpose'],
          rows: [
            ['Enqueue', 'Insert an element'],
            ['Dequeue', 'Remove an element'],
            ['Front', 'Access the first element'],
            ['Rear', 'Access the last element'],
            ['IsEmpty', 'Check whether the queue is empty'],
            ['IsFull', 'Check whether the queue is full, where capacity is fixed'],
          ],
        },
      },
      {
        id: 'q01-fifo-principle',
        title: '3. FIFO Principle (Concept ID: QU-C02 | Level: Basic)',
        content: '3.1 What is FIFO?\nFIFO stands for First In, First Out. It means that the element inserted first is removed first. A queue follows this principle to maintain the order in which elements arrive.\n\n3.2 Example\nSuppose we insert the elements: Enqueue(10), Enqueue(20), Enqueue(30). Then perform Dequeue(). The element 10 is removed because it was inserted first. The resulting queue has 20 at FRONT and 30 at REAR, so the next element to be removed is 20.\n\n3.4 Important Point\nFIFO is different from LIFO.\n• Queue follows FIFO: First In, First Out.\n• Stack follows LIFO: Last In, First Out.',
        codeBlocks: [
          {
            caption: 'FIFO Example Trace (Enqueue 10, 20, 30 then Dequeue)',
            code: `Enqueue Sequence:
Enqueue(10)  Enqueue(20)  Enqueue(30)

Queue After Three Enqueues:
FRONT          REAR
  |             |
  v             v
+----+----+----+
| 10 | 20 | 30 |
+----+----+----+

Dequeue Operation:
Dequeue()

Queue After Dequeue:
FRONT     REAR
  |        |
  v        v
+----+----+
| 20 | 30 |
+----+----+`,
            explanation: '10 was inserted first, so Dequeue() removes 10 first and leaves 20 at the front.',
          },
        ],
        dryRunTable: {
          headers: ['Operation', 'Queue', 'Removed element'],
          rows: [
            ['Enqueue(10)', '10', '—'],
            ['Enqueue(20)', '10, 20', '—'],
            ['Enqueue(30)', '10, 20, 30', '—'],
            ['Dequeue()', '20, 30', '10'],
            ['Enqueue(40)', '20, 30, 40', '—'],
            ['Dequeue()', '30, 40', '20'],
          ],
        },
      },
      {
        id: 'q01-enqueue-operation',
        title: '4. Enqueue Operation (Concept ID: QU-C03 | Level: Basic)',
        content: '4.1 What is Enqueue?\nEnqueue is the operation used to insert a new element into a queue. The new element is always inserted at the rear end.\n\n4.2 Enqueue Example\nInitially the queue contains 10, 20. Performing Enqueue(30) inserts 30 at the rear, producing 10, 20, 30.\n\n4.3 Enqueue Algorithm\nThe exact index updates depend on the implementation.\n\n4.4 Enqueue Pseudocode for a Linear Array Queue\nAssume a fixed-size array with zero-based indexing and initial values FRONT = -1, REAR = -1.\n\n4.5 Complexity\nFor a basic array queue without shifting elements:\n• Time Complexity: O(1)\n• Auxiliary Space: O(1)',
        codeBlocks: [
          {
            caption: 'Enqueue Visual Trace & Algorithm ENQUEUE(QUEUE, ITEM)',
            code: `Initial Queue: 10, 20
FRONT  REAR
  |     |
  v     v
+----+----+
| 10 | 20 |
+----+----+

Insert Element: Enqueue(30)

Updated Queue: 10, 20, 30
FRONT       REAR
  |          |
  v          v
+----+----+----+
| 10 | 20 | 30 |
+----+----+----+

Algorithm ENQUEUE(QUEUE, ITEM)
1. Check whether the queue is full.
2. If full: Display "Queue Overflow"
   Stop.
3. Otherwise: Insert ITEM at the REAR.
4. Update REAR.
5. If this is the first element: Set FRONT to the first position.
6. Stop.`,
            explanation: 'Enqueue checks for overflow first, initializes FRONT when inserting the first item, increments REAR, and places ITEM at QUEUE[REAR].',
          },
          {
            caption: 'ENQUEUE(ITEM) Pseudocode for a Linear Array Queue',
            code: `Initial Indices:
FRONT = -1
REAR  = -1

ENQUEUE(ITEM):
    if REAR == SIZE - 1:
        print "Queue Overflow"
    else:
        if FRONT == -1:
            FRONT = 0
        REAR = REAR + 1
        QUEUE[REAR] = ITEM`,
            explanation: 'Zero-based indexing with initial FRONT = -1 and REAR = -1. Notice FRONT is set to 0 only on the very first insertion.',
          },
        ],
      },
      {
        id: 'q01-dequeue-operation',
        title: '5. Dequeue Operation (Concept ID: QU-C04 | Level: Basic)',
        content: '5.1 What is Dequeue?\nDequeue is the operation used to remove an element from a queue. The element is always removed from the front end.\n\n5.2 Dequeue Example\nInitially the queue contains 10, 20, 30. Performing Dequeue() removes the first element, 10, resulting in 20, 30.\n\n5.3 Dequeue Algorithm & 5.4 Dequeue Pseudocode\nWhen removing from a linear array queue, check underflow first (FRONT == -1). If only one element remains (FRONT == REAR), reset both FRONT and REAR to -1; otherwise advance FRONT by 1.\n\n5.5 Complexity\nFor a basic array queue without shifting elements:\n• Time Complexity: O(1)\n• Auxiliary Space: O(1)',
        codeBlocks: [
          {
            caption: 'Dequeue Visual Trace & Algorithm DEQUEUE(QUEUE)',
            code: `Before Dequeue: 10, 20, 30
FRONT       REAR
  |          |
  v          v
+----+----+----+
| 10 | 20 | 30 |
+----+----+----+

Remove Element: Dequeue()

After Dequeue: 20, 30
FRONT  REAR
  |     |
  v     v
+----+----+
| 20 | 30 |
+----+----+

Algorithm DEQUEUE(QUEUE)
1. Check whether the queue is empty.
2. If empty: Display "Queue Underflow"
   Stop.
3. Otherwise: Remove the element at FRONT.
4. Update FRONT.
5. If the queue becomes empty: Reset FRONT and REAR.
6. Stop.`,
            explanation: 'Dequeue always removes from FRONT and resets FRONT and REAR when the queue becomes empty.',
          },
          {
            caption: 'DEQUEUE() Pseudocode for a Linear Array Queue',
            code: `DEQUEUE():
    if FRONT == -1:
        print "Queue Underflow"
    else:
        ITEM = QUEUE[FRONT]
        if FRONT == REAR:
            FRONT = -1
            REAR  = -1
        else:
            FRONT = FRONT + 1
        return ITEM`,
            explanation: 'Checks FRONT == -1 for underflow; if FRONT == REAR, the single remaining element was removed so both indices reset to -1.',
          },
        ],
      },
      {
        id: 'q01-front-and-rear',
        title: '6. Front and Rear Operations (Concept ID: QU-C05 | Level: Basic)',
        content: '6.1 What is Front?\nFront represents the position of the first element in the queue. It identifies the element that will be removed next.\n\n6.2 What is Rear?\nRear represents the position of the last element in the queue. It identifies the position where a new element will be inserted in a basic queue.\n\n6.3 Example\nFor a queue holding [10, 20, 30, 40]:\n• Front element = 10\n• Rear element = 40\n• Next deletion = 10\n• Next insertion position = after 40, subject to available capacity.\n\n6.4 Front and Rear After Operations\nThe positions in the dry-run table are array indices in a simple linear array implementation.',
        codeBlocks: [
          {
            caption: 'Front and Rear Positions',
            code: `FRONT             REAR
  |                |
  v                v
+----+----+----+----+
| 10 | 20 | 30 | 40 |
+----+----+----+----+`,
            explanation: 'Front points to 10 (next deletion) and Rear points to 40 (most recently inserted element).',
          },
        ],
        dryRunTable: {
          headers: ['Operation', 'Queue', 'Front', 'Rear'],
          rows: [
            ['Initial', 'Empty', '-1', '-1'],
            ['Enqueue(10)', '10', '0', '0'],
            ['Enqueue(20)', '10, 20', '0', '1'],
            ['Enqueue(30)', '10, 20, 30', '0', '2'],
            ['Dequeue()', '20, 30', '1', '2'],
            ['Enqueue(40)', '20, 30, 40', '1', '3'],
          ],
        },
        comparisonTable: {
          headers: ['Front', 'Rear'],
          rows: [
            ['Represents the first element', 'Represents the last element'],
            ['Deletion occurs here', 'Insertion occurs here'],
            ['Moves forward after deletion', 'Moves forward after insertion in a linear array queue'],
          ],
        },
      },
      {
        id: 'q01-isempty-isfull',
        title: '7. Checking Queue Status: IsEmpty and IsFull (Concept ID: QU-C06 | Level: Basic)',
        content: 'These operations are used to determine whether a queue can perform insertion or deletion.\n\n7.1 IsEmpty Operation\nIsEmpty checks whether the queue contains any elements. For a basic linear array queue:\n• if FRONT == -1: Queue is Empty else: Queue is Not Empty\nWhen both FRONT and REAR are initialized to -1, the queue is empty.\n\n7.2 IsFull Operation\nIsFull checks whether a fixed-size queue has reached its maximum capacity. For a basic linear array queue:\n• if REAR == SIZE - 1: Queue is Full else: Queue is Not Full\nThis condition is specific to a simple linear array queue. Circular queues use a different full condition.\n\n7.3 Example\nSuppose SIZE = 5, FRONT = 0, REAR = 4. The queue has reached the last array position. Therefore:\n• IsFull() = True\n• IsEmpty() = False\n\n7.4 Complexity\nBoth operations take:\n• Time Complexity: O(1)\n• Auxiliary Space: O(1)',
        codeBlocks: [
          {
            caption: 'IsEmpty, IsFull Checks and Full Array State Example',
            code: `IsEmpty Check:
if FRONT == -1: Queue is Empty else: Queue is Not Empty

IsFull Check:
if REAR == SIZE - 1: Queue is Full else: Queue is Not Full

Full Array State:
SIZE = 5   FRONT = 0   REAR = 4

Status Result:
IsFull() = True   IsEmpty() = False`,
            explanation: 'Both status checks inspect a single index in O(1) time and O(1) auxiliary space.',
          },
        ],
      },
      {
        id: 'q01-overflow-underflow',
        title: '8. Queue Overflow and Underflow (Concept ID: QU-C07 | Level: Basic)',
        content: '8.1 Queue Overflow\nQueue Overflow occurs when we try to insert an element into a queue that is already full.\nExample: Suppose the queue has a capacity of three elements ([10, 20, 30]). Now perform Enqueue(40). Since the queue is full, the new element cannot be inserted. This condition is called Queue Overflow.\n\n8.2 Queue Underflow\nQueue Underflow occurs when we try to remove an element from an empty queue.\nExample: Empty Queue State (FRONT = -1, REAR = -1). Now perform Dequeue(). Since no element exists, deletion cannot be performed. This condition is called Queue Underflow.\n\n8.4 Important Note\nOverflow is mainly relevant to fixed-capacity implementations such as array queues. A linked-list queue generally grows dynamically until available memory is exhausted.',
        codeBlocks: [
          {
            caption: 'Queue Overflow and Underflow Examples',
            code: `Full Capacity Queue (Capacity = 3):
+----+----+----+
| 10 | 20 | 30 |
+----+----+----+
Attempted Insertion: Enqueue(40)  --> Queue Overflow!

Empty Queue State:
Queue: Empty   FRONT = -1   REAR = -1
Attempted Removal: Dequeue()      --> Queue Underflow!`,
            explanation: 'Overflow happens on insertion into a full queue; Underflow happens on deletion from an empty queue.',
          },
        ],
        comparisonTable: {
          headers: ['Queue Overflow', 'Queue Underflow'],
          rows: [
            ['Occurs during insertion', 'Occurs during deletion'],
            ['Happens when the queue is full', 'Happens when the queue is empty'],
            ['Enqueue cannot be performed', 'Dequeue cannot be performed'],
            ['Indicates no available capacity', 'Indicates no available element'],
          ],
        },
      },
      {
        id: 'q01-complete-cpp-program',
        title: '9. Complete C++ Program — Basic Queue Operations',
        content: 'The following program implements a queue using a fixed-size array. It supports: Enqueue, Dequeue, Front, Rear, IsEmpty, IsFull, and Display.\n\n9.2 Program Explanation\n1. The Queue class maintains the queue elements using an array.\n2. The front and rear variables track the first and last positions.\n3. The constructor initializes both positions to -1.\n4. isEmpty() checks whether the queue is empty.\n5. isFull() checks whether the rear has reached the final array index.\n6. enqueue() inserts a new element at the rear.\n7. dequeue() removes the element at the front.\n8. showFront() displays the first element.\n9. showRear() displays the last element.\n10. display() prints all elements from front to rear.\n\nImportant limitation: This is a simple linear queue. After deletions, previously occupied positions at the beginning are not reused. This limitation is addressed by circular queues in Q04.',
        codeBlocks: [
          {
            caption: 'Array-Based Queue Implementation (Lines 1–106)',
            code: `#include <iostream>
using namespace std;

#define SIZE 5

class Queue {
private:
    int arr[SIZE];
    int front, rear;

public:
    Queue() {
        front = -1;
        rear = -1;
    }

    bool isEmpty() {
        return front == -1;
    }

    bool isFull() {
        return rear == SIZE - 1;
    }

    void enqueue(int value) {
        if (isFull()) {
            cout << "Queue Overflow\\n";
            return;
        }

        if (isEmpty()) {
            front = 0;
        }

        rear++;
        arr[rear] = value;

        cout << value << " inserted\\n";
    }

    void dequeue() {
        if (isEmpty()) {
            cout << "Queue Underflow\\n";
            return;
        }

        cout << "Removed: " << arr[front] << endl;

        if (front == rear) {
            front = -1;
            rear = -1;
        } else {
            front++;
        }
    }

    void showFront() {
        if (isEmpty()) {
            cout << "Queue is Empty\\n";
        } else {
            cout << "Front: " << arr[front] << endl;
        }
    }

    void showRear() {
        if (isEmpty()) {
            cout << "Queue is Empty\\n";
        } else {
            cout << "Rear: " << arr[rear] << endl;
        }
    }

    void display() {
        if (isEmpty()) {
            cout << "Queue is Empty\\n";
            return;
        }

        cout << "Queue: ";

        for (int i = front; i <= rear; i++) {
            cout << arr[i] << " ";
        }

        cout << endl;
    }
};

int main() {
    Queue q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);

    q.display();

    q.showFront();
    q.showRear();

    q.dequeue();

    q.display();

    return 0;
}`,
            expectedOutput: `10 inserted
20 inserted
30 inserted
Queue: 10 20 30 
Front: 10
Rear: 30
Removed: 10
Queue: 20 30 `,
            explanation: 'Line-by-line explanation:\n• Lines 1–4: Include <iostream>, use std, and define SIZE as 5.\n• Lines 6–15: Define Queue with private arr, front, and rear initialized to -1 in the constructor.\n• Lines 17–23: Implement isEmpty() and isFull() status checks.\n• Lines 25–39: enqueue(value) checks overflow, sets front = 0 on first insertion, increments rear, and stores value.\n• Lines 41–55: dequeue() checks underflow, prints the front element, resets both pointers to -1 when front == rear, or advances front.\n• Lines 57–86: Implement showFront(), showRear(), and display().\n• Lines 89–106: main tests enqueueing, displaying, inspecting front and rear, and dequeueing.',
          },
        ],
      },
      {
        id: 'q01-complexity-summary',
        title: '10. Operation Complexity Summary',
        content: 'For a basic array-based linear queue without element shifting, every core operation runs in constant O(1) time while displaying all elements takes O(n) time. The array requires O(n) storage for a capacity of n elements.',
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Enqueue', 'O(1)'],
            ['Dequeue', 'O(1)'],
            ['Front', 'O(1)'],
            ['Rear', 'O(1)'],
            ['IsEmpty', 'O(1)'],
            ['IsFull', 'O(1)'],
            ['Display', 'O(n)'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Inserting elements at the front instead of the rear.',
        problem: 'Inserting at front violates FIFO ordering because the newest element would be removed first.',
        correction: 'Always enqueue new elements at the rear end of the queue.',
      },
      {
        mistake: 'Removing elements from the rear instead of the front.',
        problem: 'Deleting from the rear turns the structure into a LIFO stack instead of a FIFO queue.',
        correction: 'Always dequeue elements from the front end of the queue.',
      },
      {
        mistake: 'Confusing FIFO with LIFO.',
        problem: 'Mixing up Queue (First In, First Out) and Stack (Last In, First Out) produces wrong traversal and removal orders.',
        correction: 'Remember: Queue = FIFO (ticket line); Stack = LIFO (pile of plates).',
      },
      {
        mistake: 'Forgetting to initialize front and rear.',
        problem: 'Uninitialized front and rear contain garbage values, breaking empty checks and array indexing.',
        correction: 'Initialize both front = -1 and rear = -1 in the Queue constructor.',
      },
      {
        mistake: 'Not checking whether the queue is empty before dequeue.',
        problem: 'Dequeuing an empty queue causes Queue Underflow and reads invalid memory (e.g., arr[-1]).',
        correction: 'Always call isEmpty() (check front == -1) before reading or removing arr[front].',
      },
      {
        mistake: 'Not checking whether the queue is full before enqueue.',
        problem: 'Enqueuing into a full array causes Queue Overflow and out-of-bounds array writes.',
        correction: 'Always call isFull() (check rear == SIZE - 1 in a linear array queue) before inserting.',
      },
      {
        mistake: 'Forgetting to reset both indices when the last element is removed.',
        problem: 'If front increments past rear when the single remaining element is removed, isEmpty() (front == -1) will report false for an empty queue.',
        correction: 'Check if (front == rear) during dequeue and reset both front = -1 and rear = -1.',
      },
      {
        mistake: 'Assuming that a simple linear array queue automatically reuses freed positions.',
        problem: 'In a linear array queue, front moves forward on dequeue while rear still stops at SIZE - 1, leaving freed slots at the beginning unused.',
        correction: 'Use a circular queue (covered in Q04) when you need to reuse freed slots at the front.',
      },
    ],
    dsaConnection: {
      explanation: 'The Queue ADT is the core FIFO building block for breadth-first graph/tree exploration, operating system task scheduling, and asynchronous data buffering. Understanding how front and rear indices move in O(1) sets up array queues (Q02), linked-list queues (Q03), circular queues (Q04), and BFS/level-order traversal (Q05).',
      structureUsage: [
        { structure: 'Linear Array Queue', usage: 'Fixed-size int arr[SIZE] with front and rear initialized to -1.' },
        { structure: 'CPU & Printer Scheduling', usage: 'Maintains waiting jobs in strict FIFO arrival order.' },
        { structure: 'Breadth-First Search (BFS)', usage: 'Queue stores newly discovered vertices so nodes are visited level by level.' },
        { structure: 'Network Data Buffering', usage: 'Temporarily buffers incoming packets so packets are processed in arrival order.' },
      ],
    },
    practiceQuestions: [
      {
        id: 'q01-t1',
        type: 'conceptual',
        question: 'Theory Q1: Define a Queue ADT.',
        correctAnswer: 'A Queue ADT is a linear data structure following FIFO (First In, First Out) that defines operations Enqueue, Dequeue, Front, Rear, IsEmpty, and IsFull without specifying internal implementation.',
        explanation: 'An Abstract Data Type specifies what operations are supported and their behavior (insertion at rear, deletion at front, FIFO order) independently of whether it is backed by an array or a linked list.',
      },
      {
        id: 'q01-t2',
        type: 'conceptual',
        question: 'Theory Q2: Explain the FIFO principle with an example.',
        correctAnswer: 'FIFO means First In, First Out: the element inserted first is removed first. Example: Enqueue(10), Enqueue(20), Enqueue(30), then Dequeue() removes 10 first.',
        explanation: 'Just like a ticket-booking line where the first person to join is served first, a queue removes elements in the exact order they arrived.',
      },
      {
        id: 'q01-t3',
        type: 'conceptual',
        question: 'Theory Q3: Differentiate between enqueue and dequeue.',
        correctAnswer: 'Enqueue inserts a new element at the rear end (checks Overflow); Dequeue removes an element from the front end (checks Underflow).',
        explanation: 'Enqueue adds an item at REAR (after checking isFull) and sets FRONT = 0 if it is the first element. Dequeue removes the item at FRONT (after checking isEmpty) and resets FRONT and REAR to -1 if the queue becomes empty.',
      },
      {
        id: 'q01-t4',
        type: 'conceptual',
        question: 'Theory Q4: What are front and rear in a queue?',
        correctAnswer: 'Front tracks the position of the first element (next to be removed); Rear tracks the position of the last element (where insertion occurs).',
        explanation: 'Both start at -1 in an empty linear array queue. Front advances on dequeue, while Rear advances on enqueue.',
      },
      {
        id: 'q01-t5',
        type: 'conceptual',
        question: 'Theory Q5: Explain the purpose of IsEmpty and IsFull.',
        correctAnswer: 'IsEmpty checks whether the queue has zero elements (prevents underflow before dequeue); IsFull checks whether a fixed-capacity queue has reached capacity (prevents overflow before enqueue).',
        explanation: 'In a basic linear array queue, IsEmpty tests FRONT == -1 and IsFull tests REAR == SIZE - 1, both in O(1) time.',
      },
      {
        id: 'q01-t6',
        type: 'conceptual',
        question: 'Theory Q6: What is queue overflow?',
        correctAnswer: 'Queue Overflow occurs when trying to insert (enqueue) an element into a queue that is already full.',
        explanation: 'In a fixed-size array queue with REAR == SIZE - 1, no further capacity is available, so Enqueue cannot proceed.',
      },
      {
        id: 'q01-t7',
        type: 'conceptual',
        question: 'Theory Q7: What is queue underflow?',
        correctAnswer: 'Queue Underflow occurs when trying to remove (dequeue) an element from an empty queue.',
        explanation: 'When FRONT == -1, there is no element to delete, so Dequeue reports Queue Underflow.',
      },
      {
        id: 'q01-t8',
        type: 'conceptual',
        question: 'Theory Q8: Differentiate between a stack and a queue.',
        correctAnswer: 'A stack follows LIFO (Last In, First Out) with insertion and deletion at one end (top), while a queue follows FIFO (First In, First Out) with insertion at rear and deletion at front.',
        explanation: 'Stack operations (push/pop) occur at a single end; Queue operations split insertion (enqueue at rear) and removal (dequeue at front) across two ends.',
      },
      {
        id: 'q01-d1',
        type: 'predict_output',
        question: 'Dry-Run Q1: Perform the following operations on an initially empty queue and find: (a) Final queue elements, (b) Front element, (c) Rear element.',
        codeSnippet: 'Enqueue(5)  Enqueue(10)  Enqueue(15)  Dequeue()  Enqueue(20)  Dequeue()',
        correctAnswer: 'Final queue elements: [15, 20] | Front element: 15 | Rear element: 20',
        explanation: 'Trace:\n1. Enqueue(5) -> [5]\n2. Enqueue(10) -> [5, 10]\n3. Enqueue(15) -> [5, 10, 15]\n4. Dequeue() removes 5 -> [10, 15]\n5. Enqueue(20) -> [10, 15, 20]\n6. Dequeue() removes 10 -> [15, 20].\nSo final queue = [15, 20], Front = 15, Rear = 20.',
      },
      {
        id: 'q01-d2',
        type: 'predict_output',
        question: 'Dry-Run Q2: A queue has a maximum capacity of four elements. Perform the operations below. What happens during the final operation? Explain why.',
        codeSnippet: 'Enqueue(10)  Enqueue(20)  Enqueue(30)  Enqueue(40)  Enqueue(50)',
        correctAnswer: 'Queue Overflow occurs during Enqueue(50) because the queue is already full at capacity 4.',
        explanation: 'After Enqueue(10), Enqueue(20), Enqueue(30), and Enqueue(40), REAR reaches SIZE - 1 (index 3) and all 4 slots are occupied. Attempting Enqueue(50) triggers isFull() == true and prints "Queue Overflow".',
      },
      {
        id: 'q01-d3',
        type: 'conceptual',
        question: 'Dry-Run Q3: An empty queue receives a dequeue operation. Identify the condition and explain what happens.',
        correctAnswer: 'Queue Underflow occurs; deletion cannot be performed because no element exists in the queue.',
        explanation: 'Since FRONT == -1 (isEmpty() is true), dequeue() detects Queue Underflow, prints "Queue Underflow", and returns without modifying front or rear.',
      },
      {
        id: 'q01-c1',
        type: 'coding',
        question: 'Coding Q1: Implement a queue using an array.',
        codeSnippet: `class Queue {
    int arr[5];
    int front = -1, rear = -1;
public:
    bool isEmpty() { return front == -1; }
    bool isFull()  { return rear == 4; }
    void enqueue(int x) {
        if (isFull()) { cout << "Queue Overflow\\n"; return; }
        if (isEmpty()) front = 0;
        arr[++rear] = x;
    }
    void dequeue() {
        if (isEmpty()) { cout << "Queue Underflow\\n"; return; }
        if (front == rear) front = rear = -1;
        else front++;
    }
};`,
        correctAnswer: 'Use a fixed-size array with front = -1, rear = -1 and O(1) isEmpty, isFull, enqueue, and dequeue methods.',
        explanation: 'See Section 9 for the full 106-line Array-Based Queue Implementation including showFront(), showRear(), and display().',
      },
      {
        id: 'q01-c2',
        type: 'coding',
        question: 'Coding Q2: Write a function to insert an element into a queue.',
        codeSnippet: `void enqueue(int value) {
    if (isFull()) {
        cout << "Queue Overflow\\n";
        return;
    }
    if (isEmpty()) {
        front = 0;
    }
    rear++;
    arr[rear] = value;
    cout << value << " inserted\\n";
}`,
        correctAnswer: 'Check isFull(), set front = 0 if isEmpty(), increment rear, and assign arr[rear] = value.',
        explanation: 'Runs in O(1) time and O(1) auxiliary space.',
      },
      {
        id: 'q01-c3',
        type: 'coding',
        question: 'Coding Q3: Write a function to delete an element from a queue.',
        codeSnippet: `void dequeue() {
    if (isEmpty()) {
        cout << "Queue Underflow\\n";
        return;
    }
    cout << "Removed: " << arr[front] << endl;
    if (front == rear) {
        front = -1;
        rear = -1;
    } else {
        front++;
    }
}`,
        correctAnswer: 'Check isEmpty(), display/read arr[front], and either reset front = rear = -1 when front == rear or increment front.',
        explanation: 'Runs in O(1) time and safely resets the queue when the last element is removed.',
      },
      {
        id: 'q01-c4',
        type: 'coding',
        question: 'Coding Q4: Implement functions to display the front and rear elements.',
        codeSnippet: `void showFront() {
    if (isEmpty()) cout << "Queue is Empty\\n";
    else cout << "Front: " << arr[front] << endl;
}

void showRear() {
    if (isEmpty()) cout << "Queue is Empty\\n";
    else cout << "Rear: " << arr[rear] << endl;
}`,
        correctAnswer: 'Check isEmpty() first; otherwise print arr[front] and arr[rear] respectively.',
        explanation: 'Both inspection functions run in O(1) time.',
      },
      {
        id: 'q01-c5',
        type: 'coding',
        question: 'Coding Q5: Write a program to check whether a queue is empty or full.',
        codeSnippet: `bool isEmpty() {
    return front == -1;
}

bool isFull() {
    return rear == SIZE - 1;
}`,
        correctAnswer: 'isEmpty() returns front == -1 and isFull() returns rear == SIZE - 1.',
        explanation: 'If SIZE = 5, front = 0, rear = 4, then isFull() returns true and isEmpty() returns false.',
      },
    ],
    quickRevision: {
      terms: [
        { term: 'Queue ADT', remember: 'Linear data structure supporting Enqueue, Dequeue, Front, Rear, IsEmpty, and IsFull.' },
        { term: 'FIFO', remember: 'First In, First Out: oldest element (at Front) is removed first.' },
        { term: 'Enqueue / Dequeue', remember: 'Enqueue inserts at Rear; Dequeue removes from Front.' },
        { term: 'IsEmpty / IsFull', remember: 'Linear array checks: FRONT == -1 (empty) and REAR == SIZE - 1 (full).' },
        { term: 'Overflow / Underflow', remember: 'Overflow: insert into full queue. Underflow: delete from empty queue.' },
      ],
      rules: [
        'Initialize both front = -1 and rear = -1 for an empty linear array queue.',
        'On the first insertion (front == -1), set front = 0 before storing at rear.',
        'On deleting the last element (front == rear), reset both front = -1 and rear = -1.',
        'Core operations (Enqueue, Dequeue, Front, Rear, IsEmpty, IsFull) take O(1) time; Display takes O(n).',
      ],
    },
    furtherLearning: {
      nextTopic: 'Q02 — Queue Implementation Using Arrays',
      nextTopicId: 'Q02',
      references: [
        { title: 'GeeksforGeeks — Queue Data Structure', url: 'https://www.geeksforgeeks.org/queue-data-structure/' },
        { title: 'cppreference — std::queue', url: 'https://en.cppreference.com/w/cpp/container/queue' },
      ],
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/Q01 - Introduction to Queues and Operations.pdf',
      filename: 'Q01 - Introduction to Queues and Operations.pdf',
    },
  },

  // =========================================================================
  // Q02: Queue Implementation Using Arrays (Complete 15-Page PDF Content)
  // =========================================================================
  {
    id: 'Q02',
    category: 'core_dsa',
    moduleId: 'queues',
    moduleName: 'Queues (FIFO)',
    title: 'Queue Implementation Using Arrays',
    subtitle: 'Module: Queues • Note ID: Q02 • Programming Language: C++ • Concepts Covered: QU-C08 to QU-C12 • Level: Basic to Intermediate',
    language: 'C++ (C++17 standard)',
    level: 'Beginner',
    estimatedStudyTime: '45-60 mins',
    purpose: 'Master array-based queue representation, front and rear index management, enqueue and dequeue algorithms and C++ code, linear queue space-wastage / false overflow limitations, and time/space complexity comparisons.',
    keyMotto: 'In a linear array queue, front and rear only move forward—leading to O(1) operations but potential false overflow.',
    conceptTags: [
      'array_queue',
      'front_rear_indices',
      'linear_queue',
      'false_overflow',
      'space_wastage',
      'shifting_vs_circular',
      'complexity_analysis',
    ],
    prerequisiteTags: [
      'queue_adt',
      'fifo_principle',
      'arrays',
    ],
    recommendedWhen: [
      'Implementing a fixed-size queue in C++ using arrays and front/rear indices',
      'Distinguishing physical array contents from logical queue elements after dequeues',
      'Understanding why false overflow happens and why circular queues are needed',
    ],
    learningObjectives: [
      'Understand how a queue is represented using an array.',
      'Manage the front and rear indices.',
      'Perform enqueue and dequeue operations using arrays.',
      'Identify the limitations of a linear queue.',
      'Analyze the time and space complexity of array-based queue operations.',
    ],
    prerequisites: [
      'Q01 — Introduction to Queues and Operations (FIFO, Enqueue, Dequeue, Overflow, Underflow).',
      'C++ arrays, classes, and zero-based indexing.',
    ],
    introduction: {
      whatIsIt: 'An array-based queue is a queue implemented using a fixed-size array. The array stores the queue elements, while two variables, front and rear, track the positions of the first and last elements. It follows FIFO (First In, First Out): insertion takes place at the rear, and deletion takes place at the front.',
      whyNeeded: [
        'Where the next element should be inserted (tracked by rear).',
        'Which element should be removed (tracked by front).',
        'Which element is currently at the front.',
        'Which element is currently at the rear.',
      ],
      analogy: 'Think of a row of 5 parking slots labeled 0 to 4 where cars enter at the rear slot and leave from the front slot without backing up—once the rear reaches slot 4, no more cars can enter even if slots 0 and 1 have been vacated.',
    },
    sections: [
      {
        id: 'q02-array-representation',
        title: '2. Array Representation of a Queue (Concept ID: QU-C08 | Level: Basic)',
        content: '2.1 What is an Array-Based Queue?\nAn array-based queue is a queue implemented using a fixed-size array. The array stores the queue elements, while two variables, front and rear, track the positions of the first and last elements. A queue follows FIFO (First In, First Out): insertion takes place at the rear, and deletion takes place at the front.\n\n2.2 Basic Representation\nConsider an array of size 5 storing 10, 20, 30:\n• Array capacity = 5\n• Number of elements = 3\n• Front index = 0\n• Rear index = 2\n• Queue elements = 10, 20, 30\n\n2.3 Initial Conditions\nFor a simple linear array queue, initialize int front = -1; and int rear = -1; because the queue is initially empty. When the first element is inserted, both front and rear are set to 0, so the first element occupies index 0.\n\n2.4 Why Do We Need Front and Rear?\nWithout these two variables, it would be difficult to identify:\n• Where the next element should be inserted.\n• Which element should be removed.\n• Which element is currently at the front.\n• Which element is currently at the rear.\nTherefore, front and rear are essential for managing a queue implemented using an array.',
        codeBlocks: [
          {
            caption: 'Array Queue With 3 Elements',
            code: `Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |  20 |  30 |     |     |
      +-----+-----+-----+-----+-----+
         ^           ^
       FRONT        REAR`,
            explanation: 'Capacity is 5, count is 3, front = 0, rear = 2, and the valid elements are 10, 20, 30.',
          },
          {
            caption: 'Initial Queue Indices & First Element Indices',
            code: `// Initial Queue Indices
int front = -1;
int rear = -1;

// First Element Indices (when first element is inserted)
front = 0;
rear = 0;`,
            explanation: 'Line-by-line explanation:\n• Initial Queue Indices — Line 1: Initializes front to -1 to indicate no front element exists. Line 2: Initializes rear to -1 to indicate no rear element exists.\n• First Element Indices — Lines 1–2: Both front and rear are set to 0 when the first element enters the queue (index 0).',
          },
        ],
      },
      {
        id: 'q02-front-rear-management',
        title: '3. Front and Rear Index Management (Concept ID: QU-C09 | Level: Basic)',
        content: '3.1 Meaning of Front\nfront stores the array index of the first valid queue element. The element at this position is the next element to be removed.\n\n3.2 Meaning of Rear\nrear stores the array index of the last valid queue element. A new element is inserted after the current rear position in a simple linear queue.\n\n3.4 Step-by-Step Dry Run\nAssume SIZE = 5, FRONT = -1, REAR = -1:\n• Step 1: Enqueue(10) — Since the queue is empty, initialize both indices to 0. Front = 0, Rear = 0.\n• Step 2: Enqueue(20) — Increment rear and insert 20. Front = 0, Rear = 1.\n• Step 3: Enqueue(30) — Increment rear and insert 30. Front = 0, Rear = 2.\n• Step 4: Dequeue() — Remove the element at the front (10) and increment front. Front = 1, Rear = 2. Index 0 is no longer part of the logical queue, even though its old value remains in the array.\n• Step 5: Enqueue(40) — Increment rear and insert 40. Front = 1, Rear = 3.\n\n3.5 Important Observation\nThe front index moves forward after deletion, while the rear index moves forward after insertion. In a simple linear queue, neither index automatically moves back to reuse earlier positions. This leads to an important limitation discussed later.',
        codeBlocks: [
          {
            caption: 'Step-by-Step Dry Run Diagrams (Steps 1–5)',
            code: `Initial State: SIZE = 5   FRONT = -1   REAR = -1

Step 1 — After Enqueue(10):   Front = 0, Rear = 0
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |     |     |     |     |
      +-----+-----+-----+-----+-----+
         ^
    FRONT, REAR

Step 2 — After Enqueue(20):   Front = 0, Rear = 1
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |  20 |     |     |     |
      +-----+-----+-----+-----+-----+
         ^     ^
       FRONT  REAR

Step 3 — After Enqueue(30):   Front = 0, Rear = 2
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |  20 |  30 |     |     |
      +-----+-----+-----+-----+-----+
         ^           ^
       FRONT        REAR

Step 4 — After Dequeue() [removed 10]:   Front = 1, Rear = 2
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |  20 |  30 |     |     |
      +-----+-----+-----+-----+-----+
               ^     ^
             FRONT  REAR
(Index 0 is no longer part of the logical queue, even though its old value remains in the array.)

Step 5 — After Enqueue(40):   Front = 1, Rear = 3
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |  20 |  30 |  40 |     |
      +-----+-----+-----+-----+-----+
               ^           ^
             FRONT        REAR`,
            explanation: 'Tracks how front and rear shift strictly forward across insertions and deletions.',
          },
        ],
        comparisonTable: {
          headers: ['Situation', 'Front update', 'Rear update'],
          rows: [
            ['Initial empty queue', '-1', '-1'],
            ['First insertion', '0', '0'],
            ['Further insertion', 'Unchanged', 'rear + 1'],
            ['Deletion when multiple elements exist', 'front + 1', 'Unchanged'],
            ['Deletion of the last element', '-1', '-1'],
          ],
        },
      },
      {
        id: 'q02-enqueue-dequeue-arrays',
        title: '4. Enqueue and Dequeue Using Arrays (Concept ID: QU-C10 | Level: Basic)',
        content: '4.1 Enqueue Operation\nEnqueue inserts a new element at the rear of the queue.\nAlgorithm ENQUEUE(ITEM):\n1. If REAR == SIZE - 1: Print "Queue Overflow" Stop\n2. If FRONT == -1: FRONT = 0\n3. REAR = REAR + 1\n4. QUEUE[REAR] = ITEM\n5. Stop\n\nExplanation:\n1. Check whether the rear has reached the final array index.\n2. If the queue is full, insertion is not possible.\n3. If this is the first insertion, set front to 0.\n4. Increment rear.\n5. Store the new value at the rear position.\nTime Complexity: O(1)\n\n4.2 Dequeue Operation\nDequeue removes the element at the front of the queue.\nAlgorithm DEQUEUE():\n1. If FRONT == -1: Print "Queue Underflow" Stop\n2. ITEM = QUEUE[FRONT]\n3. If FRONT == REAR: FRONT = -1, REAR = -1\n4. Otherwise: FRONT = FRONT + 1\n5. Return ITEM\n6. Stop\n\nExplanation:\n1. Check whether the queue is empty.\n2. If empty, deletion is not possible.\n3. Store or display the element at front.\n4. If front and rear are equal, only one element exists. Reset both to -1.\n5. Otherwise, increment front to move to the next element.\nTime Complexity: O(1)\n\n4.3 Complete C++ Program\nCombines isEmpty(), isFull(), enqueue(), dequeue(), and display() into a full Queue class.',
        codeBlocks: [
          {
            caption: 'Enqueue Function (4.1)',
            code: `void enqueue(int value) {
    if (rear == SIZE - 1) {
        cout << "Queue Overflow\\n";
        return;
    }

    if (front == -1) {
        front = 0;
    }

    rear++;
    arr[rear] = value;
}`,
            explanation: 'Line-by-line explanation:\n• Lines 2–5: Check for overflow when rear == SIZE - 1 and return early if full.\n• Lines 7–9: Set front = 0 if inserting into an empty queue.\n• Lines 11–12: Increment rear and store value at arr[rear].',
          },
          {
            caption: 'Dequeue Function (4.2)',
            code: `void dequeue() {
    if (front == -1) {
        cout << "Queue Underflow\\n";
        return;
    }

    cout << "Deleted element: " << arr[front] << endl;

    if (front == rear) {
        front = -1;
        rear = -1;
    } else {
        front++;
    }
}`,
            explanation: 'Line-by-line explanation:\n• Lines 2–5: Check for underflow when front == -1 and return early if empty.\n• Line 7: Display the element being removed at arr[front].\n• Lines 9–14: Reset both front and rear to -1 if removing the final element (front == rear); otherwise increment front.',
          },
          {
            caption: 'Complete Linear Array Queue Program (4.3, Lines 1–93)',
            code: `#include <iostream>
using namespace std;

#define SIZE 5

class Queue {
private:
    int arr[SIZE];
    int front, rear;

public:
    Queue() {
        front = -1;
        rear = -1;
    }

    bool isEmpty() {
        return front == -1;
    }

    bool isFull() {
        return rear == SIZE - 1;
    }

    void enqueue(int value) {
        if (isFull()) {
            cout << "Queue Overflow\\n";
            return;
        }

        if (isEmpty()) {
            front = 0;
        }

        rear++;
        arr[rear] = value;

        cout << value << " inserted\\n";
    }

    void dequeue() {
        if (isEmpty()) {
            cout << "Queue Underflow\\n";
            return;
        }

        cout << "Deleted: " << arr[front] << endl;

        if (front == rear) {
            front = -1;
            rear = -1;
        } else {
            front++;
        }
    }

    void display() {
        if (isEmpty()) {
            cout << "Queue is Empty\\n";
            return;
        }

        cout << "Queue: ";

        for (int i = front; i <= rear; i++) {
            cout << arr[i] << " ";
        }

        cout << endl;
    }
};

int main() {
    Queue q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);
    q.enqueue(40);

    q.display();

    q.dequeue();
    q.dequeue();

    q.display();

    q.enqueue(50);

    q.display();

    return 0;
}`,
            expectedOutput: `10 inserted
20 inserted
30 inserted
40 inserted
Queue: 10 20 30 40 
Deleted: 10
Deleted: 20
Queue: 30 40 
50 inserted
Queue: 30 40 50 `,
            explanation: 'Line-by-line explanation:\n• Lines 1–4: Include <iostream>, bring std into scope, and define SIZE as 5.\n• Lines 6–15: Define Queue with private arr, front, and rear initialized to -1 in the constructor.\n• Lines 17–23: Implement isEmpty() and isFull().\n• Lines 25–39: Implement enqueue(value) with overflow check, first-element front = 0 setup, and rear increment.\n• Lines 41–55: Implement dequeue() with underflow check, element display, single-element reset, and front increment.\n• Lines 57–70: Implement display() from front to rear.\n• Lines 73–93: main inserts four values, displays, deletes two values, displays, inserts 50, and displays again.',
          },
        ],
      },
      {
        id: 'q02-linear-queue-limitations',
        title: '5. Linear Queue Limitations (Concept ID: QU-C11 | Level: Basic)',
        content: '5.1 What is a Linear Queue?\nA linear queue is a simple queue implementation in which elements are stored sequentially in an array.\n• Insertion takes place at the rear.\n• Deletion takes place at the front.\n• Front and rear move only in the forward direction.\n• The last array position determines the insertion limit.\n\n5.2 Main Limitation: Wastage of Space\nConsider an array with capacity 5 filled with [10, 20, 30, 40, 50]. Perform two dequeue operations: 10 and 20 are removed, leaving logical queue contents 30, 40, 50 (front = 2, rear = 4). Now try Enqueue(60). The rear is already at index 4, which is the last position, so rear == SIZE - 1 is true, and the insertion is rejected with a queue overflow message.\n\n5.3 Why Is This a Problem?\nAlthough positions 0 and 1 are no longer occupied by valid queue elements, the simple linear queue cannot reuse them. This causes false overflow or space wastage. The array has unused positions, but insertion is still rejected because the rear has reached the end.\n\n5.4 Other Limitations\n1. Freed positions at the beginning cannot be reused directly.\n2. The rear index only moves forward.\n3. Repeated insertion and deletion can waste array space.\n4. Shifting all remaining elements toward the beginning can reuse space, but it requires additional time.\n\n5.5 Possible Solution\nThere are two common approaches:\n• Approach 1: Shifting Elements — After deletion, move the remaining elements toward index 0. This can reclaim space, but shifting takes O(n) time.\n• Approach 2: Circular Queue — Treat the array as circular so that the last position connects back to the first position. This allows previously freed positions to be reused (studied in Q04 — Circular Queues, Deques and Priority Queues).',
        codeBlocks: [
          {
            caption: 'False Overflow / Space Wastage Example & Linear Full Condition',
            code: `Full Linear Array:
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|  10 |  20 |  30 |  40 |  50 |
      +-----+-----+-----+-----+-----+
         ^                       ^
       FRONT                    REAR

After Two Dequeues (10 and 20 removed):
Index:   0     1     2     3     4
      +-----+-----+-----+-----+-----+
Array:|     |     |  30 |  40 |  50 |
      +-----+-----+-----+-----+-----+
                     ^           ^
                   FRONT        REAR

Logical Queue Contents: 30, 40, 50
Attempted Enqueue(60):
Linear Full Condition: rear == SIZE - 1   (4 == 5 - 1 -> true!)
Result: Queue Overflow despite 2 empty slots at indices 0 and 1.`,
            explanation: 'Line-by-line explanation (Linear Full Condition): Line 1 evaluates whether rear has reached the final valid array index SIZE - 1.',
          },
        ],
      },
      {
        id: 'q02-complexity-analysis',
        title: '6. Array-Based Queue Complexity Analysis (Concept ID: QU-C12 | Level: Intermediate)',
        content: '6.1 What is Complexity Analysis?\nComplexity analysis measures the resources required by an algorithm as the input size increases. For an array-based linear queue, we mainly analyze:\n• Time complexity: Number of operations performed.\n• Space complexity: Memory required to store queue elements.\n\n6.2 Time Complexity (without element shifting)\nEnqueue, Dequeue, Front, Rear, IsEmpty, and IsFull all take O(1). Display takes O(n).\n\n6.3 Space Complexity\nSuppose the array has capacity n. The array reserves n positions, regardless of how many elements are currently stored. Therefore:\n• Space Complexity: O(n)\n• Enqueue auxiliary space: O(1)\n• Dequeue auxiliary space: O(1)\n\n6.4 Complexity Comparison\nThe shifting approach may improve space reuse, but its deletion operation becomes more expensive (O(n) dequeue instead of O(1)).',
        dryRunTable: {
          headers: ['Operation', 'Time Complexity', 'Reason'],
          rows: [
            ['Enqueue', 'O(1)', 'Insert at rear directly'],
            ['Dequeue', 'O(1)', 'Move front to next position'],
            ['Front', 'O(1)', 'Direct index access'],
            ['Rear', 'O(1)', 'Direct index access'],
            ['IsEmpty', 'O(1)', 'Check front'],
            ['IsFull', 'O(1)', 'Check rear'],
            ['Display', 'O(n)', 'Visit all valid elements'],
          ],
        },
        comparisonTable: {
          headers: ['Operation', 'Linear Array Queue', 'Array Queue With Shifting'],
          rows: [
            ['Enqueue', 'O(1)', 'O(1)'],
            ['Dequeue', 'O(1)', 'O(n)'],
            ['Front', 'O(1)', 'O(1)'],
            ['Rear', 'O(1)', 'O(1)'],
            ['Display', 'O(n)', 'O(n)'],
            ['Storage', 'O(n)', 'O(n)'],
          ],
        },
      },
      {
        id: 'q02-linear-vs-circular',
        title: '7. Important Differences: Linear Queue and Circular Queue',
        content: 'A circular queue is covered in Q04, but comparing it against a linear queue highlights why circular index wrapping is needed to eliminate false overflow while keeping O(1) dequeue.',
        comparisonTable: {
          headers: ['Linear Queue', 'Circular Queue'],
          rows: [
            ['Elements are treated as a straight sequence', 'The array is treated as circular'],
            ['Rear moves forward', 'Rear wraps around using modulo'],
            ['Freed positions at the beginning are not directly reused', 'Freed positions can be reused'],
            ['Can cause false overflow', 'Avoids this particular space-wastage problem'],
            ['Simpler implementation', 'Requires circular index management'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Initializing front and rear to 0 instead of -1 when using the convention in this note.',
        problem: 'Starting front and rear at 0 makes it ambiguous whether the queue is empty or holds one item at index 0.',
        correction: 'Initialize both front = -1 and rear = -1 to represent an empty queue.',
      },
      {
        mistake: 'Forgetting to set front to 0 during the first insertion.',
        problem: 'If front remains -1 after the first enqueue, isEmpty() will stay true and dequeue/display will fail.',
        correction: 'Check if (front == -1) inside enqueue() and set front = 0.',
      },
      {
        mistake: 'Incrementing rear after the queue has become full.',
        problem: 'Writing past index SIZE - 1 causes buffer overflow / undefined behavior.',
        correction: 'Always verify rear == SIZE - 1 (isFull()) and return early before incrementing rear.',
      },
      {
        mistake: 'Forgetting to reset both indices when the last element is removed.',
        problem: 'When front == rear and that single item is dequeued, incrementing front leaves front > rear while front != -1.',
        correction: 'When front == rear during dequeue(), reset both front = -1 and rear = -1.',
      },
      {
        mistake: 'Removing an element from rear instead of front.',
        problem: 'Violates FIFO queue semantics.',
        correction: 'Always remove from arr[front] and advance front.',
      },
      {
        mistake: 'Assuming that an empty array position at the beginning can automatically be reused.',
        problem: 'A simple linear queue cannot wrap around when rear reaches SIZE - 1.',
        correction: 'Either shift elements on dequeue (O(n)) or use a circular queue (Q04).',
      },
      {
        mistake: 'Confusing physical array contents with the logical queue contents.',
        problem: 'Dequeued slots (e.g., index 0 after Dequeue()) still retain their old integer in memory even though they are no longer part of the queue.',
        correction: 'Only indices from front to rear (inclusive) belong to the logical queue.',
      },
      {
        mistake: 'Claiming that every array-based queue has O(n) dequeue complexity.',
        problem: 'Confuses the shifting-array variant with index-based array queues.',
        correction: 'Dequeue is O(1) when using index movement without shifting; it is O(n) only if elements are shifted.',
      },
    ],
    dsaConnection: {
      explanation: 'Understanding array index movement versus logical capacity explains the trade-off between linear queues (fast O(1) indices, prone to false overflow), shifting queues (O(n) dequeue), and circular queues (O(1) operations with full slot reuse via modulo arithmetic).',
      structureUsage: [
        { structure: 'Linear Array Queue', usage: 'Simple O(1) enqueue/dequeue using front and rear indices; suitable when total lifetime insertions <= SIZE.' },
        { structure: 'Shifting Array Queue', usage: 'Shifts arr[1..rear] left on every dequeue, making dequeue O(n) while keeping rear reusable.' },
        { structure: 'Circular Array Queue', usage: 'Uses (index + 1) % SIZE to eliminate false overflow in O(1) time (covered in Q04).' },
      ],
    },
    practiceQuestions: [
      {
        id: 'q02-t1',
        type: 'conceptual',
        question: 'Theory Q1: Explain array representation of a queue.',
        correctAnswer: 'A fixed-size array stores queue elements in contiguous slots while two index variables, front and rear, track the first and last valid elements.',
        explanation: 'Insertions advance rear and store at arr[rear]; deletions read arr[front] and advance front.',
      },
      {
        id: 'q02-t2',
        type: 'conceptual',
        question: 'Theory Q2: Why are front and rear variables required?',
        correctAnswer: 'They track where the next deletion occurs (front), where the next insertion occurs (after rear), and which elements are currently valid in the logical queue.',
        explanation: 'Without front and rear, the program could not distinguish active queue items from empty or previously dequeued array slots.',
      },
      {
        id: 'q02-t3',
        type: 'conceptual',
        question: 'Theory Q3: What are the initial values of front and rear in this implementation?',
        correctAnswer: 'Both front and rear are initialized to -1.',
        explanation: 'Setting both to -1 clearly indicates an empty queue before index 0 is occupied.',
      },
      {
        id: 'q02-t4',
        type: 'conceptual',
        question: 'Theory Q4: Explain how front and rear are updated during enqueue and dequeue.',
        correctAnswer: 'Enqueue: first insertion sets front = 0, rear = 0; later insertions keep front unchanged and do rear = rear + 1. Dequeue: when multiple items exist, front = front + 1 (rear unchanged); when front == rear, reset both to -1.',
        explanation: 'This keeps both enqueue and dequeue at O(1) time without shifting elements.',
      },
      {
        id: 'q02-t5',
        type: 'conceptual',
        question: 'Theory Q5: What is a linear queue?',
        correctAnswer: 'A linear queue is a sequential array-based queue where front and rear move only in the forward direction and the last array index SIZE - 1 bounds insertion.',
        explanation: 'Once rear reaches SIZE - 1, no new insertions are allowed even if front has moved forward.',
      },
      {
        id: 'q02-t6',
        type: 'conceptual',
        question: 'Theory Q6: Explain the space-wastage problem in a linear queue.',
        correctAnswer: 'When elements are dequeued, front advances and leaves unused slots at the beginning of the array that a linear queue cannot reuse.',
        explanation: 'Because rear only increments forward, those vacated slots remain wasted until the queue becomes completely empty and resets to -1.',
      },
      {
        id: 'q02-t7',
        type: 'conceptual',
        question: 'Theory Q7: What is false overflow?',
        correctAnswer: 'False overflow occurs when rear == SIZE - 1 triggers Queue Overflow even though earlier positions in the array are empty due to prior dequeues.',
        explanation: 'For example, if SIZE = 5, front = 2, and rear = 4, only 3 elements are present, yet Enqueue(60) fails with overflow.',
      },
      {
        id: 'q02-t8',
        type: 'conceptual',
        question: 'Theory Q8: How can a circular queue solve the space-reuse limitation?',
        correctAnswer: 'By treating the array as circular using modulo arithmetic ((rear + 1) % SIZE) so rear wraps around to reuse vacated slots at the beginning.',
        explanation: 'Wrapping around eliminates false overflow while keeping both enqueue and dequeue at O(1) time.',
      },
      {
        id: 'q02-d1',
        type: 'predict_output',
        question: 'Dry-Run Q1: Consider an array queue of size 5. Perform the operations below and find: (a) Final queue elements, (b) Front index, (c) Rear index.',
        codeSnippet: 'Enqueue(10)  Enqueue(20)  Enqueue(30)  Dequeue()  Enqueue(40)  Enqueue(50)',
        correctAnswer: 'Final queue elements: 20, 30, 40, 50 | Front index: 1 | Rear index: 4',
        explanation: 'Trace (SIZE = 5):\n• Enqueue(10): [10], front=0, rear=0\n• Enqueue(20): [10, 20], front=0, rear=1\n• Enqueue(30): [10, 20, 30], front=0, rear=2\n• Dequeue(): removes 10 -> logical [20, 30], front=1, rear=2\n• Enqueue(40): [20, 30, 40], front=1, rear=3\n• Enqueue(50): [20, 30, 40, 50], front=1, rear=4.',
      },
      {
        id: 'q02-d2',
        type: 'predict_output',
        question: 'Dry-Run Q2: Consider an array queue of size 4. Perform the operations below. Will the final insertion succeed in a simple linear queue? Explain.',
        codeSnippet: 'Enqueue(5)  Enqueue(10)  Enqueue(15)  Enqueue(20)  Dequeue()  Enqueue(25)',
        correctAnswer: 'No, Enqueue(25) fails with Queue Overflow (false overflow).',
        explanation: 'After inserting 5, 10, 15, 20 into size-4 array, front = 0 and rear = 3 (SIZE - 1). Dequeue() removes 5 and sets front = 1, leaving index 0 free, while rear remains 3. Attempting Enqueue(25) sees rear == SIZE - 1 (3 == 3) and rejects the insertion with Queue Overflow.',
      },
      {
        id: 'q02-d3',
        type: 'predict_output',
        question: 'Dry-Run Q3: An array queue has FRONT = 2, REAR = 4, SIZE = 5. Determine: (a) Number of valid elements, (b) Whether the queue is full according to the linear queue condition, (c) Whether another enqueue operation is possible.',
        codeSnippet: 'FRONT = 2   REAR = 4   SIZE = 5',
        correctAnswer: 'Valid elements: 3 (rear - front + 1 = 3) | Full according to linear queue condition: Yes (REAR == SIZE - 1) | Another enqueue possible: No.',
        explanation: 'Valid elements lie at indices 2, 3, and 4 -> 4 - 2 + 1 = 3 elements. Because REAR == 4 == SIZE - 1, isFull() returns true, so no further enqueue is possible in a linear queue (false overflow).',
      },
      {
        id: 'q02-c1',
        type: 'coding',
        question: 'Coding Q1: Implement enqueue using an array.',
        codeSnippet: `void enqueue(int value) {
    if (rear == SIZE - 1) {
        cout << "Queue Overflow\\n";
        return;
    }
    if (front == -1) front = 0;
    rear++;
    arr[rear] = value;
}`,
        correctAnswer: 'Check rear == SIZE - 1 for overflow, initialize front = 0 when front == -1, increment rear, and assign arr[rear] = value.',
        explanation: 'O(1) time and O(1) auxiliary space.',
      },
      {
        id: 'q02-c2',
        type: 'coding',
        question: 'Coding Q2: Implement dequeue using an array.',
        codeSnippet: `void dequeue() {
    if (front == -1) {
        cout << "Queue Underflow\\n";
        return;
    }
    cout << "Deleted element: " << arr[front] << endl;
    if (front == rear) {
        front = -1;
        rear = -1;
    } else {
        front++;
    }
}`,
        correctAnswer: 'Check front == -1 for underflow, read arr[front], reset both to -1 if front == rear, else front++.',
        explanation: 'O(1) time without shifting elements.',
      },
      {
        id: 'q02-c3',
        type: 'coding',
        question: 'Coding Q3: Write a program to display all elements of a queue.',
        codeSnippet: `void display() {
    if (isEmpty()) {
        cout << "Queue is Empty\\n";
        return;
    }
    cout << "Queue: ";
    for (int i = front; i <= rear; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}`,
        correctAnswer: 'Guard against empty queue, then iterate i from front to rear inclusive and print arr[i].',
        explanation: 'Traversing front..rear takes O(n) time and ignores vacated indices before front.',
      },
      {
        id: 'q02-c4',
        type: 'coding',
        question: 'Coding Q4: Write a function to return the front and rear elements.',
        codeSnippet: `int getFront() {
    if (front == -1) throw underflow_error("Queue is Empty");
    return arr[front];
}

int getRear() {
    if (front == -1) throw underflow_error("Queue is Empty");
    return arr[rear];
}`,
        correctAnswer: 'Check that front != -1, then return arr[front] and arr[rear] in O(1) time.',
        explanation: 'Always guard against reading arr[-1] when the queue is empty.',
      },
      {
        id: 'q02-c5',
        type: 'coding',
        question: 'Coding Q5: Implement IsEmpty and IsFull.',
        codeSnippet: `bool isEmpty() {
    return front == -1;
}

bool isFull() {
    return rear == SIZE - 1;
}`,
        correctAnswer: 'isEmpty() checks front == -1; isFull() checks rear == SIZE - 1.',
        explanation: 'Both checks run in O(1) time.',
      },
      {
        id: 'q02-c6',
        type: 'coding',
        question: 'Coding Q6: Write a program to demonstrate false overflow in a linear queue.',
        codeSnippet: `#include <iostream>
using namespace std;

#define SIZE 5

int main() {
    int arr[SIZE], front = -1, rear = -1;
    // Fill all 5 slots
    front = 0;
    for (int i = 0; i < SIZE; i++) arr[++rear] = (i + 1) * 10;
    // Dequeue two elements (10, 20)
    front += 2; // front = 2, rear = 4 -> slots 0 and 1 are empty!
    // Attempt Enqueue(60)
    if (rear == SIZE - 1) {
        cout << "Queue Overflow (False Overflow: 2 slots at front are unused!)\\n";
    }
    return 0;
}`,
        correctAnswer: 'Fill a size-5 linear queue, dequeue twice so front = 2 and rear = 4, then check rear == SIZE - 1 on the next enqueue.',
        explanation: 'Even though indices 0 and 1 are free, rear == SIZE - 1 triggers Queue Overflow.',
      },
    ],
    quickRevision: {
      terms: [
        { term: 'Array-Based Queue', remember: 'Fixed-size array + front index (first item) + rear index (last item).' },
        { term: 'Empty / First Item', remember: 'Empty: front = -1, rear = -1. First item: front = 0, rear = 0.' },
        { term: 'False Overflow', remember: 'rear == SIZE - 1 while front > 0 leaves unused slots at the start of the array.' },
        { term: 'Shifting vs Index Move', remember: 'Index movement gives O(1) dequeue with space waste; shifting gives O(n) dequeue.' },
      ],
      rules: [
        'Only elements between indices front and rear inclusive belong to the logical queue.',
        'Without element shifting, Enqueue and Dequeue are both O(1) time and O(1) auxiliary space.',
        'Linear array queues reserve O(n) storage regardless of current element count.',
        'Circular queues solve false overflow by wrapping rear around with modulo arithmetic.',
      ],
    },
    furtherLearning: {
      nextTopic: 'Q03 — Queue Implementation Using Linked Lists',
      nextTopicId: 'Q03',
      references: [
        { title: 'GeeksforGeeks — Array Implementation of Queue', url: 'https://www.geeksforgeeks.org/array-implementation-of-queue-simple/' },
        { title: 'cplusplus.com — std::queue', url: 'https://cplusplus.com/reference/queue/queue/' },
      ],
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/Q02 - Queue Implementation Using Arrays.pdf',
      filename: 'Q02 - Queue Implementation Using Arrays.pdf',
    },
  },

  // =========================================================================
  // Q03: Queue Implementation Using Linked Lists (Complete 18-Page PDF Content)
  // =========================================================================
  {
    id: 'Q03',
    category: 'core_dsa',
    moduleId: 'queues',
    moduleName: 'Queues (FIFO)',
    title: 'Queue Implementation Using Linked Lists',
    subtitle: 'Module: Queues • Note ID: Q03 • Programming Language: C++ • Concepts Covered: QU-C13 to QU-C17 • Level: Intermediate',
    language: 'C++ (C++17 standard)',
    level: 'Intermediate',
    estimatedStudyTime: '50-65 mins',
    purpose: 'Implement a dynamic FIFO queue using a singly linked list with front and rear pointers, handle single-node deletion safely to avoid dangling pointers, analyze O(1) time / O(n) space complexity, and compare array vs linked-list queues.',
    keyMotto: 'Dynamic nodes grow and shrink on demand—maintain both front and rear pointers for O(1) enqueue and O(1) dequeue.',
    conceptTags: [
      'linked_list_queue',
      'dynamic_memory',
      'front_rear_pointers',
      'dangling_pointer',
      'enqueue_dequeue_ll',
      'destructor_memory_cleanup',
      'array_vs_linked_queue',
    ],
    prerequisiteTags: [
      'queue_adt',
      'singly_linked_list',
      'pointers_and_dynamic_memory',
    ],
    recommendedWhen: [
      'Queue size is unknown in advance or changes frequently',
      'Avoiding fixed capacity limits and false overflow of linear array queues',
      'Practicing safe dynamic node allocation (new) and deallocation (delete) in C++',
    ],
    learningObjectives: [
      'Understand the linked-list representation of a queue.',
      'Explain the roles of Front and Rear pointers.',
      'Perform enqueue using a linked list.',
      'Perform dequeue using a linked list.',
      'Analyze the time and space complexity of linked-list-based queue operations.',
      'Implement a complete queue using a linked list in C++.',
    ],
    prerequisites: [
      'Q01 — Introduction to Queues and Operations and Q02 — Queue Implementation Using Arrays.',
      'Pointers, structs, new/delete, and nullptr in C++.',
    ],
    introduction: {
      whatIsIt: 'A linked-list-based queue is a queue implemented using dynamically allocated nodes instead of a fixed-size array. Each node contains two parts: Data (stores the element) and Next (stores the address of the next node). The queue follows FIFO (First In, First Out): insertion takes place at the rear, and deletion takes place at the front. Unlike an array-based queue, a linked-list queue can grow and shrink dynamically as nodes are inserted and deleted.',
      whyNeeded: [
        'Dynamic memory allocation.',
        'No fixed array capacity.',
        'No shifting of elements during deletion.',
        'Enqueue and dequeue can both take O(1) time when both pointers are maintained.',
      ],
      analogy: 'Think of train coaches coupled together: each coach holds passengers (Data) and a coupling hook to the next coach (Next). You attach new coaches to the rear coach and detach coaches from the front without reserving a fixed-length track beforehand.',
    },
    sections: [
      {
        id: 'q03-linked-representation',
        title: '2. Linked-List Representation of a Queue (Concept ID: QU-C13 | Level: Intermediate)',
        content: '2.1 What is a Linked-List-Based Queue?\nA linked-list-based queue is a queue implemented using dynamically allocated nodes instead of a fixed-size array. Each node contains two parts:\n• Data: Stores the element.\n• Next: Stores the address of the next node.\nThe queue follows FIFO (First In, First Out): insertion takes place at the rear, and deletion takes place at the front. Unlike an array-based queue, a linked-list queue can grow and shrink dynamically as nodes are inserted and deleted.\n\n2.2 Node Structure\nA node consists of data and a pointer to the next node. The next field stores the address of the next node.\n\n2.3 Queue Representation\nConsider a queue containing three elements: 10, 20 and 30:\n• Front points to the first node.\n• Rear points to the last node.\n• Each node points to the next node.\n• The last node points to NULL.\n\n2.4 Important Characteristics\n1. Nodes are created dynamically.\n2. Memory is allocated when an element is inserted.\n3. Memory is released when an element is deleted.\n4. Front identifies the node to be removed next.\n5. Rear identifies the position where a new node is attached.\n6. The queue does not require a fixed capacity in advance.\n\n2.5 Advantages\n• Dynamic memory allocation.\n• No fixed array capacity.\n• No shifting of elements during deletion.\n• Enqueue and dequeue can both take O(1) time when both pointers are maintained.\n\n2.6 Disadvantages\n• Extra memory is required for pointers.\n• Dynamic memory allocation and deallocation are necessary.\n• Pointer manipulation makes implementation more complex than a basic array queue.',
        codeBlocks: [
          {
            caption: 'Node Structure & Linked Queue With Three Elements',
            code: `Generic Node Structure:
+----------+----------+
|   Data   |   Next   |
+----------+----------+

Node Containing 10:
+----------+----------+
|    10    |   Next   |
+----------+----------+

Linked Queue With Three Elements:
FRONT                                        REAR
  |                                            |
  v                                            v
+------+-----+      +------+-----+      +------+------+
|  10  |  o--+----->|  20  |  o--+----->|  30  | NULL |
+------+-----+      +------+-----+      +------+------+`,
            explanation: 'Each node links forward to the next node, with Front at the head (10) and Rear at the tail (30 -> NULL).',
          },
        ],
      },
      {
        id: 'q03-front-rear-pointers',
        title: '3. Front and Rear Pointer Management (Concept ID: QU-C14 | Level: Intermediate)',
        content: '3.1 What is Front?\nFront is a pointer that stores the address of the first node in the queue. The element at this node is the next element to be removed.\n\n3.2 What is Rear?\nRear is a pointer that stores the address of the last node in the queue. A newly inserted node is connected after this node.\n\n3.3 Initial Conditions\nWhen the queue is empty, initialize both front and rear pointers to nullptr because no nodes exist.\n\n3.4 After the First Insertion\nSuppose we insert 10. A new node is created, and both pointers refer to the same node (front == rear).\n\n3.5 After Further Insertions\nInsert 20 and 30. Front remains at 10, while Rear moves to 30.\n\n3.7 Important Observation\nBoth pointers must be updated correctly. If the last node is deleted, both Front and Rear must become NULL. Otherwise, Rear may point to a deleted memory location, causing a dangling pointer and potentially unsafe behavior.',
        codeBlocks: [
          {
            caption: 'Initial Empty Queue Pointers & Single-Element Pointer Equality',
            code: `// Initial Empty Queue Pointers
Node* front = nullptr;
Node* rear = nullptr;

// Single Node Queue (after inserting 10):
FRONT, REAR
    |
    v
+------+------+
|  10  | NULL |
+------+------+
// Single-Element Pointer Equality:
front == rear

// Queue With Nodes 10, 20, and 30:
FRONT                                        REAR
  |                                            |
  v                                            v
+------+-----+      +------+-----+      +------+------+
|  10  |  o--+----->|  20  |  o--+----->|  30  | NULL |
+------+-----+      +------+-----+      +------+------+`,
            explanation: 'Line-by-line explanation:\n• Initial Empty Queue Pointers — Line 1: Initializes the front pointer to nullptr because there is no first node. Line 2: Initializes the rear pointer to nullptr because there is no last node.\n• Single-Element Pointer Equality — Line 1: Confirms that front and rear point to the exact same single node.',
          },
        ],
        comparisonTable: {
          headers: ['Situation', 'Front', 'Rear'],
          rows: [
            ['Initially empty', 'NULL', 'NULL'],
            ['First insertion', 'New node', 'New node'],
            ['Further insertion', 'Unchanged', 'New node'],
            ['Deletion with multiple nodes', 'Next node', 'Unchanged'],
            ['Deletion of last node', 'NULL', 'NULL'],
          ],
        },
      },
      {
        id: 'q03-enqueue-linked-list',
        title: '4. Enqueue Using a Linked List (Concept ID: QU-C15 | Level: Intermediate)',
        content: '4.1 What is Enqueue?\nEnqueue is the operation used to insert a new element into the queue. In a linked-list implementation, a new node is created and attached at the rear.\n\n4.2 Steps Involved\n1. Create a new node.\n2. Store the given value in its data field.\n3. Set its next pointer to NULL.\n4. Check whether the queue is empty.\n5. If empty, make both Front and Rear point to the new node.\n6. Otherwise, connect the current Rear node to the new node.\n7. Move Rear to the new node.\n\n4.3 Enqueue Example\nInitially: FRONT = NULL, REAR = NULL.\n• First Enqueue: Enqueue(10) -> single node 10 -> NULL with FRONT, REAR pointing to it.\n• Second Enqueue: Enqueue(20) -> 10 -> 20 -> NULL (FRONT at 10, REAR at 20).\n• Third Enqueue: Enqueue(30) -> 10 -> 20 -> 30 -> NULL (FRONT at 10, REAR at 30).\n\n4.6 Complexity\n• Time Complexity: O(1)\n• Auxiliary Space: O(1) per insertion\nOnly a constant number of pointer operations are performed.',
        codeBlocks: [
          {
            caption: 'Enqueue Step-by-Step Visual Trace & Algorithm ENQUEUE(ITEM)',
            code: `Initial Pointers: FRONT = NULL   REAR = NULL

After Enqueue(10):
FRONT, REAR
    |
    v
+------+------+
|  10  | NULL |
+------+------+

After Enqueue(20):
FRONT                   REAR
  |                      |
  v                      v
+------+-----+      +------+------+
|  10  |  o--+----->|  20  | NULL |
+------+-----+      +------+------+

After Enqueue(30):
FRONT                                        REAR
  |                                            |
  v                                            v
+------+-----+      +------+-----+      +------+------+
|  10  |  o--+----->|  20  |  o--+----->|  30  | NULL |
+------+-----+      +------+-----+      +------+------+

Algorithm ENQUEUE(ITEM):
1. Create a new node.
2. Store ITEM in the node.
3. Set newNode.next = NULL.
4. If FRONT == NULL:
       FRONT = newNode
       REAR = newNode
5. Otherwise:
       REAR.next = newNode
       REAR = newNode
6. Stop.`,
            explanation: 'Attaching directly at rear avoids list traversal and keeps Enqueue strictly O(1).',
          },
          {
            caption: 'Linked-List Enqueue Function (4.5)',
            code: `void enqueue(int value) {

    Node* newNode = new Node();

    newNode->data = value;
    newNode->next = nullptr;

    if (front == nullptr) {
        front = newNode;
        rear = newNode;
    }
    else {
        rear->next = newNode;
        rear = newNode;
    }

    cout << value << " inserted\\n";
}`,
            explanation: 'Line-by-line explanation:\n• Lines 3–6: Dynamically allocate newNode, assign value to data, and set next to nullptr.\n• Lines 8–11: If the queue is empty (front == nullptr), set both front and rear to newNode.\n• Lines 12–15: Otherwise, link rear->next to newNode and update rear to newNode.\n• Line 17: Print a confirmation message showing the inserted value.',
          },
        ],
      },
      {
        id: 'q03-dequeue-linked-list',
        title: '5. Dequeue Using a Linked List (Concept ID: QU-C16 | Level: Intermediate)',
        content: '5.1 What is Dequeue?\nDequeue removes an element from the front of the queue. In a linked-list implementation, the front pointer is moved to the next node, and the previous front node is deleted.\n\n5.2 Steps Involved\n1. Check whether the queue is empty.\n2. If empty, report queue underflow.\n3. Store the current Front node in a temporary pointer.\n4. Move Front to the next node.\n5. If Front becomes NULL, set Rear to NULL too.\n6. Delete the old front node.\n\n5.3 Dequeue Example\nInitially: 10 -> 20 -> 30 -> NULL. Performing Dequeue() removes the node containing 10, leaving 20 -> 30 -> NULL.\n\n5.6 Why Do We Update Rear?\nConsider a queue containing only one node (10 -> NULL with FRONT, REAR pointing to it). After deleting this node, Front becomes NULL. Rear must also become NULL because the queue is now empty. If Rear is not updated, it will point to deleted memory.\n\n5.7 Complexity\n• Time Complexity: O(1)\n• Auxiliary Space: O(1)\nOnly a constant number of pointer operations are performed.',
        codeBlocks: [
          {
            caption: 'Dequeue Visual Trace & Algorithm DEQUEUE()',
            code: `Queue Before Dequeue:
FRONT                                        REAR
  |                                            |
  v                                            v
+------+-----+      +------+-----+      +------+------+
|  10  |  o--+----->|  20  |  o--+----->|  30  | NULL |
+------+-----+      +------+-----+      +------+------+

Dequeue Operation: Dequeue()   (removes node 10)

Queue After Dequeue:
FRONT                   REAR
  |                      |
  v                      v
+------+-----+      +------+------+
|  20  |  o--+----->|  30  | NULL |
+------+-----+      +------+------+

Single Node Before Deletion:
FRONT, REAR
    |
    v
+------+------+
|  10  | NULL |
+------+------+
(After deletion, both FRONT and REAR become NULL.)

Algorithm DEQUEUE():
1. If FRONT == NULL:
       Print "Queue Underflow"
       Stop.
2. TEMP = FRONT
3. FRONT = FRONT.next
4. If FRONT == NULL:
       REAR = NULL
5. Delete TEMP.
6. Stop.`,
            explanation: 'Saving front in TEMP before advancing front allows freeing the old front node safely without losing the rest of the list.',
          },
          {
            caption: 'Linked-List Dequeue Function (5.5)',
            code: `void dequeue() {

    if (front == nullptr) {
        cout << "Queue Underflow\\n";
        return;
    }

    Node* temp = front;

    cout << "Deleted element: "
         << temp->data << endl;

    front = front->next;

    if (front == nullptr) {
        rear = nullptr;
    }

    delete temp;
}`,
            explanation: 'Line-by-line explanation:\n• Lines 3–6: Report underflow and return if front == nullptr.\n• Lines 8–11: Save front in temp and print the value being removed.\n• Line 13: Advance front to front->next.\n• Lines 15–17: Reset rear to nullptr if front becomes nullptr.\n• Line 19: Free the removed node with delete temp.',
          },
        ],
      },
      {
        id: 'q03-complexity-analysis',
        title: '6. Linked-List-Based Queue Complexity Analysis (Concept ID: QU-C17 | Level: Intermediate)',
        content: '6.1 Time Complexity\nAll primary queue operations run in O(1) time assuming both Front and Rear pointers are maintained, while Display traverses all nodes in O(n) time.\n\n6.2 Space Complexity\nSuppose the queue contains n elements. Each element requires one dynamically allocated node storing:\n• One data value.\n• One next pointer.\nTherefore: Space Complexity: O(n). The Front and Rear pointers require only O(1) additional space.',
        comparisonTable: {
          headers: ['Operation', 'Time Complexity', 'Explanation'],
          rows: [
            ['Enqueue', 'O(1)', 'Insert directly after Rear'],
            ['Dequeue', 'O(1)', 'Remove the Front node'],
            ['Front', 'O(1)', 'Direct pointer access'],
            ['Rear', 'O(1)', 'Direct pointer access'],
            ['IsEmpty', 'O(1)', 'Check whether Front is NULL'],
            ['Display', 'O(n)', 'Traverse all nodes'],
          ],
        },
      },
      {
        id: 'q03-array-vs-linked-list',
        title: '6.3 Array Queue vs Linked-List Queue & 6.4 When to Use It',
        content: '6.4 When Should We Use a Linked-List Queue?\nA linked-list queue is useful when:\n1. The number of elements is not known in advance.\n2. The queue size changes frequently.\n3. Dynamic memory allocation is suitable.\n4. We want to avoid the fixed-capacity limitation of a simple array queue.',
        comparisonTable: {
          headers: ['Feature', 'Array Queue', 'Linked-List Queue'],
          rows: [
            ['Storage', 'Array', 'Dynamically allocated nodes'],
            ['Capacity', 'Fixed', 'Dynamic, limited by available memory'],
            ['Memory allocation', 'Usually reserved in advance', 'Allocated node by node'],
            ['Extra pointer memory', 'No link pointer per element', 'One next pointer per node'],
            ['Enqueue', 'O(1)', 'O(1)'],
            ['Dequeue', 'O(1)', 'O(1)'],
            ['Space', 'O(n) reserved capacity', 'O(n) for current nodes'],
            ['Space reuse', 'Linear queue has limitations', 'Deleted nodes are freed'],
          ],
        },
      },
      {
        id: 'q03-complete-program-and-dry-run',
        title: '7. Complete C++ Program & 8. Complete Dry Run',
        content: 'The following program implements a complete linked-list-based queue. It supports: Enqueue, Dequeue, Front, Rear, IsEmpty, Display, plus a destructor (~Queue) to free remaining nodes.\n\n7.2 Program Explanation\n1. The Node structure stores data and the address of the next node.\n2. The Front pointer identifies the first node.\n3. The Rear pointer identifies the last node.\n4. The constructor initializes both pointers to nullptr.\n5. isEmpty() checks whether the queue contains any nodes.\n6. enqueue() creates a new node and attaches it at the rear.\n7. dequeue() removes and deletes the front node.\n8. showFront() displays the first element.\n9. showRear() displays the last element.\n10. display() traverses the linked list and prints all elements.\n11. The destructor releases all remaining dynamically allocated nodes when the queue object is destroyed.\n\n8. Complete Dry Run\nOperation Sequence: Enqueue(10) Enqueue(20) Enqueue(30) Dequeue() Enqueue(40) Dequeue()\nFinal queue: 30 -> 40 -> NULL (FRONT at 30, REAR at 40).',
        codeBlocks: [
          {
            caption: 'Complete Linked-List Queue Program (Lines 1–139)',
            code: `#include <iostream>
using namespace std;

class Queue {

private:

    struct Node {
        int data;
        Node* next;
    };

    Node* front;
    Node* rear;

public:

    Queue() {
        front = nullptr;
        rear = nullptr;
    }

    bool isEmpty() {
        return front == nullptr;
    }

    void enqueue(int value) {

        Node* newNode = new Node;

        newNode->data = value;
        newNode->next = nullptr;

        if (isEmpty()) {
            front = newNode;
            rear = newNode;
        }
        else {
            rear->next = newNode;
            rear = newNode;
        }

        cout << value << " inserted\\n";
    }

    void dequeue() {

        if (isEmpty()) {
            cout << "Queue Underflow\\n";
            return;
        }

        Node* temp = front;

        cout << "Deleted: " << temp->data << endl;

        front = front->next;

        if (front == nullptr) {
            rear = nullptr;
        }

        delete temp;
    }

    void showFront() {

        if (isEmpty()) {
            cout << "Queue is Empty\\n";
        }
        else {
            cout << "Front: " << front->data << endl;
        }
    }

    void showRear() {

        if (isEmpty()) {
            cout << "Queue is Empty\\n";
        }
        else {
            cout << "Rear: " << rear->data << endl;
        }
    }

    void display() {

        if (isEmpty()) {
            cout << "Queue is Empty\\n";
            return;
        }

        Node* temp = front;

        cout << "Queue: ";

        while (temp != nullptr) {
            cout << temp->data << " ";
            temp = temp->next;
        }

        cout << endl;
    }

    ~Queue() {

        while (!isEmpty()) {
            Node* temp = front;
            front = front->next;
            delete temp;
        }

        rear = nullptr;
    }
};

int main() {

    Queue q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);

    q.display();

    q.showFront();
    q.showRear();

    q.dequeue();

    q.display();

    q.enqueue(40);

    q.display();

    return 0;
}`,
            expectedOutput: `10 inserted
20 inserted
30 inserted
Queue: 10 20 30 
Front: 10
Rear: 30
Deleted: 10
Queue: 20 30 
40 inserted
Queue: 20 30 40 `,
            explanation: 'Line-by-line explanation:\n• Lines 1–2: Include <iostream> and bring std into scope.\n• Lines 4–14: Define Queue with a private Node structure (data and next) plus front and rear pointers.\n• Lines 18–25: The constructor initializes front and rear to nullptr, and isEmpty() checks front == nullptr.\n• Lines 27–44: enqueue(value) allocates a node, sets both pointers on first insertion or appends at rear, and prints confirmation.\n• Lines 46–64: dequeue() checks underflow, saves and prints front->data, advances front, clears rear if the queue becomes empty, and deletes temp.\n• Lines 66–103: showFront(), showRear(), and display() inspect queue elements.\n• Lines 105–114: The destructor traverses and deletes all remaining nodes before clearing rear.\n• Lines 117–139: main runs a sequence of enqueue, display, front/rear inspection, and dequeue operations.',
          },
          {
            caption: 'Final Queue State After Section 8 Dry Run',
            code: `FRONT                   REAR
  |                      |
  v                      v
+------+-----+      +------+------+
|  30  |  o--+----->|  40  | NULL |
+------+-----+      +------+------+`,
            explanation: 'After Enqueue(10), Enqueue(20), Enqueue(30), Dequeue(), Enqueue(40), Dequeue(), Front is 30 and Rear is 40.',
          },
        ],
        dryRunTable: {
          headers: ['Step', 'Operation', 'Queue', 'Front', 'Rear'],
          rows: [
            ['1', 'Enqueue(10)', '10', '10', '10'],
            ['2', 'Enqueue(20)', '10, 20', '10', '20'],
            ['3', 'Enqueue(30)', '10, 20, 30', '10', '30'],
            ['4', 'Dequeue()', '20, 30', '20', '30'],
            ['5', 'Enqueue(40)', '20, 30, 40', '20', '40'],
            ['6', 'Dequeue()', '30, 40', '30', '40'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to initialize Front and Rear to nullptr.',
        problem: 'Uninitialized pointers hold garbage addresses, causing crashes on isEmpty() or dereference.',
        correction: 'Initialize front = nullptr and rear = nullptr in the Queue constructor.',
      },
      {
        mistake: 'Inserting a node at Front instead of Rear.',
        problem: 'Inserting at Front breaks FIFO order and turns the queue into a stack.',
        correction: 'Attach new nodes at rear->next and update rear = newNode.',
      },
      {
        mistake: 'Removing a node from Rear instead of Front.',
        problem: 'Removing from Rear violates FIFO and requires O(n) traversal to find the node before Rear.',
        correction: 'Always remove from front and advance front = front->next.',
      },
      {
        mistake: 'Forgetting to update Rear when the first node is inserted.',
        problem: 'If rear stays nullptr after the first enqueue, subsequent enqueues dereference rear->next (null pointer crash).',
        correction: 'When front == nullptr during enqueue, set both front = newNode and rear = newNode.',
      },
      {
        mistake: 'Forgetting to set Rear to nullptr when the last node is deleted.',
        problem: 'After deleting the sole node, front becomes nullptr while rear still points to freed memory (a dangling pointer).',
        correction: 'Inside dequeue(), check if (front == nullptr) rear = nullptr; before deleting temp.',
      },
      {
        mistake: 'Accessing a node after deleting it.',
        problem: 'Reading temp->data or temp->next after delete temp is undefined behavior (use-after-free).',
        correction: 'Always read data and advance front = front->next before calling delete temp.',
      },
      {
        mistake: 'Forgetting to release dynamically allocated memory.',
        problem: 'Omission of delete temp in dequeue() or ~Queue() leaks heap nodes.',
        correction: 'Delete dequeued nodes immediately and implement ~Queue() to free any nodes left at destruction.',
      },
      {
        mistake: 'Assuming linked-list queues have unlimited capacity.',
        problem: 'Ignoring heap limits can lead to unhandled allocation failures under extreme load.',
        correction: 'Linked-list queues have dynamic capacity limited by available system memory and allocation success.',
      },
      {
        mistake: 'Traversing the entire list to insert a node when a Rear pointer is already maintained.',
        problem: 'Traversing from front to find the tail degrades Enqueue from O(1) to O(n).',
        correction: 'Use the maintained rear pointer directly: rear->next = newNode; rear = newNode.',
      },
    ],
    dsaConnection: {
      explanation: 'A singly linked list with both head (front) and tail (rear) pointers achieves strict O(1) enqueue and dequeue without fixed capacity or false overflow, making it the classic pointer-based dynamic queue representation.',
      structureUsage: [
        { structure: 'Singly Linked List (Head + Tail)', usage: 'Head acts as Front (O(1) removal) and Tail acts as Rear (O(1) append).' },
        { structure: 'Dynamic Memory Management (RAII)', usage: 'Queue destructor ~Queue() cleans up all heap-allocated nodes automatically.' },
        { structure: 'Unbounded Task / Event Queues', usage: 'Ideal when maximum queue length cannot be known at compile time.' },
      ],
    },
    practiceQuestions: [
      {
        id: 'q03-t1',
        type: 'conceptual',
        question: 'Theory Q1: Explain the linked-list representation of a queue.',
        correctAnswer: 'A linked-list queue uses dynamically allocated nodes linked in sequence, with front pointing to the first node and rear pointing to the last node (whose next is nullptr).',
        explanation: 'It grows and shrinks dynamically as nodes are allocated on enqueue and deleted on dequeue.',
      },
      {
        id: 'q03-t2',
        type: 'conceptual',
        question: 'Theory Q2: What information is stored in each node?',
        correctAnswer: 'Each node stores two fields: data (the element value) and next (a pointer to the next node in the queue).',
        explanation: 'Defined in C++ as struct Node { int data; Node* next; };.',
      },
      {
        id: 'q03-t3',
        type: 'conceptual',
        question: 'Theory Q3: What is the role of Front and Rear pointers?',
        correctAnswer: 'Front stores the address of the first node (next to be deleted), and Rear stores the address of the last node (where new nodes are attached).',
        explanation: 'Maintaining both pointers enables O(1) dequeue at front and O(1) enqueue at rear.',
      },
      {
        id: 'q03-t4',
        type: 'conceptual',
        question: 'Theory Q4: Explain enqueue using a linked list.',
        correctAnswer: 'Allocate a new node with data and next = nullptr; if empty set front = rear = newNode, otherwise link rear->next = newNode and set rear = newNode.',
        explanation: 'Runs in O(1) time and O(1) auxiliary space per insertion.',
      },
      {
        id: 'q03-t5',
        type: 'conceptual',
        question: 'Theory Q5: Explain dequeue using a linked list.',
        correctAnswer: 'If front == nullptr report Queue Underflow; otherwise save temp = front, move front = front->next, set rear = nullptr if front became nullptr, and delete temp.',
        explanation: 'Runs in O(1) time and immediately frees memory of the removed node.',
      },
      {
        id: 'q03-t6',
        type: 'conceptual',
        question: 'Theory Q6: Why must Rear be set to nullptr when the last node is deleted?',
        correctAnswer: 'If Rear is not reset to nullptr, it continues pointing to the deleted memory location, creating a dangling pointer and unsafe behavior.',
        explanation: 'When the single remaining node is deleted, front becomes nullptr, so rear must also become nullptr to reflect an empty queue.',
      },
      {
        id: 'q03-t7',
        type: 'conceptual',
        question: 'Theory Q7: Compare array-based and linked-list-based queues.',
        correctAnswer: 'Array queues have fixed capacity, pre-allocated contiguous storage, no per-element pointer overhead, and linear false-overflow limits; linked-list queues have dynamic capacity, allocate node-by-node, require one next pointer per node, and free deleted nodes.',
        explanation: 'Both support O(1) enqueue and O(1) dequeue (with front/rear maintained) and O(n) total space.',
      },
      {
        id: 'q03-t8',
        type: 'conceptual',
        question: 'Theory Q8: Analyze the time complexity of enqueue and dequeue operations.',
        correctAnswer: 'Both enqueue and dequeue take O(1) time because they perform a constant number of pointer updates using front and rear without traversing the list.',
        explanation: 'Display takes O(n) time because it traverses every node from front to nullptr.',
      },
      {
        id: 'q03-d1',
        type: 'predict_output',
        question: 'Dry-Run Q1: Perform the operations below and find: (a) Final queue, (b) Front element, (c) Rear element.',
        codeSnippet: 'Enqueue(5)  Enqueue(10)  Enqueue(15)  Dequeue()  Enqueue(20)',
        correctAnswer: 'Final queue: 10 -> 15 -> 20 -> NULL | Front element: 10 | Rear element: 20',
        explanation: 'Trace:\n• Enqueue(5): 5\n• Enqueue(10): 5 -> 10\n• Enqueue(15): 5 -> 10 -> 15\n• Dequeue() removes 5: 10 -> 15\n• Enqueue(20): 10 -> 15 -> 20 -> NULL. Front = 10, Rear = 20.',
      },
      {
        id: 'q03-d2',
        type: 'predict_output',
        question: 'Dry-Run Q2: Initially, the queue is empty. Perform the operations below and find the final values of Front and Rear.',
        codeSnippet: 'Enqueue(100)  Dequeue()',
        correctAnswer: 'Front = nullptr (NULL) and Rear = nullptr (NULL).',
        explanation: 'Enqueue(100) creates one node and points both Front and Rear to it. Dequeue() removes that sole node, advances Front to nullptr, and resets Rear to nullptr.',
      },
      {
        id: 'q03-d3',
        type: 'predict_output',
        question: 'Dry-Run Q3: Perform two dequeue operations on the initial queue below. Draw the resulting linked list and identify Front and Rear.',
        codeSnippet: '10 -> 20 -> 30 -> NULL',
        correctAnswer: 'Resulting linked list: 30 -> NULL | Front points to node 30 | Rear points to node 30.',
        explanation: 'First Dequeue() removes 10 (leaving 20 -> 30 -> NULL). Second Dequeue() removes 20 (leaving single node 30 -> NULL with Front == Rear pointing to node 30).',
      },
      {
        id: 'q03-c1',
        type: 'coding',
        question: 'Coding Q1: Implement a queue using a singly linked list.',
        codeSnippet: `struct Node { int data; Node* next; };
class Queue {
    Node *front = nullptr, *rear = nullptr;
public:
    bool isEmpty() { return front == nullptr; }
    void enqueue(int v) {
        Node* n = new Node{v, nullptr};
        if (!front) front = rear = n;
        else { rear->next = n; rear = n; }
    }
    void dequeue() {
        if (!front) return;
        Node* tmp = front;
        front = front->next;
        if (!front) rear = nullptr;
        delete tmp;
    }
};`,
        correctAnswer: 'Maintain front and rear pointers to a singly linked list of Node{data, next} with O(1) enqueue and dequeue.',
        explanation: 'See Section 7 for the complete 139-line Queue class with showFront(), showRear(), display(), and ~Queue().',
      },
      {
        id: 'q03-c2',
        type: 'coding',
        question: 'Coding Q2: Implement enqueue and dequeue operations.',
        codeSnippet: `void enqueue(int value) {
    Node* newNode = new Node();
    newNode->data = value;
    newNode->next = nullptr;
    if (front == nullptr) { front = rear = newNode; }
    else { rear->next = newNode; rear = newNode; }
}

void dequeue() {
    if (front == nullptr) { cout << "Queue Underflow\\n"; return; }
    Node* temp = front;
    front = front->next;
    if (front == nullptr) rear = nullptr;
    delete temp;
}`,
        correctAnswer: 'enqueue allocates a tail node at rear; dequeue unlinks front, clears rear if empty, and deletes temp.',
        explanation: 'Both operations run in O(1) time.',
      },
      {
        id: 'q03-c3',
        type: 'coding',
        question: 'Coding Q3: Write functions to display Front and Rear elements.',
        codeSnippet: `void showFront() {
    if (isEmpty()) cout << "Queue is Empty\\n";
    else cout << "Front: " << front->data << endl;
}

void showRear() {
    if (isEmpty()) cout << "Queue is Empty\\n";
    else cout << "Rear: " << rear->data << endl;
}`,
        correctAnswer: 'Check isEmpty() (front == nullptr), then access front->data and rear->data.',
        explanation: 'Both run in O(1) time.',
      },
      {
        id: 'q03-c4',
        type: 'coding',
        question: 'Coding Q4: Write a function to display all queue elements.',
        codeSnippet: `void display() {
    if (isEmpty()) { cout << "Queue is Empty\\n"; return; }
    Node* temp = front;
    cout << "Queue: ";
    while (temp != nullptr) {
        cout << temp->data << " ";
        temp = temp->next;
    }
    cout << endl;
}`,
        correctAnswer: 'Traverse from front following temp = temp->next until temp == nullptr.',
        explanation: 'Traverses all n nodes in O(n) time without modifying front or rear.',
      },
      {
        id: 'q03-c5',
        type: 'coding',
        question: 'Coding Q5: Write a function to check whether the linked-list queue is empty.',
        codeSnippet: `bool isEmpty() {
    return front == nullptr;
}`,
        correctAnswer: 'Return front == nullptr.',
        explanation: 'Because both front and rear are reset to nullptr when the last node is deleted, front == nullptr accurately indicates emptiness in O(1) time.',
      },
      {
        id: 'q03-c6',
        type: 'coding',
        question: 'Coding Q6: Implement a destructor to free all remaining nodes.',
        codeSnippet: `~Queue() {
    while (!isEmpty()) {
        Node* temp = front;
        front = front->next;
        delete temp;
    }
    rear = nullptr;
}`,
        correctAnswer: 'Loop while !isEmpty(), unlink and delete each front node, then set rear = nullptr.',
        explanation: 'Prevents memory leaks when the Queue object goes out of scope.',
      },
    ],
    quickRevision: {
      terms: [
        { term: 'Node Structure', remember: 'struct Node { int data; Node* next; };' },
        { term: 'Empty Linked Queue', remember: 'front == nullptr && rear == nullptr' },
        { term: 'Single-Node Queue', remember: 'front == rear (both point to the sole node)' },
        { term: 'Dangling Pointer Fix', remember: 'After front = front->next, if (front == nullptr) rear = nullptr;' },
      ],
      rules: [
        'Enqueue allocates a new node with next = nullptr and appends at rear in O(1) time.',
        'Dequeue saves temp = front, advances front, resets rear if empty, and calls delete temp in O(1) time.',
        'Linked-list queues have O(n) space for active nodes plus one next pointer per node.',
        'Always implement ~Queue() to free dynamically allocated nodes when the queue is destroyed.',
      ],
    },
    furtherLearning: {
      nextTopic: 'Q04 — Circular Queues, Deques and Priority Queues',
      nextTopicId: 'Q04',
      references: [
        { title: 'GeeksforGeeks — Queue Linked List Implementation', url: 'https://www.geeksforgeeks.org/queue-linked-list-implementation/' },
        { title: 'cppreference — std::list', url: 'https://en.cppreference.com/w/cpp/container/list' },
      ],
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/Q03 - Queue Implementation Using Linked Lists.pdf',
      filename: 'Q03 - Queue Implementation Using Linked Lists.pdf',
    },
  },

  // =========================================================================
  // Q04: Circular Queues, Deques and Priority Queues (Complete 19-Page PDF Content)
  // =========================================================================
  {
    id: 'Q04',
    category: 'core_dsa',
    moduleId: 'queues',
    moduleName: 'Queues (FIFO)',
    title: 'Circular Queues, Deques and Priority Queues',
    subtitle: 'Module: Queues • Note ID: Q04 • Programming Language: C++ • Concepts Covered: QU-C18 to QU-C23',
    language: 'C++ (C++17 standard)',
    level: 'Intermediate',
    estimatedStudyTime: '65-80 mins',
    purpose: 'Master Circular Queues using modulo wrap-around to eliminate false overflow, Double-Ended Queues (Deques) including input/output-restricted variants, and Priority Queues backed by binary heaps using C++ STL.',
    keyMotto: 'Wrap circular indices with % SIZE, flex both ends with deque, and serve highest importance first with priority_queue.',
    conceptTags: [
      'circular_queue',
      'modulo_wraparound',
      'deque',
      'input_restricted_deque',
      'output_restricted_deque',
      'priority_queue',
      'binary_heap',
      'stl_deque_priority_queue',
    ],
    prerequisiteTags: [
      'array_queue',
      'false_overflow',
      'fifo_principle',
    ],
    recommendedWhen: [
      'Fixing false overflow in fixed-size arrays with circular modulo arithmetic',
      'Choosing between std::deque, input-restricted deque, and output-restricted deque',
      'Using C++ STL std::priority_queue as a max-heap or min-heap (greater<int>)',
    ],
    learningObjectives: [
      'Understand the structure and working of a circular queue.',
      'Perform insertion and deletion operations in a circular queue.',
      'Understand a deque and its operations.',
      'Differentiate input-restricted and output-restricted deques.',
      'Understand priority queues and how they work.',
      'Implement priority queues using C++ STL.',
    ],
    prerequisites: [
      'Q01 — Introduction to Queues and Operations and Q02 — Queue Implementation Using Arrays.',
      'Basic familiarity with the C++ Standard Template Library (STL).',
    ],
    introduction: {
      whatIsIt: 'Standard linear queues suffer from false overflow in fixed arrays and restrict operations to a single insertion end and single removal end in strict FIFO order. This module covers three specialized queue structures: Circular Queues (wrapping rear and front around using modulo arithmetic), Deques (allowing insertion and deletion at both ends), and Priority Queues (serving elements by priority, typically implemented with binary heaps).',
      whyNeeded: [
        'Reuses empty array positions at the front to avoid false overflow in fixed-size buffers.',
        'Supports insertion and/or deletion at both ends (Deques) for scheduling and sliding-window algorithms.',
        'Processes tasks by priority rather than arrival order (Priority Queues for Dijkstra, Prim, CPU scheduling).',
      ],
      analogy: 'A circular queue is a circular carousel of seats (seat 4 wraps back to seat 0); a deque is a two-door train car where passengers can board or exit from either door; a priority queue is an emergency room triage system where the most critical patient is treated before earlier mild arrivals.',
    },
    sections: [
      {
        id: 'q04-circular-queue-structure',
        title: '2.1 Circular Queue Structure and Working (Concept ID: QU-C18 | Level: Intermediate)',
        content: 'What is a Circular Queue?\nA circular queue is a type of queue in which the last position is connected back to the first position. Unlike a linear queue, a circular queue allows us to reuse empty spaces created after deleting elements. It follows the FIFO (First In, First Out) principle.\n\nWhy Do We Need a Circular Queue?\nConsider an array of size 5: initially [10, 20, 30, 40, 50]. After deleting two elements, the queue becomes [_, _, 30, 40, 50]. In a simple linear queue, the rear has already reached the last array position, so inserting another element may not be possible even though the first two positions are empty—this is called false overflow. A circular queue solves this problem by allowing the rear pointer to wrap around to the beginning of the array.\n\nCircular Queue Representation\nA circular queue uses:\n• Front: Points to the first element.\n• Rear: Points to the last element.\n• Array: Stores the queue elements.\nThe positions are connected circularly (for size 5: 0 -> 1 -> 2 -> 3 -> 4 -> 0).\n\nImportant Conditions\n• Empty condition: front == -1 (checks whether front is -1, indicating no elements).\n• Full condition: (rear + 1) % SIZE == front (advances rear circularly using % SIZE and checks if the next slot equals front).\nThe modulo operator (%) helps the rear or front pointer return to index 0 after reaching the last position.\n\nExample\nSuppose the queue has size 5. Insert: 10, 20, 30, 40, 50 (now full). Delete two elements: 10 and 20 (front moves forward, leaving two empty positions). Insert 60 and 70 (rear wraps around to the beginning and uses the empty positions). Physical array layout: [60, 70, 30, 40, 50]. Logical queue order: 30 -> 40 -> 50 -> 60 -> 70. Notice that the logical order is different from the physical array order.\n\nAdvantages\n• Reuses empty array positions.\n• Avoids false overflow.\n• Efficient insertion and deletion.\n• Suitable for fixed-size buffering.',
        codeBlocks: [
          {
            caption: 'Circular Index Ring, Conditions & Physical vs Logical Layout',
            code: `Initial Array:       [10, 20, 30, 40, 50]
After Two Deletions: [ _,  _, 30, 40, 50]

Circular Index Ring (SIZE = 5):
0 -> 1 -> 2 -> 3 -> 4 -> 0

// Circular Queue Empty Condition
front == -1

// Circular Queue Full Condition
(rear + 1) % SIZE == front

After Wrap-Around Insert(60, 70):
Physical Array Layout: [60, 70, 30, 40, 50]
Logical Queue Order:   30 -> 40 -> 50 -> 60 -> 70`,
            explanation: 'Line-by-line explanation:\n• Empty Condition (Line 1): Checks whether front is -1, which indicates that the circular queue currently contains no elements.\n• Full Condition (Line 1): Advances rear circularly using % SIZE and checks if the next slot equals front.',
          },
        ],
      },
      {
        id: 'q04-circular-queue-operations',
        title: '2.2 Circular Queue Operations, C++ Program & Dry Run (Concept ID: QU-C19 | Level: Intermediate)',
        content: 'The main operations are:\n1. Enqueue — Insert an element.\n2. Dequeue — Remove an element.\n3. Peek — View the front element.\n4. Display — Show all queue elements.\n5. IsEmpty — Check whether the queue is empty.\n6. IsFull — Check whether the queue is full.\n\nA. Enqueue Operation Steps:\n1. Check whether the queue is full.\n2. If full, display overflow.\n3. If empty, set both front and rear to 0.\n4. Otherwise, update rear using (rear + 1) % SIZE.\n5. Insert the new element at rear.\n\nB. Dequeue Operation Steps:\n1. Check whether the queue is empty.\n2. If empty, display underflow.\n3. Store the element at front.\n4. If front equals rear, reset both to -1.\n5. Otherwise, update front using (front + 1) % SIZE.\n\nC. Peek Operation:\nReturn the element at the front without removing it.\n\nDry Run & Complexity:\nThe rear wraps from index 4 to index 0 and then index 1. Space Complexity: O(n), where n is the array capacity.',
        codeBlocks: [
          {
            caption: 'CircularQueue Class Program (Lines 1–105)',
            code: `#include <iostream>
using namespace std;

class CircularQueue {
    int arr[5];
    int front, rear;
    const int SIZE = 5;

public:
    CircularQueue() {
        front = rear = -1;
    }

    bool isEmpty() {
        return front == -1;
    }

    bool isFull() {
        return (rear + 1) % SIZE == front;
    }

    void enqueue(int value) {
        if (isFull()) {
            cout << "Queue Overflow\\n";
            return;
        }

        if (isEmpty()) {
            front = rear = 0;
        } else {
            rear = (rear + 1) % SIZE;
        }

        arr[rear] = value;
        cout << value << " inserted\\n";
    }

    void dequeue() {
        if (isEmpty()) {
            cout << "Queue Underflow\\n";
            return;
        }

        cout << arr[front] << " deleted\\n";

        if (front == rear) {
            front = rear = -1;
        } else {
            front = (front + 1) % SIZE;
        }
    }

    void peek() {
        if (isEmpty()) {
            cout << "Queue is empty\\n";
        } else {
            cout << "Front element: " << arr[front] << "\\n";
        }
    }

    void display() {
        if (isEmpty()) {
            cout << "Queue is empty\\n";
            return;
        }

        int i = front;

        cout << "Queue: ";

        while (true) {
            cout << arr[i] << " ";

            if (i == rear)
                break;

            i = (i + 1) % SIZE;
        }

        cout << "\\n";
    }
};

int main() {
    CircularQueue q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);
    q.enqueue(40);
    q.enqueue(50);

    q.display();

    q.dequeue();
    q.dequeue();

    q.enqueue(60);
    q.enqueue(70);

    q.display();
    q.peek();

    return 0;
}`,
            expectedOutput: `10 inserted
20 inserted
30 inserted
40 inserted
50 inserted
Queue: 10 20 30 40 50 
10 deleted
20 deleted
60 inserted
70 inserted
Queue: 30 40 50 60 70 
Front element: 30`,
            explanation: 'Line-by-line explanation:\n• Lines 1–2: Include <iostream> and bring std into scope.\n• Lines 4–12: Define CircularQueue with arr[5], front, rear, and SIZE = 5, initializing both pointers to -1.\n• Lines 14–20: isEmpty() checks front == -1; isFull() checks (rear + 1) % SIZE == front.\n• Lines 22–36: enqueue(value) checks overflow, sets front = rear = 0 on first insertion or wraps rear with % SIZE, and stores value.\n• Lines 38–51: dequeue() checks underflow, prints arr[front], resets both indices to -1 if front == rear, or advances front with % SIZE.\n• Lines 53–81: peek() displays the front element; display() steps circularly from front to rear.\n• Lines 84–105: main fills the queue, deletes two items, wraps around by inserting 60 and 70, and displays the result and front element.',
          },
        ],
        dryRunTable: {
          headers: ['Operation', 'Front', 'Rear', 'Logical Queue'],
          rows: [
            ['Initial', '-1', '-1', 'Empty'],
            ['Enqueue 10', '0', '0', '10'],
            ['Enqueue 20', '0', '1', '10, 20'],
            ['Enqueue 30', '0', '2', '10, 20, 30'],
            ['Enqueue 40', '0', '3', '10, 20, 30, 40'],
            ['Enqueue 50', '0', '4', '10, 20, 30, 40, 50'],
            ['Dequeue', '1', '4', '20, 30, 40, 50'],
            ['Dequeue', '2', '4', '30, 40, 50'],
            ['Enqueue 60', '2', '0', '30, 40, 50, 60'],
            ['Enqueue 70', '2', '1', '30, 40, 50, 60, 70'],
          ],
        },
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Enqueue', 'O(1)'],
            ['Dequeue', 'O(1)'],
            ['Peek', 'O(1)'],
            ['IsEmpty', 'O(1)'],
            ['IsFull', 'O(1)'],
            ['Display', 'O(n)'],
          ],
        },
      },
      {
        id: 'q04-deque-structure-stl',
        title: '3.1 Double-Ended Queue (Deque) Structure, Operations & C++ STL (Concept ID: QU-C20 | Level: Intermediate)',
        content: 'What is a Deque?\nA deque (pronounced "deck") stands for Double-Ended Queue. It is a linear data structure in which insertion and deletion are allowed at both ends. Unlike a normal queue, which inserts at the rear and deletes from the front, a deque provides flexibility at both ends.\n\nStructure\nA deque supports:\n• Insertion at front.\n• Insertion at rear.\n• Deletion from front.\n• Deletion from rear.\n• Accessing the front and rear elements.\n\nC++ Implementation Using STL\nC++ provides a built-in deque container through the <deque> header.',
        codeBlocks: [
          {
            caption: 'Double-Ended Queue Diagram',
            code: `Front ⇄ 10 ⇄ 20 ⇄ 30 ⇄ Rear`,
            explanation: 'Both front and rear ends support insertion and deletion.',
          },
          {
            caption: 'STL Deque Operations Program (Lines 1–38)',
            code: `#include <iostream>
#include <deque>
using namespace std;

int main() {
    deque<int> dq;

    dq.push_back(10);
    dq.push_back(20);

    dq.push_front(5);

    cout << "Deque: ";

    for (int x : dq) {
        cout << x << " ";
    }

    cout << "\\n";

    dq.pop_front();
    dq.pop_back();

    cout << "After deletion: ";

    for (int x : dq) {
        cout << x << " ";
    }

    cout << "\\n";

    if (!dq.empty()) {
        cout << "Front: " << dq.front() << "\\n";
        cout << "Rear: " << dq.back() << "\\n";
    }

    return 0;
}`,
            expectedOutput: `Deque: 5 10 20 
After deletion: 10 
Front: 10
Rear: 10`,
            explanation: 'Line-by-line explanation:\n• Lines 1–3: Include <iostream> and <deque> and use std.\n• Lines 6–11: Declare deque<int> dq, push 10 and 20 at the back, and push 5 at the front.\n• Lines 13–19: Print the current elements of dq.\n• Lines 21–30: Remove one element from the front (pop_front()) and one from the back (pop_back()), then print the remaining elements.\n• Lines 32–37: Check !dq.empty(), print dq.front() and dq.back(), and return 0.',
          },
        ],
        comparisonTable: {
          headers: ['Operation', 'Description'],
          rows: [
            ['insertFront(x)', 'Inserts x at the front'],
            ['insertRear(x)', 'Inserts x at the rear'],
            ['deleteFront()', 'Removes the front element'],
            ['deleteRear()', 'Removes the rear element'],
            ['getFront()', 'Returns the front element'],
            ['getRear()', 'Returns the rear element'],
            ['isEmpty()', 'Checks whether the deque is empty'],
          ],
        },
        dryRunTable: {
          headers: ['Operation', 'Deque'],
          rows: [
            ['Initially', 'Empty'],
            ['push_back(10)', '10'],
            ['push_back(20)', '10, 20'],
            ['push_front(5)', '5, 10, 20'],
            ['pop_front()', '10, 20'],
            ['pop_back()', '10'],
          ],
        },
      },
      {
        id: 'q04-deque-complexity',
        title: '3.1b C++ STL Deque Complexity Analysis',
        content: 'For the C++ STL deque, insertion/deletion at both ends, front/back access, and random access using [] all run in O(1) time. The deque provides efficient operations at both ends.',
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['push_front()', 'O(1)'],
            ['push_back()', 'O(1)'],
            ['pop_front()', 'O(1)'],
            ['pop_back()', 'O(1)'],
            ['front()', 'O(1)'],
            ['back()', 'O(1)'],
            ['Random access using []', 'O(1)'],
          ],
        },
      },
      {
        id: 'q04-restricted-deques',
        title: '3.2 Input-Restricted and Output-Restricted Deque (Concept ID: QU-C21 | Level: Advanced)',
        content: 'Deques can be classified based on which operations are restricted.\n\nA. Input-Restricted Deque\nIn an input-restricted deque:\n• Insertion is allowed at only one end.\n• Deletion is allowed at both ends.\nExample: Insertion -> Rear, Deletion <- Front and Rear. This means elements can be added only at the rear, but removed from either end.\n\nB. Output-Restricted Deque\nIn an output-restricted deque:\n• Insertion is allowed at both ends.\n• Deletion is allowed at only one end.\nExample: Insertion -> Front and Rear, Deletion <- Front only. This means elements can be added at either end, but removed only from the front.\n\nEasy Way to Remember\n• Input restriction means restricting where elements enter.\n• Output restriction means restricting where elements leave.\n\nApplications\nDeques and their restricted forms can be useful in:\n• Scheduling systems.\n• Task management.\n• Data processing.\n• Algorithms that need access to both ends.',
        codeBlocks: [
          {
            caption: 'Input-Restricted vs Output-Restricted Flow',
            code: `Input-Restricted Flow:
Insertion -> Rear     Deletion <- Front and Rear

Output-Restricted Flow:
Insertion -> Front and Rear     Deletion <- Front only`,
            explanation: 'Input restriction restricts insertion to one end; output restriction restricts deletion to one end.',
          },
        ],
        comparisonTable: {
          headers: ['Feature', 'Input-Restricted Deque', 'Output-Restricted Deque'],
          rows: [
            ['Insertion', 'One end only', 'Both ends'],
            ['Deletion', 'Both ends', 'One end only'],
            ['Main restriction', 'Input', 'Output'],
            ['Flexibility', 'Restricted insertion', 'Restricted deletion'],
          ],
        },
      },
      {
        id: 'q04-priority-queue-structure',
        title: '4.1 Priority Queue Structure and Working (Concept ID: QU-C22 | Level: Intermediate)',
        content: 'What is a Priority Queue?\nA priority queue is a special type of queue in which each element is associated with a priority. Elements are removed based on their priority rather than simply following their insertion order. The element with the highest priority is served first according to the priority convention being used.\n\nImportant: A priority queue does not necessarily follow FIFO order.\n\nExample\nConsider Tasks A (2), B (5), C (1), D (4). Assume a larger number represents a higher priority. The removal order will be: B -> D -> A -> C. Even though A was inserted first, B is removed first because it has the highest priority. If two elements have equal priority, their order is not necessarily FIFO unless the implementation explicitly maintains insertion order.\n\nTypes of Priority Queues\n1. Max-Priority Queue:\n• The largest-priority element is removed first.\n• In a max-heap, the largest value is at the root.\n2. Min-Priority Queue:\n• The smallest-priority element is removed first.\n• In a min-heap, the smallest value is at the root.\n\nHow Is a Priority Queue Implemented?\nA priority queue can be implemented using:\n• Arrays.\n• Linked lists.\n• Binary heaps.\n• Other tree-based structures.\nA binary heap is a commonly used implementation because it supports efficient insertion and deletion.\n\nBinary Heap\nA binary heap is a complete binary tree that follows a heap-order property.\n• Max-Heap: Every parent is greater than or equal to its children.\n• Min-Heap: Every parent is less than or equal to its children.',
        codeBlocks: [
          {
            caption: 'Priority Removal Order & Max-Heap Tree Example',
            code: `Priority Removal Order:
B -> D -> A -> C

Max-Heap Tree Example:
      50
     /  \\
   30    40
  /  \\
10    20`,
            explanation: 'In a max-heap, the maximum element (50) is always at the root.',
          },
        ],
        comparisonTable: {
          headers: ['Task', 'Priority'],
          rows: [
            ['A', '2'],
            ['B', '5'],
            ['C', '1'],
            ['D', '4'],
          ],
        },
      },
      {
        id: 'q04-priority-queue-stl',
        title: '4.2 Priority Queue Operations and C++ STL Implementation (Concept ID: QU-C23 | Level: Advanced)',
        content: 'C++ Priority Queue Using STL\nC++ provides a priority queue through the <queue> header.\n\nA. Max-Heap\nBy default, priority_queue creates a max-heap: priority_queue<int> pq; — the largest element is removed first.\n\nB. Min-Heap\nTo create a min-heap, use greater<int>: priority_queue<int, vector<int>, greater<int>> pq; — the smallest element is removed first.\n\nUnderstanding the Syntax:\n• int represents the stored data type.\n• vector<int> is the underlying container.\n• greater<int> defines the ordering for a min-heap.',
        codeBlocks: [
          {
            caption: 'STL Max-Heap Priority Queue (Lines 1–21)',
            code: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    priority_queue<int> pq;

    pq.push(30);
    pq.push(10);
    pq.push(50);
    pq.push(20);

    cout << "Elements in priority order: ";

    while (!pq.empty()) {
        cout << pq.top() << " ";
        pq.pop();
    }

    return 0;
}`,
            expectedOutput: 'Elements in priority order: 50 30 20 10 ',
            explanation: 'Line-by-line explanation:\n• Lines 1–3: Include <iostream> and <queue> and bring std into scope.\n• Lines 6–11: Declare max-heap priority_queue<int> pq and push 30, 10, 50, and 20.\n• Lines 13–20: Loop while !pq.empty(), printing pq.top() (largest element) and calling pq.pop().',
          },
          {
            caption: 'STL Min-Heap Priority Queue (Lines 1–23)',
            code: `#include <iostream>
#include <queue>
#include <vector>
#include <functional>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> pq;

    pq.push(30);
    pq.push(10);
    pq.push(50);
    pq.push(20);

    cout << "Elements in ascending order: ";

    while (!pq.empty()) {
        cout << pq.top() << " ";
        pq.pop();
    }

    return 0;
}`,
            expectedOutput: 'Elements in ascending order: 10 20 30 50 ',
            explanation: 'Line-by-line explanation:\n• Lines 1–5: Include headers for I/O, queue, vector, and functional, and use std.\n• Lines 8–13: Declare min-heap priority_queue with vector<int> and greater<int>, then push 30, 10, 50, and 20.\n• Lines 15–22: Pop and print elements from smallest to largest until empty.',
          },
          {
            caption: 'Max-Heap vs Min-Heap Declarations',
            code: `// Max-Heap Declaration
priority_queue<int> pq;

// Min-Heap Declaration
priority_queue<int, vector<int>, greater<int>> pq;`,
            explanation: 'Default priority_queue<T> uses std::less<T> over std::vector<T> (max-heap); passing std::greater<T> turns it into a min-heap.',
          },
        ],
        comparisonTable: {
          headers: ['Operation', 'Description'],
          rows: [
            ['push(x)', 'Inserts an element'],
            ['top()', 'Returns the highest-priority element'],
            ['pop()', 'Removes the highest-priority element'],
            ['empty()', 'Checks whether the queue is empty'],
            ['size()', 'Returns the number of elements'],
          ],
        },
      },
      {
        id: 'q04-priority-queue-dry-run-complexity',
        title: '4.2b Priority Queue Dry Run, Complexity Analysis & Applications',
        content: 'Dry Run: Max-Heap\nOperations: 1. Insert 30. 2. Insert 10. 3. Insert 50. 4. Insert 20. 5. Remove the highest-priority element repeatedly. The top element changes after every removal.\n\nComplexity Analysis\nFor a binary-heap-based priority queue, push() and pop() take O(log n), top(), empty(), and size() take O(1), building a heap from a range takes O(n), and Space Complexity is O(n).\n\nApplications of Priority Queues\n• CPU and task scheduling.\n• Dijkstra\'s shortest path algorithm.\n• Prim\'s minimum spanning tree algorithm.\n• Event-driven simulation.\n• Network packet scheduling.\n• Managing tasks according to importance.',
        dryRunTable: {
          headers: ['Operation', 'Priority Queue (highest first)'],
          rows: [
            ['push(30)', '30'],
            ['push(10)', '30, 10'],
            ['push(50)', '50, 30, 10'],
            ['push(20)', '50, 30, 20, 10'],
            ['pop()', '30, 20, 10'],
            ['pop()', '20, 10'],
          ],
        },
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['push()', 'O(log n)'],
            ['pop()', 'O(log n)'],
            ['top()', 'O(1)'],
            ['empty()', 'O(1)'],
            ['size()', 'O(1)'],
            ['Build heap from a range', 'O(n)'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing circular queue operations with linear queue operations.',
        problem: 'Using linear full check (rear == SIZE - 1) or incrementing indices without wrapping breaks space reuse in a circular queue.',
        correction: 'Use (rear + 1) % SIZE == front for isFull() and wrap both front and rear using % SIZE.',
      },
      {
        mistake: 'Forgetting to use the modulo operator when updating circular queue indices.',
        problem: 'Plain rear++ or front++ walks past index SIZE - 1 instead of wrapping back to 0.',
        correction: 'Always update via rear = (rear + 1) % SIZE and front = (front + 1) % SIZE.',
      },
      {
        mistake: 'Incorrectly checking the full condition in a circular queue.',
        problem: 'Checking rear == SIZE - 1 rejects valid wrap-around insertions; checking rear == front confuses full with single-element state.',
        correction: 'Check (rear + 1) % SIZE == front in the classic sentinel-free circular array convention.',
      },
      {
        mistake: 'Forgetting to reset front and rear when the last element is deleted.',
        problem: 'Advancing front past rear leaves front != -1 even though the circular queue is empty.',
        correction: 'When front == rear in dequeue(), reset front = rear = -1.',
      },
      {
        mistake: 'Assuming a deque allows insertion and deletion at only one end.',
        problem: 'Underusing or misunderstanding deque capabilities.',
        correction: 'A general deque supports push and pop at both front and rear in O(1) time.',
      },
      {
        mistake: 'Confusing input-restricted and output-restricted deques.',
        problem: 'Mixing up which operation (insertion vs deletion) is restricted to one end.',
        correction: 'Input-restricted: insert at 1 end, delete at both ends. Output-restricted: insert at both ends, delete at 1 end.',
      },
      {
        mistake: 'Assuming a priority queue always follows FIFO.',
        problem: 'Expecting insertion order removal when priorities differ.',
        correction: 'Priority queues always remove the highest-priority (or lowest-priority in a min-heap) element first.',
      },
      {
        mistake: 'Assuming C++ priority_queue<int> is a min-heap.',
        problem: 'Expecting smallest elements first from priority_queue<int>.',
        correction: 'priority_queue<int> is a max-heap by default; use priority_queue<int, vector<int>, greater<int>> for a min-heap.',
      },
      {
        mistake: 'Assuming elements with equal priority are automatically processed in insertion order.',
        problem: 'Standard binary heaps do not guarantee FIFO stability among equal priorities.',
        correction: 'If equal-priority tie-breaking must follow insertion order, explicitly attach a sequence counter to each element.',
      },
    ],
    dsaConnection: {
      explanation: 'Circular queues, deques, and priority queues power core systems and graph algorithms: circular buffers manage Round Robin scheduling and streaming I/O, deques power O(n) Sliding Window Maximum (Q06), and binary-heap priority queues drive Dijkstra\'s shortest path and Prim\'s MST algorithms.',
      structureUsage: [
        { structure: 'Circular Queue', usage: 'Fixed-size ring buffer with O(1) enqueue/dequeue and zero false overflow.' },
        { structure: 'std::deque<T>', usage: 'O(1) push/pop at both ends plus O(1) random access; foundation for monotonic deques.' },
        { structure: 'std::priority_queue<T>', usage: 'Binary heap with O(log n) push/pop and O(1) top; defaults to max-heap.' },
      ],
    },
    practiceQuestions: [
      {
        id: 'q04-t1',
        type: 'conceptual',
        question: 'Theory Q1: What is a circular queue? Why is it needed?',
        correctAnswer: 'A circular queue connects the last array position back to the first so freed slots at the front can be reused, eliminating false overflow in linear array queues.',
        explanation: 'Modulo wrap-around keeps enqueue and dequeue at O(1) while maximizing array utilization.',
      },
      {
        id: 'q04-t2',
        type: 'conceptual',
        question: 'Theory Q2: Explain the full and empty conditions of a circular queue.',
        correctAnswer: 'Empty condition: front == -1. Full condition: (rear + 1) % SIZE == front.',
        explanation: 'When front is -1 no element exists; when advancing rear circularly by 1 reaches front, the circular queue is full.',
      },
      {
        id: 'q04-t3',
        type: 'conceptual',
        question: 'Theory Q3: What is false overflow?',
        correctAnswer: 'False overflow happens in a linear array queue when rear reaches SIZE - 1 and rejects insertions even though earlier positions at the front were freed by dequeues.',
        explanation: 'Circular queues prevent false overflow by wrapping rear around to index 0.',
      },
      {
        id: 'q04-t4',
        type: 'conceptual',
        question: 'Theory Q4: Explain enqueue and dequeue operations in a circular queue.',
        correctAnswer: 'Enqueue checks (rear + 1) % SIZE == front; if empty sets front = rear = 0, else rear = (rear + 1) % SIZE, and stores at arr[rear]. Dequeue checks front == -1; reads arr[front], resets both to -1 if front == rear, else front = (front + 1) % SIZE.',
        explanation: 'Both operations execute in O(1) time.',
      },
      {
        id: 'q04-t5',
        type: 'conceptual',
        question: 'Theory Q5: What is a deque? List its operations.',
        correctAnswer: 'A deque (Double-Ended Queue) allows insertion and deletion at both front and rear ends. Operations: insertFront(x), insertRear(x), deleteFront(), deleteRear(), getFront(), getRear(), isEmpty().',
        explanation: 'In C++ STL (<deque>), these correspond to push_front, push_back, pop_front, pop_back, front, back, and empty.',
      },
      {
        id: 'q04-t6',
        type: 'conceptual',
        question: 'Theory Q6: Differentiate input-restricted and output-restricted deques.',
        correctAnswer: 'An input-restricted deque allows insertion at one end only and deletion at both ends; an output-restricted deque allows insertion at both ends and deletion at one end only.',
        explanation: 'Input restriction restricts where elements enter; output restriction restricts where elements leave.',
      },
      {
        id: 'q04-t7',
        type: 'conceptual',
        question: 'Theory Q7: What is a priority queue?',
        correctAnswer: 'A priority queue is a queue where each element has a priority and elements are removed in priority order rather than strict FIFO insertion order.',
        explanation: 'Equal-priority elements are not guaranteed to be FIFO unless explicitly tracked.',
      },
      {
        id: 'q04-t8',
        type: 'conceptual',
        question: 'Theory Q8: Differentiate max-heap and min-heap.',
        correctAnswer: 'In a max-heap, every parent >= its children so the largest value is at the root; in a min-heap, every parent <= its children so the smallest value is at the root.',
        explanation: 'A max-heap removes the largest-priority item first; a min-heap removes the smallest-priority item first.',
      },
      {
        id: 'q04-t9',
        type: 'conceptual',
        question: 'Theory Q9: Why is a binary heap commonly used to implement a priority queue?',
        correctAnswer: 'A binary heap is a complete binary tree supporting O(log n) insertion (push), O(log n) deletion of the top priority (pop), O(1) top inspection, and O(n) range heap construction.',
        explanation: 'Unlike unsorted arrays (O(n) pop) or sorted arrays (O(n) push), binary heaps balance both operations at O(log n).',
      },
      {
        id: 'q04-t10',
        type: 'conceptual',
        question: 'Theory Q10: Explain the time complexities of priority queue operations.',
        correctAnswer: 'push(): O(log n), pop(): O(log n), top(): O(1), empty(): O(1), size(): O(1), build heap from range: O(n), Space: O(n).',
        explanation: 'Logarithmic time comes from restoring the heap property along the height of a complete binary tree.',
      },
      {
        id: 'q04-c1',
        type: 'coding',
        question: 'Coding Q1: Implement a circular queue using an array.',
        codeSnippet: `class CircularQueue {
    int arr[5], front = -1, rear = -1;
    const int SIZE = 5;
public:
    bool isEmpty() { return front == -1; }
    bool isFull()  { return (rear + 1) % SIZE == front; }
    void enqueue(int v) {
        if (isFull()) return;
        if (isEmpty()) front = rear = 0;
        else rear = (rear + 1) % SIZE;
        arr[rear] = v;
    }
    void dequeue() {
        if (isEmpty()) return;
        if (front == rear) front = rear = -1;
        else front = (front + 1) % SIZE;
    }
};`,
        correctAnswer: 'Use % SIZE in both isFull(), enqueue(), dequeue(), and display() with front = rear = -1 initially.',
        explanation: 'See Section 2.2 for the full 105-line CircularQueue implementation.',
      },
      {
        id: 'q04-c2',
        type: 'coding',
        question: 'Coding Q2: Implement all basic operations of a deque using C++ STL.',
        codeSnippet: `#include <iostream>
#include <deque>
using namespace std;
int main() {
    deque<int> dq;
    dq.push_back(10); dq.push_back(20); dq.push_front(5);
    dq.pop_front(); dq.pop_back();
    if (!dq.empty()) cout << dq.front() << " " << dq.back() << "\\n";
    return 0;
}`,
        correctAnswer: 'Use std::deque<int> with push_front, push_back, pop_front, pop_back, front, back, and empty.',
        explanation: 'See Section 3.1 for the complete 38-line STL Deque Operations Program.',
      },
      {
        id: 'q04-c3',
        type: 'coding',
        question: 'Coding Q3: Write a program to demonstrate an input-restricted or output-restricted deque.',
        codeSnippet: `#include <iostream>
#include <deque>
using namespace std;

class InputRestrictedDeque {
    deque<int> dq;
public:
    void insertRear(int x) { dq.push_back(x); } // insertion restricted to rear only
    void deleteFront() { if (!dq.empty()) dq.pop_front(); }
    void deleteRear()  { if (!dq.empty()) dq.pop_back(); }
    void showEnds() {
        if (!dq.empty()) cout << "Front: " << dq.front() << " Rear: " << dq.back() << "\\n";
    }
};

int main() {
    InputRestrictedDeque ird;
    ird.insertRear(10); ird.insertRear(20); ird.insertRear(30);
    ird.deleteFront(); // removes 10
    ird.deleteRear();  // removes 30
    ird.showEnds();    // Front: 20 Rear: 20
    return 0;
}`,
        correctAnswer: 'Wrap std::deque<int> in a class exposing insertRear only (for input-restricted) and both deleteFront and deleteRear.',
        explanation: 'Similarly, an output-restricted deque exposes insertFront + insertRear and only deleteFront.',
      },
      {
        id: 'q04-c4',
        type: 'coding',
        question: 'Coding Q4: Implement a max-priority queue using C++ STL.',
        codeSnippet: `#include <iostream>
#include <queue>
using namespace std;
int main() {
    priority_queue<int> pq;
    pq.push(30); pq.push(10); pq.push(50); pq.push(20);
    while (!pq.empty()) { cout << pq.top() << " "; pq.pop(); }
    return 0; // Outputs: 50 30 20 10
}`,
        correctAnswer: 'Use priority_queue<int> pq from <queue>, which is a max-heap by default.',
        explanation: 'Pops elements in descending order: 50 30 20 10.',
      },
      {
        id: 'q04-c5',
        type: 'coding',
        question: 'Coding Q5: Implement a min-priority queue using C++ STL.',
        codeSnippet: `#include <iostream>
#include <queue>
#include <vector>
#include <functional>
using namespace std;
int main() {
    priority_queue<int, vector<int>, greater<int>> pq;
    pq.push(30); pq.push(10); pq.push(50); pq.push(20);
    while (!pq.empty()) { cout << pq.top() << " "; pq.pop(); }
    return 0; // Outputs: 10 20 30 50
}`,
        correctAnswer: 'Use priority_queue<int, vector<int>, greater<int>> pq from <queue>, <vector>, <functional>.',
        explanation: 'Pops elements in ascending order: 10 20 30 50.',
      },
      {
        id: 'q04-a1',
        type: 'conceptual',
        question: 'Application Q1: How can a circular queue be used in a CPU scheduling system?',
        correctAnswer: 'In Round Robin CPU scheduling, a circular queue holds ready processes; each gets a fixed time quantum and, if unfinished, wraps around to the rear of the queue.',
        explanation: 'Circular queues prevent false overflow as processes continuously cycle in and out of the ready queue.',
      },
      {
        id: 'q04-a2',
        type: 'conceptual',
        question: 'Application Q2: Why is a priority queue useful in Dijkstra\'s algorithm?',
        correctAnswer: 'Dijkstra\'s algorithm repeatedly selects the unvisited vertex with the smallest tentative distance; a min-priority queue retrieves and updates the minimum in O(log V) time.',
        explanation: 'Using a binary-heap min-priority queue avoids scanning all vertices linearly on every step.',
      },
      {
        id: 'q04-a3',
        type: 'conceptual',
        question: 'Application Q3: Which data structure is suitable when insertion and deletion are required at both ends?',
        correctAnswer: 'A Double-Ended Queue (Deque).',
        explanation: 'std::deque supports O(1) push_front, push_back, pop_front, and pop_back.',
      },
      {
        id: 'q04-a4',
        type: 'conceptual',
        question: 'Application Q4: Why is a circular queue more space-efficient than a simple linear array queue for repeated enqueue and dequeue operations?',
        correctAnswer: 'A circular queue reuses array positions freed at the front via modulo wrap-around instead of wasting them or triggering false overflow.',
        explanation: 'Over long sequences of mixed enqueues and dequeues, a circular array queue only fills when all N slots are logically occupied.',
      },
    ],
    quickRevision: {
      terms: [
        { term: 'Circular Queue Full / Empty', remember: 'Empty: front == -1; Full: (rear + 1) % SIZE == front.' },
        { term: 'Deque (Double-Ended Queue)', remember: 'Insert & delete at both front and rear in O(1); STL <deque>.' },
        { term: 'Input vs Output Restricted', remember: 'Input-restricted: insert 1 end, delete 2 ends. Output-restricted: insert 2 ends, delete 1 end.' },
        { term: 'STL priority_queue', remember: 'priority_queue<int> = Max-Heap; priority_queue<int, vector<int>, greater<int>> = Min-Heap.' },
      ],
      rules: [
        'Circular queue indices wrap via (idx + 1) % SIZE; reset both to -1 when front == rear on dequeue.',
        'All C++ STL deque end operations and [] random access run in O(1) time.',
        'Binary-heap priority_queue supports O(log n) push/pop, O(1) top/empty/size, and O(n) space.',
        'A priority queue does not guarantee FIFO order, even for equal-priority items.',
      ],
    },
    furtherLearning: {
      nextTopic: 'Q05 — Queue Applications',
      nextTopicId: 'Q05',
      references: [
        { title: 'cppreference — std::deque', url: 'https://en.cppreference.com/w/cpp/container/deque' },
        { title: 'cppreference — std::priority_queue', url: 'https://en.cppreference.com/w/cpp/container/priority_queue' },
      ],
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/Q04 - Circular Queues, Deques and Priority Queues.pdf',
      filename: 'Q04 - Circular Queues, Deques and Priority Queues.pdf',
    },
  },

  // =========================================================================
  // Q05: Queue Applications (Complete 16-Page PDF Content)
  // =========================================================================
  {
    id: 'Q05',
    category: 'core_dsa',
    moduleId: 'queues',
    moduleName: 'Queues (FIFO)',
    title: 'Queue Applications',
    subtitle: 'Module: Queues • Note ID: Q05 • Concepts Covered: QU-C24 to QU-C27',
    language: 'C++ (C++17 standard)',
    level: 'Intermediate',
    estimatedStudyTime: '55-70 mins',
    purpose: 'Apply queues to real-world systems and classic algorithms: OS CPU scheduling (FCFS, Round Robin, Priority Scheduling), buffering and data streaming (Producer-Consumer), Breadth-First Search (BFS) on graphs, and Level-Order Traversal of binary trees.',
    keyMotto: 'From OS ready queues and streaming buffers to graph BFS and tree level-order traversal, queues preserve arrival and level order.',
    conceptTags: [
      'cpu_scheduling',
      'fcfs_round_robin',
      'buffering_streaming',
      'producer_consumer',
      'breadth_first_search',
      'level_order_traversal',
      'graph_and_tree_bfs',
    ],
    prerequisiteTags: [
      'queue_adt',
      'circular_queue',
      'priority_queue',
    ],
    recommendedWhen: [
      'Understanding how operating systems use ready queues for FCFS and Round Robin scheduling',
      'Designing FIFO buffers for video streaming, printer queues, and producer-consumer systems',
      'Implementing BFS for graphs and level-order traversal for binary trees using std::queue',
    ],
    learningObjectives: [
      'Understand how queues are used in CPU scheduling.',
      'Explain buffering and data streaming using queues.',
      'Understand Breadth-First Search (BFS) and implement it using a queue.',
      'Perform level-order traversal of a binary tree using a queue.',
      'Analyze the time and space complexity of these applications.',
    ],
    prerequisites: [
      'Q01–Q04 (Queue ADT, Array/Linked/Circular/Priority Queues, and std::queue).',
      'Basic familiarity with adjacency lists for graphs and node pointers for binary trees.',
    ],
    introduction: {
      whatIsIt: 'Queues are fundamental wherever tasks, data chunks, graph vertices, or tree nodes must be processed in strict arrival or breadth-first order. This note explores four major queue applications: CPU scheduling in operating systems, buffering and data streaming, Breadth-First Search (BFS) on graphs, and Level-Order Traversal of binary trees.',
      whyNeeded: [
        'Maintains an organized ready queue of processes waiting for CPU allocation.',
        'Smooths speed mismatches between data producers and consumers in streaming and I/O buffering.',
        'Explores unweighted graphs level by level (BFS) to find shortest paths in edge count.',
        'Visits binary tree nodes level by level from root downward (Level-Order Traversal).',
      ],
      analogy: 'Think of a café order counter (FCFS CPU scheduling), a conveyer belt holding pastries until boxed (streaming buffer), and ripples spreading evenly outward in a pond (BFS and level-order traversal).',
    },
    sections: [
      {
        id: 'q05-cpu-scheduling-fcfs',
        title: '2. CPU Scheduling Using Queues & FCFS (Concept ID: QU-C24 | Level: Basic)',
        content: 'What is CPU Scheduling?\nCPU scheduling is the process of selecting a process from the ready queue and allocating the CPU to it. An operating system may have several processes waiting to execute. Since the CPU can execute only a limited number of processes at a time, the operating system uses scheduling algorithms to decide which process gets CPU time.\n\nRole of Queue in CPU Scheduling\nA queue is used to maintain processes waiting for CPU execution. The ready queue contains processes that are ready to execute but are waiting for CPU allocation.\nBasic flow:\n1. A process enters the ready queue.\n2. The CPU scheduler selects a process.\n3. The selected process gets CPU time.\n4. Depending on the scheduling algorithm, it may finish, wait for I/O, or return to the ready queue.\n5. The scheduler selects the next process.\n\nFirst Come First Serve (FCFS)\nFCFS is a simple CPU scheduling algorithm that follows the FIFO principle. The process that arrives first is executed first.\n\nExample:\nConsider three processes P1 (Arrival Order 1, Burst Time 4 ms), P2 (Arrival Order 2, Burst Time 3 ms), P3 (Arrival Order 3, Burst Time 2 ms). Assume all processes arrive at time 0 and are placed in the ready queue in the order P1, P2, P3.\n• Execution order: P1 -> P2 -> P3\n• P1 executes from 0 to 4 ms.\n• P2 executes from 4 to 7 ms.\n• P3 executes from 7 to 9 ms.\n\nWaiting Time\nWaiting time is the time a process spends waiting in the ready queue before execution begins. Average Waiting Time: (0 + 4 + 7) / 3 = 11 / 3 = 3.67 ms.',
        codeBlocks: [
          {
            caption: 'FCFS Execution Order, Gantt Chart & Average Waiting Time',
            code: `FCFS Execution Order:
P1 -> P2 -> P3

CPU Execution Gantt Chart:
0      4      7      9
|  P1  |  P2  |  P3  |

Average Waiting Time:
(0 + 4 + 7) / 3 = 11 / 3 = 3.67 ms`,
            explanation: 'P1 starts immediately at 0 ms (wait 0), P2 waits 4 ms while P1 runs, and P3 waits 7 ms while P1 and P2 run.',
          },
        ],
        comparisonTable: {
          headers: ['Process', 'Arrival Order', 'Burst Time'],
          rows: [
            ['P1', '1', '4 ms'],
            ['P2', '2', '3 ms'],
            ['P3', '3', '2 ms'],
          ],
        },
        dryRunTable: {
          headers: ['Process', 'Waiting Time'],
          rows: [
            ['P1', '0 ms'],
            ['P2', '4 ms'],
            ['P3', '7 ms'],
          ],
        },
      },
      {
        id: 'q05-cpu-scheduling-turnaround-and-other',
        title: '2.1b Turnaround Time, Round Robin & Priority Scheduling',
        content: 'Turnaround Time\nTurnaround time is the total time between a process\'s arrival and its completion.\nTurnaround Time Formula: Turnaround Time = Completion Time − Arrival Time\nAverage Turnaround Time: (4 + 7 + 9) / 3 = 20 / 3 = 6.67 ms\n\nOther Scheduling Algorithms That Use Queues\n• Round Robin Scheduling:\n  - Each process receives a fixed time quantum.\n  - If a process does not finish within its time quantum, it goes to the rear of the ready queue.\n  - It is commonly implemented using a circular queue.\n• Priority Scheduling:\n  - Processes are selected according to priority.\n  - A priority queue can be used to select the next process.\n\nAdvantages of Using Queues in CPU Scheduling\n• Maintains an organized list of waiting processes.\n• Supports fair ordering in FCFS.\n• Helps manage process execution.\n• Supports scheduling algorithms such as Round Robin.\n• Allows efficient insertion and removal of waiting processes.\n\nImportant Point: A ready queue is a logical scheduling structure. Its exact implementation depends on the operating system and scheduling algorithm. It is not necessarily a simple FIFO queue in every operating system.',
        codeBlocks: [
          {
            caption: 'Turnaround Time Formula & Average Turnaround Time',
            code: `Turnaround Time Formula:
Turnaround Time = Completion Time − Arrival Time

Average Turnaround Time:
(4 + 7 + 9) / 3 = 20 / 3 = 6.67 ms`,
            explanation: 'With arrival time 0 for all three processes, turnaround time equals completion time (4 ms, 7 ms, 9 ms).',
          },
        ],
        comparisonTable: {
          headers: ['Process', 'Completion Time', 'Arrival Time', 'Turnaround Time'],
          rows: [
            ['P1', '4', '0', '4 ms'],
            ['P2', '7', '0', '7 ms'],
            ['P3', '9', '0', '9 ms'],
          ],
        },
      },
      {
        id: 'q05-buffering-streaming',
        title: '3. Buffering and Data Streaming (Concept ID: QU-C25 | Level: Basic)',
        content: 'What is Buffering?\nBuffering is the process of temporarily storing data in a memory area called a buffer before it is processed or transferred. A queue is often used to organize the data stored in a buffer. The data is generally processed in the order in which it arrives.\n\nWhy Is Buffering Needed?\nConsider a situation where one system produces data faster than another system can process it. Without buffering, the receiver may not be able to handle incoming data immediately. A buffer temporarily stores the incoming data until the receiver is ready.\n\nExample: Video Streaming\nWhen watching an online video:\n1. Video data is received from the server.\n2. The received data is temporarily stored in a buffer.\n3. The video player reads data from the buffer.\n4. The buffer continues receiving more data while playback is happening.\nThis helps maintain smooth playback when network speed changes temporarily.\n\nQueue-Based Buffering\nA queue can organize data chunks in FIFO order. Example: Suppose a streaming application receives five data chunks D1, D2, D3, D4, D5. The queue stores them in arrival order: the producer inserts data into the queue, the consumer removes data from the queue, and FIFO ensures that earlier data is processed first.\n\nProducer-Consumer Problem\nThe producer-consumer problem is a synchronization problem in which:\n• The producer generates data and places it in a shared buffer.\n• The consumer removes and processes the data.\n• Both operate independently.\nA bounded buffer has a fixed capacity. Important conditions:\n• If the buffer is full, the producer must wait until space becomes available.\n• If the buffer is empty, the consumer must wait until data becomes available.\nIn concurrent programs, synchronization mechanisms such as mutexes and semaphores can protect the shared queue.\n\nExample: Printer Queue\nWhen multiple documents are sent to a printer:\n1. Each document enters the print queue.\n2. The printer takes one document at a time.\n3. The first document submitted is generally printed first.\n4. Remaining documents wait in the queue.\n\nApplications of Buffering\n• Video and audio streaming.\n• Network communication.\n• Printer management.\n• Keyboard input buffering.\n• Data transfer between devices.\n• Producer-consumer systems.\n\nAdvantages\n• Handles differences in data production and consumption speeds.\n• Prevents immediate data loss when temporary delays occur.\n• Maintains the order of incoming data.\n• Supports continuous data processing.',
        codeBlocks: [
          {
            caption: 'Incoming Data Chunks & FIFO Streaming Buffer Queue',
            code: `Incoming Data Chunks:
D1, D2, D3, D4, D5

FIFO Streaming Buffer Queue:
Producer
   |
   v
+-------------------------+
|  D1 | D2 | D3 | D4 | D5 |
+-------------------------+
                       |
                       v
                    Consumer`,
            explanation: 'Producer appends chunks at the rear; Consumer consumes earliest chunks (D1 first) from the front in FIFO order.',
          },
        ],
      },
      {
        id: 'q05-bfs',
        title: '4. Breadth-First Search (BFS) (Concept ID: QU-C26 | Level: Intermediate)',
        content: 'What is Graph Traversal?\nGraph traversal is the process of visiting the vertices of a graph systematically. Two commonly used graph traversal algorithms are:\n1. Breadth-First Search (BFS).\n2. Depth-First Search (DFS).\nBFS uses a queue to visit vertices level by level.\n\nWhat is BFS?\nBreadth-First Search is a graph traversal algorithm that explores all immediate neighboring vertices before moving to the next level. It follows a breadth-wise approach. A queue is used because BFS processes vertices in the order in which they are discovered.\n\nWorking of BFS\n1. Select a starting vertex.\n2. Mark it as visited.\n3. Insert it into the queue.\n4. Remove the front vertex from the queue.\n5. Visit all its unvisited neighboring vertices.\n6. Mark each newly discovered neighbor as visited and insert it into the queue.\n7. Repeat until the queue becomes empty.\n\nExample Graph\nStarting vertex: A. Resulting BFS Order: A -> B -> C -> D -> E -> F. The traversal order among neighbors depends on the order in which the adjacency list stores them.\n\nComplexity Analysis\nFor an adjacency-list representation, Time Complexity is O(V + E) and Space Complexity is O(V), where V = Number of vertices and E = Number of edges.\nWhy O(V + E)?\n• Every vertex is visited at most once.\n• Every edge is examined during adjacency-list traversal.\nThe visited array and queue require O(V) space.\n\nApplications of BFS\n• Finding the shortest path in an unweighted graph.\n• Social network connections.\n• Web crawling.\n• Network broadcasting.\n• Finding connected components.\n• Level-wise exploration of graphs.\n\nImportant: BFS finds shortest paths in terms of the number of edges in an unweighted graph. It does not generally find shortest weighted paths.',
        codeBlocks: [
          {
            caption: 'Sample Graph Structure, Resulting BFS Order & Algorithm BFS(start)',
            code: `Sample Graph Structure:
      A
     / \\
    B   C
   / \\   \\
  D   E   F

Resulting BFS Order:
A → B → C → D → E → F

Algorithm BFS(start):
Create an empty queue
Mark start as visited
Insert start into queue
while queue is not empty:
    vertex = queue.front()
    queue.pop()
    Visit vertex
    for each neighbor of vertex:
        if neighbor is not visited:
            Mark neighbor as visited
            Insert neighbor into queue`,
            explanation: 'Marking each neighbor visited immediately when pushing onto the queue guarantees each vertex is enqueued at most once.',
          },
          {
            caption: 'BFS Adjacency List Program (Lines 1–47)',
            code: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

void BFS(int start, vector<int> adj[], int vertices) {
    vector<bool> visited(vertices, false);

    queue<int> q;

    visited[start] = true;
    q.push(start);

    while (!q.empty()) {
        int current = q.front();
        q.pop();

        cout << current << " ";

        for (int neighbor : adj[current]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}

int main() {
    int vertices = 6;

    vector<int> adj[6];

    adj[0].push_back(1);
    adj[0].push_back(2);

    adj[1].push_back(3);
    adj[1].push_back(4);

    adj[2].push_back(5);

    cout << "BFS Traversal: ";

    BFS(0, adj, vertices);

    return 0;
}`,
            expectedOutput: 'BFS Traversal: 0 1 2 3 4 5 ',
            explanation: 'Line-by-line explanation:\n• Lines 1–4: Include <iostream>, <vector>, and <queue> and bring std into scope.\n• Lines 6–12: Define BFS, create visited initialized to false and queue q, mark start visited, and push it.\n• Lines 14–26: Pop the front vertex, print it, and for each unvisited neighbor mark it visited and push it into q.\n• Lines 29–47: main builds a 6-vertex adjacency list (vertices numbered 0 to 5) and runs BFS(0, adj, vertices).',
          },
        ],
        dryRunTable: {
          headers: ['Step', 'Removed from Queue', 'Newly Added', 'Queue After Operation'],
          rows: [
            ['1', 'A', 'B, C', 'B, C'],
            ['2', 'B', 'D, E', 'C, D, E'],
            ['3', 'C', 'F', 'D, E, F'],
            ['4', 'D', 'None', 'E, F'],
            ['5', 'E', 'None', 'F'],
            ['6', 'F', 'None', 'Empty'],
          ],
        },
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time Complexity', 'O(V + E)'],
            ['Space Complexity', 'O(V)'],
          ],
        },
      },
      {
        id: 'q05-level-order-traversal',
        title: '5. Level-Order Traversal of Trees (Concept ID: QU-C27 | Level: Intermediate)',
        content: 'What is a Tree?\nA tree is a hierarchical data structure consisting of nodes connected by edges. A binary tree is a tree in which each node can have at most two children: Left child and Right child.\n\nWhat is Level-Order Traversal?\nLevel-order traversal is a tree traversal technique in which nodes are visited level by level, starting from the root. It visits:\n1. Root node.\n2. All nodes at level 1.\n3. All nodes at level 2.\n4. Continues until all nodes are visited.\nIt uses a queue to maintain the order of nodes to be processed.\n\nWhy Is a Queue Used?\nAfter visiting a node, its children are inserted into the queue. The queue ensures that nodes at the current level are processed before nodes at the next level.\n\nComplexity Analysis\n• Time Complexity: O(n), where n = Total number of nodes.\n• Auxiliary Space Complexity: O(w), where w = Maximum number of nodes at any one level.\nThe queue stores nodes waiting to be processed. Its maximum size is proportional to the maximum width of the tree.\n\nApplications\n• Printing a tree level by level.\n• Finding the minimum depth of a binary tree.\n• Finding nodes at a particular level.\n• Checking whether a binary tree is complete.\n• Solving level-based tree problems.',
        codeBlocks: [
          {
            caption: 'Sample Binary Tree, Level-Order Sequence & Algorithm LevelOrder(root)',
            code: `Sample Binary Tree:
      1
     / \\
    2   3
   / \\   \\
  4   5   6

Level-Order Sequence:
1 → 2 → 3 → 4 → 5 → 6

Algorithm LevelOrder(root):
if root is NULL:
    return
Create an empty queue
Insert root into queue
while queue is not empty:
    node = queue.front()
    queue.pop()
    Visit node
    if node has left child:
        Insert left child into queue
    if node has right child:
        Insert right child into queue`,
            explanation: 'Enqueuing left then right children after popping each parent ensures every level finishes left-to-right before the next level begins.',
          },
          {
            caption: 'Binary Tree Level-Order Program (Lines 1–56)',
            code: `#include <iostream>
#include <queue>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;

    Node(int value) {
        data = value;
        left = right = nullptr;
    }
};

void levelOrder(Node* root) {
    if (root == nullptr)
        return;

    queue<Node*> q;

    q.push(root);

    while (!q.empty()) {
        Node* current = q.front();
        q.pop();

        cout << current->data << " ";

        if (current->left != nullptr) {
            q.push(current->left);
        }

        if (current->right != nullptr) {
            q.push(current->right);
        }
    }
}

int main() {
    Node* root = new Node(1);

    root->left = new Node(2);
    root->right = new Node(3);

    root->left->left = new Node(4);
    root->left->right = new Node(5);

    root->right->right = new Node(6);

    cout << "Level Order Traversal: ";

    levelOrder(root);

    return 0;
}`,
            expectedOutput: 'Level Order Traversal: 1 2 3 4 5 6 ',
            explanation: 'Line-by-line explanation:\n• Lines 1–3: Include <iostream> and <queue> and use std.\n• Lines 5–14: Define tree Node with data, left, and right pointers and a constructor.\n• Lines 16–38: levelOrder(root) returns on nullptr, pushes root into queue<Node*>, pops and prints each node, and enqueues non-null left and right children.\n• Lines 40–56: main constructs the sample binary tree and calls levelOrder(root).',
          },
        ],
        dryRunTable: {
          headers: ['Step', 'Removed Node', 'Inserted Children', 'Queue'],
          rows: [
            ['Initial', '—', '1', '1'],
            ['1', '1', '2, 3', '2, 3'],
            ['2', '2', '4, 5', '3, 4, 5'],
            ['3', '3', '6', '4, 5, 6'],
            ['4', '4', 'None', '5, 6'],
            ['5', '5', 'None', '6'],
            ['6', '6', 'None', 'Empty'],
          ],
        },
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time Complexity', 'O(n)'],
            ['Auxiliary Space Complexity', 'O(w)'],
          ],
        },
      },
      {
        id: 'q05-bfs-vs-level-order',
        title: '6. Difference Between BFS and Level-Order Traversal',
        content: 'Both BFS and level-order traversal use queues, but they operate on different structures.\n\nKey Connection: Level-order traversal is essentially BFS applied to a tree.',
        comparisonTable: {
          headers: ['Feature', 'BFS', 'Level-Order Traversal'],
          rows: [
            ['Structure', 'Graph', 'Tree'],
            ['Main purpose', 'Visit graph vertices breadth-wise', 'Visit tree nodes level by level'],
            ['Data structure', 'Queue', 'Queue'],
            ['Visited array', 'Usually required', 'Usually not required for a normal tree'],
            ['Starting point', 'Selected source vertex', 'Root node'],
            ['Complexity', 'O(V + E)', 'O(n)'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing the ready queue with the entire set of processes in an operating system.',
        problem: 'Processes waiting for I/O or suspended are in separate wait/blocked states, not in the ready queue.',
        correction: 'The ready queue holds only processes that are ready to execute and waiting for CPU allocation.',
      },
      {
        mistake: 'Assuming every CPU scheduling algorithm follows FIFO.',
        problem: 'Not all schedulers execute processes strictly in arrival order.',
        correction: 'FCFS follows FIFO, whereas Round Robin uses time quanta (circular queue) and Priority Scheduling uses priorities (priority queue).',
      },
      {
        mistake: 'Forgetting that Round Robin scheduling returns unfinished processes to the rear of the ready queue.',
        problem: 'Failing to re-enqueue preempted tasks stalls remaining work or breaks fairness.',
        correction: 'After a process uses its fixed time quantum without finishing, enqueue it back at the rear of the circular ready queue.',
      },
      {
        mistake: 'Confusing buffering with permanent data storage.',
        problem: 'Treating a transient memory buffer like durable storage leads to data loss expectations.',
        correction: 'A buffer temporarily holds streaming or transfer chunks only until the consumer processes them.',
      },
      {
        mistake: 'Assuming a buffer always prevents data loss, even when it becomes full.',
        problem: 'A bounded buffer has fixed capacity; if the producer keeps pushing without waiting or flow control, overflow drops data.',
        correction: 'When a bounded buffer is full, the producer must wait until space becomes available.',
      },
      {
        mistake: 'Forgetting to mark a graph vertex as visited when adding it to the BFS queue.',
        problem: 'Without a visited check, cycles cause infinite loops and repeated node visits.',
        correction: 'Maintain a visited array initialized to false and mark visited[start] = true and visited[neighbor] = true upon enqueuing.',
      },
      {
        mistake: 'Marking vertices visited only when removing them from the queue can cause duplicate insertions.',
        problem: 'If vertex X is adjacent to two nodes currently in the queue, X gets pushed multiple times before being popped.',
        correction: 'Always set visited[neighbor] = true at the exact moment neighbor is pushed into the queue.',
      },
      {
        mistake: 'Forgetting to check whether the queue is empty before accessing its front element.',
        problem: 'Calling q.front() on an empty std::queue causes undefined behavior.',
        correction: 'Always guard with while (!q.empty()) or if (!q.empty()) before reading q.front().',
      },
      {
        mistake: 'Confusing BFS traversal with DFS traversal.',
        problem: 'Using a stack or recursion visits deep paths first instead of level-by-level breadth.',
        correction: 'BFS uses a FIFO queue for breadth-wise exploration; DFS uses a stack/recursion for depth-wise exploration.',
      },
      {
        mistake: 'Forgetting to insert a tree node\'s children into the queue during level-order traversal.',
        problem: 'Only the root gets printed if non-null left and right children are not pushed.',
        correction: 'After popping current, check current->left != nullptr and current->right != nullptr and push each into q.',
      },
    ],
    dsaConnection: {
      explanation: 'Queues bridge operating systems, concurrent I/O buffering, and graph/tree algorithms. Level-order traversal is directly BFS specialized to an acyclic rooted tree, where no visited array is needed because parent-to-child edges never form cycles.',
      structureUsage: [
        { structure: 'FCFS & Round Robin Ready Queues', usage: 'FIFO queue for FCFS; Circular queue with time quantum for Round Robin.' },
        { structure: 'Bounded Buffer (Producer-Consumer)', usage: 'FIFO queue protected by mutexes/semaphores decouples producer and consumer speeds.' },
        { structure: 'Graph BFS (std::queue<int>)', usage: 'Visits vertices in O(V + E) time and O(V) space; finds unweighted shortest paths.' },
        { structure: 'Tree Level-Order (std::queue<Node*>)', usage: 'Visits all n tree nodes in O(n) time and O(w) auxiliary space (w = max tree width).' },
      ],
    },
    practiceQuestions: [
      {
        id: 'q05-t1',
        type: 'conceptual',
        question: 'Theory Q1: Explain the role of a ready queue in CPU scheduling.',
        correctAnswer: 'The ready queue maintains processes that are ready to execute and waiting for CPU allocation so the OS scheduler can select the next process.',
        explanation: 'Processes enter the ready queue, get selected by the scheduler for CPU time, and either finish, wait for I/O, or return to the ready queue.',
      },
      {
        id: 'q05-t2',
        type: 'conceptual',
        question: 'Theory Q2: Explain FCFS scheduling with an example.',
        correctAnswer: 'FCFS (First Come First Serve) executes processes in strict FIFO arrival order. For P1 (4 ms), P2 (3 ms), P3 (2 ms) arriving at 0 in order P1, P2, P3: execution is P1->P2->P3 with waiting times 0, 4, 7 ms (avg 3.67 ms) and turnaround times 4, 7, 9 ms (avg 6.67 ms).',
        explanation: 'Every process runs to completion in the order it entered the ready queue.',
      },
      {
        id: 'q05-t3',
        type: 'conceptual',
        question: 'Theory Q3: What is Round Robin scheduling? How does it use a queue?',
        correctAnswer: 'Round Robin gives each process a fixed time quantum; if it does not finish within that quantum, it is placed back at the rear of a circular ready queue.',
        explanation: 'Using a circular queue ensures fair time sharing across all ready processes.',
      },
      {
        id: 'q05-t4',
        type: 'conceptual',
        question: 'Theory Q4: What is buffering? Why is it required?',
        correctAnswer: 'Buffering temporarily stores data in a memory queue before processing or transfer; it is required when a producer generates data faster than a consumer can process it or when network speeds fluctuate.',
        explanation: 'It prevents immediate data loss, preserves arrival order, and enables smooth continuous playback/processing.',
      },
      {
        id: 'q05-t5',
        type: 'conceptual',
        question: 'Theory Q5: Explain the producer-consumer problem.',
        correctAnswer: 'It is a synchronization problem where an independent producer writes into a shared buffer and an independent consumer removes items from it; in a bounded buffer, the producer waits when full and the consumer waits when empty.',
        explanation: 'Mutexes and semaphores protect the shared queue in concurrent implementations.',
      },
      {
        id: 'q05-t6',
        type: 'conceptual',
        question: 'Theory Q6: What is Breadth-First Search?',
        correctAnswer: 'BFS is a graph traversal algorithm that explores all immediate neighboring vertices of a node before moving on to vertices at the next level.',
        explanation: 'It follows a breadth-wise discovery order using a FIFO queue and a visited array.',
      },
      {
        id: 'q05-t7',
        type: 'conceptual',
        question: 'Theory Q7: Why is a queue required in BFS?',
        correctAnswer: 'A queue processes vertices in the exact FIFO order they are discovered, guaranteeing all nodes at distance d are visited before any node at distance d + 1.',
        explanation: 'If a stack were used instead, traversal would become depth-first (DFS).',
      },
      {
        id: 'q05-t8',
        type: 'conceptual',
        question: 'Theory Q8: Explain level-order traversal of a binary tree.',
        correctAnswer: 'Level-order traversal visits tree nodes level by level starting from the root, then level 1, level 2, and so on, using a queue to enqueue each visited node\'s left and right children.',
        explanation: 'For a tree with root 1, children 2, 3, and leaves 4, 5 under 2 and 6 under 3, the traversal order is 1 -> 2 -> 3 -> 4 -> 5 -> 6.',
      },
      {
        id: 'q05-t9',
        type: 'conceptual',
        question: 'Theory Q9: Differentiate BFS and level-order traversal.',
        correctAnswer: 'BFS operates on general graphs from a chosen source vertex, usually requires a visited array, and runs in O(V + E); level-order traversal operates on trees from the root, needs no visited array for normal trees, and runs in O(n).',
        explanation: 'Level-order traversal is essentially BFS applied to a tree.',
      },
      {
        id: 'q05-t10',
        type: 'conceptual',
        question: 'Theory Q10: Compare the time complexity of BFS and level-order traversal.',
        correctAnswer: 'Graph BFS takes O(V + E) time (visiting every vertex once and scanning every edge in adjacency lists); tree level-order traversal takes O(n) time because a tree with n nodes has n - 1 edges.',
        explanation: 'Substituting V = n and E = n - 1 into O(V + E) yields O(2n - 1) = O(n).',
      },
      {
        id: 'q05-c1',
        type: 'coding',
        question: 'Coding Q1: Implement FCFS scheduling and calculate the average waiting time.',
        codeSnippet: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    queue<int> ready;
    vector<int> burst = {4, 3, 2}; // P1, P2, P3
    for (int i = 0; i < (int)burst.size(); i++) ready.push(i);

    int time = 0, totalWait = 0;
    while (!ready.empty()) {
        int p = ready.front(); ready.pop();
        totalWait += time;
        cout << "P" << (p + 1) << " wait=" << time << " ms\\n";
        time += burst[p];
    }
    cout << "Average Waiting Time: " << (double)totalWait / burst.size() << " ms\\n";
    return 0;
}`,
        correctAnswer: 'Enqueue processes in arrival order, accumulate elapsed time as waiting time for each popped process, and divide total waiting time by process count.',
        explanation: 'For burst times {4, 3, 2} arriving at 0, waiting times are 0, 4, 7 ms and average waiting time is 3.66667 ms.',
      },
      {
        id: 'q05-c2',
        type: 'coding',
        question: 'Coding Q2: Implement BFS using an adjacency list.',
        codeSnippet: `void BFS(int start, vector<int> adj[], int vertices) {
    vector<bool> visited(vertices, false);
    queue<int> q;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
        int current = q.front();
        q.pop();
        cout << current << " ";
        for (int neighbor : adj[current]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}`,
        correctAnswer: 'Maintain visited[vertices], mark start visited, push start, and loop while !q.empty() marking unvisited neighbors upon enqueuing.',
        explanation: 'See Section 4 for the complete 47-line BFS Adjacency List Program.',
      },
      {
        id: 'q05-c3',
        type: 'coding',
        question: 'Coding Q3: Implement level-order traversal of a binary tree.',
        codeSnippet: `void levelOrder(Node* root) {
    if (root == nullptr) return;
    queue<Node*> q;
    q.push(root);
    while (!q.empty()) {
        Node* current = q.front();
        q.pop();
        cout << current->data << " ";
        if (current->left != nullptr) q.push(current->left);
        if (current->right != nullptr) q.push(current->right);
    }
}`,
        correctAnswer: 'Push root into queue<Node*>, pop and print front, and enqueue non-null left and right children.',
        explanation: 'See Section 5 for the complete 56-line Binary Tree Level-Order Program.',
      },
      {
        id: 'q05-c4',
        type: 'coding',
        question: 'Coding Q4: Write a program to count the number of nodes at each level of a binary tree.',
        codeSnippet: `void countNodesPerLevel(Node* root) {
    if (!root) return;
    queue<Node*> q;
    q.push(root);
    int level = 0;
    while (!q.empty()) {
        int count = q.size();
        cout << "Level " << level++ << ": " << count << " node(s)\\n";
        for (int i = 0; i < count; i++) {
            Node* cur = q.front(); q.pop();
            if (cur->left) q.push(cur->left);
            if (cur->right) q.push(cur->right);
        }
    }
}`,
        correctAnswer: 'Snapshot levelSize = q.size() at the start of each level iteration and process exactly levelSize nodes.',
        explanation: 'Each iteration of the outer while loop processes one complete level in O(n) total time.',
      },
      {
        id: 'q05-c5',
        type: 'coding',
        question: 'Coding Q5: Write a program to find the shortest path in an unweighted graph using BFS.',
        codeSnippet: `vector<int> shortestDistances(int start, vector<int> adj[], int n) {
    vector<int> dist(n, -1);
    queue<int> q;
    dist[start] = 0;
    q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`,
        correctAnswer: 'Initialize dist[n] = -1, set dist[start] = 0, and update dist[v] = dist[u] + 1 on first discovery in BFS.',
        explanation: 'Because BFS explores vertices in non-decreasing edge distance from start, the first time v is reached gives its shortest unweighted path length.',
      },
      {
        id: 'q05-a1',
        type: 'conceptual',
        question: 'Application Q1: How is a queue useful in managing CPU processes?',
        correctAnswer: 'It organizes waiting processes in a ready queue for fair FIFO execution (FCFS) or time-sliced cycling (Round Robin via circular queue).',
        explanation: 'Insertion and removal of processes from the ready queue take O(1) time.',
      },
      {
        id: 'q05-a2',
        type: 'conceptual',
        question: 'Application Q2: How does buffering help during video streaming?',
        correctAnswer: 'A queue buffer stores incoming video chunks ahead of playback so temporary network speed drops do not interrupt smooth playback.',
        explanation: 'The server producer pushes chunks in arrival order while the player consumer reads them in FIFO order.',
      },
      {
        id: 'q05-a3',
        type: 'conceptual',
        question: 'Application Q3: Why is BFS suitable for finding the shortest path in an unweighted graph?',
        correctAnswer: 'BFS visits all vertices at distance 1 before distance 2, distance 2 before distance 3, etc., so the first visit to any vertex guarantees the minimum edge count.',
        explanation: 'Note that BFS finds shortest paths in unweighted graphs, not general weighted graphs.',
      },
      {
        id: 'q05-a4',
        type: 'conceptual',
        question: 'Application Q4: Why is a queue more suitable than a stack for level-order tree traversal?',
        correctAnswer: 'A queue preserves discovery order (FIFO), finishing every node on the current level before processing children queued for the next level, whereas a stack visits deeper nodes first.',
        explanation: 'A stack produces depth-first pre-order/post-order behavior instead of level-by-level traversal.',
      },
      {
        id: 'q05-a5',
        type: 'conceptual',
        question: 'Application Q5: Give two real-world applications of queue-based data buffering.',
        correctAnswer: '1. Video and audio streaming buffers. 2. Printer job queues (or keyboard input buffering / network packet buffering).',
        explanation: 'Any system with asynchronous producers and consumers relies on queue-based buffering.',
      },
    ],
    quickRevision: {
      terms: [
        { term: 'FCFS & Turnaround Time', remember: 'FIFO CPU scheduling; Turnaround Time = Completion Time − Arrival Time.' },
        { term: 'Round Robin Queue', remember: 'Circular ready queue where unfinished processes return to rear after a time quantum.' },
        { term: 'Bounded Buffer', remember: 'Fixed-capacity FIFO buffer; producer waits if full, consumer waits if empty.' },
        { term: 'BFS Complexity', remember: 'Time O(V + E), Space O(V); finds shortest path in unweighted graphs.' },
        { term: 'Level-Order Complexity', remember: 'Time O(n), Auxiliary Space O(w) where w is max tree width.' },
      ],
      rules: [
        'In BFS, mark a vertex visited as soon as you push it into the queue—not when you pop it.',
        'Level-order traversal is BFS applied to a tree and needs no visited array for normal trees.',
        'Always check !q.empty() before calling q.front() or q.pop().',
        'A ready queue is a logical structure: OS schedulers may use FIFO, circular, or priority queues.',
      ],
    },
    furtherLearning: {
      nextTopic: 'Q06 — Advanced Queue Problems',
      nextTopicId: 'Q06',
      references: [
        { title: 'GeeksforGeeks — Breadth First Search (BFS) for a Graph', url: 'https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/' },
        { title: 'GeeksforGeeks — Level Order Binary Tree Traversal', url: 'https://www.geeksforgeeks.org/level-order-tree-traversal/' },
      ],
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/Q05 - Queue Applications.pdf',
      filename: 'Q05 - Queue Applications.pdf',
    },
  },

  // =========================================================================
  // Q06: Advanced Queue Problems (Complete 24-Page PDF Content)
  // =========================================================================
  {
    id: 'Q06',
    category: 'core_dsa',
    moduleId: 'queues',
    moduleName: 'Queues (FIFO)',
    title: 'Advanced Queue Problems',
    subtitle: 'Module: Queues • Note ID: Q06 • Concepts Covered: QU-C28 to QU-C32',
    language: 'C++ (C++17 standard)',
    level: 'Advanced',
    estimatedStudyTime: '75-95 mins',
    purpose: 'Solve five classic interview and algorithmic queue problems in C++17: Queue Using Two Stacks (O(1) amortized), Stack Using Two Queues, Sliding Window Maximum via Monotonic Deque (O(n)), First Non-Repeating Character in a Stream, and Gas Station / Circular Tour (O(n) greedy).',
    keyMotto: 'Combine queues, stacks, monotonic deques, and cumulative invariants to achieve O(1) amortized and O(n) optimal solutions.',
    conceptTags: [
      'queue_using_stacks',
      'stack_using_queues',
      'sliding_window_maximum',
      'monotonic_deque',
      'first_non_repeating_stream',
      'gas_station_circular_tour',
      'amortized_o1',
    ],
    prerequisiteTags: [
      'queue_adt',
      'deque',
      'stack_lifo',
      'complexity_analysis',
    ],
    recommendedWhen: [
      'Implementing FIFO queues with two stacks (lazy S1->S2 transfer for O(1) amortized dequeue)',
      'Solving O(n) Sliding Window Maximum using a decreasing monotonic deque of indices',
      'Solving streaming character queries and circular tour greedy problems for coding interviews',
    ],
    learningObjectives: [
      'Implement a queue using two stacks.',
      'Implement a stack using two queues.',
      'Solve the Sliding Window Maximum problem using a deque.',
      'Find the first non-repeating character in a stream.',
      'Solve the Gas Station / Circular Tour problem.',
      'Understand the algorithms, dry runs and time and space complexities of these problems.',
    ],
    prerequisites: [
      'Q01–Q05 (Queue ADT, Array/Linked/Circular Queues, Deques, and Queue Applications).',
      'Familiarity with C++ STL std::stack, std::queue, std::deque, and std::vector.',
    ],
    introduction: {
      whatIsIt: 'This note covers five advanced queue-related algorithmic problems commonly tested in technical interviews and DSA coursework: simulating a queue with two stacks, simulating a stack with two queues, computing sliding window maxima with a monotonic deque, tracking the first non-repeating character in a data stream, and finding a valid starting station in the circular Gas Station tour.',
      whyNeeded: [
        'Demonstrates how reversing order twice via two stacks recovers FIFO behavior in O(1) amortized time.',
        'Shows how a monotonic deque eliminates redundant O(n × k) window scans down to O(n).',
        'Combines arrival-order queues with frequency tables for single-pass O(n) stream processing.',
        'Proves how cumulative fuel deficits eliminate intermediate starting candidates in O(n) time and O(1) space.',
      ],
      analogy: 'Think of two stacks as flipping a deck of cards into a second tray only when the second tray runs dry (Queue Using Stacks), and think of a monotonic deque as a hall-of-fame window that drops weaker candidates behind a stronger newcomer while retiring expired veterans at the front.',
    },
    sections: [
      {
        id: 'q06-queue-using-stacks',
        title: '2. Implementing a Queue Using Stacks (Concept ID: QU-C28 | Level: Advanced)',
        content: 'What Is the Problem?\nA queue follows FIFO (First In, First Out), whereas a stack follows LIFO (Last In, First Out). The task is to implement queue operations using only stacks: Enqueue (insert an element), Dequeue (remove the oldest element), Front (view the oldest element), and IsEmpty (check whether the queue is empty).\n\nApproach: Two Stacks\nUse two stacks:\n• Stack S1: Stores newly inserted elements.\n• Stack S2: Provides elements in queue order.\nThe important idea is that transferring elements from one stack to another reverses their order.\n\nWorking\n• Enqueue(x): 1. Push the new element into S1.\n• Dequeue(): 1. If S2 is not empty, pop its top element. 2. If S2 is empty, transfer all elements from S1 to S2. 3. If both stacks are empty, the queue is empty.\n• Front(): 1. If S2 is not empty, return its top element. 2. Otherwise, transfer elements from S1 to S2. 3. Return the top element of S2.\n\nExample\nPerform Enqueue 10, Enqueue 20, Enqueue 30, Dequeue, Dequeue:\n• Initially: S1: Empty, S2: Empty\n• After Enqueue 10, 20, 30: S1: 30 20 10 (top of S1 is 30), S2: Empty\n• When dequeue is performed, all elements transfer to S2: S1: Empty, S2: 10 <- Top 20 30\n• Now the top of S2 is 10, which is the oldest inserted element. After two dequeue operations, 10 and 20 are removed, leaving 30.\n\nWhy is dequeue O(1) amortized?\nThis implementation transfers elements only when S2 is empty. An element is:\n1. Pushed into S1 once.\n2. Transferred to S2 at most once.\n3. Removed from S2 once.\nTherefore, each element is processed only a constant number of times. A single dequeue can take O(n) when transferring elements, but across many operations, the amortized cost per operation is O(1). Space Complexity: O(n).',
        codeBlocks: [
          {
            caption: 'Two-Stack State Trace & QueueUsingStacks Class Program (Lines 1–69)',
            code: `// Initial Stacks:      S1: Empty          S2: Empty
// After Enqueue 10..30: S1: 30 20 10       S2: Empty
// After Transfer to S2: S1: Empty          S2: 10 <- Top 20 30

#include <iostream>
#include <stack>
#include <stdexcept>
using namespace std;

class QueueUsingStacks {
    stack<int> s1, s2;

    void transfer() {
        while (!s1.empty()) {
            s2.push(s1.top());
            s1.pop();
        }
    }

public:
    void enqueue(int value) {
        s1.push(value);
    }

    void dequeue() {
        if (s2.empty()) {
            transfer();
        }

        if (s2.empty()) {
            throw underflow_error("Queue is empty");
        }

        s2.pop();
    }

    int front() {
        if (s2.empty()) {
            transfer();
        }

        if (s2.empty()) {
            throw underflow_error("Queue is empty");
        }

        return s2.top();
    }

    bool isEmpty() {
        return s1.empty() && s2.empty();
    }
};

int main() {
    QueueUsingStacks q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);

    cout << "Front: " << q.front() << "\\n";

    q.dequeue();

    cout << "Front after dequeue: " << q.front() << "\\n";

    q.dequeue();

    cout << "Front after second dequeue: "
         << q.front() << "\\n";

    return 0;
}`,
            expectedOutput: `Front: 10
Front after dequeue: 20
Front after second dequeue: 30`,
            explanation: 'Line-by-line explanation:\n• Lines 1–4: Include <iostream>, <stack>, and <stdexcept> and bring std into scope.\n• Lines 6–14: Define QueueUsingStacks with private stacks s1 and s2 and helper transfer() to move all items from s1 to s2.\n• Lines 17–19: enqueue(value) pushes value onto s1.\n• Lines 21–31: dequeue() transfers from s1 if s2 is empty, throws underflow_error if still empty, and pops s2.\n• Lines 33–47: front() returns s2.top() (after transferring if needed), and isEmpty() checks both stacks.\n• Lines 50–69: main enqueues three elements and inspects the front across dequeues.',
          },
        ],
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Enqueue', 'O(1)'],
            ['Dequeue', 'O(1) amortized'],
            ['Front', 'O(1) amortized'],
            ['IsEmpty', 'O(1)'],
            ['Transfer operation', 'O(n)'],
          ],
        },
      },
      {
        id: 'q06-stack-using-queues',
        title: '3. Implementing a Stack Using Queues (Concept ID: QU-C29 | Level: Advanced)',
        content: 'What Is the Problem?\nA stack follows LIFO, whereas a queue follows FIFO. The task is to implement stack operations using queues: Push (insert an element), Pop (remove the most recently inserted element), Top (view the most recently inserted element), and IsEmpty (check whether the stack is empty).\n\nApproach: Two Queues\nUse:\n• Queue Q1 — Stores the stack elements.\n• Queue Q2 — Temporarily stores elements during insertion.\nWe use a costly push operation to make the newest element appear at the front of Q1.\n\nWorking\n• Push(x): 1. Insert x into Q2. 2. Move all elements from Q1 to Q2. 3. Swap Q1 and Q2. Now the newest element is at the front of Q1.\n• Pop(): 1. If Q1 is empty, the stack is empty. 2. Otherwise, remove the front element of Q1.\n• Top(): Return the front element of Q1.\n\nExample\n• Push 10: Q1: 10, Q2: Empty\n• Push 20: 1. Insert 20 into Q2. 2. Move 10 from Q1 to Q2. 3. Swap the queues -> Q1: 20, 10, Q2: Empty\n• Push 30: Q1: 30, 20, 10, Q2: Empty\nThe newest element is always at the front. Therefore, popping removes 30 first, followed by 20 and then 10.\n\nComplexity & Alternative\nSpace Complexity: O(n).\nImportant: This is one valid implementation. Another approach makes push O(1) and pop O(n).',
        codeBlocks: [
          {
            caption: 'Two-Queue State Trace & StackUsingQueues Class Program (Lines 1–60)',
            code: `// After Push 10:  Q1: 10          Q2: Empty
// After Push 20:  Q1: 20, 10      Q2: Empty
// After Push 30:  Q1: 30, 20, 10  Q2: Empty

#include <iostream>
#include <queue>
#include <stdexcept>
using namespace std;

class StackUsingQueues {
    queue<int> q1, q2;

public:
    void push(int value) {
        q2.push(value);

        while (!q1.empty()) {
            q2.push(q1.front());
            q1.pop();
        }

        swap(q1, q2);
    }

    void pop() {
        if (q1.empty()) {
            throw underflow_error("Stack is empty");
        }

        q1.pop();
    }

    int top() {
        if (q1.empty()) {
            throw underflow_error("Stack is empty");
        }

        return q1.front();
    }

    bool isEmpty() {
        return q1.empty();
    }
};

int main() {
    StackUsingQueues s;

    s.push(10);
    s.push(20);
    s.push(30);

    cout << "Top: " << s.top() << "\\n";

    s.pop();

    cout << "Top after pop: " << s.top() << "\\n";

    s.pop();

    cout << "Top after second pop: " << s.top() << "\\n";

    return 0;
}`,
            expectedOutput: `Top: 30
Top after pop: 20
Top after second pop: 10`,
            explanation: 'Line-by-line explanation:\n• Lines 1–4: Include <iostream>, <queue>, and <stdexcept> and bring std into scope.\n• Lines 6–19: Define StackUsingQueues; push(value) enqueues value into q2, moves all elements from q1 to q2, and swaps q1 and q2.\n• Lines 21–39: pop() and top() throw underflow_error when q1 is empty or operate on q1.front(); isEmpty() returns q1.empty().\n• Lines 42–60: main pushes 10, 20, 30 and verifies LIFO order across pops.',
          },
        ],
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Push', 'O(n)'],
            ['Pop', 'O(1)'],
            ['Top', 'O(1)'],
            ['IsEmpty', 'O(1)'],
          ],
        },
      },
      {
        id: 'q06-sliding-window-maximum',
        title: '4. Sliding Window Maximum Using Deque (Concept ID: QU-C30 | Level: Advanced)',
        content: 'What Is a Sliding Window?\nA sliding window is a technique in which a fixed-size or variable-size portion of an array is considered at a time. As the window moves, elements enter and leave it.\n\nProblem Statement\nGiven an array and a window size k, find the maximum element in every contiguous window of size k.\nExample: Array = [1, 3, -1, -3, 5, 3, 6, 7], k = 3 -> Result: [3, 3, 5, 5, 6, 7].\n\nWhy Use a Deque?\nA simple approach checks every element in each window; its time complexity is O(n × k). We can solve the problem efficiently using a deque that stores array indices. The deque maintains indices in decreasing order of their corresponding array values. Therefore, the front of the deque always contains the index of the maximum element in the current window.\n\nAlgorithm\nFor every array index i:\n1. Remove indices from the front that are outside the current window.\n2. Remove indices from the back whose values are smaller than or equal to the current value.\n3. Insert the current index at the back.\n4. Once the first complete window is formed, the front gives the maximum.\n\nDry Run Notes\nThe deque stores indices; the Dry Run table shows the corresponding array values. The first two iterations (i = 0, 1) do not yet form a complete window; after that, the front of the deque gives the maximum for each window.',
        codeBlocks: [
          {
            caption: 'Sliding Window Maximum Program (Lines 1–54)',
            code: `#include <iostream>
#include <vector>
#include <deque>
using namespace std;

vector<int> slidingWindowMaximum(vector<int>& arr, int k) {
    vector<int> result;
    deque<int> dq;

    int n = arr.size();

    if (k <= 0 || k > n) {
        return result;
    }

    for (int i = 0; i < n; i++) {

        // Remove indices outside the window
        while (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }

        // Maintain decreasing order of values
        while (!dq.empty() &&
               arr[dq.back()] <= arr[i]) {
            dq.pop_back();
        }

        dq.push_back(i);

        // Record maximum after first full window
        if (i >= k - 1) {
            result.push_back(arr[dq.front()]);
        }
    }

    return result;
}

int main() {
    vector<int> arr = {1, 3, -1, -3, 5, 3, 6, 7};

    int k = 3;

    vector<int> result = slidingWindowMaximum(arr, k);

    cout << "Sliding Window Maximum: ";

    for (int x : result) {
        cout << x << " ";
    }

    return 0;
}`,
            expectedOutput: 'Sliding Window Maximum: 3 3 5 5 6 7 ',
            explanation: 'Line-by-line explanation:\n• Lines 1–4: Include <iostream>, <vector>, and <deque> and use std.\n• Lines 6–14: Define slidingWindowMaximum, initialize result and index deque dq, and guard invalid k.\n• Lines 19–21: Pop expired front indices where dq.front() <= i - k.\n• Lines 24–29: Pop smaller/equal back indices so values stay decreasing, then push index i.\n• Lines 32–34: Append arr[dq.front()] once i >= k - 1.\n• Lines 40–54: main runs the example with k = 3 and prints the window maxima.',
          },
        ],
        comparisonTable: {
          headers: ['Window', 'Maximum'],
          rows: [
            ['[1, 3, -1]', '3'],
            ['[3, -1, -3]', '3'],
            ['[-1, -3, 5]', '5'],
            ['[-3, 5, 3]', '5'],
            ['[5, 3, 6]', '6'],
            ['[3, 6, 7]', '7'],
          ],
        },
        dryRunTable: {
          headers: ['i', 'Current Value', 'Deque Values (Front to Back)', 'Maximum'],
          rows: [
            ['0', '1', '1', '—'],
            ['1', '3', '3', '—'],
            ['2', '-1', '3, -1', '3'],
            ['3', '-3', '3, -1, -3', '3'],
            ['4', '5', '5', '5'],
            ['5', '3', '5, 3', '5'],
            ['6', '6', '6', '6'],
            ['7', '7', '7', '7'],
          ],
        },
      },
      {
        id: 'q06-sliding-window-complexity',
        title: '4.1b Sliding Window Maximum Complexity Analysis',
        content: 'Why is the time complexity O(n)?\nEach index is inserted into the deque once and removed at most once. Even though the algorithm contains nested while loops, the total number of deque operations across the entire array is O(n).',
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time Complexity', 'O(n)'],
            ['Auxiliary Space Complexity', 'O(k)'],
            ['Result Space', 'O(n − k + 1)'],
          ],
        },
      },
      {
        id: 'q06-first-non-repeating-stream',
        title: '5. First Non-Repeating Character in a Stream (Concept ID: QU-C31 | Level: Intermediate)',
        content: 'What Is a Data Stream?\nA data stream is a sequence of data elements arriving one at a time. We need to process each character as it arrives without waiting for the entire sequence.\n\nProblem Statement\nGiven a stream of characters, find the first character that has appeared exactly once after each new character arrives. If no non-repeating character exists, output -1.\nExample: Input: a a b c -> Output: a -1 b b.\n\nWhy Use a Queue?\nA queue maintains the order in which characters arrive. We also use a frequency array to track how many times each character occurs. The queue stores characters that are potential candidates for the first non-repeating character.\n\nAlgorithm\n1. Create an empty queue.\n2. Create a frequency array initialized to zero.\n3. Read each character from the stream.\n4. Increase its frequency.\n5. Insert the character into the queue.\n6. While the queue is not empty and its front character has frequency greater than 1, remove it.\n7. If the queue is empty, output -1.\n8. Otherwise, output the character at the front.',
        codeBlocks: [
          {
            caption: 'First Non-Repeating Character Program (Lines 1–38)',
            code: `#include <iostream>
#include <queue>
#include <vector>
#include <string>
using namespace std;

void firstNonRepeating(string stream) {
    queue<char> q;
    vector<int> freq(256, 0);

    for (char ch : stream) {

        freq[(unsigned char)ch]++;

        q.push(ch);

        while (!q.empty() &&
               freq[(unsigned char)q.front()] > 1) {
            q.pop();
        }

        if (q.empty()) {
            cout << "-1 ";
        } else {
            cout << q.front() << " ";
        }
    }
}

int main() {
    string stream = "aabc";

    cout << "First Non-Repeating Characters: ";

    firstNonRepeating(stream);

    return 0;
}`,
            expectedOutput: 'First Non-Repeating Characters: a -1 b b ',
            explanation: 'Line-by-line explanation:\n• Lines 1–5: Include <iostream>, <queue>, <vector>, and <string> and bring std into scope.\n• Lines 7–9: Define firstNonRepeating with character queue q and frequency vector freq(256, 0).\n• Lines 11–20: For each character ch, increment its count, push it onto q, and pop any front characters whose frequency exceeds 1.\n• Lines 22–26: Print -1 if q is empty, otherwise print q.front().\n• Lines 30–38: main tests stream = "aabc".',
          },
        ],
        comparisonTable: {
          headers: ['New Character', 'First Non-Repeating Character'],
          rows: [
            ['a', 'a'],
            ['a', '-1'],
            ['b', 'b'],
            ['c', 'b'],
          ],
        },
        dryRunTable: {
          headers: ['Step', 'Character Received', 'Frequencies (Relevant)', 'Queue', 'Output'],
          rows: [
            ['1', 'a', 'a = 1', 'a', 'a'],
            ['2', 'a', 'a = 2', 'Empty after removing both a\'s', '-1'],
            ['3', 'b', 'a = 2, b = 1', 'b', 'b'],
            ['4', 'c', 'a = 2, b = 1, c = 1', 'b, c', 'b'],
          ],
        },
      },
      {
        id: 'q06-first-non-repeating-complexity',
        title: '5.1b First Non-Repeating Character Complexity Analysis',
        content: 'Each character is inserted into the queue once and removed at most once. The frequency array uses fixed space for the character set (256 entries), while the queue can store up to O(n) characters.',
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time Complexity', 'O(n)'],
            ['Auxiliary Space Complexity', 'O(n)'],
          ],
        },
      },
      {
        id: 'q06-gas-station-problem',
        title: '6. Gas Station / Circular Tour Problem (Concept ID: QU-C32 | Level: Advanced)',
        content: 'Problem Statement\nThere are n gas stations arranged in a circular route. At each station:\n• gas[i] represents the amount of fuel available.\n• cost[i] represents the fuel required to travel from station i to the next station.\nA vehicle starts with an empty tank. Find an index from which the vehicle can complete the entire circular journey. Assume the vehicle has sufficient tank capacity and fuel consumption is measured in the same units as the available gas. If no valid starting point exists, return -1.\nExample: gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]. The correct starting station is index 3.\n\nUnderstanding the Problem\nAt every station: Net Fuel = gas[i] − cost[i]. If the total available gas is less than the total required cost, completing the journey is impossible. Therefore, the first condition is the Feasibility Condition: ∑ gas[i] ≥ ∑ cost[i]. If this condition is not satisfied, return -1.\n\nEfficient Greedy Approach\nInstead of trying every station, we can find the starting position in O(n). Maintain two variables:\n• total — Tracks the total fuel surplus or deficit.\n• tank — Tracks the fuel balance from the current candidate starting station.\nAlgorithm:\n1. Initialize total = 0, tank = 0, and start = 0.\n2. Visit every station.\n3. Calculate diff = gas[i] - cost[i].\n4. Add diff to both total and tank.\n5. If tank becomes negative: the current starting candidate cannot complete the journey; set the next station as the new candidate start (start = i + 1); reset tank to 0.\n6. After processing all stations: if total is negative, return -1; otherwise, return start.',
        codeBlocks: [
          {
            caption: 'Gas Station Circular Tour Program (Lines 1–49)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int gasStation(vector<int>& gas, vector<int>& cost) {
    int n = gas.size();

    if (n == 0 || gas.size() != cost.size()) {
        return -1;
    }

    int total = 0;
    int tank = 0;
    int start = 0;

    for (int i = 0; i < n; i++) {

        int diff = gas[i] - cost[i];

        total += diff;
        tank += diff;

        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }

    if (total < 0) {
        return -1;
    }

    return start;
}

int main() {
    vector<int> gas = {1, 2, 3, 4, 5};
    vector<int> cost = {3, 4, 5, 1, 2};

    int result = gasStation(gas, cost);

    if (result == -1) {
        cout << "No valid starting station";
    } else {
        cout << "Valid starting station: " << result;
    }

    return 0;
}`,
            expectedOutput: 'Valid starting station: 3',
            explanation: 'Line-by-line explanation:\n• Lines 1–3: Include <iostream> and <vector> and bring std into scope.\n• Lines 5–14: Define gasStation, validate non-empty matching sizes, and initialize total = 0, tank = 0, and start = 0.\n• Lines 16–27: Accumulate diff = gas[i] - cost[i] into total and tank; if tank < 0, advance start = i + 1 and reset tank = 0.\n• Lines 29–33: Return -1 if total < 0, otherwise return start.\n• Lines 36–49: main runs the sample input and prints the valid starting index.',
          },
        ],
        comparisonTable: {
          headers: ['Station', 'Gas', 'Cost', 'Net Fuel'],
          rows: [
            ['0', '1', '3', '-2'],
            ['1', '2', '4', '-2'],
            ['2', '3', '5', '-2'],
            ['3', '4', '1', '+3'],
            ['4', '5', '2', '+3'],
          ],
        },
      },
      {
        id: 'q06-gas-station-dry-run-proof',
        title: '6.1b Gas Station Dry Run, Verification & Complexity Analysis',
        content: 'Dry Run Trace\nTrace the algorithm on gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]: since total ends at 0 (>= 0), a valid starting point exists at station index 3.\n\nVerify the Journey (Starting at index 3)\nThe vehicle completes the circular journey (3 -> 4 -> 0 -> 1 -> 2 -> back to 3) and returns to its starting point with 0 fuel left.\n\nWhy Does the Greedy Approach Work?\nIf the fuel balance becomes negative at station i, the journey cannot start from the current candidate start. In fact, none of the stations between the current candidate start and i can be a valid starting point either: the fuel balance from any such intermediate station would also become negative before reaching i. Therefore, the next candidate can be station i + 1. If the total fuel surplus is non-negative, the final candidate start can complete the circular journey.\n\nComplexity Analysis\n• Time Complexity: O(n)\n• Auxiliary Space Complexity: O(1)\nThe algorithm visits each station once and uses only a fixed number of variables.',
        dryRunTable: {
          headers: ['Station', 'Net Fuel', 'Total', 'Tank', 'Start'],
          rows: [
            ['0', '-2', '-2', '-2 → 0', '1'],
            ['1', '-2', '-4', '-2 → 0', '2'],
            ['2', '-2', '-6', '-2 → 0', '3'],
            ['3', '+3', '-3', '3', '3'],
            ['4', '+3', '0', '6', '3'],
          ],
        },
        comparisonTable: {
          headers: ['Station', 'Fuel Before Travel', 'Gas Added', 'Cost', 'Fuel After Travel'],
          rows: [
            ['3', '0', '4', '1', '3'],
            ['4', '3', '5', '2', '6'],
            ['0', '6', '1', '3', '4'],
            ['1', '4', '2', '4', '2'],
            ['2', '2', '3', '5', '0'],
          ],
        },
      },
      {
        id: 'q06-comparison-five-problems',
        title: '7. Comparison of the Five Problems',
        content: 'Summary of the main data structures and core algorithmic techniques across all five advanced queue problems covered in Q06.',
        comparisonTable: {
          headers: ['Concept', 'Main Data Structure', 'Key Technique'],
          rows: [
            ['Queue using stacks', 'Two stacks', 'Reversing element order'],
            ['Stack using queues', 'Two queues', 'Reordering during insertion'],
            ['Sliding Window Maximum', 'Deque', 'Monotonic deque'],
            ['First Non-Repeating Character', 'Queue + frequency array', 'Maintaining arrival order and frequency'],
            ['Gas Station / Circular Tour', 'Greedy approach', 'Tracking cumulative fuel balance'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing FIFO and LIFO while implementing a queue using stacks.',
        problem: 'Returning s1.top() instead of transferring to s2 returns the newest element instead of the oldest.',
        correction: 'Always pop and inspect front from s2 (transferring s1 into s2 only when s2 is empty).',
      },
      {
        mistake: 'Transferring elements from S1 to S2 every time instead of only when S2 is empty in the amortized implementation.',
        problem: 'Unconditionally transferring every operation breaks FIFO order and wastes O(n) time on every call.',
        correction: 'Call transfer() strictly inside if (s2.empty()).',
      },
      {
        mistake: 'Forgetting to swap Q1 and Q2 after the costly push operation in stack implementation.',
        problem: 'Without swap(q1, q2), q1 remains empty or stale while q2 holds the reordered elements.',
        correction: 'After pushing value to q2 and draining q1 into q2, execute swap(q1, q2).',
      },
      {
        mistake: 'Assuming every operation in a two-stack queue always takes O(1) worst-case time.',
        problem: 'A single dequeue/front that triggers transfer() takes O(n) worst-case time.',
        correction: 'Dequeue and Front are O(1) amortized, with O(n) worst-case during a transfer.',
      },
      {
        mistake: 'Storing array values instead of indices in the sliding window deque.',
        problem: 'With values alone, you cannot tell when the front element has fallen outside the window [i - k + 1, i].',
        correction: 'Always store array indices in dq so dq.front() <= i - k accurately detects expired items.',
      },
      {
        mistake: 'Forgetting to remove expired indices from the front of the deque.',
        problem: 'Stale maxima from earlier windows corrupt subsequent window results.',
        correction: 'Pop from the front while (!dq.empty() && dq.front() <= i - k).',
      },
      {
        mistake: 'Maintaining the wrong order of elements in the monotonic deque.',
        problem: 'Popping elements larger than arr[i] instead of smaller/equal yields window minima instead of maxima.',
        correction: 'For Sliding Window Maximum, pop back while arr[dq.back()] <= arr[i] so values remain decreasing front-to-back.',
      },
      {
        mistake: 'Forgetting to update the frequency before removing repeated characters from the queue.',
        problem: 'If freq is incremented after the while loop, a newly repeated front character is not evicted immediately.',
        correction: 'Increment freq[(unsigned char)ch]++ and push ch before pruning q.front().',
      },
      {
        mistake: 'Forgetting to remove repeated characters from the front of the stream queue.',
        problem: 'Checking only once with an if instead of a while loop leaves stale repeated characters at the front.',
        correction: 'Use while (!q.empty() && freq[(unsigned char)q.front()] > 1) q.pop();.',
      },
      {
        mistake: 'Assuming a valid gas station always exists.',
        problem: 'Returning start without verifying total >= 0 outputs an invalid index when total fuel < total cost.',
        correction: 'Check if (total < 0) return -1; after scanning all stations.',
      },
      {
        mistake: 'Checking only the fuel available at each station instead of considering cumulative fuel balance.',
        problem: 'A station with gas[i] >= cost[i] may still run dry later if subsequent deficits exceed accumulated surplus.',
        correction: 'Track cumulative tank and reset start = i + 1 whenever tank < 0.',
      },
      {
        mistake: 'Confusing the returned station index with a one-based station number.',
        problem: 'Returning start + 1 causes off-by-one errors in zero-based array problems.',
        correction: 'Return the zero-based station index start (e.g., index 3 for gas=[1,2,3,4,5], cost=[3,4,5,1,2]).',
      },
    ],
    dsaConnection: {
      explanation: 'These five problems demonstrate how elementary FIFO queues and deques combine with stacks, frequency arrays, and greedy invariants to achieve linear O(n) or amortized O(1) algorithms on arrays, streams, and circular routes.',
      structureUsage: [
        { structure: 'Queue Using Two Stacks', usage: 'Lazy transfer from S1 to S2 yields O(1) amortized Dequeue/Front.' },
        { structure: 'Stack Using Two Queues', usage: 'Costly O(n) Push keeps Top at Q1.front() for O(1) Pop/Top.' },
        { structure: 'Monotonic Deque', usage: 'Stores decreasing-value indices in O(k) space for O(n) Sliding Window Maximum.' },
        { structure: 'Stream Queue + Frequency Table', usage: 'Tracks arrival order and counts in O(n) time for first non-repeating character.' },
        { structure: 'Greedy Circular Tour', usage: 'Uses cumulative total and tank invariants in O(n) time and O(1) space.' },
      ],
    },
    practiceQuestions: [
      {
        id: 'q06-t1',
        type: 'conceptual',
        question: 'Theory Q1: Explain how a queue can be implemented using two stacks.',
        correctAnswer: 'Use stack S1 for enqueue (push onto S1) and stack S2 for dequeue/front; whenever S2 is empty, pop all items from S1 and push them onto S2 to reverse their order into FIFO.',
        explanation: 'Reversing LIFO order once via transfer places the oldest element on top of S2.',
      },
      {
        id: 'q06-t2',
        type: 'conceptual',
        question: 'Theory Q2: Why is the two-stack queue implementation considered O(1) amortized?',
        correctAnswer: 'Because each element is pushed into S1 once, transferred to S2 at most once (only when S2 is empty), and popped from S2 once—averaging a constant number of operations per element.',
        explanation: 'Individual transfers cost O(n), but across m operations total work is O(m), giving O(1) amortized cost.',
      },
      {
        id: 'q06-t3',
        type: 'conceptual',
        question: 'Theory Q3: Explain how a stack can be implemented using two queues.',
        correctAnswer: 'In the costly-push approach, push(x) enqueues x into Q2, moves all elements from Q1 to Q2, and swaps Q1 and Q2 so the newest element is always at Q1.front() for O(1) pop and top.',
        explanation: 'Alternatively, push can be O(1) and pop O(n) by draining n - 1 elements to Q2.',
      },
      {
        id: 'q06-t4',
        type: 'conceptual',
        question: 'Theory Q4: Differentiate between the two-stack queue and two-queue stack implementations.',
        correctAnswer: 'Two-stack queue (lazy transfer) achieves O(1) enqueue and O(1) amortized dequeue/front by reversing order only when S2 empties; two-queue stack (costly push) pays O(n) on every push to achieve O(1) pop/top.',
        explanation: 'Both use O(n) space with two auxiliary containers.',
      },
      {
        id: 'q06-t5',
        type: 'conceptual',
        question: 'Theory Q5: What is the Sliding Window Maximum problem?',
        correctAnswer: 'Given an array of size n and window size k, compute the maximum value in every contiguous subarray (window) of length k.',
        explanation: 'There are n - k + 1 contiguous windows.',
      },
      {
        id: 'q06-t6',
        type: 'conceptual',
        question: 'Theory Q6: Why is a deque more efficient than repeatedly finding the maximum in every window?',
        correctAnswer: 'Scanning every window takes O(n × k), whereas a monotonic deque adds and removes each index at most once across the entire array, reducing time to O(n).',
        explanation: 'The deque discards elements that are either expired or dominated by a newer larger element.',
      },
      {
        id: 'q06-t7',
        type: 'conceptual',
        question: 'Theory Q7: What is a monotonic deque?',
        correctAnswer: 'A monotonic deque maintains elements (or indices whose values are) strictly increasing or decreasing from front to back so the extreme element is always at the front in O(1) time.',
        explanation: 'Sliding Window Maximum uses a decreasing monotonic deque.',
      },
      {
        id: 'q06-t8',
        type: 'conceptual',
        question: 'Theory Q8: Explain the first non-repeating character in a stream problem.',
        correctAnswer: 'As characters arrive one by one, report after each character the earliest character that has appeared exactly once so far, or -1 if none exists.',
        explanation: 'Solved in O(n) using a queue of candidate characters plus a 256-entry frequency array.',
      },
      {
        id: 'q06-t9',
        type: 'conceptual',
        question: 'Theory Q9: What is the Gas Station / Circular Tour problem?',
        correctAnswer: 'Given n circularly arranged stations with fuel gas[i] and travel cost[i] to the next station, find a starting station index from which a vehicle starting with an empty tank can complete the full loop, or -1 if impossible.',
        explanation: 'Uses a single-pass greedy algorithm tracking total and tank fuel balances.',
      },
      {
        id: 'q06-t10',
        type: 'conceptual',
        question: 'Theory Q10: Explain why the total gas must be greater than or equal to the total cost.',
        correctAnswer: 'Completing the full circular tour requires consuming ∑ cost[i] total fuel across all n hops; if ∑ gas[i] < ∑ cost[i], total available fuel cannot cover the total trip regardless of where you start.',
        explanation: 'Hence total < 0 immediately implies no valid starting station exists (-1).',
      },
      {
        id: 'q06-c1',
        type: 'coding',
        question: 'Coding Q1: Implement a queue using two stacks.',
        codeSnippet: `class QueueUsingStacks {
    stack<int> s1, s2;
    void transfer() { while (!s1.empty()) { s2.push(s1.top()); s1.pop(); } }
public:
    void enqueue(int v) { s1.push(v); }
    void dequeue() { if (s2.empty()) transfer(); if (s2.empty()) throw underflow_error("Queue is empty"); s2.pop(); }
    int front()    { if (s2.empty()) transfer(); if (s2.empty()) throw underflow_error("Queue is empty"); return s2.top(); }
    bool isEmpty() { return s1.empty() && s2.empty(); }
};`,
        correctAnswer: 'Push to s1 on enqueue; lazily transfer s1 to s2 when s2 is empty for dequeue/front.',
        explanation: 'See Section 2 for the complete 69-line QueueUsingStacks program.',
      },
      {
        id: 'q06-c2',
        type: 'coding',
        question: 'Coding Q2: Implement a stack using two queues.',
        codeSnippet: `class StackUsingQueues {
    queue<int> q1, q2;
public:
    void push(int v) {
        q2.push(v);
        while (!q1.empty()) { q2.push(q1.front()); q1.pop(); }
        swap(q1, q2);
    }
    void pop() { if (q1.empty()) throw underflow_error("Stack is empty"); q1.pop(); }
    int top()  { if (q1.empty()) throw underflow_error("Stack is empty"); return q1.front(); }
    bool isEmpty() { return q1.empty(); }
};`,
        correctAnswer: 'Enqueue into q2, drain q1 into q2, and swap(q1, q2) during push so LIFO top is always at q1.front().',
        explanation: 'See Section 3 for the complete 60-line StackUsingQueues program.',
      },
      {
        id: 'q06-c3',
        type: 'coding',
        question: 'Coding Q3: Find the maximum element in every window of size k.',
        codeSnippet: `vector<int> slidingWindowMaximum(vector<int>& arr, int k) {
    vector<int> result;
    deque<int> dq;
    int n = arr.size();
    if (k <= 0 || k > n) return result;
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && arr[dq.back()] <= arr[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) result.push_back(arr[dq.front()]);
    }
    return result;
}`,
        correctAnswer: 'Maintain a decreasing monotonic deque of indices, evicting expired front indices and smaller/equal back indices.',
        explanation: 'Runs in O(n) time and O(k) auxiliary space.',
      },
      {
        id: 'q06-c4',
        type: 'coding',
        question: 'Coding Q4: Find the first non-repeating character after every character in a stream.',
        codeSnippet: `void firstNonRepeating(string stream) {
    queue<char> q;
    vector<int> freq(256, 0);
    for (char ch : stream) {
        freq[(unsigned char)ch]++;
        q.push(ch);
        while (!q.empty() && freq[(unsigned char)q.front()] > 1) q.pop();
        if (q.empty()) cout << "-1 ";
        else cout << q.front() << " ";
    }
}`,
        correctAnswer: 'Increment frequency, push character to queue, pop front while its frequency > 1, then output q.front() or -1.',
        explanation: 'Runs in O(n) time and O(n) auxiliary space.',
      },
      {
        id: 'q06-c5',
        type: 'coding',
        question: 'Coding Q5: Find a valid starting gas station to complete a circular tour.',
        codeSnippet: `int gasStation(vector<int>& gas, vector<int>& cost) {
    int n = gas.size();
    if (n == 0 || gas.size() != cost.size()) return -1;
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < n; i++) {
        int diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return (total < 0) ? -1 : start;
}`,
        correctAnswer: 'Track total and tank; reset start = i + 1 and tank = 0 whenever tank < 0, and return -1 if total < 0.',
        explanation: 'Runs in O(n) time and O(1) auxiliary space.',
      },
      {
        id: 'q06-p1',
        type: 'conceptual',
        question: 'Problem-Solving Q1: What happens if both stacks are empty during a dequeue operation?',
        correctAnswer: 'The queue is empty (Queue Underflow); in the C++ implementation, dequeue() throws std::underflow_error("Queue is empty").',
        explanation: 'After attempting transfer(), s2.empty() is still true when both stacks are empty.',
      },
      {
        id: 'q06-p2',
        type: 'conceptual',
        question: 'Problem-Solving Q2: What is the maximum number of elements stored in the deque for a window size k?',
        correctAnswer: 'At most k elements (indices), so auxiliary space is O(k).',
        explanation: 'Expired indices with idx <= i - k are popped from the front before pushing index i.',
      },
      {
        id: 'q06-p3',
        type: 'conceptual',
        question: 'Problem-Solving Q3: Why do we store indices rather than values in the Sliding Window Maximum problem?',
        correctAnswer: 'Indices let us check dq.front() <= i - k to detect when the current maximum has slid out of the window, while still looking up values via arr[idx].',
        explanation: 'Storing only values loses positional information, especially when duplicate values exist.',
      },
      {
        id: 'q06-p4',
        type: 'conceptual',
        question: 'Problem-Solving Q4: How does a frequency array help identify the first non-repeating character?',
        correctAnswer: 'It tracks in O(1) how many times each character has appeared so we can immediately discard any front candidate in the queue whose count exceeds 1.',
        explanation: 'Combining freq[] with a FIFO queue preserves arrival order while filtering out repeated characters.',
      },
      {
        id: 'q06-p5',
        type: 'conceptual',
        question: 'Problem-Solving Q5: Why can the Gas Station problem be solved in O(n) using a greedy approach?',
        correctAnswer: 'If starting at start fails at station i (tank < 0), no station between start and i can succeed either, so we skip straight to i + 1 in a single O(n) pass and verify total >= 0.',
        explanation: 'Any intermediate station k in [start, i] would start with 0 fuel instead of the non-negative surplus carried from start to k, so it would also go negative by station i.',
      },
    ],
    quickRevision: {
      terms: [
        { term: 'Queue Using Two Stacks', remember: 'Push to S1 O(1); lazy transfer S1->S2 when S2 empty gives O(1) amortized dequeue/front.' },
        { term: 'Stack Using Two Queues', remember: 'Costly push O(n) into Q2 + drain Q1 + swap(Q1, Q2) -> O(1) pop/top.' },
        { term: 'Monotonic Deque', remember: 'Stores window indices with decreasing values; O(n) time, O(k) space.' },
        { term: 'Stream First Unique', remember: 'FIFO queue + freq[256]; pop front while freq[front] > 1; O(n) time.' },
        { term: 'Gas Station Greedy', remember: 'If tank < 0 at i, start = i + 1, tank = 0; valid iff total >= 0; O(n) time, O(1) space.' },
      ],
      rules: [
        'In QueueUsingStacks, never transfer S1 to S2 unless S2 is completely empty.',
        'In Sliding Window Maximum, store indices in the deque and pop expired front indices (<= i - k) first.',
        'In First Non-Repeating Stream, increment frequency BEFORE the while loop that pops front.',
        'In Gas Station, zero-based index is returned only after confirming total >= 0.',
      ],
    },
    furtherLearning: {
      nextTopic: 'F01 — Variables and Data Types (Foundations Review)',
      nextTopicId: 'F01',
      references: [
        { title: 'GeeksforGeeks — Queue using Stacks', url: 'https://www.geeksforgeeks.org/queue-using-stacks/' },
        { title: 'GeeksforGeeks — Sliding Window Maximum', url: 'https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/' },
        { title: 'GeeksforGeeks — Find a tour that visits all stations', url: 'https://www.geeksforgeeks.org/find-a-tour-that-visits-all-stations/' },
      ],
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/Q06 - Advanced Queue Problems.pdf',
      filename: 'Q06 - Advanced Queue Problems.pdf',
    },
  },
];
