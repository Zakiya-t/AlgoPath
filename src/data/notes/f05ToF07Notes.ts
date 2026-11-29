import { LearningNote } from '../../types';

export const F05_TO_F07_NOTES: LearningNote[] = [
  // =========================================================================
  // F05: Functions in C++ (Complete 13-Page PDF Content)
  // =========================================================================
  {
    id: 'F05',
    category: 'fundamental',
    moduleId: 'foundations',
    moduleName: 'Programming Foundations',
    title: 'Functions in C++',
    subtitle: 'TraceOn Learning Notes • Beginner Level • C++17',
    language: 'C++17',
    level: 'Beginner',
    estimatedStudyTime: '45–60 mins',
    purpose: 'Master modular programming in C++ using function declarations, definitions, calls, parameters vs arguments, return values, void functions, call by value/reference, default arguments, overloading, scope, and basic recursion.',
    keyMotto: 'A function helps us divide a large programming problem into smaller, manageable tasks.',
    conceptTags: [
      'functions',
      'function_declaration',
      'function_definition',
      'function_call',
      'parameters_arguments',
      'return_void',
      'call_by_value',
      'call_by_reference',
      'default_arguments',
      'function_overloading',
      'scope',
      'recursion'
    ],
    prerequisiteTags: [
      'cpp_program_structure',
      'variables_data_types',
      'operators_expressions',
      'conditionals',
      'loops',
      'basic_arrays'
    ],
    recommendedWhen: [
      'Breaking repetitive code into reusable, modular blocks',
      'Distinguishing between function prototypes (declarations) and definitions',
      'Choosing between call by value and call by reference (&)',
      'Writing recursive functions with a base case and recursive case',
      'Passing arrays to functions for sums, searching, and maximum values'
    ],
    learningObjectives: [
      'Understand what functions are and why they are used.',
      'Identify the return type, function name, parameters and function body.',
      'Write function declarations, definitions and function calls.',
      'Differentiate between parameters and arguments.',
      'Understand return statements and void functions.',
      'Use the four basic types of functions.',
      'Understand call by value and call by reference.',
      'Use default arguments and function overloading.',
      'Understand local and global variable scope.',
      'Explain basic recursion using factorial.',
      'Create functions to calculate sums, search arrays and find maximum values.'
    ],
    prerequisites: [
      '1. Basic structure of a C++ program.',
      '2. Variables and data types such as int, float, double and char.',
      '3. Declaration and initialization of variables.',
      '4. Basic operators and expressions.',
      '5. Conditional statements (if, else).',
      '6. Loops (for, while).',
      '7. Basic arrays. These concepts will be used inside functions.'
    ],
    introduction: {
      whatIsIt: 'A function is a named block of code designed to perform a particular task. Instead of writing the same instructions repeatedly, we can write them once inside a function and call that function whenever required.\n\nFor example, suppose we need to calculate the sum of two numbers five times in a program. Without functions, we might write the addition logic repeatedly. With functions, we write the addition logic once and reuse it.',
      whyNeeded: [
        'Code reuse: Write once and use multiple times',
        'Readability: Makes programs easier to understand',
        'Modularity: Divides large programs into smaller parts',
        'Easy testing: Individual functions can be tested separately',
        'Maintenance: Changes can be made in one place',
        'Debugging: Errors can be located more easily'
      ],
      analogy: 'Real-world analogy (ATM machine): When you withdraw money: 1. You provide input (amount). 2. The ATM processes your request. 3. It performs the required operations. 4. It gives you the result (cash). A function works similarly: Input (Arguments) -> Processing (Function body) -> Result (Return value).'
    },
    sections: [
      {
        id: 'introduction-to-functions',
        title: '3. Introduction to Functions',
        content: '3.1 What is a function?\nA function is a named block of code designed to perform a particular task. Instead of writing the same instructions repeatedly, we can write them once inside a function and call that function whenever required.\n\nFor example, suppose we need to calculate the sum of two numbers five times in a program. Without functions, we might write the addition logic repeatedly. With functions, we write the addition logic once and reuse it.\n\nReal-world analogy (ATM machine):\nWhen you withdraw money:\n1. You provide input (amount).\n2. The ATM processes your request.\n3. It performs the required operations.\n4. It gives you the result (cash).\nA function works similarly: Input (Arguments) -> Processing (Function body) -> Result (Return value).\n\n3.2 Why do we use functions?\nRemember: A function helps us divide a large programming problem into smaller, manageable tasks.',
        comparisonTable: {
          headers: ['Advantage', 'Explanation'],
          rows: [
            ['Code reuse', 'Write once and use multiple times'],
            ['Readability', 'Makes programs easier to understand'],
            ['Modularity', 'Divides large programs into smaller parts'],
            ['Easy testing', 'Individual functions can be tested separately'],
            ['Maintenance', 'Changes can be made in one place'],
            ['Debugging', 'Errors can be located more easily']
          ]
        }
      },
      {
        id: 'function-syntax',
        title: '4. Function Syntax',
        content: 'A function generally contains four important parts: Return type, Function name, Parameters, and Function body.',
        comparisonTable: {
          headers: ['Component', 'Meaning', 'Example'],
          rows: [
            ['Return type', 'Type of value returned', 'int'],
            ['Function name', 'Name used to call the function', 'add'],
            ['Parameters', 'Inputs accepted by the function', 'int a, int b'],
            ['Function body', 'Statements performing the task', 'return a + b;']
          ]
        },
        codeBlocks: [
          {
            caption: 'General Syntax (Page 3)',
            code: 'return_type function_name(parameters)\n{\n    // Statements\n    return value;\n}'
          },
          {
            caption: 'Function Example (Pages 3–4)',
            code: 'int add(int a, int b)\n{\n    int result = a + b;\n    return result;\n}',
            explanation: 'Line-by-line explanation: Line 1: int specifies that the function returns an integer. add is the function name. a and b are parameters. Line 2: Opens the function body. Line 3: Adds the two parameter values and stores the result. Line 4: Returns the calculated result. Line 5: Closes the function.'
          }
        ]
      },
      {
        id: 'function-declaration',
        title: '5. Function Declaration',
        content: '5.1 What is a function declaration?\nA function declaration tells the compiler about a function before the function is called. It informs the compiler about function name, return type, number of parameters, and parameter types. A function declaration is also called a function prototype.\n\nThis tells the compiler function name add, return type int, 2 parameters of type int. Notice the semicolon at the end.\n\nAnother example: float calculateAverage(int total, int count); declares a function accepting two integer parameters and returning a float.\n\nImportant points:\nA declaration does not contain the actual function body, ends with a semicolon, and parameter names are optional in a prototype (e.g., int add(int, int);). It introduces the function\'s interface.',
        codeBlocks: [
          {
            caption: 'Syntax & Example (Page 4)',
            code: 'return_type function_name(parameter_list);\n\nint add(int a, int b);'
          }
        ]
      },
      {
        id: 'function-definition',
        title: '6. Function Definition',
        content: '6.1 What is a function definition?\nA function definition contains the actual implementation of a function. It tells the program what instructions should execute when the function is called.',
        codeBlocks: [
          {
            caption: 'Syntax & Example (Page 5)',
            code: 'return_type function_name(parameters) {\n    // Actual statements\n}\n\nint add(int a, int b) { return a + b; }'
          },
          {
            caption: 'Declaration and Definition Together (Pages 5–6)',
            code: '#include <iostream>\nusing namespace std;\n\nint add(int a, int b); // Declaration\n\nint main() {\n    int result = add(10, 20);\n    cout << result;\n    return 0;\n}\n\nint add(int a, int b) { return a + b; } // Definition',
            expectedOutput: '30',
            explanation: 'How does this execute? 1. Compiler sees declaration. 2. Execution starts from main(). 3. main() calls add(10, 20). 4. Control moves to add(). 5. Returns 30. 6. Result stored and printed.'
          }
        ]
      },
      {
        id: 'function-call',
        title: '7. Function Call',
        content: '7.1 What is a function call?\nA function call is an instruction that requests the execution of a function: function_name(arguments);. Example: int result = add(5, 10);.\n\nImportant:\nWhen a function is called, control moves from the calling function to the called function. After execution, control returns to the calling function.',
        codeBlocks: [
          {
            caption: 'Complete Example (Pages 6–7)',
            code: '#include <iostream>\nusing namespace std;\n\nint add(int a, int b) { return a + b; }\n\nint main() {\n    int answer = add(5, 10);\n    cout << "Sum = " << answer;\n    return 0;\n}',
            expectedOutput: 'Sum = 15'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Execution', 'Value'],
          rows: [
            ['1', 'Call add(5, 10)', 'a = 5, b = 10'],
            ['2', 'Calculate a + b', '15'],
            ['3', 'Return result', '15'],
            ['4', 'Store in answer', 'answer = 15'],
            ['5', 'Print answer', '15']
          ]
        }
      },
      {
        id: 'parameters-and-arguments',
        title: '8. Parameters and Arguments',
        content: 'Parameters are variables mentioned in the function declaration or definition (receiving values).\nArguments are actual values supplied during a function call.',
        comparisonTable: {
          headers: ['Parameters', 'Arguments'],
          rows: [
            ['Written in function definition', 'Supplied during function call'],
            ['Act as receiving variables', 'Provide actual values'],
            ['Example: int x, int y', 'Example: 4, 5']
          ]
        }
      },
      {
        id: 'return-statement',
        title: '9. Return Statement',
        content: 'The return statement terminates the current function and sends a value back to the calling function when the function has a non-void return type.\n\nWhat is a void function?\nA function with return type void does not return a value. Used when performing an action like displaying a message.',
        codeBlocks: [
          {
            caption: 'Example 1: Returning an integer (Page 8)',
            code: 'int square(int n) { return n * n; }\nint main() { cout << square(5); return 0; }',
            expectedOutput: '25'
          },
          {
            caption: 'Example 2: Returning floating-point (Page 8)',
            code: 'double average(int a, int b) { return (a + b) / 2.0; }',
            explanation: 'Using 2.0 ensures floating-point division.'
          },
          {
            caption: 'Void Function Example (Page 8)',
            code: 'void greet() { cout << "Welcome to C++!"; }'
          }
        ],
        comparisonTable: {
          headers: ['Non-void function', 'Void function'],
          rows: [
            ['Returns a value', 'Does not return a value'],
            ['Has a type like int, double', 'Uses void'],
            ['Can be used in an expression', 'Cannot be used as a value-producing expression']
          ]
        }
      },
      {
        id: 'types-of-functions',
        title: '10. Types of Functions',
        content: 'Based on parameters and return values, functions are divided into 4 basic categories:\n1. No parameters, no return value: void display()\n2. Parameters, no return value: void print(int n)\n3. No parameters, returns a value: int getNumber()\n4. Parameters, returns a value: int add(int a, int b)'
      },
      {
        id: 'call-by-value',
        title: '11. Call by Value',
        content: 'In call by value, a copy of the argument is passed to the function. Any changes made to the parameter inside the function affect only that copy; original variable remains unchanged.',
        codeBlocks: [
          {
            caption: 'Call by Value Example (Page 9)',
            code: 'void change(int x) { x = 100; }\nint main() { int number = 10; change(number); cout << number; return 0; }',
            expectedOutput: '10'
          }
        ]
      },
      {
        id: 'call-by-reference',
        title: '12. Call by Reference',
        content: 'In call by reference, the function receives a reference to the original variable instead of an independent copy (using & after type). Changes made through the reference affect the original variable.',
        codeBlocks: [
          {
            caption: 'Call by Reference Example (Page 10)',
            code: 'void change(int& x) { x = 100; }\nint main() { int number = 10; change(number); cout << number; return 0; }',
            expectedOutput: '100'
          }
        ],
        comparisonTable: {
          headers: ['Call by value', 'Call by reference'],
          rows: [
            ['A copy is passed', 'Reference to original variable is passed'],
            ['Original unchanged when modified', 'Original variable can be modified'],
            ['Uses ordinary parameters like int x', 'Uses reference parameters like int& x']
          ]
        }
      },
      {
        id: 'default-arguments',
        title: '13. Default Arguments',
        content: 'A default argument is a value assigned to a function parameter in advance (e.g. int add(int a, int b = 5)). If caller omits it, default value is used.\n\nImportant rules:\n• Default arguments are normally specified in the declaration/definition visible to the caller.\n• Once a parameter has a default value, parameters to its right must also have default values.\n• Supplied argument overrides default value.'
      },
      {
        id: 'function-overloading',
        title: '14. Function Overloading',
        content: 'Function overloading means creating multiple functions with the same name but different parameter lists. The compiler selects the appropriate function based on arguments supplied.\n\nCareful!\nChanging only the return type is not enough to overload a function.',
        codeBlocks: [
          {
            caption: 'Function Overloading Example (Page 11)',
            code: 'int area(int side) { return side * side; }\n\nint area(int length, int breadth) { return length * breadth; }'
          }
        ]
      },
      {
        id: 'scope-of-variables',
        title: '15. Scope of Variables',
        content: 'Scope refers to the region where a variable can be accessed.\n\n• Local variables: Declared inside a function/block; accessible only there.\n• Global variables: Declared outside all functions; accessible throughout the file.'
      },
      {
        id: 'recursion',
        title: '16. Recursion',
        content: 'Recursion is a technique where a function calls itself. It requires a base case (stopping condition) and a recursive case.',
        codeBlocks: [
          {
            caption: 'Factorial Example (Page 11)',
            code: 'int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}'
          }
        ]
      },
      {
        id: 'practical-examples',
        title: '17. Practical Examples',
        content: 'Functions are used extensively in DSA for array calculations, searching, sorting, linked lists, stacks, and queues.\n\nArray Sum Example:',
        codeBlocks: [
          {
            caption: 'Array Sum Example (Page 12)',
            code: 'int calculateSum(int arr[], int size) {\n    int sum = 0;\n    for (int i = 0; i < size; i++) sum += arr[i];\n    return sum;\n}'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: '1. Calling before declaration',
        problem: 'Compiler won\'t recognize function unless declared above.',
        correction: 'Place a function declaration (prototype) such as int add(int a, int b); or the full definition above the point where it is called.'
      },
      {
        mistake: '2. Wrong return type / missing return',
        problem: 'Non-void functions must return values.',
        correction: 'Ensure every execution path of a non-void function returns a value matching the declared return type, or use void if no value is returned.'
      },
      {
        mistake: '3. Mismatched arguments',
        problem: 'Providing too few or too many arguments.',
        correction: 'Match the number and types of arguments in the function call to the parameter list (unless default arguments are provided).'
      },
      {
        mistake: '4. Expecting call by value to modify original',
        problem: 'Passing a regular parameter (e.g., int x) only modifies a local copy, leaving the caller\'s variable unchanged.',
        correction: 'Use reference parameters (&) when modification is desired (e.g., void change(int& x)).'
      },
      {
        mistake: '5. Forgetting base case in recursion',
        problem: 'Causes infinite recursion and stack overflow.',
        correction: 'Always include a clear base case (stopping condition), such as if (n <= 1) return 1;, before the recursive call.'
      }
    ],
    dsaConnection: {
      explanation: 'Functions are used extensively in DSA for array calculations, searching, sorting, linked lists, stacks, and queues. Combining functions and arrays lets us solve complex DSA problems like searching, sorting, and reversing cleanly.',
      codeExample: 'int calculateSum(int arr[], int size) {\n    int sum = 0;\n    for (int i = 0; i < size; i++) sum += arr[i];\n    return sum;\n}',
      structureUsage: [
        {
          structure: 'Arrays',
          usage: 'Pass arrays and their size to functions (e.g., calculateSum(int arr[], int size)) for array calculations, searching, sorting, and reversing.'
        },
        {
          structure: 'Searching & Sorting',
          usage: 'Encapsulate reusable search and sort algorithms into modular functions that can be tested independently.'
        },
        {
          structure: 'Linked Lists, Stacks & Queues',
          usage: 'Operations like push, pop, enqueue, dequeue, insert, and traverse are implemented as focused functions.'
        },
        {
          structure: 'Recursion in DSA',
          usage: 'Recursive functions with a base case and recursive case power factorial calculations, divide-and-conquer, and tree/graph traversals.'
        }
      ]
    },
    practiceQuestions: [
      {
        id: 'F05-Q1',
        type: 'conceptual',
        question: '1. What is a function in C++? Explain two advantages.',
        correctAnswer: 'A function is a named block of code designed to perform a particular task. Two advantages are code reuse (write once and use multiple times) and modularity (divides large programs into smaller parts).',
        explanation: 'Conceptual: Functions provide code reuse and modularity (along with readability, easy testing, maintenance, and debugging).'
      },
      {
        id: 'F05-Q2',
        type: 'conceptual',
        question: '2. Differentiate between function declaration and definition.',
        correctAnswer: 'Declarations introduce interfaces while definitions provide implementation.',
        explanation: 'A function declaration (prototype) introduces the function\'s interface—its name, return type, and parameters—without a body and ends with a semicolon. A function definition provides the actual implementation (the statements inside the function body).'
      },
      {
        id: 'F05-Q3',
        type: 'conceptual',
        question: '3. Explain call by value and call by reference with an example.',
        correctAnswer: 'Call by value passes copies; call by reference shares original memory.',
        explanation: 'Call by value passes copies so changes inside the function do not affect the original variable (e.g., void change(int x) { x = 100; }). Call by reference shares original memory using & so changes modify the original variable (e.g., void change(int& x) { x = 100; }).'
      },
      {
        id: 'F05-Q4',
        type: 'coding',
        question: '4. Write a function isEven(int n) returning true if even, false otherwise.',
        codeSnippet: 'bool isEven(int n) { return n % 2 == 0; }',
        correctAnswer: 'bool isEven(int n) { return n % 2 == 0; }',
        explanation: 'Exercise Solution (isEven):\nbool isEven(int n) { return n % 2 == 0; }\nWhen n % 2 equals 0, the expression evaluates to true; otherwise it returns false.'
      }
    ],
    quickRevision: {
      terms: [
        {
          term: 'Function',
          remember: 'Reusable named block of code'
        },
        {
          term: 'Parameter vs Argument',
          remember: 'Parameter receives in definition; Argument supplied in call'
        },
        {
          term: 'Void',
          remember: 'Indicates no returned value'
        },
        {
          term: 'Recursion',
          remember: 'Function calling itself with base case'
        }
      ],
      rules: [
        'A function declaration (prototype) introduces the interface and ends with a semicolon; parameter names are optional in a prototype.',
        'When a function is called, control moves to the called function and returns to the calling function after execution.',
        'Non-void functions return a value with return; void functions do not return a value.',
        'Call by value passes a copy (original unchanged); call by reference (int& x) accesses and can modify the original variable.',
        'Once a parameter has a default value, all parameters to its right must also have default values.',
        'Changing only the return type is not enough to overload a function—parameter lists must differ.',
        'Recursion requires both a base case (stopping condition) and a recursive case.'
      ]
    },
    furtherLearning: {
      nextTopic: 'F06: Pointers and Dynamic Memory (and Arrays in C++: Combine functions and arrays to solve complex DSA problems like searching, sorting, and reversing.)',
      nextTopicId: 'F06',
      references: [
        {
          title: 'GeeksforGeeks — Functions in C++',
          url: 'https://www.geeksforgeeks.org/cpp/functions-in-cpp/'
        },
        {
          title: 'W3Schools — C++ Functions',
          url: 'https://www.w3schools.com/cpp/cpp_functions.asp'
        },
        {
          title: 'Cplusplus.com — Functions Tutorial',
          url: 'https://cplusplus.com/doc/tutorial/functions/'
        },
        {
          title: 'cppreference — Functions',
          url: 'https://en.cppreference.com/w/cpp/language/functions'
        }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F05_Functions.pdf',
      filename: 'F05_Functions.pdf'
    }
  },

  // =========================================================================
  // F06: Pointers and Dynamic Memory (Complete 15-Page PDF Content)
  // =========================================================================
  {
    id: 'F06',
    category: 'fundamental',
    moduleId: 'foundations',
    moduleName: 'Programming Foundations',
    title: 'Pointers and Dynamic Memory',
    subtitle: 'DSA Foundations • Beginner Level • C++17',
    language: 'C++17',
    level: 'Beginner',
    estimatedStudyTime: '60–75 mins',
    purpose: 'Understand memory addresses, pointer declaration, address-of (&) and dereference (*) operators, null pointers, pointer arithmetic, arrays, function pointers, stack vs heap memory, new/delete, dynamic arrays, and linked list node connections.',
    keyMotto: 'A pointer is a variable that stores the memory address of another variable.',
    conceptTags: [
      'pointers',
      'memory_addresses',
      'sizeof',
      'address_of',
      'dereference',
      'nullptr',
      'pointer_arithmetic',
      'pointers_and_arrays',
      'stack_vs_heap',
      'new_delete',
      'dynamic_arrays',
      'linked_list_nodes'
    ],
    prerequisiteTags: [
      'variables',
      'data_types',
      'arrays',
      'functions',
      'operators',
      'loops'
    ],
    recommendedWhen: [
      'Accessing and modifying variables indirectly through memory addresses',
      'Preventing uninitialized pointers, null dereferences, dangling pointers, and memory leaks',
      'Allocating and freeing runtime-sized arrays with new[] and delete[]',
      'Building linked list and tree nodes connected via pointer addresses'
    ],
    learningObjectives: [
      'Understand what pointers are and why they are used.',
      'Explain the basic idea of memory addresses.',
      'Declare and initialize pointers correctly.',
      'Use the address-of (&) and dereference (*) operators.',
      'Understand and use null pointers.',
      'Perform basic pointer arithmetic.',
      'Understand the relationship between pointers and arrays.',
      'Pass pointers to functions.',
      'Understand stack and heap memory at an introductory level.',
      'Allocate and release memory using new and delete.',
      'Create and manage dynamic arrays.',
      'Identify common pointer-related errors.',
      'Understand how pointers are used in linked lists and other data structures.'
    ],
    prerequisites: [
      'Variables: Pointers store the addresses of variables.',
      'Data types: Every pointer has a type, such as int* or char*.',
      'Arrays: Pointer arithmetic is commonly used with arrays.',
      'Functions: Pointers can be passed to functions.',
      'Operators: Students should understand basic operators and assignment.',
      'Loops: Loops are useful when working with dynamically allocated arrays.'
    ],
    introduction: {
      whatIsIt: 'A pointer is a variable that stores the memory address of another variable. Normally, a variable stores a value. A pointer stores the location where that value is stored.\n\nConsider:\nint number = 50;\nint* ptr = &number;\nHere, number contains 50, &number gives its address, and ptr stores that address.',
      whyNeeded: [
        'Dynamic memory allocation: Creating memory while a program is running.',
        'Arrays: Accessing array elements using pointer operations.',
        'Functions: Allowing a function to modify the original variable.',
        'Linked lists: Connecting nodes using addresses.',
        'Trees and graphs: Representing connections between nodes.',
        'Efficient data handling: Passing addresses instead of copying large objects.'
      ],
      analogy: 'Real-world analogy: Imagine a school library. A book represents a variable, its shelf location represents a memory address, and a slip of paper with the location written on it represents a pointer!'
    },
    sections: [
      {
        id: 'prerequisites-and-intro',
        title: '2 & 3. Prerequisites and Introduction to Pointers',
        content: 'Before learning pointers, students should understand Variables, Data types, Arrays, Functions, Operators, and Loops.\n\n3.1 What is a pointer?\nA pointer is a variable that stores the memory address of another variable. Normally, a variable stores a value. A pointer stores the location where that value is stored.\n\n3.2 Why are pointers useful?\n1. Dynamic memory allocation: Creating memory while a program is running.\n2. Arrays: Accessing array elements using pointer operations.\n3. Functions: Allowing a function to modify the original variable.\n4. Linked lists: Connecting nodes using addresses.\n5. Trees and graphs: Representing connections between nodes.\n6. Efficient data handling: Passing addresses instead of copying large objects.\n\nReal-world analogy:\nImagine a school library. A book represents a variable, its shelf location represents a memory address, and a slip of paper with the location written on it represents a pointer!',
        comparisonTable: {
          headers: ['Concept', 'Why it is needed'],
          rows: [
            ['Variables', 'Pointers store the addresses of variables.'],
            ['Data types', 'Every pointer has a type, such as int* or char*.'],
            ['Arrays', 'Pointer arithmetic is commonly used with arrays.'],
            ['Functions', 'Pointers can be passed to functions.'],
            ['Operators', 'Students should understand basic operators and assignment.'],
            ['Loops', 'Loops are useful when working with dynamically allocated arrays.']
          ]
        },
        codeBlocks: [
          {
            caption: 'Basic Example (Page 2)',
            code: 'int marks = 85;\ncout << marks;',
            explanation: 'Here, marks is an integer variable storing 85. In this chapter, we will learn how to access the memory location where that value is stored.'
          },
          {
            caption: 'Pointer Intro Example (Page 2)',
            code: 'int number = 50;\nint* ptr = &number;',
            explanation: 'Here, number contains 50, &number gives its address, and ptr stores that address.'
          }
        ]
      },
      {
        id: 'memory-basics',
        title: '4. Memory Basics',
        content: '4.1 What is memory & addresses?\nComputer memory is storage used by a program while running. Each memory location has an address. Consider int age = 20;. The computer stores 20 at an address (for example, 1000).\n\n4.2 Checking variable size with sizeof:',
        codeBlocks: [
          {
            caption: 'Checking Variable Size with sizeof (Pages 3–4)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 25;\n    double price = 45.5;\n    char grade = \'A\';\n\n    cout << "Integer size: " << sizeof(number) << " bytes\\n";\n    cout << "Double size: " << sizeof(price) << " bytes\\n";\n    cout << "Character size: " << sizeof(grade) << " bytes\\n";\n    return 0;\n}',
            expectedOutput: 'Integer size: 4 bytes\nDouble size: 8 bytes\nCharacter size: 1 bytes',
            explanation: 'Line-by-line explanation: Line 1-2: Include I/O and standard namespace. Line 4: Starts main function. Line 6-8: Declare int, double, and char variables. Line 10-12: Display sizes using sizeof operator. Line 14: End program.'
          }
        ]
      },
      {
        id: 'pointer-declaration',
        title: '5. Pointer Declaration',
        content: 'Syntax: data_type* pointer_name;. Example: int* ptr; declares a pointer to an integer.\n\nImportant rule:\nIn int* p1, p2;, p1 is a pointer but p2 is a normal integer! Declare each pointer on its own line.',
        codeBlocks: [
          {
            caption: 'Pointer Declaration & Printing Address (Pages 4–5)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks = 90;\n    int* ptr = &marks;\n\n    cout << "Marks: " << marks << endl;\n    cout << "Address: " << ptr << endl;\n    return 0;\n}',
            expectedOutput: 'Marks: 90\nAddress: 0x7ffe1234',
            explanation: 'Line-by-line explanation: Line 6: Creates integer marks. Line 7: Declares pointer ptr storing address of marks. Line 9-10: Prints value and address. Line 12: Ends program.'
          }
        ]
      },
      {
        id: 'address-of-operator',
        title: '6. Address-of Operator (&)',
        content: 'The address-of operator (&) obtains the memory address where a variable is stored. Example: &age gives the memory location of age.'
      },
      {
        id: 'dereference-operator',
        title: '7. Dereference Operator (*)',
        content: 'Dereferencing (*) accesses or modifies the value stored at the address held by a pointer.',
        codeBlocks: [
          {
            caption: 'Modifying Value via Pointer (Page 6)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 20;\n    int* ptr = &number;\n    *ptr = 90; // modifies original variable\n\n    cout << "Number: " << number << endl;\n    return 0;\n}',
            expectedOutput: 'Number: 90',
            explanation: 'Line-by-line explanation: Line 6: Create variable with 20. Line 7: Store address in ptr. Line 9: Assign 90 to *ptr, changing number. Line 11: Display updated number. Line 13: End program.'
          }
        ]
      },
      {
        id: 'pointer-initialization-and-null',
        title: '8 & 9. Pointer Initialization and Null Pointers',
        content: '8. Pointer Initialization\nAlways initialize pointers before use. Uninitialized pointers cause undefined behavior.\n\n9. Null Pointers\nA null pointer (nullptr) points to nothing. Always check if a pointer is null before dereferencing.',
        codeBlocks: [
          {
            caption: 'Proper Pointer Initialization (Page 7)',
            code: 'int score = 95;\nint* ptr = &score; // Proper initialization'
          },
          {
            caption: 'Safe Null Pointer Check (Page 7)',
            code: 'int* ptr = nullptr;\nif (ptr != nullptr) { cout << *ptr; }'
          },
          {
            caption: 'Wrong: Dereferencing nullptr (Page 7)',
            code: 'int* ptr = nullptr; cout << *ptr; // Undefined behavior / crash!'
          }
        ]
      },
      {
        id: 'pointer-arithmetic',
        title: '10. Pointer Arithmetic',
        content: 'Adding 1 to a pointer moves it forward by the size of the data type (e.g., 4 bytes for int).',
        codeBlocks: [
          {
            caption: 'Pointer Arithmetic with Array (Page 8)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int numbers[4] = {10, 20, 30, 40};\n    int* ptr = numbers;\n\n    cout << *ptr << endl;\n    ptr++;\n    cout << *ptr << endl;\n    return 0;\n}',
            expectedOutput: '10\n20',
            explanation: 'Line-by-line explanation: Line 6: Create array of 4 integers. Line 8: Point ptr to array start. Line 10: Print first element (10). Line 12: Increment pointer to next element. Line 14: Print second element (20). Line 16: End program.'
          }
        ]
      },
      {
        id: 'pointers-and-arrays',
        title: '11. Pointers and Arrays',
        content: 'An array name decays into a pointer to its first element (numbers is equivalent to &numbers[0]).',
        comparisonTable: {
          headers: ['Array Notation', 'Pointer Notation'],
          rows: [
            ['arr[0]', '*arr or *(arr + 0)'],
            ['arr[1]', '*(arr + 1)'],
            ['arr[i]', '*(arr + i)']
          ]
        }
      },
      {
        id: 'pointers-and-functions',
        title: '12. Pointers and Functions',
        content: 'Passing pointers to functions allows the function to modify the caller\'s original variable.',
        codeBlocks: [
          {
            caption: 'Modifying Caller Variable Using a Pointer (Pages 9–10)',
            code: '#include <iostream>\nusing namespace std;\n\nvoid updateMarks(int* ptr) { *ptr = 95; }\n\nint main() {\n    int marks = 70;\n    updateMarks(&marks);\n    cout << "Updated marks: " << marks;\n    return 0;\n}',
            expectedOutput: 'Updated marks: 95',
            explanation: 'Line-by-line explanation: Line 4: Function accepting pointer modifies value at address. Line 6: Declare variable marks = 70. Line 8: Pass address of marks. Line 10: Print modified variable.'
          }
        ]
      },
      {
        id: 'dynamic-memory-new-delete',
        title: '13, 14 & 15. Dynamic Memory: Heap vs Stack, new and delete',
        content: '13. Dynamic Memory & Heap vs Stack\nStack memory is automatic (local variables). Heap memory is allocated dynamically using new during program execution.\n\n14. The new Operator\nThe new operator allocates memory on the heap and returns a pointer.\n\n15. The delete Operator\nThe delete operator releases dynamically allocated memory to prevent memory leaks.',
        comparisonTable: {
          headers: ['Stack Memory', 'Heap Memory'],
          rows: [
            ['Automatic storage', 'Dynamic allocation via new / delete'],
            ['Managed by scope', 'Manual lifetime control'],
            ['Example: int x = 10;', 'Example: int* p = new int(10);']
          ]
        },
        codeBlocks: [
          {
            caption: 'Allocating Single Integer with new (Page 10)',
            code: 'int* ptr = new int(50);'
          },
          {
            caption: 'Releasing Heap Memory with delete (Page 10)',
            code: 'int* ptr = new int(75);\ndelete ptr;\nptr = nullptr;'
          }
        ]
      },
      {
        id: 'dynamic-arrays',
        title: '16. Dynamic Arrays',
        content: 'Allocate arrays whose size is determined at runtime using new type[size] and release using delete[].',
        codeBlocks: [
          {
            caption: 'Dynamic Array Example (Page 11)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int* numbers = new int[3]{10, 20, 30};\n    for (int i = 0; i < 3; i++) { cout << numbers[i] << " "; }\n    delete[] numbers;\n    numbers = nullptr;\n    return 0;\n}',
            expectedOutput: '10 20 30',
            explanation: 'Line-by-line explanation: Line 6: Allocate dynamic array of 3 integers. Line 8: Loop to print array elements. Line 10: Release memory with delete[]. Line 12: Nullify pointer. Line 14: End program.'
          }
        ]
      },
      {
        id: 'common-pointer-errors-overview',
        title: '17. Common Pointer Errors',
        content: 'The table below summarizes the five most frequent pointer errors, their causes, and how to prevent them.',
        comparisonTable: {
          headers: ['Error Type', 'Cause', 'Prevention'],
          rows: [
            ['Uninitialized Pointer', 'Using pointer before assigning address', 'Always initialize (nullptr or &var)'],
            ['Null Dereferencing', 'Accessing *ptr when ptr is null', 'Check if (ptr != nullptr)'],
            ['Dangling Pointer', 'Using pointer after memory is deleted', 'Set pointer to nullptr after deletion'],
            ['Memory Leak', 'Forgetting to release heap memory', 'Always call delete or delete[]'],
            ['Wrong Delete', 'Using delete instead of delete[] for arrays', 'Match new[] with delete[]']
          ]
        }
      },
      {
        id: 'practical-examples-and-dry-run',
        title: '18 & 19. Practical Examples & Dry Run Walkthrough',
        content: 'Dynamic Student Marks Average Calculator demonstrates runtime array allocation, summation, type-casted average calculation, and proper cleanup with delete[]. The dry run table traces pointer assignment and dereferencing step by step.',
        codeBlocks: [
          {
            caption: 'Dynamic Student Marks Average Calculator (Pages 12–13)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 3; int total = 0;\n    int* marks = new int[n]{80, 90, 70};\n    for (int i = 0; i < n; i++) { total += marks[i]; }\n    cout << "Total: " << total << " Avg: " << (total / (double)n);\n    delete[] marks; marks = nullptr;\n    return 0;\n}',
            expectedOutput: 'Total: 240 Avg: 80'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Statement', 'Variable number', 'Pointer ptr', '*ptr'],
          rows: [
            ['1', 'int number = 25;', '25', 'Uninitialized', '—'],
            ['2', 'int* ptr = &number;', '25', 'Address of number', '25'],
            ['3', '*ptr = 60;', '60', 'Address of number', '60']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Uninitialized Pointer',
        problem: 'Using pointer before assigning address causes undefined behavior.',
        correction: 'Always initialize (nullptr or &var).'
      },
      {
        mistake: 'Null Dereferencing',
        problem: 'Accessing *ptr when ptr is null causes undefined behavior / crash.',
        correction: 'Check if (ptr != nullptr) before dereferencing.'
      },
      {
        mistake: 'Dangling Pointer',
        problem: 'Using pointer after memory is deleted accesses freed memory.',
        correction: 'Set pointer to nullptr after deletion.'
      },
      {
        mistake: 'Memory Leak',
        problem: 'Forgetting to release heap memory wastes memory while the program runs.',
        correction: 'Always call delete or delete[] when dynamic memory is no longer needed.'
      },
      {
        mistake: 'Wrong Delete',
        problem: 'Using delete instead of delete[] for dynamically allocated arrays.',
        correction: 'Match new[] with delete[] (and single new with delete).'
      }
    ],
    dsaConnection: {
      explanation: 'Pointers are essential for Data Structures. A linked list connects independent nodes using pointer addresses.\n\nExpected Output for linked example:\nData in first: 10\nData in second: 20',
      codeExample: 'struct Node {\n    int data;\n    Node* next;\n};\n\nNode* first = new Node{10, nullptr};\nNode* second = new Node{20, nullptr};\nfirst->next = second; // Linking nodes using arrow operator ->',
      structureUsage: [
        {
          structure: 'Linked Lists',
          usage: 'Connect independent Node objects on the heap via Node* next and link them using first->next = second.'
        },
        {
          structure: 'Dynamic Arrays',
          usage: 'Allocate arrays of runtime size n using new int[n] and free with delete[].'
        },
        {
          structure: 'Trees and Graphs',
          usage: 'Represent parent-child and adjacency connections between nodes using pointer addresses.'
        },
        {
          structure: 'Functions & Large Objects',
          usage: 'Pass addresses instead of copying large objects, and modify caller variables in place.'
        }
      ]
    },
    practiceQuestions: [
      {
        id: 'F06-Q1',
        type: 'conceptual',
        question: '1. What is a pointer in C++ and why are they useful?',
        correctAnswer: 'A pointer is a variable that stores the memory address of another variable. Pointers enable dynamic memory allocation, array operations, modifying caller variables in functions, linked lists/trees/graphs, and efficient data handling.',
        explanation: 'Conceptual: Pointers store memory addresses, enabling dynamic allocations and efficient function modifications.'
      },
      {
        id: 'F06-Q2',
        type: 'conceptual',
        question: '2. Differentiate between & and * operators.',
        correctAnswer: '& fetches the memory address of a variable (address-of operator), while * accesses or modifies the value stored at a pointer\'s address (dereference operator).',
        explanation: '& fetches addresses while * dereferences values.'
      },
      {
        id: 'F06-Q3',
        type: 'conceptual',
        question: '3. Explain memory leaks and how to prevent them.',
        correctAnswer: 'A memory leak happens when dynamically allocated heap memory (from new or new[]) is never released. Prevent it by always calling delete or delete[] and setting the pointer to nullptr.',
        explanation: 'Heap memory must be manually freed. Always pair new with delete and new[] with delete[], and reset pointers to nullptr afterward.'
      },
      {
        id: 'F06-Q4',
        type: 'coding',
        question: '4. Write a snippet swapping two numbers using pointers.',
        codeSnippet: 'void swap(int* a, int* b) {\n    int temp = *a; *a = *b; *b = temp;\n}',
        correctAnswer: 'void swap(int* a, int* b) { int temp = *a; *a = *b; *b = temp; }',
        explanation: 'Coding Solution (Swap):\nvoid swap(int* a, int* b) {\n    int temp = *a; *a = *b; *b = temp;\n}\nDereferencing a and b swaps the values stored at the caller\'s memory addresses.'
      }
    ],
    quickRevision: {
      terms: [
        {
          term: 'Pointer',
          remember: 'Variable storing memory address ( int* p; )'
        },
        {
          term: 'Dereference',
          remember: 'Access value at address ( *p )'
        },
        {
          term: 'Dynamic Allocation',
          remember: 'Heap allocation ( new / delete )'
        },
        {
          term: 'Arrow Operator',
          remember: 'Access member through pointer ( ptr->member )'
        }
      ],
      rules: [
        'In int* p1, p2;, p1 is a pointer but p2 is a normal integer—declare each pointer on its own line.',
        'Always initialize pointers before use (to &var or nullptr) and check if (ptr != nullptr) before dereferencing.',
        'Adding 1 to a pointer advances it by sizeof(data_type) bytes; arr[i] is equivalent to *(arr + i).',
        'Match new with delete and new[] with delete[], then set the pointer to nullptr to prevent dangling pointers and memory leaks.'
      ]
    },
    furtherLearning: {
      nextTopic: 'F07 – Structures (Now that you have mastered pointers and dynamic memory, you are ready to explore structures, self-referential nodes, and advanced DSA implementations!)',
      nextTopicId: 'F07',
      references: [
        {
          title: 'GeeksforGeeks — Pointers in C++',
          url: 'https://www.geeksforgeeks.org/cpp/cpp-pointers/'
        },
        {
          title: 'W3Schools — C++ Pointers',
          url: 'https://www.w3schools.com/cpp/cpp_pointers.asp'
        },
        {
          title: 'Cplusplus.com — Pointers Tutorial',
          url: 'https://cplusplus.com/doc/tutorial/pointers/'
        },
        {
          title: 'cppreference — Pointer declaration',
          url: 'https://en.cppreference.com/w/cpp/language/pointer'
        }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F06_Pointers_Notes.pdf',
      filename: 'F06_Pointers_Notes.pdf'
    }
  },

  // =========================================================================
  // F07: Structures and References in C++ (Complete 18-Page PDF Content)
  // =========================================================================
  {
    id: 'F07',
    category: 'fundamental',
    moduleId: 'foundations',
    moduleName: 'Programming Foundations',
    title: 'Structures and References in C++',
    subtitle: 'Beginner Level • Suggested Length: 8–9 Pages • C++',
    language: 'C++',
    level: 'Beginner',
    estimatedStudyTime: '60–75 mins',
    purpose: 'Learn how to group related variables with struct, create and initialize structure variables, access members with . and ->, build nested structures, use references (&) and const references, compare references vs pointers, and construct linked-list nodes.',
    keyMotto: 'A structure groups related variables under one name, while a reference acts as another name for an existing variable.',
    conceptTags: [
      'struct',
      'structures',
      'dot_operator',
      'arrow_operator',
      'nested_structures',
      'references',
      'reference_vs_pointer',
      'pass_by_reference',
      'const_references',
      'linked_list_node'
    ],
    prerequisiteTags: [
      'variables_data_types',
      'functions',
      'pointers'
    ],
    recommendedWhen: [
      'Grouping heterogeneous data fields (like Student, Employee, Book, or Node) into a single unit',
      'Choosing between dot (.) on structure objects and arrow (->) on structure pointers',
      'Using references (&) and const references to avoid copying large structs safely',
      'Creating self-referential Node structures for linked lists'
    ],
    learningObjectives: [
      'Understand why related data is grouped using structures.',
      'Define structures and create structure variables.',
      'Access and initialize structure members.',
      'Understand structures containing pointers.',
      'Use nested structures.',
      'Understand references and their purpose.',
      'Differentiate between pointers and references.',
      'Pass arguments to functions using references.',
      'Understand const references.',
      'Create a basic linked-list node using a structure.'
    ],
    prerequisites: [
      'Variables, fundamental data types, and strings',
      'Functions and parameter passing',
      'Pointers, addresses (&), dereferencing (*), and nullptr'
    ],
    introduction: {
      whatIsIt: 'In programming, we frequently work with information that belongs together. Consider a student record. It may contain: Roll number, Name, Marks, Grade. One approach is to create separate variables for each piece of information (int rollNo = 101; string name = "Rahul"; float marks = 85.5; char grade = \'A\';). However, when we need to store information about hundreds of students, managing individual variables becomes difficult.\n\nTo solve this problem, C++ provides a user-defined data type called a structure. A structure groups related variables under one name, making data easier to organize and manage. References provide another useful mechanism in C++. A reference acts as another name for an existing variable, allowing us to access or modify the original variable indirectly. Both concepts are useful in programming and in understanding how linked data structures work.',
      whyNeeded: [
        'Group related variables of potentially different types under one user-defined name',
        'Simplify managing records such as hundreds of students, employees, or books',
        'Access or modify original variables indirectly via aliases (references) without copying',
        'Build self-referential nodes (data + next pointer) for linked data structures'
      ],
      analogy: 'A structure definition acts as a blueprint for creating structure variables (each variable gets its own copy of the members). A reference acts as another name or alias for an existing variable—both names refer to the exact same object in memory.'
    },
    sections: [
      {
        id: 'intro-motivation',
        title: '1. Introduction',
        content: 'In programming, we frequently work with information that belongs together. Consider a student record. It may contain:\n• Roll number\n• Name\n• Marks\n• Grade\n\nOne approach is to create separate variables for each piece of information. However, when we need to store information about hundreds of students, managing individual variables becomes difficult.\n\nTo solve this problem, C++ provides a user-defined data type called a structure. A structure groups related variables under one name, making data easier to organize and manage.\n\nReferences provide another useful mechanism in C++. A reference acts as another name for an existing variable, allowing us to access or modify the original variable indirectly. Both concepts are useful in programming and in understanding how linked data structures work.',
        codeBlocks: [
          {
            caption: 'Separate Variables Approach (Page 1)',
            code: 'int rollNo = 101; string name = "Rahul"; float marks = 85.5; char grade = \'A\';'
          }
        ]
      },
      {
        id: 'structure-meaning-syntax',
        title: '2. Structure (struct)',
        content: '2.1 Meaning\nA structure is a user-defined data type that groups multiple variables, potentially of different data types, into a single unit.\nThe variables inside a structure are called members.\nFor example, a student structure can contain an integer roll number, a string name and a floating-point marks value.\n\n2.2 Syntax\nExplanation:\n• struct is the keyword used to define a structure.\n• Student is the structure name.\n• rollNo, name and marks are its members.\n• Each member can have a different data type.\n• The semicolon after the closing brace is compulsory.\nIn C++, structure members are public by default.',
        codeBlocks: [
          {
            caption: 'Structure Syntax (Page 2)',
            code: 'struct StructureName { dataType member1; dataType member2; dataType member3; };'
          },
          {
            caption: 'Student Structure Example (Page 2)',
            code: 'struct Student { int rollNo; string name; float marks; };'
          }
        ]
      },
      {
        id: 'defining-a-structure',
        title: '3. Defining a Structure',
        content: 'Defining a structure means creating a new user-defined data type and declaring the members it will contain.\n\nThis definition describes the information that an Employee object can store. It does not itself create an employee variable.\n\nThe structure can contain:\n• Integer members\n• Floating-point members\n• Character members\n• String members\n• Arrays\n• Pointers\n• Other structures\n\nA structure definition acts as a blueprint for creating structure variables.',
        codeBlocks: [
          {
            caption: 'Employee Structure Definition (Page 3)',
            code: 'struct Employee { int id; string name; float salary; };'
          }
        ]
      },
      {
        id: 'creating-structure-variables',
        title: '4. Creating Structure Variables',
        content: 'After defining a structure, we can create variables using its structure name.\n\nHere, s1 and s2 are two different structure variables. Each variable has its own copies of the structure members. The values stored in s1 do not automatically affect s2.',
        codeBlocks: [
          {
            caption: 'Syntax (Page 3)',
            code: 'StructureName variableName;'
          },
          {
            caption: 'Creating s1 and s2 (Page 3)',
            code: 'struct Student { int rollNo; float marks; }; int main() { Student s1; Student s2; return 0; }'
          },
          {
            caption: 'Assigning Independent Member Values (Page 4)',
            code: 's1.rollNo = 101; s1.marks = 85.5; s2.rollNo = 102; s2.marks = 90.0;'
          }
        ]
      },
      {
        id: 'dot-operator',
        title: '5. Member Access Using the Dot Operator (.)',
        content: 'The dot operator is used to access the members of a structure variable.\n\nExplanation:\n• s1.rollNo accesses the roll number.\n• s1.marks accesses the marks.\n• The dot operator connects the structure object with its member.',
        codeBlocks: [
          {
            caption: 'Dot Operator Syntax (Page 4)',
            code: 'objectName.memberName;'
          },
          {
            caption: 'Dot Operator Example (Page 4)',
            code: '#include <iostream> using namespace std; struct Student { int rollNo; float marks; }; int main() { Student s1; s1.rollNo = 101; s1.marks = 85.5; cout << s1.rollNo << endl; cout << s1.marks << endl; return 0; }',
            expectedOutput: '101 85.5'
          }
        ]
      },
      {
        id: 'structure-initialization',
        title: '6. Structure Initialization',
        content: 'Structure initialization means assigning values to members when a structure variable is created.\n\nWe can also initialize using braces without the equals sign: Student s1{101, 90.5, \'A\'};\n\nImportant points:\n1. Values are assigned according to the order of members in the structure.\n2. The number and types of values should match the intended initialization.\n3. Initializing a structure during declaration makes the initial values clear.\n4. Local structure variables without initialization may contain indeterminate values in their fundamental-type members.',
        codeBlocks: [
          {
            caption: 'Brace Initialization with Equals (Pages 4–5)',
            code: 'struct Student { int rollNo; float marks; char grade; }; int main() { Student s1 = {101, 90.5, \'A\'}; cout << s1.rollNo << endl; cout << s1.marks << endl; cout << s1.grade << endl; return 0; }',
            expectedOutput: '101 90.5 A'
          },
          {
            caption: 'Brace Initialization without Equals (Page 5)',
            code: 'Student s1{101, 90.5, \'A\'};'
          }
        ]
      },
      {
        id: 'structures-and-pointers',
        title: '7. Structures and Pointers (Arrow Operator ->)',
        content: 'A pointer can store the memory address of a structure variable. This allows us to access the structure members through the pointer.\n\nExplanation:\n• Student* ptr declares a pointer to a Student structure.\n• &s1 obtains the address of the structure variable.\n• ptr stores the address of s1.\n• ptr->rollNo accesses the roll number through the pointer.\n\n7.1 Arrow Operator (->)\nThe arrow operator is used to access structure members through a pointer. These two expressions are equivalent: ptr->rollNo and (*ptr).rollNo. The arrow operator is a shorter and more convenient way to dereference a structure pointer and access its member.\n\nA pointer must point to a valid structure object before using ->. Dereferencing a null or invalid pointer causes undefined behavior.',
        comparisonTable: {
          headers: ['Situation', 'Operator'],
          rows: [
            ['Access through a structure object', '.'],
            ['Access through a structure pointer', '->']
          ]
        },
        codeBlocks: [
          {
            caption: 'Structure Pointer & Arrow Operator Example (Page 5)',
            code: '#include <iostream> using namespace std; struct Student { int rollNo; float marks; }; int main() { Student s1 = {101, 88.5}; Student* ptr = &s1; cout << ptr->rollNo << endl; cout << ptr->marks << endl; return 0; }',
            expectedOutput: '101 88.5'
          },
          {
            caption: 'Arrow vs Dereference + Dot Equivalence (Page 6)',
            code: 'ptr->rollNo  // equivalent to: (*ptr).rollNo'
          }
        ]
      },
      {
        id: 'nested-structures',
        title: '8. Nested Structures',
        content: 'A nested structure is a structure that contains another structure as one of its members. It is useful when an entity contains multiple related groups of information.\n\nExplanation:\n• Date is a separate structure.\n• dob is a member of the Student structure.\n• s1.dob.day accesses the day inside the nested structure.\nNested structures help organize complex information into smaller logical groups.',
        codeBlocks: [
          {
            caption: 'Nested Structure Example (Page 6)',
            code: '#include <iostream> using namespace std; struct Date { int day; int month; int year; }; struct Student { int rollNo; Date dob; }; int main() { Student s1 = {101, {12, 5, 2005}}; cout << "Roll Number: " << s1.rollNo << endl; cout << "Date of Birth: " << s1.dob.day << "/" << s1.dob.month << "/" << s1.dob.year << endl; return 0; }',
            expectedOutput: 'Roll Number: 101 Date of Birth: 12/5/2005'
          }
        ]
      },
      {
        id: 'introduction-to-references',
        title: '9. Introduction to References',
        content: 'A reference is another name or alias for an existing variable. It does not create an independent variable. Instead, it refers to the original variable.\n\nHere:\n• number is the original variable.\n• ref is a reference to number.\n• Both names refer to the same integer object.\nIf we modify the value through the reference, the original variable also changes. This happens because ref is not a separate copy. It is an alias for number.',
        codeBlocks: [
          {
            caption: 'Reference Alias Example (Page 7)',
            code: 'int number = 10; int& ref = number;'
          },
          {
            caption: 'Modifying Original via Reference (Page 7)',
            code: '#include <iostream> using namespace std; int main() { int number = 10; int& ref = number; ref = 25; cout << "Number: " << number << endl; cout << "Reference: " << ref << endl; return 0; }',
            expectedOutput: 'Number: 25 Reference: 25'
          }
        ]
      },
      {
        id: 'reference-declaration',
        title: '10. Reference Declaration',
        content: 'A reference is declared using the ampersand (&) symbol.\nHere, b becomes another name for a.\n\nImportant Rules:\n1. A reference must be initialized when it is declared.\n2. An ordinary reference must refer to a valid object.\n3. A reference cannot be reseated to refer to another variable after initialization.\n4. Assigning a value through a reference changes the original variable.\n\nAfter executing ref = b:\n• a becomes 20.\n• b remains 20.\n• ref still refers to a.\nThe statement copies the value of b into a. It does not change the reference\'s target.',
        codeBlocks: [
          {
            caption: 'Reference Declaration Syntax & Example (Page 7)',
            code: 'dataType& referenceName = existingVariable;\n\nint a = 20; int& b = a;'
          },
          {
            caption: 'Reference Assignment Does Not Reseat (Page 8)',
            code: 'int a = 10; int b = 20; int& ref = a; ref = b;'
          }
        ]
      },
      {
        id: 'reference-vs-pointer',
        title: '11. Reference vs Pointer',
        content: 'Pointers and references both provide indirect access to variables, but they have important differences. A pointer stores an address, whereas a reference acts as another name for the existing object.',
        comparisonTable: {
          headers: ['Feature', 'Pointer', 'Reference'],
          rows: [
            ['Meaning', 'Stores the address of a variable', 'Another name for an existing variable'],
            ['Declaration', 'int* p = &a;', 'int& r = a;'],
            ['Initialization', 'Can be initialized later, but must be valid before dereferencing', 'Must be initialized at declaration'],
            ['Null value', 'Can hold nullptr', 'An ordinary reference must refer to a valid object'],
            ['Reassignment', 'Can point to another variable', 'Cannot be reseated after initialization'],
            ['Access', 'Uses * for dereferencing', 'Uses the reference name directly'],
            ['Structure member access', 'Uses ->', 'Uses . when the reference refers to a structure'],
            ['Common use', 'Dynamic memory and indirect access', 'Function arguments and aliases']
          ]
        },
        codeBlocks: [
          {
            caption: 'Pointer Example (Pages 8–9)',
            code: 'int a = 10; int* p = &a; cout << *p;',
            expectedOutput: '10'
          },
          {
            caption: 'Reference Example (Page 9)',
            code: 'int a = 10; int& r = a; cout << r;',
            expectedOutput: '10'
          }
        ]
      },
      {
        id: 'references-in-functions',
        title: '12. References in Functions',
        content: 'References are commonly used when passing arguments to functions. When a variable is passed by value, the function receives a copy. Changes made to that copy do not affect the original variable. When a variable is passed by reference, the function can modify the original variable.\n\nExplanation:\n1. score initially contains 80.\n2. addBonus(score) passes the variable to the function by reference.\n3. The parameter marks refers to the original variable score.\n4. The function adds 5 to marks.\n5. The original variable becomes 85.\n\nAdvantages of passing by reference:\n• Allows functions to modify original variables.\n• Avoids copying the referenced object.\n• Is useful when working with larger objects and structures.',
        codeBlocks: [
          {
            caption: 'Pass by Reference Example (Page 9)',
            code: '#include <iostream> using namespace std; void addBonus(int& marks) { marks = marks + 5; } int main() { int score = 80; addBonus(score); cout << "Updated Marks: " << score; return 0; }',
            expectedOutput: 'Updated Marks: 85'
          }
        ]
      },
      {
        id: 'const-references',
        title: '13. Const References',
        content: 'A const reference is a reference through which the referenced object cannot be modified. It is declared using const with the reference type.\n\nHere:\n• const int& value creates a reference that cannot be used to modify the referenced integer.\n• The function can read the value.\n• The function cannot assign a new value through value.\nFor example, the statement value = 100; inside the function would produce a compilation error.\n\nWhy Use Const References?\nConst references are useful when:\n1. We want to prevent accidental modification of an object.\n2. We want to pass a large structure to a function without copying it.\n3. A function only needs to read the data.',
        codeBlocks: [
          {
            caption: 'Const Reference Syntax (Page 10)',
            code: 'const dataType& referenceName = variable;'
          },
          {
            caption: 'Const Reference Example (Page 10)',
            code: '#include <iostream> using namespace std; void display(const int& value) { cout << value << endl; } int main() { int number = 50; display(number); return 0; }',
            expectedOutput: '50'
          },
          {
            caption: 'Compilation Error if Modified (Page 10)',
            code: 'value = 100; // compilation error inside display(const int& value)'
          },
          {
            caption: 'Const Reference with a Structure (Page 11)',
            code: 'struct Student { int rollNo; float marks; }; void displayStudent(const Student& s) { cout << s.rollNo << endl; cout << s.marks << endl; }',
            explanation: 'The function can access the members but cannot modify them through s.'
          }
        ]
      },
      {
        id: 'practical-examples-f07',
        title: '14. Practical Examples',
        content: '14.1 Student Record Using a Structure\nThis example demonstrates how to define a structure, initialize its members and display the information using a function. This example combines structures, initialization, member access and const references.\n\n14.2 Structure for a Linked-List Node\nStructures are particularly important when implementing linked lists. A linked list consists of nodes. Each node stores: 1. Data. 2. A pointer to the next node.\n\nExplanation:\n• int data stores the value of the node.\n• Node* next stores the address of another Node.\n• next connects the current node to the next node.\n• If a node is the last node, its next pointer can be nullptr.\n\nConceptual representation:\n+----------+----------+ | data | next | +----------+----------+\nThe data field stores information, while the next field stores the address of the next node.\n\nSimple Example of Connecting Nodes Explanation:\n1. Three Node variables are created.\n2. Each node stores an integer value.\n3. first.next stores the address of second.\n4. second.next stores the address of third.\n5. third.next remains nullptr.\n6. The pointer current starts at the first node.\n7. The loop displays the current node\'s data and moves to the next node.\n\nThis demonstrates how structures and pointers can be combined to connect data stored in different nodes. The example uses local structure variables to demonstrate the connections. Real linked-list implementations commonly allocate nodes dynamically and manage their memory separately.',
        codeBlocks: [
          {
            caption: '14.1 Student Record Using a Structure (Page 11)',
            code: '#include <iostream> #include <string> using namespace std; struct Student { int rollNo; string name; float marks; }; void displayStudent(const Student& s) { cout << "Roll Number: " << s.rollNo << endl; cout << "Name: " << s.name << endl; cout << "Marks: " << s.marks << endl; } int main() { Student s1 = {101, "Rahul", 88.5}; displayStudent(s1); return 0; }',
            expectedOutput: 'Roll Number: 101 Name: Rahul Marks: 88.5'
          },
          {
            caption: '14.2 Node Structure Definition (Page 11)',
            code: 'struct Node { int data; Node* next; };'
          },
          {
            caption: '14.2 Simple Example of Connecting Nodes (Page 12)',
            code: '#include <iostream> using namespace std; struct Node { int data; Node* next; }; int main() { Node first = {10, nullptr}; Node second = {20, nullptr}; Node third = {30, nullptr}; first.next = &second; second.next = &third; Node* current = &first; while (current != nullptr) { cout << current->data << " "; current = current->next; } return 0; }',
            expectedOutput: '10 20 30'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        mistake: 'Mistake 1: Forgetting the semicolon after a structure definition',
        problem: 'Incorrect:\nstruct Student { int rollNo; float marks; }',
        correction: 'Correct:\nstruct Student { int rollNo; float marks; };'
      },
      {
        mistake: 'Mistake 2: Accessing a pointer using the dot operator',
        problem: 'Incorrect:\nStudent* ptr = &s1; cout << ptr.rollNo;\nThe arrow operator is required because ptr is a pointer.',
        correction: 'Correct:\ncout << ptr->rollNo;'
      },
      {
        mistake: 'Mistake 3: Accessing an object using the arrow operator',
        problem: 'Incorrect:\nStudent s1; cout << s1->rollNo;\nUse the dot operator when accessing members through an object.',
        correction: 'Correct:\ncout << s1.rollNo;'
      },
      {
        mistake: 'Mistake 4: Declaring a reference without initialization',
        problem: 'Incorrect:\nint& ref;\nA reference must be initialized during declaration.',
        correction: 'Correct:\nint number = 10; int& ref = number;'
      },
      {
        mistake: 'Mistake 5: Assuming a reference can be reassigned',
        problem: 'Example:\nint a = 10; int b = 20; int& ref = a; ref = b;\nA common misunderstanding is that ref now refers to b.',
        correction: 'Actually, ref still refers to a. The value of b is copied into a.'
      },
      {
        mistake: 'Mistake 6: Dereferencing a null pointer',
        problem: 'Incorrect:\nNode* ptr = nullptr; cout << ptr->data;\nA null pointer does not point to a valid Node. Accessing its members is undefined behavior.',
        correction: 'Always ensure that a pointer points to a valid object before dereferencing it.'
      },
      {
        mistake: 'Mistake 7: Using uninitialized structure members',
        problem: 'Incorrect:\nStudent s1; cout << s1.rollNo;\nIf rollNo is an uninitialized local fundamental-type member, reading it produces undefined behavior.',
        correction: 'Correct:\nStudent s1 = {101, 85.5}; cout << s1.rollNo;\nInitialize members before using their values.'
      }
    ],
    dsaConnection: {
      explanation: 'Structures and pointers combine to form self-referential nodes—the building block of linked lists, stacks, queues, trees, and graphs. Meanwhile, const references let functions read large structures without copying them.',
      codeExample: '#include <iostream>\nusing namespace std;\nstruct Node { int data; Node* next; };\nint main() {\n    Node first = {10, nullptr};\n    Node second = {20, nullptr};\n    Node third = {30, nullptr};\n    first.next = &second;\n    second.next = &third;\n    Node* current = &first;\n    while (current != nullptr) {\n        cout << current->data << " ";\n        current = current->next;\n    }\n    return 0;\n}',
      structureUsage: [
        {
          structure: 'Linked List Node',
          usage: 'struct Node { int data; Node* next; }; stores data and a pointer to the next node; nullptr marks the last node.'
        },
        {
          structure: 'Traversing Linked Nodes',
          usage: 'Use a pointer current = &first and advance with current = current->next while current != nullptr.'
        },
        {
          structure: 'Passing Large Structures Efficiently',
          usage: 'Use const Student& s in read-only functions to avoid copying large structures while preventing accidental edits.'
        },
        {
          structure: 'Dynamic Data Structures',
          usage: 'Real linked-list, stack, queue, and tree implementations commonly allocate Node structures dynamically with new and manage memory separately.'
        }
      ]
    },
    practiceQuestions: [
      {
        id: 'F07-A1',
        type: 'conceptual',
        question: 'A.1. What is a structure in C++? Why do we use it?',
        correctAnswer: 'A structure is a user-defined data type that groups related variables under one name.',
        explanation: 'A structure is a user-defined data type that groups related variables (potentially of different data types) under one name, making data easier to organize and manage.'
      },
      {
        id: 'F07-A2',
        type: 'conceptual',
        question: 'A.2. What are structure members?',
        correctAnswer: 'Members are the variables declared inside a structure.',
        explanation: 'Members are the variables declared inside a structure.'
      },
      {
        id: 'F07-A3',
        type: 'conceptual',
        question: 'A.3. What is the difference between the dot operator and arrow operator?',
        correctAnswer: 'The dot operator (.) accesses members through an object, while the arrow operator (->) accesses members through a pointer.',
        explanation: 'The dot operator (.) accesses members through an object, while the arrow operator (->) accesses members through a pointer.'
      },
      {
        id: 'F07-A4',
        type: 'conceptual',
        question: 'A.4. What is a reference? Why must an ordinary reference be initialized?',
        correctAnswer: 'A reference is another name for an existing variable. It must be initialized so that it refers to a valid object.',
        explanation: 'A reference is another name for an existing variable. It must be initialized so that it refers to a valid object.'
      },
      {
        id: 'F07-A5',
        type: 'conceptual',
        question: 'A.5. Write any four differences between pointers and references.',
        correctAnswer: 'Pointers store addresses, can be null, can be reassigned and require dereferencing. References are aliases, must be initialized, cannot be reseated and are accessed like ordinary variables.',
        explanation: 'Pointers store addresses, can be null, can be reassigned and require dereferencing. References are aliases, must be initialized, cannot be reseated and are accessed like ordinary variables.'
      },
      {
        id: 'F07-B1',
        type: 'predict_output',
        question: 'B. Question 1: Predict the output:',
        codeSnippet: 'struct Point { int x; int y; }; int main() { Point p{2, 4}; p.x += 3; cout << p.x + p.y; return 0; }',
        correctAnswer: '9',
        explanation: 'Output: 9\nReason: p.x changes from 2 to 5. Therefore, 5 + 4 = 9.'
      },
      {
        id: 'F07-B2',
        type: 'predict_output',
        question: 'B. Question 2: Predict the output:',
        codeSnippet: 'int main() { int n = 7; int& r = n; r *= 2; cout << n; return 0; }',
        correctAnswer: '14',
        explanation: 'Output: 14\nReason: r refers to n. Multiplying r by 2 changes n from 7 to 14.'
      },
      {
        id: 'F07-B3',
        type: 'predict_output',
        question: 'B. Question 3: Predict the output:',
        codeSnippet: 'struct Box { int value; }; int main() { Box b{5}; Box* p = &b; p->value += 4; cout << b.value; return 0; }',
        correctAnswer: '9',
        explanation: 'Output: 9\nReason: The pointer accesses the original object and changes its value from 5 to 9.'
      },
      {
        id: 'F07-C1',
        type: 'find_error',
        question: 'C. Question 1: Identify and correct the syntax error.',
        codeSnippet: 'struct Student { int rollNo; float marks; }',
        correctAnswer: 'struct Student { int rollNo; float marks; };',
        explanation: 'The semicolon after the closing brace is missing.\nCorrect code:\nstruct Student { int rollNo; float marks; };'
      },
      {
        id: 'F07-C2',
        type: 'find_error',
        question: 'C. Question 2: Identify and correct the member-access error.',
        codeSnippet: 'Student s1{101, 90.5}; Student* p = &s1; cout << p.marks;',
        correctAnswer: 'cout << p->marks;',
        explanation: 'The arrow operator must be used because p is a pointer.\nCorrect code:\ncout << p->marks;'
      },
      {
        id: 'F07-D1',
        type: 'coding',
        question: 'D. Exercise 1: Book Record — Create a structure named Book with the members title and price. Create a structure variable, initialize its values and display the book details.',
        codeSnippet: '#include <iostream> #include <string> using namespace std; struct Book { string title; float price; }; int main() { Book b1 = {"C++ Programming", 450.0}; cout << "Title: " << b1.title << endl; cout << "Price: " << b1.price << endl; return 0; }',
        correctAnswer: 'Title: C++ Programming Price: 450',
        explanation: 'Solution:\n#include <iostream> #include <string> using namespace std; struct Book { string title; float price; }; int main() { Book b1 = {"C++ Programming", 450.0}; cout << "Title: " << b1.title << endl; cout << "Price: " << b1.price << endl; return 0; }\n\nExpected Output:\nTitle: C++ Programming Price: 450'
      },
      {
        id: 'F07-D2',
        type: 'coding',
        question: 'D. Exercise 2: Modify a Variable Using a Reference — Write a function named increase() that accepts an integer by reference and an increment value. The function should increase the original integer by the given amount. Test the function using a variable initialized to 20 and an increment value of 10.',
        codeSnippet: '#include <iostream> using namespace std; void increase(int& value, int amount) { value = value + amount; } int main() { int number = 20; increase(number, 10); cout << number; return 0; }',
        correctAnswer: '30',
        explanation: 'Solution:\n#include <iostream> using namespace std; void increase(int& value, int amount) { value = value + amount; } int main() { int number = 20; increase(number, 10); cout << number; return 0; }\n\nExpected Output:\n30'
      }
    ],
    quickRevision: {
      terms: [
        {
          term: 'Structure',
          remember: 'Groups related variables'
        },
        {
          term: 'struct',
          remember: 'Keyword used to define a structure'
        },
        {
          term: 'Members',
          remember: 'Variables declared inside a structure'
        },
        {
          term: 'Structure object',
          remember: 'Variable created using a structure type'
        },
        {
          term: 'Dot operator ( . )',
          remember: 'Accesses members through an object'
        },
        {
          term: 'Arrow operator ( -> )',
          remember: 'Accesses members through a pointer'
        },
        {
          term: 'Nested structure',
          remember: 'A structure used as a member of another structure'
        },
        {
          term: 'Reference ( & )',
          remember: 'Another name for an existing variable'
        },
        {
          term: 'Pointer ( * )',
          remember: 'Stores a memory address'
        },
        {
          term: 'Pass by reference',
          remember: 'Allows a function to modify the original variable'
        },
        {
          term: 'Const reference',
          remember: 'Allows reading without modification through that reference'
        },
        {
          term: 'Node',
          remember: 'Structure containing data and a pointer to another node'
        }
      ],
      rules: [
        'A semicolon after the closing brace of a struct definition is compulsory.',
        'In C++, structure members are public by default.',
        'Use . for structure objects and -> for structure pointers (ptr->member is equivalent to (*ptr).member).',
        'A reference must be initialized when declared, must refer to a valid object, and cannot be reseated after initialization.',
        'Use const references (const Type& ref) when passing large structures for read-only access without copying.'
      ]
    },
    furtherLearning: {
      nextTopic: 'D01-A01: Arrays & Contiguous Memory (DSA Core)',
      nextTopicId: 'D01-A01',
      references: [
        {
          title: 'GeeksforGeeks — Structures in C++',
          url: 'https://www.geeksforgeeks.org/cpp/structures-in-cpp/'
        },
        {
          title: 'GeeksforGeeks — References in C++',
          url: 'https://www.geeksforgeeks.org/cpp/references-in-cpp/'
        },
        {
          title: 'W3Schools — C++ Structures',
          url: 'https://www.w3schools.com/cpp/cpp_structs.asp'
        },
        {
          title: 'W3Schools — C++ References',
          url: 'https://www.w3schools.com/cpp/cpp_ref.asp'
        }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F07_Structures_and_References.pdf',
      filename: 'F07_Structures_and_References.pdf'
    }
  }
];
