import { LearningNote } from '../../types';

export const ARRAYS_NOTES: LearningNote[] = [
  // =========================================================================
  // A01: Introduction to Arrays and Basic Operations (27-Page PDF)
  // =========================================================================
  {
    id: 'A01',
    category: 'core_dsa',
    moduleId: 'arrays',
    moduleName: 'Arrays & Contiguous Memory',
    title: 'A01 — Introduction to Arrays and Basic Operations',
    subtitle: 'Module: Arrays | Concepts Covered: AR-C01 to AR-C05 | Programming Language: C++ (C++17)',
    language: 'C++ (C++17)',
    level: 'Beginner',
    estimatedStudyTime: '75–90 mins',
    purpose: 'Master array fundamentals, properties, advantages, limitations, contiguous memory layout, 0-based indexing, address calculation, C++ declaration/initialization, forward/backward/sizeof/sum traversals, and time & auxiliary space complexity of basic array operations.',
    keyMotto: 'An array stores elements of the same data type in contiguous memory locations, enabling O(1) indexed access via Base Address + (i × Element Size).',
    conceptTags: [
      'arrays',
      'AR-C01',
      'AR-C02',
      'AR-C03',
      'AR-C04',
      'AR-C05',
      'contiguous_memory',
      'indexing',
      'address_calculation',
      'traversal',
      'sizeof',
      'time_complexity',
      'auxiliary_space'
    ],
    prerequisiteTags: [
      'variables',
      'data_types',
      'loops',
      'sizeof'
    ],
    recommendedWhen: [
      'Learning how arrays store homogeneous data in contiguous RAM locations',
      'Understanding 0-based indexing and calculating element memory addresses',
      'Declaring, initializing, accessing, updating, and traversing 1D arrays in C++',
      'Analyzing O(1) vs O(n) time and auxiliary space complexity of basic array operations'
    ],
    learningObjectives: [
      'Explain what an array is and why it is used.',
      'Identify the important properties, advantages, and limitations of arrays.',
      'Explain how array elements are stored in memory.',
      'Understand array indexing and calculate the address of an element.',
      'Declare and initialize one-dimensional arrays in C++.',
      'Traverse an array in forward and backward directions.',
      'Understand the time and auxiliary space complexity of basic array operations.'
    ],
    prerequisites: [
      'Basic C++ syntax (#include <iostream>, using namespace std;, int main(), cout, return 0;)',
      'Variables, data types (int, float, char, double), and sizeof operator',
      'For loops and basic arithmetic operations'
    ],
    introduction: {
      whatIsIt: 'An array is a collection of elements of the same data type stored in contiguous memory locations. Instead of declaring separate variables for storing multiple values (such as int mark1 = 85; int mark2 = 90; ... int mark5 = 88; — or 100 separate variables for 100 students), we can use one array variable (int marks[5] = {85, 90, 78, 92, 88};) to store all those values.',
      whyNeeded: [
        'Store multiple values of the same data type.',
        'Organize related data under one variable name.',
        'Access elements using their positions.',
        'Process large collections of data using loops.',
        'Perform operations such as searching, sorting, and updating (e.g., student marks, employee salaries, daily temperatures, product prices, roll numbers).'
      ],
      analogy: 'Think of storing the marks of 100 students: managing 100 separate variables (mark1 through mark100) is inconvenient, whereas an array marks[100] keeps all 100 values side-by-side under a single name with 0-based index numbers 0 to 99.'
    },
    sections: [
      {
        id: 'a01-ar-c01-intro',
        title: 'AR-C01: Introduction, Visual Representation & Why We Need Arrays',
        content: `1. What is an Array?
An array is a collection of elements of the same data type stored in contiguous memory locations.
Instead of declaring separate variables for storing multiple values, we can use one array variable to store all those values.

Example: Without an Array
Suppose we want to store the marks of five students. We could declare five separate variables (mark1..mark5). This works, but imagine storing the marks of 100 students. Declaring and managing 100 separate variables would be inconvenient.

Example: Using an Array
int marks[5] = {85, 90, 78, 92, 88};
Now, all five values are stored under one array name: marks.
Here:
• marks is the array name.
• 5 is the number of elements.
• marks[0] stores 85.
• marks[1] stores 90.
• marks[4] stores 88.
Important: In C++, array indexing starts from 0, not 1.

2. Why Do We Need Arrays?
Arrays are useful when we need to:
• Store multiple values of the same data type.
• Organize related data under one variable name.
• Access elements using their positions.
• Process large collections of data using loops.
• Perform operations such as searching, sorting, and updating.

For example, arrays can store:
• Student marks.
• Employee salaries.
• Daily temperatures.
• Product prices.
• Roll numbers.`,
        comparisonTable: {
          headers: ['Index', '0', '1', '2', '3', '4'],
          rows: [
            ['Value', '85', '90', '78', '92', '88']
          ]
        },
        codeBlocks: [
          {
            caption: 'Without an Array (5 Separate Variables)',
            code: `int mark1 = 85;
int mark2 = 90;
int mark3 = 78;
int mark4 = 92;
int mark5 = 88;`,
            explanation: 'Declaring separate variables works for 5 values, but does not scale cleanly to 100+ values or loop-based processing.'
          },
          {
            caption: 'Using an Array (marks[5])',
            code: `int marks[5] = {85, 90, 78, 92, 88};`,
            explanation: 'All five integer values are stored under a single name marks at indices 0 through 4.'
          }
        ]
      },
      {
        id: 'a01-ar-c01-properties',
        title: 'AR-C01: Properties, Advantages, Limitations & Complete Example',
        content: `3. Properties of Arrays
An array has the following important properties:
• 3.1 Homogeneous Elements: All elements in an array have the same data type. Example: int numbers[4] = {10, 20, 30, 40}; stores only integer values.
• 3.2 Contiguous Memory Allocation: Array elements are stored in consecutive memory locations. For example, if an integer occupies 4 bytes, the addresses of consecutive elements differ by 4 bytes (explored further in AR-C02).
• 3.3 Fixed Number of Elements: For an ordinary fixed-size array, the number of elements is determined when the array is declared (e.g., int numbers[5];). This array has space for five integers and does not automatically grow when we try to insert another element.
• 3.4 Indexed Access: Each array element can be accessed using its index. In numbers[2], index 2 refers to the third element.
• 3.5 Same Name for Multiple Elements: All elements are accessed using the same array name with different indices (numbers[0], numbers[1], numbers[2], numbers[3]), making it easier to process collections of values.

4. Advantages of Arrays
1. Easy data management: Multiple values can be stored using one array name.
2. Fast indexed access: An element can be accessed directly using its index.
3. Loop-friendly: Loops can process all elements without writing separate statements.
4. Memory organization: Elements are stored in contiguous memory locations.
5. Useful for algorithms: Arrays are commonly used in searching, sorting, and many other algorithms.

5. Limitations of Arrays
1. Fixed capacity: An ordinary fixed-size array cannot automatically increase its capacity.
2. Same data type: All elements must have the same element type.
3. Insertion and deletion cost: Inserting or deleting elements in the middle may require shifting other elements.
4. Bounds restrictions: Accessing an invalid index results in undefined behavior in C++.
5. Unused capacity: If we allocate space for more elements than we use, some allocated space may remain unused.

Key Takeaways – AR-C01
• An array stores multiple elements of the same data type.
• Array elements occupy contiguous memory locations.
• Array indexing starts from zero in C++.
• Arrays provide convenient indexed access.
• Ordinary fixed-size arrays have a fixed capacity.`,
        codeBlocks: [
          {
            caption: '3.4 Indexed Access Example',
            code: `#include <iostream>
using namespace std;

int main()
{
    int numbers[4] = {10, 20, 30, 40};

    cout << numbers[2];

    return 0;
}`,
            expectedOutput: '30',
            explanation: 'The index 2 refers to the third element (30).'
          },
          {
            caption: '6. Complete Example (AR-C01)',
            code: `#include <iostream>
using namespace std;

int main()
{
    int marks[5] = {85, 90, 78, 92, 88};

    cout << "First student's marks: " << marks[0] << endl;
    cout << "Third student's marks: " << marks[2] << endl;
    cout << "Fifth student's marks: " << marks[4] << endl;

    return 0;
}`,
            expectedOutput: `First student's marks: 85
Third student's marks: 78
Fifth student's marks: 88`,
            explanation: 'Accesses the 1st (index 0), 3rd (index 2), and 5th (index 4) elements directly using 0-based indexing.'
          }
        ]
      },
      {
        id: 'a01-ar-c02-memory-layout',
        title: 'AR-C02: Array Memory Layout and Indexing',
        content: `1. How Are Array Elements Stored in Memory?
When an array is declared, memory is allocated to store its elements.
Array elements are stored in contiguous memory locations. This means that the elements are placed one after another in memory.

Example: int numbers[5] = {10, 20, 30, 40, 50};
Assume:
• The starting address of the array is 1000.
• Each integer occupies 4 bytes.

Memory Layout Diagram:
Array: numbers
+---------+---------+---------+---------+---------+
|   10    |   20    |   30    |   40    |   50    |
+---------+---------+---------+---------+---------+
  1000      1004      1008      1012      1016
   [0]       [1]       [2]       [3]       [4]

The address increases by 4 because each integer occupies 4 bytes in this example.
The actual size of int depends on the implementation. We use 4 bytes here only for illustration.

2. What is an Index?
An index is the position number used to identify an element in an array. In C++, indexing starts at zero.
Position-to-Index Mapping for 5 elements:
• First element -> Index 0
• Second element -> Index 1
• Third element -> Index 2
• Fourth element -> Index 3
• Fifth element -> Index 4

Important Relationship
For an array containing n elements:
• First valid index = 0
• Last valid index = n - 1
• Total number of elements = n
For example, an array of 10 elements has valid indices from 0 to 9.

3. Index and Position Relationship
Index = Position - 1 | Position = Index + 1
Example: If an element is at position 4:
Index = 4 - 1 = 3
Therefore, we access it using: numbers[3];
Remember that position is counted from 1 for human-friendly descriptions, whereas C++ array indexing starts from 0.`,
        comparisonTable: {
          headers: ['Element', 'Index', 'Value', 'Illustrative Address'],
          rows: [
            ['numbers[0]', '0', '10', '1000'],
            ['numbers[1]', '1', '20', '1004'],
            ['numbers[2]', '2', '30', '1008'],
            ['numbers[3]', '3', '40', '1012'],
            ['numbers[4]', '4', '50', '1016']
          ]
        }
      },
      {
        id: 'a01-ar-c02-address-bounds',
        title: 'AR-C02: Address Calculation, Base Address & Array Bounds',
        content: `4. How Is an Element's Memory Address Calculated?
Because array elements are stored in contiguous memory, we can calculate the address of any element using a formula.

Address Calculation Formula:
Address of A[i] = Base Address + (i × Size of Each Element)
Where:
• A[i] = element at index i
• Base Address = address of the first element
• i = index of the required element
• Size of Each Element = memory occupied by one element

Example 1:
Consider int A[5] = {10, 20, 30, 40, 50};
Assume Base address = 2000, Size of each integer = 4 bytes, Required element = A[3].
Address of A[3] = 2000 + (3 × 4) = 2000 + 12 = 2012.
Therefore, the address of A[3] is 2012 in this illustrative example.

Another Example:
Suppose Base address = 5000, Element size = 2 bytes, Required index = 4.
Address = 5000 + (4 × 2) = 5008.

5. Understanding Base Address
The base address is the memory address of the first element of an array.
For an array named A, &A[0] gives the address of its first element.
In most expressions, the array name A is converted to a pointer to its first element.

6. Understanding Array Bounds
An array must be accessed using a valid index.
For an array declared as int A[5];:
• Valid indices are: 0, 1, 2, 3, 4
• Invalid access: A[5];
Why? Because index 5 refers to a sixth element, but the array has space for only five elements.
In C++, accessing an array outside its valid bounds results in undefined behavior. It may produce incorrect results, corrupt memory, or crash the program.

Key Takeaways – AR-C02
• Array elements are stored in contiguous memory locations.
• The base address is the address of the first element.
• C++ array indexing starts from zero.
• The last valid index of an array of size n is n - 1.
• Address calculation uses the base address, index, and element size.
• Accessing an invalid index causes undefined behavior.`,
        codeBlocks: [
          {
            caption: 'Printing Actual Element Memory Addresses in C++',
            code: `#include <iostream>
using namespace std;

int main()
{
    int A[3] = {10, 20, 30};

    cout << "Address of first element: " << &A[0] << endl;
    cout << "Address of second element: " << &A[1] << endl;
    cout << "Address of third element: " << &A[2] << endl;

    return 0;
}`,
            explanation: 'The program displays the actual memory addresses assigned by the system. The exact addresses will differ between executions and systems, and consecutive addresses differ by sizeof(int) bytes.'
          }
        ]
      },
      {
        id: 'a01-ar-c03-declaration-init',
        title: 'AR-C03: Array Declaration and Initialization',
        content: `1. What is Array Declaration?
Array declaration means defining an array by specifying:
• Data type
• Array name
• Number of elements

Syntax:
data_type array_name[size];
Where:
• data_type specifies the type of elements.
• array_name specifies the name of the array.
• size specifies the number of elements.

Example: int numbers[5]; declares an integer array named numbers that can hold five integer values.
Other examples:
float prices[10];
char letters[5];
double values[8];

2. What is Array Initialization?
Array initialization means assigning initial values to array elements.

Method 1: Declaration with Complete Initialization
int numbers[5] = {10, 20, 30, 40, 50};
Here, all five elements are initialized (indices 0..4 hold 10, 20, 30, 40, 50).

Method 2: Initialization Without Specifying Size
int numbers[] = {10, 20, 30, 40};
Here, the compiler determines the array size from the number of supplied initializers. The array contains four elements.

Method 3: Partial Initialization
int numbers[5] = {10, 20};
The first two elements receive the specified values (10, 20). The remaining elements (indices 2, 3, 4) are initialized to zero (0, 0, 0).

Method 4: Initialize All Elements to Zero
int numbers[5] = {0};
All five elements are initialized to zero.

Important: A local array declared without an initializer does not automatically contain zero values. Its elements have indeterminate values.`,
        comparisonTable: {
          headers: ['Index', 'Complete Init ({10, 20, 30, 40, 50})', 'Partial Init ({10, 20})'],
          rows: [
            ['0', '10', '10'],
            ['1', '20', '20'],
            ['2', '30', '0'],
            ['3', '40', '0'],
            ['4', '50', '0']
          ]
        },
        codeBlocks: [
          {
            caption: 'Declaration & Four Initialization Methods',
            code: `// Declaration examples
int numbers[5];
float prices[10];
char letters[5];
double values[8];

// Method 1: Complete Initialization
int a[5] = {10, 20, 30, 40, 50};

// Method 2: Without Specifying Size (size inferred as 4)
int b[] = {10, 20, 30, 40};

// Method 3: Partial Initialization (remaining elements become 0)
int c[5] = {10, 20};

// Method 4: Initialize All Elements to Zero
int d[5] = {0};`,
            explanation: 'Shows all valid declaration and initialization patterns in C++. Uninitialized local arrays hold indeterminate values.'
          }
        ]
      },
      {
        id: 'a01-ar-c03-access-modify',
        title: 'AR-C03: Accessing, Modifying & Complete Program',
        content: `3. Accessing Array Elements
We can access an element using its array name and index.
Syntax: array_name[index];

4. Modifying an Array Element
An existing array element can be updated by assigning a new value to its index (e.g., numbers[2] = 100;).
Dry Run of numbers[2] = 100;:
• Initially: [10, 20, 30, 40, 50]
• Statement: numbers[2] = 100;
• After execution: [10, 20, 100, 40, 50]
Only the element at index 2 is changed.

Key Takeaways – AR-C03
• Declaration specifies the data type, array name, and size.
• Initialization assigns initial values to array elements.
• Array size can be inferred from the initializer.
• Partial initialization sets unspecified elements to zero.
• Elements can be accessed and modified using their indices.
• An array element must be accessed within valid bounds.`,
        dryRunTable: {
          headers: ['State', 'Index 0', 'Index 1', 'Index 2', 'Index 3', 'Index 4'],
          rows: [
            ['Initially', '10', '20', '30', '40', '50'],
            ['After numbers[2] = 100;', '10', '20', '100', '40', '50']
          ]
        },
        codeBlocks: [
          {
            caption: '3. Accessing Array Elements',
            code: `#include <iostream>
using namespace std;

int main()
{
    int numbers[5] = {10, 20, 30, 40, 50};

    cout << numbers[0] << endl;
    cout << numbers[2] << endl;
    cout << numbers[4] << endl;

    return 0;
}`,
            expectedOutput: `10
30
50`,
            explanation: 'Prints the first, third, and fifth elements using indices 0, 2, and 4.'
          },
          {
            caption: '4. Modifying an Array Element',
            code: `#include <iostream>
using namespace std;

int main()
{
    int numbers[5] = {10, 20, 30, 40, 50};

    numbers[2] = 100;

    cout << numbers[2];

    return 0;
}`,
            expectedOutput: '100',
            explanation: 'Updates index 2 from 30 to 100 and prints the modified value.'
          },
          {
            caption: '5. Complete Program: Declaration, Initialization and Access',
            code: `#include <iostream>
using namespace std;

int main()
{
    int marks[] = {85, 90, 78, 92, 88};

    cout << "Student marks:" << endl;

    cout << "Student 1: " << marks[0] << endl;
    cout << "Student 2: " << marks[1] << endl;
    cout << "Student 3: " << marks[2] << endl;
    cout << "Student 4: " << marks[3] << endl;
    cout << "Student 5: " << marks[4] << endl;

    return 0;
}`,
            expectedOutput: `Student marks:
Student 1: 85
Student 2: 90
Student 3: 78
Student 4: 92
Student 5: 88`,
            explanation: 'Demonstrates inferred-size initialization and sequential index access.'
          }
        ]
      },
      {
        id: 'a01-ar-c04-forward-backward',
        title: 'AR-C04: Array Traversal — Forward and Backward Traversal',
        content: `1. What is Array Traversal?
Array traversal is the process of visiting each element of an array one by one.
During traversal, we can perform operations such as:
• Displaying all elements.
• Calculating the sum.
• Counting elements that satisfy a condition.
• Finding the maximum or minimum value.
Traversal is commonly performed using loops.

2. Forward Traversal
Forward traversal means visiting array elements from the first element to the last element.
For an array containing five elements, the visiting order is:
Index: 0 → 1 → 2 → 3 → 4
Value: 10 → 20 → 30 → 40 → 50

Algorithm:
1. Start from index 0.
2. Visit the current element.
3. Increase the index by 1.
4. Continue until the last valid index is reached.
When i becomes 5, the condition i < 5 becomes false, so the loop stops.

3. Backward Traversal
Backward traversal means visiting array elements from the last element to the first element.
For an array containing five elements, the visiting order is:
Index: 4 → 3 → 2 → 1 → 0
Value: 50 → 40 → 30 → 20 → 10

Algorithm:
1. Start from the last valid index.
2. Visit the current element.
3. Decrease the index by 1.
4. Continue until index 0 is reached.
When i becomes -1, the condition i >= 0 becomes false, and the loop stops.`,
        dryRunTable: {
          headers: ['Direction & Iteration', 'i', 'A[i]', 'Printed Value'],
          rows: [
            ['Forward — Iteration 1', '0', '10', '10'],
            ['Forward — Iteration 2', '1', '20', '20'],
            ['Forward — Iteration 3', '2', '30', '30'],
            ['Forward — Iteration 4', '3', '40', '40'],
            ['Forward — Iteration 5', '4', '50', '50'],
            ['Backward — Iteration 1', '4', '50', '50'],
            ['Backward — Iteration 2', '3', '40', '40'],
            ['Backward — Iteration 3', '2', '30', '30'],
            ['Backward — Iteration 4', '1', '20', '20'],
            ['Backward — Iteration 5', '0', '10', '10']
          ]
        },
        codeBlocks: [
          {
            caption: 'C++ Program: Forward Traversal',
            code: `#include <iostream>
using namespace std;

int main()
{
    int A[5] = {10, 20, 30, 40, 50};

    for (int i = 0; i < 5; i++)
    {
        cout << A[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '10 20 30 40 50',
            explanation: 'Loops from i = 0 to i = 4 (while i < 5), printing each element.'
          },
          {
            caption: 'C++ Program: Backward Traversal',
            code: `#include <iostream>
using namespace std;

int main()
{
    int A[5] = {10, 20, 30, 40, 50};

    for (int i = 4; i >= 0; i--)
    {
        cout << A[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '50 40 30 20 10',
            explanation: 'Loops from the last valid index i = 4 down to i = 0 (while i >= 0).'
          }
        ]
      },
      {
        id: 'a01-ar-c04-sizeof-sum',
        title: 'AR-C04: Traversal Using sizeof & Calculating the Sum',
        content: `4. Traversal Using the Array Size
Instead of writing the array size manually, we can calculate the number of elements using sizeof:
• sizeof(A) returns the total number of bytes occupied by the array.
• sizeof(A[0]) returns the number of bytes occupied by one element.
• Therefore: int n = sizeof(A) / sizeof(A[0]); calculates the number of elements in this array.
Important note: This calculation works here because A is an actual array in the same scope, not a function parameter that has been converted to a pointer.

5. Traversal to Calculate the Sum
Traversal is not limited to displaying elements. We can also process every element.
Example: A = {10, 20, 30, 40, 50}. Initially sum = 0.
After adding all elements through traversal, Final result: Sum = 150.

Key Takeaways – AR-C04
• Traversal means visiting array elements one by one.
• Forward traversal starts at index 0.
• Backward traversal starts at the last valid index.
• Loops are commonly used for array traversal.
• Traversal can be used to display or process array elements.
• Traversing all n elements requires linear time, O(n).`,
        dryRunTable: {
          headers: ['Iteration', 'A[i]', 'Calculation', 'New Sum'],
          rows: [
            ['1', '10', '0 + 10', '10'],
            ['2', '20', '10 + 20', '30'],
            ['3', '30', '30 + 30', '60'],
            ['4', '40', '60 + 40', '100'],
            ['5', '50', '100 + 50', '150']
          ]
        },
        codeBlocks: [
          {
            caption: '4. Traversal Using sizeof',
            code: `#include <iostream>
using namespace std;

int main()
{
    int A[] = {5, 10, 15, 20, 25};

    int n = sizeof(A) / sizeof(A[0]);

    for (int i = 0; i < n; i++)
    {
        cout << A[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '5 10 15 20 25',
            explanation: 'Computes n = sizeof(A) / sizeof(A[0]) in the declaring scope and iterates i from 0 to n - 1.'
          },
          {
            caption: '5. Traversal to Calculate the Sum',
            code: `#include <iostream>
using namespace std;

int main()
{
    int A[5] = {10, 20, 30, 40, 50};
    int sum = 0;

    for (int i = 0; i < 5; i++)
    {
        sum = sum + A[i];
    }

    cout << "Sum = " << sum;

    return 0;
}`,
            expectedOutput: 'Sum = 150',
            explanation: 'Accumulates each element into sum initialized to 0.'
          }
        ]
      },
      {
        id: 'a01-ar-c05-complexity-overview',
        title: 'AR-C05: Time Complexity, Auxiliary Space & Operation Complexities',
        content: `1. What is Time Complexity?
Time complexity describes how the number of operations performed by an algorithm grows as the input size increases. It helps us understand how an operation performs when the array becomes larger.
For example:
• An operation that takes approximately the same number of steps regardless of array size has constant time complexity, O(1).
• An operation that processes every element of an array of size n has linear time complexity, O(n).
Time complexity is generally expressed using Big O notation.

2. What is Space Complexity?
Space complexity describes how much additional memory an algorithm requires as the input size increases.
In this note, we focus on auxiliary space, which means the extra memory used by an operation apart from the input array itself.
For example, using one integer variable such as i or sum requires constant auxiliary space, O(1).

3. Complexity of Basic Array Operations
Let n represent the number of elements currently stored in an array.
*Note on Insertion at the end: The O(1) insertion-at-end result assumes that the array has available capacity and the logical size can be increased. If the array is full, a new allocation and copying may be required in a dynamic-array implementation.

4. Understanding Access Complexity – O(1)
Consider: int A[5] = {10, 20, 30, 40, 50}; cout << A[3];
The system directly calculates the address of index 3. It does not need to visit indices 0, 1, and 2 first. Time Complexity: O(1).

5. Understanding Update Complexity – O(1)
Consider: A[2] = 100;
The element at index 2 is directly updated. The system does not need to modify every other element. Time Complexity: O(1).

6. Understanding Traversal Complexity – O(n)
The loop for (int i = 0; i < n; i++) { cout << A[i] << " "; } visits all n elements:
• 5 elements -> 5 iterations
• 100 elements -> 100 iterations
• 1,000 elements -> 1,000 iterations
The number of operations grows proportionally with the number of elements. Time Complexity: O(n).`,
        comparisonTable: {
          headers: ['Operation', 'Time Complexity', 'Explanation'],
          rows: [
            ['Access by index', 'O(1)', 'Directly accesses the requested index'],
            ['Update by index', 'O(1)', 'Directly modifies the requested element'],
            ['Traversal', 'O(n)', 'Visits all elements'],
            ['Linear search', 'O(n)', 'May need to inspect every element'],
            ['Insertion at the end', 'O(1)*', 'If an unused position is already available'],
            ['Insertion at the beginning', 'O(n)', 'Existing elements must be shifted'],
            ['Insertion in the middle', 'O(n)', 'Some elements must be shifted'],
            ['Deletion at the end', 'O(1)', 'Reduces the logical element count'],
            ['Deletion at the beginning', 'O(n)', 'Remaining elements must be shifted'],
            ['Deletion in the middle', 'O(n)', 'Remaining elements after the deleted position must be shifted']
          ]
        },
        codeBlocks: [
          {
            caption: 'Access O(1), Update O(1), Traversal O(n) Snippets',
            code: `// Access - O(1)
int A[5] = {10, 20, 30, 40, 50};
cout << A[3];

// Update - O(1)
A[2] = 100;

// Traversal - O(n)
for (int i = 0; i < n; i++)
{
    cout << A[i] << " ";
}`,
            explanation: 'Access and update perform direct address calculation in O(1) time; traversal visits every element in O(n) time.'
          }
        ]
      },
      {
        id: 'a01-ar-c05-shift-cases-space',
        title: 'AR-C05: Insertion, Deletion, Best/Worst Case & Auxiliary Space',
        content: `7. Understanding Insertion Complexity
Insertion means adding an element at a particular position in an array.
Consider A = {10, 20, 30, 40, 50}. Suppose we want to insert 25 at index 2.
The elements after index 2 must move one position to the right:
• Before insertion: Index 0..4 -> Value 10, 20, 30, 40, 50
• After insertion:  Index 0..5 -> Value 10, 20, 25, 30, 40, 50
The values 30, 40, and 50 need to be shifted.
Therefore, insertion at the beginning or middle takes O(n) time in the worst case.
If we insert at the end and the array has an available position, no existing elements need to move. That operation takes O(1) time.

8. Understanding Deletion Complexity
Deletion means removing an element from an array.
Consider A = {10, 20, 30, 40, 50}. Suppose we delete the element at index 2.
The remaining elements after index 2 must move one position to the left:
• Before deletion: Index 0..4 -> Value 10, 20, 30, 40, 50
• After deletion:  Index 0..3 -> Value 10, 20, 40, 50
The values 40 and 50 are shifted to fill the gap.
Therefore, deletion from the beginning or middle takes O(n) time in the worst case.
Deleting the last element only requires reducing the logical size, so it takes O(1) time.

9. Best Case and Worst Case
Some operations have different execution costs depending on the situation.
For example, consider searching for a value in A = {10, 20, 30, 40, 50} using linear search:
• Best case: Searching for 10 — the first element matches immediately -> O(1).
• Worst case: Searching for 50 (last position) or absent — must inspect all five elements -> O(n).
The average case for linear search is also O(n). (The actual linear search algorithm is studied in A02 under AR-C09.)

10. Auxiliary Space Complexity of Basic Operations
These values describe the extra space used by basic in-place operations, excluding the memory already occupied by the array:
• Access by index: O(1) — No additional data structure is required
• Update by index: O(1) — Uses only a constant amount of extra memory
• Traversal: O(1) — Uses a loop variable
• Sum calculation during traversal: O(1) — Uses a fixed number of variables
• Insertion by shifting: O(1) — Can shift elements within the same array
• Deletion by shifting: O(1) — Can shift elements within the same array

Key Takeaways – AR-C05
• Time complexity describes how execution cost grows with input size.
• Auxiliary space complexity describes the extra memory used by an operation.
• Indexed access and update take O(1) time.
• Traversal takes O(n) time.
• Insertion and deletion at the beginning or middle generally take O(n) time because of shifting.
• Insertion at the end can take O(1) when capacity is available.
• Linear search has O(1) best-case and O(n) worst-case time complexity.`,
        comparisonTable: {
          headers: ['Operation / Case', 'Time / Space Complexity', 'Reason / Situation'],
          rows: [
            ['Linear search — Best case', 'O(1) time', 'Element is at the first position'],
            ['Linear search — Worst case', 'O(n) time', 'Element is at the last position or absent'],
            ['Access by index (Space)', 'O(1) auxiliary space', 'No additional data structure is required'],
            ['Update by index (Space)', 'O(1) auxiliary space', 'Uses only a constant amount of extra memory'],
            ['Traversal (Space)', 'O(1) auxiliary space', 'Uses a loop variable'],
            ['Sum calculation during traversal (Space)', 'O(1) auxiliary space', 'Uses a fixed number of variables'],
            ['Insertion by shifting (Space)', 'O(1) auxiliary space', 'Can shift elements within the same array'],
            ['Deletion by shifting (Space)', 'O(1) auxiliary space', 'Can shift elements within the same array']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Accessing index n on an array of size n (e.g., int A[5]; A[5];)',
        problem: 'In C++, valid indices for an array of size n are 0 to n - 1. Index 5 refers to a sixth element and causes undefined behavior (wrong results, memory corruption, or crashes).',
        correction: 'Always ensure index satisfies 0 <= index <= n - 1 (last valid index is n - 1).'
      },
      {
        mistake: 'Using a local array declared without an initializer (int numbers[5];) expecting zeros',
        problem: 'A local array declared without an initializer does not automatically contain zero values; its elements hold indeterminate values.',
        correction: 'Initialize explicitly, e.g., int numbers[5] = {0}; to set all elements to zero.'
      },
      {
        mistake: 'Confusing 1-based human position with 0-based C++ array index',
        problem: 'Accessing numbers[4] for the 4th element actually reads the 5th element.',
        correction: 'Use Index = Position - 1 (so the 4th element is numbers[3]).'
      },
      {
        mistake: 'Using sizeof(A) / sizeof(A[0]) inside a function receiving int A[]',
        problem: 'sizeof(A) / sizeof(A[0]) only returns the element count when A is an actual array in the same scope, not a function parameter converted to a pointer.',
        correction: 'Compute n in the array-declaring scope and pass n explicitly as a parameter.'
      }
    ],
    dsaConnection: {
      explanation: 'A01 establishes concepts AR-C01 through AR-C05 (contiguous storage, address arithmetic, declaration/initialization, traversal, and operation complexities), which directly support searching, insertion/deletion algorithms, problem solving, and higher-level data structures.',
      structureUsage: [
        { structure: 'AR-C01 to AR-C05 Summary', usage: 'AR-C01 (Introduction & Properties), AR-C02 (Memory Layout & Indexing), AR-C03 (Declaration & Initialization), AR-C04 (Array Traversal), AR-C05 (Array Operation Complexity).' },
        { structure: 'Next Note Link (A02)', usage: 'A02 builds directly on AR-C04 & AR-C05 to implement insertion, deletion, Linear Search (AR-C09), and Binary Search (AR-C30).' }
      ]
    },
    practiceQuestions: [
      {
        id: 'a01-q1',
        type: 'conceptual',
        question: 'Section A — Q1: What is an array? Give one real-world example.',
        correctAnswer: 'An array is a collection of elements of the same data type stored in contiguous memory locations under one variable name. Example: storing the marks of 100 students in int marks[100].',
        explanation: 'Arrays group homogeneous items side-by-side in RAM so they can be indexed and processed with loops (e.g., student marks, employee salaries, daily temperatures, product prices, roll numbers).'
      },
      {
        id: 'a01-q2',
        type: 'conceptual',
        question: 'Section A — Q2: Why are arrays useful when storing multiple values?',
        correctAnswer: 'They store multiple homogeneous values under one variable name, allow direct O(1) indexed access, work cleanly with loops, organize data contiguously in memory, and power searching/sorting algorithms.',
        explanation: 'Managing 100 separate variables is impractical; one array name plus an index lets loops process arbitrary numbers of items uniformly.'
      },
      {
        id: 'a01-q3',
        type: 'conceptual',
        question: 'Section A — Q3: Explain any four properties of arrays.',
        correctAnswer: '1) Homogeneous elements (same data type), 2) Contiguous memory allocation (consecutive memory addresses), 3) Fixed number of elements (capacity fixed at declaration for standard arrays), 4) Indexed access (direct access via 0-based index) / Same name for multiple elements.',
        explanation: 'All five properties define how C++ fixed-size arrays behave in memory and syntax.'
      },
      {
        id: 'a01-q4',
        type: 'conceptual',
        question: 'Section A — Q4: What is contiguous memory allocation?',
        correctAnswer: 'Contiguous memory allocation means array elements are stored in consecutive, adjacent memory locations one right after another without gaps.',
        explanation: 'For example, if an int occupies 4 bytes and starts at address 1000, consecutive elements sit at 1000, 1004, 1008, 1012, 1016.'
      },
      {
        id: 'a01-q5',
        type: 'conceptual',
        question: 'Section A — Q5: Why does array indexing start from zero in C++?',
        correctAnswer: 'Because the index acts as an offset from the base address: Address(A[i]) = Base Address + (i × Element Size). At i = 0, the offset is 0, directly giving the base address without subtracting 1.',
        explanation: 'The first element sits at the base address (0 elements away), so index 0 matches the hardware offset calculation.'
      },
      {
        id: 'a01-q6',
        type: 'conceptual',
        question: "Section A — Q6: What is the difference between an array's index and its position?",
        correctAnswer: 'Position is 1-based for human-friendly counting (1st, 2nd, 3rd...), while C++ array index is 0-based (0, 1, 2...). Relationship: Index = Position - 1 and Position = Index + 1.',
        explanation: 'For example, the 4th element (position 4) is accessed at index 4 - 1 = 3 (numbers[3]).'
      },
      {
        id: 'a01-q7',
        type: 'conceptual',
        question: 'Section A — Q7: What is a base address?',
        correctAnswer: 'The base address is the memory address of the first element of an array (&A[0]). In most C++ expressions, the array name A converts to a pointer to this first element.',
        explanation: 'All other element addresses are computed by adding i × Size of Each Element to the base address.'
      },
      {
        id: 'a01-q8',
        type: 'conceptual',
        question: 'Section A — Q8: What happens when an invalid array index is accessed?',
        correctAnswer: 'Accessing an array outside its valid bounds (0 to n - 1) results in undefined behavior in C++: it may produce incorrect results, corrupt memory, or crash the program.',
        explanation: 'C++ raw arrays do not perform automatic bounds checking at runtime.'
      },
      {
        id: 'a01-q9',
        type: 'conceptual',
        question: 'Section A — Q9: Differentiate between array declaration and initialization.',
        correctAnswer: 'Declaration defines an array by specifying its data type, name, and size (e.g., int numbers[5];), whereas initialization assigns initial values to its elements at declaration time (e.g., int numbers[5] = {10, 20, 30, 40, 50};).',
        explanation: 'A local array declared without initialization contains indeterminate values until assigned.'
      },
      {
        id: 'a01-q10',
        type: 'conceptual',
        question: 'Section A — Q10: What is array traversal?',
        correctAnswer: 'Array traversal is the process of visiting each element of an array one by one (typically using loops) to display or process elements, calculate sums, count values, or find min/max.',
        explanation: 'Traversal visits all n elements in O(n) linear time.'
      },
      {
        id: 'a01-q11',
        type: 'predict_output',
        question: 'Section B — Q11: An integer array has a base address of 1000. Assuming each integer occupies 4 bytes, calculate the address of A[4].',
        correctAnswer: '1016',
        explanation: 'Address of A[4] = Base Address + (i × Element Size) = 1000 + (4 × 4) = 1000 + 16 = 1016.'
      },
      {
        id: 'a01-q12',
        type: 'predict_output',
        question: 'Section B — Q12: An array contains 12 elements. What are its first and last valid indices?',
        correctAnswer: 'First valid index = 0; Last valid index = 11.',
        explanation: 'For an array of size n = 12, valid indices run from 0 to n - 1 = 11.'
      },
      {
        id: 'a01-q13',
        type: 'predict_output',
        question: 'Section B — Q13: If an element is at position 6, what is its index?',
        correctAnswer: '5',
        explanation: 'Index = Position - 1 = 6 - 1 = 5.'
      },
      {
        id: 'a01-q14',
        type: 'predict_output',
        question: 'Section B — Q14: An array has a base address of 2000, and each element occupies 8 bytes. Find the address of A[3].',
        correctAnswer: '2024',
        explanation: 'Address of A[3] = 2000 + (3 × 8) = 2000 + 24 = 2024.'
      },
      {
        id: 'a01-q15',
        type: 'coding',
        question: 'Section C — Q15: Write a C++ program to declare and initialize an integer array with five values.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    cout << arr[0] << " " << arr[1] << " " << arr[2] << " " << arr[3] << " " << arr[4];
    return 0;
}`,
        explanation: 'Declares int arr[5] and initializes all 5 elements using brace initialization.'
      },
      {
        id: 'a01-q16',
        type: 'coding',
        question: 'Section C — Q16: Write a C++ program to display all array elements using forward traversal.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int A[5] = {10, 20, 30, 40, 50};
    int n = sizeof(A) / sizeof(A[0]);
    for (int i = 0; i < n; i++) {
        cout << A[i] << " ";
    }
    return 0;
}`,
        explanation: 'Starts from index 0 and increments i until i < n to print 10 20 30 40 50.'
      },
      {
        id: 'a01-q17',
        type: 'coding',
        question: 'Section C — Q17: Write a C++ program to display all array elements using backward traversal.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int A[5] = {10, 20, 30, 40, 50};
    int n = sizeof(A) / sizeof(A[0]);
    for (int i = n - 1; i >= 0; i--) {
        cout << A[i] << " ";
    }
    return 0;
}`,
        explanation: 'Starts from the last valid index n - 1 and decrements down to 0 to print 50 40 30 20 10.'
      },
      {
        id: 'a01-q18',
        type: 'coding',
        question: 'Section C — Q18: Write a C++ program to calculate the sum of all elements using traversal.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int A[5] = {10, 20, 30, 40, 50};
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum = sum + A[i];
    }
    cout << "Sum = " << sum;
    return 0;
}`,
        explanation: 'Initializes sum = 0 and adds each A[i] during forward traversal, printing Sum = 150.'
      },
      {
        id: 'a01-q19',
        type: 'coding',
        question: 'Section C — Q19: Write a C++ program to update the element at index 2 and display the modified array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int A[5] = {10, 20, 30, 40, 50};
    A[2] = 100;
    for (int i = 0; i < 5; i++) {
        cout << A[i] << " ";
    }
    return 0;
}`,
        explanation: 'Assigns A[2] = 100 in O(1) time and traverses the array to print 10 20 100 40 50.'
      },
      {
        id: 'a01-q20',
        type: 'conceptual',
        question: 'Section D — Q20: What is time complexity?',
        correctAnswer: 'Time complexity describes how the number of operations performed by an algorithm grows as the input size increases, usually expressed using Big O notation (e.g., O(1), O(n)).',
        explanation: 'It allows comparing how algorithms scale when the array becomes larger.'
      },
      {
        id: 'a01-q21',
        type: 'conceptual',
        question: 'Section D — Q21: What is auxiliary space complexity?',
        correctAnswer: 'Auxiliary space complexity describes the extra memory used by an algorithm or operation as input size grows, excluding the memory already occupied by the input array itself.',
        explanation: 'For example, using fixed loop or accumulator variables such as i and sum takes O(1) auxiliary space.'
      },
      {
        id: 'a01-q22',
        type: 'conceptual',
        question: 'Section D — Q22: Why does accessing an array element by index take O(1) time?',
        correctAnswer: 'Because array elements are stored in contiguous memory, the system computes the exact memory address directly via Base Address + (i × Element Size) without visiting prior elements.',
        explanation: 'Address arithmetic takes constant steps regardless of how large n is.'
      },
      {
        id: 'a01-q23',
        type: 'conceptual',
        question: 'Section D — Q23: Why does traversal take O(n) time?',
        correctAnswer: 'Traversal visits every one of the n elements in the array once, so the number of iterations grows proportionally with n.',
        explanation: '5 elements take 5 iterations, 100 take 100, and 1,000 take 1,000 — linear growth O(n).'
      },
      {
        id: 'a01-q24',
        type: 'conceptual',
        question: 'Section D — Q24: Why does insertion at the beginning require O(n) time?',
        correctAnswer: 'To insert an element at index 0 while preserving order, all n existing elements must be shifted one position to the right.',
        explanation: 'Shifting all n elements scales linearly with the array size, giving O(n) time.'
      },
      {
        id: 'a01-q25',
        type: 'conceptual',
        question: 'Section D — Q25: Compare the time complexity of accessing, updating, and traversing an array.',
        correctAnswer: 'Accessing by index is O(1), updating by index is O(1), and traversing the entire array is O(n).',
        explanation: 'Access and update jump directly to one index via address calculation, whereas traversal must visit all n elements.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'AR-C01: Introduction and Properties', remember: 'Homogeneous, contiguous, fixed-capacity, 0-indexed collection under one name.' },
        { term: 'AR-C02: Memory Layout & Indexing', remember: 'Address of A[i] = Base Address + (i × Element Size); valid indices 0..n-1.' },
        { term: 'AR-C03: Declaration & Initialization', remember: 'int a[5] = {10,20}; zero-fills remainder; uninitialized local arrays hold indeterminate values.' },
        { term: 'AR-C04: Array Traversal', remember: 'Forward (0 to n-1) & backward (n-1 to 0); sizeof(A)/sizeof(A[0]) works only in declaring scope.' },
        { term: 'AR-C05: Operation Complexity', remember: 'Access/Update/End-Insert(w/ cap)/End-Delete = O(1); Traversal/Mid-Beg Shift/Linear Search = O(n).' }
      ],
      rules: [
        'Last valid index = n - 1; Index = Position - 1; Position = Index + 1.',
        'Address of A[i] = Base Address + (i × Element Size).',
        'Number of elements in an actual array in current scope = sizeof(A) / sizeof(A[0]).',
        'Access, Update, Insertion at end (if capacity available), Deletion at end: O(1) time, O(1) auxiliary space.',
        'Traversal, Linear search (worst case), Insertion/Deletion at beginning or middle: O(n) time, O(1) auxiliary space.'
      ]
    },
    furtherLearning: {
      nextTopic: 'A02 — Array Operations and Searching',
      nextTopicId: 'A02',
      references: [
        { title: 'cppreference — Array declaration', url: 'https://en.cppreference.com/w/cpp/language/array' },
        { title: 'GeeksforGeeks — Array Data Structure', url: 'https://www.geeksforgeeks.org/dsa/array-data-structure-guide/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/A01 - Introduction to Arrays and Basic Operations.pdf',
      filename: 'A01 - Introduction to Arrays and Basic Operations.pdf'
    }
  },

  // =========================================================================
  // A02: Array Operations and Searching (29-Page PDF)
  // =========================================================================
  {
    id: 'A02',
    category: 'core_dsa',
    moduleId: 'arrays',
    moduleName: 'Arrays & Contiguous Memory',
    title: 'A02 — Array Operations and Searching',
    subtitle: 'Module: Arrays | Concepts Covered: AR-C04 to AR-C09, AR-C30 | Programming Language: C++ (C++17)',
    language: 'C++ (C++17)',
    level: 'Beginner',
    estimatedStudyTime: '80–100 mins',
    purpose: 'Master array traversal, operation complexity, direct index access and update, insertion and deletion (end, beginning, specific position), Linear Search (first & all occurrences), and Binary Search (iterative and recursive).',
    keyMotto: 'Access and update run in O(1); shifting for middle/beginning insertion or deletion takes O(n); Binary Search cuts sorted search ranges in half in O(log n).',
    conceptTags: [
      'AR-C04',
      'AR-C05',
      'AR-C06',
      'AR-C07',
      'AR-C08',
      'AR-C09',
      'AR-C30',
      'traversal',
      'insertion',
      'deletion',
      'linear_search',
      'binary_search',
      'recursion'
    ],
    prerequisiteTags: [
      'AR-C01',
      'AR-C02',
      'AR-C03',
      'loops',
      'functions'
    ],
    recommendedWhen: [
      'Implementing insertion and deletion at the beginning, middle, or end of a fixed-capacity array',
      'Distinguishing array capacity from logical size',
      'Implementing Linear Search (single match and all occurrences)',
      'Implementing iterative and recursive Binary Search without integer overflow in mid'
    ],
    learningObjectives: [
      'Traverse an array and understand the cost of common array operations.',
      'Access and update array elements using their indices.',
      'Insert elements at different positions in an array.',
      'Delete elements from an array.',
      'Search for an element using Linear Search.',
      'Search for an element using Binary Search.',
      'Understand the differences between Linear Search and Binary Search.'
    ],
    prerequisites: [
      'A01 — Introduction to Arrays and Basic Operations (AR-C01 to AR-C05)',
      'Basic C++ loops, conditionals, and functions (for recursive Binary Search)'
    ],
    introduction: {
      whatIsIt: 'Core array operations build on contiguous indexed storage to traverse elements, read or update any index directly, insert or delete elements by managing logical size and element shifts, and locate target values using either Linear Search or Binary Search.',
      whyNeeded: [
        'Traversal powers displaying, summing, counting, and finding values across all elements.',
        'Understanding size vs. capacity prevents out-of-bounds writes when inserting or deleting.',
        'Linear Search handles unsorted arrays and finding all occurrences.',
        'Binary Search achieves O(log n) search speed on large sorted arrays.'
      ],
      analogy: 'Linear Search is like checking every locker in a hallway from left to right; Binary Search is like opening a dictionary at the exact middle page and discarding half of the remaining pages at each step.'
    },
    sections: [
      {
        id: 'a02-traversal',
        title: '1. Array Traversal (AR-C04)',
        content: `1.1 What Is Array Traversal?
Array traversal is the process of visiting each element of an array one by one to perform an operation.
During traversal, we can:
• Display all elements.
• Calculate the sum of elements.
• Count elements satisfying a condition.
• Find particular values.
• Process or modify elements.

Example: Array 10 20 30 40 50 -> Traversing the array means visiting: 10 → 20 → 30 → 40 → 50.

1.2 Forward Traversal
Forward traversal means accessing elements from the first index to the last index.
Algorithm:
1. Start from index 0.
2. Access the current element.
3. Move to the next index.
4. Continue until the last element is reached.

1.3 Backward Traversal
Backward traversal means accessing elements from the last index to the first index.

1.4 Traversal to Calculate the Sum
Traversal can also be used to perform calculations on array elements (e.g., sum += arr[i]).

1.5 Complexity of Array Traversal
If an array contains n elements, a complete traversal visits every element once.
• Time Complexity: O(n)
• Auxiliary Space: O(1)
Key Point: Traversal is a fundamental operation used in many array problems.`,
        codeBlocks: [
          {
            caption: '1.2 Forward Traversal',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '10 20 30 40 50',
            explanation: 'Visits indices 0 through n - 1 in ascending order.'
          },
          {
            caption: '1.3 Backward Traversal',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    for (int i = n - 1; i >= 0; i--) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '50 40 30 20 10',
            explanation: 'Starts at index n - 1 and decrements down to 0.'
          },
          {
            caption: '1.4 Traversal to Calculate the Sum',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int sum = 0;

    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }

    cout << "Sum = " << sum;

    return 0;
}`,
            expectedOutput: 'Sum = 150',
            explanation: 'Accumulates every element into sum in a single O(n) pass.'
          }
        ]
      },
      {
        id: 'a02-operation-complexity',
        title: '2. Array Operation Complexity (AR-C05)',
        content: `2.1 What Is Operation Complexity?
Operation complexity describes how much time or additional memory an operation requires as the input size increases.
For arrays, common operations include:
• Accessing elements
• Updating elements
• Traversing elements
• Searching for values
• Inserting elements
• Deleting elements

2.3 Understanding Time Complexity Through Examples
Consider an array: 10 20 30 40 50
• Example 1: Accessing an Element — cout << arr[2]; The element at index 2 can be accessed directly. Time Complexity: O(1).
• Example 2: Traversing an Array — for (int i = 0; i < n; i++) { cout << arr[i]; } Every element is visited. Time Complexity: O(n).
• Example 3: Inserting an Element — When inserting an element at the beginning, existing elements must shift to make space. Time Complexity: O(n).

2.4 Auxiliary Space Complexity
Auxiliary space is the extra memory used by an algorithm, excluding the input array.
For example: int maximum = arr[0]; Only one additional variable is used. Auxiliary Space: O(1).
If an additional array of size n is created, the auxiliary space is O(n).

Key Point: Time complexity measures execution growth, while auxiliary space complexity measures additional memory usage.`,
        comparisonTable: {
          headers: ['Operation', 'Time Complexity', 'Explanation'],
          rows: [
            ['Access', 'O(1)', 'Direct access using an index'],
            ['Update', 'O(1)', 'Direct modification using an index'],
            ['Traversal', 'O(n)', 'Visits every element'],
            ['Linear Search', 'O(n) worst case', 'May examine every element'],
            ['Binary Search', 'O(log n)', 'Repeatedly halves the search range'],
            ['Insertion at the end', 'O(1)', 'If unused capacity is available'],
            ['Insertion at beginning or middle', 'O(n)', 'Elements may need to shift'],
            ['Deletion at the end', 'O(1)', 'Removes the last logical element'],
            ['Deletion at beginning or middle', 'O(n)', 'Elements may need to shift']
          ]
        },
        codeBlocks: [
          {
            caption: '2.3 & 2.4 Complexity Examples',
            code: `// Example 1: Accessing an Element - O(1)
cout << arr[2];

// Example 2: Traversing an Array - O(n)
for (int i = 0; i < n; i++) {
    cout << arr[i];
}

// 2.4 Auxiliary Space - O(1)
int maximum = arr[0];`,
            explanation: 'Direct index access takes O(1); full traversal takes O(n); a scalar variable uses O(1) auxiliary space while allocating a new array of size n uses O(n).'
          }
        ]
      },
      {
        id: 'a02-access-update',
        title: '3. Accessing and Updating Array Elements (AR-C06)',
        content: `3.1 Accessing Array Elements
Accessing means retrieving the value stored at a particular index. Array indices in C++ start from 0.
Example:
Index: 0 1 2 3 4
Array: 10 20 30 40 50
To access the element at index 2: cout << arr[2]; -> Output: 30.

3.2 Updating Array Elements
Updating means changing the value stored at a particular index.
Example: arr[2] = 100;
• Before updating: 10 20 30 40 50
• After updating:  10 20 100 40 50

3.3 Complexity
Both accessing and updating an element take O(1) time and O(1) auxiliary space.

Important: Direct indexing is efficient because the address of an array element can be calculated using its base address and index.
Always use a valid index between 0 and n - 1. Accessing outside the array bounds causes undefined behavior in C++.`,
        comparisonTable: {
          headers: ['Operation', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Accessing an element', 'O(1)', 'O(1)'],
            ['Updating an element', 'O(1)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '3.2 Accessing and Updating an Element',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    cout << "Original element: " << arr[2] << endl;

    arr[2] = 100;

    cout << "Updated element: " << arr[2] << endl;

    cout << "Updated array: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: `Original element: 30
Updated element: 100
Updated array: 10 20 100 40 50`,
            explanation: 'Reads arr[2] (30), updates arr[2] to 100 in O(1), and prints the updated array.'
          }
        ]
      },
      {
        id: 'a02-insertion',
        title: '4. Insertion in Arrays (AR-C07)',
        content: `4.1 What Is Array Insertion?
Insertion means adding a new element at a specified position in an array.
Example:
Original array: 10 20 30 40
Insert 25 at position 3: 10 20 25 30 40
The elements from the insertion position onward must shift one position to the right.

4.2 Understanding Size and Capacity
Before insertion, understand two important terms:
• Capacity: The total number of elements an array can hold.
• Logical Size: The number of elements currently stored in the array.
Example: int arr[10] = {10, 20, 30, 40};
• Capacity = 10
• Logical Size = 4
• Unused positions = 6
The array has enough capacity to insert another element. A built-in fixed-size C++ array cannot automatically grow beyond its declared capacity.

4.3 Insertion at the End
When unused capacity is available, insertion at the end requires placing the new value at the next available index (arr[size] = newElement; size++;). Time Complexity: O(1).

4.4 Insertion at the Beginning
To insert an element at the beginning, all existing elements must shift one position to the right.
Example: Original: 10 20 30 40 -> Insert 5 -> 5 10 20 30 40.
Algorithm:
1. Check whether unused capacity is available.
2. Start from the last existing element.
3. Shift each element one position to the right.
4. Insert the new element at index 0.
5. Increase the logical size.
Time Complexity: O(n).

4.5 Insertion at a Specific Position
Suppose we want to insert 25 at position 3 into 10 20 30 40 -> Result: 10 20 25 30 40.
Here, the position is 1-based, while the array index is 0-based.
Therefore: Index = Position - 1 -> Index = 3 - 1 = 2.
Algorithm:
1. Check whether the array has free capacity.
2. Check whether the position is valid.
3. Convert the position into an index.
4. Shift elements towards the right.
5. Place the new element at the required index.
6. Increase the logical size.

4.6 Complexity of Insertion
Auxiliary Space: O(1).
Key Point: Insertion at the beginning or middle requires shifting elements to create an empty position.`,
        comparisonTable: {
          headers: ['Position', 'Time Complexity'],
          rows: [
            ['End, with available capacity', 'O(1)'],
            ['Beginning', 'O(n)'],
            ['Middle', 'O(n)']
          ]
        },
        codeBlocks: [
          {
            caption: '4.3 Insertion at the End',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40};
    int size = 4;

    int newElement = 50;

    arr[size] = newElement;
    size++;

    cout << "Array after insertion: ";

    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Array after insertion: 10 20 30 40 50',
            explanation: 'Places 50 at index size (4) and increments size in O(1) time.'
          },
          {
            caption: '4.4 Insertion at the Beginning',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40};
    int size = 4;

    int newElement = 5;

    if (size < 10) {
        for (int i = size; i > 0; i--) {
            arr[i] = arr[i - 1];
        }

        arr[0] = newElement;
        size++;
    }

    cout << "Array after insertion: ";

    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '5 10 20 30 40',
            explanation: 'Shifts elements from right to left (i = size down to 1) so no values are overwritten, then inserts at index 0.'
          },
          {
            caption: '4.5 Insertion at a Specific Position',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40};
    int size = 4;

    int newElement = 25;
    int position = 3;

    if (size < 10 && position >= 1 && position <= size + 1) {

        int index = position - 1;

        for (int i = size; i > index; i--) {
            arr[i] = arr[i - 1];
        }

        arr[index] = newElement;
        size++;

        cout << "Array after insertion: ";

        for (int i = 0; i < size; i++) {
            cout << arr[i] << " ";
        }
    }
    else {
        cout << "Invalid position or insufficient capacity";
    }

    return 0;
}`,
            expectedOutput: 'Array after insertion: 10 20 25 30 40',
            explanation: 'Validates capacity (size < 10) and 1-based position (1 <= position <= size + 1), converts to 0-based index, shifts right, and inserts.'
          }
        ]
      },
      {
        id: 'a02-deletion',
        title: '5. Deletion from Arrays (AR-C08)',
        content: `5.1 What Is Array Deletion?
Deletion means removing an existing element from an array.
Example:
Original array: 10 20 30 40 50
Delete the element at position 3: 10 20 40 50
After deletion, elements to the right of the deleted element shift one position to the left.

5.2 Deletion at the End
To delete the last logical element, decrease the logical size by one (size--). Time Complexity: O(1).

5.3 Deletion from the Beginning
To delete the first element, shift all remaining elements one position to the left.
Example: Original: 10 20 30 40 50 -> After deletion: 20 30 40 50. Time Complexity: O(n).

5.4 Deletion at a Specific Position
Suppose we want to delete the element at position 3 from 10 20 30 40 50 -> Result: 10 20 40 50.
Algorithm:
1. Check whether the array contains elements.
2. Validate the deletion position.
3. Convert the position into an index.
4. Shift the elements after that index one position to the left.
5. Decrease the logical size.

5.5 Complexity of Deletion
Auxiliary Space: O(1).
Key Point: Deletion does not physically resize a built-in array. It changes the logical size and shifts elements when required.`,
        comparisonTable: {
          headers: ['Position', 'Time Complexity'],
          rows: [
            ['End', 'O(1)'],
            ['Beginning', 'O(n)'],
            ['Middle', 'O(n)']
          ]
        },
        codeBlocks: [
          {
            caption: '5.2 Deletion at the End',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50};
    int size = 5;

    if (size > 0) {
        size--;
    }

    cout << "Array after deletion: ";

    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Array after deletion: 10 20 30 40',
            explanation: 'Decrements logical size from 5 to 4 in O(1) time without shifting.'
          },
          {
            caption: '5.3 Deletion from the Beginning',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50};
    int size = 5;

    if (size > 0) {
        for (int i = 0; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }

        size--;
    }

    cout << "Array after deletion: ";

    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: '20 30 40 50',
            explanation: 'Shifts elements from index 1..size-1 one position left (arr[i] = arr[i + 1]) and decrements size.'
          },
          {
            caption: '5.4 Deletion at a Specific Position',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50};
    int size = 5;

    int position = 3;

    if (position >= 1 && position <= size) {

        int index = position - 1;

        for (int i = index; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }

        size--;

        cout << "Array after deletion: ";

        for (int i = 0; i < size; i++) {
            cout << arr[i] << " ";
        }
    }
    else {
        cout << "Invalid position";
    }

    return 0;
}`,
            expectedOutput: 'Array after deletion: 10 20 40 50',
            explanation: 'Validates 1 <= position <= size, converts to 0-based index, shifts right-hand elements left, and decrements size.'
          }
        ]
      },
      {
        id: 'a02-linear-search',
        title: '6. Linear Search (AR-C09)',
        content: `6.1 What Is Linear Search?
Linear Search is a searching technique that checks array elements one by one until the required element is found or all elements have been examined.
It works on both sorted and unsorted arrays.
Example: Array: 10 20 30 40 50, Search key: 30.
The search process is: 10 → 20 → 30. The element is found at index 2.

6.2 Linear Search Algorithm
1. Start from the first element.
2. Compare the current element with the search key.
3. If they match, return the index.
4. Otherwise, move to the next element.
5. If all elements are checked without a match, report that the element is not present.

6.4 Dry Run (Search key = 30 on {10, 20, 30, 40, 50})
The search stops when the element is found at index 2.

6.5 Linear Search Complexity
• Best: O(1) — Element is at the first index
• Average: O(n) — Several elements may need checking
• Worst: O(n) — Element is last or not present
• Auxiliary Space: O(1).

6.6 Finding All Occurrences
If an element appears multiple times, we can continue searching instead of stopping at the first match (omit break and track a bool found flag).
Key Point: Linear Search is simple and does not require the array to be sorted.`,
        dryRunTable: {
          headers: ['Index', 'Current Element', 'Comparison', 'Result'],
          rows: [
            ['0', '10', '10 == 30', 'Not matched'],
            ['1', '20', '20 == 30', 'Not matched'],
            ['2', '30', '30 == 30', 'Matched']
          ]
        },
        comparisonTable: {
          headers: ['Case', 'Time Complexity', 'Explanation'],
          rows: [
            ['Best', 'O(1)', 'Element is at the first index'],
            ['Average', 'O(n)', 'Several elements may need checking'],
            ['Worst', 'O(n)', 'Element is last or not present']
          ]
        },
        codeBlocks: [
          {
            caption: '6.3 Linear Search C++ Program',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int key = 30;
    int foundIndex = -1;

    for (int i = 0; i < n; i++) {
        if (arr[i] == key) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex != -1) {
        cout << "Element found at index: " << foundIndex;
    }
    else {
        cout << "Element not found";
    }

    return 0;
}`,
            expectedOutput: 'Element found at index: 2',
            explanation: 'Scans from index 0 and breaks as soon as arr[i] == key.'
          },
          {
            caption: '6.6 Finding All Occurrences with Linear Search',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 20, 40, 20};
    int n = 6;

    int key = 20;
    bool found = false;

    for (int i = 0; i < n; i++) {
        if (arr[i] == key) {
            cout << "Found at index: " << i << endl;
            found = true;
        }
    }

    if (!found) {
        cout << "Element not found";
    }

    return 0;
}`,
            expectedOutput: `Found at index: 1
Found at index: 3
Found at index: 5`,
            explanation: 'Does not break on the first match, printing every index where key appears.'
          }
        ]
      },
      {
        id: 'a02-binary-search-iterative',
        title: '7. Binary Search — Concept, Algorithm & Iterative Implementation (AR-C30)',
        content: `7.1 What Is Binary Search?
Binary Search is an efficient searching technique that repeatedly divides a sorted search range into two halves to find a target element.
Unlike Linear Search, Binary Search requires the array to be sorted according to the searching order.
Example: Sorted Array: 10 20 30 40 50 60 70, Search key: 60.
Instead of checking every element from the beginning, Binary Search checks the middle element and eliminates half of the remaining search range in each step.

7.2 Why Does Binary Search Require a Sorted Array?
Binary Search decides which half can be ignored based on the comparison with the middle element.
Consider: 10 20 30 40 50 60 70. If search key is 60 and middle element is 40:
• 60 is greater than 40.
• Therefore, the left half cannot contain the target.
• Continue searching only in the right half.
This decision is possible because the array is sorted. For an unsorted array, this elimination rule is not reliable.

7.3 Important Variables
• low: The first index of the current search range.
• high: The last index of the current search range.
• mid: The middle index of the current search range.
The middle index is calculated as:
int mid = low + (high - low) / 2;
This form avoids potential overflow that can occur with (low + high) / 2.

7.4 Binary Search Algorithm
1. Initialize low = 0.
2. Initialize high = n - 1.
3. Repeat while low <= high.
4. Calculate the middle index.
5. Compare the middle element with the search key.
6. If both are equal, the element is found.
7. If the search key is smaller, search the left half by updating high = mid - 1.
8. If the search key is greater, search the right half by updating low = mid + 1.
9. If the search range becomes empty, the element is not present.

7.6 Binary Search Dry Run (Array: [10, 20, 30, 40, 50, 60, 70], Search key = 60)
• Iteration 1: low = 0, high = 6, mid = 0 + (6 - 0) / 2 = 3, arr[3] = 40. Comparison: 60 > 40 -> Search the right half -> Update low = mid + 1 = 4.
• Iteration 2: low = 4, high = 6, mid = 4 + (6 - 4) / 2 = 5, arr[5] = 60. Comparison: 60 == 60 -> The element is found at index 5.`,
        dryRunTable: {
          headers: ['Iteration', 'Low', 'High', 'Mid', 'Middle Element', 'Action'],
          rows: [
            ['1', '0', '6', '3', '40', 'Search right half'],
            ['2', '4', '6', '5', '60', 'Element found']
          ]
        },
        codeBlocks: [
          {
            caption: '7.5 Binary Search Using Iteration',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70};
    int n = 7;

    int key = 60;

    int low = 0;
    int high = n - 1;

    int foundIndex = -1;

    while (low <= high) {

        int mid = low + (high - low) / 2;

        if (arr[mid] == key) {
            foundIndex = mid;
            break;
        }
        else if (key < arr[mid]) {
            high = mid - 1;
        }
        else {
            low = mid + 1;
        }
    }

    if (foundIndex != -1) {
        cout << "Element found at index: " << foundIndex;
    }
    else {
        cout << "Element not found";
    }

    return 0;
}`,
            expectedOutput: 'Element found at index: 5',
            explanation: 'Iteratively halves [low, high] using overflow-safe mid calculation.'
          }
        ]
      },
      {
        id: 'a02-binary-search-recursive-and-comparison',
        title: '7.7–8. Recursive Binary Search, Complexity & Linear vs Binary Search',
        content: `7.7 Binary Search Using Recursion
Binary Search can also be implemented using recursion. Recursion means a function calls itself to solve a smaller version of the same problem.
Algorithm:
1. Receive the array, search key, low index and high index.
2. If low > high, return -1.
3. Calculate the middle index.
4. If the middle element matches the key, return the index.
5. If the key is smaller, recursively search the left half.
6. Otherwise, recursively search the right half.

7.8 Binary Search Complexity
• Best: O(1) — Target is the middle element in the first comparison
• Average: O(log n) — Search range is repeatedly divided
• Worst: O(log n) — Search continues until the range becomes empty or the element is found
Auxiliary Space:
• Iterative Binary Search: O(1).
• Recursive Binary Search: O(log n) due to the function call stack.

7.9 Understanding Why Binary Search Is O(log n)
Suppose an array contains 16 elements. After each iteration, the search range is approximately halved:
Initial: 16 -> Iteration 1: 8 -> Iteration 2: 4 -> Iteration 3: 2 -> Iteration 4: 1.
Only a small number of comparisons are needed. This repeated halving results in logarithmic time complexity.

8. Linear Search vs Binary Search (1000-Element Example)
Consider an array of 1000 elements:
• Linear Search may examine up to 1000 elements.
• Binary Search needs approximately 10 comparisons in the worst case to reduce the search range to one element, with at most about 11 comparisons to establish that an unsuccessful search range is empty.

Important: Binary Search is faster for large sorted arrays, but the array must already be sorted. If sorting is required only to perform one search, the cost of sorting must also be considered.`,
        dryRunTable: {
          headers: ['Iteration (16-Element Halving)', 'Remaining Elements'],
          rows: [
            ['Initial', '16'],
            ['1', '8'],
            ['2', '4'],
            ['3', '2'],
            ['4', '1']
          ]
        },
        comparisonTable: {
          headers: ['Feature', 'Linear Search', 'Binary Search'],
          rows: [
            ['Searching method', 'Checks elements one by one', 'Repeatedly divides the search range'],
            ['Sorted array required?', 'No', 'Yes'],
            ['Best-case time', 'O(1)', 'O(1)'],
            ['Average time', 'O(n)', 'O(log n)'],
            ['Worst-case time', 'O(n)', 'O(log n)'],
            ['Iterative auxiliary space', 'O(1)', 'O(1)'],
            ['Suitable for', 'Sorted and unsorted arrays', 'Sorted arrays']
          ]
        },
        codeBlocks: [
          {
            caption: '7.7 Binary Search Using Recursion',
            code: `#include <iostream>
using namespace std;

int binarySearch(int arr[], int low, int high, int key) {

    if (low > high) {
        return -1;
    }

    int mid = low + (high - low) / 2;

    if (arr[mid] == key) {
        return mid;
    }
    else if (key < arr[mid]) {
        return binarySearch(arr, low, mid - 1, key);
    }
    else {
        return binarySearch(arr, mid + 1, high, key);
    }
}

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70};
    int n = 7;

    int key = 60;

    int result = binarySearch(arr, 0, n - 1, key);

    if (result != -1) {
        cout << "Element found at index: " << result;
    }
    else {
        cout << "Element not found";
    }

    return 0;
}`,
            expectedOutput: 'Element found at index: 5',
            explanation: 'Recursively narrows [low, high] until found or low > high; uses O(log n) stack space.'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confusing array positions with indices',
        problem: '1-based human positions (1 to size) differ by 1 from 0-based C++ indices (0 to size - 1).',
        correction: 'Always convert position to index using int index = position - 1;.'
      },
      {
        mistake: 'Forgetting that C++ array indexing starts from zero',
        problem: 'Starting loops at 1 or stopping at i <= n skips index 0 or reads past the end.',
        correction: 'Traverse valid elements using i = 0 to i < n (or n - 1 down to 0).'
      },
      {
        mistake: 'Shifting insertion elements in the wrong direction',
        problem: 'Shifting left-to-right during insertion overwrites subsequent elements with the same value.',
        correction: 'For insertion, shift right from i = size down to index + 1: arr[i] = arr[i - 1].'
      },
      {
        mistake: 'Forgetting to update the logical size after insertion or deletion',
        problem: 'Printing or searching uses a stale count, either omitting the newly inserted element or keeping a deleted duplicate at the end.',
        correction: 'Increment size++ after insertion and decrement size-- after deletion.'
      },
      {
        mistake: 'Accessing an array beyond its declared capacity',
        problem: 'Inserting when size == capacity causes out-of-bounds memory corruption.',
        correction: 'Check size < capacity before inserting.'
      },
      {
        mistake: 'Using Binary Search on an unsorted array',
        problem: 'Discarding the left or right half based on arr[mid] is invalid if the array is not sorted.',
        correction: 'Ensure the array is sorted before running Binary Search, or use Linear Search on unsorted arrays.'
      },
      {
        mistake: 'Updating low or high incorrectly in Binary Search',
        problem: 'Setting low = mid or high = mid instead of mid + 1 / mid - 1 can cause an infinite loop.',
        correction: 'Update high = mid - 1 when key < arr[mid], and low = mid + 1 when key > arr[mid].'
      },
      {
        mistake: 'Forgetting the low <= high condition',
        problem: 'Using low < high misses the single-element search case when low == high.',
        correction: 'Use while (low <= high) iteratively and if (low > high) return -1; recursively.'
      },
      {
        mistake: 'Using mid = (low + high) / 2 without considering possible integer overflow',
        problem: 'When low + high exceeds INT_MAX, signed integer overflow produces undefined behavior or negative indices.',
        correction: 'Use int mid = low + (high - low) / 2;.'
      },
      {
        mistake: 'Assuming Binary Search always finds an element',
        problem: 'Failing to check for -1 when the target is absent causes invalid indexing or misleading output.',
        correction: 'Return -1 when not found and check result != -1 before using the index.'
      }
    ],
    dsaConnection: {
      explanation: 'A02 completes the core foundational array operations (AR-C04 through AR-C09) and introduces logarithmic divide-and-conquer search (AR-C30), preparing for problem-solving patterns in A03.',
      structureUsage: [
        { structure: 'AR-C04 to AR-C08', usage: 'Traversal O(n), Access/Update O(1), Insertion & Deletion O(1) at end / O(n) with shifting.' },
        { structure: 'AR-C09 & AR-C30', usage: 'Linear Search O(n) for general arrays vs. Binary Search O(log n) for sorted arrays.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'a02-q1',
        type: 'coding',
        question: 'Basic Q1: Write a program to traverse an array in forward order.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    return 0;
}`,
        explanation: 'Iterates i from 0 to n - 1 and outputs 10 20 30 40 50 in O(n) time.'
      },
      {
        id: 'a02-q2',
        type: 'coding',
        question: 'Basic Q2: Write a program to traverse an array in backward order.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    for (int i = n - 1; i >= 0; i--) {
        cout << arr[i] << " ";
    }
    return 0;
}`,
        explanation: 'Iterates i from n - 1 down to 0 and outputs 50 40 30 20 10.'
      },
      {
        id: 'a02-q3',
        type: 'coding',
        question: 'Basic Q3: Calculate the sum of all array elements.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    cout << "Sum = " << sum;
    return 0;
}`,
        explanation: 'Accumulates each element into sum during traversal, printing Sum = 150.'
      },
      {
        id: 'a02-q4',
        type: 'coding',
        question: 'Basic Q4: Access an element using its index.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int index = 2;
    if (index >= 0 && index < n) {
        cout << arr[index];
    }
    return 0;
}`,
        explanation: 'Validates 0 <= index < n and accesses arr[index] directly in O(1) time.'
      },
      {
        id: 'a02-q5',
        type: 'coding',
        question: 'Basic Q5: Update an element at a specified index.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int index = 2;
    if (index >= 0 && index < n) {
        arr[index] = 100;
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Overwrites arr[index] in O(1) time and displays 10 20 100 40 50.'
      },
      {
        id: 'a02-q6',
        type: 'coding',
        question: 'Basic Q6: Insert an element at the end of an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40};
    int size = 4;
    if (size < 10) {
        arr[size] = 50;
        size++;
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Checks available capacity (size < 10), writes to arr[size], and increments size in O(1) time.'
      },
      {
        id: 'a02-q7',
        type: 'coding',
        question: 'Basic Q7: Delete the last element of an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50};
    int size = 5;
    if (size > 0) {
        size--;
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Decrements logical size when size > 0 in O(1) time.'
      },
      {
        id: 'a02-q8',
        type: 'coding',
        question: 'Basic Q8: Implement Linear Search.',
        correctAnswer: `#include <iostream>
using namespace std;

int linearSearch(int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) return i;
    }
    return -1;
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    cout << linearSearch(arr, 5, 30);
    return 0;
}`,
        explanation: 'Returns the index of the first match or -1 if not present.'
      },
      {
        id: 'a02-q9',
        type: 'coding',
        question: 'Intermediate Q9: Insert an element at the beginning of an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40};
    int size = 4;
    int newElement = 5;
    if (size < 10) {
        for (int i = size; i > 0; i--) {
            arr[i] = arr[i - 1];
        }
        arr[0] = newElement;
        size++;
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Shifts all elements one position right from the end and places newElement at index 0.'
      },
      {
        id: 'a02-q10',
        type: 'coding',
        question: 'Intermediate Q10: Insert an element at a specified position.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40};
    int size = 4;
    int newElement = 25, position = 3;
    if (size < 10 && position >= 1 && position <= size + 1) {
        int index = position - 1;
        for (int i = size; i > index; i--) {
            arr[i] = arr[i - 1];
        }
        arr[index] = newElement;
        size++;
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Converts 1-based position to 0-based index, shifts right from size down to index + 1, inserts, and increments size.'
      },
      {
        id: 'a02-q11',
        type: 'coding',
        question: 'Intermediate Q11: Delete an element from the beginning.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50};
    int size = 5;
    if (size > 0) {
        for (int i = 0; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }
        size--;
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Shifts every remaining element one slot left and decrements size.'
      },
      {
        id: 'a02-q12',
        type: 'coding',
        question: 'Intermediate Q12: Delete an element from a specified position.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50};
    int size = 5, position = 3;
    if (position >= 1 && position <= size) {
        int index = position - 1;
        for (int i = index; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }
        size--;
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Shifts elements from index + 1 onward one position left and decrements size.'
      },
      {
        id: 'a02-q13',
        type: 'coding',
        question: 'Intermediate Q13: Find all occurrences of a given element using Linear Search.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 20, 40, 20};
    int n = 6, key = 20;
    bool found = false;
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) {
            cout << "Found at index: " << i << endl;
            found = true;
        }
    }
    if (!found) cout << "Element not found";
    return 0;
}`,
        explanation: 'Continues scanning through index n - 1 without breaking on the first match.'
      },
      {
        id: 'a02-q14',
        type: 'coding',
        question: 'Intermediate Q14: Implement iterative Binary Search.',
        correctAnswer: `#include <iostream>
using namespace std;

int binarySearchIterative(int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) return mid;
        else if (key < arr[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return -1;
}

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70};
    cout << binarySearchIterative(arr, 7, 60);
    return 0;
}`,
        explanation: 'Uses a while (low <= high) loop in O(log n) time and O(1) auxiliary space.'
      },
      {
        id: 'a02-q15',
        type: 'coding',
        question: 'Intermediate Q15: Implement recursive Binary Search.',
        correctAnswer: `#include <iostream>
using namespace std;

int binarySearch(int arr[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (arr[mid] == key) return mid;
    else if (key < arr[mid]) return binarySearch(arr, low, mid - 1, key);
    else return binarySearch(arr, mid + 1, high, key);
}

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70};
    cout << binarySearch(arr, 0, 6, 60);
    return 0;
}`,
        explanation: 'Base case low > high returns -1; recursive calls halve the search range in O(log n) time and O(log n) stack space.'
      },
      {
        id: 'a02-q16',
        type: 'coding',
        question: 'Intermediate Q16: Count the number of comparisons performed by Linear Search and Binary Search.',
        correctAnswer: `#include <iostream>
using namespace std;

int linearComparisons(int arr[], int n, int key) {
    int comps = 0;
    for (int i = 0; i < n; i++) {
        comps++;
        if (arr[i] == key) break;
    }
    return comps;
}

int binaryComparisons(int arr[], int n, int key) {
    int low = 0, high = n - 1, comps = 0;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        comps++;
        if (arr[mid] == key) break;
        else if (key < arr[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return comps;
}

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70};
    cout << "Linear: " << linearComparisons(arr, 7, 60) << endl;
    cout << "Binary: " << binaryComparisons(arr, 7, 60) << endl;
    return 0;
}`,
        explanation: 'Increments a counter on each element check (6 comparisons for Linear Search vs. 2 for Binary Search on key 60).'
      },
      {
        id: 'a02-q17',
        type: 'coding',
        question: 'Challenge Q17: Implement Binary Search to find the first occurrence of a target in a sorted array containing duplicates.',
        correctAnswer: `#include <iostream>
using namespace std;

int firstOccurrence(int arr[], int n, int key) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) {
            ans = mid;
            high = mid - 1; // keep searching left for earlier occurrence
        } else if (key < arr[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}

int main() {
    int arr[] = {10, 20, 20, 20, 30, 40};
    cout << firstOccurrence(arr, 6, 20);
    return 0;
}`,
        explanation: 'When arr[mid] == key, records ans = mid and continues left (high = mid - 1) to find the earliest index.'
      },
      {
        id: 'a02-q18',
        type: 'coding',
        question: 'Challenge Q18: Implement Binary Search to find the last occurrence of a target.',
        correctAnswer: `#include <iostream>
using namespace std;

int lastOccurrence(int arr[], int n, int key) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) {
            ans = mid;
            low = mid + 1; // keep searching right for later occurrence
        } else if (key < arr[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}

int main() {
    int arr[] = {10, 20, 20, 20, 30, 40};
    cout << lastOccurrence(arr, 6, 20);
    return 0;
}`,
        explanation: 'When arr[mid] == key, records ans = mid and continues right (low = mid + 1) to find the latest index.'
      },
      {
        id: 'a02-q19',
        type: 'coding',
        question: 'Challenge Q19: Count the total occurrences of a target using Binary Search.',
        correctAnswer: `#include <iostream>
using namespace std;

int boundSearch(int arr[], int n, int key, bool findFirst) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) {
            ans = mid;
            if (findFirst) high = mid - 1;
            else low = mid + 1;
        } else if (key < arr[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}

int countOccurrences(int arr[], int n, int key) {
    int first = boundSearch(arr, n, key, true);
    if (first == -1) return 0;
    int last = boundSearch(arr, n, key, false);
    return last - first + 1;
}

int main() {
    int arr[] = {10, 20, 20, 20, 30, 40};
    cout << countOccurrences(arr, 6, 20);
    return 0;
}`,
        explanation: 'Computes first and last occurrences in O(log n) each; count is last - first + 1 (or 0 if absent).'
      },
      {
        id: 'a02-q20',
        type: 'conceptual',
        question: 'Challenge Q20: Compare Linear Search and Binary Search using arrays of different sizes.',
        correctAnswer: 'For small arrays (e.g., n = 10), Linear Search takes at most 10 checks and Binary Search ~4. For n = 1,000, Linear Search takes up to 1,000 checks while Binary Search takes ~10 (at most ~11 to prove absence). For n = 1,000,000, Linear Search takes up to 1,000,000 checks while Binary Search takes ~20 — provided the array is already sorted.',
        explanation: 'Linear Search grows linearly O(n) and works on unsorted data; Binary Search grows logarithmically O(log n) but requires sorted order.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'AR-C04: Array traversal', remember: 'Time O(n), Auxiliary Space O(1).' },
        { term: 'AR-C05/C06: Access and update', remember: 'Time O(1), Auxiliary Space O(1).' },
        { term: 'AR-C07: Insertion (end vs. beginning/middle)', remember: 'End (with capacity): O(1) time; Beginning/middle: O(n) time; O(1) space.' },
        { term: 'AR-C08: Deletion (end vs. beginning/middle)', remember: 'End: O(1) time; Beginning/middle: O(n) time; O(1) space.' },
        { term: 'AR-C09: Linear Search', remember: 'O(n) worst case, O(1) best case, O(1) space; works on sorted or unsorted arrays.' },
        { term: 'AR-C30: Binary Search', remember: 'O(log n) worst case, O(1) best case; Iterative O(1) space, Recursive O(log n) space; requires sorted array.' }
      ],
      rules: [
        'Index = Position - 1; always check capacity before insertion and size > 0 / valid range before deletion.',
        'Use int mid = low + (high - low) / 2; to prevent integer overflow.',
        'Iterative Binary Search uses while (low <= high) with O(1) auxiliary space; Recursive Binary Search uses O(log n) call stack space.',
        'Binary Search requires a sorted array; if sorting is needed for a single search, include the cost of sorting.'
      ]
    },
    furtherLearning: {
      nextTopic: 'A03 — Basic Array Problem Solving',
      nextTopicId: 'A03',
      references: [
        { title: 'GeeksforGeeks — Linear Search Algorithm', url: 'https://www.geeksforgeeks.org/linear-search/' },
        { title: 'GeeksforGeeks — Binary Search Algorithm', url: 'https://www.geeksforgeeks.org/binary-search/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/A02 - Array Operations and Searching.pdf',
      filename: 'A02 - Array Operations and Searching.pdf'
    }
  },

  // =========================================================================
  // A03: Basic Array Problem Solving (27-Page PDF)
  // =========================================================================
  {
    id: 'A03',
    category: 'core_dsa',
    moduleId: 'arrays',
    moduleName: 'Arrays & Contiguous Memory',
    title: 'A03 — Basic Array Problem Solving',
    subtitle: 'Module: Arrays | Concepts Covered: AR-C10 to AR-C14 | Programming Language: C++ (C++17)',
    language: 'C++ (C++17)',
    level: 'Intermediate',
    estimatedStudyTime: '90–110 mins',
    purpose: 'Solve classic foundational array problems efficiently: maximum & second maximum, sorted checks, in-place reversal, moving zeros to the end, removing duplicates (sorted & unsorted), missing number, repeating elements, and array leaders.',
    keyMotto: 'Single-pass traversals, two-pointer in-place writes, and right-to-left scans solve core array problems in O(n) time and O(1) auxiliary space.',
    conceptTags: [
      'AR-C10',
      'AR-C11',
      'AR-C12',
      'AR-C13',
      'AR-C14',
      'maximum_second_maximum',
      'is_sorted',
      'reverse_array',
      'two_pointers',
      'move_zeros',
      'remove_duplicates',
      'missing_number',
      'repeating_elements',
      'leaders'
    ],
    prerequisiteTags: [
      'AR-C01',
      'AR-C02',
      'AR-C03',
      'AR-C04',
      'AR-C05'
    ],
    recommendedWhen: [
      'Finding maximum and second-largest distinct elements without sorting (handling negatives & duplicates)',
      'Checking ascending or descending sorted order before applying Binary Search',
      'Reversing arrays, moving zeros, and deduplicating sorted arrays in-place with O(1) auxiliary space',
      'Finding missing numbers, repeating elements, and leaders in an array'
    ],
    learningObjectives: [
      'Find the maximum and second maximum elements in an array.',
      'Check whether an array is sorted in ascending or descending order.',
      'Reverse an array using different approaches.',
      'Move all zero elements to the end while maintaining the order of non-zero elements.',
      'Remove duplicate elements from sorted and unsorted arrays.',
      'Identify missing elements, repeating elements, and leaders in an array.'
    ],
    prerequisites: [
      'AR-C01 to AR-C04: Foundational understanding of arrays, indexing, declaration, and traversal (Note A01)',
      'AR-C05: Foundation for understanding time and auxiliary space complexity (Note A01/A02)'
    ],
    introduction: {
      whatIsIt: 'Basic array problem solving applies traversal, two-pointer techniques, mathematical formulas, and right-to-left scanning to transform arrays and extract key properties without unnecessary sorting or extra memory.',
      whyNeeded: [
        'Avoid O(n log n) sorting overhead when a single O(n) traversal finds the maximum or second maximum.',
        'Verify sorted order (AR-C11) as a prerequisite for Binary Search (AR-C30).',
        'Perform in-place transformations (reversing, moving zeros, deduplicating) using O(1) auxiliary space.',
        'Build intuition for duplicate detection (extended in A05) and frequency/leader patterns.'
      ],
      analogy: 'Instead of reorganizing an entire bookshelf (sorting) just to find the tallest and second-tallest books, scan the shelf once while keeping track of the top two heights seen so far.'
    },
    sections: [
      {
        id: 'a03-ar-c10-max',
        title: 'AR-C10: Finding Maximum Element (Sorting vs. Linear Traversal)',
        content: `2.1 Finding the Maximum Element
The maximum element is the largest value present in an array.
Example: Array: 12 45 23 67 34 10 -> Maximum element = 67.

Approach 1: Sorting
We can sort the array in ascending order. The last element will be the maximum.
• Time: O(n log n)
• Auxiliary space: Depends on the sorting implementation.
This approach works, but sorting the entire array is unnecessary when we only need the maximum element.

Approach 2: Linear Traversal
We can find the maximum by visiting every element once.
Algorithm:
1. Assume the first element is the maximum.
2. Traverse the remaining elements.
3. Compare each element with the current maximum.
4. If an element is greater, update the maximum.
5. Return the maximum after traversal.

Final answer: 67
Complexity:
• Time: O(n)
• Auxiliary space: O(1)`,
        dryRunTable: {
          headers: ['Step', 'Current element', 'Current maximum'],
          rows: [
            ['Initial', '12', '12'],
            ['1', '45', '45'],
            ['2', '23', '45'],
            ['3', '67', '67'],
            ['4', '34', '67'],
            ['5', '10', '67']
          ]
        },
        codeBlocks: [
          {
            caption: 'Approach 1: Finding Maximum via Sorting',
            code: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int arr[] = {12, 45, 23, 67, 34, 10};
    int n = 6;

    sort(arr, arr + n);

    cout << "Maximum = " << arr[n - 1];

    return 0;
}`,
            expectedOutput: 'Maximum = 67',
            explanation: 'Sorts the array in O(n log n) and reads the last element arr[n - 1].'
          },
          {
            caption: 'Approach 2: Finding Maximum via Linear Traversal',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {12, 45, 23, 67, 34, 10};
    int n = 6;

    int maximum = arr[0];

    for (int i = 1; i < n; i++) {
        if (arr[i] > maximum) {
            maximum = arr[i];
        }
    }

    cout << "Maximum element = " << maximum;

    return 0;
}`,
            expectedOutput: 'Maximum element = 67',
            explanation: 'Initializes maximum = arr[0] (safe even for all-negative arrays) and scans once in O(n) time, O(1) space.'
          }
        ]
      },
      {
        id: 'a03-ar-c10-second-max',
        title: 'AR-C10: Finding the Second Maximum Element',
        content: `2.2 Finding the Second Maximum Element
The second maximum is the second-largest distinct value in an array.
Example: Array: {10, 25, 45, 45, 30, 20} -> Maximum = 45, Second maximum = 30.
Notice that the second occurrence of 45 is not considered the second maximum because we need a distinct value.

Approach 1: Sorting
1. Sort the array in ascending order.
2. Identify the largest element.
3. Traverse backwards to find the first element smaller than the largest.
4. That element is the second maximum.
Complexity: Time O(n log n), Auxiliary space depends on the sorting implementation.

Approach 2: Single Traversal
We can find both maximum and second maximum in one traversal.
Algorithm:
1. Initialize largest with the first element.
2. Initialize secondLargest and a boolean variable to track whether a second distinct maximum exists.
3. Traverse the remaining elements.
4. If the current element is greater than largest: move the old largest into secondLargest, and update largest.
5. Otherwise, if the current element is smaller than largest and greater than secondLargest: update secondLargest.
6. If no second distinct value is found, report that it does not exist.

Final answer: Maximum = 45, Second maximum = 30.
Complexity: Time O(n), Auxiliary space O(1).
Important: This implementation handles negative values and duplicate maximum values. If all elements are equal, a second distinct maximum does not exist.`,
        dryRunTable: {
          headers: ['Element', 'Largest', 'Second largest'],
          rows: [
            ['10', '10', 'Not found'],
            ['25', '25', '10'],
            ['45', '45', '25'],
            ['45', '45', '25'],
            ['30', '45', '30'],
            ['20', '45', '30']
          ]
        },
        codeBlocks: [
          {
            caption: 'Approach 2: Second Maximum via Single Traversal',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 25, 45, 45, 30, 20};
    int n = 6;

    int largest = arr[0];
    int secondLargest = 0;
    bool foundSecond = false;

    for (int i = 1; i < n; i++) {
        if (arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
            foundSecond = true;
        }
        else if (arr[i] < largest &&
                 (!foundSecond || arr[i] > secondLargest)) {
            secondLargest = arr[i];
            foundSecond = true;
        }
    }

    cout << "Maximum = " << largest << endl;

    if (foundSecond) {
        cout << "Second maximum = " << secondLargest;
    }
    else {
        cout << "Second maximum does not exist";
    }

    return 0;
}`,
            expectedOutput: `Maximum = 45
Second maximum = 30`,
            explanation: 'Tracks foundSecond so negative arrays and all-equal arrays are handled without relying on sentinel values like INT_MIN.'
          }
        ]
      },
      {
        id: 'a03-ar-c11-sorted',
        title: 'AR-C11: Checking Whether an Array Is Sorted',
        content: `3. AR-C11 — Checking Whether an Array Is Sorted
An array is sorted when its elements follow a particular order. There are two common types:

3.1 Ascending Order
Every element is less than or equal to the next element:
arr[i] <= arr[i + 1]
Example: Array: 10 20 30 40 50 -> Output: Sorted in ascending order

3.2 Descending Order
Every element is greater than or equal to the next element:
arr[i] >= arr[i + 1]
Example: Array: 90 70 50 30 10 -> Output: Sorted in descending order

3.3 Checking Ascending Order — Algorithm
1. Start from the first element.
2. Compare each element with the next element.
3. If the current element is greater than the next element, the array is not sorted in ascending order.
4. If no such pair exists, the array is sorted.
Dry Run on {10, 20, 30, 40, 50}: No violation is found -> Output: Array is sorted in ascending order.

3.4 Checking Descending Order
The same logic can be used with the opposite comparison (if arr[i] < arr[i + 1], sorted = false; break;).

Complexity for both approaches:
• Time: O(n) worst case
• Best case: O(1), if the first comparison already fails
• Auxiliary space: O(1)

Important: Using <= and >= allows duplicate values. For example, {10, 10, 20, 30} is sorted in ascending order.`,
        dryRunTable: {
          headers: ['Comparison (Ascending Dry Run)', 'Result'],
          rows: [
            ['10 and 20', 'Correct'],
            ['20 and 30', 'Correct'],
            ['30 and 40', 'Correct'],
            ['40 and 50', 'Correct']
          ]
        },
        codeBlocks: [
          {
            caption: '3.3 Checking Ascending Order',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    bool sorted = true;

    for (int i = 0; i < n - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            sorted = false;
            break;
        }
    }

    if (sorted) {
        cout << "Array is sorted in ascending order";
    }
    else {
        cout << "Array is not sorted in ascending order";
    }

    return 0;
}`,
            expectedOutput: 'Array is sorted in ascending order',
            explanation: 'Loops up to i < n - 1 so arr[i + 1] stays within bounds.'
          },
          {
            caption: '3.4 Checking Descending Order',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {90, 70, 50, 30, 10};
    int n = 5;

    bool sorted = true;

    for (int i = 0; i < n - 1; i++) {
        if (arr[i] < arr[i + 1]) {
            sorted = false;
            break;
        }
    }

    if (sorted) {
        cout << "Array is sorted in descending order";
    }
    else {
        cout << "Array is not sorted in descending order";
    }

    return 0;
}`,
            expectedOutput: 'Array is sorted in descending order',
            explanation: 'Stops early as soon as any adjacent pair violates arr[i] >= arr[i + 1].'
          }
        ]
      },
      {
        id: 'a03-ar-c12-reverse',
        title: 'AR-C12: Reversing an Array (Extra Array vs. Two Pointers)',
        content: `4. AR-C12 — Reversing an Array
Reversing an array means changing the order of its elements so that the first element becomes the last and the last becomes the first.
Example:
Original array: 10 20 30 40 50
Reversed array: 50 40 30 20 10

4.1 Reversing Using an Extra Array
Algorithm:
1. Create another array of the same size.
2. Start from the last element of the original array.
3. Copy each element into the new array from the beginning.
4. The new array contains the reversed elements.
Complexity: Time O(n), Auxiliary space O(n).

4.2 Reversing Using Two Pointers
The two-pointer approach reverses an array without creating another array.
Idea:
• One pointer starts at the beginning.
• Another pointer starts at the end.
• Swap the elements at both positions.
• Move the first pointer forward.
• Move the second pointer backward.
• Continue until the pointers meet or cross.

Visual Representation:
Initial:
  10   20   30   40   50
  L                   R
After first swap:
  50   20   30   40   10
       L         R
After second swap:
  50   40   30   20   10
            L R
Reversed:
  50   40   30   20   10

Complexity: Time O(n), Auxiliary space O(1).
Key takeaway: The two-pointer approach is preferred when we want to reverse an array in-place.`,
        dryRunTable: {
          headers: ['Original index', 'Original value', 'New array index'],
          rows: [
            ['4', '50', '0'],
            ['3', '40', '1'],
            ['2', '30', '2'],
            ['1', '20', '3'],
            ['0', '10', '4']
          ]
        },
        comparisonTable: {
          headers: ['Approach', 'Time', 'Auxiliary space'],
          rows: [
            ['Extra array', 'O(n)', 'O(n)'],
            ['Two pointers', 'O(n)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '4.1 Reversing Using an Extra Array',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int reversed[5];

    for (int i = 0; i < n; i++) {
        reversed[i] = arr[n - 1 - i];
    }

    cout << "Reversed array: ";

    for (int i = 0; i < n; i++) {
        cout << reversed[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Reversed array: 50 40 30 20 10',
            explanation: 'Copies arr[n - 1 - i] into reversed[i] using O(n) extra space.'
          },
          {
            caption: '4.2 Reversing Using Two Pointers (In-Place)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int left = 0;
    int right = n - 1;

    while (left < right) {

        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }

    cout << "Reversed array: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Reversed array: 50 40 30 20 10',
            explanation: 'Swaps elements from both ends inward until left >= right in O(n) time and O(1) auxiliary space.'
          }
        ]
      },
      {
        id: 'a03-ar-c13-move-zeros',
        title: 'AR-C13 (5.1): Moving All Zeros to the End',
        content: `5.1 Moving All Zeros to the End
This problem requires moving every zero element to the end of the array while maintaining the relative order of non-zero elements.
Example:
Input:  0 5 0 3 8 0 2
Output: 5 3 8 2 0 0 0
Notice:
• All non-zero elements remain in their original relative order.
• All zeros are moved to the end.
• The array size remains unchanged.

Approach: Two Pointers / Write Index
We use a variable called position to track where the next non-zero element should be placed.
Algorithm:
1. Initialize position = 0.
2. Traverse the array from left to right.
3. Whenever a non-zero element is found, place it at arr[position].
4. Increment position.
5. After traversal, fill all remaining positions with zero.

Dry Run Summary on {0, 5, 0, 3, 8, 0, 2}:
First copy all non-zero elements to the beginning (yielding prefix 5, 3, 8, 2), then fill remaining positions with zeros -> Final: 5 3 8 2 0 0 0.
Complexity: Time O(n), Auxiliary space O(1).`,
        dryRunTable: {
          headers: ['Element visited', 'Action', "Array's meaningful prefix"],
          rows: [
            ['0', 'Skip', 'Empty'],
            ['5', 'Place at index 0', '5'],
            ['0', 'Skip', '5'],
            ['3', 'Place at index 1', '5, 3'],
            ['8', 'Place at index 2', '5, 3, 8'],
            ['0', 'Skip', '5, 3, 8'],
            ['2', 'Place at index 3', '5, 3, 8, 2']
          ]
        },
        codeBlocks: [
          {
            caption: '5.1 Moving All Zeros to the End',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {0, 5, 0, 3, 8, 0, 2};
    int n = 7;

    int position = 0;

    for (int i = 0; i < n; i++) {
        if (arr[i] != 0) {
            arr[position] = arr[i];
            position++;
        }
    }

    while (position < n) {
        arr[position] = 0;
        position++;
    }

    cout << "Array after moving zeros: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Array after moving zeros: 5 3 8 2 0 0 0',
            explanation: 'Writes non-zero elements in order starting at position = 0, then pads indices [position, n - 1] with zeros.'
          }
        ]
      },
      {
        id: 'a03-ar-c13-duplicates',
        title: 'AR-C13 (5.2–5.3): Removing Duplicates (Sorted & Unsorted Arrays)',
        content: `5.2 Removing Duplicates from a Sorted Array
A duplicate is an element that appears more than once.
Example: Input: 10 10 20 20 30 40 40 -> Output: 10 20 30 40, New logical size = 4.
Since the array is sorted, duplicate elements appear next to each other.

Approach: Two Pointers
We use:
• i to track the last unique element.
• j to examine the remaining elements.

Algorithm:
1. If the array is empty, the unique size is zero.
2. Set i = 0.
3. Traverse using j from index 1.
4. If arr[j] is different from arr[i], increment i and copy arr[j] to arr[i].
5. The new logical size is i + 1.

Result: 10 20 30 40. Complexity: Time O(n), Auxiliary space O(1).
Important: This method works only when the array is sorted. The physical array capacity is unchanged; only its logical size is reduced.

5.3 Removing Duplicates from an Unsorted Array
In an unsorted array, duplicate values may appear at any position.
Example: Input: 10 30 10 20 30 40 -> Output: 10 30 20 40.
Approach: Compare with Previous Elements (Nested Loops)
Algorithm:
1. Maintain a variable size representing the number of unique elements found.
2. Traverse each element in the original array.
3. Compare it with the elements already stored in the unique portion.
4. If it is not present, add it to the next available position.
5. If it is already present, skip it.
Complexity: Time O(n²) worst case, Auxiliary space O(1).
Note: Hashing can improve duplicate detection for unsorted arrays. Frequency counting and basic hashing are studied separately in A05.`,
        dryRunTable: {
          headers: ['j (Sorted Deduplication)', 'arr[j]', 'Comparison', 'Action'],
          rows: [
            ['1', '10', 'Same as 10', 'Skip'],
            ['2', '20', 'Different', 'Store 20'],
            ['3', '20', 'Same as 20', 'Skip'],
            ['4', '30', 'Different', 'Store 30'],
            ['5', '40', 'Different', 'Store 40'],
            ['6', '40', 'Same as 40', 'Skip']
          ]
        },
        comparisonTable: {
          headers: ['Method', 'Input requirement', 'Time complexity', 'Auxiliary space'],
          rows: [
            ['Sorted array, two pointers', 'Must be sorted', 'O(n)', 'O(1)'],
            ['Unsorted array, nested loops', 'Any order', 'O(n²)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '5.2 Removing Duplicates from a Sorted Array',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 10, 20, 20, 30, 40, 40};
    int n = 7;

    if (n == 0) {
        cout << "Unique elements = 0";
        return 0;
    }

    int i = 0;

    for (int j = 1; j < n; j++) {
        if (arr[j] != arr[i]) {
            i++;
            arr[i] = arr[j];
        }
    }

    int newSize = i + 1;

    cout << "Array after removing duplicates: ";

    for (int k = 0; k < newSize; k++) {
        cout << arr[k] << " ";
    }

    cout << "\\nNew logical size = " << newSize;

    return 0;
}`,
            expectedOutput: `Array after removing duplicates: 10 20 30 40
New logical size = 4`,
            explanation: 'Compacts unique elements into arr[0..i] in a single O(n) pass.'
          },
          {
            caption: '5.3 Removing Duplicates from an Unsorted Array',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 30, 10, 20, 30, 40};
    int n = 6;

    int size = 0;

    for (int i = 0; i < n; i++) {

        bool duplicate = false;

        for (int j = 0; j < size; j++) {
            if (arr[i] == arr[j]) {
                duplicate = true;
                break;
            }
        }

        if (!duplicate) {
            arr[size] = arr[i];
            size++;
        }
    }

    cout << "Array after removing duplicates: ";

    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    cout << "\\nNew logical size = " << size;

    return 0;
}`,
            expectedOutput: `Array after removing duplicates: 10 30 20 40
New logical size = 4`,
            explanation: 'Checks each element against the already-accepted unique prefix arr[0..size-1].'
          }
        ]
      },
      {
        id: 'a03-ar-c14-missing-repeating',
        title: 'AR-C14 (6.1–6.2): Missing Number & Repeating Elements',
        content: `6.1 Finding a Missing Number
A missing number is a value absent from an array that should contain numbers from a specified range.
Example: Expected numbers: 1 2 3 4 5 6; Given array: 1 2 4 5 6 -> Missing number = 3.
Assumptions:
• Numbers are from 1 to n.
• Exactly one number is missing.
• There are no duplicate values.

Approach 1: Sum Formula
The sum of the first n natural numbers is:
S = n(n + 1) / 2
Missing = Expected Sum − Array Sum

Dry Run:
• Expected sum = 6 × 7 / 2 = 21
• Array sum = 1 + 2 + 4 + 5 + 6 = 18
• Missing number = 21 - 18 = 3
Complexity: Time O(n), Auxiliary space O(1).
Limitation: With large values, the sum calculation can overflow an int. Use a sufficiently large integer type such as long long.

6.2 Finding a Repeating Element
A repeating element is an element that occurs more than once in an array.
Example: Array: 10 20 30 20 40 -> Repeating element = 20.

Approach: Nested Loops
1. Select an element.
2. Compare it with every element after it.
3. If a match is found, it is repeating.
4. Continue checking if multiple repeating values are required.
Complexity: Time O(n²), Auxiliary space O(1).
Note: This method prints each distinct repeating value once. Frequency counting and hashing provide another approach, studied in A05.`,
        codeBlocks: [
          {
            caption: '6.1 Finding a Missing Number (Sum Formula)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 4, 5, 6};
    int n = 6;

    int sum = 0;

    for (int i = 0; i < n - 1; i++) {
        sum += arr[i];
    }

    int expectedSum = n * (n + 1) / 2;

    int missing = expectedSum - sum;

    cout << "Missing number = " << missing;

    return 0;
}`,
            expectedOutput: 'Missing number = 3',
            explanation: 'Computes n*(n+1)/2 minus the sum of the n - 1 array elements.'
          },
          {
            caption: '6.2 Find All Distinct Repeating Values',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 20, 40, 10, 50};
    int n = 7;

    cout << "Repeating elements: ";

    for (int i = 0; i < n; i++) {

        bool alreadyReported = false;

        for (int k = 0; k < i; k++) {
            if (arr[i] == arr[k]) {
                alreadyReported = true;
                break;
            }
        }

        if (alreadyReported) {
            continue;
        }

        bool repeating = false;

        for (int j = i + 1; j < n; j++) {
            if (arr[i] == arr[j]) {
                repeating = true;
                break;
            }
        }

        if (repeating) {
            cout << arr[i] << " ";
        }
    }

    return 0;
}`,
            expectedOutput: 'Repeating elements: 10 20',
            explanation: 'Skips values already seen at k < i so each repeating value is printed once.'
          }
        ]
      },
      {
        id: 'a03-ar-c14-leaders',
        title: 'AR-C14 (6.3): Finding Leaders in an Array',
        content: `6.3 Finding Leaders in an Array
An element is called a leader if it is greater than or equal to every element to its right.
The rightmost element is always a leader because there are no elements to its right.

Example: Array: 16 17 4 3 5 2 -> Leaders: 17 5 2
Explanation:
• 16 is not a leader because 17 is greater.
• 17 is a leader because all elements to its right are smaller.
• 4 is not a leader because 5 is greater.
• 3 is not a leader because 5 is greater.
• 5 is a leader because 2 is smaller.
• 2 is a leader because it is the last element.

Approach: Traverse from Right to Left
Instead of checking every element against all elements on its right, we can maintain the maximum value seen so far.
Algorithm:
1. Start from the last element.
2. Assume the last element is a leader.
3. Maintain a variable maxRight.
4. Move from right to left.
5. If the current element is greater than or equal to maxRight, it is a leader.
6. Update maxRight whenever a new leader is found.

Note on output order: The output is in right-to-left order because we traverse from the end (2 5 17). If left-to-right order is required, store the leaders and print them in reverse.

Complexity:
• Time: O(n)
• Auxiliary space: O(1), excluding output storage.`,
        dryRunTable: {
          headers: ['Current element', 'Maximum to its right', 'Leader?'],
          rows: [
            ['2', 'None', 'Yes'],
            ['5', '2', 'Yes'],
            ['3', '5', 'No'],
            ['4', '5', 'No'],
            ['17', '5', 'Yes'],
            ['16', '17', 'No']
          ]
        },
        codeBlocks: [
          {
            caption: '6.3 Finding Leaders in an Array (Right-to-Left)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {16, 17, 4, 3, 5, 2};
    int n = 6;

    int maxRight = arr[n - 1];

    cout << "Leaders: ";
    cout << maxRight << " ";

    for (int i = n - 2; i >= 0; i--) {

        if (arr[i] >= maxRight) {

            cout << arr[i] << " ";

            maxRight = arr[i];
        }
    }

    return 0;
}`,
            expectedOutput: 'Leaders: 2 5 17',
            explanation: 'Scans from n - 2 down to 0, tracking maxRight and printing each element >= maxRight.'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Initializing maximum to zero',
        problem: 'This fails when all array elements are negative (zero would falsely beat every negative value).',
        correction: 'Initialize maximum using the first array element (arr[0]).'
      },
      {
        mistake: 'Ignoring duplicate maximum values',
        problem: 'Treating a repeated maximum value (e.g., the second 45 in {10, 25, 45, 45, 30, 20}) as the second maximum gives the wrong answer.',
        correction: 'Require arr[i] < largest when updating secondLargest so it is the second-largest distinct element.'
      },
      {
        mistake: 'Incorrect loop boundary when comparing adjacent elements',
        problem: 'Looping i < n and accessing arr[i + 1] reads out of bounds at i = n - 1.',
        correction: 'To compare adjacent elements, use i < n - 1.'
      },
      {
        mistake: 'Using the sorted-array duplicate removal algorithm on unsorted data',
        problem: 'It may fail because duplicate elements are not necessarily adjacent.',
        correction: 'Only use the O(n) adjacent two-pointer deduplication when the array is sorted; otherwise use nested loops or hashing.'
      },
      {
        mistake: 'Changing the order while moving zeros',
        problem: 'Swapping non-zero elements carelessly with zeros from the end can scramble non-zero order.',
        correction: 'Preserve the original relative order of non-zero elements using a left-to-right write pointer position.'
      },
      {
        mistake: 'Confusing capacity with logical size',
        problem: 'Expecting duplicate removal in a fixed-size array to shrink its physical allocation.',
        correction: 'Removing duplicates in a fixed-size array does not physically resize it; track and use the new logical size.'
      },
      {
        mistake: 'Using the missing-number formula without checking assumptions',
        problem: 'n*(n+1)/2 fails if values are not in 1..n, if multiple numbers are missing/duplicated, or if int overflows.',
        correction: 'Verify the 1..n range with one missing number and no duplicates, and use long long for large n.'
      },
      {
        mistake: 'Using > instead of >= for leaders',
        problem: 'Misses elements equal to the maximum on their right.',
        correction: 'Use arr[i] >= maxRight, matching the definition that a leader is greater than or equal to every element to its right.'
      },
      {
        mistake: 'Forgetting the last element is a leader',
        problem: 'Starting the loop at n - 1 without printing/initializing the rightmost element omits it.',
        correction: 'The rightmost element (arr[n - 1]) is always a leader because no elements lie to its right.'
      }
    ],
    dsaConnection: {
      explanation: 'Concept Mapping — A03 connects foundational indexing/traversal (AR-C01 to AR-C05) to problem solving (AR-C10 to AR-C14), feeds into Binary Search (AR-C30 in A02 via AR-C11 sorted check), and leads into frequency counting & hashing (AR-C21 in A05 via AR-C13/AR-C14).',
      structureUsage: [
        { structure: 'AR-C10 — Finding maximum and second maximum (Basic, A03)', usage: 'Single-pass O(n) tracking; builds on AR-C01..C05.' },
        { structure: 'AR-C11 — Checking whether an array is sorted (Basic, A03)', usage: 'Prerequisite check before running AR-C30 Binary Search (covered in A02).' },
        { structure: 'AR-C12 — Reversing an array (Basic, A03)', usage: 'Two-pointer in-place pattern reused in array rotation reversal algorithm (A04 AR-C17) and next permutation (A06 AR-C29).' },
        { structure: 'AR-C13 — Moving zeros and removing duplicates (Intermediate, A03)', usage: 'Introduces write-index two pointers and duplicate detection; AR-C21 (frequency counting & basic hashing) in A05 develops this further.' },
        { structure: 'AR-C14 — Missing, repeating elements and leaders (Intermediate, A03)', usage: 'Combines arithmetic formulas, nested-loop checks, and right-to-left running maximums.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'a03-q1',
        type: 'coding',
        question: 'Basic Q1: Write a program to find the largest element in an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {12, 45, 23, 67, 34, 10};
    int n = 6, mx = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > mx) mx = arr[i];
    }
    cout << "Largest = " << mx;
    return 0;
}`,
        explanation: 'Initializes mx = arr[0] and updates whenever arr[i] > mx in O(n) time, O(1) space.'
      },
      {
        id: 'a03-q2',
        type: 'coding',
        question: 'Basic Q2: Find the smallest element in an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {12, 45, 23, 67, 34, 10};
    int n = 6, mn = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < mn) mn = arr[i];
    }
    cout << "Smallest = " << mn;
    return 0;
}`,
        explanation: 'Initializes mn = arr[0] and updates whenever arr[i] < mn in O(n) time, O(1) space.'
      },
      {
        id: 'a03-q3',
        type: 'coding',
        question: 'Basic Q3: Find the second-largest distinct element.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 25, 45, 45, 30, 20};
    int n = 6, largest = arr[0], secondLargest = 0;
    bool foundSecond = false;
    for (int i = 1; i < n; i++) {
        if (arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
            foundSecond = true;
        } else if (arr[i] < largest && (!foundSecond || arr[i] > secondLargest)) {
            secondLargest = arr[i];
            foundSecond = true;
        }
    }
    if (foundSecond) cout << secondLargest;
    else cout << "Does not exist";
    return 0;
}`,
        explanation: 'Single-pass O(n) algorithm handling negatives and duplicate maximums.'
      },
      {
        id: 'a03-q4',
        type: 'coding',
        question: 'Basic Q4: Check whether an array is sorted in ascending order.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    bool sorted = true;
    for (int i = 0; i < n - 1; i++) {
        if (arr[i] > arr[i + 1]) { sorted = false; break; }
    }
    cout << (sorted ? "Sorted" : "Not sorted");
    return 0;
}`,
        explanation: 'Checks arr[i] <= arr[i + 1] for all 0 <= i < n - 1.'
      },
      {
        id: 'a03-q5',
        type: 'coding',
        question: 'Basic Q5: Check whether an array is sorted in descending order.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {90, 70, 50, 30, 10};
    int n = 5;
    bool sorted = true;
    for (int i = 0; i < n - 1; i++) {
        if (arr[i] < arr[i + 1]) { sorted = false; break; }
    }
    cout << (sorted ? "Sorted" : "Not sorted");
    return 0;
}`,
        explanation: 'Checks arr[i] >= arr[i + 1] for all 0 <= i < n - 1.'
      },
      {
        id: 'a03-q6',
        type: 'coding',
        question: 'Basic Q6: Reverse an array using an extra array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5, rev[5];
    for (int i = 0; i < n; i++) rev[i] = arr[n - 1 - i];
    for (int i = 0; i < n; i++) cout << rev[i] << " ";
    return 0;
}`,
        explanation: 'Copies elements in reverse order into rev[] using O(n) time and O(n) auxiliary space.'
      },
      {
        id: 'a03-q7',
        type: 'coding',
        question: 'Basic Q7: Reverse an array using two pointers.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5, left = 0, right = n - 1;
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Swaps arr[left] and arr[right] inward until left >= right in O(n) time, O(1) space.'
      },
      {
        id: 'a03-q8',
        type: 'coding',
        question: 'Intermediate Q8: Move all zeros to the end of an array without changing the order of non-zero elements.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {0, 5, 0, 3, 8, 0, 2};
    int n = 7, pos = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] != 0) arr[pos++] = arr[i];
    }
    while (pos < n) arr[pos++] = 0;
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Uses a write index pos to compact non-zeros first, then fills remaining slots with 0.'
      },
      {
        id: 'a03-q9',
        type: 'coding',
        question: 'Intermediate Q9: Remove duplicates from a sorted array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 10, 20, 20, 30, 40, 40};
    int n = 7;
    if (n == 0) return 0;
    int i = 0;
    for (int j = 1; j < n; j++) {
        if (arr[j] != arr[i]) {
            i++;
            arr[i] = arr[j];
        }
    }
    int newSize = i + 1;
    for (int k = 0; k < newSize; k++) cout << arr[k] << " ";
    return 0;
}`,
        explanation: 'Two-pointer deduplication runs in O(n) time and O(1) space because duplicates are adjacent.'
      },
      {
        id: 'a03-q10',
        type: 'coding',
        question: 'Intermediate Q10: Remove duplicates from an unsorted array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 30, 10, 20, 30, 40};
    int n = 6, size = 0;
    for (int i = 0; i < n; i++) {
        bool dup = false;
        for (int j = 0; j < size; j++) {
            if (arr[i] == arr[j]) { dup = true; break; }
        }
        if (!dup) arr[size++] = arr[i];
    }
    for (int i = 0; i < size; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Checks each element against the unique prefix arr[0..size-1] in O(n²) time and O(1) space.'
      },
      {
        id: 'a03-q11',
        type: 'coding',
        question: 'Intermediate Q11: Find the missing number from an array containing numbers from 1 to n.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 4, 5, 6};
    int n = 6;
    long long sum = 0;
    for (int i = 0; i < n - 1; i++) sum += arr[i];
    long long expectedSum = 1LL * n * (n + 1) / 2;
    cout << "Missing = " << (expectedSum - sum);
    return 0;
}`,
        explanation: 'Uses long long to avoid overflow in n*(n+1)/2 and subtracts the array sum.'
      },
      {
        id: 'a03-q12',
        type: 'coding',
        question: 'Intermediate Q12: Find all repeating elements in an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 20, 40, 10, 50};
    int n = 7;
    for (int i = 0; i < n; i++) {
        bool seenBefore = false;
        for (int k = 0; k < i; k++) if (arr[i] == arr[k]) { seenBefore = true; break; }
        if (seenBefore) continue;
        bool repeats = false;
        for (int j = i + 1; j < n; j++) if (arr[i] == arr[j]) { repeats = true; break; }
        if (repeats) cout << arr[i] << " ";
    }
    return 0;
}`,
        explanation: 'Prints each distinct repeating value once in O(n²) time and O(1) auxiliary space.'
      },
      {
        id: 'a03-q13',
        type: 'coding',
        question: 'Intermediate Q13: Find all leaders in an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {16, 17, 4, 3, 5, 2};
    int n = 6;
    int maxRight = arr[n - 1];
    cout << maxRight << " ";
    for (int i = n - 2; i >= 0; i--) {
        if (arr[i] >= maxRight) {
            cout << arr[i] << " ";
            maxRight = arr[i];
        }
    }
    return 0;
}`,
        explanation: 'Scans right-to-left maintaining maxRight in O(n) time and O(1) auxiliary space.'
      },
      {
        id: 'a03-q14',
        type: 'coding',
        question: 'Intermediate Q14: Find the second-smallest distinct element.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 25, 10, 45, 30, 20};
    int n = 6, smallest = arr[0], secondSmallest = 0;
    bool foundSecond = false;
    for (int i = 1; i < n; i++) {
        if (arr[i] < smallest) {
            secondSmallest = smallest;
            smallest = arr[i];
            foundSecond = true;
        } else if (arr[i] > smallest && (!foundSecond || arr[i] < secondSmallest)) {
            secondSmallest = arr[i];
            foundSecond = true;
        }
    }
    if (foundSecond) cout << secondSmallest;
    else cout << "Does not exist";
    return 0;
}`,
        explanation: 'Symmetric to second-largest distinct element: tracks smallest and secondSmallest with a foundSecond flag.'
      },
      {
        id: 'a03-q15',
        type: 'coding',
        question: 'Intermediate Q15: Check whether all elements in an array are equal.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {7, 7, 7, 7};
    int n = 4;
    bool allEqual = true;
    for (int i = 1; i < n; i++) {
        if (arr[i] != arr[0]) { allEqual = false; break; }
    }
    cout << (allEqual ? "All equal" : "Not all equal");
    return 0;
}`,
        explanation: 'Compares every element against arr[0] in a single O(n) pass.'
      },
      {
        id: 'a03-q16',
        type: 'coding',
        question: 'Challenge Q16: Find the third-largest distinct element without sorting.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 25, 45, 45, 30, 20};
    int n = 6;
    int first = 0, second = 0, third = 0;
    bool has1 = false, has2 = false, has3 = false;
    for (int i = 0; i < n; i++) {
        int x = arr[i];
        if ((has1 && x == first) || (has2 && x == second) || (has3 && x == third)) continue;
        if (!has1 || x > first) {
            third = second; has3 = has2;
            second = first; has2 = has1;
            first = x; has1 = true;
        } else if (!has2 || x > second) {
            third = second; has3 = has2;
            second = x; has2 = true;
        } else if (!has3 || x > third) {
            third = x; has3 = true;
        }
    }
    if (has3) cout << "Third largest = " << third;
    else cout << "Third largest does not exist";
    return 0;
}`,
        explanation: 'Tracks top three distinct values with boolean presence flags in O(n) time and O(1) space.'
      },
      {
        id: 'a03-q17',
        type: 'coding',
        question: 'Challenge Q17: Move all negative numbers to the beginning of an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, -2, 3, -4, -1, 5};
    int n = 6, pos = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] < 0) {
            int temp = arr[i];
            arr[i] = arr[pos];
            arr[pos] = temp;
            pos++;
        }
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Uses a partition write pointer pos in O(n) time and O(1) space (if relative order must also be preserved, use an auxiliary buffer or insertion shifts).'
      },
      {
        id: 'a03-q18',
        type: 'coding',
        question: 'Challenge Q18: Find the first repeating element in an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 5, 3, 4, 3, 5, 6};
    int n = 7;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] == arr[j]) {
                cout << "First repeating = " << arr[i];
                return 0;
            }
        }
    }
    cout << "No repeating element";
    return 0;
}`,
        explanation: 'Finds the element with the smallest first-occurrence index that appears again later in the array.'
      },
      {
        id: 'a03-q19',
        type: 'coding',
        question: 'Challenge Q19: Find the first non-repeating element in an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {9, 4, 9, 6, 7, 4};
    int n = 6;
    for (int i = 0; i < n; i++) {
        bool unique = true;
        for (int j = 0; j < n; j++) {
            if (i != j && arr[i] == arr[j]) { unique = false; break; }
        }
        if (unique) {
            cout << "First non-repeating = " << arr[i];
            return 0;
        }
    }
    cout << "No non-repeating element";
    return 0;
}`,
        explanation: 'Checks each element against all other indices j != i and prints the first with no duplicate.'
      },
      {
        id: 'a03-q20',
        type: 'coding',
        question: 'Challenge Q20: Find all elements that are greater than every element to their right.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {16, 17, 4, 3, 5, 2};
    int n = 6;
    int maxRight = arr[n - 1];
    cout << maxRight << " ";
    for (int i = n - 2; i >= 0; i--) {
        if (arr[i] > maxRight) {
            cout << arr[i] << " ";
            maxRight = arr[i];
        }
    }
    return 0;
}`,
        explanation: 'Uses strict > instead of >= against maxRight so only elements strictly greater than every element to their right are printed.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'AR-C10 Maximum / Second Max', remember: 'Linear/Single traversal: O(n) time, O(1) space; initialize with arr[0], track distinctness.' },
        { term: 'AR-C11 Check sorted', remember: 'Adjacent comparison (i < n - 1): O(n) worst, O(1) best, O(1) space.' },
        { term: 'AR-C12 Reverse', remember: 'Extra array: O(n)/O(n); Two pointers: O(n)/O(1) in-place.' },
        { term: 'AR-C13 Move zeros / Remove duplicates', remember: 'Write index / Sorted two-pointers: O(n)/O(1); Unsorted nested loops: O(n²)/O(1).' },
        { term: 'AR-C14 Missing / Repeating / Leaders', remember: 'Missing sum formula O(n)/O(1); Repeating nested O(n²)/O(1); Leaders right-to-left O(n)/O(1).' }
      ],
      rules: [
        'Maximum element can be found using a single traversal; initialize from arr[0], not 0.',
        'Second maximum means the second-largest distinct element.',
        'A sorted array can contain duplicate elements: ascending uses arr[i] <= arr[i + 1]; descending uses arr[i] >= arr[i + 1].',
        'Two pointers can reverse an array in-place in O(1) auxiliary space.',
        'Moving zeros to the end must preserve the relative order of non-zero elements.',
        'Removing duplicates using two pointers requires a sorted array; unsorted arrays need nested loops (O(n²)) or hashing (A05).',
        'The missing-number sum formula n(n+1)/2 assumes exactly one missing value in 1..n and no duplicates.',
        'Leaders are elements >= every element on their right; the rightmost element is always a leader.'
      ]
    },
    furtherLearning: {
      nextTopic: 'A04 — Subarrays and Array Transformations',
      nextTopicId: 'A04',
      references: [
        { title: 'GeeksforGeeks — Array Reverse', url: 'https://www.geeksforgeeks.org/program-to-reverse-an-array/' },
        { title: 'GeeksforGeeks — Leaders in an array', url: 'https://www.geeksforgeeks.org/leaders-in-an-array/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/A03 - Basic Array Problem Solving.pdf',
      filename: 'A03 - Basic Array Problem Solving.pdf'
    }
  },

  // =========================================================================
  // A04: Subarrays and Array Transformations (29-Page PDF)
  // =========================================================================
  {
    id: 'A04',
    category: 'core_dsa',
    moduleId: 'arrays',
    moduleName: 'Arrays & Contiguous Memory',
    title: 'A04 — Subarrays and Array Transformations',
    subtitle: 'Module: Arrays | Concepts Covered: AR-C15 to AR-C18 | Programming Language: C++ (C++17)',
    language: 'C++ (C++17)',
    level: 'Intermediate',
    estimatedStudyTime: '90–120 mins',
    purpose: 'Master subarrays vs. subsequences, generating subarrays and optimizing subarray sums with running sums, left/right rotations (1 and k positions via the Reversal Algorithm), and prefix/suffix sum arrays with O(1) range-sum queries.',
    keyMotto: 'Subarrays are contiguous (n(n+1)/2), running sums cut O(n³) to O(n²), the reversal algorithm rotates in O(n)/O(1), and prefix sums answer q range queries in O(n + q).',
    conceptTags: [
      'AR-C15',
      'AR-C16',
      'AR-C17',
      'AR-C18',
      'subarray',
      'subsequence',
      'running_sum',
      'array_rotation',
      'reversal_algorithm',
      'prefix_sum',
      'suffix_sum',
      'range_sum_query'
    ],
    prerequisiteTags: [
      'AR-C04',
      'AR-C05',
      'AR-C12',
      'nested_loops'
    ],
    recommendedWhen: [
      'Distinguishing contiguous subarrays from non-contiguous subsequences',
      'Optimizing subarray sum computation from O(n³) to O(n²)',
      'Rotating arrays left or right by k positions in O(n) time and O(1) space using reversal',
      'Precomputing prefix and suffix sums for O(1) range-sum queries'
    ],
    learningObjectives: [
      'Understand the difference between subarrays and subsequences.',
      'Generate all possible subarrays of an array.',
      'Calculate the sum of individual subarrays efficiently.',
      'Perform left and right rotations on an array.',
      'Understand and construct prefix sum arrays.',
      'Understand and construct suffix sum arrays.',
      'Answer range-sum queries using prefix sums.'
    ],
    prerequisites: [
      'A01–A03: Array traversal, complexity analysis, and in-place two-pointer array reversal (AR-C12)',
      'Nested loops and modulo arithmetic (k % n)'
    ],
    introduction: {
      whatIsIt: 'Arrays often need to be examined over contiguous segments (subarrays), cyclically shifted (rotations), or preprocessed into cumulative prefix and suffix sums for fast range queries.',
      whyNeeded: [
        'Many interview and DSA problems operate on contiguous subarrays (n(n+1)/2) rather than subsets/subsequences (2^n).',
        'Maintaining a running sum eliminates redundant inner-loop additions, reducing O(n³) to O(n²).',
        'The 3-step reversal algorithm rotates arrays in O(n) time with O(1) auxiliary space.',
        'Prefix sums reduce q range-sum queries from O(q × n) to O(n + q).'
      ],
      analogy: 'A prefix sum array is like a running odometer on a highway: to know the distance traveled between Mile Marker L and Mile Marker R, you just subtract the odometer reading before L from the reading at R in one subtraction.'
    },
    sections: [
      {
        id: 'a04-ar-c15-subarrays-subsequences',
        title: 'AR-C15: Subarrays and Subsequences',
        content: `2.1 What Is a Subarray?
