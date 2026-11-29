import { LearningNote } from '../../types';

export const LINKED_LISTS_NOTES: LearningNote[] = [
  // =========================================================================
  // LL01: Introduction to Linked Lists (24-Page PDF Content)
  // =========================================================================
  {
    id: 'LL01',
    category: 'core_dsa',
    moduleId: 'linked-lists',
    moduleName: 'Linked Lists',
    title: 'LL01 — Introduction to Linked Lists',
    subtitle: 'Audience: Basic (Beginner C++ Learners) • Concepts Covered: LL-C01 to LL-C04',
    language: 'C++ (C++17 standard)',
    level: 'Beginner',
    estimatedStudyTime: '45-60 mins',
    purpose: 'Understand what a linked list is, how nodes store data and link pointers, the roles of head, tail, and nullptr, non-contiguous memory representation, dynamic allocation/deallocation with new and delete, and how linked lists compare against arrays.',
    keyMotto: 'A linked list stores elements in individual nodes connected by pointers, so logical order comes from links rather than consecutive memory.',
    conceptTags: [
      'linked_list_intro',
      'node_structure',
      'self_referential_struct',
      'head_tail_nullptr',
      'dynamic_memory_new_delete',
      'arrow_operator',
      'non_contiguous_memory',
      'array_vs_linked_list'
    ],
    prerequisiteTags: [
      'variables_and_types',
      'pointers_basics',
      'structs_cpp'
    ],
    recommendedWhen: [
      'Starting the Linked Lists module from scratch',
      'Understanding why linked lists do not require contiguous memory',
      'Learning how struct Node, head, tail, and nullptr work in C++',
      'Comparing array vs linked-list memory layout, access, and insertion costs'
    ],
    learningObjectives: [
      'Explain what a linked list is and why it is used.',
      'Understand the structure of a linked-list node.',
      'Identify the data field and link field of a node.',
      'Understand the roles of head, tail and nullptr.',
      'Explain how linked lists are represented in memory.',
      'Differentiate between arrays and linked lists.',
      'Create a basic linked-list structure using C++.'
    ],
    prerequisites: [
      'Basic C++ syntax (#include <iostream>, using namespace std;, int main()).',
      'Basic familiarity with variables, structs, and pointers.'
    ],
    introduction: {
      whatIsIt: 'A linked list is a linear data structure in which elements are stored in individual units called nodes. Each node contains Data (the actual value stored in the node) and a Link (a pointer that stores the address of the next node). Unlike arrays, linked-list nodes do not need to occupy consecutive memory locations; they are connected using pointers. A linked list begins with a pointer called head, which stores the address of the first node, and the last node points to nullptr, indicating that there is no next node.',
      whyNeeded: [
        'A built-in array has a fixed size.',
        'Inserting an element in the middle of an array may require shifting other elements.',
        'Deleting an element from an array may also require shifting elements.',
        'Resizing a built-in array requires creating another storage area.',
        'Linked lists allow nodes to be allocated dynamically, and their connections can be changed without shifting all the remaining elements.'
      ],
      analogy: 'Think of a scavenger hunt where each clue card holds a message (the data) and a note telling you which room to visit next (the link). The cards can sit on any table around the house as long as each card points to the next one!'
    },
    sections: [
      {
        id: 'll-c01-intro',
        title: '2. LL-C01 — Introduction to Linked Lists',
        content: `Level: Basic

2.1 What Is a Linked List?
A linked list is a linear data structure in which elements are stored in individual units called nodes.
Each node contains:
• Data: The actual value stored in the node.
• Link: A pointer that stores the address of the next node.

Unlike arrays, linked-list nodes do not need to occupy consecutive memory locations. They are connected using pointers.
A linked list begins with a pointer called head, which stores the address of the first node.
The last node points to nullptr, indicating that there is no next node.

Example — Logical Structure Diagram:
10 -> 20 -> 30 -> nullptr

HEAD
 |
 v
+------+-------+   +------+-------+   +------+-------+
|  10  |  •---|--->|  20  |  •---|--->|  30  | NULL |
+------+-------+   +------+-------+   +------+-------+

Here:
• The first node stores 10.
• The second node stores 20.
• The third node stores 30.
• The last node points to nullptr.

The arrow represents a pointer connection, not a physical memory arrangement.

Why? Think of a scavenger hunt where each clue card holds a message (the data) and a note telling you which room to visit next (the link). The cards can sit on any table around the house as long as each card points to the next one!

2.2 Why Do We Need Linked Lists?
Arrays are useful when we need direct access to elements using their indices. However, arrays have some limitations:
1. A built-in array has a fixed size.
2. Inserting an element in the middle may require shifting other elements.
3. Deleting an element may also require shifting elements.
4. Resizing a built-in array requires creating another storage area.

Linked lists provide a different approach. They allow nodes to be allocated dynamically, and their connections can be changed without shifting all the remaining elements.

Example — Inserting 15 Between 10 and 20:
Before: 10 -> 20 -> 30
After:  10 -> 15 -> 20 -> 30
The existing node containing 20 does not need to move in memory. Only the connections are changed.

2.4 Advantages of Linked Lists
1. Dynamic memory allocation: Nodes can be created when required.
2. Flexible size: The list can grow or shrink during execution.
3. Efficient link changes: Insertion or deletion can be efficient when the relevant node or its predecessor is already known.
4. No contiguous memory requirement: Nodes can exist at different memory locations.

2.5 Limitations of Linked Lists
1. No direct indexing: We cannot directly access the fifth node using an index like an array.
2. Extra pointer memory: Each node stores one or more pointers.
3. Sequential traversal: Accessing a particular position requires moving through earlier nodes.
4. Pointer complexity: Incorrect pointer operations can cause memory errors.
5. Poorer cache locality: Nodes may be scattered throughout memory, making access less cache-friendly than a contiguous array.

Tip: Pick an array when you want fast index lookups like arr[3] and a mostly fixed size; pick a linked list when you frequently insert or remove items without shifting a whole block.

2.6 Applications of Linked Lists
Linked lists are useful in situations where elements need to be connected dynamically. Examples include:
• Implementing stacks and queues.
• Managing playlists and sequential navigation.
• Representing graphs using adjacency lists.
• Maintaining collections where insertion and deletion are frequent.
• Implementing certain memory-management structures.

Key Takeaways — LL-C01:
• A linked list stores elements in individual units called nodes connected by pointers.
• Nodes do not need consecutive memory locations.
• The list starts at head and ends with nullptr.
• Linked lists allow dynamic size and link-based insertion without shifting elements.
• Sequential traversal is required because direct index access is unavailable.`,
        comparisonTable: {
          headers: ['Characteristic', 'Description'],
          rows: [
            ['Dynamic size', 'Nodes can be allocated and released during program execution'],
            ['Non-contiguous memory', 'Nodes may be stored at different memory locations'],
            ['Pointer-based connection', 'Nodes are connected through pointers'],
            ['Sequential access', 'Elements are reached by following links'],
            ['Flexible insertion and deletion', 'Links can be changed without shifting an entire sequence'],
            ['Extra memory usage', 'Each node requires space for its link pointer']
          ]
        }
      },
      {
        id: 'll-c02-node-structure',
        title: '3. LL-C02 — Node Structure and Data/Link Fields',
        content: `Level: Basic

3.1 What Is a Node?
A node is the basic building block of a linked list. Every node in a singly linked list contains two important parts:
1. Data field: Stores the actual value.
2. Link field: Stores the address of the next node.

Node Representation (Node Fields & Example Value 25):
+-------------+----------------+
| DATA        | NEXT POINTER   |
+-------------+----------------+

+-------------+----------------+
|     25      | Address of     |
|             | next node      |
+-------------+----------------+
The data field contains 25, while the next pointer connects this node to another node.

3.2 Understanding the Data Field
The data field stores the information associated with a node.
For example: 10 -> 20 -> 30
The data fields contain:
• First node: 10
• Second node: 20
• Third node: 30
The data type can be an integer, character, floating-point number or even a user-defined object.

3.3 Understanding the Link Field
The link field stores the memory address of the next node. In C++, this is represented using a pointer. If the node is the last node, its next pointer stores nullptr.

3.6 Understanding the Arrow Operator
Both (*ptr).data and ptr->data access the data member of the object pointed to by ptr. The arrow operator is commonly used when working with linked-list nodes.

3.7 Why Is the Node Self-Referential?
The struct Node contains a pointer to another object of the same structure type. This is called a self-referential structure. It is valid because the pointer stores an address. It does not contain an entire Node object inside itself. This allows nodes to connect to other nodes of the same type.

Key Takeaways — LL-C02:
• A singly linked-list node has two fields: data and next.
• Node* next stores the address of another Node, making Node a self-referential structure.
• Dynamic nodes are allocated with new Node{value, nullptr}.
• Use the arrow operator (ptr->data) to access members through a node pointer.`,
        codeBlocks: [
          {
            caption: '3.3 Link Field — Node Struct Definition',
            code: `struct Node {
    int data;
    Node* next;
};`,
            explanation: 'Line 1: Starts defining a Node structure type. Line 2: Declares int data to store the node\'s integer value. Line 3: Declares Node* next, a pointer that holds the address of another Node. Line 4: Closes the Node structure definition with a semicolon.'
          },
          {
            caption: '3.4 Defining a Node in C++',
            code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node first;

    first.data = 10; // store value 10 in data field
    first.next = nullptr; // mark end of chain

    cout << "Data: " << first.data << endl;

    return 0;
}`,
            expectedOutput: 'Data: 10',
            explanation: 'Line 1: Includes the input-output stream header so cout and endl can be used. Line 2: Brings standard library names into scope with using namespace std;. Line 4: Starts the Node structure. Line 5: Declares the integer member data. Line 6: Declares the pointer member next pointing to a Node. Line 7: Ends the Node structure. Line 9: Starts the main function where program execution begins. Line 10: Creates one Node object named first as a local variable. Line 12: Assigns 10 to first.data using dot notation. Line 13: Sets first.next to nullptr because there is no next node. Line 15: Prints "Data: " followed by first.data and a newline. Line 17: Returns 0 to signal normal program completion. Line 18: Closes the main function.'
          },
          {
            caption: '3.5 Creating a Node Dynamically (Two-Step Style)',
            code: `Node* first = new Node;

first->data = 10;
first->next = nullptr;`,
            explanation: 'Line 1: Allocates a new Node dynamically on the free store and saves its address in pointer first. Line 3: Uses -> to set the dynamically created node\'s data field to 10. Line 4: Uses -> to set the dynamically created node\'s next pointer to nullptr.'
          },
          {
            caption: '3.5 Creating a Node Dynamically (Brace Initialization)',
            code: `Node* first = new Node{10, nullptr};`,
            explanation: 'Line 1: Allocates a Node with data = 10 and next = nullptr in one statement and stores its address in first.'
          },
          {
            caption: '3.6 Understanding the Arrow Operator — Allocation',
            code: `Node* ptr = new Node{20, nullptr};`,
            explanation: 'Line 1: Creates a dynamic Node holding 20 and nullptr, storing its pointer in ptr.'
          },
          {
            caption: '3.6 Access Using Dereference + Dot',
            code: `cout << (*ptr).data;`,
            explanation: 'Line 1: Dereferences ptr with *ptr and reads .data to print 20.'
          },
          {
            caption: '3.6 Access Using Arrow Operator',
            code: `cout << ptr->data;`,
            explanation: 'Line 1: Uses the arrow operator -> to follow ptr and print data (20).'
          },
          {
            caption: '3.7 Self-Referential Structure',
            code: `struct Node {
    int data;
    Node* next;
};`,
            explanation: 'Line 1: Begins declaring struct Node. Line 2: Defines the int data field. Line 3: Defines Node* next, a pointer to another Node. Line 4: Ends the Node structure.'
          }
        ]
      },
      {
        id: 'll-c03-head-tail-null',
        title: '4. LL-C03 — Head, Tail and Null Termination',
        content: `Level: Basic

4.1 What Is Head?
head is a pointer that stores the address of the first node in a linked list.

Head Pointer at Start of List:
HEAD
 |
 v
10 -> 20 -> 30 -> nullptr

The head pointer allows us to access the entire list. To reach another node, we follow the next pointers.
Important points:
• head is a pointer, not the first node itself.
• head stores the address of the first node.
• If the list is empty, head is nullptr.
• Losing the head pointer without retaining another reference can make the remaining list inaccessible.

4.2 What Is Tail?
The tail represents the last node in a linked list. In a basic singly linked list, the last node's next pointer is nullptr.

Head and Tail on a Three-Node List:
HEAD
 |
 v
10 -> 20 -> 30 -> nullptr
            ^
            |
           TAIL

A program may maintain a separate tail pointer to store the address of the last node. Maintaining a tail pointer makes insertion at the end more efficient because we can directly access the last node. However, the tail pointer is optional. A linked list can work with only a head pointer.

4.3 What Is Null Termination?
Null termination means that the final node points to nullptr.
10 -> 20 -> 30 -> nullptr
The last node has no next node. The nullptr value indicates that the list has ended.
It is important to distinguish between:
• nullptr: A pointer that does not point to a valid object.
• NULL: An older null-pointer representation used in C and C++.
• 0: An integer literal, not the preferred way to express a null pointer in modern C++.
Prefer nullptr in C++.

4.4 Empty Linked List
An empty linked list contains no nodes.
Empty List State: HEAD = nullptr, TAIL = nullptr. There is no first or last node.

4.5 Single-Node Linked List
HEAD
 |
 v
+------+------+
|  10  | NULL |
+------+------+
 ^
 |
TAIL
Both head and tail point to the same node. The node's next pointer is nullptr.

4.6 Multiple-Node Linked List
HEAD
 |
 v
+------+-----+   +------+-----+   +------+------+
|  10  | •--|--->|  20  | •--|--->|  30  | NULL |
+------+-----+   +------+-----+   +------+------+
                                    ^
                                    |
                                   TAIL
The first node is accessed through head, and the final node is accessed through tail.

4.7 Head and Tail During List Changes
The exact pointer updates depend on the operation. We will implement these operations in LL02.

Key Takeaways — LL-C03:
• head stores the address of the first node; an empty list has head = nullptr.
• tail optionally tracks the last node for direct end access.
• The final node's next pointer is set to nullptr to mark the end of the list.
• In a single-node list, both head and tail point to that one node.`,
        codeBlocks: [
          {
            caption: '4.1 Empty Head Declaration',
            code: `Node* head = nullptr;`,
            explanation: 'Line 1: Declares a Node* pointer named head and initializes it to nullptr. This represents an empty linked list.'
          },
          {
            caption: '4.1 Wrong vs Correct — Updating Head Without Losing List',
            code: `// Wrong:
Node* head = new Node{10, nullptr};
head = new Node{20, nullptr}; // overwrites head without saving node 10!

// Correct:
Node* head = new Node{10, nullptr};
head = new Node{20, head}; // new node links to old head (10) first`,
            explanation: 'Always link the new node to the existing head before updating head, otherwise the original first node (and the rest of the list) becomes unreachable.'
          },
          {
            caption: '4.2 / 4.4 Head and Tail Initialization',
            code: `Node* head = nullptr;
Node* tail = nullptr;`,
            explanation: 'Line 1: Initializes head to nullptr (no first node exists). Line 2: Initializes tail to nullptr (no last node exists).'
          }
        ],
        comparisonTable: {
          headers: ['Operation', 'Head Pointer', 'Tail Pointer'],
          rows: [
            ['Empty list', 'nullptr', 'nullptr'],
            ['Insert first node', 'New node', 'New node'],
            ['Insert at beginning', 'New node', 'Unchanged unless list was empty'],
            ['Insert at end', 'Unchanged unless list was empty', 'New node'],
            ['Delete first node', 'Next node', 'Becomes nullptr if list becomes empty'],
            ['Delete last node', 'nullptr if it was the only node', 'Previous node, or nullptr if empty']
          ]
        }
      },
      {
        id: 'll-c04-memory-representation',
        title: '5. LL-C04 — Linked-List Memory Representation (Sections 5.1 – 5.2)',
        content: `Level: Basic

5.1 How Are Linked Lists Stored in Memory?
Unlike arrays, linked-list nodes do not have to be stored in consecutive memory locations. Each node is allocated separately, and the next pointer stores the address of the next node.

Consider: 10 -> 20 -> 30 -> nullptr
These addresses (1000, 5000, 2500) are illustrative only. The actual memory addresses are determined by the runtime environment and allocator.

Memory Connection Diagram — Non-Contiguous Memory Addresses:
HEAD
 |
 v
Address 1000
+------+------+
|  10  | 5000 |
+------+------+
   |
   v
Address 5000
+------+------+
|  20  | 2500 |
+------+------+
   |
   v
Address 2500
+------+------+
|  30  | NULL |
+------+------+

Notice that the nodes are not arranged in increasing address order. Their logical order is determined by the pointers, not by their physical memory positions.

5.2 Array Memory Representation vs Linked-List Memory Representation
Array:
An array stores its elements in contiguous memory locations.
Contiguous Array Layout (assuming four-byte integer elements):
+----+----+----+----+
| 10 | 20 | 30 | 40 |
+----+----+----+----+
 100  104  108  112
Elements can be accessed directly using their indices.

Linked List:
A linked list stores nodes separately.
Address 1000        Address 5000        Address 2500
+------+-----+      +------+-----+      +------+------+
|  10  | •--|------>|  20  | •--|------>|  30  | NULL |
+------+-----+      +------+-----+      +------+------+
The nodes are connected through pointers. To access the third node, we start at the head and follow two links.`,
        comparisonTable: {
          headers: ['Node', 'Example Memory Address', 'Data', 'Next'],
          rows: [
            ['First', '1000', '10', '5000'],
            ['Second', '5000', '20', '2500'],
            ['Third', '2500', '30', 'nullptr']
          ]
        }
      },
      {
        id: 'll-c04-access-and-allocation',
        title: '5.3 – 5.5 Traversal Cost, Dynamic Allocation & Complete Three-Node Program',
        content: `5.3 Why Is Direct Access Not Possible?
In an array, arr[3]; accesses the element at index 3 by jumping directly to base_address + 3 * sizeof(element).
In a linked list, there is no equivalent constant-time index access.
To reach the third node:
1. Start at head.
2. Follow the first node's next pointer.
3. Follow the second node's next pointer.
4. Reach the third node.
This requires sequential traversal. Therefore, accessing the kth node takes O(k) time in a singly linked list.

5.4 Dynamic Memory Allocation
Nodes are often created using the new operator. When a node is no longer required, its memory should be released using delete, provided the program owns that dynamically allocated node.

Careful! Failing to release dynamically allocated memory can cause memory leaks, and reading or writing through a pointer after delete can cause undefined behavior.

Key Takeaways — LL-C04:
• Linked-list nodes can sit at non-contiguous memory addresses connected by pointers.
• Reaching the kth node requires sequential traversal in O(k) time.
• Allocate dynamic nodes with new and free them with delete to prevent memory leaks.
• Always reset deleted pointers to nullptr to avoid dangling pointers.`,
        dryRunTable: {
          headers: ['Step', 'Current Pointer', 'Node Data', 'Next Address'],
          rows: [
            ['Start', 'curr = head (1000)', '10', '5000'],
            ['Link 1', 'curr = curr->next (5000)', '20', '2500'],
            ['Link 2', 'curr = curr->next (2500)', '30', 'nullptr']
          ]
        },
        codeBlocks: [
          {
            caption: '5.3 Direct Array Indexing',
            code: `arr[3];`,
            explanation: 'Line 1: Accesses the element at index 3 by jumping directly to base_address + 3 * sizeof(element).'
          },
          {
            caption: '5.4 Dynamic Node Allocation and Deallocation',
            code: `Node* newNode = new Node{50, nullptr};

delete newNode;
newNode = nullptr;`,
            explanation: 'Line 1: Dynamically allocates a Node holding 50 and nullptr, storing its address in newNode. delete newNode; frees the dynamically allocated Node pointed to by newNode. newNode = nullptr; sets newNode to nullptr so it no longer points to freed memory.'
          },
          {
            caption: '5.4 Wrong vs Correct — Dangling Pointer After Delete',
            code: `// Wrong:
Node* p = new Node{50, nullptr};
delete p;
cout << p->data; // dangling pointer read after delete!

// Correct:
Node* p = new Node{50, nullptr};
cout << p->data << endl;
delete p;
p = nullptr; // cleared after freeing`,
            explanation: 'Always read/use a node before calling delete, and set the pointer to nullptr immediately afterward.'
          },
          {
            caption: '5.5 Complete Program: Creating and Freeing a Three-Node List',
            code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = new Node{10, nullptr};
    Node* second = new Node{20, nullptr};
    Node* third = new Node{30, nullptr};

    head->next = second; // link 10 -> 20
    second->next = third; // link 20 -> 30

    Node* curr = head;
    while (curr != nullptr) {
        cout << curr->data << " -> ";
        curr = curr->next;
    }
    cout << "nullptr" << endl;

    delete third;
    delete second;
    delete head;
    head = second = third = nullptr;

    return 0;
}`,
            expectedOutput: '10 -> 20 -> 30 -> nullptr',
            explanation: 'Lines 1–2: Include <iostream> and bring std names into scope. Lines 4–7: Define struct Node with integer data and Node* next. Lines 10–12: Dynamically allocate three nodes holding 10, 20, and 30, each initially pointing to nullptr. Lines 14–15: Connect head->next to second and second->next to third. Lines 17–22: Start curr at head, print each node\'s data while advancing curr = curr->next, and print "nullptr" at the end. Lines 24–27: Release every dynamically allocated node with delete and reset all pointers to nullptr. Line 29: Return 0 to finish execution.'
          }
        ]
      },
      {
        id: 'array-vs-linked-list',
        title: '6. Array vs Linked List',
        content: `Both arrays and linked lists are linear data structures, but their storage and access mechanisms are different.

Important: Linked-list insertion and deletion are not automatically O(1) in every situation. Finding the correct position may itself require O(n) traversal.`,
        comparisonTable: {
          headers: ['Feature', 'Array', 'Linked List'],
          rows: [
            ['Memory allocation', 'Contiguous', 'Nodes may be non-contiguous'],
            ['Size', 'Fixed for built-in arrays', 'Dynamic'],
            ['Access', 'Direct index access', 'Sequential traversal'],
            ['Access complexity', 'O(1)', 'O(n)'],
            ['Insertion at beginning', 'O(n) due to shifting', 'O(1) when head is available'],
            ['Deletion at beginning', 'O(n) due to shifting', 'O(1) when head is available'],
            ['Extra memory', 'No link pointer per element', 'Pointer memory per node'],
            ['Memory locality', 'Generally good', 'May be scattered'],
            ['Searching', 'O(n) for unsorted array', 'O(n)']
          ]
        }
      },
      {
        id: 'll01-final-revision-summary',
        title: '7. LL01 — Final Revision (7.1 Concept Summary)',
        content: '7.1 Concept Summary maps the four foundational concepts LL-C01 through LL-C04 covered in LL01.',
        comparisonTable: {
          headers: ['Concept ID', 'Concept Name', 'Main Learning Outcome'],
          rows: [
            ['LL-C01', 'Introduction to Linked Lists', 'Understand nodes, pointer links, advantages, and limitations'],
            ['LL-C02', 'Node Structure and Data/Link Fields', 'Define struct Node, use new, and access members via ->'],
            ['LL-C03', 'Head, Tail and Null Termination', 'Track list boundaries with head, tail, and nullptr'],
            ['LL-C04', 'Linked-List Memory Representation', 'Understand non-contiguous addresses, traversal cost, and delete']
          ]
        }
      },
      {
        id: 'll01-final-revision-terminology',
        title: '7.2 Important Terminology',
        content: 'Core linked-list terms and their meanings from LL01.',
        comparisonTable: {
          headers: ['Term', 'Meaning'],
          rows: [
            ['Node', 'Basic unit of a linked list'],
            ['Data field', 'Stores the actual value'],
            ['Link field', 'Stores the address of another node'],
            ['Pointer', 'Variable that stores a memory address'],
            ['Head', 'Pointer to the first node'],
            ['Tail', 'Pointer to the last node'],
            ['nullptr', 'Indicates that a pointer does not point to an object'],
            ['Traversal', 'Visiting nodes one after another'],
            ['Dynamic allocation', 'Allocating memory during program execution'],
            ['Non-contiguous memory', 'Memory locations that are not necessarily adjacent']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: '1. Confusing a node with a pointer',
        problem: 'Treating a Node* pointer as if it were the Node object itself.',
        correction: 'A node is an object; a pointer stores its address.'
      },
      {
        mistake: '2. Confusing head with data',
        problem: 'Assuming head holds the integer value of the first element directly.',
        correction: 'Head points to the first node. It does not store the first node\'s data directly.'
      },
      {
        mistake: '3. Forgetting null termination',
        problem: 'Leaving the last node\'s next pointer uninitialized or dangling.',
        correction: 'The last node in a normal singly linked list must point to nullptr.'
      },
      {
        mistake: '4. Using an uninitialized pointer',
        problem: 'Declaring Node* head; without setting it to nullptr or a valid node address.',
        correction: 'Always initialize pointers before using them (e.g., Node* head = nullptr;).'
      },
      {
        mistake: '5. Losing the head pointer',
        problem: 'Overwriting head (e.g., head = new Node{20, nullptr};) before linking or saving the old head.',
        correction: 'If the only reference to the first node is overwritten, the list may become inaccessible. Link newNode->next = head first or keep another pointer.'
      },
      {
        mistake: '6. Forgetting memory cleanup',
        problem: 'Allocating nodes with new without freeing them, causing memory leaks.',
        correction: 'Dynamically allocated nodes must be released with delete when no longer needed, and pointers reset to nullptr.'
      },
      {
        mistake: '7. Assuming consecutive memory',
        problem: 'Assuming node addresses increase sequentially like array indices.',
        correction: 'Linked-list nodes are not required to occupy adjacent addresses.'
      },
      {
        mistake: '8. Assuming direct indexing',
        problem: 'Expecting O(1) index access like list[k] in a linked list.',
        correction: 'Reaching a particular node requires following links sequentially in O(k) time.'
      }
    ],
    dsaConnection: {
      explanation: 'Linked lists serve as dynamic building blocks across DSA when elements must be inserted or removed without shifting contiguous blocks:\n• Implementing stacks and queues.\n• Managing playlists and sequential navigation.\n• Representing graphs using adjacency lists.\n• Maintaining collections where insertion and deletion are frequent.\n• Implementing certain memory-management structures.',
      codeExample: `// Basic singly linked list node & traversal skeleton
struct Node {
    int data;
    Node* next;
};

Node* head = new Node{10, nullptr};
head->next = new Node{20, nullptr};
head->next->next = new Node{30, nullptr};`,
      structureUsage: [
        { structure: 'Stacks & Queues', usage: 'Dynamic pointer-based stacks (push/pop at head) and queues (enqueue at tail, dequeue at head) avoid fixed capacity limits.' },
        { structure: 'Playlists & Sequential Navigation', usage: 'Forward sequential links connect items dynamically without shifting.' },
        { structure: 'Graph Adjacency Lists', usage: 'Each vertex stores a linked list of neighbor nodes.' },
        { structure: 'Memory-Management Structures', usage: 'Free-lists track dynamically allocated and released memory blocks via node pointers.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'LL01-Q1',
        type: 'conceptual',
        question: 'Section A — 1. What is a linked list?',
        correctAnswer: 'A linear data structure in which elements are stored in individual units called nodes connected via pointers.',
        explanation: 'Unlike arrays, nodes in a linked list do not need to occupy consecutive memory locations; each node stores data and a link pointer to the next node.'
      },
      {
        id: 'LL01-Q2',
        type: 'conceptual',
        question: 'Section A — 2. What is a node?',
        correctAnswer: 'The basic building block of a linked list that stores data and a link to another node.',
        explanation: 'In a singly linked list, each node object contains a data field for the value and a next pointer holding the address of the following node.'
      },
      {
        id: 'LL01-Q3',
        type: 'conceptual',
        question: 'Section A — 3. What are the two main fields of a singly linked-list node?',
        correctAnswer: 'Data field and Link (next pointer) field.',
        explanation: 'The data field stores the actual value (e.g., int data) and the link field stores the memory address of the next node (e.g., Node* next).'
      },
      {
        id: 'LL01-Q4',
        type: 'conceptual',
        question: 'Section A — 4. Why are linked lists called dynamic data structures?',
        correctAnswer: 'Nodes can be allocated and released during program execution, allowing the list to grow or shrink dynamically.',
        explanation: 'Unlike built-in arrays with fixed sizes, linked lists allocate individual nodes on demand using new and release them with delete.'
      },
      {
        id: 'LL01-Q5',
        type: 'conceptual',
        question: 'Section A — 5. What is the purpose of the head pointer?',
        correctAnswer: 'To store the memory address of the first node in the linked list.',
        explanation: 'head is the entry point used to access and traverse the entire list; it is nullptr when the list is empty.'
      },
      {
        id: 'LL01-Q6',
        type: 'conceptual',
        question: 'Section A — 6. What is the role of the tail pointer?',
        correctAnswer: 'To store the address of the last node in the linked list for direct access.',
        explanation: 'Although optional, maintaining a tail pointer makes insertion at the end O(1) because we do not have to traverse from head to reach the last node.'
      },
      {
        id: 'LL01-Q7',
        type: 'conceptual',
        question: 'Section A — 7. What does nullptr represent?',
        correctAnswer: 'A pointer that does not point to a valid object (marks an empty list or the end of the list).',
        explanation: 'In a null-terminated singly linked list, the final node\'s next pointer is set to nullptr to signal that no next node exists.'
      },
      {
        id: 'LL01-Q8',
        type: 'conceptual',
        question: 'Section A — 8. State two advantages and two limitations of linked lists.',
        correctAnswer: 'Advantages: dynamic size / no shifting on link changes. Limitations: no direct O(1) indexing / extra memory for pointers.',
        explanation: 'Advantages also include dynamic memory allocation and no contiguous memory requirement; limitations also include sequential traversal, pointer complexity, and poorer cache locality.'
      },
      {
        id: 'LL01-Q9',
        type: 'conceptual',
        question: 'Section B — 9. Draw a linked list containing 10, 20, 30 and 40.',
        correctAnswer: 'HEAD -> [10 | •] -> [20 | •] -> [30 | •] -> [40 | nullptr]',
        explanation: 'HEAD points to node 10, whose next points to 20, then 30, then 40, and node 40\'s next pointer is nullptr.'
      },
      {
        id: 'LL01-Q10',
        type: 'conceptual',
        question: 'Section B — 10. Draw an empty linked list and a single-node linked list.',
        correctAnswer: 'Empty: HEAD = nullptr, TAIL = nullptr. Single-node: HEAD -> [10 | nullptr] <- TAIL.',
        explanation: 'When empty, both head and tail are nullptr. With one node, both head and tail point to that single node, whose next is nullptr.'
      },
      {
        id: 'LL01-Q11',
        type: 'conceptual',
        question: 'Section B — 11. Explain what happens when the last node\'s next pointer is set to nullptr.',
        correctAnswer: 'It marks null termination—the end of the linked list—so traversal loops stop safely without reading invalid memory.',
        explanation: 'Because nullptr does not point to any valid object, checking curr != nullptr tells traversal functions when all nodes have been visited.'
      },
      {
        id: 'LL01-Q12',
        type: 'conceptual',
        question: 'Section B — 12. Compare array and linked-list memory representation.',
        correctAnswer: 'Arrays store elements in contiguous memory addresses; linked lists allocate nodes separately at possibly non-contiguous addresses linked by pointers.',
        explanation: 'Array contiguity enables O(1) base + index * sizeof(element) address calculation and good cache locality, while linked lists trade extra pointer space and O(n) traversal for dynamic size.'
      },
      {
        id: 'LL01-Q13',
        type: 'conceptual',
        question: 'Section B — 13. What problems can occur if dynamically allocated nodes are not deleted?',
        correctAnswer: 'Memory leaks occur because heap memory stays allocated even when no longer needed.',
        explanation: 'Failing to call delete on nodes allocated with new causes memory leaks, and using a pointer after delete without resetting it to nullptr causes dangling-pointer undefined behavior.'
      },
      {
        id: 'LL01-Q14',
        type: 'conceptual',
        question: 'Section B — 14. Explain why a node can contain a pointer to another node of the same structure type.',
        correctAnswer: 'Because a pointer only stores a fixed-size memory address, not an entire Node object inside itself.',
        explanation: 'This makes Node a valid self-referential structure whose size the compiler can compute without infinite recursion.'
      },
      {
        id: 'LL01-Q15',
        type: 'coding',
        question: 'Section C — 15. Define a Node structure containing an integer data field and a pointer to the next node.',
        codeSnippet: `struct Node {
    int data;
    Node* next;
};`,
        correctAnswer: 'struct Node { int data; Node* next; };',
        explanation: 'data stores the integer value and Node* next holds the address of the next Node.'
      },
      {
        id: 'LL01-Q16',
        type: 'coding',
        question: 'Section C — 16. Create one node dynamically and initialize its data to 25.',
        codeSnippet: `Node* node = new Node{25, nullptr};`,
        correctAnswer: 'Node* node = new Node{25, nullptr};',
        explanation: 'Allocates a Node on the heap with data = 25 and next = nullptr.'
      },
      {
        id: 'LL01-Q17',
        type: 'coding',
        question: 'Section C — 17. Create three dynamically allocated nodes containing 10, 20 and 30, and connect them.',
        codeSnippet: `Node* head = new Node{10, nullptr};
Node* second = new Node{20, nullptr};
Node* third = new Node{30, nullptr};
head->next = second;
second->next = third;`,
        correctAnswer: 'head->next = second; second->next = third;',
        explanation: 'Each node is allocated with new Node{val, nullptr}, then linked in sequence so head -> 10 -> 20 -> 30 -> nullptr.'
      },
      {
        id: 'LL01-Q18',
        type: 'coding',
        question: 'Section C — 18. Print the data of a dynamically created node using the arrow operator.',
        codeSnippet: `Node* ptr = new Node{20, nullptr};
cout << ptr->data << endl;`,
        correctAnswer: 'cout << ptr->data << endl;',
        explanation: 'ptr->data dereferences ptr and accesses the data field (equivalent to (*ptr).data).'
      },
      {
        id: 'LL01-Q19',
        type: 'coding',
        question: 'Section C — 19. Write a program that creates one node and releases its memory correctly.',
        codeSnippet: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* p = new Node{50, nullptr};
    cout << p->data << endl;
    delete p;
    p = nullptr;
    return 0;
}`,
        correctAnswer: 'Allocate with new, use p->data, free with delete p;, and set p = nullptr;.',
        explanation: 'Calling delete p; releases the allocated Node and setting p = nullptr; prevents a dangling pointer.'
      },
      {
        id: 'LL01-Q20',
        type: 'conceptual',
        question: 'Section D — 20. Why do linked lists not require contiguous memory?',
        correctAnswer: 'Because each node is allocated individually and stores a pointer (next) to the memory address of the next node.',
        explanation: 'Logical order is defined by pointer connections rather than adjacent physical addresses.'
      },
      {
        id: 'LL01-Q21',
        type: 'conceptual',
        question: 'Section D — 21. Why is direct index-based access unavailable in a singly linked list?',
        correctAnswer: 'Nodes are not stored contiguously at predictable offsets from a base address.',
        explanation: 'Unlike arr[i] (base_address + i * sizeof(element)), the address of node k is only stored inside node k-1.'
      },
      {
        id: 'LL01-Q22',
        type: 'conceptual',
        question: 'Section D — 22. Why does accessing the kth node require O(k) traversal time?',
        correctAnswer: 'You must start at head and follow k - 1 next pointers sequentially one node at a time.',
        explanation: 'Each link step reveals the address of the next node, requiring time proportional to k.'
      },
      {
        id: 'LL01-Q23',
        type: 'conceptual',
        question: 'Section D — 23. Compare the time complexity of accessing and inserting at the beginning in an array versus a linked list.',
        correctAnswer: 'Access: Array O(1), Linked List O(n). Insertion at beginning: Array O(n) due to shifting, Linked List O(1) when head is available.',
        explanation: 'Arrays support direct index calculation in O(1) but must shift n elements to insert at index 0; linked lists update only the new node\'s next and head in O(1) but traverse sequentially to access arbitrary indices.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Node', remember: 'Basic unit of a linked list' },
        { term: 'Data field', remember: 'Stores the actual value' },
        { term: 'Link field', remember: 'Stores the address of another node' },
        { term: 'Pointer', remember: 'Variable that stores a memory address' },
        { term: 'Head', remember: 'Pointer to the first node' },
        { term: 'Tail', remember: 'Pointer to the last node' },
        { term: 'nullptr', remember: 'Indicates that a pointer does not point to an object' },
        { term: 'Traversal', remember: 'Visiting nodes one after another' },
        { term: 'Dynamic allocation', remember: 'Allocating memory during program execution' },
        { term: 'Non-contiguous memory', remember: 'Memory locations that are not necessarily adjacent' }
      ],
      rules: [
        'A singly linked-list node has two fields: data and next (self-referential struct).',
        'An empty list has head = nullptr (and tail = nullptr if maintained).',
        'In a single-node list, both head and tail point to that one node, and its next is nullptr.',
        'Prefer nullptr over NULL or 0 in modern C++.',
        'Reaching the kth node requires sequential traversal in O(k) time.',
        'Linked-list insertion and deletion are not automatically O(1) if O(n) traversal is needed to find the position.',
        'Always release dynamically allocated nodes with delete and reset pointers to nullptr.'
      ]
    },
    furtherLearning: {
      nextTopic: 'LL02 — Singly Linked List Operations',
      nextTopicId: 'LL02',
      references: [
        { title: 'GeeksforGeeks — Linked List Data Structure', url: 'https://www.geeksforgeeks.org/dsa/linked-list-data-structure/' },
        { title: 'cppreference — nullptr (C++11)', url: 'https://en.cppreference.com/w/cpp/language/nullptr' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/LL01 - Introduction to Linked Lists Study Notes.pdf',
      filename: 'LL01 - Introduction to Linked Lists Study Notes.pdf'
    }
  },

  // =========================================================================
  // LL02: Singly Linked List Operations (38-Page PDF Content)
  // =========================================================================
  {
    id: 'LL02',
    category: 'core_dsa',
    moduleId: 'linked-lists',
    moduleName: 'Linked Lists',
    title: 'LL02 — Singly Linked List Operations',
    subtitle: 'Concepts Covered: LL-C05 to LL-C14 • 1-Based Position Convention • C++17',
    language: 'C++ (C++17 standard)',
    level: 'Beginner',
    estimatedStudyTime: '60-90 mins',
    purpose: 'Master creating and connecting nodes, traversing and searching, inserting and deleting at the beginning, end, and any 1-based position, updating node values, calculating length, handling edge cases, and freeing memory safely.',
    keyMotto: 'Every singly linked list mutation must preserve links before rewiring and keep both head and tail valid across empty, single-node, and multi-node states.',
    conceptTags: [
      'singly_linked_list',
      'traversal',
      'linear_search',
      'insert_beginning_end_position',
      'delete_beginning_end_position',
      'update_node',
      'list_length',
      'reference_to_pointer',
      'edge_cases'
    ],
    prerequisiteTags: [
      'linked_list_intro',
      'node_structure',
      'head_tail_nullptr'
    ],
    recommendedWhen: [
      'Implementing full CRUD operations on a singly linked list in C++',
      'Understanding why Node*& is needed for head and tail modifications',
      'Tracing pointer update order during insertion and deletion at 1-based positions',
      'Handling empty lists, single-node lists, and invalid position bounds'
    ],
    learningObjectives: [
      'Create and connect dynamically allocated nodes.',
      'Build a singly linked list.',
      'Traverse a linked list and display its elements.',
      'Search for a particular value.',
      'Insert nodes at the beginning, end and a given position.',
      'Delete nodes from the beginning, end and a given position.',
      'Update the data stored in a node.',
      'Calculate the length of a linked list.',
      'Handle empty lists and single-node lists.',
      'Manage dynamically allocated memory safely.'
    ],
    prerequisites: [
      'LL01 — Introduction to Linked Lists (Node structure, head, tail, nullptr, new and delete).'
    ],
    introduction: {
      whatIsIt: 'Singly linked list operations are the core algorithms for creating, inspecting, searching, inserting, deleting, updating, and clearing nodes connected in one direction from head to tail. In LL02, we maintain both head (first node) and tail (last node) pointers and use 1-based positions consistently across all positional operations.',
      whyNeeded: [
        'Practical linked-list programs require reusable functions instead of manually wiring nodes in main.',
        'Maintaining tail makes insertion at the end O(1), while deletion at the end remains O(n) because we must find the node immediately before tail.',
        'Validating bounds and handling empty or single-node lists prevents null-pointer dereferences and dangling pointers.'
      ],
      analogy: 'Think of a single-track train of linked railcars where each car only knows the car behind it: adding a car at the front or back (when you hold the caboose pointer) is instant, but detaching the caboose requires walking from the engine to find the second-to-last car so you can uncouple it.'
    },
    sections: [
      {
        id: 'll02-prerequisite',
        title: '2. Prerequisite: Node Structure & 1-Based Position Convention',
        content: `Before performing linked-list operations, recall the node structure introduced in LL01.
A singly linked-list node contains two fields:
• data: Stores the value.
• next: Stores the address of the next node.

Understanding Head and Tail:
• head points to the first node.
• tail points to the last node.
• Both are nullptr when the list is empty.

Example Linked List:
HEAD                         TAIL
 |                            |
 v                            v
+------+-------+   +------+-------+   +------+------+
|  10  |  •---|--->|  20  |  •---|--->|  30  | NULL |
+------+-------+   +------+-------+   +------+------+

Position convention used in this note:
All insertion, deletion and updating positions are 1-based.
For example: 10 -> 20 -> 30 -> nullptr (Position 1: 10, Position 2: 20, Position 3: 30). This convention will be used consistently in all examples.`,
        codeBlocks: [
          {
            caption: 'C++ Node Structure',
            code: `struct Node {
    int data;
    Node* next;
};`,
            explanation: 'Line 1: Starts defining a structure named Node. Line 2: Declares an integer member data to hold the node\'s value. Line 3: Declares a pointer next pointing to another Node. Line 4: Closes the Node structure definition.'
          },
          {
            caption: 'Head and Tail Pointers',
            code: `Node* head = nullptr;
Node* tail = nullptr;`,
            explanation: 'Line 1: Initializes head to nullptr. Line 2: Initializes tail to nullptr.'
          }
        ],
        comparisonTable: {
          headers: ['Position', 'Element'],
          rows: [
            ['1', '10'],
            ['2', '20'],
            ['3', '30']
          ]
        }
      },
      {
        id: 'll-c05-creating-connecting',
        title: '3. LL-C05 — Creating and Connecting Nodes',
        content: `Level: Basic

3.1 What Does Creating a Linked List Mean?
Creating a linked list means:
1. Allocating memory for individual nodes.
2. Assigning data to each node.
3. Connecting nodes using their next pointers.
4. Maintaining the head and tail pointers.
Unlike an array, we do not allocate one continuous block for all the elements. Each node is allocated separately.

3.2 Creating the First Node
Initially, the list is empty (head = nullptr; tail = nullptr;). Create the first node dynamically with data = 10 and next = nullptr. Since this is the first node, both head and tail must point to it:
One-Node List: HEAD | v +------+------+ | 10 | NULL | +------+------+ ^ | TAIL

3.3 Creating the Second Node
Create second = new Node{20, nullptr}; and connect tail->next = second; tail = second;.
Two-Node List: HEAD | v +------+-----+ +------+------+ | 10 | •--|--->| 20 | NULL | +------+-----+ +------+------+ ^ | TAIL
The first node's next pointer stores the address of the second node, and tail is updated to the second node.

3.4 Creating a Third Node
Create third = new Node{30, nullptr}; and connect tail->next = third; tail = third;.
Three-Node List: HEAD | v +------+-----+ +------+-----+ +------+------+ | 10 | •--|--->| 20 | •--|--->| 30 | NULL | +------+-----+ +------+-----+ +------+------+ ^ | TAIL

3.5 Complete Program: Creating Three Nodes
This program manually creates and connects three nodes. In practical linked-list implementations, we usually write reusable functions so that nodes can be created and connected whenever required.`,
        codeBlocks: [
          {
            caption: '3.2 Empty List & First Node Allocation',
            code: `Node* head = nullptr;
Node* tail = nullptr;

Node* newNode = new Node{10, nullptr};

head = newNode;
tail = newNode;`,
            explanation: 'Sets head and tail to nullptr, allocates a new Node on the heap with data = 10 and next = nullptr storing its address in newNode, then updates both head and tail to point to newNode.'
          },
          {
            caption: '3.3 Creating and Linking the Second Node',
            code: `Node* second = new Node{20, nullptr};

tail->next = second;
tail = second;`,
            explanation: 'Dynamically allocates a Node with value 20 and next set to nullptr. Sets the current tail\'s next pointer to second, then moves tail so it points to second.'
          },
          {
            caption: '3.4 Third Node Creation and Linking',
            code: `Node* third = new Node{30, nullptr};

tail->next = third;
tail = third;`,
            explanation: 'Line 1: Dynamically allocates a new Node holding 30 and nullptr. Line 3: Links the previous tail node\'s next pointer to third. Line 4: Updates tail to point to third.'
          },
          {
            caption: '3.5 Complete Program: Creating Three Nodes',
            code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = nullptr;
    Node* tail = nullptr;

    Node* first = new Node{10, nullptr};
    Node* second = new Node{20, nullptr};
    Node* third = new Node{30, nullptr};

    head = first;
    first->next = second;
    second->next = third;
    tail = third;

    cout << "First Node: " << head->data << endl;
    cout << "Last Node: " << tail->data << endl;

    // Release allocated memory
    delete first;
    delete second;
    delete third;

    head = nullptr;
    tail = nullptr;

    return 0;
}`,
            expectedOutput: 'First Node: 10\nLast Node: 30',
            explanation: 'Lines 1–2: Include input/output stream header and use the std namespace. Lines 4–7: Define the Node structure with data and next. Lines 9–11: Start main and initialize head and tail to nullptr. Lines 13–15: Dynamically allocate three nodes holding 10, 20, and 30. Lines 17–20: Set head to first, chain first to second and second to third, and set tail to third. Lines 22–23: Print the first node\'s data and the last node\'s data. Lines 25–28: Free all three dynamically allocated nodes using delete. Lines 30–31: Reset head and tail to nullptr. Lines 33–34: Return 0 and end main.'
          }
        ]
      },
      {
        id: 'll-c06-traversal',
        title: '4. LL-C06 — Traversing a Singly Linked List',
        content: `Level: Basic

4.1 What Is Traversal?
Traversal means visiting every node in a linked list one after another. Since linked lists do not support direct index access, we start from the head and follow the next pointers.
Consider: HEAD -> 10 -> 20 -> 30 -> 40 -> nullptr. Traversal visits: 10 -> 20 -> 30 -> 40.

4.2 How Does Traversal Work?
We use a temporary pointer called current (Node* current = head;).
1. Check whether current is nullptr.
2. Access the current node's data.
3. Move to the next node using current = current->next.
4. Repeat until current becomes nullptr.

Step-by-Step Traversal:
Step 1: current -> 10 -> 20 -> 30 -> nullptr
Step 2: current -> 20 -> 30 -> nullptr
Step 3: current -> 30 -> nullptr
Step 4: current = nullptr (Traversal completed.)

4.4 Understanding the Traversal Condition
while (current != nullptr) continues iterating only while current points to an existing node. When the last node is processed, its next pointer is nullptr. The temporary pointer moves to nullptr, and the loop terminates. If we try to access current->data after current becomes nullptr, the program will have undefined behavior.`,
        codeBlocks: [
          {
            caption: '4.2 Starting Pointer',
            code: `Node* current = head;`,
            explanation: 'Line 1: Initializes a temporary traversal pointer current to head.'
          },
          {
            caption: '4.3 Display Function',
            code: `void display(Node* head) {
    Node* current = head;

    while (current != nullptr) {
        cout << current->data << " ";

        current = current->next;
    }

    cout << endl;
}`,
            expectedOutput: '10 20 30',
            explanation: 'Line 1: Defines display taking head by value. Line 2: Sets current to head. Line 4: Loops while current is not nullptr. Line 5: Prints the current node\'s data followed by a space. Line 7: Advances current to the next node. Line 10: Prints a newline after the loop ends. (Example Input List: 10 -> 20 -> 30 -> nullptr -> Output: 10 20 30.)'
          },
          {
            caption: '4.4 Loop Guard',
            code: `while (current != nullptr)`,
            explanation: 'Line 1: Continues iterating only while current points to an existing node.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(n)', 'Every node is visited once'],
            ['Auxiliary Space', 'O(1)', 'Only one temporary pointer is used']
          ]
        }
      },
      {
        id: 'll-c07-searching',
        title: '5. LL-C07 — Searching in a Linked List',
        content: `Level: Basic

5.1 What Is Searching?
Searching means finding whether a particular value exists in a linked list.
Example: Linked List = 10 -> 20 -> 30 -> 40 -> nullptr, Search Value = 30. The value 30 is present at position 3.
Because linked lists do not support direct indexing, we must search sequentially. This is similar to linear search in arrays.

5.2 Searching Algorithm
1. Start from the head node.
2. Compare the current node's data with the target value.
3. If both are equal, return the current position.
4. Otherwise, move to the next node.
5. Continue until the target is found or the list ends.
6. If the target is not found, return -1.

5.4 Dry Run
Input: 10 -> 20 -> 30 -> 40 -> nullptr, Search key = 30. The search stops when the value is found. If the target does not exist, the algorithm traverses the entire list.`,
        codeBlocks: [
          {
            caption: '5.3 Search Function',
            code: `int search(Node* head, int key) {
    Node* current = head;

    int position = 1;

    while (current != nullptr) {

        if (current->data == key) {
            return position;
        }

        current = current->next;
        position++;
    }

    return -1;
}`,
            explanation: 'Line 1: Defines search taking head and target key. Line 2: Initializes current to head. Line 4: Starts position at 1. Line 6: Loops while current is not nullptr. Lines 8–10: If current->data equals key, returns position. Lines 12–13: Moves current forward and increments position. Line 16: Returns -1 if the key was not found.'
          },
          {
            caption: '5.3 Search Call Example',
            code: `int result = search(head, 30);

if (result != -1) {
    cout << "Element found at position "
         << result;
} else {
    cout << "Element not found";
}`,
            expectedOutput: 'Element found at position 3',
            explanation: 'Calls search(head, 30) and prints the 1-based position if found (result != -1), or "Element not found" otherwise.'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Current Value', 'Comparison', 'Position', 'Result'],
          rows: [
            ['1', '10', '10 == 30? No', '1', 'Continue'],
            ['2', '20', '20 == 30? No', '2', 'Continue'],
            ['3', '30', '30 == 30? Yes', '3', 'Found']
          ]
        }
      },
      {
        id: 'll-c07-complexity',
        title: '5.5 Searching Complexity Analysis',
        content: `Auxiliary space: O(1).
Important: If duplicate values exist, this implementation returns the position of the first occurrence.`,
        comparisonTable: {
          headers: ['Case', 'Time Complexity'],
          rows: [
            ['Best case', 'O(1)'],
            ['Average case', 'O(n)'],
            ['Worst case', 'O(n)']
          ]
        }
      },
      {
        id: 'll-c08-insert-beginning',
        title: '6. LL-C08 — Insertion at the Beginning',
        content: `Level: Basic

6.1 What Is Insertion at the Beginning?
Insertion at the beginning means adding a new node before the current first node.
Before insertion: HEAD -> 10 -> 20 -> 30 -> nullptr
Insert 5.
After insertion: HEAD -> 5 -> 10 -> 20 -> 30 -> nullptr
The new node becomes the first node, so the head pointer must be updated.

6.2 Algorithm
1. Create a new node.
2. Store the new value in its data field.
3. Make its next pointer point to the current head.
4. Update head to the new node.
5. If the list was empty, update tail as well.

6.3 Understanding Pointer Changes
• Initial State: HEAD -> 10 -> 20 -> 30 -> nullptr
• Create New Node: NEW NODE -> +------+------+ | 5 | NULL | +------+------+
• Connect to Old Head: NEW NODE -> 5 -> 10 -> 20 -> 30 -> nullptr
• Update Head: HEAD -> 5 -> 10 -> 20 -> 30 -> nullptr

Why Do We Use Node*&?
Node*& means a reference to a Node pointer. We use it because the function must modify the original head and tail pointers. If we pass only Node* head, changes to the local pointer would not update the caller's head pointer.

The operation does not require traversal.`,
        codeBlocks: [
          {
            caption: '6.4 Insert at Beginning',
            code: `void insertAtBeginning(
    Node*& head,
    Node*& tail,
    int value
) {
    Node* newNode = new Node{value, head};

    head = newNode;

    if (tail == nullptr) {
        tail = newNode;
    }
}`,
            explanation: 'Lines 1–5: Define insertAtBeginning accepting head and tail by reference and value. Line 6: Allocates newNode with data = value and next = head. Line 8: Updates head to point to newNode. Lines 10–12: If tail was nullptr (empty list), sets tail to newNode.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(1)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c09-insert-end',
        title: '7. LL-C09 — Insertion at the End',
        content: `Level: Basic

7.1 What Is Insertion at the End?
Insertion at the end means adding a new node after the current last node.
Before insertion: HEAD -> 10 -> 20 -> 30 -> nullptr
Insert 40.
After insertion: HEAD -> 10 -> 20 -> 30 -> 40 -> nullptr (TAIL at 40)
The new node becomes the last node.

7.2 Algorithm Using a Tail Pointer
1. Create a new node with next = nullptr.
2. Check whether the list is empty.
3. If empty, make both head and tail point to the new node.
4. Otherwise, connect the current tail to the new node.
5. Update tail to the new node.

7.4 Understanding Pointer Changes
Initially: 10 -> 20 -> 30 -> nullptr (TAIL at 30)
Create the new node: 40 -> nullptr
Connect the old tail to the new node: 10 -> 20 -> 30 -> 40 -> nullptr
Update tail: 10 -> 20 -> 30 -> 40 -> nullptr (TAIL at 40)

7.5 Why Is a Tail Pointer Useful?
If only a head pointer is maintained, we must traverse the entire list to find the last node. That takes O(n) time. With a tail pointer, we can directly connect the new node. Therefore, insertion at the end takes O(1) time when the tail pointer is maintained correctly.
Auxiliary space: O(1).`,
        codeBlocks: [
          {
            caption: '7.3 Insert at End',
            code: `void insertAtEnd(
    Node*& head,
    Node*& tail,
    int value
) {
    Node* newNode = new Node{value, nullptr};

    if (head == nullptr) {
        head = newNode;
        tail = newNode;
        return;
    }

    tail->next = newNode;

    tail = newNode;
}`,
            explanation: 'Lines 1–5: Define insertAtEnd with reference pointers head, tail, and value. Line 6: Allocates newNode with data = value and next = nullptr. Lines 8–12: If the list is empty (head == nullptr), points both head and tail to newNode and returns. Line 14: Connects the existing tail\'s next pointer to newNode. Line 16: Updates tail to newNode.'
          }
        ],
        comparisonTable: {
          headers: ['Implementation', 'Time Complexity'],
          rows: [
            ['Using only head', 'O(n)'],
            ['Using head and tail', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c10-insert-position-theory',
        title: '8. LL-C10 — Insertion at a Given Position (8.1 – 8.4 Concepts & Valid Positions)',
        content: `Level: Intermediate

8.1 What Is Insertion at a Given Position?
Insertion at a given position means adding a new node at a specified location in the linked list. We use 1-based positions.
Example:
Original List: 10 -> 20 -> 30 -> 40 -> nullptr
Insert 25 at position 3.
Result: 10 -> 20 -> 25 -> 30 -> 40 -> nullptr
The new node is inserted before the node that previously occupied position 3.

8.2 Valid Positions
If the linked list contains n nodes, valid insertion positions are: 1 to n + 1.
Position 1 means insertion at the beginning.
Position n + 1 means insertion at the end.

8.3 Algorithm
1. Check whether the requested position is valid.
2. If position is 1, use insertion at the beginning.
3. Otherwise, start from the head.
4. Move to the node at position pos - 1.
5. Create the new node.
6. Connect the new node to the next node.
7. Connect the previous node to the new node.
8. If the new node becomes the last node, update tail.

8.4 Understanding Link Changes
Original list: 10 -> 20 -> 30 -> 40
Insert 25 at position 3.
The previous node is 20. The next node is 30.
First, connect the new node to 30: 25 -> 30
Then connect 20 to 25: 10 -> 20 -> 25 -> 30 -> 40

Tip: The order of pointer updates is important. We must preserve the link to the remaining list before replacing the previous node's connection.`,
        comparisonTable: {
          headers: ['List Length', 'Valid Insertion Positions'],
          rows: [
            ['0', '1'],
            ['3', '1, 2, 3, 4'],
            ['5', '1, 2, 3, 4, 5, 6']
          ]
        }
      },
      {
        id: 'll-c10-insert-position-impl',
        title: '8.5 – 8.7 Insert at Position Implementation, Example & Complexity',
        content: `8.6 Example:
List = 10 -> 20 -> 30 -> 40, Value = 25, Position = 3 -> Result: 10 -> 20 -> 25 -> 30 -> 40 -> nullptr

8.7 Complexity Analysis:
The traversal required to reach the previous node determines the time complexity.`,
        codeBlocks: [
          {
            caption: '8.5 Insert at Position',
            code: `bool insertAtPosition(
    Node*& head,
    Node*& tail,
    int value,
    int pos
) {
    if (pos < 1) {
        return false;
    }

    if (pos == 1) {
        insertAtBeginning(head, tail, value);
        return true;
    }

    Node* current = head;

    for (int i = 1; i < pos - 1; i++) {
        if (current == nullptr) {
            return false;
        }
        current = current->next;
    }

    if (current == nullptr) {
        return false;
    }

    Node* newNode = new Node{
        value,
        current->next
    };

    current->next = newNode;

    if (newNode->next == nullptr) {
        tail = newNode;
    }

    return true;
}`,
            expectedOutput: 'List = 10 -> 20 -> 30 -> 40, Value = 25, Position = 3 -> Result: 10 -> 20 -> 25 -> 30 -> 40 -> nullptr',
            explanation: 'Lines 1–6: Define insertAtPosition taking head, tail, value, and pos. Lines 7–9: Return false if pos is less than 1. Lines 11–14: If pos == 1, call insertAtBeginning and return true. Line 16: Start current at head. Lines 18–24: Advance current up to position pos - 1, returning false if current hits nullptr. Lines 26–28: Return false if current is nullptr. Lines 30–33: Allocate newNode with data = value and next = current->next. Line 35: Set current->next to newNode. Lines 37–39: If newNode->next is nullptr, update tail to newNode. Line 41: Return true.'
          }
        ],
        comparisonTable: {
          headers: ['Case', 'Time Complexity'],
          rows: [
            ['Position 1', 'O(1)'],
            ['General position', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c11-delete-beginning',
        title: '9. LL-C11 — Deletion at the Beginning',
        content: `Level: Basic

9.1 What Is Deletion at the Beginning?
Deletion at the beginning means removing the first node from the linked list.
Before deletion: HEAD -> 10 -> 20 -> 30 -> nullptr
After deletion:  HEAD -> 20 -> 30 -> nullptr
The head pointer moves to the second node. The old first node must also be released from dynamically allocated memory.

9.2 Algorithm
1. Check whether the list is empty.
2. Store the current head in a temporary pointer.
3. Move head to the next node.
4. If the list becomes empty, set tail to nullptr.
5. Delete the old first node.

9.4 Understanding Pointer Changes
Original list: HEAD -> 10 -> 20 -> 30 -> nullptr
1. Save Temp: Node* temp = head; (keeps a pointer to the first node so it can be deleted later)
2. Advance Head: head = head->next; (updates head to point to the second node: TEMP -> 10, HEAD -> 20 -> 30 -> nullptr)
3. Free Temp: delete temp; (releases the memory occupied by node 10)
The resulting list is: 20 -> 30 -> nullptr. No traversal is required.`,
        codeBlocks: [
          {
            caption: '9.3 Delete at Beginning',
            code: `bool deleteAtBeginning(
    Node*& head,
    Node*& tail
) {
    if (head == nullptr) {
        return false;
    }

    Node* temp = head;
    head = head->next;

    if (head == nullptr) {
        tail = nullptr;
    }

    delete temp;
    return true;
}`,
            explanation: 'Lines 1–4: Define deleteAtBeginning taking head and tail by reference. Lines 5–7: Return false if the list is empty. Line 9: Save the current head in temp. Line 11: Move head to head->next. Lines 13–15: If head becomes nullptr, set tail to nullptr. Line 17: Deallocate the old first node using delete temp. Line 19: Return true.'
          },
          {
            caption: '9.4 Step-by-Step Pointer Updates',
            code: `Node* temp = head;
head = head->next;
delete temp;`,
            explanation: 'Line 1: Keeps a pointer to the first node so it can be deleted later. Line 2: Updates head to point to the second node. Line 3: Releases the memory occupied by node 10.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(1)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c12-delete-end',
        title: '10. LL-C12 — Deletion at the End',
        content: `Level: Intermediate

10.1 What Is Deletion at the End?
Deletion at the end means removing the last node of the linked list.
Before deletion: 10 -> 20 -> 30 -> 40 -> nullptr (TAIL at 40)
After deletion:  10 -> 20 -> 30 -> nullptr (TAIL at 30)
The previous node becomes the new tail.

10.2 Why Is Deletion at the End More Difficult?
In a singly linked list, each node points only to the next node. The tail does not store the address of the previous node. Therefore, to delete the last node, we must find the node immediately before the tail. This requires traversal from the head.

10.3 Algorithm
1. Check whether the list is empty.
2. If the list contains only one node:
   • Delete that node.
   • Set both head and tail to nullptr.
3. Otherwise, start from the head.
4. Find the node whose next points to the tail.
5. Delete the old tail.
6. Set the previous node's next to nullptr.
7. Update tail to the previous node.

10.5 Understanding Pointer Changes
Original list: 10 -> 20 -> 30 -> 40 -> nullptr
Find the node before the tail: current stops at 30.
Delete the old tail and update the new tail: 10 -> 20 -> 30 -> nullptr (TAIL at 30).

10.6 Complexity Analysis
The operation takes O(n) time because the previous node must be located.`,
        codeBlocks: [
          {
            caption: '10.4 Delete at End',
            code: `bool deleteAtEnd(
    Node*& head,
    Node*& tail
) {
    if (head == nullptr) {
        return false;
    }

    if (head == tail) {
        delete head;

        head = nullptr;
        tail = nullptr;

        return true;
    }

    Node* current = head;

    while (current->next != tail) {
        current = current->next;
    }

    delete tail;

    tail = current;
    tail->next = nullptr;

    return true;
}`,
            explanation: 'Lines 1–4: Define deleteAtEnd taking head and tail by reference. Lines 5–7: Return false if the list is empty. Lines 9–16: Handle the single-node list case by deleting head, setting both head and tail to nullptr, and returning true. Line 18: Start current at head. Lines 20–22: Traverse until current->next reaches tail. Line 24: Delete the old tail node. Lines 26–27: Set tail to current and set tail->next to nullptr. Line 29: Return true.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c13-delete-position',
        title: '11. LL-C13 — Deletion at a Given Position',
        content: `Level: Intermediate

11.1 What Is Deletion at a Given Position?
Deletion at a given position means removing the node at a specified location. We use 1-based positions.
Example:
Original List: 10 -> 20 -> 30 -> 40 -> nullptr
Delete position 3.
Result: 10 -> 20 -> 40 -> nullptr
The node containing 30 is removed.

11.2 Valid Positions
For a linked list of length n, valid deletion positions are: 1 to n.
Position 1 means deletion at the beginning.
Position n means deletion at the end.

11.3 Algorithm
1. Check whether the list is empty.
2. Validate the requested position.
3. If position is 1, use deletion at the beginning.
4. Otherwise, move to the node immediately before the target node.
5. Store the target node in a temporary pointer.
6. Connect the previous node to the target node's next node.
7. If the target node is the tail, update tail.
8. Delete the target node.

11.5 Dry Run
Input: 10 -> 20 -> 30 -> 40 -> nullptr, Delete position = 3.
• Step 1: Find the node before position 3 -> current points to 20.
• Step 2: Store the target node -> temp = node containing 30.
• Step 3: Change the previous node's link -> 20 -> 40.
• Step 4: Delete the target node -> Final list: 10 -> 20 -> 40 -> nullptr.`,
        codeBlocks: [
          {
            caption: '11.4 Delete at Position',
            code: `bool deleteAtPosition(
    Node*& head,
    Node*& tail,
    int pos
) {
    if (pos < 1 || head == nullptr) {
        return false;
    }

    if (pos == 1) {
        return deleteAtBeginning(head, tail);
    }

    Node* current = head;

    for (int i = 1; i < pos - 1; i++) {
        if (current == nullptr) {
            return false;
        }

        current = current->next;
    }

    if (current == nullptr || current->next == nullptr) {
        return false;
    }

    Node* temp = current->next;

    current->next = temp->next;

    if (temp == tail) {
        tail = current;
    }

    delete temp;

    return true;
}`,
            explanation: 'Lines 1–5: Define deleteAtPosition with head, tail, and pos. Lines 6–8: Return false if pos < 1 or the list is empty. Lines 10–12: Delegate to deleteAtBeginning if pos == 1. Line 14: Start current at head. Lines 16–22: Move current to the node at position pos - 1. Lines 24–26: Return false if current or the target node (current->next) is nullptr. Line 28: Store the target node in temp. Line 30: Bypass temp by setting current->next = temp->next. Lines 32–34: Update tail to current if temp was the tail. Line 36: Delete temp and return true on line 38.'
          }
        ],
        comparisonTable: {
          headers: ['Case', 'Time Complexity'],
          rows: [
            ['Position 1', 'O(1)'],
            ['General position', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c14-updating',
        title: '12. LL-C14 — Updating a Node (Sections 12.1 – 12.3)',
        content: `Level: Basic

12.1 Updating a Node
Updating means changing the data stored in an existing node.
Example:
Original: 10 -> 20 -> 30 -> nullptr
Update the value at position 2 to 25.
Result: 10 -> 25 -> 30 -> nullptr
The node itself is not replaced. Only its data field changes.

12.2 Updating Algorithm
1. Check whether the list is empty.
2. Validate the requested position.
3. Start from the head.
4. Traverse until the required position.
5. Replace the node's data with the new value.`,
        codeBlocks: [
          {
            caption: '12.3 Update at Position',
            code: `bool updateAtPosition(
    Node* head,
    int pos,
    int newValue
) {
    if (pos < 1) {
        return false;
    }

    Node* current = head;

    for (int i = 1; i < pos; i++) {
        if (current == nullptr) {
            return false;
        }

        current = current->next;
    }

    if (current == nullptr) {
        return false;
    }

    current->data = newValue;

    return true;
}`,
            explanation: 'Lines 1–5: Define updateAtPosition taking head, pos, and newValue. Lines 6–8: Return false if pos < 1. Line 10: Start current at head. Lines 12–18: Move current forward pos - 1 steps, returning false if current becomes nullptr. Lines 20–22: Return false if current is nullptr. Line 24: Assign newValue to current->data. Line 26: Return true.'
          },
          {
            caption: '12.3 Update Example Call',
            code: `updateAtPosition(head, 2, 25);`,
            explanation: 'Line 1: Updates the node at position 2 in head to 25. Before: 10 -> 20 -> 30. After: 10 -> 25 -> 30.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c14-length',
        title: '12.4 – 12.8 Calculating the Length of a Linked List',
        content: `12.4 Calculating the Length of a Linked List
The length of a linked list is the total number of nodes present in it.
Example: 10 -> 20 -> 30 -> 40 -> nullptr -> Length = 4.
An empty list has length 0.

12.5 Length Calculation Algorithm
1. Initialize a counter to zero.
2. Start from the head.
3. Visit each node.
4. Increase the counter by one.
5. Move to the next node.
6. Stop when the pointer becomes nullptr.
7. Return the counter.

12.7 Dry Run
Input: 10 -> 20 -> 30 -> nullptr. Final length = 3.`,
        codeBlocks: [
          {
            caption: '12.6 Get Length Function',
            code: `int getLength(Node* head) {
    int count = 0;

    Node* current = head;

    while (current != nullptr) {
        count++;

        current = current->next;
    }

    return count;
}`,
            explanation: 'Line 1: Defines getLength taking head by value. Line 2: Initializes count to 0. Line 4: Initializes current to head. Lines 6–10: While current is not nullptr, increments count and advances current. Line 12: Returns the total count.'
          },
          {
            caption: '12.6 Length Print Call',
            code: `cout << "Length: " << getLength(head);`,
            expectedOutput: 'Length: 4',
            explanation: 'Prints the total number of nodes returned by getLength(head).'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Current Node', 'Count'],
          rows: [
            ['Initial', 'Head', '0'],
            ['1', '10', '1'],
            ['2', '20', '2'],
            ['3', '30', '3'],
            ['4', 'nullptr', 'Stop']
          ]
        },
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll02-complete-program',
        title: '13. Complete Singly Linked List Implementation',
        content: `Now combine the operations into one working program.
This implementation supports:
• Creating a linked list.
• Displaying the list.
• Searching.
• Inserting at the beginning.
• Inserting at the end.
• Inserting at a given position.
• Deleting at the beginning.
• Deleting at the end.
• Deleting at a given position.
• Updating a node.
• Calculating the length.
• Releasing all allocated memory.

Important Implementation Notes:
1. head and tail are passed by reference when an operation may change them.
2. The insertion and deletion functions validate positions before modifying the list.
3. Deleted nodes are released using delete.
4. clearList() releases every remaining node.
5. The list is empty after clearList().`,
        codeBlocks: [
          {
            caption: '13. Complete Singly Linked List Program',
            code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

// Display the list
void display(Node* head) {
    Node* current = head;

    while (current != nullptr) {
        cout << current->data << " ";
        current = current->next;
    }

    cout << endl;
}

// Calculate list length
int getLength(Node* head) {
    int count = 0;

    while (head != nullptr) {
        count++;
        head = head->next;
    }

    return count;
}

// Search for a value
int search(Node* head, int key) {
    int position = 1;

    while (head != nullptr) {
        if (head->data == key) {
            return position;
        }

        head = head->next;
        position++;
    }

    return -1;
}

// Insert at beginning
void insertAtBeginning(
    Node*& head,
    Node*& tail,
    int value
) {
    Node* newNode = new Node{value, head};
    head = newNode;

    if (tail == nullptr) {
        tail = newNode;
    }
}

// Insert at end
void insertAtEnd(
    Node*& head,
    Node*& tail,
    int value
) {
    Node* newNode = new Node{value, nullptr};

    if (head == nullptr) {
        head = newNode;
        tail = newNode;
        return;
    }

    tail->next = newNode;
    tail = newNode;
}

// Insert at a given position
bool insertAtPosition(
    Node*& head,
    Node*& tail,
    int value,
    int pos
) {
    if (pos < 1) {
        return false;
    }

    if (pos == 1) {
        insertAtBeginning(head, tail, value);
        return true;
    }

    Node* current = head;

    for (int i = 1; i < pos - 1; i++) {
        if (current == nullptr) {
            return false;
        }

        current = current->next;
    }

    if (current == nullptr) {
        return false;
    }

    Node* newNode = new Node{
        value,
        current->next
    };

    current->next = newNode;

    if (newNode->next == nullptr) {
        tail = newNode;
    }

    return true;
}

// Delete at beginning
bool deleteAtBeginning(
    Node*& head,
    Node*& tail
) {
    if (head == nullptr) {
        return false;
    }

    Node* temp = head;
    head = head->next;

    if (head == nullptr) {
        tail = nullptr;
    }

    delete temp;
    return true;
}

// Delete at end
bool deleteAtEnd(
    Node*& head,
    Node*& tail
) {
    if (head == nullptr) {
        return false;
    }

    if (head == tail) {
        delete head;
        head = nullptr;
        tail = nullptr;
        return true;
    }

    Node* current = head;

    while (current->next != tail) {
        current = current->next;
    }

    delete tail;
    tail = current;
    tail->next = nullptr;
    return true;
}

// Delete at a given position
bool deleteAtPosition(
    Node*& head,
    Node*& tail,
    int pos
) {
    if (pos < 1 || head == nullptr) {
        return false;
    }

    if (pos == 1) {
        return deleteAtBeginning(head, tail);
    }

    Node* current = head;

    for (int i = 1; i < pos - 1; i++) {
        if (current == nullptr) {
            return false;
        }

        current = current->next;
    }

    if (current == nullptr || current->next == nullptr) {
        return false;
    }

    Node* temp = current->next;
    current->next = temp->next;

    if (temp == tail) {
        tail = current;
    }

    delete temp;
    return true;
}

// Update at a given position
bool updateAtPosition(
    Node* head,
    int pos,
    int newValue
) {
    if (pos < 1) {
        return false;
    }

    Node* current = head;

    for (int i = 1; i < pos; i++) {
        if (current == nullptr) {
            return false;
        }

        current = current->next;
    }

    if (current == nullptr) {
        return false;
    }

    current->data = newValue;
    return true;
}

// Release all nodes
void clearList(
    Node*& head,
    Node*& tail
) {
    while (head != nullptr) {
        Node* temp = head;
        head = head->next;
        delete temp;
    }

    tail = nullptr;
}

int main() {
    Node* head = nullptr;
    Node* tail = nullptr;

    // Create initial list
    insertAtEnd(head, tail, 10);
    insertAtEnd(head, tail, 20);
    insertAtEnd(head, tail, 30);
    cout << "Initial List: ";
    display(head);

    // Insert at beginning
    insertAtBeginning(head, tail, 5);
    cout << "After Beginning Insertion: ";
    display(head);

    // Insert at position
    insertAtPosition(head, tail, 25, 4);
    cout << "After Position Insertion: ";
    display(head);

    // Search
    cout << "Position of 25: " << search(head, 25) << endl;

    // Update
    updateAtPosition(head, 3, 15);
    cout << "After Updating: ";
    display(head);

    // Length
    cout << "Length: " << getLength(head) << endl;

    // Delete at beginning
    deleteAtBeginning(head, tail);
    cout << "After Beginning Deletion: ";
    display(head);

    // Delete at end
    deleteAtEnd(head, tail);
    cout << "After End Deletion: ";
    display(head);

    // Delete at position
    deleteAtPosition(head, tail, 2);
    cout << "After Position Deletion: ";
    display(head);

    // Release remaining nodes
    clearList(head, tail);
    cout << "After Clearing: ";
    display(head);

    return 0;
}`,
            expectedOutput: `Initial List: 10 20 30
After Beginning Insertion: 5 10 20 30
After Position Insertion: 5 10 20 25 30
Position of 25: 4
After Updating: 5 10 15 25 30
Length: 5
After Beginning Deletion: 10 15 25 30
After End Deletion: 10 15 25
After Position Deletion: 10 25
After Clearing:`,
            explanation: 'Includes <iostream>, brings std into scope, defines Node, implements display, getLength, search, insertAtBeginning, insertAtEnd, insertAtPosition, deleteAtBeginning, deleteAtEnd, deleteAtPosition, updateAtPosition, clearList, and exercises every operation sequentially in main before releasing all memory and returning 0.'
          }
        ]
      },
      {
        id: 'll02-complexity-summary',
        title: '14. Complexity Analysis — Singly Linked List Operations',
        content: `The following table assumes that both head and tail pointers are maintained.

Note: The O(1) insertion-at-end complexity depends on maintaining a valid tail pointer. Deletion at the end still takes O(n) in a singly linked list because the previous node must be found.`,
        comparisonTable: {
          headers: ['Operation', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Creating one node', 'O(1)', 'O(1)'],
            ['Creating n nodes', 'O(n)', 'O(n) total list storage'],
            ['Traversal', 'O(n)', 'O(1)'],
            ['Searching', 'O(n)', 'O(1)'],
            ['Insertion at beginning', 'O(1)', 'O(1)'],
            ['Insertion at end', 'O(1)', 'O(1)'],
            ['Insertion at a position', 'O(n)', 'O(1)'],
            ['Deletion at beginning', 'O(1)', 'O(1)'],
            ['Deletion at end', 'O(n)', 'O(1)'],
            ['Deletion at a position', 'O(n)', 'O(1)'],
            ['Updating at a position', 'O(n)', 'O(1)'],
            ['Calculating length', 'O(n)', 'O(1)']
          ]
        }
      },
      {
        id: 'll02-edge-cases',
        title: '15. Important Edge Cases',
        content: 'A linked-list operation must handle different list conditions correctly.',
        comparisonTable: {
          headers: ['Situation', 'Expected Behaviour'],
          rows: [
            ['Empty list', 'Head and tail are nullptr'],
            ['Inserting into an empty list', 'Both head and tail point to the new node'],
            ['Deleting from an empty list', 'Return failure; do not access a node'],
            ['Deleting the only node', 'Both head and tail become nullptr'],
            ['Inserting at position 1', 'New node becomes the head'],
            ['Inserting at position n + 1', 'New node becomes the tail'],
            ['Deleting the last node', 'Tail moves to the previous node'],
            ['Searching for a missing value', 'Return -1'],
            ['Updating an invalid position', 'Return failure'],
            ['Deleting an invalid position', 'Return failure']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: '1. Forgetting to update head',
        problem: 'Insertion or deletion at the beginning changes the first node.',
        correction: 'Always pass head by reference (Node*&) and update it on beginning insertion/deletion.'
      },
      {
        mistake: '2. Forgetting to update tail',
        problem: 'Insertion or deletion at the end may change the last node.',
        correction: 'Update tail whenever inserting into an empty list, inserting at position n + 1, deleting the only node, or deleting the last node.'
      },
      {
        mistake: '3. Incorrect pointer-update order',
        problem: 'A link may be lost if the remaining list is not preserved.',
        correction: 'Always point newNode->next = current->next before setting current->next = newNode.'
      },
      {
        mistake: '4. Deleting a node before reconnecting the list',
        problem: 'This can leave an invalid connection or lose access to the rest of the list.',
        correction: 'Save the node in temp, rewire head or current->next, and only then call delete temp.'
      },
      {
        mistake: '5. Using a deleted pointer',
        problem: 'Accessing a node after delete is unsafe and causes undefined behavior.',
        correction: 'Never dereference a pointer after delete; clear pointers like head and tail to nullptr.'
      },
      {
        mistake: '6. Ignoring an empty list',
        problem: 'Dereferencing head or tail when the list is empty crashes the program.',
        correction: 'Operations must check whether head is nullptr before accessing fields.'
      },
      {
        mistake: '7. Ignoring a single-node list',
        problem: 'Deleting the only node without resetting both head and tail leaves a dangling pointer.',
        correction: 'Deleting its only node must reset both head and tail pointers to nullptr.'
      },
      {
        mistake: '8. Incorrect position validation',
        problem: 'Insertion and deletion have different valid position ranges.',
        correction: 'Insertion allows 1 to n + 1; deletion and updating allow 1 to n.'
      },
      {
        mistake: '9. Confusing current and current->next',
        problem: 'Traversing one step too far or stopping one step too early.',
        correction: 'current points to the current node; current->next points to the following node.'
      },
      {
        mistake: '10. Forgetting memory cleanup',
        problem: 'Heap nodes remain allocated after the list is discarded.',
        correction: 'Dynamically allocated nodes must eventually be released (e.g., via clearList).'
      }
    ],
    dsaConnection: {
      explanation: 'These foundational singly linked list operations directly implement dynamic linear ADTs:\n• Stacks use insertAtBeginning (push) and deleteAtBeginning (pop), both in O(1) time.\n• Queues use insertAtEnd with tail (enqueue) and deleteAtBeginning (dequeue), both in O(1) time.\n• Chaining in hash tables and adjacency lists in graphs rely on traversal, search, insertion, and deletion of singly linked nodes.',
      codeExample: `// O(1) Queue enqueue/dequeue using head and tail
insertAtEnd(head, tail, value);   // enqueue: O(1)
deleteAtBeginning(head, tail);    // dequeue: O(1)`,
      structureUsage: [
        { structure: 'Stack (Linked-List Backed)', usage: 'insertAtBeginning = O(1) push; deleteAtBeginning = O(1) pop.' },
        { structure: 'Queue (Head + Tail)', usage: 'insertAtEnd = O(1) enqueue; deleteAtBeginning = O(1) dequeue.' },
        { structure: 'Hash Table Chaining', usage: 'Uses search, insertAtBeginning, and deleteAtPosition to resolve collisions.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'LL02-Q1',
        type: 'conceptual',
        question: 'A. Conceptual — 1. What is linked-list creation?',
        correctAnswer: 'Allocating memory for individual nodes, assigning data to each node, connecting them via next pointers, and maintaining head and tail.',
        explanation: 'Unlike arrays, nodes are allocated separately on the heap and joined through pointer links.'
      },
      {
        id: 'LL02-Q2',
        type: 'conceptual',
        question: 'A. Conceptual — 2. What is the purpose of the new operator?',
        correctAnswer: 'To dynamically allocate memory for a node on the heap during program execution.',
        explanation: 'new Node{value, nullptr} allocates one Node object at runtime and returns its memory address.'
      },
      {
        id: 'LL02-Q3',
        type: 'conceptual',
        question: 'A. Conceptual — 3. Explain how two nodes are connected.',
        correctAnswer: 'By storing the memory address of the second node inside the first node\'s next pointer.',
        explanation: 'For example, first->next = second; connects node first to node second.'
      },
      {
        id: 'LL02-Q4',
        type: 'conceptual',
        question: 'A. Conceptual — 4. What is traversal?',
        correctAnswer: 'Visiting every node in a linked list sequentially from head to nullptr.',
        explanation: 'Using Node* current = head; and advancing current = current->next until current == nullptr.'
      },
      {
        id: 'LL02-Q5',
        type: 'conceptual',
        question: 'A. Conceptual — 5. Why is searching in a singly linked list sequential?',
        correctAnswer: 'Because singly linked lists do not support direct index-based access; nodes are only reachable by following next pointers.',
        explanation: 'Each node only stores the address of the next node, so searching must inspect nodes one by one from head.'
      },
      {
        id: 'LL02-Q6',
        type: 'conceptual',
        question: 'A. Conceptual — 6. What is the difference between insertion at the beginning and insertion at the end?',
        correctAnswer: 'Insertion at the beginning places a node before head and updates head; insertion at the end places a node after tail (with next = nullptr) and updates tail.',
        explanation: 'Both take O(1) when head and tail are maintained; without tail, end insertion requires O(n) traversal.'
      },
      {
        id: 'LL02-Q7',
        type: 'conceptual',
        question: 'A. Conceptual — 7. Why is a tail pointer useful?',
        correctAnswer: 'It gives direct access to the last node, making insertion at the end O(1) instead of O(n).',
        explanation: 'Without tail, appending requires traversing the entire list from head to locate the last node.'
      },
      {
        id: 'LL02-Q8',
        type: 'conceptual',
        question: 'A. Conceptual — 8. Why does deletion at the end require traversal?',
        correctAnswer: 'Because in a singly linked list each node only points forward, so we must traverse from head to find the node immediately before tail.',
        explanation: 'We need the penultimate node (where current->next == tail) so we can set its next to nullptr and update tail to it.'
      },
      {
        id: 'LL02-Q9',
        type: 'conceptual',
        question: 'A. Conceptual — 9. What is the purpose of a temporary pointer during deletion?',
        correctAnswer: 'To hold the address of the target node so its neighbors can be reconnected before freeing it with delete.',
        explanation: 'Without saving temp, moving head or relinking current->next would lose the address needed to call delete.'
      },
      {
        id: 'LL02-Q10',
        type: 'conceptual',
        question: 'A. Conceptual — 10. Why must head and tail be updated when the only node is deleted?',
        correctAnswer: 'Because the list becomes empty, so both head and tail must be reset to nullptr to avoid dangling pointers.',
        explanation: 'If either remained pointing to the freed node, future operations would dereference invalid memory.'
      },
      {
        id: 'LL02-Q11',
        type: 'predict_output',
        question: 'B. Dry-Run — 11. Insert 5 at the beginning of 10 -> 20 -> 30.',
        correctAnswer: '5 -> 10 -> 20 -> 30 -> nullptr',
        explanation: 'newNode(5) points its next to 10 (old head), and head is updated to 5. tail remains at 30.'
      },
      {
        id: 'LL02-Q12',
        type: 'predict_output',
        question: 'B. Dry-Run — 12. Insert 40 at the end of 10 -> 20 -> 30.',
        correctAnswer: '10 -> 20 -> 30 -> 40 -> nullptr',
        explanation: 'tail->next (30->next) is set to 40, 40->next is nullptr, and tail is updated to 40.'
      },
      {
        id: 'LL02-Q13',
        type: 'predict_output',
        question: 'B. Dry-Run — 13. Insert 25 at position 3 in 10 -> 20 -> 30 -> 40.',
        correctAnswer: '10 -> 20 -> 25 -> 30 -> 40 -> nullptr',
        explanation: 'Position 2 (node 20) is located. newNode(25)->next is set to 30, and 20->next is updated to 25.'
      },
      {
        id: 'LL02-Q14',
        type: 'predict_output',
        question: 'B. Dry-Run — 14. Delete the first node from 5 -> 10 -> 20.',
        correctAnswer: '10 -> 20 -> nullptr',
        explanation: 'temp saves 5, head advances to 10, and delete temp frees 5.'
      },
      {
        id: 'LL02-Q15',
        type: 'predict_output',
        question: 'B. Dry-Run — 15. Delete the last node from 10 -> 20 -> 30 -> 40.',
        correctAnswer: '10 -> 20 -> 30 -> nullptr',
        explanation: 'current stops at 30 (where current->next == tail). Node 40 is deleted, tail = 30, and tail->next = nullptr.'
      },
      {
        id: 'LL02-Q16',
        type: 'predict_output',
        question: 'B. Dry-Run — 16. Delete position 2 from 10 -> 20 -> 30.',
        correctAnswer: '10 -> 30 -> nullptr',
        explanation: 'current stops at position 1 (node 10). temp saves 20, 10->next becomes 30, and delete temp frees 20.'
      },
      {
        id: 'LL02-Q17',
        type: 'predict_output',
        question: 'B. Dry-Run — 17. Update position 3 to 50 in 10 -> 20 -> 30 -> 40.',
        correctAnswer: '10 -> 20 -> 50 -> 40 -> nullptr',
        explanation: 'current advances 2 steps from head to position 3 (node 30) and overwrites current->data = 50.'
      },
      {
        id: 'LL02-Q18',
        type: 'predict_output',
        question: 'B. Dry-Run — 18. Find the length of 5 -> 10 -> 15 -> 20 -> 25.',
        correctAnswer: '5',
        explanation: 'Traversing from head to nullptr visits 5 nodes, incrementing count from 0 to 5.'
      },
      {
        id: 'LL02-Q19',
        type: 'coding',
        question: 'C. Programming — 19. Write a program to create a linked list containing five nodes.',
        codeSnippet: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = new Node{10, nullptr};
    Node* tail = head;
    for (int val : {20, 30, 40, 50}) {
        tail->next = new Node{val, nullptr};
        tail = tail->next;
    }
    while (head != nullptr) {
        Node* temp = head;
        cout << temp->data << " ";
        head = head->next;
        delete temp;
    }
    return 0;
}`,
        correctAnswer: 'Creates 5 linked nodes (10 -> 20 -> 30 -> 40 -> 50 -> nullptr) and cleans up all memory.',
        explanation: 'Allocates the first node, appends four more nodes updating tail->next and tail, prints them, and frees each node.'
      },
      {
        id: 'LL02-Q20',
        type: 'coding',
        question: 'C. Programming — 20. Write a function to display all nodes.',
        codeSnippet: `void display(Node* head) {
    Node* current = head;
    while (current != nullptr) {
        cout << current->data << " ";
        current = current->next;
    }
    cout << endl;
}`,
        correctAnswer: 'void display(Node* head)',
        explanation: 'Traverses from head while current != nullptr, printing current->data and advancing current = current->next.'
      },
      {
        id: 'LL02-Q21',
        type: 'coding',
        question: 'C. Programming — 21. Implement searching and return the first matching position.',
        codeSnippet: `int search(Node* head, int key) {
    Node* current = head;
    int position = 1;
    while (current != nullptr) {
        if (current->data == key) {
            return position;
        }
        current = current->next;
        position++;
    }
    return -1;
}`,
        correctAnswer: 'Returns 1-based position of the first matching node, or -1 if absent.',
        explanation: 'Returning immediately upon current->data == key guarantees the first occurrence is returned.'
      },
      {
        id: 'LL02-Q22',
        type: 'coding',
        question: 'C. Programming — 22. Implement insertion at the beginning and end.',
        codeSnippet: `void insertAtBeginning(Node*& head, Node*& tail, int value) {
    Node* newNode = new Node{value, head};
    head = newNode;
    if (tail == nullptr) {
        tail = newNode;
    }
}

void insertAtEnd(Node*& head, Node*& tail, int value) {
    Node* newNode = new Node{value, nullptr};
    if (head == nullptr) {
        head = newNode;
        tail = newNode;
        return;
    }
    tail->next = newNode;
    tail = newNode;
}`,
        correctAnswer: 'insertAtBeginning and insertAtEnd taking head and tail by reference.',
        explanation: 'Both run in O(1) time and handle the empty-list edge case.'
      },
      {
        id: 'LL02-Q23',
        type: 'coding',
        question: 'C. Programming — 23. Implement insertion at a given position.',
        codeSnippet: `bool insertAtPosition(Node*& head, Node*& tail, int value, int pos) {
    if (pos < 1) return false;
    if (pos == 1) {
        insertAtBeginning(head, tail, value);
        return true;
    }
    Node* current = head;
    for (int i = 1; i < pos - 1; i++) {
        if (current == nullptr) return false;
        current = current->next;
    }
    if (current == nullptr) return false;
    Node* newNode = new Node{value, current->next};
    current->next = newNode;
    if (newNode->next == nullptr) tail = newNode;
    return true;
}`,
        correctAnswer: 'insertAtPosition validating 1 <= pos <= n + 1.',
        explanation: 'Walks to pos - 1, links newNode->next = current->next before current->next = newNode, and updates tail if inserted at the end.'
      },
      {
        id: 'LL02-Q24',
        type: 'coding',
        question: 'C. Programming — 24. Implement deletion at the beginning and end.',
        codeSnippet: `bool deleteAtBeginning(Node*& head, Node*& tail) {
    if (head == nullptr) return false;
    Node* temp = head;
    head = head->next;
    if (head == nullptr) tail = nullptr;
    delete temp;
    return true;
}

bool deleteAtEnd(Node*& head, Node*& tail) {
    if (head == nullptr) return false;
    if (head == tail) {
        delete head;
        head = nullptr;
        tail = nullptr;
        return true;
    }
    Node* current = head;
    while (current->next != tail) current = current->next;
    delete tail;
    tail = current;
    tail->next = nullptr;
    return true;
}`,
        correctAnswer: 'deleteAtBeginning (O(1)) and deleteAtEnd (O(n)).',
        explanation: 'Both handle empty lists and single-node lists safely.'
      },
      {
        id: 'LL02-Q25',
        type: 'coding',
        question: 'C. Programming — 25. Implement deletion at a given position.',
        codeSnippet: `bool deleteAtPosition(Node*& head, Node*& tail, int pos) {
    if (pos < 1 || head == nullptr) return false;
    if (pos == 1) return deleteAtBeginning(head, tail);
    Node* current = head;
    for (int i = 1; i < pos - 1; i++) {
        if (current == nullptr) return false;
        current = current->next;
    }
    if (current == nullptr || current->next == nullptr) return false;
    Node* temp = current->next;
    current->next = temp->next;
    if (temp == tail) tail = current;
    delete temp;
    return true;
}`,
        correctAnswer: 'deleteAtPosition validating 1 <= pos <= n.',
        explanation: 'Handles pos == 1 via deleteAtBeginning, bypasses temp, updates tail if deleting the last node, and deletes temp.'
      },
      {
        id: 'LL02-Q26',
        type: 'coding',
        question: 'C. Programming — 26. Write a function to update the value at a given position.',
        codeSnippet: `bool updateAtPosition(Node* head, int pos, int newValue) {
    if (pos < 1) return false;
    Node* current = head;
    for (int i = 1; i < pos; i++) {
        if (current == nullptr) return false;
        current = current->next;
    }
    if (current == nullptr) return false;
    current->data = newValue;
    return true;
}`,
        correctAnswer: 'updateAtPosition traversing pos - 1 steps and updating current->data.',
        explanation: 'Returns false for invalid positions (< 1 or past the end) and true after updating.'
      },
      {
        id: 'LL02-Q27',
        type: 'coding',
        question: 'C. Programming — 27. Write a function to calculate the length without maintaining a separate counter.',
        codeSnippet: `int getLengthRecursive(Node* head) {
    if (head == nullptr) {
        return 0;
    }
    return 1 + getLengthRecursive(head->next);
}`,
        correctAnswer: 'Recursive length function: 0 if head == nullptr, else 1 + length(head->next).',
        explanation: 'Counts nodes via the call stack without declaring a local counter variable (O(n) time, O(n) call stack space).'
      },
      {
        id: 'LL02-Q28',
        type: 'coding',
        question: 'C. Programming — 28. Write a program that performs all basic linked-list operations through a menu.',
        codeSnippet: `#include <iostream>
using namespace std;

// Uses Node, display, getLength, search, insertAtBeginning, insertAtEnd,
// insertAtPosition, deleteAtBeginning, deleteAtEnd, deleteAtPosition,
// updateAtPosition, and clearList from Section 13 inside a do-while menu loop.
int main() {
    Node* head = nullptr;
    Node* tail = nullptr;
    int choice, val, pos;
    do {
        cout << "1.InsertBeg 2.InsertEnd 3.InsertPos 4.DelBeg 5.DelEnd "
             << "6.DelPos 7.Update 8.Search 9.Length 10.Display 0.Exit\\n";
        cin >> choice;
        // dispatch choice to corresponding function...
    } while (choice != 0);
    clearList(head, tail);
    return 0;
}`,
        correctAnswer: 'Menu-driven do-while loop dispatching each choice to the Section 13 functions and calling clearList on exit.',
        explanation: 'Combines all operations from Section 13 under a user-driven loop and ensures clearList(head, tail) frees all nodes before exit.'
      }
    ],
    quickRevision: {
      terms: [
        { term: '1-Based Position', remember: 'Head is position 1; tail is position n. Valid insert: 1..n+1; valid delete/update: 1..n.' },
        { term: 'Node*& (Reference to Pointer)', remember: 'Allows functions to modify caller\'s head and tail pointers directly.' },
        { term: 'Traversal (O(n))', remember: 'Use Node* current = head; while (current != nullptr) { ... current = current->next; }.' },
        { term: 'insertAtBeginning (O(1))', remember: 'newNode->next = head; head = newNode; update tail if list was empty.' },
        { term: 'insertAtEnd (O(1) with tail)', remember: 'tail->next = newNode; tail = newNode; (or O(n) if only head exists).' },
        { term: 'deleteAtBeginning (O(1))', remember: 'Save temp = head, advance head, reset tail = nullptr if empty, delete temp.' },
        { term: 'deleteAtEnd (O(n))', remember: 'Must traverse from head to find current->next == tail.' },
        { term: 'clearList', remember: 'Iteratively deletes every node from head and resets both head and tail to nullptr.' }
      ],
      rules: [
        'head and tail are passed by reference when an operation may change them.',
        'The insertion and deletion functions validate positions before modifying the list.',
        'Deleted nodes are released using delete.',
        'clearList() releases every remaining node; the list is empty after clearList().',
        'The O(1) insertion-at-end complexity depends on maintaining a valid tail pointer; deletion at the end still takes O(n) in a singly linked list.'
      ]
    },
    furtherLearning: {
      nextTopic: 'LL03 — Linked List Problem Solving',
      nextTopicId: 'LL03',
      references: [
        { title: 'GeeksforGeeks — Singly Linked List Tutorial', url: 'https://www.geeksforgeeks.org/dsa/singly-linked-list-tutorial/' },
        { title: 'GeeksforGeeks — Insertion in Linked List', url: 'https://www.geeksforgeeks.org/dsa/insertion-in-linked-list/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/LL02 - Singly Linked List Operations.pdf',
      filename: 'LL02 - Singly Linked List Operations.pdf'
    }
  },

  // =========================================================================
  // LL03: Linked List Problem Solving (15-Page PDF Content)
  // =========================================================================
  {
    id: 'LL03',
    category: 'core_dsa',
    moduleId: 'linked-lists',
    moduleName: 'Linked Lists',
    title: 'LL03 — Linked List Problem Solving',
    subtitle: 'Concepts Covered: LL-C15, LL-C16, LL-C17 • Pointer Manipulation Techniques',
    language: 'C++ (C++17 standard)',
    level: 'Intermediate',
    estimatedStudyTime: '50-75 mins',
    purpose: 'Master three core single-pass O(n) time, O(1) space pointer-manipulation patterns: iterative reversal with three pointers, finding the middle node with slow/fast pointers, and finding the nth node from the end with a fixed-gap two-pointer technique.',
    keyMotto: 'Linked-list problems are solved in O(n) time and O(1) auxiliary space by moving and rewiring pointers rather than computing array indices.',
    conceptTags: [
      'reverse_linked_list',
      'three_pointer_reversal',
      'slow_fast_pointers',
      'middle_of_linked_list',
      'nth_node_from_end',
      'two_pointers',
      'in_place_pointer_manipulation'
    ],
    prerequisiteTags: [
      'node_structure',
      'head_tail_nullptr',
      'singly_linked_list_traversal',
      'insertion_deletion'
    ],
    recommendedWhen: [
      'Solving classic interview problems on singly linked lists in a single pass',
      'Understanding why iterative reversal requires prev, current, and nextNode',
      'Distinguishing the first vs second middle node for even-length lists',
      'Finding the nth node from the end without counting total length first'
    ],
    learningObjectives: [
      'Reverse a singly linked list by changing its links.',
      'Find the middle node using the slow and fast pointer technique.',
      'Find the nth node from the end using two pointers.',
      'Understand how pointer movement solves linked-list problems efficiently.',
      'Analyse the time and auxiliary space complexity of these operations.'
    ],
    prerequisites: [
      'Node structure and data/link fields.',
      'Head pointer and null termination.',
      'Singly linked-list traversal.',
      'Basic insertion and deletion operations.',
      'Pointers and dynamic memory in C++.'
    ],
    introduction: {
      whatIsIt: 'A singly linked list contains nodes connected through pointers where each node stores data and the address of the next node (e.g., head -> 10 -> 20 -> 30 -> 40 -> nullptr). Because linked lists do not offer array-style index access, problem-solving techniques operate by changing or moving pointers (three-pointer reversal, slow/fast pointers, and fixed-gap two pointers) rather than accessing elements through indices.',
      whyNeeded: [
        'Reversing links in place processes elements in reverse order and prepares for advanced problems in O(1) extra space.',
        'Slow and fast pointers locate the middle node in a single traversal without counting length first.',
        'Two pointers separated by a fixed gap of n nodes locate the nth node from the end in one pass.'
      ],
      analogy: 'Think of two runners on a track: if one runs twice as fast as the other, the slower runner is halfway down the track when the faster runner finishes; and if one starts n steps ahead and both walk at the same pace, the trailing runner lands n steps from the finish line when the leader exits.'
    },
    sections: [
      {
        id: 'll03-prereq-node',
        title: '2. Prerequisite Knowledge — C++ Node Structure',
        content: `A singly linked list contains nodes connected through pointers. Each node stores data and the address of the next node.
Sample Singly Linked List:
head -> 10 -> 20 -> 30 -> 40 -> nullptr
The following techniques operate by changing or moving pointers rather than accessing elements through array indices.`,
        codeBlocks: [
          {
            caption: 'C++ Node Structure',
            code: `struct Node {
    int data;
    Node* next;
};`,
            explanation: 'Line 1: Defines a structure named Node. Line 2: Declares an integer field data to hold the node value. Line 3: Declares a pointer next pointing to the next Node. Line 4: Ends the Node definition.'
          }
        ]
      },
      {
        id: 'll-c15-reverse-list',
        title: '3. CONCEPT 1: LL-C15 — Reversing a Singly Linked List',
        content: `3. Introduction
Reversing a singly linked list means changing the direction of its links so that the last node becomes the first node and the first node becomes the last node.
Before Reversal: head -> 10 -> 20 -> 30 -> 40 -> nullptr
After Reversal:  head -> 40 -> 30 -> 20 -> 10 -> nullptr
The data inside the nodes does not change. Only the next pointers are modified.

3.1 Why Is Reversal Required?
Reversing a linked list is useful in:
• Processing elements in reverse order.
• Solving linked-list-based mathematical problems.
• Understanding pointer manipulation.
• Preparing for more advanced linked-list problems.

3.2 Iterative Reversal Using Three Pointers
The most common approach uses three pointers:
1. prev — points to the previous node.
2. current — points to the node currently being processed.
3. nextNode — temporarily stores the next node.
The prev pointer starts at nullptr because the original first node will become the last node after reversal.

Algorithm:
1. Initialise prev to nullptr.
2. Initialise current to head.
3. While current is not nullptr:
   • Store current->next in nextNode.
   • Change current->next to prev.
   • Move prev to current.
   • Move current to nextNode.
4. When traversal finishes, return prev as the new head.

3.3 Understanding the Pointer Changes (10 -> 20 -> 30 -> nullptr)
Initial state: prev = nullptr, current = 10
• Iteration 1: Save next node (20), make 10 point to nullptr, move prev to 10, move current to 20.
  After Iteration 1: nullptr <- 10  20 -> 30 -> nullptr (prev=10, current=20)
• Iteration 2: Save next node (30), make 20 point to 10, move prev to 20, move current to 30.
  After Iteration 2: nullptr <- 10 <- 20  30 -> nullptr (prev=20, current=30)
• Iteration 3: Save next node (nullptr), make 30 point to 20, move prev to 30, move current to nullptr.
  After Iteration 3: nullptr <- 10 <- 20 <- 30 (prev=30)
The loop ends because current is nullptr. The new head is prev, which points to node 30.

3.4 Updating the Head and Tail
If the linked list maintains both head and tail, update them after reversal. The original head becomes the new tail.

3.6 Important Edge Cases
• Empty list: If head is nullptr, the function returns nullptr.
• Single node: The list remains unchanged.
• Multiple nodes: All links are reversed.
• Two nodes: The second node becomes the head and the first becomes the tail.

Important: Always save current->next before changing the link. Otherwise, the remaining list may become inaccessible.`,
        codeBlocks: [
          {
            caption: '3.2 Initial Pointers',
            code: `Node* prev = nullptr;
Node* current = head;`,
            explanation: 'Line 1: Initializes prev to nullptr. Line 2: Initializes current to head.'
          },
          {
            caption: '3.2 Iterative Reverse Function',
            code: `Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* current = head;

    while (current != nullptr) {
        Node* nextNode = current->next;

        current->next = prev;

        prev = current;
        current = nextNode;
    }

    return prev;
}`,
            explanation: 'Line 1: Defines reverseList taking head and returning the new head pointer. Lines 2–3: Initialize prev to nullptr and current to head. Line 5: Iterates while current is not nullptr. Line 6: Saves the next node in nextNode before altering links. Line 8: Reverses the current node\'s next pointer to point to prev. Lines 10–11: Advances prev to current and current to nextNode. Line 14: Returns prev, which points to the new first node.'
          },
          {
            caption: '3.4 Reverse Updating Head and Tail',
            code: `void reverseList(Node*& head, Node*& tail) {
    Node* oldHead = head;

    Node* prev = nullptr;
    Node* current = head;

    while (current != nullptr) {
        Node* nextNode = current->next;
        current->next = prev;

        prev = current;
        current = nextNode;
    }

    head = prev;
    tail = oldHead;
}`,
            explanation: 'Line 1: Defines overloaded reverseList accepting head and tail by reference. Line 2: Saves the original head in oldHead. Lines 4–5: Initialize prev to nullptr and current to head. Lines 7–13: Reverse every link in the list. Line 15: Sets head to prev (the new first node). Line 16: Sets tail to oldHead (the new last node).'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(n)', 'Every node is visited once'],
            ['Auxiliary Space', 'O(1)', 'Only a fixed number of pointers are used']
          ]
        }
      },
      {
        id: 'll-c16-middle-node',
        title: '4. CONCEPT 2: LL-C16 — Finding the Middle Node',
        content: `4. Introduction
Finding the middle node means identifying the node located at the centre of a singly linked list.
For example: 10 -> 20 -> 30 -> 40 -> 50 -> nullptr -> The middle node is 30.
Finding the middle node is useful in:
• Dividing a linked list into two parts.
• Linked-list sorting algorithms.
• Solving problems that require access to the central element.

4.1 Finding the Middle Using the Slow and Fast Pointer Technique
A singly linked list does not provide direct access to its middle element. We can find it efficiently using two pointers:
• slow moves one node at a time.
• fast moves two nodes at a time.
Initially, both pointers point to the head. When fast reaches the end of the list, slow will be at the middle.

Algorithm:
1. Initialise both slow and fast to head.
2. Continue while fast and fast->next are not nullptr.
3. Move slow one step forward.
4. Move fast two steps forward.
5. When the loop ends, slow points to the middle node.

4.2 Dry Run
List: 10 -> 20 -> 30 -> 40 -> 50 -> nullptr. Initially: slow = 10, fast = 10.
Now fast->next is nullptr, so the loop stops. The slow pointer is at node 30. Therefore, the middle node is 30.

4.3 What Happens When the List Has an Even Number of Nodes?
Consider: 10 -> 20 -> 30 -> 40 -> nullptr. There are two central nodes: 20 and 30.
With while (fast != nullptr && fast->next != nullptr), the function returns 30, which is the second middle node.
This is an important convention to understand. Some problems may ask for the first middle node instead.
Finding the First Middle Node: To return the first middle node when the list has an even number of nodes, initialise fast one step ahead (Node* fast = head->next;). For this note, the main findMiddle() implementation returns the second middle node for even-length lists.

Important: The slow and fast pointer technique allows us to find the middle in one traversal without first calculating the complete list length.`,
        codeBlocks: [
          {
            caption: '4.1 Slow and Fast Initialization',
            code: `Node* slow = head;
Node* fast = head;`,
            explanation: 'Line 1: Sets slow to head. Line 2: Sets fast to head.'
          },
          {
            caption: '4.1 Find Middle Function (Second Middle for Even Length)',
            code: `Node* findMiddle(Node* head) {
    if (head == nullptr) {
        return nullptr;
    }

    Node* slow = head;
    Node* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }

    return slow;
}`,
            explanation: 'Line 1: Defines findMiddle taking head. Lines 2–4: Return nullptr if the list is empty. Lines 6–7: Initialize slow and fast to head. Line 9: Loops while both fast and fast->next are non-null. Line 10: Advances slow by one node. Line 11: Advances fast by two nodes. Line 14: Returns slow pointing to the middle node.'
          },
          {
            caption: '4.3 Loop Condition & Find First Middle Function',
            code: `while (fast != nullptr && fast->next != nullptr)

Node* findFirstMiddle(Node* head) {
    if (head == nullptr) {
        return nullptr;
    }

    Node* slow = head;
    Node* fast = head->next;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }

    return slow;
}`,
            explanation: 'while (fast != nullptr && fast->next != nullptr) stops as soon as fast or fast->next reaches nullptr. In findFirstMiddle, starting fast at head->next makes slow stop at the first middle node for even-length lists.'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Slow Pointer', 'Fast Pointer'],
          rows: [
            ['Initial', '10', '10'],
            ['1', '20', '30'],
            ['2', '30', '50']
          ]
        },
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(n)', 'The fast pointer travels through the list'],
            ['Auxiliary Space', 'O(1)', 'Only two pointers are used']
          ]
        }
      },
      {
        id: 'll-c17-nth-from-end',
        title: '5. CONCEPT 3: LL-C17 — Finding the Nth Node from the End',
        content: `5. Introduction
Finding the nth node from the end means identifying a node by counting backwards from the last node.
Example: 10 -> 20 -> 30 -> 40 -> 50 -> nullptr
Counting from the end: 50 = 1st, 40 = 2nd, 30 = 3rd, 20 = 4th, 10 = 5th.
Therefore, the 2nd node from the end is 40. We use a two-pointer technique to solve this problem efficiently.

5.1 Two-Pointer Technique
The technique uses:
• first — moves ahead by n nodes.
• second — starts at the head and follows first.
After moving first ahead by n nodes, move both pointers one step at a time. When first reaches the last node (and exits past it to nullptr), second points to the nth node from the end.
For this note, n is 1-based. Therefore, n = 1 means the last node.

Algorithm:
1. Check whether the list is empty or n is invalid.
2. Initialise first to head.
3. Move first ahead by n nodes.
4. If the list has fewer than n nodes, report an invalid position.
5. Initialise second to head.
6. Move both pointers one step at a time until first reaches the end (nullptr).
7. Return second.

5.2 Dry Run
Consider: 10 -> 20 -> 30 -> 40 -> 50 -> nullptr. Find the 2nd node from the end.
Step 1: Move first pointer ahead by 2 nodes -> first = 30, second = 10.
Step 2: Move both pointers together (see dry-run table). When first reaches nullptr, second points to 40. Therefore, the 2nd node from the end is 40.

5.3 Why Does This Technique Work?
The first pointer starts n nodes ahead of the second pointer. Both pointers move at the same speed. Therefore, the distance between them remains n nodes. When the first pointer reaches the end, the second pointer is exactly n positions behind it. This allows us to find the required node in one traversal without calculating the length of the list first.

5.5 Important Edge Cases
• Empty list: Return nullptr.
• n = 0 or negative n: Invalid position.
• n = 1: Return the last node.
• n equals list length: Return the head.
• n greater than list length: Return nullptr.
• Single-node list: The first node is also the first node from the end.`,
        codeBlocks: [
          {
            caption: '5.1 Nth Node From End Function',
            code: `Node* nthFromEnd(Node* head, int n) {
    if (head == nullptr || n <= 0) {
        return nullptr;
    }

    Node* first = head;

    for (int i = 0; i < n; i++) {
        if (first == nullptr) {
            return nullptr;
        }

        first = first->next;
    }

    Node* second = head;

    while (first != nullptr) {
        first = first->next;
        second = second->next;
    }

    return second;
}`,
            explanation: 'Line 1: Defines nthFromEnd taking head and integer n. Lines 2–4: Return nullptr if the list is empty or n <= 0. Line 6: Initializes first to head. Lines 8–14: Advance first by n steps, returning nullptr if the list ends early. Line 16: Initializes second to head. Lines 18–21: Move both first and second forward one step until first becomes nullptr. Line 23: Returns second pointing to the nth node from the end.'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'First Pointer', 'Second Pointer'],
          rows: [
            ['Initial gap', '30', '10'],
            ['1', '40', '20'],
            ['2', '50', '30'],
            ['3', 'nullptr', '40']
          ]
        },
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(n)', 'The pointers traverse the list'],
            ['Auxiliary Space', 'O(1)', 'Only two pointers are used']
          ]
        }
      },
      {
        id: 'll03-comparison-summary',
        title: '6. Comparison of the Three Techniques',
        content: 'All three techniques demonstrate how linked-list problems can be solved efficiently using pointer manipulation.',
        comparisonTable: {
          headers: ['Concept', 'Main Technique', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Reversing a linked list', 'Three pointers', 'O(n)', 'O(1)'],
            ['Finding the middle node', 'Slow and fast pointers', 'O(n)', 'O(1)'],
            ['Finding nth node from the end', 'Two pointers with a fixed gap', 'O(n)', 'O(1)']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Reversal 1: Changing current->next before saving the original next node',
        problem: 'Overwriting current->next immediately loses access to the rest of the list.',
        correction: 'Always save Node* nextNode = current->next; before setting current->next = prev;.'
      },
      {
        mistake: 'Reversal 2: Forgetting to move prev and current',
        problem: 'Leaving prev or current stationary causes an infinite loop or broken reversal.',
        correction: 'Advance prev = current; then current = nextNode; at the end of every iteration.'
      },
      {
        mistake: 'Reversal 3: Returning the original head instead of the new head',
        problem: 'After reversal, the original head is the tail pointing to nullptr.',
        correction: 'Return prev as the new head (and set tail = oldHead when maintaining tail).'
      },
      {
        mistake: 'Reversal 4: Forgetting to update the tail when maintaining both head and tail pointers',
        problem: 'tail still points to the new head instead of the original head.',
        correction: 'Save oldHead = head before reversal and assign tail = oldHead; afterward.'
      },
      {
        mistake: 'Reversal 5: Accidentally losing access to the remaining nodes',
        problem: 'Failing to store nextNode before link modification.',
        correction: 'Store nextNode first so traversal can continue down the original list.'
      },
      {
        mistake: 'Middle Node 1: Moving both pointers at the same speed',
        problem: 'Both pointers reach the end together instead of locating the middle.',
        correction: 'Move slow one step (slow->next) and fast two steps (fast->next->next).'
      },
      {
        mistake: 'Middle Node 2: Forgetting that the fast pointer moves two steps',
        problem: 'Moving fast by one step fails the 2:1 speed ratio.',
        correction: 'Advance fast = fast->next->next; each iteration.'
      },
      {
        mistake: 'Middle Node 3: Writing fast->next->next without checking whether fast and fast->next are valid',
        problem: 'Dereferencing nullptr when fast or fast->next is null crashes the program.',
        correction: 'Always guard the loop with while (fast != nullptr && fast->next != nullptr).'
      },
      {
        mistake: 'Middle Node 4: Not deciding which middle node to return for an even-length list',
        problem: 'Ambiguity between the first and second middle nodes.',
        correction: 'Initialize fast = head for the second middle, or fast = head->next for the first middle.'
      },
      {
        mistake: 'Middle Node 5: Forgetting to handle an empty list',
        problem: 'Initializing fast = head->next on an empty list dereferences nullptr.',
        correction: 'Check if (head == nullptr) return nullptr; upfront.'
      },
      {
        mistake: 'Nth From End 1: Treating n as zero-based instead of 1-based',
        problem: 'Off-by-one errors when n = 1 should return the last node.',
        correction: 'Advance first by n steps in [0, n), so n = 1 leaves second one node behind nullptr (at the last node).'
      },
      {
        mistake: 'Nth From End 2: Moving the first pointer fewer than n positions',
        problem: 'Incorrect pointer gap causes second to stop at the wrong node.',
        correction: 'Loop i from 0 while i < n so the gap is exactly n nodes.'
      },
      {
        mistake: 'Nth From End 3: Not checking whether n exceeds the list length',
        problem: 'Dereferencing first->next when first is already nullptr causes a crash.',
        correction: 'Inside the advance loop, check if (first == nullptr) return nullptr;.'
      },
      {
        mistake: 'Nth From End 4: Moving the second pointer before creating the required gap',
        problem: 'The gap of n nodes is never established.',
        correction: 'Only start moving second alongside first after first has completed all n advance steps.'
      },
      {
        mistake: 'Nth From End 5: Forgetting to handle an empty list (or n <= 0)',
        problem: 'Invalid inputs lead to null dereference or wrong output.',
        correction: 'Check if (head == nullptr || n <= 0) return nullptr; at the start.'
      }
    ],
    dsaConnection: {
      explanation: 'These three O(n) time, O(1) space pointer patterns are building blocks for higher-level linked-list algorithms:\n• findFirstMiddle splits a linked list into two balanced halves for Merge Sort on linked lists.\n• findMiddle + reverseList checks if a linked list is a palindrome in O(n) time and O(1) space.\n• nthFromEnd generalizes to removing the nth node from the end in a single traversal.',
      codeExample: `// Example: Checking Palindrome using LL-C16 (findFirstMiddle) + LL-C15 (reverseList)
Node* mid = findFirstMiddle(head);
Node* secondHalf = reverseList(mid->next);`,
      structureUsage: [
        { structure: 'Merge Sort on Linked Lists', usage: 'Uses findFirstMiddle (slow/fast) to split the list into halves without knowing its length.' },
        { structure: 'Palindrome Linked List', usage: 'Combines findMiddle and reverseList to compare the first and reversed second halves in O(1) space.' },
        { structure: 'Remove Nth Node From End', usage: 'Uses the fixed-gap two-pointer method (plus one extra step or dummy node) in one pass.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'LL03-Q1',
        type: 'conceptual',
        question: 'Basic Understanding — 1. What does reversing a singly linked list mean?',
        correctAnswer: 'Changing the direction of the next pointers so the last node becomes the first node and the first node becomes the last node.',
        explanation: 'Node data values do not move; only the next links are reversed.'
      },
      {
        id: 'LL03-Q2',
        type: 'conceptual',
        question: 'Basic Understanding — 2. Why are three pointers used in iterative reversal?',
        correctAnswer: 'prev tracks the already-reversed portion, current tracks the node being rewired, and nextNode saves the rest of the list before current->next is overwritten.',
        explanation: 'Without nextNode, changing current->next = prev would lose the reference to the next node.'
      },
      {
        id: 'LL03-Q3',
        type: 'conceptual',
        question: 'Basic Understanding — 3. What happens to the original head after reversal?',
        correctAnswer: 'It becomes the last node (new tail) of the reversed list, and its next pointer becomes nullptr.',
        explanation: 'In the first iteration, prev is nullptr, so the original head\'s next is set to nullptr.'
      },
      {
        id: 'LL03-Q4',
        type: 'conceptual',
        question: 'Basic Understanding — 4. What is the difference between the first and second middle nodes?',
        correctAnswer: 'In an even-length list of 2k nodes, the first middle is at position k and the second middle is at position k + 1.',
        explanation: 'For example, in 10 -> 20 -> 30 -> 40, 20 is the first middle (fast starts at head->next) and 30 is the second middle (fast starts at head).'
      },
      {
        id: 'LL03-Q5',
        type: 'conceptual',
        question: 'Basic Understanding — 5. Why does the fast pointer move two steps when finding the middle?',
        correctAnswer: 'Because moving at double speed means when fast reaches the end of the list, slow has travelled half as far and sits at the middle.',
        explanation: 'This achieves middle-node discovery in a single traversal with O(1) space.'
      },
      {
        id: 'LL03-Q6',
        type: 'coding',
        question: 'Intermediate Problem Solving — 6. Write a C++ function to reverse a singly linked list.',
        codeSnippet: `Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* current = head;
    while (current != nullptr) {
        Node* nextNode = current->next;
        current->next = prev;
        prev = current;
        current = nextNode;
    }
    return prev;
}`,
        correctAnswer: 'Node* reverseList(Node* head) returning prev.',
        explanation: 'Saves current->next in nextNode, sets current->next = prev, advances prev and current, and returns prev.'
      },
      {
        id: 'LL03-Q7',
        type: 'conceptual',
        question: 'Intermediate Problem Solving — 7. Find the middle node of a list containing six nodes. Which middle node does the standard implementation return?',
        correctAnswer: 'The 4th node (second middle node).',
        explanation: 'Starting both slow and fast at node 1: after step 1 (slow=2, fast=3), step 2 (slow=3, fast=5), step 3 (slow=4, fast=nullptr). Loop terminates and returns node 4.'
      },
      {
        id: 'LL03-Q8',
        type: 'conceptual',
        question: 'Intermediate Problem Solving — 8. Find the third node from the end of a list containing seven nodes.',
        correctAnswer: 'The 5th node from the beginning.',
        explanation: 'Counting from the end of 7 nodes: 7th=1st from end, 6th=2nd from end, 5th=3rd from end (position 7 - 3 + 1 = 5).'
      },
      {
        id: 'LL03-Q9',
        type: 'conceptual',
        question: 'Intermediate Problem Solving — 9. What should a function return when n is greater than the list length?',
        correctAnswer: 'nullptr.',
        explanation: 'When first reaches nullptr before completing all n advance steps, the position is invalid and nthFromEnd returns nullptr.'
      },
      {
        id: 'LL03-Q10',
        type: 'conceptual',
        question: 'Intermediate Problem Solving — 10. Explain why the two-pointer technique avoids calculating the list length first.',
        correctAnswer: 'Because maintaining a fixed gap of n nodes between first and second means when first hits nullptr, second is automatically at the nth node from the end in one pass.',
        explanation: 'Instead of two passes (one to count length L, one to walk L - n steps), both steps happen simultaneously while preserving the gap.'
      },
      {
        id: 'LL03-Q11',
        type: 'predict_output',
        question: 'Application-Based — 11. Reverse a list containing only one node.',
        correctAnswer: 'The list remains unchanged (same single node with next = nullptr).',
        explanation: 'In one iteration, nextNode = nullptr, current->next = nullptr, prev = current, current = nullptr, and prev (the original node) is returned.'
      },
      {
        id: 'LL03-Q12',
        type: 'predict_output',
        question: 'Application-Based — 12. Find the middle node of an empty linked list.',
        correctAnswer: 'nullptr.',
        explanation: 'if (head == nullptr) return nullptr; handles the empty list safely.'
      },
      {
        id: 'LL03-Q13',
        type: 'coding',
        question: 'Application-Based — 13. Find the first middle node of an even-length list.',
        codeSnippet: `Node* findFirstMiddle(Node* head) {
    if (head == nullptr) return nullptr;
    Node* slow = head;
    Node* fast = head->next;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
        correctAnswer: 'Initialize fast = head->next instead of head.',
        explanation: 'Starting fast one node ahead causes slow to stop at the first of the two central nodes when the list has even length.'
      },
      {
        id: 'LL03-Q14',
        type: 'coding',
        question: 'Application-Based — 14. Modify the reversal function to maintain both head and tail pointers.',
        codeSnippet: `void reverseList(Node*& head, Node*& tail) {
    Node* oldHead = head;
    Node* prev = nullptr;
    Node* current = head;
    while (current != nullptr) {
        Node* nextNode = current->next;
        current->next = prev;
        prev = current;
        current = nextNode;
    }
    head = prev;
    tail = oldHead;
}`,
        correctAnswer: 'Pass head and tail by reference (Node*&), save oldHead = head, then set head = prev and tail = oldHead.',
        explanation: 'Because the original head becomes the new tail after reversing links, saving oldHead updates tail accurately in O(1).'
      },
      {
        id: 'LL03-Q15',
        type: 'conceptual',
        question: 'Application-Based — 15. Explain the pointer gap maintained while finding the nth node from the end.',
        correctAnswer: 'first is moved n nodes ahead of second; moving both together by 1 node preserves an exact distance of n nodes between them until first hits nullptr.',
        explanation: 'When first is at nullptr (one past the last node), second is exactly n nodes before nullptr, which is the nth node from the end.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Three-Pointer Reversal', remember: 'prev = nullptr, current = head, nextNode = current->next; rewire current->next = prev.' },
        { term: 'Slow & Fast Pointers', remember: 'slow += 1 step, fast += 2 steps; loop while fast && fast->next.' },
        { term: 'Second vs First Middle', remember: 'fast = head gives second middle; fast = head->next gives first middle (for even length).' },
        { term: 'Fixed-Gap Two Pointers', remember: 'Advance first by n nodes, then move first and second together until first == nullptr.' }
      ],
      rules: [
        'Reversing a linked list changes links, not the stored data.',
        'Always save the next node before changing a link during reversal.',
        'The slow pointer moves one step while the fast pointer moves two steps.',
        'The common middle-node implementation returns the second middle for an even-sized list.',
        'The nth-node-from-end technique maintains a gap of n nodes between two pointers.',
        'The first node from the end is the last node.',
        'All three techniques can be implemented with O(1) auxiliary space.',
        'Handle empty lists and invalid positions before accessing node pointers.'
      ]
    },
    furtherLearning: {
      nextTopic: 'LL04 — Doubly and Circular Linked Lists',
      nextTopicId: 'LL04',
      references: [
        { title: 'GeeksforGeeks — Reverse a Linked List', url: 'https://www.geeksforgeeks.org/dsa/reverse-a-linked-list/' },
        { title: 'GeeksforGeeks — Middle of a Linked List', url: 'https://www.geeksforgeeks.org/dsa/write-a-c-function-to-print-the-middle-of-the-linked-list/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/LL03 - Linked List Problem Solving.pdf',
      filename: 'LL03 - Linked List Problem Solving.pdf'
    }
  },

  // =========================================================================
  // LL04: Doubly and Circular Linked Lists (20-Page PDF Content)
  // =========================================================================
  {
    id: 'LL04',
    category: 'core_dsa',
    moduleId: 'linked-lists',
    moduleName: 'Linked Lists',
    title: 'LL04 — Doubly and Circular Linked Lists',
    subtitle: 'Concepts Covered: LL-C18, LL-C19, LL-C20, LL-C21 • Bidirectional & Cyclic Lists',
    language: 'C++ (C++17 standard)',
    level: 'Intermediate',
    estimatedStudyTime: '60-80 mins',
    purpose: 'Understand the structure, forward/backward traversal, and O(1) insertions/deletions of doubly linked lists (LL-C18, LL-C19), the structure, tail->next == head invariant, do-while traversal, and operations of singly circular linked lists (LL-C20, LL-C21), and how singly, doubly, and circular lists compare.',
    keyMotto: 'Doubly linked lists maintain both prev and next for O(1) bidirectional navigation and known-node deletion, while circular linked lists connect tail->next back to head and stop traversal when returning to head.',
    conceptTags: [
      'doubly_linked_list',
      'prev_and_next_pointers',
      'bidirectional_traversal',
      'o1_delete_known_node',
      'circular_linked_list',
      'tail_next_equals_head',
      'do_while_traversal'
    ],
    prerequisiteTags: [
      'linked_list_intro',
      'node_structure',
      'head_tail_nullptr',
      'singly_linked_list_operations'
    ],
    recommendedWhen: [
      'Implementing bidirectional traversal and O(1) end deletion with doubly linked lists',
      'Updating both prev and next links without breaking invariants',
      'Implementing circular linked lists without nullptr termination',
      'Choosing between singly, doubly, and circular linked lists'
    ],
    learningObjectives: [
      'Understand the structure of a doubly linked list.',
      'Perform insertion and deletion operations in a doubly linked list.',
      'Understand the structure and properties of a circular linked list.',
      'Traverse and perform basic operations on circular linked lists.',
      'Compare singly, doubly, and circular linked lists.'
    ],
    prerequisites: [
      'Basic linked-list concepts.',
      'Node structure and pointers.',
      'Head and tail pointers.',
      'Singly linked-list traversal.',
      'Insertion and deletion in singly linked lists.'
    ],
    introduction: {
      whatIsIt: 'Doubly linked lists extend each node with a prev pointer alongside data and next so traversal, insertion, and deletion can move in both directions (enabling O(1) deletion at the end and O(1) deletion of any known node). Circular linked lists connect the last node\'s next pointer back to the first node (tail->next = head) instead of nullptr, forming a continuous cycle.',
      whyNeeded: [
        'Singly linked lists cannot traverse backward or delete the tail in O(1) time without searching for the previous node.',
        'Doubly linked lists allow O(1) insertion after a known node and O(1) deletion of the tail or any known node.',
        'Circular linked lists eliminate nullptr end checks and naturally model cyclic workflows like round-robin CPU scheduling and repeating playlists.'
      ],
      analogy: 'A doubly linked list is like a two-way street where every house holds the address of both its previous and next neighbors; a circular linked list is like a roundabout where driving past the last house takes you directly back to the first house.'
    },
    sections: [
      {
        id: 'll-c18-doubly-structure',
        title: '3. CONCEPT 1: LL-C18 — Doubly Linked-List Structure',
        content: `3. Introduction to Doubly Linked Lists
A doubly linked list is a linked list in which each node contains three parts:
1. Data — stores the value.
2. Previous pointer (prev) — stores the address of the previous node.
3. Next pointer (next) — stores the address of the next node.

Unlike a singly linked list, a doubly linked list supports traversal in both forward and backward directions.

Example (Doubly Linked List Example):
nullptr <- 10 <-> 20 <-> 30 -> nullptr   (head at 10, tail at 30)
• The first node's prev points to nullptr.
• The last node's next points to nullptr.
• Each middle node maintains links to both its previous and next nodes.

3.1 Creating a Doubly Linked-List Node
Each newly created node initially has both prev and next pointers set to nullptr.

3.2 Connecting Nodes
For three nodes containing 10, 20, and 30, link first->next = second, second->prev = first, second->next = third, and third->prev = second.
Resulting structure: nullptr <- 10 <-> 20 <-> 30 -> nullptr

3.3 Forward and Backward Traversal
A doubly linked list supports two directions of traversal:
• Forward traversal: Start at head and follow next.
• Backward traversal: Start at tail and follow prev.

3.4 Advantages
• Supports forward and backward traversal.
• Deletion of a known node can be performed without searching for its previous node.
• Insertion before or after a known node is convenient.

3.5 Disadvantages
• Requires extra memory for the prev pointer.
• Pointer manipulation is more complex.
• Incorrect link updates can break the list.`,
        codeBlocks: [
          {
            caption: '3. Doubly Linked List Node',
            code: `struct Node {
    int data;
    Node* prev;
    Node* next;
};`,
            explanation: 'Line 1: Defines a structure named Node. Line 2: Declares an integer field data. Line 3: Declares prev pointing to the preceding node. Line 4: Declares next pointing to the following node. Line 5: Closes the structure definition.'
          },
          {
            caption: '3.1 Create Doubly Node',
            code: `Node* createNode(int value) {
    Node* newNode = new Node;

    newNode->data = value;
    newNode->prev = nullptr;
    newNode->next = nullptr;

    return newNode;
}`,
            explanation: 'Line 1: Defines createNode accepting an integer value. Line 2: Dynamically allocates a new Node. Line 4: Assigns value to newNode->data. Lines 5–6: Initialize both prev and next to nullptr. Line 8: Returns the pointer to the newly created node.'
          },
          {
            caption: '3.2 Connect Three Doubly Nodes',
            code: `Node* first = createNode(10);
Node* second = createNode(20);
Node* third = createNode(30);

first->next = second;
second->prev = first;

second->next = third;
third->prev = second;`,
            explanation: 'Lines 1–3: Create three nodes holding 10, 20, and 30. Lines 5–6: Link first->next to second and second->prev to first. Lines 8–9: Link second->next to third and third->prev to second.'
          },
          {
            caption: '3.3 Display Forward & Display Backward',
            code: `void displayForward(Node* head) {
    Node* temp = head;

    while (temp != nullptr) {
        cout << temp->data << " ";
        temp = temp->next;
    }
}

void displayBackward(Node* tail) {
    Node* temp = tail;

    while (temp != nullptr) {
        cout << temp->data << " ";
        temp = temp->prev;
    }
}`,
            expectedOutput: 'Forward output: 10 20 30\nBackward output: 30 20 10',
            explanation: 'displayForward starts temp at head and advances via temp->next while temp is not nullptr. displayBackward starts temp at tail and steps backward via temp->prev until nullptr.'
          }
        ]
      },
      {
        id: 'll-c19-doubly-ops',
        title: '4. CONCEPT 2: LL-C19 — Doubly Linked-List Insertion and Deletion',
        content: `4. Introduction
Insertion means adding a new node to the doubly linked list. Deletion means removing an existing node while maintaining correct previous and next links. Since each node has two links, both directions must be updated correctly.
We maintain two pointers: head (first node) and tail (last node).

4.1 Insertion at the Beginning (Time Complexity: O(1))
1. Create a new node.
2. Set its next pointer to the current head.
3. If the list is not empty, update the old head's prev.
4. Otherwise, update the tail.
5. Make the new node the head.
Example: Before: 10 <-> 20 <-> 30 -> Insert 5 -> 5 <-> 10 <-> 20 <-> 30

4.2 Insertion at the End (Time Complexity: O(1), because the tail pointer is maintained)
1. Create a new node.
2. Set its prev pointer to the current tail.
3. If the list is not empty, connect the old tail to the new node.
4. Otherwise, update the head.
5. Make the new node the tail.
Example: Before: 10 <-> 20 <-> 30 -> Insert 40 -> 10 <-> 20 <-> 30 <-> 40

4.3 Insertion After a Given Node (Time Complexity: O(1) when position node is already known; searching first takes O(n))
Suppose we want to insert 25 after the node containing 20:
Before: 10 <-> 20 <-> 30 -> After: 10 <-> 20 <-> 25 <-> 30
Algorithm:
1. Check whether the given node exists.
2. Create a new node.
3. Connect the new node's prev to the given node.
4. Connect its next to the given node's next node.
5. Update the next node's prev, if it exists.
6. Update the given node's next.
7. If insertion happens after the tail, update the tail.

4.4 Deletion at the Beginning (Time Complexity: O(1))
1. Check whether the list is empty.
2. Store the current head in a temporary pointer.
3. Move head to the next node.
4. If the new head exists, set its prev to nullptr.
5. Otherwise, set tail to nullptr.
6. Delete the old first node.

4.5 Deletion at the End (Time Complexity: O(1))
1. Check whether the list is empty.
2. Store the current tail in a temporary pointer.
3. Move tail to the previous node.
4. If the new tail exists, set its next to nullptr.
5. Otherwise, set head to nullptr.
6. Delete the old last node.

4.6 Deletion of a Given Node (Time Complexity: O(1) when target node is already known; searching first takes O(n))
1. Check whether the node exists.
2. Connect its previous node to its next node.
3. Connect its next node to its previous node.
4. Update head or tail when necessary.
5. Delete the target node.

Important: In a doubly linked list, both forward and backward connections must remain correct after every insertion and deletion.`,
        codeBlocks: [
          {
            caption: '4. Doubly Node Structure & 4.1 Doubly Insert Beginning',
            code: `struct Node {
    int data;
    Node* prev;
    Node* next;
};

void insertBeginning(Node*& head, Node*& tail, int value) {
    Node* newNode = createNode(value);

    newNode->next = head;

    if (head != nullptr) {
        head->prev = newNode;
    } else {
        tail = newNode;
    }

    head = newNode;
}`,
            explanation: 'Defines Node with data, prev, and next. insertBeginning allocates newNode, points newNode->next to head, updates head->prev if non-empty else tail = newNode, and updates head to newNode.'
          },
          {
            caption: '4.2 Doubly Insert End',
            code: `void insertEnd(Node*& head, Node*& tail, int value) {
    Node* newNode = createNode(value);

    newNode->prev = tail;

    if (tail != nullptr) {
        tail->next = newNode;
    } else {
        head = newNode;
    }

    tail = newNode;
}`,
            explanation: 'Line 1: Defines insertEnd taking head, tail, and value. Line 2: Creates newNode with value. Line 4: Points newNode->prev to the current tail. Lines 6–10: If tail is not null, sets tail->next = newNode; else sets head = newNode. Line 12: Updates tail to newNode.'
          },
          {
            caption: '4.3 Doubly Insert After',
            code: `void insertAfter(Node*& tail, Node* position, int value) {
    if (position == nullptr) {
        return;
    }

    Node* newNode = createNode(value);

    newNode->prev = position;
    newNode->next = position->next;

    if (position->next != nullptr) {
        position->next->prev = newNode;
    } else {
        tail = newNode;
    }

    position->next = newNode;
}`,
            explanation: 'Line 1: Defines insertAfter taking tail by reference, position node, and value. Lines 2–4: Return immediately if position is nullptr. Line 6: Allocates newNode with value. Lines 8–9: Set newNode->prev = position and newNode->next = position->next. Lines 11–15: If a next node exists, update its prev to newNode; otherwise update tail to newNode. Line 17: Link position->next to newNode.'
          },
          {
            caption: '4.4 Doubly Delete Beginning',
            code: `void deleteBeginning(Node*& head, Node*& tail) {
    if (head == nullptr) {
        return;
    }

    Node* temp = head;
    head = head->next;

    if (head != nullptr) {
        head->prev = nullptr;
    } else {
        tail = nullptr;
    }

    delete temp;
}`,
            explanation: 'Line 1: Defines deleteBeginning with reference pointers head and tail. Lines 2–4: Return if the list is empty. Lines 6–7: Save head in temp and advance head to head->next. Lines 9–13: If head is not null, clear head->prev; otherwise set tail to nullptr. Line 15: Delete temp to release memory.'
          },
          {
            caption: '4.5 Doubly Delete End',
            code: `void deleteEnd(Node*& head, Node*& tail) {
    if (tail == nullptr) {
        return;
    }

    Node* temp = tail;
    tail = tail->prev;

    if (tail != nullptr) {
        tail->next = nullptr;
    } else {
        head = nullptr;
    }

    delete temp;
}`,
            explanation: 'Line 1: Defines deleteEnd taking head and tail by reference. Lines 2–4: Return if tail is nullptr. Lines 6–7: Save tail in temp and move tail to tail->prev. Lines 9–13: If tail is not null, set tail->next = nullptr; else set head = nullptr. Line 15: Delete temp.'
          },
          {
            caption: '4.6 Doubly Delete Given Node',
            code: `void deleteNode(Node*& head, Node*& tail, Node* target) {
    if (target == nullptr) {
        return;
    }

    if (target->prev != nullptr) {
        target->prev->next = target->next;
    } else {
        head = target->next;
    }

    if (target->next != nullptr) {
        target->next->prev = target->prev;
    } else {
        tail = target->prev;
    }

    delete target;
}`,
            explanation: 'Line 1: Defines deleteNode taking head, tail, and pointer target. Lines 2–4: Return if target is nullptr. Lines 6–10: Link target->prev->next to target->next, or update head if target was first. Lines 12–16: Link target->next->prev to target->prev, or update tail if target was last. Line 18: Delete target.'
          }
        ],
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Insertion at beginning', 'O(1)'],
            ['Insertion at end', 'O(1)'],
            ['Insertion after known node', 'O(1)'],
            ['Deletion at beginning', 'O(1)'],
            ['Deletion at end', 'O(1)'],
            ['Deletion of known node', 'O(1)'],
            ['Searching for a node', 'O(n)'],
            ['Traversal', 'O(n)']
          ]
        }
      },
      {
        id: 'll-c20-circular-structure',
        title: '5. CONCEPT 3: LL-C20 — Circular Linked-List Structure',
        content: `5. Introduction to Circular Linked Lists
A circular linked list is a linked list in which the last node connects back to the first node instead of pointing to nullptr. Therefore, the list forms a circle.

Singly Circular Linked List:
+-----------------------+
|                       |
v                       |
10 -> 20 -> 30 -> 40 ---+
^
head

• Each node contains data and a next pointer.
• The last node's next points to the head.
• There is no nullptr at the end of the list.

5.1 Difference Between Singly and Circular Linked Lists
Singly linked list:   10 -> 20 -> 30 -> nullptr
Circular linked list: 10 -> 20 -> 30 (next of 30 points back to 10)
The main difference is the connection between the last node and the first node.

5.2 Creating a Circular Linked List
1. Create the first node.
2. Set head to the new node.
3. Make the node point to itself.
For a single-node circular list: 10 points back to 10.

5.3 Maintaining Head and Tail
For easier insertion and deletion, we can maintain both head and tail.
The circular-list condition (invariant) is: tail->next = head;
The tail's next pointer always connects to the head.

5.4 Advantages
• Traversal can continue from the last node back to the first.
• Useful for cyclic and repeated processing.
• Suitable for round-robin scheduling.
• No need to restart traversal from the beginning after reaching the last node.

5.5 Applications
• Round-robin CPU scheduling.
• Multiplayer turn management.
• Circular queues.
• Repeated task scheduling.
• Music playlists that repeat continuously.`,
        codeBlocks: [
          {
            caption: '5. Circular Node Structure',
            code: `struct Node {
    int data;
    Node* next;
};`,
            explanation: 'Lines 1–4: Define Node with an integer data and a next pointer.'
          },
          {
            caption: '5.2 Create Circular List',
            code: `Node* createCircularList(int value) {
    Node* newNode = new Node;

    newNode->data = value;
    newNode->next = newNode;

    return newNode;
}`,
            explanation: 'Line 1: Defines createCircularList accepting value. Line 2: Allocates a new Node. Line 4: Stores value in newNode->data. Line 5: Sets newNode->next = newNode to form a self-loop. Line 7: Returns newNode.'
          },
          {
            caption: '5.3 Circular Invariant',
            code: `tail->next = head;`,
            explanation: 'Line 1: Keeps the tail node\'s next pointer linked back to head.'
          }
        ]
      },
      {
        id: 'll-c21-circular-ops',
        title: '6. CONCEPT 4: LL-C21 — Circular Linked-List Traversal and Operations',
        content: `6. Traversal in a Circular Linked List
In a normal singly linked list, traversal stops when the pointer becomes nullptr. In a circular linked list, the last node points back to the head. Therefore, checking only for nullptr will not stop traversal. We must stop when we return to the starting node.

Algorithm:
1. Check whether the list is empty.
2. Start a temporary pointer at head.
3. Process the current node.
4. Move to the next node.
5. Stop when the temporary pointer returns to head.

A do-while loop is useful because it processes the starting node before checking whether traversal has returned to head.

6.1 Insertion at the Beginning (Time Complexity: O(1), when head and tail are maintained)
1. Create a new node.
2. If the list is empty, make the node point to itself.
3. Otherwise, make the new node point to head.
4. Connect tail to the new head.
5. Update head.

6.2 Insertion at the End (Time Complexity: O(1))
1. Create a new node.
2. If the list is empty, make it point to itself and update head and tail.
3. Otherwise, connect the current tail to the new node.
4. Make the new node point to head.
5. Update tail.

6.3 Deletion at the Beginning (Time Complexity: O(1))
1. Check whether the list is empty.
2. If only one node exists, delete it and set head and tail to nullptr.
3. Otherwise, store the current head.
4. Move head to the next node.
5. Update tail's next pointer to the new head.
6. Delete the old head.

6.4 Deletion at the End (Time Complexity: O(n), because we must find the node before tail)
1. Check whether the list is empty.
2. If only one node exists, delete it and set head and tail to nullptr.
3. Otherwise, traverse to the node immediately before tail.
4. Make that node the new tail.
5. Connect the new tail to head.
6. Delete the old tail.

6.5 Complexity Summary
These complexities assume both head and tail pointers are maintained.

Important: Always maintain the condition tail->next == head after circular-list operations.`,
        codeBlocks: [
          {
            caption: '6. Display Circular List',
            code: `void displayCircular(Node* head) {
    if (head == nullptr) {
        return;
    }

    Node* temp = head;

    do {
        cout << temp->data << " ";
        temp = temp->next;
    } while (temp != head);
}`,
            expectedOutput: '10 20 30',
            explanation: 'Line 1: Defines displayCircular taking head. Lines 2–4: Return immediately if head is nullptr. Line 6: Initializes temp to head. Lines 8–11: Print temp->data and advance temp = temp->next in a do-while loop until temp == head. (Example: 10 -> 20 -> 30 -> back to 10 -> Output: 10 20 30.)'
          },
          {
            caption: '6.1 Circular Insert Beginning',
            code: `void insertBeginningCircular(Node*& head, Node*& tail, int value) {
    Node* newNode = new Node;

    newNode->data = value;

    if (head == nullptr) {
        head = tail = newNode;
        newNode->next = newNode;
        return;
    }

    newNode->next = head;
    head = newNode;
    tail->next = head;
}`,
            explanation: 'Line 1: Defines insertBeginningCircular with reference head, tail, and value. Lines 2–4: Allocate newNode and store value. Lines 6–10: For an empty list, set head and tail to newNode, point newNode->next to itself, and return. Lines 12–14: Link newNode->next to head, update head = newNode, and set tail->next = head.'
          },
          {
            caption: '6.2 Circular Insert End',
            code: `void insertEndCircular(Node*& head, Node*& tail, int value) {
    Node* newNode = new Node;

    newNode->data = value;

    if (head == nullptr) {
        head = tail = newNode;
        newNode->next = newNode;
        return;
    }

    tail->next = newNode;
    newNode->next = head;
    tail = newNode;
}`,
            explanation: 'Line 1: Defines insertEndCircular taking head, tail, and value. Lines 2–4: Allocate newNode and store value. Lines 6–10: Handle an empty list by setting head = tail = newNode, pointing newNode->next to itself, and returning. Lines 12–14: Connect tail->next = newNode, set newNode->next = head, and update tail = newNode.'
          },
          {
            caption: '6.3 Circular Delete Beginning',
            code: `void deleteBeginningCircular(Node*& head, Node*& tail) {
    if (head == nullptr) {
        return;
    }

    Node* temp = head;

    if (head == tail) {
        head = tail = nullptr;
        delete temp;
        return;
    }

    head = head->next;
    tail->next = head;

    delete temp;
}`,
            explanation: 'Line 1: Defines deleteBeginningCircular with reference head and tail. Lines 2–4: Return if the list is empty. Line 6: Save head in temp. Lines 8–12: If there is only one node (head == tail), reset both pointers to nullptr, delete temp, and return. Lines 14–15: Advance head = head->next and update tail->next = head. Line 17: Delete temp.'
          },
          {
            caption: '6.4 Circular Delete End',
            code: `void deleteEndCircular(Node*& head, Node*& tail) {
    if (head == nullptr) {
        return;
    }

    if (head == tail) {
        delete head;
        head = tail = nullptr;
        return;
    }

    Node* temp = head;

    while (temp->next != tail) {
        temp = temp->next;
    }

    delete tail;

    tail = temp;
    tail->next = head;
}`,
            explanation: 'Line 1: Defines deleteEndCircular taking head and tail by reference. Lines 2–4: Return if the list is empty. Lines 6–10: If head == tail, delete head, set both pointers to nullptr, and return. Lines 12–16: Start temp at head and advance until temp->next == tail. Line 18: Delete the old tail. Lines 20–21: Update tail = temp and set tail->next = head.'
          }
        ],
        comparisonTable: {
          headers: ['Operation', 'Time Complexity'],
          rows: [
            ['Traversal', 'O(n)'],
            ['Insertion at beginning', 'O(1)'],
            ['Insertion at end', 'O(1)'],
            ['Deletion at beginning', 'O(1)'],
            ['Deletion at end', 'O(n)'],
            ['Searching', 'O(n)']
          ]
        }
      },
      {
        id: 'll04-comparison',
        title: '7. Comparison of Linked-List Types',
        content: 'Note: Circular linked lists can also be doubly linked. The circular form described in this note is the singly circular linked list.',
        comparisonTable: {
          headers: ['Feature', 'Singly Linked List', 'Doubly Linked List', 'Circular Linked List'],
          rows: [
            ['Pointers per node', '1', '2', '1 in singly circular form'],
            ['Forward traversal', 'Yes', 'Yes', 'Yes'],
            ['Backward traversal', 'No', 'Yes', 'No in singly circular form'],
            ['Last node points to', 'nullptr', 'nullptr', 'Head'],
            ['Extra pointer memory', 'Low', 'Higher', 'Low'],
            ['Reverse traversal', 'Not directly supported', 'Supported', 'Not directly supported in singly circular form']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Doubly 1: Updating next without updating prev',
        problem: 'Backward links become stale or point to removed/wrong nodes.',
        correction: 'Update both prev and next links in every doubly linked list insertion and deletion.'
      },
      {
        mistake: 'Doubly 2: Forgetting to update head after deleting the first node',
        problem: 'head continues pointing to deleted memory.',
        correction: 'Advance head = head->next and set head->prev = nullptr (if non-empty).'
      },
      {
        mistake: 'Doubly 3: Forgetting to update tail after deleting the last node',
        problem: 'tail continues pointing to deleted memory.',
        correction: 'Move tail = tail->prev and set tail->next = nullptr (if non-empty).'
      },
      {
        mistake: 'Doubly 4: Not handling a list containing only one node',
        problem: 'Deleting the sole node leaves head or tail dangling.',
        correction: 'If head or tail becomes nullptr after moving, set the other pointer to nullptr too.'
      },
      {
        mistake: 'Doubly 5: Deleting a node before reconnecting its neighbours',
        problem: 'Reading target->prev or target->next after delete target causes undefined behavior.',
        correction: 'Reconnect target->prev and target->next (and update head/tail if needed) before delete target.'
      },
      {
        mistake: 'Doubly 6: Using a node pointer after deleting that node',
        problem: 'Dangling-pointer access causes crashes or memory corruption.',
        correction: 'Avoid accessing any member of temp or target after calling delete.'
      },
      {
        mistake: 'Circular 1: Using temp != nullptr as the only traversal condition',
        problem: 'No node in a circular list points to nullptr, causing an infinite loop.',
        correction: 'Use a do-while loop with temp != head after guarding if (head == nullptr) return;.'
      },
      {
        mistake: 'Circular 2: Forgetting to connect tail back to head',
        problem: 'Breaks the circular invariant after inserting or deleting at either end.',
        correction: 'Always maintain tail->next = head after circular-list operations.'
      },
      {
        mistake: 'Circular 3: Not handling the single-node case',
        problem: 'Deleting the only node leaves head and tail pointing to freed memory in a self-loop.',
        correction: 'Check if (head == tail), delete the node, and set head = tail = nullptr.'
      },
      {
        mistake: 'Circular 4: Forgetting to update tail after deletion',
        problem: 'tail points to deleted memory or an outdated node.',
        correction: 'In deleteEndCircular, traverse to temp->next == tail, delete tail, set tail = temp, and tail->next = head.'
      },
      {
        mistake: 'Circular 5: Creating an incorrect circular connection',
        problem: 'Connecting a single node to nullptr instead of itself (newNode->next = newNode).',
        correction: 'When inserting into an empty circular list, set newNode->next = newNode.'
      },
      {
        mistake: 'Circular 6: Accidentally creating an infinite traversal loop',
        problem: 'Loop condition never terminates when tail->next does not reach head or loop checks nullptr.',
        correction: 'Stop when temp returns to head.'
      }
    ],
    dsaConnection: {
      explanation: 'Doubly and circular linked lists power core system and algorithmic structures:\n• Doubly linked lists back std::list, browser back/forward history, text-editor undo/redo, and LRU Cache (O(1) removal/reinsertion of a known node).\n• Circular linked lists back round-robin CPU scheduling, multiplayer turn management, circular queues, repeated task scheduling, and continuously repeating music playlists.',
      codeExample: `// Doubly linked list O(1) known-node removal (used in LRU Cache)
if (target->prev != nullptr) target->prev->next = target->next;
else head = target->next;
if (target->next != nullptr) target->next->prev = target->prev;
else tail = target->prev;`,
      structureUsage: [
        { structure: 'LRU Cache / Deques', usage: 'Doubly linked lists allow O(1) removal of any known node and O(1) insertion at head/tail.' },
        { structure: 'Round-Robin CPU Scheduling', usage: 'Circular linked lists cycle continuously through ready processes without restarting from head.' },
        { structure: 'Multiplayer Turn Management & Playlists', usage: 'Circular links naturally advance from the last player/track back to the first.' },
        { structure: 'Circular Queues', usage: 'Implemented via circular linked lists with tail->next = head.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'LL04-Q1',
        type: 'conceptual',
        question: 'Basic Understanding — 1. What is a doubly linked list?',
        correctAnswer: 'A linked list in which each node stores data as well as pointers to both the previous node and the next node.',
        explanation: 'Maintaining both prev and next enables forward and backward traversal.'
      },
      {
        id: 'LL04-Q2',
        type: 'conceptual',
        question: 'Basic Understanding — 2. What are the three fields of a doubly linked-list node?',
        correctAnswer: 'data, prev (previous pointer), and next (next pointer).',
        explanation: 'struct Node { int data; Node* prev; Node* next; };.'
      },
      {
        id: 'LL04-Q3',
        type: 'conceptual',
        question: 'Basic Understanding — 3. What is the purpose of the prev pointer?',
        correctAnswer: 'It stores the memory address of the preceding node, enabling backward traversal and O(1) deletion at the end or of a known node.',
        explanation: 'The first node\'s prev pointer is nullptr.'
      },
      {
        id: 'LL04-Q4',
        type: 'conceptual',
        question: 'Basic Understanding — 4. What is a circular linked list?',
        correctAnswer: 'A linked list in which the last node\'s next pointer connects back to the first node (head) instead of nullptr.',
        explanation: 'This forms a closed loop with no nullptr at the end.'
      },
      {
        id: 'LL04-Q5',
        type: 'conceptual',
        question: 'Basic Understanding — 5. What is the main difference between a singly linked list and a circular linked list?',
        correctAnswer: 'In a singly linked list the last node points to nullptr, whereas in a circular linked list the last node points back to head.',
        explanation: 'Because of this connection, circular traversal checks for returning to head instead of nullptr.'
      },
      {
        id: 'LL04-Q6',
        type: 'coding',
        question: 'Intermediate Problem Solving — 6. Write a C++ function to traverse a doubly linked list in reverse.',
        codeSnippet: `void displayBackward(Node* tail) {
    Node* temp = tail;
    while (temp != nullptr) {
        cout << temp->data << " ";
        temp = temp->prev;
    }
}`,
        correctAnswer: 'Start at tail and follow temp = temp->prev while temp != nullptr.',
        explanation: 'Prints elements from last to first using the prev pointers.'
      },
      {
        id: 'LL04-Q7',
        type: 'coding',
        question: 'Intermediate Problem Solving — 7. Insert a node at the beginning of a doubly linked list.',
        codeSnippet: `void insertBeginning(Node*& head, Node*& tail, int value) {
    Node* newNode = createNode(value);
    newNode->next = head;
    if (head != nullptr) {
        head->prev = newNode;
    } else {
        tail = newNode;
    }
    head = newNode;
}`,
        correctAnswer: 'Set newNode->next = head, update head->prev = newNode (or tail = newNode if empty), and update head = newNode.',
        explanation: 'Runs in O(1) time while keeping both head and tail valid.'
      },
      {
        id: 'LL04-Q8',
        type: 'coding',
        question: 'Intermediate Problem Solving — 8. Delete the last node of a doubly linked list.',
        codeSnippet: `void deleteEnd(Node*& head, Node*& tail) {
    if (tail == nullptr) return;
    Node* temp = tail;
    tail = tail->prev;
    if (tail != nullptr) {
        tail->next = nullptr;
    } else {
        head = nullptr;
    }
    delete temp;
}`,
        correctAnswer: 'Move tail = tail->prev, set tail->next = nullptr (or head = nullptr if empty), and delete temp.',
        explanation: 'Runs in O(1) time because tail->prev directly gives the previous node.'
      },
      {
        id: 'LL04-Q9',
        type: 'coding',
        question: 'Intermediate Problem Solving — 9. Write a function to traverse a circular linked list.',
        codeSnippet: `void displayCircular(Node* head) {
    if (head == nullptr) return;
    Node* temp = head;
    do {
        cout << temp->data << " ";
        temp = temp->next;
    } while (temp != head);
}`,
        correctAnswer: 'Use a do-while loop starting at head and stopping when temp == head.',
        explanation: 'A do-while loop processes head first before checking temp != head.'
      },
      {
        id: 'LL04-Q10',
        type: 'coding',
        question: 'Intermediate Problem Solving — 10. Insert a node at the end of a circular linked list.',
        codeSnippet: `void insertEndCircular(Node*& head, Node*& tail, int value) {
    Node* newNode = new Node;
    newNode->data = value;
    if (head == nullptr) {
        head = tail = newNode;
        newNode->next = newNode;
        return;
    }
    tail->next = newNode;
    newNode->next = head;
    tail = newNode;
}`,
        correctAnswer: 'Connect tail->next = newNode, newNode->next = head, and tail = newNode (or self-loop if empty).',
        explanation: 'Maintains tail->next == head in O(1) time.'
      },
      {
        id: 'LL04-Q11',
        type: 'conceptual',
        question: 'Application-Based — 11. Why must both prev and next be updated during doubly linked-list insertion?',
        correctAnswer: 'Because every node links forward via next and backward via prev; updating only one direction breaks reverse or forward traversal.',
        explanation: 'Both directions are needed for consistent navigation and future O(1) deletions.'
      },
      {
        id: 'LL04-Q12',
        type: 'conceptual',
        question: 'Application-Based — 12. Explain how a circular linked list can be used in round-robin scheduling.',
        correctAnswer: 'Each active task is a node in the circular list; after the current task finishes its time slice, the scheduler simply moves current = current->next and automatically wraps back to the first task.',
        explanation: 'There is no need to check for nullptr or reset to head when the end of the process queue is reached.'
      },
      {
        id: 'LL04-Q13',
        type: 'conceptual',
        question: 'Application-Based — 13. Why can a normal while (temp != nullptr) traversal cause an infinite loop in a circular linked list?',
        correctAnswer: 'Because in a non-empty circular linked list, no node\'s next pointer is nullptr; tail->next points back to head.',
        explanation: 'temp keeps cycling forever unless the loop stops when temp == head.'
      },
      {
        id: 'LL04-Q14',
        type: 'conceptual',
        question: 'Application-Based — 14. What special condition must be handled when deleting the only node in a circular linked list?',
        correctAnswer: 'head == tail (the node points to itself), so after deleting it both head and tail must be set to nullptr.',
        explanation: 'Without checking head == tail, moving head = head->next would still point to the deleted node itself.'
      },
      {
        id: 'LL04-Q15',
        type: 'conceptual',
        question: 'Application-Based — 15. Compare the memory requirements of singly and doubly linked lists.',
        correctAnswer: 'A singly linked list stores 1 pointer per node (low extra memory), whereas a doubly linked list stores 2 pointers per node (prev and next), requiring higher memory overhead.',
        explanation: 'Each doubly linked node needs space for an additional pointer compared to a singly linked node.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Doubly Linked List', remember: 'Each node has data, prev, and next; supports bidirectional traversal.' },
        { term: 'prev Pointer', remember: 'Points to preceding node (nullptr at head); enables O(1) deleteEnd and deleteNode.' },
        { term: 'Circular Linked List', remember: 'Last node connects back to head (tail->next == head); no nullptr end marker.' },
        { term: 'Circular Traversal', remember: 'Guard head == nullptr, then use do { ... temp = temp->next; } while (temp != head);.' }
      ],
      rules: [
        'A doubly linked-list node contains data, prev, and next.',
        'Doubly linked lists support forward and backward traversal.',
        'Both prev and next must be updated during insertion and deletion.',
        'A circular linked list connects its last node back to its first node.',
        'Circular linked lists do not use nullptr as the normal end-of-list marker.',
        'Use a return-to-head condition to stop circular traversal.',
        'Maintaining both head and tail makes insertion at the beginning and end efficient.',
        'Deletion at the end of a singly circular linked list requires finding the previous node.'
      ]
    },
    furtherLearning: {
      nextTopic: 'LL05 — Advanced Linked List Problems',
      nextTopicId: 'LL05',
      references: [
        { title: 'GeeksforGeeks — Doubly Linked List', url: 'https://www.geeksforgeeks.org/dsa/doubly-linked-list/' },
        { title: 'GeeksforGeeks — Circular Linked List', url: 'https://www.geeksforgeeks.org/dsa/circular-linked-list/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/LL04 - Doubly and Circular Linked Lists.pdf',
      filename: 'LL04 - Doubly and Circular Linked Lists.pdf'
    }
  },

  // =========================================================================
  // LL05: Advanced Linked List Problems (16-Page PDF Content)
  // =========================================================================
  {
    id: 'LL05',
    category: 'core_dsa',
    moduleId: 'linked-lists',
    moduleName: 'Linked Lists',
    title: 'LL05 — Advanced Linked List Problems',
    subtitle: 'Concepts Covered: LL-C22, LL-C23, LL-C24, LL-C25 • Cycle Detection, Merging & Deduplication',
    language: 'C++ (C++17 standard)',
    level: 'Advanced',
    estimatedStudyTime: '60-85 mins',
    purpose: 'Master advanced linked-list algorithms in C++: cycle detection via visited sets and Floyd\'s Tortoise-and-Hare algorithm (LL-C22), finding the exact cycle starting node (LL-C23), merging two sorted linked lists in O(n + m) time using a dummy node (LL-C24), and removing duplicates from unsorted lists via nested loops vs unordered sets (LL-C25).',
    keyMotto: 'Compare node addresses—not values—for cycles, use a dummy node for clean O(n + m) merging, and trade O(n) hash space for O(n) average duplicate removal.',
    conceptTags: [
      'cycle_detection',
      'floyds_tortoise_and_hare',
      'cycle_start_node',
      'merge_two_sorted_lists',
      'dummy_node',
      'remove_duplicates_unsorted',
      'unordered_set'
    ],
    prerequisiteTags: [
      'singly_linked_list',
      'slow_fast_pointers',
      'insertion_deletion',
      'dynamic_memory'
    ],
    recommendedWhen: [
      'Detecting cycles and locating where a cycle begins using Floyd\'s two-phase method',
      'Merging two sorted linked lists in place without allocating new data nodes',
      'Comparing O(n²) / O(1) vs O(n) / O(n) duplicate removal on unsorted lists',
      'Analyzing pointer-address vs data-value comparisons'
    ],
    learningObjectives: [
      'Detect whether a linked list contains a cycle.',
      'Find the starting node of a cycle.',
      'Merge two sorted linked lists into one sorted list.',
      'Remove duplicate elements from a linked list.',
      'Apply efficient pointer-based techniques to solve advanced linked-list problems.',
      'Analyse time and auxiliary space complexity.'
    ],
    prerequisites: [
      'Singly linked-list structure.',
      'Node creation and traversal.',
      'Insertion and deletion operations.',
      'Slow and fast pointer technique.',
      'Pointer manipulation and dynamic memory allocation.'
    ],
    introduction: {
      whatIsIt: 'Advanced linked-list problems combine pointer traversal, invariants, and space-time trade-offs to solve structural and ordering challenges: detecting whether a next pointer loops back to an earlier node address, locating the cycle entry point, interleaving two sorted chains using a stack-allocated dummy node, and deduplicating unsorted lists.',
      whyNeeded: [
        'Cycle detection prevents infinite loops and diagnoses corrupted pointer graphs.',
        'Finding the cycle start identifies exactly where repetition begins.',
        'In-place O(n + m) merging underpins Merge Sort on linked lists.',
        'Choosing between nested loops and an unordered_set illustrates practical time-vs-space tradeoffs.'
      ],
      analogy: 'On a circular racetrack, a faster runner will always lap and meet a slower runner at the same spot (node address), whereas two runners wearing the same jersey number (data value) at different spots on a straight track do not mean the track loops.'
    },
    sections: [
      {
        id: 'll-c22-visited-set',
        title: '3. CONCEPT 1: LL-C22 — Detecting a Cycle (3.1 – 3.2 Visited Set Method)',
        content: `3. Introduction
A cycle in a linked list occurs when a node's next pointer points to a previously visited node instead of pointing to nullptr. This creates a loop in the linked list.
• Example Without a Cycle: 10 -> 20 -> 30 -> 40 -> nullptr (the last node points to nullptr, so the list terminates normally).
• Example With a Cycle: 10 -> 20 -> 30 -> 40 -> (back to 20). Here, the next pointer of node 40 points back to node 20. Therefore, traversal continues repeatedly through the same nodes.

3.1 Why Is Cycle Detection Important?
• Identifying incorrect linked-list connections.
• Preventing infinite traversal.
• Solving advanced linked-list problems.
• Understanding circular references in pointer-based structures.

3.2 Method 1: Using a Visited Set
One approach is to maintain a set containing the addresses of visited nodes. The set stores the addresses of visited nodes.
Algorithm:
1. Create an empty set.
2. Start traversal from the head.
3. For each node:
   • Check whether its address already exists in the set.
   • If it exists, a cycle is present.
   • Otherwise, insert its address into the set.
4. Move to the next node.
5. If traversal reaches nullptr, no cycle exists.`,
        codeBlocks: [
          {
            caption: '3.2 Cycle Detection via Visited Set',
            code: `#include <iostream>
#include <unordered_set>
using namespace std;

bool hasCycle(Node* head) {
    unordered_set<Node*> visited;

    Node* temp = head;

    while (temp != nullptr) {
        if (visited.find(temp) != visited.end()) {
            return true;
        }

        visited.insert(temp);
        temp = temp->next;
    }

    return false;
}`,
            explanation: 'Lines 1–3: Include <iostream> and <unordered_set> and use the std namespace. Line 5: Defines hasCycle taking head and returning a boolean. Line 6: Creates an unordered_set of Node* addresses. Line 8: Initializes traversal pointer temp to head. Line 10: Loops while temp is not nullptr. Lines 11–13: If temp is already in visited, returns true. Lines 15–16: Inserts temp into visited and moves temp = temp->next. Line 19: Returns false when the end of the list is reached without repetition.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n) average'],
            ['Auxiliary Space', 'O(n)']
          ]
        }
      },
      {
        id: 'll-c22-floyd',
        title: '3.3 – 3.6 Method 2: Floyd\'s Cycle Detection Algorithm',
        content: `3.3 Method 2: Floyd's Cycle Detection Algorithm
Floyd's Cycle Detection Algorithm is also called the Tortoise and Hare Algorithm.
It uses two pointers:
• Slow pointer: Moves one node at a time.
• Fast pointer: Moves two nodes at a time.

Working Principle:
If there is no cycle, the fast pointer eventually reaches nullptr. If a cycle exists, the fast pointer eventually catches up with the slow pointer inside the cycle.

Algorithm:
1. Initialise both slow and fast pointers to the head.
2. Move slow one step forward.
3. Move fast two steps forward.
4. Compare their addresses.
5. If both pointers meet, a cycle exists.
6. If fast or fast->next becomes nullptr, no cycle exists.

3.4 Dry Run
Cycle Dry Run List: 10 -> 20 -> 30 -> 40 -> (back to 20). Initially: slow = 10, fast = 10.
Both pointers meet at node 40. Therefore, the linked list contains a cycle.

3.5 Complexity Analysis
Floyd's algorithm does not require an additional set or collection.

Important: A cycle is identified by revisiting the same node address, not by finding repeated data values.`,
        codeBlocks: [
          {
            caption: '3.3 Floyd\'s Cycle Detection',
            code: `bool hasCycle(Node* head) {
    Node* slow = head;
    Node* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;

        if (slow == fast) {
            return true;
        }
    }

    return false;
}`,
            explanation: 'Line 1: Defines hasCycle taking head. Lines 2–3: Initialize slow and fast to head. Line 5: Loops while fast and fast->next are not nullptr. Lines 6–7: Move slow by one node and fast by two nodes. Lines 9–11: Return true if slow and fast point to the same node. Line 14: Return false if the loop exits without a meeting.'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Slow Pointer', 'Fast Pointer'],
          rows: [
            ['Initial', '10', '10'],
            ['1', '20', '30'],
            ['2', '30', '20'],
            ['3', '40', '40']
          ]
        },
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c23-cycle-start',
        title: '4. CONCEPT 2: LL-C23 — Finding the Starting Point of a Cycle',
        content: `4. Introduction
After detecting a cycle, the next problem is to identify the exact node where the cycle begins.
Consider: 10 -> 20 -> 30 -> 40 -> 50 -> (back to 30). Here, node 30 is the starting point of the cycle. Finding the cycle's starting point is important because it helps identify where the linked list begins repeating.

4.1 Floyd's Algorithm for Finding the Cycle Start
This method uses the same slow and fast pointers used in cycle detection. Floyd's algorithm has two phases:
Phase 1: Detect the cycle
• Slow moves one step.
• Fast moves two steps.
• If they meet, a cycle exists.

Phase 2: Find the starting point
1. Move one pointer back to the head.
2. Keep the other pointer at the meeting point.
3. Move both pointers one step at a time.
4. The node where they meet again is the cycle's starting point.

Algorithm:
1. Initialise slow and fast to head.
2. Move slow by one node and fast by two nodes.
3. If they meet, a cycle exists.
4. Move slow back to head.
5. Move both pointers one node at a time.
6. When they meet again, return that node.
7. If no cycle is found, return nullptr.

4.2 Dry Run
List: 10 -> 20 -> 30 -> 40 -> 50 -> (back to 30).
Assume the slow and fast pointers meet at node 50 during cycle detection.
Now: Move slow back to head (node 10). Keep fast at node 50. Move both one step at a time.
Both pointers meet at node 30. Therefore, node 30 is the starting point of the cycle.

4.3 Complexity Analysis
The algorithm performs a constant number of traversals, so its overall time complexity is linear.

4.4 Important Points
• First detect whether a cycle exists.
• Do not start the second phase before confirming a meeting.
• Move both pointers one step at a time in the second phase.
• Compare node addresses, not data values.
• If no cycle exists, return nullptr.

Important: Detecting a cycle and finding its starting point are two different problems. Cycle detection confirms whether a loop exists; cycle-start detection identifies where the loop begins.`,
        codeBlocks: [
          {
            caption: '4.1 Find Cycle Start',
            code: `Node* findCycleStart(Node* head) {
    Node* slow = head;
    Node* fast = head;

    // Phase 1: Detect the cycle
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;

        if (slow == fast) {
            // Phase 2: Find the cycle start
            slow = head;

            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }

            return slow;
        }
    }

    return nullptr;
}`,
            explanation: 'Line 1: Defines findCycleStart taking head. Lines 2–3: Initialize slow and fast to head. Lines 6–8: Advance slow by one and fast by two while valid. Lines 10–12: When slow == fast, reset slow to head to start Phase 2. Lines 14–17: Advance both slow and fast one step at a time until they meet again. Line 19: Return slow (the cycle start node). Line 23: Return nullptr if no cycle exists.'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Slow Pointer', 'Fast Pointer'],
          rows: [
            ['Initial', '10', '50'],
            ['1', '20', '30'],
            ['2', '30', '40']
          ]
        },
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c24-merge-sorted',
        title: '5. CONCEPT 3: LL-C24 — Merging Two Sorted Linked Lists',
        content: `5. Introduction
Merging two sorted linked lists means combining their nodes into a single sorted linked list. The original lists must already be sorted in ascending order.
Example:
List 1: 10 -> 30 -> 50 -> nullptr
List 2: 20 -> 40 -> 60 -> nullptr
Merged List: 10 -> 20 -> 30 -> 40 -> 50 -> 60 -> nullptr
The merged list must also remain sorted.

5.1 Two-Pointer Approach
We use two pointers:
• first — points to the current node of the first list.
• second — points to the current node of the second list.
At each step:
1. Compare the data values of both nodes.
2. Select the smaller node.
3. Attach it to the merged list.
4. Move the pointer of the selected list forward.
5. Repeat until one list becomes empty.
6. Attach the remaining nodes of the other list.
A dummy node simplifies construction of the result. This implementation reuses the existing nodes. It does not create new data nodes.

5.2 Dry Run
List 1: 10 -> 30 -> 50, List 2: 20 -> 40 -> 60.
The first list becomes empty after selecting 50. Attach the remaining second list, containing 60.
Final result: 10 -> 20 -> 30 -> 40 -> 50 -> 60 -> nullptr.

5.3 Complexity Analysis
Let n = number of nodes in the first list, m = number of nodes in the second list. The algorithm reuses existing nodes, so it does not allocate a separate array or a new list of data nodes.

5.4 Edge Cases
• Both lists are empty.
• The first list is empty.
• The second list is empty.
• Both lists contain only one node.
• Both lists contain duplicate values.
• One list is much longer than the other.

Important: Merging two sorted linked lists can be performed in O(n + m) time because each node is processed only once.`,
        codeBlocks: [
          {
            caption: '5.1 Merge Two Sorted Lists',
            code: `Node* mergeSortedLists(Node* first, Node* second) {
    Node dummy;
    dummy.next = nullptr;

    Node* tail = &dummy;

    while (first != nullptr && second != nullptr) {
        if (first->data <= second->data) {
            tail->next = first;
            first = first->next;
        } else {
            tail->next = second;
            second = second->next;
        }

        tail = tail->next;
    }

    if (first != nullptr) {
        tail->next = first;
    } else {
        tail->next = second;
    }

    return dummy.next;
}`,
            explanation: 'Line 1: Defines mergeSortedLists taking pointers first and second. Lines 2–3: Declare a stack dummy node and set dummy.next = nullptr. Line 5: Set tail to &dummy. Line 7: Loop while both first and second are non-null. Lines 8–14: Attach whichever current node has the smaller or equal value and advance that list pointer. Line 16: Advance tail to the newly attached node. Lines 19–23: Append whichever list still has remaining nodes. Line 25: Return dummy.next (the head of the merged list).'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'First Value', 'Second Value', 'Selected'],
          rows: [
            ['1', '10', '20', '10'],
            ['2', '30', '20', '20'],
            ['3', '30', '40', '30'],
            ['4', '50', '40', '40'],
            ['5', '50', '60', '50']
          ]
        },
        comparisonTable: {
          headers: ['Complexity', 'Value', 'Explanation'],
          rows: [
            ['Time', 'O(n + m)', 'Each node is processed once'],
            ['Auxiliary Space', 'O(1)', 'Only a fixed number of pointers are used']
          ]
        }
      },
      {
        id: 'll-c25-nested-loops',
        title: '6. CONCEPT 4: LL-C25 — Removing Duplicates (6.1 – 6.3 Nested Loops Method)',
        content: `6. Introduction
Removing duplicates means deleting repeated values so that each distinct value appears only once. For this concept, we consider an unsorted singly linked list.
Example:
Before: 10 -> 20 -> 10 -> 30 -> 20 -> 40
After removing duplicates: 10 -> 20 -> 30 -> 40
The first occurrence of each value is retained.

6.1 Method 1: Using Nested Loops
This approach compares each node with the nodes that come after it.
Algorithm:
1. Start an outer pointer at the head.
2. Use an inner pointer to examine the remaining nodes.
3. Compare each inner node's data with the outer node's data.
4. If the values are equal:
   • Store the duplicate node.
   • Connect the previous node to the duplicate node's next node.
   • Delete the duplicate node.
5. Otherwise, move the inner pointers forward.
6. Continue until all nodes have been checked.

6.2 Dry Run
Consider: 10 -> 20 -> 10 -> 30 -> 20
• First outer iteration: Current node = 10. The inner pointer finds another 10. The duplicate 10 is removed. Result: 10 -> 20 -> 30 -> 20
• Second outer iteration: Current node = 20. The inner pointer finds another 20. The duplicate 20 is removed. Final result: 10 -> 20 -> 30

6.3 Complexity Analysis
Each node may be compared with the remaining nodes.`,
        codeBlocks: [
          {
            caption: '6.1 Remove Duplicates (Nested Loops)',
            code: `void removeDuplicates(Node* head) {
    Node* current = head;

    while (current != nullptr) {
        Node* previous = current;
        Node* runner = current->next;

        while (runner != nullptr) {
            if (runner->data == current->data) {
                Node* duplicate = runner;

                previous->next = runner->next;
                runner = runner->next;

                delete duplicate;
            } else {
                previous = runner;
                runner = runner->next;
            }
        }

        current = current->next;
    }
}`,
            explanation: 'Line 1: Defines removeDuplicates taking head. Line 2: Sets outer pointer current to head. Line 4: Loops while current is not nullptr. Lines 5–6: Initialize previous to current and runner to current->next. Line 8: Scans remaining nodes with runner. Lines 9–15: If a duplicate value is found, save runner in duplicate, bypass it via previous->next, advance runner, and delete duplicate. Lines 16–19: Otherwise advance both previous and runner. Line 22: Move current to current->next.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n²)'],
            ['Auxiliary Space', 'O(1)']
          ]
        }
      },
      {
        id: 'll-c25-unordered-set',
        title: '6.4 Method 2: Removing Duplicates Using an Unordered Set',
        content: `6.4 Method 2: Using an Unordered Set
A hash-based approach stores the values already encountered. The set stores distinct values encountered during traversal.

Algorithm:
1. Create an empty unordered set.
2. Start traversal from the head.
3. Store the first node's value in the set.
4. For each following node:
   • If its value already exists, remove that node.
   • Otherwise, insert its value into the set and continue.
5. Stop when the traversal reaches nullptr.`,
        codeBlocks: [
          {
            caption: '6.4 Remove Duplicates (Unordered Set)',
            code: `#include <unordered_set>
using namespace std;

void removeDuplicatesUsingSet(Node* head) {
    if (head == nullptr) {
        return;
    }

    unordered_set<int> seen;

    seen.insert(head->data);

    Node* current = head;

    while (current->next != nullptr) {
        if (seen.find(current->next->data) != seen.end()) {
            Node* duplicate = current->next;

            current->next = duplicate->next;

            delete duplicate;
        } else {
            seen.insert(current->next->data);
            current = current->next;
        }
    }
}`,
            explanation: 'Lines 1–2: Include <unordered_set> and use the std namespace. Line 4: Defines removeDuplicatesUsingSet taking head. Lines 5–7: Return immediately if head is nullptr. Line 9: Declares an unordered_set<int> named seen. Line 11: Inserts the first node\'s data into seen. Line 13: Starts current at head. Line 15: Loops while current->next is not nullptr. Lines 16–21: If current->next->data is in seen, unlinks duplicate, connects current->next to duplicate->next, and deletes duplicate. Lines 22–25: Otherwise inserts the value into seen and advances current.'
          }
        ],
        comparisonTable: {
          headers: ['Complexity', 'Value'],
          rows: [
            ['Time', 'O(n) average'],
            ['Auxiliary Space', 'O(n)']
          ]
        }
      },
      {
        id: 'll-c25-comparison',
        title: '6.5 – 6.6 Comparing Duplicate-Removal Methods & Important Points',
        content: `6.6 Important Points
• The examples use an unsorted linked list.
• The first occurrence of each value is retained.
• Nested loops avoid extra storage.
• An unordered set improves average processing time.
• Duplicate nodes must be deleted after reconnecting the list.
• Repeated values do not indicate a cycle.

Note: If the linked list is already sorted, duplicate removal can be performed by comparing adjacent nodes. That is a different, simpler case.`,
        comparisonTable: {
          headers: ['Feature', 'Nested Loops', 'Unordered Set'],
          rows: [
            ['Time Complexity', 'O(n²)', 'O(n) average'],
            ['Auxiliary Space', 'O(1)', 'O(n)'],
            ['Extra Data Structure', 'No', 'Yes'],
            ['Suitable for', 'Small lists or strict O(1) extra space', 'Faster average performance']
          ]
        }
      },
      {
        id: 'll05-techniques-comparison',
        title: '7. Comparison of Advanced Linked-List Techniques',
        content: 'Summary of the main techniques, time complexities, and auxiliary space complexities across LL05.',
        comparisonTable: {
          headers: ['Concept', 'Main Technique', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Detecting a cycle', 'Floyd\'s slow and fast pointers', 'O(n)', 'O(1)'],
            ['Finding cycle start', 'Floyd\'s two-phase method', 'O(n)', 'O(1)'],
            ['Merging sorted lists', 'Two pointers', 'O(n + m)', 'O(1)'],
            ['Removing duplicates', 'Nested loops', 'O(n²)', 'O(1)'],
            ['Removing duplicates', 'Unordered set', 'O(n) average', 'O(n)']
          ]
        }
      },
      {
        id: 'll05-concept-mapping',
        title: '10. Concept Mapping Verification',
        content: 'Total concepts covered: 4. Mapping status: All four concepts assigned to LL05 are covered. No concepts from other notes have been added.',
        comparisonTable: {
          headers: ['Concept ID', 'Concept Name', 'Level', 'Note'],
          rows: [
            ['LL-C22', 'Detecting a cycle', 'Advanced', 'LL05'],
            ['LL-C23', 'Finding the starting point of a cycle', 'Advanced', 'LL05'],
            ['LL-C24', 'Merging two sorted linked lists', 'Advanced', 'LL05'],
            ['LL-C25', 'Removing duplicates from a linked list', 'Intermediate', 'LL05']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Cycle Detection 1: Moving the fast pointer only one step',
        problem: 'If slow and fast move at the same speed, fast will never catch up to slow inside a cycle.',
        correction: 'Move slow by one step and fast by two steps (fast = fast->next->next).'
      },
      {
        mistake: 'Cycle Detection 2: Accessing fast->next->next without checking whether fast and fast->next are valid',
        problem: 'Dereferencing a null pointer on acyclic lists causes segmentation faults.',
        correction: 'Use the loop guard while (fast != nullptr && fast->next != nullptr).'
      },
      {
        mistake: 'Cycle Detection 3: Comparing node data instead of node addresses',
        problem: 'Two distinct nodes can store the same integer value (e.g. 20 -> 20 -> nullptr) without forming a cycle.',
        correction: 'Always compare Node* addresses (slow == fast or visited.find(temp)).'
      },
      {
        mistake: 'Cycle Detection 4: Assuming that repeated data values indicate a cycle',
        problem: 'Confuses duplicate values with cyclic pointers.',
        correction: 'A cycle only exists when a node\'s next pointer points to an already-visited node address.'
      },
      {
        mistake: 'Cycle Detection 5: Forgetting to handle an empty list',
        problem: 'Assuming head is non-null causes null dereferences.',
        correction: 'The while (fast != nullptr && fast->next != nullptr) loop safely skips empty and 1-node lists and returns false.'
      },
      {
        mistake: 'Cycle Start: Starting Phase 2 before confirming slow == fast',
        problem: 'Resetting slow = head on an acyclic list produces invalid results.',
        correction: 'Only enter Phase 2 inside if (slow == fast); return nullptr if the Phase 1 loop finishes.'
      },
      {
        mistake: 'Merging 1: Assuming the input lists are unsorted',
        problem: 'The two-pointer merge only produces a sorted result when both inputs are already sorted in ascending order.',
        correction: 'Verify or sort input lists before merging.'
      },
      {
        mistake: 'Merging 2: Forgetting to attach the remaining nodes',
        problem: 'Once one list reaches nullptr, remaining elements in the longer list are dropped.',
        correction: 'After the while loop, attach whichever of first or second is non-null to tail->next.'
      },
      {
        mistake: 'Merging 3: Losing the next pointer before moving the selected pointer',
        problem: 'Advancing tail without advancing first or second corrupts the merge.',
        correction: 'Attach first (or second) to tail->next, advance first = first->next (or second = second->next), then advance tail = tail->next.'
      },
      {
        mistake: 'Merging 4: Returning the dummy node instead of dummy.next',
        problem: 'Includes an uninitialized dummy stack variable that goes out of scope on return!',
        correction: 'Always return dummy.next, the true head of the merged list.'
      },
      {
        mistake: 'Merging 5: Creating unnecessary copies of all nodes',
        problem: 'Allocating new nodes wastes O(n + m) extra heap space.',
        correction: 'Rewire existing nodes via tail->next so auxiliary space stays O(1).'
      },
      {
        mistake: 'Deduplication: Deleting duplicate nodes before reconnecting links',
        problem: 'Loses duplicate->next when bypassing the removed node.',
        correction: 'Save duplicate, update previous->next = runner->next (or current->next = duplicate->next), then call delete duplicate.'
      }
    ],
    dsaConnection: {
      explanation: 'These four advanced linked-list patterns scale directly to major DSA topics:\n• Floyd\'s cycle detection & cycle-start finding apply to any functional graph (e.g., finding duplicate numbers in an array via index-as-pointer).\n• mergeSortedLists is the merge step of Merge Sort on linked lists (paired with LL03\'s findFirstMiddle) and K-way merging.\n• Nested-loop vs unordered_set deduplication demonstrates the fundamental time-space tradeoff between O(n²) / O(1) and O(n) / O(n).',
      codeExample: `// Merge Sort on Linked Lists combines LL03 findFirstMiddle + LL05 mergeSortedLists
Node* mid = findFirstMiddle(head);
Node* right = mid->next;
mid->next = nullptr;
return mergeSortedLists(mergeSort(head), mergeSort(right));`,
      structureUsage: [
        { structure: 'Linked List Merge Sort', usage: 'Uses mergeSortedLists to combine sorted sublists in O(n + m) time and O(1) auxiliary space.' },
        { structure: 'Functional Graphs / Pointer Loops', usage: 'Floyd\'s two-phase algorithm detects cycles and locates cycle entry points in O(1) space.' },
        { structure: 'Stream / Unsorted Deduplication', usage: 'Uses unordered_set<int> when O(n) average speed matters, or nested loops when extra memory is disallowed.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'LL05-Q1',
        type: 'conceptual',
        question: 'Basic Understanding — 1. What is a cycle in a linked list?',
        correctAnswer: 'A condition where a node\'s next pointer points back to a previously visited node instead of nullptr, forming a loop.',
        explanation: 'Because there is no nullptr terminator reachable from the loop, naive traversal repeats indefinitely.'
      },
      {
        id: 'LL05-Q2',
        type: 'conceptual',
        question: 'Basic Understanding — 2. Explain Floyd\'s Cycle Detection Algorithm.',
        correctAnswer: 'Also called the Tortoise and Hare Algorithm, it moves a slow pointer 1 step and a fast pointer 2 steps at a time from head; if they ever meet, a cycle exists, and if fast reaches nullptr, there is no cycle.',
        explanation: 'It detects cycles in O(n) time and O(1) auxiliary space without a visited set.'
      },
      {
        id: 'LL05-Q3',
        type: 'conceptual',
        question: 'Basic Understanding — 3. Why do slow and fast pointers meet when a cycle exists?',
        correctAnswer: 'Once both pointers enter the cycle, fast closes the gap to slow by 1 node per iteration (2 - 1 = 1), so fast must eventually land on the exact same node as slow.',
        explanation: 'Because the relative speed is 1 node per step, fast cannot skip over slow without landing on it.'
      },
      {
        id: 'LL05-Q4',
        type: 'conceptual',
        question: 'Basic Understanding — 4. What is the difference between detecting a cycle and finding its starting point?',
        correctAnswer: 'Cycle detection only determines whether a loop exists (boolean), whereas finding the cycle start identifies the exact entry node where the loop begins.',
        explanation: 'Floyd\'s Phase 1 detects the meeting point inside the cycle; Phase 2 resets one pointer to head and moves both 1 step at a time to locate the cycle start.'
      },
      {
        id: 'LL05-Q5',
        type: 'conceptual',
        question: 'Basic Understanding — 5. What is the purpose of a dummy node in merging linked lists?',
        correctAnswer: 'It serves as a fixed placeholder before the merged head so tail->next can always be updated uniformly without special-casing an empty initial result.',
        explanation: 'At the end, returning dummy.next yields the real head of the merged list.'
      },
      {
        id: 'LL05-Q6',
        type: 'coding',
        question: 'Intermediate Problem Solving — 6. Write a C++ function to detect a cycle using Floyd\'s algorithm.',
        codeSnippet: `bool hasCycle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
        correctAnswer: 'bool hasCycle(Node* head) using slow and fast pointers.',
        explanation: 'Checks fast != nullptr && fast->next != nullptr, advances slow by 1 and fast by 2, and returns true if slow == fast.'
      },
      {
        id: 'LL05-Q7',
        type: 'coding',
        question: 'Intermediate Problem Solving — 7. Write a function to find the starting point of a cycle.',
        codeSnippet: `Node* findCycleStart(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head;
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }
    return nullptr;
}`,
        correctAnswer: 'Node* findCycleStart(Node* head) using Floyd\'s two-phase method.',
        explanation: 'After slow and fast meet in Phase 1, resets slow = head and advances both 1 step until slow == fast.'
      },
      {
        id: 'LL05-Q8',
        type: 'coding',
        question: 'Intermediate Problem Solving — 8. Merge two sorted linked lists containing different numbers of nodes.',
        codeSnippet: `Node* mergeSortedLists(Node* first, Node* second) {
    Node dummy;
    dummy.next = nullptr;
    Node* tail = &dummy;
    while (first != nullptr && second != nullptr) {
        if (first->data <= second->data) {
            tail->next = first;
            first = first->next;
        } else {
            tail->next = second;
            second = second->next;
        }
        tail = tail->next;
    }
    if (first != nullptr) tail->next = first;
    else tail->next = second;
    return dummy.next;
}`,
        correctAnswer: 'mergeSortedLists attaches the smaller node while both lists have nodes, then appends the remaining tail of the longer list.',
        explanation: 'Works seamlessly for unequal lengths because the post-loop if/else links all leftover nodes in O(1).'
      },
      {
        id: 'LL05-Q9',
        type: 'coding',
        question: 'Intermediate Problem Solving — 9. Remove duplicates from an unsorted linked list using nested loops.',
        codeSnippet: `void removeDuplicates(Node* head) {
    Node* current = head;
    while (current != nullptr) {
        Node* previous = current;
        Node* runner = current->next;
        while (runner != nullptr) {
            if (runner->data == current->data) {
                Node* duplicate = runner;
                previous->next = runner->next;
                runner = runner->next;
                delete duplicate;
            } else {
                previous = runner;
                runner = runner->next;
            }
        }
        current = current->next;
    }
}`,
        correctAnswer: 'Nested outer current and inner runner/previous loops deleting matching subsequent nodes.',
        explanation: 'Runs in O(n²) time and O(1) auxiliary space.'
      },
      {
        id: 'LL05-Q10',
        type: 'coding',
        question: 'Intermediate Problem Solving — 10. Remove duplicates using an unordered set.',
        codeSnippet: `void removeDuplicatesUsingSet(Node* head) {
    if (head == nullptr) return;
    unordered_set<int> seen;
    seen.insert(head->data);
    Node* current = head;
    while (current->next != nullptr) {
        if (seen.find(current->next->data) != seen.end()) {
            Node* duplicate = current->next;
            current->next = duplicate->next;
            delete duplicate;
        } else {
            seen.insert(current->next->data);
            current = current->next;
        }
    }
}`,
        correctAnswer: 'removeDuplicatesUsingSet tracking seen values in unordered_set<int>.',
        explanation: 'Runs in O(n) average time and O(n) auxiliary space.'
      },
      {
        id: 'LL05-Q11',
        type: 'conceptual',
        question: 'Application-Based — 11. Why is comparing node addresses important during cycle detection?',
        correctAnswer: 'Because a cycle means a pointer revisits the exact same node object in memory, whereas two different nodes can legitimately hold the same data value.',
        explanation: 'Comparing data values would falsely report a cycle on acyclic lists with duplicate values.'
      },
      {
        id: 'LL05-Q12',
        type: 'conceptual',
        question: 'Application-Based — 12. What happens if the first linked list is empty during merging?',
        correctAnswer: 'The while loop does not execute, and tail->next = second attaches the entire second list, returning second as dummy.next.',
        explanation: 'If both are empty, dummy.next is nullptr.'
      },
      {
        id: 'LL05-Q13',
        type: 'conceptual',
        question: 'Application-Based — 13. Why is O(n + m) the time complexity of merging two sorted linked lists?',
        correctAnswer: 'Because each iteration processes and attaches one node from either list 1 (size n) or list 2 (size m), and remaining nodes are linked in O(1).',
        explanation: 'Every node is visited at most once, giving total work proportional to n + m.'
      },
      {
        id: 'LL05-Q14',
        type: 'conceptual',
        question: 'Application-Based — 14. Compare the nested-loop and hash-set approaches for duplicate removal.',
        correctAnswer: 'Nested loops take O(n²) time and O(1) space (no extra data structure); unordered_set takes O(n) average time and O(n) space.',
        explanation: 'Choose nested loops for small lists or strict O(1) space; choose unordered_set for faster average runtime.'
      },
      {
        id: 'LL05-Q15',
        type: 'conceptual',
        question: 'Application-Based — 15. How would you modify duplicate removal to retain the last occurrence instead of the first?',
        correctAnswer: 'Either reverse the list, remove duplicates (retaining first occurrences in reversed order), and reverse it back; or check whether current->data appears again later in the list and delete the earlier node instead of the later one.',
        explanation: 'Reversing + standard removeDuplicates + reversing back keeps the original last occurrence of each value in O(1) extra space (or O(n) with a set), and deleting the earlier node when scanning forward also works.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Cycle in Linked List', remember: 'A node\'s next points to an earlier node address instead of nullptr.' },
        { term: 'Floyd\'s Tortoise & Hare', remember: 'slow += 1, fast += 2; O(n) time, O(1) space.' },
        { term: 'Cycle Start (Two-Phase)', remember: 'After slow == fast, reset slow = head and move both 1 step until they meet again.' },
        { term: 'Dummy Node Merge', remember: 'Node dummy; tail = &dummy; attach smaller node; return dummy.next in O(n + m) time.' },
        { term: 'Deduplication Tradeoff', remember: 'Nested loops: O(n²) time, O(1) space. unordered_set<int>: O(n) avg time, O(n) space.' }
      ],
      rules: [
        'A cycle occurs when a node points back to a previously visited node.',
        'Floyd\'s algorithm uses slow and fast pointers for cycle detection.',
        'Finding the cycle\'s starting point requires a second phase after detecting the cycle.',
        'Two sorted linked lists can be merged while maintaining sorted order.',
        'A dummy node makes merged-list construction easier.',
        'Duplicate removal must reconnect links before deleting duplicate nodes.',
        'Nested loops use constant auxiliary space but take O(n²) time.',
        'Hash-based duplicate removal takes O(n) average time and O(n) auxiliary space.',
        'Repeated data values do not necessarily mean that a linked list contains a cycle.'
      ]
    },
    furtherLearning: {
      nextTopic: 'ST01 — Introduction to Stacks',
      nextTopicId: 'ST01',
      references: [
        { title: 'GeeksforGeeks — Detect Loop in Linked List', url: 'https://www.geeksforgeeks.org/dsa/detect-loop-in-a-linked-list/' },
        { title: 'GeeksforGeeks — Merge Two Sorted Linked Lists', url: 'https://www.geeksforgeeks.org/dsa/merge-two-sorted-linked-lists/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/LL05 - Advanced Linked List Problems.pdf',
      filename: 'LL05 - Advanced Linked List Problems.pdf'
    }
  }
];