A subarray is a continuous part of an array. The elements must appear next to each other in the original array, and their original order must be maintained.
Example — Original array: 10 20 30 40
Possible subarrays: [10], [20], [30], [40], [10, 20], [20, 30], [30, 40], [10, 20, 30], [20, 30, 40], [10, 20, 30, 40].
Notice that [10, 30] is not a subarray because the elements are not adjacent in the original array.

Properties of Subarrays:
1. Elements must be continuous.
2. Original relative order must be maintained.
3. Every single element is a subarray.
4. The complete array is also a subarray.
5. A subarray is identified using a starting index and an ending index.

2.2 Number of Possible Subarrays
For an array containing n elements, the total number of non-empty subarrays is:
Number of subarrays = n(n + 1) / 2
Example: For an array of size 4: 4(4 + 1) / 2 = 20 / 2 = 10 non-empty subarrays.

2.3 What Is a Subsequence?
A subsequence is a sequence formed by selecting elements from an array without changing their original relative order. Unlike a subarray, the selected elements do not need to be continuous.
Example — Original array: 10 20 30 40
Possible subsequences (examples): [10], [20], [10, 20], [10, 30], [10, 40], [20, 40], [10, 20, 40], [10, 30, 40].
For example, [10, 30] is a valid subsequence because the original order is maintained, even though the elements are not adjacent. However, [30, 10] is not a valid subsequence because it changes the original order.

Properties of Subsequences:
1. Elements must maintain their original relative order.
2. Elements do not need to be adjacent.
3. Elements can be skipped.
4. The original array itself is a subsequence.
5. The empty subsequence is also possible when we consider all subsequences.

2.4 Number of Possible Subsequences
• Total subsequences including empty = 2^n
• Non-empty subsequences = 2^n − 1
Example: For an array of size 3: 2^3 = 8 subsequences including the empty subsequence, or 7 non-empty subsequences.

Important: Every non-empty subarray is a subsequence, but every subsequence is not necessarily a subarray.`,
        comparisonTable: {
          headers: ['Property', 'Subarray', 'Subsequence'],
          rows: [
            ['Continuity', 'Required', 'Not required'],
            ['Original order', 'Maintained', 'Maintained'],
            ['Elements can be skipped', 'No', 'Yes'],
            ['Empty selection', 'Not counted as a non-empty subarray', 'Can be included'],
            ['Number of possibilities', 'n(n + 1) / 2', '2^n, including empty'],
            ['Example from {10,20,30,40}', '{20,30}', '{10,30,40}']
          ]
        }
      },
      {
        id: 'a04-ar-c16-generate-subarrays',
        title: 'AR-C16 (3.1): Generating All Subarrays',
        content: `3.1 Generating All Subarrays
To generate all possible subarrays, we need to consider every possible starting index and ending index.
We can use two nested loops:
• The outer loop selects the starting index.
• The inner loop selects the ending index.

Example — Array: 10 20 30
Possible subarrays:
• Starting index 0: [10], [10, 20], [10, 20, 30]
• Starting index 1: [20], [20, 30]
• Starting index 2: [30]
Total subarrays: 3(3 + 1) / 2 = 6.

Algorithm:
1. Start the first loop from index 0.
2. Select a starting index i.
3. Start the second loop from i.
4. Select an ending index j.
5. Print all elements from index i to index j.
6. Repeat until every possible starting and ending pair is covered.

Complexity Analysis:
• There are O(n²) possible starting and ending index pairs.
• Up to O(n) elements printed for each subarray.
• Time complexity: O(n³) when printing every element of every subarray.
• Auxiliary space: O(1), excluding output.
The number of subarrays is O(n²), but printing all their elements takes O(n³) time.`,
        codeBlocks: [
          {
            caption: '3.1 Generating All Subarrays in C++',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30};
    int n = 3;

    for (int i = 0; i < n; i++) {

        for (int j = i; j < n; j++) {

            cout << "[";

            for (int k = i; k <= j; k++) {
                cout << arr[k];

                if (k < j) {
                    cout << ", ";
                }
            }

            cout << "]" << endl;
        }
    }

    return 0;
}`,
            expectedOutput: `[10]
[10, 20]
[10, 20, 30]
[20]
[20, 30]
[30]`,
            explanation: 'Outer loop picks start index i, middle loop picks end index j >= i, and inner loop prints arr[i..j].'
          }
        ]
      },
      {
        id: 'a04-ar-c16-subarray-sums',
        title: 'AR-C16 (3.2): Calculating the Sum of Every Subarray (Recalculation vs. Running Sum)',
        content: `3.2 Calculating the Sum of Every Subarray
Example — Array: 1 2 3
Possible subarrays and their sums:
• [1] -> 1
• [1, 2] -> 3
• [1, 2, 3] -> 6
• [2] -> 2
• [2, 3] -> 5
• [3] -> 3

Approach 1: Recalculate Each Subarray Sum
For each starting and ending index, traverse the selected range and calculate its sum.
Complexity: Time O(n³), Auxiliary space O(1).
This approach repeatedly adds elements that may already have been included in another subarray sum.

Approach 2: Running Sum
Instead of calculating the sum from the beginning every time, maintain a running sum.
Idea — For each starting index:
1. Initialize sum = 0.
2. Extend the ending index one position at a time.
3. Add the newly included element to sum.
4. Print the current sum.
Complexity: Time O(n²), Auxiliary space O(1).

Key takeaway: Maintaining a running sum avoids repeatedly adding the same elements and reduces the time complexity from O(n³) to O(n²).`,
        dryRunTable: {
          headers: ['Starting index i', 'Ending index j', 'New element', 'Running sum'],
          rows: [
            ['0', '0', '1', '1'],
            ['0', '1', '2', '3'],
            ['0', '2', '3', '6'],
            ['1', '1', '2', '2'],
            ['1', '2', '3', '5'],
            ['2', '2', '3', '3']
          ]
        },
        comparisonTable: {
          headers: ['Approach', 'Time complexity', 'Auxiliary space'],
          rows: [
            ['Recalculate each sum', 'O(n³)', 'O(1)'],
            ['Running sum', 'O(n²)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: 'Approach 1: Recalculate Each Subarray Sum — O(n³)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 3};
    int n = 3;

    for (int i = 0; i < n; i++) {

        for (int j = i; j < n; j++) {

            int sum = 0;

            for (int k = i; k <= j; k++) {
                sum += arr[k];
            }

            cout << "Subarray sum = " << sum << endl;
        }
    }

    return 0;
}`,
            expectedOutput: `Subarray sum = 1
Subarray sum = 3
Subarray sum = 6
Subarray sum = 2
Subarray sum = 5
Subarray sum = 3`,
            explanation: 'Recomputes the sum from k = i to j for each (i, j) pair in O(n³) time.'
          },
          {
            caption: 'Approach 2: Running Sum — O(n²)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 3};
    int n = 3;

    for (int i = 0; i < n; i++) {

        int sum = 0;

        for (int j = i; j < n; j++) {

            sum += arr[j];

            cout << "Subarray sum = " << sum << endl;
        }
    }

    return 0;
}`,
            expectedOutput: `Subarray sum = 1
Subarray sum = 3
Subarray sum = 6
Subarray sum = 2
Subarray sum = 5
Subarray sum = 3`,
            explanation: 'Extends the previous subarray sum by adding arr[j] directly, eliminating the third loop.'
          }
        ]
      },
      {
        id: 'a04-ar-c17-rotate-one',
        title: 'AR-C17 (4.1–4.2): Left and Right Rotation by One Position',
        content: `4. AR-C17 — Array Rotation
Array rotation means shifting the elements of an array towards the left or right by a specified number of positions. Unlike reversing an array, rotation does not change the relative circular order of the elements.

4.1 Left Rotation by One Position
In left rotation:
• The first element moves to the last position.
• Every other element shifts one position to the left.
Example: Original: 10 20 30 40 50 -> After left rotation by 1: 20 30 40 50 10.
Complexity: Time O(n), Auxiliary space O(1).

4.2 Right Rotation by One Position
In right rotation:
• The last element moves to the first position.
• Every other element shifts one position to the right.
Example: Original: 10 20 30 40 50 -> After right rotation by 1: 50 10 20 30 40.
Complexity: Time O(n), Auxiliary space O(1).`,
        codeBlocks: [
          {
            caption: '4.1 Left Rotation by One Position',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int first = arr[0];

    for (int i = 0; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }

    arr[n - 1] = first;

    cout << "After left rotation: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'After left rotation: 20 30 40 50 10',
            explanation: 'Saves arr[0], shifts indices 1..n-1 left by 1, and writes first at arr[n - 1].'
          },
          {
            caption: '4.2 Right Rotation by One Position',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int last = arr[n - 1];

    for (int i = n - 1; i > 0; i--) {
        arr[i] = arr[i - 1];
    }

    arr[0] = last;

    cout << "After right rotation: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'After right rotation: 50 10 20 30 40',
            explanation: 'Saves arr[n - 1], shifts indices n-2..0 right by 1, and writes last at arr[0].'
          }
        ]
      },
      {
        id: 'a04-ar-c17-rotate-k',
        title: 'AR-C17 (4.3–4.4): Left and Right Rotation by K Positions (Repeated vs. Reversal)',
        content: `4.3 Left Rotation by K Positions
Example: Original array: 10 20 30 40 50 -> Left rotation by 2: 30 40 50 10 20.

Approach 1: Repeated Rotation
Perform left rotation by one position repeatedly, k times.
Complexity: Time O(n × k), Auxiliary space O(1). Inefficient when k is large.

Why Do We Use k % n?
Rotating an array by its full length produces the original array (e.g., rotating 10 20 30 40 50 by 5 gives 10 20 30 40 50).
Therefore, we reduce the number of rotations: k = k mod n.
For an array of size 5 and k = 7: Effective rotations = 7 % 5 = 2. Rotating by 7 positions is equivalent to rotating by 2 positions.

Approach 2: Reversal Algorithm (Left Rotation by k)
Performs left rotation in O(n) time and O(1) auxiliary space:
1. Reverse the first k elements.
2. Reverse the remaining n-k elements.
3. Reverse the entire array.
Trace on [10, 20, 30, 40, 50] with k = 2:
• Step 1 (reverse first 2): 20 10 30 40 50
• Step 2 (reverse remaining): 20 10 50 40 30
• Step 3 (reverse entire array): 30 40 50 10 20

4.4 Right Rotation by K Positions
Right rotation by k positions moves the last k elements to the beginning.
Example: Original: 10 20 30 40 50 -> Right rotation by 2: 40 50 10 20 30.
Reversal Algorithm for right rotation by k:
1. Reverse the entire array.
2. Reverse the first k elements.
3. Reverse the remaining elements.
Complexity: Time O(n), Auxiliary space O(1).

Important: When n = 0, no rotation should be performed. The programs check n > 0 before computing k % n.`,
        comparisonTable: {
          headers: ['Operation', 'Time complexity', 'Auxiliary space'],
          rows: [
            ['Left rotation by one', 'O(n)', 'O(1)'],
            ['Right rotation by one', 'O(n)', 'O(1)'],
            ['Rotation by k using repetition', 'O(n × k)', 'O(1)'],
            ['Left rotation by k using reversal', 'O(n)', 'O(1)'],
            ['Right rotation by k using reversal', 'O(n)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '4.3 Approach 1: Left Rotation by K Using Repeated Rotation',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int k = 2;

    if (n > 0) {
        k = k % n;
    }

    for (int r = 0; r < k; r++) {

        int first = arr[0];

        for (int i = 0; i < n - 1; i++) {
            arr[i] = arr[i + 1];
        }

        arr[n - 1] = first;
    }

    cout << "After left rotation: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'After left rotation: 30 40 50 10 20',
            explanation: 'Performs single-step left shift k % n times in O(n × k) time.'
          },
          {
            caption: '4.3 Approach 2: Left Rotation by K Using Reversal Algorithm',
            code: `#include <iostream>
using namespace std;

void reverseArray(int arr[], int left, int right) {

    while (left < right) {

        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int k = 2;

    if (n > 0) {

        k = k % n;

        reverseArray(arr, 0, k - 1);
        reverseArray(arr, k, n - 1);
        reverseArray(arr, 0, n - 1);
    }

    cout << "After left rotation: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'After left rotation: 30 40 50 10 20',
            explanation: 'Reverses [0..k-1], [k..n-1], then [0..n-1] in O(n) time and O(1) space.'
          },
          {
            caption: '4.4 Right Rotation by K Using Reversal Algorithm',
            code: `#include <iostream>
using namespace std;

void reverseArray(int arr[], int left, int right) {

    while (left < right) {

        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int k = 2;

    if (n > 0) {

        k = k % n;

        reverseArray(arr, 0, n - 1);
        reverseArray(arr, 0, k - 1);
        reverseArray(arr, k, n - 1);
    }

    cout << "After right rotation: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'After right rotation: 40 50 10 20 30',
            explanation: 'Reverses [0..n-1], then [0..k-1], then [k..n-1] in O(n) time and O(1) space.'
          }
        ]
      },
      {
        id: 'a04-ar-c18-prefix-suffix',
        title: 'AR-C18 (5.1–5.2): Prefix Sums and Suffix Sums',
        content: `5. AR-C18 — Prefix and Suffix Sums
Prefix sums and suffix sums are techniques used to calculate sums over portions of an array efficiently. They are especially useful when multiple range-sum queries need to be answered.

5.1 What Is a Prefix Sum?
A prefix sum at an index represents the sum of all elements from the beginning of the array up to that index (cumulative sum from left to right).
Example: arr = [2, 4, 6, 8, 10] -> prefix = [2, 6, 12, 20, 30].
Prefix Sum Formula:
• prefix[0] = arr[0]
• For every index i > 0: prefix[i] = prefix[i − 1] + arr[i]
Algorithm:
1. Create a prefix sum array.
2. Copy the first element of the original array into prefix[0].
3. Start from index 1.
4. Add the current array element to the previous prefix sum.
5. Store the result in the current prefix position.
Complexity: Time O(n), Auxiliary space O(n) for the separate prefix array.

5.2 What Is a Suffix Sum?
A suffix sum at an index represents the sum of all elements from that index to the end of the array (cumulative sum from right to left).
Example: arr = [2, 4, 6, 8, 10] -> suffix = [30, 28, 24, 18, 10].
Suffix Sum Formula:
• suffix[n − 1] = arr[n − 1]
• For every index i before the last index: suffix[i] = arr[i] + suffix[i + 1]
Algorithm:
1. Create a suffix sum array.
2. Copy the last element into suffix[n-1].
3. Traverse the original array from right to left.
4. Add the current element to the next suffix sum.
5. Store the result at the current index.
Complexity: Time O(n), Auxiliary space O(n) for the separate suffix array.`,
        dryRunTable: {
          headers: ['Index', 'Original element', 'Prefix sum', 'Suffix sum'],
          rows: [
            ['0', '2', '2', '2 + 4 + 6 + 8 + 10 = 30'],
            ['1', '4', '2 + 4 = 6', '4 + 6 + 8 + 10 = 28'],
            ['2', '6', '2 + 4 + 6 = 12', '6 + 8 + 10 = 24'],
            ['3', '8', '2 + 4 + 6 + 8 = 20', '8 + 10 = 18'],
            ['4', '10', '2 + 4 + 6 + 8 + 10 = 30', '10']
          ]
        },
        comparisonTable: {
          headers: ['Property', 'Prefix Sum', 'Suffix Sum'],
          rows: [
            ['Direction', 'Left to right', 'Right to left'],
            ['Starting point', 'First element', 'Last element'],
            ['Formula', 'prefix[i-1] + arr[i]', 'suffix[i+1] + arr[i]'],
            ['First/last value', 'prefix[0] = arr[0]', 'suffix[n-1] = arr[n-1]'],
            ['Main purpose', 'Cumulative sum from beginning', 'Cumulative sum to the end']
          ]
        },
        codeBlocks: [
          {
            caption: '5.1 Building a Prefix Sum Array',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5;

    int prefix[5];

    prefix[0] = arr[0];

    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    cout << "Prefix sum array: ";

    for (int i = 0; i < n; i++) {
        cout << prefix[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Prefix sum array: 2 6 12 20 30',
            explanation: 'Builds prefix[] from left to right in O(n) time and O(n) space.'
          },
          {
            caption: '5.2 Building a Suffix Sum Array',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5;

    int suffix[5];

    suffix[n - 1] = arr[n - 1];

    for (int i = n - 2; i >= 0; i--) {
        suffix[i] = arr[i] + suffix[i + 1];
    }

    cout << "Suffix sum array: ";

    for (int i = 0; i < n; i++) {
        cout << suffix[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Suffix sum array: 30 28 24 18 10',
            explanation: 'Builds suffix[] from right to left in O(n) time and O(n) space.'
          }
        ]
      },
      {
        id: 'a04-ar-c18-range-sum',
        title: 'AR-C18 (5.3–5.4): Range Sum Queries & Applications',
        content: `5.3 Range Sum Queries Using Prefix Sums
A range-sum query asks us to calculate the sum of elements between two given indices.
Example: Array: [2, 4, 6, 8, 10] (indices 0..4). Find the sum from index 1 to index 3:
Selected elements: 4 + 6 + 8 = 18.

Without Prefix Sums:
Traverse the requested range directly and add all elements. Takes O(n) in the worst case per query (O(q × n) for q queries).

With Prefix Sums:
Using prefix = [2, 6, 12, 20, 30], the sum from index L to index R is:
Range Sum(L, R) =
• prefix[R], when L = 0
• prefix[R] − prefix[L − 1], when L > 0
For range index 1 to index 3: Range Sum = prefix[3] − prefix[0] = 20 − 2 = 18.

The prefix sum technique is especially useful when the same array receives many range-sum queries and does not change between queries.
Important: If the array elements are modified, the stored prefix sums may become outdated and need to be updated or rebuilt.

5.4 Applications of Prefix and Suffix Sums
Prefix sum applications:
1. Calculating range sums.
2. Finding cumulative totals.
3. Solving multiple sum queries.
4. Finding equilibrium indices.
5. Solving subarray sum problems.

Suffix sum applications:
1. Calculating sums from an index to the end.
2. Finding right-side cumulative totals.
3. Solving problems involving left and right portions of an array.
4. Supporting problems that compare prefix and suffix values.

Connection to another concept: Prefix and suffix sums are useful in solving the Equilibrium Index problem, covered separately as AR-C26 in A06.`,
        comparisonTable: {
          headers: ['Operation', 'Without prefix sums', 'With prefix sums'],
          rows: [
            ['Preprocessing', 'Not required', 'O(n)'],
            ['One range-sum query', 'O(n)', 'O(1)'],
            ['q range-sum queries', 'O(q × n)', 'O(n + q)']
          ]
        },
        codeBlocks: [
          {
            caption: '5.3 Answering Range Sum Queries with Prefix Sums',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5;

    int prefix[5];
    prefix[0] = arr[0];

    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    int L = 1;
    int R = 3;

    int sum;

    if (L == 0) {
        sum = prefix[R];
    }
    else {
        sum = prefix[R] - prefix[L - 1];
    }

    cout << "Range sum = " << sum;

    return 0;
}`,
            expectedOutput: 'Range sum = 18',
            explanation: 'Computes prefix[] in O(n) preprocessing time and answers Range Sum(1, 3) in O(1).'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confusing subarrays and subsequences',
        problem: 'Treating non-adjacent elements like [10, 30] as a subarray or reordering elements as a subsequence.',
        correction: 'Subarrays require continuous adjacent elements; subsequences allow skipping elements while preserving original order.'
      },
      {
        mistake: 'Incorrect subarray loop boundaries',
        problem: 'Starting the ending index loop j at 0 instead of i generates invalid or duplicate pairs.',
        correction: 'The ending index must start from the selected starting index (for (int j = i; j < n; j++)).'
      },
      {
        mistake: 'Repeatedly calculating subarray sums',
        problem: 'Using a third inner loop to sum [i..j] wastes O(n) per subarray, resulting in O(n³) time.',
        correction: 'Use a running sum (sum += arr[j]) to avoid repeated additions and reduce complexity to O(n²).'
      },
      {
        mistake: 'Forgetting the rotation direction',
        problem: 'Mixing up left rotation and right rotation shifts elements the wrong way.',
        correction: 'Left rotation moves the first element to the end; right rotation moves the last element to the beginning.'
      },
      {
        mistake: 'Not reducing k using k % n',
        problem: 'Performing k rotations when k >= n wastes work on full-cycle rotations.',
        correction: 'Use k = k % n to avoid unnecessary rotations.'
      },
      {
        mistake: 'Dividing by zero when reducing k',
        problem: 'Evaluating k % n when n == 0 triggers a division-by-zero error.',
        correction: 'Do not perform modulo when the array size is zero (guard with if (n > 0)).'
      },
      {
        mistake: 'Incorrect reversal order in the reversal algorithm',
        problem: 'Applying the right-rotation reversal order for left rotation (or vice versa) yields the wrong rotation.',
        correction: 'For left rotation by k: reverse(0, k-1), reverse(k, n-1), reverse(0, n-1). For right rotation by k: reverse(0, n-1), reverse(0, k-1), reverse(k, n-1).'
      },
      {
        mistake: 'Incorrect prefix initialization',
        problem: 'Leaving prefix[0] uninitialized or setting it to 0 shifts indices or produces wrong sums.',
        correction: 'The first prefix value must equal the first original array element (prefix[0] = arr[0]).'
      },
      {
        mistake: 'Incorrect suffix initialization',
        problem: 'Starting suffix calculation without setting suffix[n - 1] = arr[n - 1] causes out-of-bounds reads or wrong values.',
        correction: 'The last suffix value must equal the last original array element (suffix[n - 1] = arr[n - 1]).'
      },
      {
        mistake: 'Incorrect range-sum formula (prefix[R] - prefix[L])',
        problem: 'Subtracting prefix[L] excludes arr[L] itself from the range [L, R].',
        correction: 'When L > 0, subtract prefix[L - 1], not prefix[L]; when L == 0, return prefix[R].'
      },
      {
        mistake: 'Integer overflow in prefix/suffix/subarray sums',
        problem: 'Large array values or large totals overflow 32-bit int.',
        correction: 'For large array values or large sums, use long long instead of int.'
      }
    ],
    dsaConnection: {
      explanation: 'A04 bridges foundational array problem solving (A03) and advanced algorithms (A06): AR-C16 subarray sums lead directly to Kadane\'s Algorithm (AR-C23), AR-C17 uses reversal (AR-C12), and AR-C18 prefix/suffix sums power Equilibrium Index (AR-C26).',
      structureUsage: [
        { structure: 'AR-C15 (Subarrays & Subsequences)', usage: 'n(n+1)/2 non-empty subarrays vs. 2^n subsequences.' },
        { structure: 'AR-C16 (Subarray Sums)', usage: 'Running sum O(n²) foundation before Kadane\'s O(n) algorithm (AR-C23 in A06).' },
        { structure: 'AR-C17 (Array Rotation)', usage: 'In-place 3-step reversal using two pointers (AR-C12) in O(n) time, O(1) space.' },
        { structure: 'AR-C18 (Prefix & Suffix Sums)', usage: 'O(1) range-sum queries and foundation for Equilibrium Index (AR-C26 in A06).' }
      ]
    },
    practiceQuestions: [
      {
        id: 'a04-q1',
        type: 'coding',
        question: 'Basic Q1: Generate all possible subarrays of an array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30};
    int n = 3;
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            cout << "[";
            for (int k = i; k <= j; k++) {
                cout << arr[k] << (k < j ? ", " : "");
            }
            cout << "]\\n";
        }
    }
    return 0;
}`,
        explanation: 'Three nested loops over start i, end j >= i, and k from i to j print all n(n+1)/2 subarrays.'
      },
      {
        id: 'a04-q2',
        type: 'predict_output',
        question: 'Basic Q2: Count the total number of non-empty subarrays.',
        correctAnswer: 'n * (n + 1) / 2',
        explanation: 'There are n subarrays starting at 0, n-1 starting at 1, ..., 1 starting at n-1, totaling n(n + 1) / 2 in O(1) time.'
      },
      {
        id: 'a04-q3',
        type: 'predict_output',
        question: 'Basic Q3: Find the total number of subsequences including the empty subsequence.',
        correctAnswer: '2^n (1 << n for small n)',
        explanation: 'Each of the n elements is independently either included or excluded, giving 2^n total subsequences.'
      },
      {
        id: 'a04-q4',
        type: 'coding',
        question: 'Basic Q4: Print all subarrays of an array containing five elements.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int n = 5;
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            for (int k = i; k <= j; k++) cout << arr[k] << " ";
            cout << "\\n";
        }
    }
    return 0;
}`,
        explanation: 'Outputs all 5*(5+1)/2 = 15 non-empty subarrays.'
      },
      {
        id: 'a04-q5',
        type: 'coding',
        question: 'Basic Q5: Calculate the sum of every subarray using a running sum.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 3};
    int n = 3;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            cout << sum << "\\n";
        }
    }
    return 0;
}`,
        explanation: 'Maintains a running sum for each start i in O(n²) time and O(1) space.'
      },
      {
        id: 'a04-q6',
        type: 'coding',
        question: 'Basic Q6: Perform left rotation by one position.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    if (n > 0) {
        int first = arr[0];
        for (int i = 0; i < n - 1; i++) arr[i] = arr[i + 1];
        arr[n - 1] = first;
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Shifts elements left by 1 and moves arr[0] to arr[n - 1].'
      },
      {
        id: 'a04-q7',
        type: 'coding',
        question: 'Basic Q7: Perform right rotation by one position.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    if (n > 0) {
        int last = arr[n - 1];
        for (int i = n - 1; i > 0; i--) arr[i] = arr[i - 1];
        arr[0] = last;
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Shifts elements right by 1 and moves arr[n - 1] to arr[0].'
      },
      {
        id: 'a04-q8',
        type: 'coding',
        question: 'Basic Q8: Construct the prefix sum array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5, prefix[5];
    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) prefix[i] = prefix[i - 1] + arr[i];
    for (int i = 0; i < n; i++) cout << prefix[i] << " ";
    return 0;
}`,
        explanation: 'Sets prefix[0] = arr[0] and prefix[i] = prefix[i - 1] + arr[i].'
      },
      {
        id: 'a04-q9',
        type: 'coding',
        question: 'Basic Q9: Construct the suffix sum array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5, suffix[5];
    suffix[n - 1] = arr[n - 1];
    for (int i = n - 2; i >= 0; i--) suffix[i] = arr[i] + suffix[i + 1];
    for (int i = 0; i < n; i++) cout << suffix[i] << " ";
    return 0;
}`,
        explanation: 'Sets suffix[n - 1] = arr[n - 1] and fills right-to-left via suffix[i] = arr[i] + suffix[i + 1].'
      },
      {
        id: 'a04-q10',
        type: 'coding',
        question: 'Intermediate Q10: Perform left rotation by k positions.',
        correctAnswer: `#include <iostream>
using namespace std;

void rev(int arr[], int l, int r) {
    while (l < r) { int t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5, k = 2;
    if (n > 0) {
        k %= n;
        rev(arr, 0, k - 1);
        rev(arr, k, n - 1);
        rev(arr, 0, n - 1);
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Uses k %= n and the 3-step left reversal algorithm in O(n) time, O(1) space.'
      },
      {
        id: 'a04-q11',
        type: 'coding',
        question: 'Intermediate Q11: Perform right rotation by k positions.',
        correctAnswer: `#include <iostream>
using namespace std;

void rev(int arr[], int l, int r) {
    while (l < r) { int t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5, k = 2;
    if (n > 0) {
        k %= n;
        rev(arr, 0, n - 1);
        rev(arr, 0, k - 1);
        rev(arr, k, n - 1);
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'Uses k %= n and the 3-step right reversal algorithm in O(n) time, O(1) space.'
      },
      {
        id: 'a04-q12',
        type: 'coding',
        question: 'Intermediate Q12: Implement array rotation using the reversal algorithm.',
        correctAnswer: `void reverseArray(int arr[], int left, int right) {
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}
void rotateLeft(int arr[], int n, int k) {
    if (n == 0) return;
    k %= n;
    reverseArray(arr, 0, k - 1);
    reverseArray(arr, k, n - 1);
    reverseArray(arr, 0, n - 1);
}`,
        explanation: 'Reusable helper rotateLeft handles arbitrary k >= 0 cleanly in O(n) time and O(1) auxiliary space.'
      },
      {
        id: 'a04-q13',
        type: 'coding',
        question: 'Intermediate Q13: Find the sum of elements between two given indices using prefix sums.',
        correctAnswer: `int rangeSum(int prefix[], int L, int R) {
    if (L == 0) return prefix[R];
    return prefix[R] - prefix[L - 1];
}`,
        explanation: 'Returns prefix[R] when L == 0, otherwise prefix[R] - prefix[L - 1] in O(1) time.'
      },
      {
        id: 'a04-q14',
        type: 'coding',
        question: 'Intermediate Q14: Answer multiple range-sum queries using one prefix sum array.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5;
    long long prefix[5];
    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) prefix[i] = prefix[i - 1] + arr[i];
    int queries[2][2] = {{0, 2}, {1, 3}};
    for (int q = 0; q < 2; q++) {
        int L = queries[q][0], R = queries[q][1];
        long long ans = (L == 0) ? prefix[R] : prefix[R] - prefix[L - 1];
        cout << ans << "\\n";
    }
    return 0;
}`,
        explanation: 'Builds prefix[] once in O(n) and answers each query in O(1), totaling O(n + q).'
      },
      {
        id: 'a04-q15',
        type: 'coding',
        question: 'Intermediate Q15: Find the sum of elements from a given index to the end using suffix sums.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5, suffix[5];
    suffix[n - 1] = arr[n - 1];
    for (int i = n - 2; i >= 0; i--) suffix[i] = arr[i] + suffix[i + 1];
    int idx = 2;
    cout << "Sum from index " << idx << " to end = " << suffix[idx];
    return 0;
}`,
        explanation: 'suffix[idx] directly stores the sum of arr[idx..n-1] (24 for idx = 2).'
      },
      {
        id: 'a04-q16',
        type: 'coding',
        question: 'Intermediate Q16: Find the maximum sum among all subarrays using the running-sum approach.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int n = 9;
    int maxSum = arr[0];
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            if (sum > maxSum) maxSum = sum;
        }
    }
    cout << "Maximum subarray sum = " << maxSum;
    return 0;
}`,
        explanation: 'Initializes maxSum = arr[0] and updates over all running sums in O(n²) time and O(1) space.'
      },
      {
        id: 'a04-q17',
        type: 'coding',
        question: 'Challenge Q17: Find the subarray with the largest sum.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int n = 9;
    int maxSum = arr[0], bestL = 0, bestR = 0;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            if (sum > maxSum) {
                maxSum = sum;
                bestL = i;
                bestR = j;
            }
        }
    }
    for (int k = bestL; k <= bestR; k++) cout << arr[k] << " ";
    return 0;
}`,
        explanation: 'Tracks bestL and bestR whenever a larger running sum is found (or use Kadane\'s Algorithm in A06 for O(n)).'
      },
      {
        id: 'a04-q18',
        type: 'coding',
        question: 'Challenge Q18: Find the length of the longest subarray with a given sum, under suitable input constraints.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 3, 1, 1, 1, 1};
    int n = 7, target = 3, maxLen = 0;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            if (sum == target && (j - i + 1) > maxLen) {
                maxLen = j - i + 1;
            }
        }
    }
    cout << "Longest length = " << maxLen;
    return 0;
}`,
        explanation: 'Checks running sums against target and records the maximum length j - i + 1 (3 for [1, 1, 1]).'
      },
      {
        id: 'a04-q19',
        type: 'coding',
        question: 'Challenge Q19: Find an index where the sum of elements on the left equals the sum of elements on the right.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 3, 5, 2, 2};
    int n = 5;
    long long total = 0, leftSum = 0;
    for (int i = 0; i < n; i++) total += arr[i];
    for (int i = 0; i < n; i++) {
        long long rightSum = total - leftSum - arr[i];
        if (leftSum == rightSum) {
            cout << "Equilibrium index = " << i;
            return 0;
        }
        leftSum += arr[i];
    }
    cout << -1;
    return 0;
}`,
        explanation: 'Uses totalSum - leftSum - arr[i] == leftSum in O(n) time and O(1) space (covered in detail as AR-C26 in A06).'
      },
      {
        id: 'a04-q20',
        type: 'coding',
        question: 'Challenge Q20: Find the number of subarrays whose sum equals a given value.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 3, -3, 1, 1, 1};
    int n = 7, target = 3, count = 0;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            if (sum == target) count++;
        }
    }
    cout << "Count = " << count;
    return 0;
}`,
        explanation: 'Counts every (i, j) pair whose running sum equals target in O(n²) time and O(1) space.'
      },
      {
        id: 'a04-q21',
        type: 'coding',
        question: 'Challenge Q21: Find a subarray whose sum is equal to a specified target.',
        correctAnswer: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 4, 20, 3, 10, 5};
    int n = 6, target = 33;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            if (sum == target) {
                cout << "Found from index " << i << " to " << j;
                return 0;
            }
        }
    }
    cout << "Not found";
    return 0;
}`,
        explanation: 'Reports the starting and ending indices of a subarray summing to target.'
      },
      {
        id: 'a04-q22',
        type: 'coding',
        question: 'Challenge Q22: Rotate an array to the left by k positions without using an additional array.',
        correctAnswer: `#include <iostream>
using namespace std;

void reverseRange(int arr[], int l, int r) {
    while (l < r) {
        int tmp = arr[l];
        arr[l] = arr[r];
        arr[r] = tmp;
        l++; r--;
    }
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5, k = 2;
    if (n > 0) {
        k %= n;
        reverseRange(arr, 0, k - 1);
        reverseRange(arr, k, n - 1);
        reverseRange(arr, 0, n - 1);
    }
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
        explanation: 'The 3-step reversal algorithm performs left rotation by k in-place using O(1) auxiliary space and O(n) time.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Subarray', remember: 'Continuous portion of an array' },
        { term: 'Subsequence', remember: 'Selected elements maintaining original order' },
        { term: 'Number of subarrays', remember: 'n(n + 1) / 2' },
        { term: 'Number of subsequences', remember: '2^n, including empty (2^n - 1 non-empty)' },
        { term: 'Running sum', remember: 'Avoids recalculating every subarray sum (O(n²) instead of O(n³))' },
        { term: 'Left rotation', remember: 'First element moves to the end' },
        { term: 'Right rotation', remember: 'Last element moves to the beginning' },
        { term: 'Rotation optimization', remember: 'Use k % n (when n > 0)' },
        { term: 'Reversal algorithm', remember: 'Three reversals for rotation by k in O(n) time, O(1) space' },
        { term: 'Prefix sum', remember: 'Cumulative sum from left: prefix[0] = arr[0], prefix[i] = prefix[i-1] + arr[i]' },
        { term: 'Suffix sum', remember: 'Cumulative sum from right: suffix[n-1] = arr[n-1], suffix[i] = arr[i] + suffix[i+1]' },
        { term: 'Range sum', remember: 'prefix[R] - prefix[L-1] when L is greater than zero (prefix[R] when L == 0)' }
      ],
      rules: [
        'Every non-empty subarray is a subsequence, but not every subsequence is a subarray.',
        'Number of subarrays = O(1) formula, Generating & printing all subarrays = O(n³), Recalculating subarray sums = O(n³), Running sum = O(n²).',
        'Left/Right rotation by 1 = O(n)/O(1); Rotation by k using repetition = O(n × k)/O(1); Rotation by k using reversal = O(n)/O(1).',
        'Building prefix/suffix sums = O(n) time, O(n) space; each range-sum query = O(1) time, O(1) space.',
        'Always check n > 0 before k % n, and use long long when sums can exceed int range.'
      ]
    },
    furtherLearning: {
      nextTopic: 'A05 — Array Problem-Solving Techniques',
      nextTopicId: 'A05',
      references: [
        { title: 'GeeksforGeeks — Prefix Sum Array', url: 'https://www.geeksforgeeks.org/prefix-sum-array-implementation-applications-competitive-programming/' },
        { title: 'GeeksforGeeks — Reversal algorithm for array rotation', url: 'https://www.geeksforgeeks.org/program-for-array-rotation-continued-reversal-algorithm/' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/A04 - Subarrays and Array Transformations.pdf',
      filename: 'A04 - Subarrays and Array Transformations.pdf'
    }
  },

  // =========================================================================
  // A05: Array Problem-Solving Techniques (40-Page PDF)
  // =========================================================================
  {
    id: 'A05',
    category: 'core_dsa',
    moduleId: 'arrays',
    moduleName: 'Arrays & Contiguous Memory',
    title: 'A05 — Array Problem-Solving Techniques',
    subtitle: 'Module: Arrays | Language: C++ (C++17) | Concepts Covered: AR-C19 to AR-C22',
    language: 'C++ (C++17)',
    level: 'Intermediate',
    estimatedStudyTime: '90–110 mins',
    purpose: 'Master four core array problem-solving patterns: Two-Pointer Technique (AR-C19), Fixed- and Variable-Size Sliding Windows (AR-C20), Frequency Counting and Basic Hashing with unordered_map (AR-C21), and In-Place Array Operations (AR-C22).',
    keyMotto: 'Replace O(n²) nested comparisons and O(n) extra-array copies with O(n) pointer movement, incremental sliding-window updates, O(1) hash-map lookups, and O(1)-space in-place transformations.',
    conceptTags: [
      'AR-C19',
      'AR-C20',
      'AR-C21',
      'AR-C22',
      'two_pointers',
      'sliding_window',
      'frequency_counting',
      'hashing',
      'unordered_map',
      'in_place_operations'
    ],
    prerequisiteTags: [
      'AR-C05',
      'AR-C08',
      'AR-C14',
      'AR-C16',
      'AR-C18'
    ],
    recommendedWhen: [
      'Finding pairs in a sorted array, checking palindromes, or merging two sorted arrays in O(n)',
      'Computing maximum sum or average of fixed-size windows, or shortest subarray with sum >= target',
      'Counting element frequencies, finding the most frequent element, or finding the first non-repeating element',
      'Swapping, removing elements, partitioning even/odd values, or reversing arrays in-place with O(1) auxiliary space'
    ],
    learningObjectives: [
      'Understand the two-pointer technique and identify problems where it can be applied.',
      'Solve pair-related array problems using two pointers.',
      'Understand fixed-size and variable-size sliding windows.',
      'Solve subarray problems using the sliding-window technique.',
      'Count element frequencies using arrays and hash maps.',
      'Understand basic hashing and its applications in array problems.',
      'Perform in-place array operations without creating an additional array.',
      'Analyze the time and auxiliary space complexity of these techniques.'
    ],
    prerequisites: [
      'Array declaration, indexing, and traversal (A01 & A02)',
      'Basic array problem solving and subarray fundamentals (A03 & A04)'
    ],
    introduction: {
      whatIsIt: 'A05 introduces four foundational array problem-solving techniques—Two Pointers (AR-C19), Sliding Window (AR-C20), Frequency Counting & Basic Hashing (AR-C21), and In-Place Array Operations (AR-C22)—that reduce unnecessary comparisons, avoid recalculating overlapping ranges, and minimize extra memory usage.',
      whyNeeded: [
        'Two pointers move two tracked indices intelligently instead of checking all O(n²) pairs.',
        'Sliding windows update the previous window result using NewSum = PreviousSum − OutgoingElement + IncomingElement in O(1) per step.',
        'Hashing with std::unordered_map handles negative and wide-range integer keys where direct frequency arrays fail.',
        'In-place operations modify the original array directly in O(1) auxiliary space.'
      ],
      analogy: 'Instead of re-summing every item in a 3-seat train car every time the train shifts by one seat, subtract the person who stepped off at the back and add the person who stepped on at the front.'
    },
    sections: [
      {
        id: 'a05-ar-c19-two-pointer-pair-sum',
        title: 'AR-C19 (2.1–2.3): Two-Pointer Technique, Types & Pair Sum',
        content: `2. AR-C19 — TWO-POINTER TECHNIQUE

2.1 What Is the Two-Pointer Technique?
The two-pointer technique is an array problem-solving approach that uses two variables, called pointers, to track different positions in an array. These pointers can move towards each other, move in the same direction, or move at different speeds depending on the problem. Instead of checking every possible combination of elements, we use two pointers to reduce unnecessary comparisons.
Example: Array: 10 20 30 40 50 (L at left, R at right; both identify positions in the same array and move according to problem conditions).

2.2 Types of Two-Pointer Approaches
A. Opposite-Direction Pointers: One pointer starts at the beginning, and the other starts at the end. They move towards each other.
Common applications: Finding a pair with a target sum in a sorted array; Checking whether an array is a palindrome; Reversing an array; Finding pairs that satisfy a given condition.

B. Same-Direction Pointers: Both pointers start from the beginning or from different positions and move forward.
Common applications: Removing duplicates from a sorted array; Moving selected elements to the beginning; Merging or processing sorted sequences; Maintaining a range of valid elements.

C. Fast and Slow Pointers: Two pointers move in the same direction but at different speeds (e.g., slow moves 1 position at a time, fast moves 2 positions at a time). Especially useful in linked lists, and also used in some array-processing problems.

2.3 Finding a Pair with a Given Sum
Problem: Given a sorted array and a target value, determine whether two elements add up to the target.
Example: Array: 10 20 30 40 50, Target = 70 -> Possible pair: 20 + 50 = 70.

Approach 1: Brute Force (Algorithm)
1. Select an element using the first loop.
2. Select another element using the second loop.
3. Calculate their sum.
4. If the sum equals the target, report the pair.
5. If no pair matches, report that no pair exists.
Complexity: Time O(n²) worst case, Auxiliary space O(1).

Approach 2: Two Pointers (Algorithm)
1. Initialize left = 0.
2. Initialize right = n - 1.
3. Calculate the sum of the elements at both pointers.
4. If the sum equals the target, the pair is found.
5. If the sum is smaller than the target, move left forward.
6. If the sum is greater than the target, move right backward.
7. Continue until the pointers meet or cross.

Why Do We Move the Pointers?
Initially on [10, 20, 30, 40, 50] with Target = 70: 10 + 50 = 60 (smaller than 70). Since the array is sorted, moving the left pointer forward increases the selected value: 20 + 50 = 70 (target found).
Complexity: Time O(n), Auxiliary space O(1).

Important: The opposite-direction two-pointer method described here requires a sorted array. For an unsorted array, the same pointer movement rules cannot be assumed.`,
        dryRunTable: {
          headers: ['Left value', 'Right value', 'Sum', 'Action'],
          rows: [
            ['10', '50', '60', 'Move left forward'],
            ['20', '50', '70', 'Pair found']
          ]
        },
        comparisonTable: {
          headers: ['Approach', 'Time complexity', 'Auxiliary space'],
          rows: [
            ['Brute force', 'O(n²)', 'O(1)'],
            ['Two pointers', 'O(n)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '2.3 Approach 1: Brute Force Pair Sum',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int target = 70;

    bool found = false;

    for (int i = 0; i < n; i++) {

        for (int j = i + 1; j < n; j++) {

            if (arr[i] + arr[j] == target) {

                cout << "Pair found: "
                     << arr[i] << " and " << arr[j];

                found = true;
                break;
            }
        }

        if (found) {
            break;
        }
    }

    if (!found) {
        cout << "No pair found";
    }

    return 0;
}`,
            expectedOutput: 'Pair found: 20 and 50',
            explanation: 'Checks every pair (i, j) with j > i using nested loops in O(n²) worst-case time and O(1) space.'
          },
          {
            caption: '2.3 Approach 2: Two Pointers Pair Sum (Sorted Array)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int target = 70;

    int left = 0;
    int right = n - 1;

    bool found = false;

    while (left < right) {

        int sum = arr[left] + arr[right];

        if (sum == target) {

            cout << "Pair found: "
                 << arr[left] << " and " << arr[right];

            found = true;
            break;
        }

        else if (sum < target) {
            left++;
        }

        else {
            right--;
        }
    }

    if (!found) {
        cout << "No pair found";
    }

    return 0;
}`,
            expectedOutput: 'Pair found: 20 and 50',
            explanation: 'Moves left++ when sum < target and right-- when sum > target on a sorted array in O(n) time and O(1) space.'
          }
        ]
      },
      {
        id: 'a05-ar-c19-palindrome-merge',
        title: 'AR-C19 (2.4–2.6): Palindrome Check, Merging Sorted Arrays & Usage Criteria',
        content: `2.4 Checking Whether an Array Is a Palindrome
An array is a palindrome if it reads the same from left to right and right to left.
Example: Array: 1 2 3 2 1, Reverse: 1 2 3 2 1 -> Result: Palindrome.

Algorithm:
1. Set the left pointer to index 0.
2. Set the right pointer to index n - 1.
3. Compare the elements at both pointers.
4. If they are different, the array is not a palindrome.
5. Otherwise, move the left pointer forward and the right pointer backward.
6. If all comparisons match, the array is a palindrome.
Complexity: Time O(n), Auxiliary space O(1).

2.5 Two Pointers for Merging Two Sorted Arrays
Two pointers can also help combine two sorted arrays into one sorted array.
Example: Array 1: 10 30 50, Array 2: 20 40 60 -> Merged: 10 20 30 40 50 60.

Algorithm:
1. Initialize one pointer for each input array.
2. Compare the elements at both pointers.
3. Copy the smaller element into the result array.
4. Move the pointer of the array from which the element was selected.
5. Repeat until one array is exhausted.
6. Copy the remaining elements from the other array.
Complexity: Time O(n + m), Auxiliary space O(n + m) for the result array.

2.6 When Should We Use Two Pointers?
Use the two-pointer technique when:
1. A problem involves comparing two positions in an array.
2. A sorted array allows pointer movement to eliminate unnecessary comparisons.
3. A range must be processed without repeatedly scanning the same elements.
4. Elements need to be compared from opposite ends.
5. Two sorted arrays need to be processed together.

Key takeaway: Two pointers reduce unnecessary comparisons by carefully moving two positions according to the problem's conditions.`,
        dryRunTable: {
          headers: ['Left index', 'Right index', 'Comparison', 'Result'],
          rows: [
            ['0', '4', '1 == 1', 'Match'],
            ['1', '3', '2 == 2', 'Match'],
            ['2', '2', 'Pointers meet', 'Stop']
          ]
        },
        codeBlocks: [
          {
            caption: '2.4 Checking Whether an Array Is a Palindrome',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 3, 2, 1};
    int n = 5;

    int left = 0;
    int right = n - 1;

    bool palindrome = true;

    while (left < right) {

        if (arr[left] != arr[right]) {
            palindrome = false;
            break;
        }

        left++;
        right--;
    }

    if (palindrome) {
        cout << "Array is a palindrome";
    }
    else {
        cout << "Array is not a palindrome";
    }

    return 0;
}`,
            expectedOutput: 'Array is a palindrome',
            explanation: 'Compares symmetric pairs from both ends inward in O(n) time and O(1) space.'
          },
          {
            caption: '2.5 Two Pointers for Merging Two Sorted Arrays',
            code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {10, 30, 50};
    int b[] = {20, 40, 60};

    int n = 3;
    int m = 3;

    int result[6];

    int i = 0;
    int j = 0;
    int k = 0;

    while (i < n && j < m) {

        if (a[i] <= b[j]) {
            result[k] = a[i];
            i++;
        }
        else {
            result[k] = b[j];
            j++;
        }

        k++;
    }

    while (i < n) {
        result[k] = a[i];
        i++;
        k++;
    }

    while (j < m) {
        result[k] = b[j];
        j++;
        k++;
    }

    cout << "Merged array: ";

    for (int x = 0; x < n + m; x++) {
        cout << result[x] << " ";
    }
}`,
            expectedOutput: 'Merged array: 10 20 30 40 50 60',
            explanation: 'Walks i through a[] and j through b[] in O(n + m) time and O(n + m) auxiliary space.'
          }
        ]
      },
      {
        id: 'a05-ar-c20-fixed-sliding-window',
        title: 'AR-C20 (3.1–3.4): Sliding-Window Technique & Fixed-Size Windows',
        content: `3. AR-C20 — SLIDING-WINDOW TECHNIQUE

3.1 What Is the Sliding-Window Technique?
The sliding-window technique is used to process a continuous portion of an array. A window represents a selected range of consecutive elements. Instead of recalculating the result for every new range, we update the previous window's result by removing the element that leaves the window and adding the new element that enters it.
Example: Array: 2 4 6 8 10 with window size 3 -> Window 1: [2 4 6], slide right -> [4 6 8], slide again -> [6 8 10]. Window size remains 3.

3.2 Types of Sliding Windows
A. Fixed-Size Sliding Window: The window size remains constant (e.g., maximum sum of a subarray of size k, average of every continuous group of k elements, minimum sum of a subarray of size k).
B. Variable-Size Sliding Window: The window size changes depending on a condition (e.g., smallest subarray with sum >= target, longest subarray satisfying a particular condition, longest substring without repeating characters). The window expands or shrinks until the required condition is satisfied.

3.3 Maximum Sum of a Subarray of Size K
Problem: Given an array and a number k, find the maximum sum among all continuous subarrays of exactly k elements.
Example: Array: 2 1 5 1 3 2, k = 3. Windows: [2,1,5]=8, [1,5,1]=7, [5,1,3]=9, [1,3,2]=6 -> Maximum sum = 9.

Approach 1: Brute Force (Time: O(n × k), Auxiliary space: O(1))
1. Select every possible starting position.
2. Calculate the sum of the next k elements.
3. Compare the sum with the maximum found so far.
4. Return the maximum.

Approach 2: Fixed-Size Sliding Window (Time: O(n), Auxiliary space: O(1))
Formula: NewSum = PreviousSum − OutgoingElement + IncomingElement
Algorithm:
1. Calculate the sum of the first k elements.
2. Store it as the initial window sum.
3. Initialize the maximum sum with this value.
4. Move the window one position at a time.
5. Subtract the element leaving the window.
6. Add the new element entering the window.
7. Update the maximum sum.
8. Return the maximum.

3.4 Finding the Average of Every Window of Size K
Example: Array: 2 4 6 8 10, k = 2 -> Windows: [2,4] sum 6 avg 3; [4,6] sum 10 avg 5; [6,8] sum 14 avg 7; [8,10] sum 18 avg 9. Time: O(n), Auxiliary space: O(1).`,
        dryRunTable: {
          headers: ['Window', 'Calculation', 'Window sum', 'Maximum'],
          rows: [
            ['2, 1, 5', 'Initial sum', '8', '8'],
            ['1, 5, 1', '8 - 2 + 1', '7', '8'],
            ['5, 1, 3', '7 - 1 + 3', '9', '9'],
            ['1, 3, 2', '9 - 5 + 2', '6', '9']
          ]
        },
        comparisonTable: {
          headers: ['Approach', 'Time complexity', 'Auxiliary space'],
          rows: [
            ['Brute force', 'O(n × k)', 'O(1)'],
            ['Sliding window', 'O(n)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '3.3 Approach 1: Brute Force Maximum Sum of Size K',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 1, 5, 1, 3, 2};
    int n = 6;
    int k = 3;

    int maxSum = arr[0] + arr[1] + arr[2];

    for (int i = 0; i <= n - k; i++) {

        int sum = 0;

        for (int j = i; j < i + k; j++) {
            sum += arr[j];
        }

        if (sum > maxSum) {
            maxSum = sum;
        }
    }

    cout << "Maximum sum = " << maxSum;

    return 0;
}`,
            expectedOutput: 'Maximum sum = 9',
            explanation: 'Recomputes each k-element window from scratch in O(n × k) time and O(1) space.'
          },
          {
            caption: '3.3 Approach 2: Fixed-Size Sliding Window Maximum Sum',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 1, 5, 1, 3, 2};
    int n = 6;
    int k = 3;

    if (k <= 0 || k > n) {
        cout << "Invalid window size";
        return 0;
    }

    int windowSum = 0;

    for (int i = 0; i < k; i++) {
        windowSum += arr[i];
    }

    int maxSum = windowSum;

    for (int i = k; i < n; i++) {

        windowSum = windowSum - arr[i - k] + arr[i];

        if (windowSum > maxSum) {
            maxSum = windowSum;
        }
    }

    cout << "Maximum sum = " << maxSum;

    return 0;
}`,
            expectedOutput: 'Maximum sum = 9',
            explanation: 'Validates 0 < k <= n, builds first window, then slides in O(1) per element for O(n) total time.'
          },
          {
            caption: '3.4 Average of Every Window of Size K',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int n = 5;
    int k = 2;

    if (k <= 0 || k > n) {
        cout << "Invalid window size";
        return 0;
    }

    int windowSum = 0;

    for (int i = 0; i < k; i++) {
        windowSum += arr[i];
    }

    cout << "Averages: ";
    cout << (double)windowSum / k << " ";

    for (int i = k; i < n; i++) {

        windowSum = windowSum - arr[i - k] + arr[i];

        cout << (double)windowSum / k << " ";
    }

    return 0;
}`,
            expectedOutput: 'Averages: 3 5 7 9',
            explanation: 'Uses (double)windowSum / k after each O(1) window shift.'
          }
        ]
      },
      {
        id: 'a05-ar-c20-variable-sliding-window',
        title: 'AR-C20 (3.5–3.6): Variable-Size Sliding Window & Usage Criteria',
        content: `3.5 Variable-Size Sliding Window
In a variable-size sliding window, the window expands or shrinks according to a condition. Unlike a fixed-size window, its size is not predetermined.

Example: Smallest Subarray with Sum Greater Than or Equal to a Target
Problem: Given an array of positive integers and a target sum, find the minimum length of a continuous subarray whose sum is greater than or equal to the target.
Example: Array: 2 3 1 2 4 3, Target = 7. Qualifying subarrays include 2+3+1+2=8, 3+1+2+4=10, 4+3=7. Shortest is [4, 3] -> Minimum length = 2.

Algorithm:
1. Initialize two pointers: left = 0, right = 0.
2. Maintain a variable windowSum.
3. Expand the window by adding the element at right.
4. When the sum becomes greater than or equal to the target:
   • Update the minimum window length.
   • Remove the element at left from the sum.
   • Move left forward to shrink the window.
5. Continue until all possible right positions are processed.
6. If no valid window exists, report that no qualifying subarray was found.

Complexity:
• Time: O(n). Although there is a nested while loop, each pointer moves forward at most n times. Therefore, the overall time complexity is O(n).
• Auxiliary space: O(1).

Important limitation: This particular shrinking-window method assumes all array elements are positive. With negative numbers, removing an element does not always decrease the window sum, so this method is not generally correct.

3.6 When Should We Use Sliding Windows?
Use sliding windows when:
1. A problem involves continuous elements.
2. A fixed-size range must be processed repeatedly.
3. A subarray must satisfy a particular condition.
4. Previous window calculations can be reused.
5. The problem asks for the maximum, minimum, sum, or average of continuous ranges.

Key takeaway: Sliding windows reduce repeated calculations by updating the result as the window moves.`,
        dryRunTable: {
          headers: ['Right element', 'Window', 'Sum', 'Action'],
          rows: [
            ['2', '2', '2', 'Expand'],
            ['3', '2, 3', '5', 'Expand'],
            ['1', '2, 3, 1', '6', 'Expand'],
            ['2', '2, 3, 1, 2', '8', 'Valid; shrink'],
            ['4', '3, 1, 2, 4', '10', 'Valid; shrink'],
            ['3', '4, 3', '7', 'Valid; minimum length 2']
          ]
        },
        codeBlocks: [
          {
            caption: '3.5 Smallest Subarray with Sum >= Target (Positive Integers)',
            code: `#include <iostream>
#include <climits>
using namespace std;

int main() {
    int arr[] = {2, 3, 1, 2, 4, 3};
    int n = 6;
    int target = 7;

    int left = 0;
    int windowSum = 0;

    int minLength = INT_MAX;

    for (int right = 0; right < n; right++) {

        windowSum += arr[right];

        while (windowSum >= target) {

            int length = right - left + 1;

            if (length < minLength) {
                minLength = length;
            }

            windowSum -= arr[left];
            left++;
        }
    }

    if (minLength == INT_MAX) {
        cout << "No qualifying subarray found";
    }
    else {
        cout << "Minimum length = " << minLength;
    }

    return 0;
}`,
            expectedOutput: 'Minimum length = 2',
            explanation: 'Expands right across n elements and shrinks left monotonically while windowSum >= target in O(n) total time.'
          }
        ]
      },
      {
        id: 'a05-ar-c21-frequency-and-hashing',
        title: 'AR-C21 (4.1–4.5): Frequency Counting, Frequency Arrays & Basic Hashing',
        content: `4. AR-C21 — FREQUENCY COUNTING AND BASIC HASHING

4.1 What Is Frequency Counting?
Frequency counting means determining how many times each distinct element appears in an array (e.g., [10, 20, 10, 30, 20, 10] -> 10:3, 20:2, 30:1). Useful for finding duplicate elements, unique elements, counting occurrences, identifying the most frequent element, and solving problems involving repeated values.

4.2 Frequency Counting Using Nested Loops
Algorithm:
1. Traverse the array.
2. Check whether the current element has already been processed (visited[i]).
3. If it has not been processed, count its occurrences.
4. Print the element and its frequency.
5. Continue until all distinct values have been processed.
Complexity: Time O(n²), Auxiliary space O(n) for the visited array.

4.3 Frequency Counting Using an Array
If the values are within a small, known, non-negative range, we can use another array to store their frequencies (e.g., [1, 2, 1, 3, 2, 1] -> freq = [0, 3, 2, 1]).
Algorithm:
1. Create a frequency array initialized with zeros.
2. Traverse the original array.
3. For each value, increment the corresponding frequency position (freq[arr[i]]++).
4. Traverse the frequency array and print values with frequency > 0.
Complexity: Time O(n + M) where M is the size of the frequency array, Auxiliary space O(M).
Limitation: This method requires values that can be used safely as array indices. It is not suitable for arbitrary negative values or extremely large values without additional mapping.

4.4 What Is Hashing?
Hashing is a technique that uses a hash function to map a key to a location or bucket where its associated information can be stored. In C++, hash-based containers such as unordered_map use hashing to store key-value pairs (key = array element, value = frequency). Unlike a normal frequency array, a hash map can handle negative values and a wide range of integer values.

4.5 Frequency Counting Using unordered_map
Understanding:
• unordered_map<int, int> freq; creates a hash map where first int is key and second int is value.
• freq[arr[i]]++; increments the frequency; if the key does not exist, it is inserted with an initial value of zero before being incremented.
• Iteration order may vary because unordered_map does not maintain sorted or insertion order.
Complexity for n elements: Average time O(n); Worst-case time can be O(n²) due to hash collisions and implementation details; Auxiliary space O(d), where d is the number of distinct elements.`,
        codeBlocks: [
          {
            caption: '4.2 Frequency Counting Using Nested Loops',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 10, 30, 20, 10};
    int n = 6;

    bool visited[6] = {false};

    for (int i = 0; i < n; i++) {

        if (visited[i]) {
            continue;
        }

        int count = 1;

        for (int j = i + 1; j < n; j++) {

            if (arr[i] == arr[j]) {
                count++;
                visited[j] = true;
            }
        }

        cout << arr[i] << " occurs "
             << count << " times" << endl;
    }

    return 0;
}`,
            expectedOutput: `10 occurs 3 times
20 occurs 2 times
30 occurs 1 times`,
            explanation: 'Uses a visited[] array to skip already-counted elements in O(n²) time and O(n) space.'
          },
          {
            caption: '4.3 Frequency Counting Using a Frequency Array',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {1, 2, 1, 3, 2, 1};
    int n = 6;

    int freq[4] = {0};

    for (int i = 0; i < n; i++) {
        freq[arr[i]]++;
    }

    for (int i = 0; i < 4; i++) {

        if (freq[i] > 0) {
            cout << i << " occurs "
                 << freq[i] << " times" << endl;
        }
    }

    return 0;
}`,
            expectedOutput: `1 occurs 3 times
2 occurs 2 times
3 occurs 1 times`,
            explanation: 'Uses values directly as array indices when keys lie in a small non-negative range [0..3].'
          },
          {
            caption: '4.5 Frequency Counting Using std::unordered_map',
            code: `#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    int arr[] = {5, 10, 5, 20, 10, 5};
    int n = 6;

    unordered_map<int, int> freq;

    for (int i = 0; i < n; i++) {
        freq[arr[i]]++;
    }

    for (auto item : freq) {
        cout << item.first << " occurs "
             << item.second << " times" << endl;
    }

    return 0;
}`,
            expectedOutput: `20 occurs 1 times
10 occurs 2 times
5 occurs 3 times`,
            explanation: 'Possible output (order may vary because unordered_map does not maintain sorted or insertion order).'
          }
        ]
      },
      {
        id: 'a05-ar-c21-frequency-applications',
        title: 'AR-C21 (4.6–4.8): Most Frequent Element, First Non-Repeating & Comparison',
        content: `4.6 Finding the Most Frequent Element
We can use frequency counting to identify the element that occurs most often.
Example: Array: 4 2 4 3 2 4 5 -> Frequencies: 4->3, 2->2, 3->1, 5->1 -> Most frequent element = 4.
Note: If multiple elements have the same highest frequency, this program returns the first element that reaches that frequency while scanning the input (because it uses strict >).
Complexity: Average time O(n), Auxiliary space O(d).

4.7 Finding the First Non-Repeating Element
A non-repeating element is an element that appears exactly once. The first non-repeating element is the first such element in the original array.
Example: Array: 4 5 1 2 1 4 -> Frequencies: 4->2, 5->1, 1->2, 2->1 -> First non-repeating element = 5.

Algorithm:
1. Create a frequency map.
2. Traverse the array and count each element.
3. Traverse the original array again (critical so original order is preserved, unlike iterating unordered_map directly).
4. Find the first element whose frequency is one.
5. Print the element.
Complexity: Average time O(n), Auxiliary space O(d).

4.8 Array-Based Frequency Counting vs Hashing
Key takeaway: Frequency counting tells us how often elements occur. Hashing provides a flexible way to store and retrieve those frequencies.`,
        comparisonTable: {
          headers: ['Property', 'Frequency array', 'unordered_map'],
          rows: [
            ['Storage', 'Array indices', 'Key-value pairs'],
            ['Suitable values', 'Small known index range', 'Wide range of keys'],
            ['Negative values', 'Requires mapping', 'Supported'],
            ['Frequency lookup', 'O(1)', 'O(1) average'],
            ['Space', 'Depends on value range', 'Depends on distinct keys'],
            ['Ordering', 'Index order', 'No guaranteed order']
          ]
        },
        codeBlocks: [
          {
            caption: '4.6 Finding the Most Frequent Element',
            code: `#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    int arr[] = {4, 2, 4, 3, 2, 4, 5};
    int n = 7;

    unordered_map<int, int> freq;

    int maxFrequency = 0;
    int mostFrequent = arr[0];

    for (int i = 0; i < n; i++) {
        freq[arr[i]]++;

        if (freq[arr[i]] > maxFrequency) {
            maxFrequency = freq[arr[i]];
            mostFrequent = arr[i];
        }
    }

    cout << "Most frequent element = "
         << mostFrequent << endl;

    cout << "Frequency = " << maxFrequency;

    return 0;
}`,
            expectedOutput: `Most frequent element = 4
Frequency = 3`,
            explanation: 'Updates maxFrequency and mostFrequent in a single O(n) pass.'
          },
          {
            caption: '4.7 Finding the First Non-Repeating Element',
            code: `#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    int arr[] = {4, 5, 1, 2, 1, 4};
    int n = 6;

    unordered_map<int, int> freq;

    for (int i = 0; i < n; i++) {
        freq[arr[i]]++;
    }

    bool found = false;

    for (int i = 0; i < n; i++) {

        if (freq[arr[i]] == 1) {

            cout << "First non-repeating element = "
                 << arr[i];

            found = true;
            break;
        }
    }

    if (!found) {
        cout << "No non-repeating element found";
    }

    return 0;
}`,
            expectedOutput: 'First non-repeating element = 5',
            explanation: 'Counts all elements first, then scans arr[] in original index order to find the first element with freq == 1.'
          }
        ]
      },
      {
        id: 'a05-ar-c22-inplace-operations',
        title: 'AR-C22 (5.1–5.4): In-Place Operations, Swapping, Removal & Even/Odd Partition',
        content: `5. AR-C22 — IN-PLACE ARRAY OPERATIONS

5.1 What Are In-Place Operations?
An in-place operation modifies the original array directly without creating another array proportional to the input size (e.g., reversing [10, 20, 30, 40] directly into [40, 30, 20, 10]).

Characteristics:
1. The original array is modified.
2. No additional array of size n is required.
3. Auxiliary space is generally O(1).
4. Some operations may use a few temporary variables.
5. The array's physical capacity usually remains unchanged.

Important: An in-place algorithm does not always mean zero extra memory. It means the algorithm uses only a limited amount of additional memory, typically O(1).

5.2 Swapping Two Elements In-Place
Exchanges values stored at two positions using a single temporary variable (e.g., swap index 0 and index 3 of [10, 20, 30, 40] -> [40, 20, 30, 10]). Time O(1), Auxiliary space O(1).

5.3 Removing a Given Element In-Place (Write Pointer)
Problem: Remove all occurrences of a specified value from an array. Since a fixed-size array cannot physically shrink, we maintain a new logical size.
Approach: Write Pointer (position):
1. Initialize position = 0.
2. Traverse the original array.
3. If the current element is not equal to the value to remove: copy it to arr[position] and increment position.
4. The final value of position is the new logical size.
Time: O(n), Auxiliary space: O(1).

5.4 Partitioning Even and Odd Elements In-Place
Partitioning means rearranging an array so that elements satisfying a condition are grouped together (even numbers before odd numbers).
Approach: Two Pointers:
1. Initialize left at 0, right at n - 1.
2. Move left forward while arr[left] % 2 == 0.
3. Move right backward while arr[right] % 2 != 0.
4. If left < right, swap arr[left] and arr[right], then move both pointers inward.
5. Repeat until pointers cross.
Time: O(n), Auxiliary space: O(1).

Important: This approach does not preserve the original relative order of even or odd elements.`,
        dryRunTable: {
          headers: ['Element visited', 'Action', 'Updated prefix'],
          rows: [
            ['10', 'Keep', '10'],
            ['20', 'Remove', '10'],
            ['30', 'Keep', '10, 30'],
            ['20', 'Remove', '10, 30'],
            ['40', 'Keep', '10, 30, 40'],
            ['20', 'Remove', '10, 30, 40']
          ]
        },
        codeBlocks: [
          {
            caption: '5.2 Swapping Two Elements In-Place',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40};

    int i = 0;
    int j = 3;

    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;

    cout << "Updated array: ";

    for (int k = 0; k < 4; k++) {
        cout << arr[k] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Updated array: 40 20 30 10',
            explanation: 'Swaps arr[0] and arr[3] using one temp variable in O(1) time and O(1) auxiliary space.'
          },
          {
            caption: '5.3 Removing a Given Element In-Place (Write Pointer)',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 20, 40, 20};
    int n = 6;

    int value = 20;
    int position = 0;

    for (int i = 0; i < n; i++) {

        if (arr[i] != value) {

            arr[position] = arr[i];
            position++;
        }
    }

    int newSize = position;

    cout << "Updated array: ";

    for (int i = 0; i < newSize; i++) {
        cout << arr[i] << " ";
    }

    cout << "\\nNew logical size = " << newSize;

    return 0;
}`,
            expectedOutput: `Updated array: 10 30 40 
New logical size = 3`,
            explanation: 'Maintains write pointer position for retained elements in O(n) time and O(1) auxiliary space.'
          },
          {
            caption: '5.4 Partitioning Even and Odd Elements In-Place',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 15, 20, 25, 30, 35};
    int n = 6;

    int left = 0;
    int right = n - 1;

    while (left < right) {

        while (left < right && arr[left] % 2 == 0) {
            left++;
        }

        while (left < right && arr[right] % 2 != 0) {
            right--;
        }

        if (left < right) {

            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;

            left++;
            right--;
        }
    }

    cout << "Partitioned array: ";

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }

    return 0;
}`,
            expectedOutput: 'Partitioned array: 10 30 20 25 15 35',
            explanation: 'Possible output: partitions evens to the left and odds to the right in O(n) time and O(1) space without preserving relative order.'
          }
        ]
      },
      {
        id: 'a05-ar-c22-comparison-and-combining',
        title: 'AR-C22 (5.5–6): In-Place vs Out-of-Place & Combining Techniques',
        content: `5.5 In-Place vs Out-of-Place Operations
Comparing reversing an array using an extra array (Out-of-place, O(n) space) versus reversing with two pointers directly on the original array (In-place, O(1) space).

5.6 When Should We Use In-Place Operations?
Use in-place operations when:
1. Additional memory usage should be minimized.
2. The original array is allowed to be modified.
3. Elements need to be rearranged or removed.
4. A problem requires O(1) auxiliary space.
5. Swapping and pointer movement can solve the problem efficiently.

Key takeaway: In-place operations improve memory efficiency by modifying the original array directly instead of creating another array.

6. COMBINING THE TECHNIQUES
The four concepts in A05 are related. Many array problems can use more than one of these techniques—see the Problem-to-Technique mapping table below.`,
        comparisonTable: {
          headers: ['Property', 'In-place', 'Out-of-place'],
          rows: [
            ['Original array', 'Modified directly', 'Usually kept unchanged'],
            ['Additional array', 'Not required', 'Often required'],
            ['Auxiliary space', 'Usually O(1)', 'Often O(n)'],
            ['Memory usage', 'Lower', 'Higher'],
            ['Example', 'Two-pointer reversal', 'Reversal using an extra array']
          ]
        },
        dryRunTable: {
          headers: ['Problem', 'Useful technique'],
          rows: [
            ['Find a pair with a target sum in a sorted array', 'Two pointers'],
            ['Check whether an array is a palindrome', 'Two pointers'],
            ['Merge two sorted arrays', 'Two pointers'],
            ['Find maximum sum of a subarray of size k', 'Sliding window'],
            ['Find minimum-length qualifying subarray with positive elements', 'Variable sliding window'],
            ['Count occurrences of elements', 'Frequency counting'],
            ['Find first non-repeating element', 'Frequency counting']
          ]
        },
        codeBlocks: [
          {
            caption: '5.5 Out-of-Place vs In-Place Reversal Snippets',
            code: `// Out-of-place approach (O(n) extra space):
int reversed[n];
for (int i = 0; i < n; i++) {
    reversed[i] = arr[n - 1 - i];
}

// In-place approach (O(1) auxiliary space):
int left = 0;
int right = n - 1;
while (left < right) {
    int temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
}`,
            explanation: 'Out-of-place allocates reversed[n]; in-place swaps opposite ends directly in arr[].'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Using opposite-direction two-pointer pair sum on an unsorted array',
        problem: 'Moving left++ or right-- only discards impossible pairs safely when the array is sorted; on unsorted inputs, valid pairs get skipped.',
        correction: 'Ensure the array is sorted first (or use a hash map such as std::unordered_map for unsorted pair-sum lookup).'
      },
      {
        mistake: 'Using the positive-only variable sliding window when negative numbers exist',
        problem: 'Shrinking the window by subtracting arr[left] can actually increase windowSum if arr[left] is negative, breaking the monotonic invariant.',
        correction: 'Only use the standard shrinking window for non-negative/positive elements; use prefix sums + hashing when negative values are present.'
      },
      {
        mistake: 'Iterating over unordered_map directly to find the first non-repeating element',
        problem: 'unordered_map does not preserve insertion or array order, so the first entry with frequency 1 in the map may appear later in the array.',
        correction: 'Traverse the original array arr[0..n-1] a second time and check freq[arr[i]] == 1.'
      },
      {
        mistake: 'Using a fixed frequency array freq[arr[i]]++ with negative or huge integers',
        problem: 'Negative indices cause undefined behavior / out-of-bounds memory access, and huge values waste massive memory.',
        correction: 'Use std::unordered_map<int, int> whenever values can be negative, sparse, or cover a wide integer range.'
      },
      {
        mistake: 'Using VLA int reversed[n] or forgetting k <= 0 || k > n guard in sliding window',
        problem: 'Accessing out-of-bounds arr[i] during initial window summation when k > n, or non-standard VLA in strict C++.',
        correction: 'Guard with if (k <= 0 || k > n) before computing the initial window sum, and prefer std::vector<int> or in-place reversal.'
      }
    ],
    dsaConnection: {
      explanation: 'Two pointers, sliding windows, hashing, and in-place write pointers form the backbone of almost every optimal O(n) array, string, and linked-list algorithm—including Kadane\'s extension, Trapping Rain Water, Next Permutation, and cycle detection.',
      codeExample: `// Combining Write Pointer + Two Pointers: in-place deduplication / removal pattern
int pos = 0;
for (int i = 0; i < n; i++) {
    if (arr[i] != target) arr[pos++] = arr[i];
}`,
      structureUsage: [
        { structure: 'Sorted Arrays', usage: 'Opposite-direction two pointers for pair sum, deduplication, and merging' },
        { structure: 'Contiguous Subarrays & Strings', usage: 'Fixed and variable sliding windows for O(n) range optimization' },
        { structure: 'Hash Maps (std::unordered_map)', usage: 'O(1)-average frequency counting across negative and wide integer keys' },
        { structure: 'In-Place Partition & Write Pointer', usage: 'Reversal, element removal, and partitioning with O(1) auxiliary memory' }
      ]
    },
    practiceQuestions: [
      {
        id: 'a05-q1',
        type: 'conceptual',
        question: 'When can the opposite-direction two-pointer technique (left = 0, right = n - 1) be safely used to find a pair with a target sum?',
        options: [
          'Only when the array is sorted',
          'On any unsorted array without changes',
          'Only when all elements are negative',
          'Only when n is even'
        ],
        correctAnswer: 'Only when the array is sorted',
        explanation: 'Moving left++ to increase the sum and right-- to decrease it relies on sorted order.'
      },
      {
        id: 'a05-q2',
        type: 'predict_output',
        question: 'For arr = {2, 1, 5, 1, 3, 2} and k = 3, what is the maximum sum among all contiguous subarrays of size 3?',
        options: ['8', '7', '9', '6'],
        correctAnswer: '9',
        explanation: 'The window [5, 1, 3] has sum 5 + 1 + 3 = 9, which is the largest among [2,1,5]=8, [1,5,1]=7, [5,1,3]=9, [1,3,2]=6.'
      },
      {
        id: 'a05-q3',
        type: 'conceptual',
        question: 'In a fixed-size sliding window, how is NewSum calculated from PreviousSum when sliding one position to the right?',
        options: [
          'NewSum = PreviousSum + OutgoingElement - IncomingElement',
          'NewSum = PreviousSum - OutgoingElement + IncomingElement',
          'NewSum = PreviousSum * 2',
          'Recalculate all k elements from index i'
        ],
        correctAnswer: 'NewSum = PreviousSum - OutgoingElement + IncomingElement',
        explanation: 'Subtracting arr[i - k] (leaving) and adding arr[i] (entering) updates the window in O(1) time.'
      },
      {
        id: 'a05-q4',
        type: 'conceptual',
        question: 'Why is the standard shrinking variable-size sliding window (for smallest subarray with sum >= target) not generally valid if the array contains negative numbers?',
        options: [
          'Negative numbers cannot be stored in int arrays',
          'Removing an element at left does not always decrease windowSum',
          'The while loop runs in O(1) instead of O(n)',
          'unordered_map rejects negative keys'
        ],
        correctAnswer: 'Removing an element at left does not always decrease windowSum',
        explanation: 'Subtracting a negative arr[left] increases the window sum, breaking the monotonic shrink rule.'
      },
      {
        id: 'a05-q5',
        type: 'predict_output',
        question: 'For arr = {4, 5, 1, 2, 1, 4}, what is the first non-repeating element?',
        options: ['4', '5', '1', '2'],
        correctAnswer: '5',
        explanation: 'Both 5 and 2 have frequency 1, and scanning from index 0 finds 5 first.'
      },
      {
        id: 'a05-q6',
        type: 'conceptual',
        question: 'What is the auxiliary space complexity of std::unordered_map frequency counting for n elements with d distinct keys?',
        options: ['O(1)', 'O(log n)', 'O(d)', 'O(n²)'],
        correctAnswer: 'O(d)',
        explanation: 'The hash map stores one key-value pair per distinct element, taking O(d) auxiliary space.'
      },
      {
        id: 'a05-q7',
        type: 'coding',
        question: 'Implement the two-pointer pair-sum check on a sorted array {10, 20, 30, 40, 50} for target = 70.',
        correctAnswer: `int left = 0, right = n - 1;
while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) { cout << arr[left] << " and " << arr[right]; break; }
    else if (sum < target) left++;
    else right--;
}`,
        explanation: 'Moves left forward when sum < target and right backward when sum > target in O(n) time and O(1) space.'
      },
      {
        id: 'a05-q8',
        type: 'coding',
        question: 'Write the in-place write-pointer loop to remove all occurrences of value = 20 from arr[] and compute newSize.',
        correctAnswer: `int position = 0;
for (int i = 0; i < n; i++) {
    if (arr[i] != value) {
        arr[position] = arr[i];
        position++;
    }
}
int newSize = position;`,
        explanation: 'Overwrites retained elements at arr[position++] without allocating an extra array, returning newSize = position.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Two Pointers (AR-C19)', remember: 'Track two positions (opposite-direction, same-direction, or fast/slow) to cut O(n²) scans to O(n)' },
        { term: 'Fixed Sliding Window', remember: 'NewSum = PreviousSum − OutgoingElement + IncomingElement in O(1) per shift, O(n) total' },
        { term: 'Variable Sliding Window', remember: 'Expand right, shrink left when valid (O(n) time, assumes positive elements for sum >= target)' },
        { term: 'Frequency Array', remember: 'freq[arr[i]]++ in O(n + M) time; only for small, known non-negative integer ranges' },
        { term: 'std::unordered_map', remember: 'Hash-based key-value store: O(n) average time, O(d) space, supports negative & wide-range keys' },
        { term: 'In-Place Operation', remember: 'Modifies the original array directly using O(1) auxiliary space (write pointer / two-pointer swap)' }
      ],
      rules: [
        'Opposite-direction two-pointer pair sum requires a sorted array.',
        'Variable-size shrinking window for sum >= target assumes all elements are positive.',
        'First non-repeating element requires a second pass over the original array (unordered_map order is unspecified).',
        'Even/odd two-pointer partitioning runs in O(n) time and O(1) space, but does not preserve relative order.',
        'In-place means O(1) auxiliary memory—not necessarily zero temporary variables.'
      ]
    },
    furtherLearning: {
      nextTopic: 'A06 — Advanced Array Problems',
      nextTopicId: 'A06',
      references: [
        { title: 'GeeksforGeeks — Two Pointers Technique', url: 'https://www.geeksforgeeks.org/two-pointers-technique/' },
        { title: 'GeeksforGeeks — Window Sliding Technique', url: 'https://www.geeksforgeeks.org/window-sliding-technique/' },
        { title: 'cppreference — std::unordered_map', url: 'https://en.cppreference.com/w/cpp/container/unordered_map' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/A05 - Array Problem-Solving Techniques.pdf',
      filename: 'A05 - Array Problem-Solving Techniques.pdf'
    }
  },

  // =========================================================================
  // A06: Advanced Array Problems (31-Page PDF)
  // =========================================================================
  {
    id: 'A06',
    category: 'core_dsa',
    moduleId: 'arrays',
    moduleName: 'Arrays & Contiguous Memory',
    title: 'A06 — Advanced Array Problems',
    subtitle: 'Module: Arrays | Level: Mixed — Intermediate and Advanced | Concepts Covered: AR-C23 to AR-C29 | Programming Language: C++ (C++17)',
    language: 'C++ (C++17)',
    level: 'Advanced',
    estimatedStudyTime: '110–140 mins',
    purpose: 'Master seven classic intermediate and advanced O(n) time, O(1) auxiliary space array algorithms: Kadane\'s Algorithm, Stock Buy and Sell, Boyer-Moore Majority Element, Equilibrium Index, Maximum Circular Subarray Sum, Trapping Rain Water, and Next Permutation.',
    keyMotto: 'Every problem in A06 achieves O(n) time and O(1) auxiliary space by maintaining tight invariants (running extrema, voting cancellation, prefix-total balance, two-pointer bounds, or suffix pivot reversal).',
    conceptTags: [
      'AR-C23',
      'AR-C24',
      'AR-C25',
      'AR-C26',
      'AR-C27',
      'AR-C28',
      'AR-C29',
      'kadanes_algorithm',
      'stock_buy_sell',
      'boyer_moore_voting',
      'majority_element',
      'equilibrium_index',
      'circular_subarray',
      'trapping_rain_water',
      'next_permutation'
    ],
    prerequisiteTags: [
      'AR-C05',
      'AR-C16',
      'AR-C18',
      'AR-C19',
      'AR-C21',
      'AR-C22',
      'std_vector'
    ],
    recommendedWhen: [
      'Reducing maximum subarray sum from O(n²) to O(n) using Kadane\'s Algorithm (including all-negative and circular variants)',
      'Solving single-transaction stock profit, Boyer-Moore majority voting, and O(1)-space equilibrium index',
      'Computing trapped rainwater in O(n) time and O(1) space using two pointers',
      'Implementing lexicographical Next Permutation in-place without std::next_permutation'
    ],
    learningObjectives: [
      "Find the maximum sum of a contiguous subarray using Kadane's Algorithm.",
      'Find the maximum profit from a single stock transaction.',
      'Identify a majority element efficiently.',
      'Find an equilibrium index using prefix and suffix relationships.',
      'Calculate the maximum circular subarray sum.',
      'Calculate trapped rainwater between array bars.',
      'Generate the next lexicographically greater permutation.'
    ],
    prerequisites: [
      'AR-C05 (Array Operation Complexity) & AR-C16 (Subarray Sums)',
      'AR-C18 (Prefix and Suffix Sums), AR-C19 (Two-Pointer Technique), AR-C21 (Frequency Counting & Basic Hashing), AR-C22 (In-Place Array Operations)'
    ],
    introduction: {
      whatIsIt: 'A06 covers seven cornerstone array interview and competitive programming algorithms (AR-C23 through AR-C29) that transform quadratic or extra-space brute-force solutions into optimal O(n) time, O(1) auxiliary space algorithms.',
      whyNeeded: [
        'Kadane\'s Algorithm (AR-C23) and its circular extension (AR-C27) solve contiguous optimization in linear time.',
        'Stock Buy and Sell (AR-C24) and Equilibrium Index (AR-C26) eliminate nested scans using running state.',
        'Boyer-Moore Voting (AR-C25) finds a majority element in O(1) space without hash maps.',
        'Trapping Rain Water (AR-C28) and Next Permutation (AR-C29) apply two-pointer invariants and suffix reversal in O(1) space.'
      ],
      analogy: 'Like carrying only two small counters while walking down a street once, instead of taking notes on every possible pair of houses (O(n²)) or photocopying the whole street map (O(n) space).'
    },
    sections: [
      {
        id: 'a06-ar-c23-kadane',
        title: "AR-C23 — Kadane's Algorithm (Level: Advanced)",
        content: `2.1 What Is Kadane's Algorithm?
Kadane's Algorithm is an efficient technique used to find the maximum sum of a contiguous subarray.
A subarray is a continuous portion of an array. The goal is to find the subarray whose elements produce the largest possible sum.
Example: Array = [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> Maximum-sum subarray = [4, -1, 2, 1], Maximum sum = 6.
A brute-force approach checks every possible subarray and calculates its sum. This can take O(n²) time with running sums, or O(n³) if each subarray sum is recalculated from scratch. Kadane's Algorithm solves the problem in O(n) time.

2.2 Core Idea
At every array position, decide whether to:
• Extend the previous subarray by adding the current element.
• Start a new subarray from the current element.
Maintain two variables:
• currentSum: Maximum subarray sum ending at the current position.
• maxSum: Maximum subarray sum found so far.
Recurrence:
• currentSum = max(arr[i], currentSum + arr[i])
• maxSum = max(maxSum, currentSum)

2.3 Algorithm
1. Initialize currentSum with the first element.
2. Initialize maxSum with the first element.
3. Traverse the array from the second element.
4. Compare the current element with the sum of the current element and previous subarray.
5. Update currentSum with the larger value.
6. Update maxSum if currentSum is greater.
7. Return maxSum.

2.6 Handling All-Negative Arrays
Consider: Array = [-8, -3, -6, -2, -5]. The answer is -2, not 0.
This is why both variables are initialized using the first array element instead of zero. Initializing them to zero would incorrectly allow an empty subarray.

2.7 Complexity Analysis
• Time: O(n) — One traversal of the array
• Auxiliary Space: O(1) — Only two variables are maintained

2.8 Common Mistakes
• Initializing maxSum to zero when all elements may be negative.
• Forgetting to compare the current element with the extended subarray.
• Confusing a subarray with a subsequence.
• Recalculating sums unnecessarily instead of using the running sum.`,
        dryRunTable: {
          headers: ['Index', 'Element', 'Current Sum', 'Maximum Sum'],
          rows: [
            ['0', '-2', '-2', '-2'],
            ['1', '1', '1', '1'],
            ['2', '-3', '-2', '1'],
            ['3', '4', '4', '4'],
            ['4', '-1', '3', '4'],
            ['5', '2', '5', '5'],
            ['6', '1', '6', '6'],
            ['7', '-5', '1', '6'],
            ['8', '4', '5', '6']
          ]
        },
        codeBlocks: [
          {
            caption: "2.4 C++ Implementation — Kadane's Algorithm",
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int kadane(vector<int>& arr) {
    int currentSum = arr[0];
    int maxSum = arr[0];

    for (int i = 1; i < arr.size(); i++) {
        currentSum = max(arr[i], currentSum + arr[i]);

        maxSum = max(maxSum, currentSum);
    }

    return maxSum;
}

int main() {
    vector<int> arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};

    cout << "Maximum Subarray Sum: "
         << kadane(arr);

    return 0;
}`,
            expectedOutput: 'Maximum Subarray Sum: 6',
            explanation: 'Initializes currentSum and maxSum to arr[0] and updates both in one O(n) pass.'
          }
        ]
      },
      {
        id: 'a06-ar-c24-stock',
        title: 'AR-C24 — Stock Buy and Sell (Level: Intermediate)',
        content: `3.1 Problem Introduction
The Stock Buy and Sell problem asks us to find the maximum profit that can be obtained by buying a stock on one day and selling it on a later day.
For this concept, we consider one buy and one sell transaction. The selling day must come after the buying day.
Example: Prices = [7, 1, 5, 3, 6, 4] -> Buy price = 1, Sell price = 6, Maximum Profit = 6 - 1 = 5.

3.2 Core Idea
To maximize profit:
1. Track the minimum stock price seen so far.
2. Calculate the profit if we sell at the current day's price.
3. Update the maximum profit.
4. Continue until the end of the array.
Formulas:
• profit = currentPrice − minPrice
• maxProfit = max(maxProfit, profit)

3.3 Algorithm
1. Initialize minPrice with the first day's price.
2. Initialize maxProfit to zero.
3. Traverse the remaining prices.
4. Calculate the profit using the current price and minimum price.
5. Update the maximum profit.
6. Update the minimum price if the current price is smaller.
7. Return the maximum profit.

3.5 Best Transaction Summary: Buy on Day 2 at price 1, Sell on Day 5 at price 6, Maximum profit = 5.

3.6 When Prices Only Decrease
Prices = [9, 7, 5, 3, 1]. There is no profitable transaction. The maximum profit is zero because we choose not to buy and sell.

3.7 Complexity Analysis
• Time: O(n)
• Auxiliary Space: O(1)

3.8 Common Mistakes
• Selling before buying.
• Updating the minimum price too late or using an incorrect buying price.
• Assuming multiple transactions are allowed.
• Returning a negative profit when no profitable transaction exists.`,
        dryRunTable: {
          headers: ['Day', 'Price', 'Minimum Price', 'Profit if Sold Today', 'Maximum Profit'],
          rows: [
            ['1', '7', '7', '—', '0'],
            ['2', '1', '1', '-6', '0'],
            ['3', '5', '1', '4', '4'],
            ['4', '3', '1', '2', '4'],
            ['5', '6', '1', '5', '5'],
            ['6', '4', '1', '3', '5']
          ]
        },
        codeBlocks: [
          {
            caption: '3.4 C++ Implementation — Stock Buy and Sell',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxProfit(vector<int>& prices) {
    int minPrice = prices[0];
    int maxProfit = 0;

    for (int i = 1; i < prices.size(); i++) {
        int profit = prices[i] - minPrice;

        maxProfit = max(maxProfit, profit);

        minPrice = min(minPrice, prices[i]);
    }

    return maxProfit;
}

int main() {
    vector<int> prices = {7, 1, 5, 3, 6, 4};

    cout << "Maximum Profit: "
         << maxProfit(prices);

    return 0;
}`,
            expectedOutput: 'Maximum Profit: 5',
            explanation: 'Computes profit against the lowest price seen on an earlier day, then updates minPrice.'
          }
        ]
      },
      {
        id: 'a06-ar-c25-majority',
        title: 'AR-C25 — Majority Element / Boyer-Moore Voting Algorithm (Level: Intermediate)',
        content: `4.1 What Is a Majority Element?
A majority element is an element that appears more than n/2 times in an array of size n.
Example: Array = [2, 2, 1, 2, 3, 2, 2], Array size = 7, Required frequency > 7/2 (> 3.5), Frequency of 2 = 5 -> Majority Element = 2.
An array can have at most one majority element.

4.2 Approaches
• Brute Force: O(n²) time, O(1) auxiliary space
• Hash Map: O(n) average time, O(n) auxiliary space
• Boyer-Moore Voting Algorithm: O(n) time, O(1) auxiliary space

4.3 Boyer-Moore Voting Algorithm
Core idea: Different elements cancel each other out. If a majority element exists, it will remain as the final candidate.
Maintain two variables:
• candidate: Potential majority element.
• count: Current voting balance.
Rules:
1. If count is zero, select the current element as the candidate.
2. If the current element equals the candidate, increase the count.
3. Otherwise, decrease the count.
4. After traversal, verify that the candidate actually appears more than n/2 times.
Important: The voting phase alone does not prove that a majority element exists. Verification is necessary when the input does not guarantee one.

4.4 Implementation Note
This implementation uses -1 as the no-majority return value, so it assumes -1 is not a valid array value. A more general implementation can return a boolean and store the candidate separately.

4.5 Verification on [2, 2, 1, 2, 3, 2, 2]
Candidate is 2; Frequency of 2 = 5; Array size = 7; 5 > 7/2 -> Therefore, 2 is the majority element.

4.6 Complexity Analysis
• Time: O(n) (Two traversals are performed, but the total time complexity remains O(n).)
• Auxiliary Space: O(1)

4.7 Common Mistakes
• Assuming the candidate is always a majority element.
• Forgetting the verification step.
• Using count >= n/2 instead of the strict condition count > n/2.
• Confusing the most frequent element with a majority element.`,
        dryRunTable: {
          headers: ['Element', 'Candidate', 'Count', 'Explanation'],
          rows: [
            ['2', '2', '1', 'Count was zero; select 2'],
            ['2', '2', '2', 'Same candidate'],
            ['1', '2', '1', 'Different element'],
            ['2', '2', '2', 'Same candidate'],
            ['3', '2', '1', 'Different element'],
            ['2', '2', '2', 'Same candidate'],
            ['2', '2', '3', 'Same candidate']
          ]
        },
        comparisonTable: {
          headers: ['Approach', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Brute Force', 'O(n²)', 'O(1)'],
            ['Hash Map', 'O(n) average', 'O(n)'],
            ['Boyer-Moore Voting Algorithm', 'O(n)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '4.4 C++ Implementation — Boyer-Moore Voting Algorithm',
            code: `#include <iostream>
#include <vector>
using namespace std;

int majorityElement(vector<int>& arr) {
    int candidate = 0;
    int count = 0;

    // Candidate selection
    for (int num : arr) {
        if (count == 0) {
            candidate = num;
        }

        if (num == candidate) {
            count++;
        } else {
            count--;
        }
    }

    // Candidate verification
    count = 0;

    for (int num : arr) {
        if (num == candidate) {
            count++;
        }
    }

    if (count > arr.size() / 2) {
        return candidate;
    }

    return -1;
}

int main() {
    vector<int> arr = {2, 2, 1, 2, 3, 2, 2};

    int result = majorityElement(arr);

    if (result != -1) {
        cout << "Majority Element: " << result;
    } else {
        cout << "No Majority Element";
    }

    return 0;
}`,
            expectedOutput: 'Majority Element: 2',
            explanation: 'Phase 1 selects a candidate via pair cancellation; Phase 2 verifies count > arr.size() / 2.'
          }
        ]
      },
      {
        id: 'a06-ar-c26-equilibrium',
        title: 'AR-C26 — Equilibrium Index (Level: Intermediate)',
        content: `5.1 What Is an Equilibrium Index?
An equilibrium index is an array position where the sum of all elements to its left is equal to the sum of all elements to its right. The element at the equilibrium index is excluded from both sums.
Example: Array = [1, 3, 5, 2, 2] -> Index = 2, Element = 5, Left Sum = 1 + 3 = 4, Right Sum = 2 + 2 = 4 -> Equilibrium Index = 2.

5.2 Core Idea
Instead of calculating the left and right sums repeatedly, use the total sum.
Maintain:
• totalSum: Sum of all array elements.
• leftSum: Sum of elements before the current index.
At each index:
rightSum = totalSum − leftSum − arr[i]
If leftSum = rightSum, then the current index is an equilibrium index.

5.3 Algorithm
1. Calculate the total sum of the array.
2. Initialize leftSum to zero.
3. Traverse the array.
4. Calculate the right sum using the total sum.
5. Compare left and right sums.
6. If they are equal, return the current index.
7. Otherwise, add the current element to leftSum.
8. If no equilibrium index exists, return -1.

5.6 Complexity Analysis
• Time: O(n)
• Auxiliary Space: O(1)

5.7 Important Points
• The equilibrium element is excluded from both sides.
• The first valid equilibrium index is returned by this implementation.
• An array may have more than one equilibrium index.
• The first and last positions can also be equilibrium indices if the corresponding empty-side sum is zero.
• Use long long for sums when array values may produce large totals.

5.8 Common Mistakes
• Including the current element in the left or right sum.
• Updating leftSum before checking the current index.
• Recalculating both sums for every index.
• Forgetting that an empty left or right side has sum zero.`,
        dryRunTable: {
          headers: ['Index (Total sum = 13)', 'Element', 'Left Sum', 'Right Sum', 'Equilibrium?'],
          rows: [
            ['0', '1', '0', '12', 'No'],
            ['1', '3', '1', '9', 'No'],
            ['2', '5', '4', '4', 'Yes'],
            ['3', '2', '—', '—', 'Not checked']
          ]
        },
        codeBlocks: [
          {
            caption: '5.4 C++ Implementation — Equilibrium Index',
            code: `#include <iostream>
#include <vector>
using namespace std;

int equilibriumIndex(vector<int>& arr) {
    long long totalSum = 0;

    for (int num : arr) {
        totalSum += num;
    }

    long long leftSum = 0;

    for (int i = 0; i < arr.size(); i++) {
        long long rightSum =
            totalSum - leftSum - arr[i];

        if (leftSum == rightSum) {
            return i;
        }

        leftSum += arr[i];
    }

    return -1;
}

int main() {
    vector<int> arr = {1, 3, 5, 2, 2};

    int index = equilibriumIndex(arr);

    cout << "Equilibrium Index: " << index;

    return 0;
}`,
            expectedOutput: 'Equilibrium Index: 2',
            explanation: 'Computes totalSum using long long, then checks leftSum == totalSum - leftSum - arr[i] at each index before updating leftSum.'
          }
        ]
      },
      {
        id: 'a06-ar-c27-circular',
        title: 'AR-C27 — Maximum Circular Subarray Sum (Level: Advanced)',
        content: `6.1 What Is a Circular Array?
In a normal array, the last element does not connect to the first element. In a circular array, the last element is considered connected to the first element.
Example: Array = [5, -3, 5]. A circular subarray can wrap around the end of the array. The maximum circular subarray is [5, 5], Maximum Sum = 10.

6.2 Normal vs Circular Maximum Subarray
• Normal maximum subarray: The selected subarray must be continuous without wrapping around.
• Circular maximum subarray: The selected subarray may continue from the last array element back to the first element.

6.3 Core Idea
The maximum circular subarray sum can be found using two cases:
• Case 1 — Normal maximum subarray: Use Kadane's Algorithm to find maxNormal = Maximum subarray sum.
• Case 2 — Circular maximum subarray: The circular maximum can be calculated by removing the minimum-sum subarray from the total array sum:
  maxCircular = totalSum − minSubarraySum
Therefore: answer = max(maxNormal, maxCircular).
The minimum subarray sum can be calculated using a modified Kadane's Algorithm.

6.4 Important Special Case
If all elements are negative, the minimum subarray may be the entire array. In that situation: totalSum − minSubarraySum = 0.
But an empty subarray is not a valid answer. Therefore, if the normal maximum sum is negative (maxSum < 0), return it directly.

6.5 Algorithm
1. Calculate the normal maximum subarray sum using Kadane's Algorithm.
2. Calculate the minimum subarray sum using a modified Kadane's Algorithm.
3. Calculate the total sum of the array.
4. If the normal maximum is negative, return it.
5. Otherwise, calculate the circular maximum.
6. Return the larger of the normal and circular maximum sums.

6.7 Dry Run Calculation on [5, -3, 5]:
• Normal Maximum = 7, Minimum Subarray Sum = -3, Total Sum = 7
• Circular Maximum = 7 - (-3) = 10
• Final Answer = 10 (selected circular subarray [5, 5] contains the last and first elements).

6.8 Complexity Analysis
• Time: O(n)
• Auxiliary Space: O(1)

6.9 Common Mistakes
• Forgetting the all-negative special case.
• Calculating only the normal maximum subarray sum.
• Using the maximum subarray instead of the minimum subarray in the circular formula.
• Assuming the circular subarray must be a single non-wrapping segment.`,
        dryRunTable: {
          headers: ['Index', 'Element', 'Current Max', 'Maximum Sum', 'Current Min', 'Minimum Sum', 'Total Sum'],
          rows: [
            ['0', '5', '5', '5', '5', '5', '5'],
            ['1', '-3', '2', '5', '-3', '-3', '2'],
            ['2', '5', '7', '7', '2', '-3', '7']
          ]
        },
        codeBlocks: [
          {
            caption: '6.6 C++ Implementation — Maximum Circular Subarray Sum',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxCircularSubarraySum(vector<int>& arr) {
    int totalSum = 0;

    int currentMax = arr[0];
    int maxSum = arr[0];

    int currentMin = arr[0];
    int minSum = arr[0];

    totalSum = arr[0];

    for (int i = 1; i < arr.size(); i++) {
        totalSum += arr[i];

        // Maximum subarray sum
        currentMax = max(arr[i], currentMax + arr[i]);
        maxSum = max(maxSum, currentMax);

        // Minimum subarray sum
        currentMin = min(arr[i], currentMin + arr[i]);
        minSum = min(minSum, currentMin);
    }

    // All elements are negative
    if (maxSum < 0) {
        return maxSum;
    }

    int circularSum = totalSum - minSum;

    return max(maxSum, circularSum);
}

int main() {
    vector<int> arr = {5, -3, 5};

    cout << "Maximum Circular Subarray Sum: "
         << maxCircularSubarraySum(arr);

    return 0;
}`,
            expectedOutput: 'Maximum Circular Subarray Sum: 10',
            explanation: 'Computes maxSum, minSum, and totalSum in a single pass; guards all-negative inputs via if (maxSum < 0) return maxSum;.'
          }
        ]
      },
      {
        id: 'a06-ar-c28-rainwater',
        title: 'AR-C28 — Trapping Rain Water (Level: Advanced)',
        content: `7.1 Problem Introduction
The Trapping Rain Water problem asks us to calculate how much water can be stored between bars of different heights after rainfall. Each array element represents the height of a vertical bar.
Example: Height = [4, 2, 0, 3, 2, 5] -> Trapped Water = 9 units.
The bars on the left and right create boundaries. Water can collect in positions where the surrounding boundaries are higher than the current bar.

7.2 Understanding Water Trapped at One Position
For any position i, the amount of water trapped depends on:
• The tallest bar to its left.
• The tallest bar to its right.
• The height of the current bar.
Formula: water[i] = max(0, min(leftMax, rightMax) − height[i])
Where leftMax is the tallest bar from the beginning through position i, and rightMax is the tallest bar from position i through the end.
Total trapped water: totalWater = ∑ water[i].

7.3 Different Approaches
• Brute Force: O(n²) time, O(1) auxiliary space
• Prefix and Suffix Maximum Arrays: O(n) time, O(n) auxiliary space
• Two-Pointer Technique: O(n) time, O(1) auxiliary space

7.4 Two-Pointer Approach
Maintain two pointers (left = 0, right = n - 1) and leftMax, rightMax:
1. Compare the heights at the left and right positions.
2. If the left height is smaller, process the left position.
3. Otherwise, process the right position.
4. Update the corresponding maximum boundary.
5. Add the difference between the boundary and current height when water can be stored.
6. Move the processed pointer inward.

Why does this work?
When the left height is smaller than the right height, the left side is the limiting side for the current left position. The right boundary is at least as high as the current left bar, so the water level at that position is determined by the maximum boundary already seen from the left. The symmetric reasoning applies when processing the right position.

7.5 Algorithm
1. Initialize left = 0 and right = n - 1.
2. Initialize leftMax = 0 and rightMax = 0.
3. Initialize water = 0.
4. While left is less than right:
   • If height[left] is smaller than height[right], update leftMax or add trapped water at the left position, then move left.
   • Otherwise, update rightMax or add trapped water at the right position, then move right.
5. Return the total water.

7.7 Dry Run Total: 0 + 2 + 4 + 1 + 2 + 0 = 9.
7.8 Complexity Analysis: Time O(n), Auxiliary Space O(1).

7.9 Common Mistakes
• Considering only one boundary instead of both.
• Adding water when the current height is greater than the available boundary.
• Moving both pointers without processing the correct side.
• Forgetting that the first and last bars cannot trap water outside the array.
• Using the wrong comparison when deciding which pointer to process.`,
        dryRunTable: {
          headers: ['Index', 'Height', 'Left Maximum', 'Right Maximum', 'Water'],
          rows: [
            ['0', '4', '4', '5', '0'],
            ['1', '2', '4', '5', '2'],
            ['2', '0', '4', '5', '4'],
            ['3', '3', '4', '5', '1'],
            ['4', '2', '4', '5', '2'],
            ['5', '5', '5', '5', '0']
          ]
        },
        comparisonTable: {
          headers: ['Approach', 'Time Complexity', 'Auxiliary Space'],
          rows: [
            ['Brute Force', 'O(n²)', 'O(1)'],
            ['Prefix and Suffix Maximum Arrays', 'O(n)', 'O(n)'],
            ['Two-Pointer Technique', 'O(n)', 'O(1)']
          ]
        },
        codeBlocks: [
          {
            caption: '7.6 C++ Implementation — Trapping Rain Water (Two Pointers)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int trap(vector<int>& height) {
    int left = 0;
    int right = height.size() - 1;

    int leftMax = 0;
    int rightMax = 0;

    int water = 0;

    while (left < right) {
        if (height[left] < height[right]) {

            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }

            left++;

        } else {

            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }

            right--;
        }
    }

    return water;
}

int main() {
    vector<int> height = {4, 2, 0, 3, 2, 5};

    cout << "Trapped Rain Water: "
         << trap(height);

    return 0;
}`,
            expectedOutput: 'Trapped Rain Water: 9',
            explanation: 'Processes whichever side has the smaller bar height, accumulating trapped water in O(n) time and O(1) space.'
          }
        ]
      },
      {
        id: 'a06-ar-c29-next-permutation',
        title: 'AR-C29 — Next Permutation (Level: Advanced)',
        content: `8.1 What Is a Permutation?
A permutation is an arrangement of elements in a particular order.
For example, the permutations of [1, 2, 3] include:
[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1].
The next permutation is the next lexicographically greater arrangement. Lexicographical order is similar to dictionary order: the first position where two arrangements differ determines which one is smaller.
Example: Current = [1, 2, 3] -> Next = [1, 3, 2].
If the array is already in descending order ([3, 2, 1]), there is no greater permutation, so the sequence is rearranged into the smallest order: [1, 2, 3].

8.2 Core Idea
To generate the next permutation:
1. Find the first element from the right that is smaller than the element immediately after it. This is the pivot.
2. Find the smallest element to the right of the pivot that is greater than the pivot.
3. Swap the pivot with that element.
4. Reverse the elements to the right of the pivot.

8.3 Step-by-Step Example on [1, 3, 5, 4, 2]
• Step 1 — Find the pivot: Scan from right to left: 5 > 4, 4 > 2, 3 < 5 -> The pivot is 3 (at index 1).
• Step 2 — Find the next greater element: From the right, the first element greater than 3 is 4.
• Step 3 — Swap pivot and successor: Before [1, 3, 5, 4, 2] -> After [1, 4, 5, 3, 2].
• Step 4 — Reverse the suffix: Before [1, 4, 5, 3, 2] -> After [1, 4, 2, 3, 5].
Final answer: [1, 4, 2, 3, 5].

8.5 Special Cases
• Case 1 — Already in descending order: Input [3, 2, 1] -> Output [1, 2, 3]. There is no pivot because every element is greater than or equal to the next element; reversing the entire array produces the smallest permutation.
• Case 2 — Only one element: Input [5] -> Output [5]. There is no alternative permutation.
• Case 3 — Duplicate elements: Input [1, 1, 5] -> Output [1, 5, 1]. The algorithm works with duplicate values because it uses the correct strict comparison when finding the pivot and successor (while arr[i] >= arr[i + 1] and while arr[j] <= arr[i]).

8.6 Complexity Analysis
• Time: O(n) — Pivot search, successor search, and suffix reversal each take at most O(n) time.
• Auxiliary Space: O(1)

8.7 Common Mistakes
• Searching for the pivot from the left instead of from the right.
• Selecting an element smaller than or equal to the pivot.
• Forgetting to reverse the suffix after swapping.
• Sorting the suffix unnecessarily instead of reversing it.
• Forgetting the descending-order special case.

8.8 C++ Standard Library Function
C++ also provides: #include <algorithm> -> next_permutation(arr.begin(), arr.end());
It rearranges the elements into the next lexicographical permutation and returns true if a next permutation exists. If no greater permutation exists, it rearranges the range into ascending order and returns false.
For learning purposes, understand the manual algorithm before relying on the library function.`,
        codeBlocks: [
          {
            caption: '8.4 C++ Implementation — Next Permutation',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void nextPermutation(vector<int>& arr) {
    int n = arr.size();

    // Step 1: Find the pivot
    int i = n - 2;

    while (i >= 0 && arr[i] >= arr[i + 1]) {
        i--;
    }

    // Step 2: Find the next greater element
    if (i >= 0) {
        int j = n - 1;

        while (arr[j] <= arr[i]) {
            j--;
        }

        // Step 3: Swap
        swap(arr[i], arr[j]);
    }

    // Step 4: Reverse the suffix
    reverse(arr.begin() + i + 1, arr.end());
}

int main() {
    vector<int> arr = {1, 3, 5, 4, 2};

    nextPermutation(arr);

    cout << "Next Permutation: ";

    for (int num : arr) {
        cout << num << " ";
    }

    return 0;
}`,
            expectedOutput: 'Next Permutation: 1 4 2 3 5',
            explanation: 'Finds rightmost ascent pivot i, swaps with rightmost element > arr[i], and reverses arr[i+1..n-1] in O(n) time and O(1) space.'
          },
          {
            caption: '8.8 C++ Standard Library next_permutation',
            code: `#include <algorithm>

next_permutation(arr.begin(), arr.end());`,
            explanation: 'Built-in <algorithm> helper that returns true if a greater permutation existed, or false after wrapping to ascending order.'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Initializing maxSum to 0 in Kadane\'s Algorithm or skipping all-negative check in Circular Subarray',
        problem: 'Returns 0 (empty subarray) on all-negative arrays like [-8, -3, -6, -2, -5] instead of -2, and totalSum - minSum = 0 in the circular variant.',
        correction: 'Initialize currentSum = maxSum = arr[0], and in circular subarray return maxSum directly whenever maxSum < 0.'
      },
      {
        mistake: 'Forgetting the verification pass in Boyer-Moore Voting Algorithm',
        problem: 'When no element appears > n/2 times, Phase 1 still ends with some candidate.',
        correction: 'Always run a second O(n) pass to verify count > n / 2 (strictly greater, not >=).'
      },
      {
        mistake: 'Updating leftSum before checking equilibrium or forgetting empty sides sum to 0',
        problem: 'Including arr[i] in leftSum or skipping index 0 / n - 1 gives wrong equilibrium checks.',
        correction: 'Compute rightSum = totalSum - leftSum - arr[i] and check leftSum == rightSum BEFORE doing leftSum += arr[i].'
      },
      {
        mistake: 'Using only one boundary or wrong pointer movement in Trapping Rain Water',
        problem: 'Moving both pointers together or ignoring the smaller side fails to guarantee the opposite boundary is tall enough.',
        correction: 'Compare height[left] < height[right], process only the smaller side against its own max boundary, and advance only that pointer.'
      },
      {
        mistake: 'Sorting the suffix or searching from the left in Next Permutation',
        problem: 'Searching from the left misses the smallest lexicographical increment, and sorting wastes O(n log n) when the suffix is already descending.',
        correction: 'Scan from n - 2 leftward using >= to find the pivot, scan from n - 1 leftward using <= to find the successor, swap, and reverse the suffix in O(n).'
      }
    ],
    dsaConnection: {
      explanation: 'Important Connections Between Concepts (A06 Section 10): Each advanced problem in A06 builds directly on earlier Array concepts.',
      structureUsage: [
        { structure: 'AR-C23 — Kadane\'s Algorithm <- AR-C16 (Subarray Sums)', usage: 'Finds the maximum sum among contiguous subarrays in O(n) instead of O(n²).' },
        { structure: 'AR-C24 — Stock Buy and Sell <- AR-C05 (Array Operation Complexity)', usage: 'Uses a single traversal and running state (minPrice, maxProfit).' },
        { structure: 'AR-C25 — Majority Element <- AR-C21 (Frequency Counting & Basic Hashing)', usage: 'Solves a frequency-based problem in O(1) space using Boyer-Moore voting.' },
        { structure: 'AR-C26 — Equilibrium Index <- AR-C18 (Prefix and Suffix Sums)', usage: 'Compares the sums on both sides of an index using totalSum and leftSum.' },
        { structure: 'AR-C27 — Maximum Circular Subarray Sum <- AR-C23 (Kadane\'s Algorithm)', usage: 'Uses both maximum and minimum subarray sums (totalSum - minSubarraySum).' },
        { structure: 'AR-C28 — Trapping Rain Water <- AR-C19 (Two-Pointer Technique)', usage: 'Uses two inward pointers and running boundaries to calculate trapped water in O(1) space.' },
        { structure: 'AR-C29 — Next Permutation <- AR-C22 (In-Place Array Operations)', usage: 'Rearranges elements via pivot, swap, and suffix reversal without creating another array.' }
      ]
    },
    practiceQuestions: [
      {
        id: 'a06-q1',
        type: 'conceptual',
        question: 'Basic Understanding Q1: What is a contiguous subarray?',
        correctAnswer: 'A contiguous subarray is a continuous portion of an array where elements appear adjacent to each other in their original relative order.',
        explanation: 'For example, [4, -1, 2, 1] is a contiguous subarray of [-2, 1, -3, 4, -1, 2, 1, -5, 4].'
      },
      {
        id: 'a06-q2',
        type: 'conceptual',
        question: "Basic Understanding Q2: Why does Kadane's Algorithm work with negative numbers?",
        correctAnswer: "Because currentSum and maxSum are initialized to arr[0] (not 0), and at every step currentSum = max(arr[i], currentSum + arr[i]) allows starting fresh at arr[i] if the prior running sum is negative.",
        explanation: 'Even when all numbers are negative (e.g. [-8, -3, -6, -2, -5]), maxSum preserves the least negative element (-2) instead of returning 0.'
      },
      {
        id: 'a06-q3',
        type: 'conceptual',
        question: 'Basic Understanding Q3: What is the difference between a majority element and the most frequent element?',
        correctAnswer: 'A majority element must appear strictly more than n/2 times (count > n/2), whereas the most frequent element only needs the highest count among elements (which might be <= n/2).',
        explanation: 'For instance, in [1, 2, 2, 3, 4], 2 is the most frequent element (count = 2), but it is not a majority element because 2 is not > 5/2.'
      },
      {
        id: 'a06-q4',
        type: 'conceptual',
        question: 'Basic Understanding Q4: Why is the current element excluded when calculating an equilibrium index?',
        correctAnswer: 'By definition, an equilibrium index is a position where the sum of elements strictly to its left equals the sum of elements strictly to its right.',
        explanation: 'Thus rightSum = totalSum - leftSum - arr[i], excluding arr[i] from both sums.'
      },
      {
        id: 'a06-q5',
        type: 'conceptual',
        question: 'Basic Understanding Q5: What makes a subarray circular?',
        correctAnswer: 'In a circular array, the last element is considered connected to the first element, so a circular subarray can wrap around from the end of the array back to the beginning.',
        explanation: 'For example, in [5, -3, 5], wrapping around yields [5, 5] with sum 10.'
      },
      {
        id: 'a06-q6',
        type: 'predict_output',
        question: 'Intermediate Problem Solving Q6: Find the maximum subarray sum of [-4, 2, 3, -1, 2, -6].',
        correctAnswer: '6',
        explanation: 'Tracing Kadane\'s: idx0=-4, idx1=2, idx2=5, idx3=4, idx4=6 (subarray [2, 3, -1, 2]), idx5=0. Maximum sum = 6.'
      },
      {
        id: 'a06-q7',
        type: 'predict_output',
        question: 'Intermediate Problem Solving Q7: Find the maximum profit for [10, 2, 8, 1, 9, 4] using one transaction.',
        correctAnswer: '8',
        explanation: 'Buy at price 1 (day 4) and sell at price 9 (day 5): 9 - 1 = 8.'
      },
      {
        id: 'a06-q8',
        type: 'predict_output',
        question: 'Intermediate Problem Solving Q8: Identify whether a majority element exists in [1, 2, 2, 3, 2, 2, 4].',
        correctAnswer: 'Yes, Majority Element = 2',
        explanation: 'Array size n = 7, required frequency > 7/2 (> 3.5). Frequency of 2 is 4, and 4 > 3.5, so 2 is the majority element.'
      },
      {
        id: 'a06-q9',
        type: 'predict_output',
        question: 'Intermediate Problem Solving Q9: Find the equilibrium index of [2, 3, -1, 8, 4].',
        correctAnswer: '3',
        explanation: 'At index 3 (element 8): leftSum = 2 + 3 + (-1) = 4, rightSum = 4. Since leftSum == rightSum, equilibrium index = 3.'
      },
      {
        id: 'a06-q10',
        type: 'predict_output',
        question: 'Intermediate Problem Solving Q10: Calculate the trapped water for [3, 0, 2, 0, 4].',
        correctAnswer: '7',
        explanation: 'Water at each index: idx0=0, idx1=min(3,4)-0=3, idx2=min(3,4)-2=1, idx3=min(3,4)-0=3, idx4=0. Total = 0 + 3 + 1 + 3 + 0 = 7.'
      },
      {
        id: 'a06-q11',
        type: 'coding',
        question: "Advanced Problem Solving Q11: Implement Kadane's Algorithm so that it returns both the maximum sum and the starting and ending indices of the selected subarray.",
        correctAnswer: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int currentSum = arr[0], maxSum = arr[0];
    int tempStart = 0, bestStart = 0, bestEnd = 0;

    for (int i = 1; i < arr.size(); i++) {
        if (arr[i] > currentSum + arr[i]) {
            currentSum = arr[i];
            tempStart = i;
        } else {
            currentSum += arr[i];
        }
        if (currentSum > maxSum) {
            maxSum = currentSum;
            bestStart = tempStart;
            bestEnd = i;
        }
    }
    cout << "Max Sum: " << maxSum << ", Start: " << bestStart << ", End: " << bestEnd;
    return 0;
}`,
        explanation: 'Resets tempStart = i whenever starting a new subarray at arr[i], and saves bestStart/bestEnd whenever maxSum improves.'
      },
      {
        id: 'a06-q12',
        type: 'coding',
        question: 'Advanced Problem Solving Q12: Modify the stock problem to return the buying and selling days as well as the maximum profit.',
        correctAnswer: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> prices = {7, 1, 5, 3, 6, 4};
    int minPrice = prices[0], minDay = 0;
    int maxProfit = 0, buyDay = -1, sellDay = -1;

    for (int i = 1; i < prices.size(); i++) {
        int profit = prices[i] - minPrice;
        if (profit > maxProfit) {
            maxProfit = profit;
            buyDay = minDay;
            sellDay = i;
        }
        if (prices[i] < minPrice) {
            minPrice = prices[i];
            minDay = i;
        }
    }
    cout << "Max Profit: " << maxProfit << " (Buy day index " << buyDay << ", Sell day index " << sellDay << ")";
    return 0;
}`,
        explanation: 'Tracks minDay alongside minPrice and records buyDay/sellDay whenever a strictly better profit is achieved.'
      },
      {
        id: 'a06-q13',
        type: 'coding',
        question: 'Advanced Problem Solving Q13: Implement the majority-element solution without assuming that a majority element always exists.',
        correctAnswer: `#include <iostream>
#include <vector>
using namespace std;

bool findMajority(const vector<int>& arr, int& majorityOut) {
    if (arr.empty()) return false;
    int candidate = 0, count = 0;
    for (int num : arr) {
        if (count == 0) candidate = num;
        count += (num == candidate) ? 1 : -1;
    }
    int freq = 0;
    for (int num : arr) {
        if (num == candidate) freq++;
    }
    if (freq > (int)arr.size() / 2) {
        majorityOut = candidate;
        return true;
    }
    return false;
}`,
        explanation: 'Returns a bool and writes the verified majority element via reference, avoiding the -1 sentinel limitation.'
      },
      {
        id: 'a06-q14',
        type: 'predict_output',
        question: 'Advanced Problem Solving Q14: Find the maximum circular subarray sum for [-3, -2, -5].',
        correctAnswer: '-2',
        explanation: 'Normal Kadane maxSum = -2 (< 0). Since all elements are negative, we return maxSum = -2 directly instead of totalSum - minSum = 0.'
      },
      {
        id: 'a06-q15',
        type: 'coding',
        question: 'Advanced Problem Solving Q15: Implement Next Permutation without using the built-in next_permutation() function.',
        correctAnswer: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void nextPermutationManual(vector<int>& arr) {
    int n = arr.size();
    int i = n - 2;
    while (i >= 0 && arr[i] >= arr[i + 1]) i--;
    if (i >= 0) {
        int j = n - 1;
        while (arr[j] <= arr[i]) j--;
        swap(arr[i], arr[j]);
    }
    int l = i + 1, r = n - 1;
    while (l < r) {
        swap(arr[l], arr[r]);
        l++;
        r--;
    }
}

int main() {
    vector<int> arr = {1, 3, 5, 4, 2};
    nextPermutationManual(arr);
    for (int x : arr) cout << x << " ";
    return 0;
}`,
        explanation: 'Replaces std::reverse with an explicit two-pointer while (l < r) swap loop, achieving O(n) time and O(1) auxiliary space.'
      }
    ],
    quickRevision: {
      terms: [
        { term: "AR-C23 — Kadane's Algorithm", remember: 'Running maximum (init to arr[0]): O(n) time, O(1) space.' },
        { term: 'AR-C24 — Stock Buy and Sell', remember: 'Running minimum price & max profit: O(n) time, O(1) space.' },
        { term: 'AR-C25 — Majority Element', remember: 'Boyer-Moore Voting + verification (> n/2): O(n) time, O(1) space.' },
        { term: 'AR-C26 — Equilibrium Index', remember: 'Total and left sum (rightSum = totalSum - leftSum - arr[i]): O(n) time, O(1) space.' },
        { term: 'AR-C27 — Maximum Circular Subarray Sum', remember: 'Maximum and minimum Kadane (guard maxSum < 0): O(n) time, O(1) space.' },
        { term: 'AR-C28 — Trapping Rain Water', remember: 'Two pointers + leftMax/rightMax: O(n) time, O(1) space.' },
        { term: 'AR-C29 — Next Permutation', remember: 'Pivot (from right), swap with successor, reverse suffix: O(n) time, O(1) space.' }
      ],
      rules: [
        'All 7 concepts (AR-C23 to AR-C29) run in O(n) time and O(1) auxiliary space.',
        "In Kadane's Algorithm and Maximum Circular Subarray Sum, initialize with arr[0] and return maxSum if maxSum < 0.",
        'In Boyer-Moore Voting, always run a second pass to verify count > n / 2.',
        'In Equilibrium Index, exclude arr[i] from both sums and use long long for large totals.',
        'In Next Permutation, reverse the descending suffix (do not sort it) in O(n) time.'
      ]
    },
    furtherLearning: {
      nextTopic: 'LL01 — Introduction to Linked Lists',
      nextTopicId: 'LL01',
      references: [
        { title: "GeeksforGeeks — Largest Sum Contiguous Subarray (Kadane's Algorithm)", url: 'https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/' },
        { title: 'GeeksforGeeks — Trapping Rain Water', url: 'https://www.geeksforgeeks.org/trapping-rain-water/' },
        { title: 'cppreference — std::next_permutation', url: 'https://en.cppreference.com/w/cpp/algorithm/next_permutation' }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/A06 - Advanced Array Problems.pdf',
      filename: 'A06 - Advanced Array Problems.pdf'
    }
  }
];
