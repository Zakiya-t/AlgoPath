import { LearningNote } from '../../types';

export const F02_TO_F04_NOTES: LearningNote[] = [
  // =========================================================================
  // F02: Declaration and Initialization (Complete 42-Page PDF Content)
  // =========================================================================
  {
    id: 'F02',
    category: 'fundamental',
    moduleId: 'foundations',
    moduleName: 'Programming Foundations',
    title: 'Declaration and Initialization',
    subtitle: 'NOTE ID: F02 | Standard: C++17 • SUBJECT: C++ Programming',
    language: 'C++ (C++17 standard)',
    level: 'Beginner',
    estimatedStudyTime: '60-90 mins',
    purpose:
      'Master what variables are, why variables must be declared before use, declaration syntax and identifier rules, initialization (copy, direct, and brace), assignment, multiple variables, uninitialized variable behavior, type compatibility and narrowing conversions, array calculation variables, common mistakes, and DSA foundations.',
    keyMotto:
      'Declaration tells C++ what a variable is. Initialization gives it its first value. Assignment changes its value later.',
    conceptTags: [
      'declaration',
      'initialization',
      'assignment',
      'identifiers',
      'copy_initialization',
      'direct_initialization',
      'brace_initialization',
      'narrowing_conversion',
      'uninitialized_variables',
      'undefined_behavior',
      'static_cast',
      'dsa_arrays_linked_lists_stacks_queues'
    ],
    prerequisiteTags: [
      'basic_computer_knowledge',
      'basic_programming_concepts',
      'main_and_cout',
      'int_float_double_char'
    ],
    recommendedWhen: [
      'Understanding why a variable must be declared before use in C++',
      'Differentiating declaration, initialization, and assignment',
      'Using copy (=), direct (()), and brace ({}) initialization and preventing narrowing',
      'Avoiding undefined behavior from uninitialized ordinary local variables'
    ],
    learningObjectives: [
      'Explain what a variable is and why variables are needed.',
      'Understand why a variable must be declared before it is used.',
      'Declare variables using the correct C++ syntax.',
      'Initialize variables when they are created.',
      'Assign new values to variables after declaration.',
      'Differentiate declaration, initialization and assignment.',
      'Use copy, direct and brace initialization.',
      'Declare and initialize multiple variables.',
      'Understand the risks of using uninitialized local variables.',
      'Identify valid and invalid type conversions.',
      'Use variables for array size, index, sum and average calculations.',
      'Identify and correct common variable-related programming errors.'
    ],
    prerequisites: [
      'Basic computer knowledge: A computer stores and processes information.',
      'Basic programming concepts: A program is a set of instructions executed by a computer.',
      'C++ program structure: Basic understanding of main() and cout.',
      'Basic data types: Familiarity with int, float, double and char. (If these concepts are new, do not worry. The important terms are explained below.)'
    ],
    introduction: {
      whatIsIt:
        'A variable is a named storage location used by a program to hold a value. A variable allows a program to store information, use it in calculations and update it when necessary. C++ is a statically typed language. This means the compiler needs to know the type of a variable before it can correctly understand operations involving that variable. A variable declaration introduces the variable and tells the compiler its name and type.',
      whyNeeded: [
        'Store information for later use.',
        'Make calculations easier.',
        'Allow values to be updated.',
        'Make programs easier to understand.',
        'Help process large amounts of data.',
        'Allow algorithms to work with changing input.'
      ],
      analogy:
        'Think of a variable as a labelled container. For example, imagine a student has a box labelled marks. The box stores the student\'s marks. If the marks change, the value inside the box can be updated.\n\nWhy must variables be declared before use? Everyday analogy: Imagine a teacher asks you to read the contents of a box labelled marks, but the box has not been introduced or identified yet. You cannot reliably refer to something that has not been identified. Similarly, C++ needs to know about a variable before the program can use its name.'
    },
    sections: [
      {
        id: 'intro-to-variables',
        title: '3. Introduction to Variables (What, Why & Declare Before Use)',
        content:
          '3.1 What is a variable?\nA variable is a named storage location used by a program to hold a value. Think of a variable as a labelled container. For example, imagine a student has a box labelled marks. The box stores the student\'s marks. If the marks change, the value inside the box can be updated.\nIn `int marks = 85;`:\n• `int` tells C++ what type of value will be stored.\n• `marks` is the name of the variable.\n• `85` is the value stored in it.\nA variable allows a program to store information, use it in calculations and update it when necessary.\n\n3.2 Why are variables needed?\nConsider a program that calculates the total marks of a student. Without variables, we would have difficulty storing and reusing the student\'s marks. The program stores each subject\'s marks separately and calculates their total.\n\n3.3 Why must variables be declared before use?\nC++ is a statically typed language. This means the compiler needs to know the type of a variable before it can correctly understand operations involving that variable. A variable declaration introduces the variable and tells the compiler its name and type.\n\nImportant:\nIn ordinary C++ code, a local variable must be declared before its use within that scope. There are special language features and declaration rules, but beginners should follow this simple rule.',
        codeBlocks: [
          {
            caption: '3.1 What is a variable? (Page 2)',
            code: 'int marks = 85;',
            explanation:
              'int tells C++ what type of value will be stored. marks is the name of the variable. 85 is the value stored in it.'
          },
          {
            caption: '3.2 Why are variables needed? With variables (Pages 2–3)',
            code: 'int subject1 = 80;\nint subject2 = 90;\nint subject3 = 85;\n\nint total = subject1 + subject2 + subject3;',
            explanation:
              'The program stores each subject\'s marks separately and calculates their total.'
          },
          {
            caption: '3.3 Declared before use — Valid Example (Page 3)',
            code: 'int age = 20;\n\ncout << age;',
            explanation:
              'The compiler knows that age is an integer before it reaches the statement that prints it.'
          },
          {
            caption: '3.3 Used before declaration — Compilation Error (Page 4)',
            code: 'cout << age;\n\nint age = 20;',
            explanation:
              'This produces a compilation error because age has not yet been declared at the point where it is used.'
          }
        ]
      },
      {
        id: 'declaration-and-types',
        title: '4. Declaration & Common Data Types',
        content:
          '4.1 Meaning of declaration\nA declaration tells the compiler that a variable exists and specifies its data type and name. A declaration does not necessarily give the variable an initial value.\n\nGeneral syntax:\ndata_type variable_name;\nWhere:\n• `data_type` specifies the kind of value.\n• `variable_name` is the identifier used to access the variable.\n• `;` marks the end of the statement.\n\nNote: To use `string`, include the `<string>` header.',
        comparisonTable: {
          headers: ['Data type', 'Purpose', 'Example value'],
          rows: [
            ['int', 'Whole numbers', '25'],
            ['float', 'Decimal numbers', '12.5f'],
            ['double', 'Decimal numbers with greater precision than float', '89.75'],
            ['char', 'A single character', "'A'"],
            ['bool', 'True or false', 'true'],
            ['string', 'Text', '"Hello"']
          ]
        },
        codeBlocks: [
          {
            caption: 'Example 1: Declaring an integer (Page 4–5)',
            code: 'int age;',
            explanation:
              'int specifies that the variable stores an integer. age is the variable name. The semicolon ends the declaration. At this point, the variable has been declared, but it has not been initialized.'
          },
          {
            caption: 'Example 2: Declaring different data types (Page 5)',
            code: 'int marks;\n\ndouble average;\n\nchar grade;\n\nbool isPassed;',
            explanation:
              'marks can store an integer. average can store a decimal value. grade can store a character. isPassed can store true or false.'
          }
        ]
      },
      {
        id: 'naming-variables',
        title: '4.2 Rules for Naming Variables (Identifiers)',
        content:
          'Variable names are called identifiers. Follow these rules:\n1. A variable name can contain letters, digits and underscores.\n2. It cannot begin with a digit.\n3. It cannot contain spaces.\n4. C++ keywords cannot be used as variable names.\n5. Variable names are case-sensitive.\n6. Choose meaningful names.\n\nRemember:\n`marks`, `Marks` and `MARKS` are three different identifiers in C++.',
        comparisonTable: {
          headers: ['Valid name', 'Invalid name', 'Reason'],
          rows: [
            ['age', '2age', 'Starts with a digit'],
            ['student_marks', 'student marks', 'Contains a space'],
            ['total1', 'total-marks', 'Contains a hyphen'],
            ['myScore', 'int', 'int is a keyword'],
            ['average', '@value', 'Contains an invalid symbol']
          ]
        }
      },
      {
        id: 'initialization',
        title: '5. Initialization',
        content:
          '5.1 Meaning of initialization\nInitialization means giving a variable its first value at the time it is created. It allows the program to start using the variable with a known value.\n\nSyntax:\ndata_type variable_name = value;\n\nExample: `int age = 20;` — Here, the variable `age` is declared as an integer and initialized with the value `20`.',
        codeBlocks: [
          {
            caption: 'Syntax & Example (Page 6)',
            code: 'data_type variable_name = value;\n\nint age = 20;',
            explanation:
              'Here, the variable age is declared as an integer and initialized with the value 20.'
          },
          {
            caption: 'Example 1: Initializing student information (Pages 7–8)',
            code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int age = 19;\n    double percentage = 87.5;\n    char grade = \'A\';\n    string name = "Ananya";\n\n    cout << name << \'\\n\';\n    cout << age << \'\\n\';\n    cout << percentage << \'\\n\';\n    cout << grade << \'\\n\';\n\n    return 0;\n}',
            expectedOutput: 'Ananya\n19\n87.5\nA',
            explanation:
              'Line 1: Includes the input/output library for using cout. Line 2: Includes the string library for using string. Line 3: Allows standard library names to be used without writing std:: each time. Line 5: Starts the main function. Line 6: Creates an integer variable age and initializes it to 19. Line 7: Creates a decimal variable percentage and initializes it to 87.5. Line 8: Creates a character variable grade and initializes it to \'A\'. Line 9: Creates a string variable name and initializes it to "Ananya". Lines 11–14: Print the stored values. Line 16: Returns control from the main function.'
          },
          {
            caption: 'Example 2: Initializing variables for a calculation (Pages 9–10)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int length = 10;\n    int breadth = 5;\n    int area = length * breadth;\n\n    cout << "Area: " << area;\n\n    return 0;\n}',
            expectedOutput: 'Area: 50',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows the use of standard library names. Line 4: Starts the main function. Line 5: Creates length and initializes it to 10. Line 6: Creates breadth and initializes it to 5. Line 7: Creates area and initializes it with the result of length * breadth. Line 9: Prints the calculated area. Line 11: Ends the program successfully.\nHow does it execute? 1. length receives 10. 2. breadth receives 5. 3. C++ calculates 10 * 5. 4. The result 50 is stored in area. 5. The program prints 50.'
          }
        ]
      },
      {
        id: 'assignment',
        title: '6. Assignment',
        content:
          '6.1 Meaning of assignment\nAssignment means giving a new value to a variable that has already been declared. The assignment operator in C++ is `=`.\n\nImportant point (Page 14):\nIn `number = number + 5;`, the right side is evaluated first. The current value of `number` is added to `5`, and the result is stored in `number`. It does not mean that both sides are mathematically equal.',
        codeBlocks: [
          {
            caption: '6.1 Syntax & Example (Page 10)',
            code: '// Syntax: variable_name = new_value;\n\nint marks;\n\nmarks = 85;',
            explanation:
              'Here: First, marks is declared. Next, marks receives the value 85. The second statement is an assignment, not an initialization, because the variable was created earlier.'
          },
          {
            caption: '6.2 Example 1: Updating a variable (Pages 11–12)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int score = 50;\n\n    cout << "Initial score: " << score << \'\\n\';\n\n    score = 80;\n\n    cout << "Updated score: " << score;\n\n    return 0;\n}',
            expectedOutput: 'Initial score: 50\nUpdated score: 80',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows standard library names to be used directly. Line 4: Starts the main function. Line 5: Declares score and initializes it with 50. Line 7: Prints the initial score. Line 9: Assigns a new value, 80, to the existing variable. Line 11: Prints the updated score. Line 13: Ends the program.'
          },
          {
            caption: '6.3 Example 2: Assignment using calculations (Pages 12–14)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 10;\n\n    number = number + 5;\n    cout << number << \'\\n\';\n\n    number = number * 2;\n    cout << number;\n\n    return 0;\n}',
            expectedOutput: '15\n30',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows standard library names to be used directly. Line 4: Starts the main function. Line 5: Declares and initializes number with 10. Line 7: Adds 5 to the current value and stores the result back in number. Line 8: Prints the updated value. Line 10: Multiplies the current value by 2 and stores the result. Line 11: Prints the new value. Line 13: Ends the program.'
          }
        ]
      },
      {
        id: 'declaration-vs-initialization-vs-assignment',
        title: '7. Declaration vs Initialization vs Assignment',
        content:
          'These three terms are related, but they do not mean the same thing.\n\nImportant correction:\nIn `int marks; marks = 80; marks = 95;`, `marks = 80` is technically assignment because the variable was declared separately and was not initialized at the point of declaration. It is its first assigned value, but it is not initialization in the C++ language sense.\n\nVisual understanding:\nDeclaration (Variable is introduced) → Initialization (First value is provided) → Assignment (Value can be changed later)',
        comparisonTable: {
          headers: ['Concept', 'Meaning', 'Example'],
          rows: [
            ['Declaration', 'Introduces a variable and its type', 'int age;'],
            ['Initialization', 'Gives the variable its first value', 'int age = 20;'],
            ['Assignment', 'Gives an existing variable a new value', 'age = 25;']
          ]
        },
        codeBlocks: [
          {
            caption: 'Complete example & Important correction (Pages 14–15)',
            code: 'int marks; // Declaration\n\nmarks = 80; // Initialization? No: assignment\n\nmarks = 95; // Assignment',
            explanation:
              'marks = 80 is technically assignment because marks was declared separately and was not initialized at the point of declaration.'
          },
          {
            caption: 'A clearer example (Page 15)',
            code: 'int age = 20; // Declaration + initialization\n\nage = 21; // Assignment',
            explanation:
              'int age = 20; performs declaration and initialization together; age = 21; updates the existing variable via assignment.'
          }
        ]
      },
      {
        id: 'initialization-methods',
        title: '8. Initialization Methods in C++ (Copy, Direct, Brace)',
        content:
          'C++ supports different ways to initialize variables. The three common methods are:\n1. Copy initialization\n2. Direct initialization\n3. Brace initialization\n\n8.1 Copy initialization\nCopy initialization uses the `=` symbol while declaring a variable.\n\n8.2 Direct initialization\nDirect initialization uses parentheses `()`.\n\n8.3 Brace initialization\nBrace initialization uses curly braces `{}`. Brace initialization is especially useful because it prevents many accidental narrowing conversions.\nWhat is narrowing? Narrowing conversion means converting a value into a type that may not be able to represent the original value exactly. For example, converting `8.9` into an integer loses its decimal part. `int number{8.9};` is rejected by the compiler because the decimal value cannot be represented exactly as an integer.\n\nRemember:\nFor ordinary beginner-level variables, brace initialization is a good default choice: `int age{20}; double average{85.5};`. It helps catch certain accidental conversions at compile time.',
        comparisonTable: {
          headers: ['Method', 'Syntax', 'Main feature'],
          rows: [
            ['Copy', 'int x = 10;', 'Uses ='],
            ['Direct', 'int x(10);', 'Uses parentheses'],
            ['Brace', 'int x{10};', 'Rejects narrowing conversions']
          ]
        },
        codeBlocks: [
          {
            caption: '8.1 Copy Initialization (Page 16)',
            code: '// data_type variable_name = value;\nint age = 20;\n\ndouble price = 99.5;',
            explanation:
              'age is created as an integer and receives 20. price is created as a double and receives 99.5.'
          },
          {
            caption: '8.2 Direct Initialization (Page 16)',
            code: '// data_type variable_name(value);\nint age(20);\n\ndouble price(99.5);',
            explanation:
              'age is created and initialized with 20. price is created and initialized with 99.5.'
          },
          {
            caption: '8.3 Brace Initialization & Narrowing Error (Pages 16–17)',
            code: '// data_type variable_name{value};\nint age{20};\ndouble price{99.5};\n\n// int number{8.9}; // Compilation error: narrowing',
            explanation:
              'Brace initialization uses curly braces {} and rejects narrowing conversions such as 8.9 into an int.'
          },
          {
            caption: 'Example: Comparing the three methods (Pages 17–18)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int first = 10;\n    int second(20);\n    int third{30};\n\n    cout << first << \'\\n\';\n    cout << second << \'\\n\';\n    cout << third;\n\n    return 0;\n}',
            expectedOutput: '10\n20\n30',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows standard library names to be used directly. Line 4: Starts the main function. Line 5: Uses copy initialization. Line 6: Uses direct initialization. Line 7: Uses brace initialization. Lines 9–11: Print the three values. Line 13: Ends the program.'
          }
        ]
      },
      {
        id: 'multiple-variables',
        title: '9. Declaring and Initializing Multiple Variables',
        content:
          'C++ allows multiple variables of the same data type to be declared in one statement.\n\n9.1 Multiple declarations\nSyntax: `data_type variable1, variable2, variable3;`\nThis declares three integer variables.\n\n9.2 Multiple initializations\nSyntax: `data_type variable1 = value1, variable2 = value2;`\nEach variable receives its own value. You can also use brace initialization.\n\nImportant points:\n• All variables in a single declaration share the declared type.\n• Each variable can have a different initial value.\n• Use meaningful names.\n• Avoid declaring too many unrelated variables in one statement because it can make code harder to read.',
        codeBlocks: [
          {
            caption: '9.1 Multiple declarations & 9.2 Multiple initializations (Page 19)',
            code: 'int a, b, c;\n\nint a = 10, b = 20, c = 30;\n\nint a{10}, b{20}, c{30};',
            explanation:
              'Multiple variables of the same type can be declared or initialized in one statement.'
          },
          {
            caption: 'Example: Student marks (Pages 19–21)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int maths = 85, science = 90, english = 88;\n\n    int total = maths + science + english;\n\n    cout << "Maths: " << maths << \'\\n\';\n    cout << "Science: " << science << \'\\n\';\n    cout << "English: " << english << \'\\n\';\n    cout << "Total: " << total;\n\n    return 0;\n}',
            expectedOutput: 'Maths: 85\nScience: 90\nEnglish: 88\nTotal: 263',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows standard library names to be used directly. Line 4: Starts the main function. Line 5: Declares and initializes three integer variables. Line 7: Calculates the total of all three subjects. Lines 9–12: Display the individual marks and total. Line 14: Ends the program.'
          }
        ]
      },
      {
        id: 'uninitialized-variables',
        title: '10. Uninitialized Variables (Local vs Global & Static)',
        content:
          '10.1 What is an uninitialized variable?\nAn uninitialized variable is a variable that has been declared but has not been given a valid initial value (e.g., `int age;`). What happens next depends on the kind of variable and where it is declared.\n\n10.2 Local variables\nA local variable is declared inside a function or block. For an ordinary uninitialized local `int`, its value is indeterminate. Evaluating it as a normal integer value can cause undefined behavior under the applicable C++ rules.\nUndefined behavior means the C++ language does not guarantee what the program will do. The program might appear to print a number, behave unexpectedly or produce different results in different builds. None of those outcomes should be relied upon. Do not assume an uninitialized local variable automatically becomes zero.\n\n10.3 Global and static variables\nVariables with static storage duration are zero-initialized before other initialization takes place.\n\nSafe approach & Remember:\nAlways initialize ordinary local variables when you create them: `int count{0}; double average{0.0}; bool isPassed{false};`. A variable should have a known value before you read or use that value.',
        comparisonTable: {
          headers: ['Variable kind', 'If no explicit initializer is provided'],
          rows: [
            ['Ordinary local variable', 'Has an indeterminate value'],
            ['Global variable', 'Zero-initialized'],
            ['Static local variable', 'Zero-initialized'],
            [
              'Dynamically allocated object using new T without parentheses/braces',
              'Default-initialized; for a fundamental type such as int, the value is not initialized'
            ]
          ]
        },
        codeBlocks: [
          {
            caption: '10.2 Uninitialized Local Variable — Undefined Behavior (Page 22)',
            code: 'int main() {\n\n    int number;\n\n    cout << number;\n}',
            explanation:
              'number is an ordinary local integer that has not been initialized. Reading its value is not safe and can cause undefined behavior.'
          },
          {
            caption: '10.3 Global and static variables — Zero-Initialized (Pages 22–23)',
            code: '#include <iostream>\nusing namespace std;\n\nint globalNumber;\n\nint main() {\n    static int count;\n\n    cout << globalNumber << \'\\n\';\n    cout << count;\n\n    return 0;\n}',
            expectedOutput: '0\n0',
            explanation:
              'globalNumber is a global variable. count is a static local variable. Both have static storage duration. They are zero-initialized before the program uses them.'
          }
        ]
      },
      {
        id: 'type-compatibility',
        title: '11. Type Compatibility (Implicit, Explicit static_cast & Narrowing)',
        content:
          '11.1 Meaning of type compatibility\nEvery variable has a data type. The value used to initialize it must be compatible with that type. Sometimes C++ allows a conversion from one type to another. This is called a type conversion.\n\n11.2 Valid initialization\n`int count = 10; double price = 50; char grade = \'A\'; bool passed = true;` — These declarations are valid. The integer value `50` can be converted to `double`, producing `50.0`.\n\n11.3 Implicit conversion\nAn implicit conversion is performed automatically by the language. Example: `double value = 25;` — The integer `25` is converted to the double value `25.0`.\n\n11.4 Explicit conversion\nAn explicit conversion is written by the programmer. C++ provides `static_cast` for many ordinary conversions.\n\nImportant: Conversion is not rounding\nConverting a positive `double` such as `8.9` to `int` gives `8`, not `9`. For ordinary floating-point-to-integer conversion, the fractional part is discarded, provided the resulting integer value is representable.\n\n11.5 Invalid initialization and narrowing with braces\nConsider `int number{8.9};` — This causes a compilation error because brace initialization does not allow this narrowing conversion.\n\nRemember:\n• Use a type that matches the information you want to store.\n• Use `double` when decimal values are needed.\n• Use `static_cast` when an explicit conversion is intended.\n• Prefer braces when you want the compiler to catch narrowing conversions.',
        comparisonTable: {
          headers: ['Code', 'Result'],
          rows: [
            ['double x = 10;', 'Valid'],
            ['int x = 10.5;', 'Valid conversion; fractional part discarded'],
            ['int x{10};', 'Valid'],
            ['int x{10.5};', 'Compilation error: narrowing'],
            ["char grade{'A'};", 'Valid'],
            ['bool passed{true};', 'Valid']
          ]
        },
        codeBlocks: [
          {
            caption: '11.2 Valid Initialization (Page 24)',
            code: 'int count = 10;\n\ndouble price = 50;\n\nchar grade = \'A\';\n\nbool passed = true;',
            explanation:
              'These declarations are valid. The integer value 50 can be converted to double, producing 50.0.'
          },
          {
            caption: '11.4 Explicit Conversion with static_cast (Page 25)',
            code: 'double price = 89.75;\n\nint wholePrice = static_cast<int>(price);',
            explanation:
              'The decimal part is discarded. The value stored in wholePrice is 89.'
          },
          {
            caption: '11.5 Safer Alternatives to Narrowing Brace Initialization (Page 25)',
            code: 'double number{8.9};\n\nint number = static_cast<int>(8.9); // Explicitly converts to 8',
            explanation:
              'Either use double to preserve the decimal, or use static_cast<int> when truncation is intended.'
          }
        ]
      },
      {
        id: 'practical-array-calculations',
        title: '12. Practical Example – Variables Used in Array Calculations',
        content:
          'Before learning arrays in detail, it is useful to understand the variables commonly used when processing them. Suppose a student has marks in five subjects. We need variables for: Array size (number of elements), Index (position of current element), Sum (total of all elements), and Average (sum divided by number of elements).\n\n12.1 Dry run\nThe array contains: `80, 75, 90, 85, 70`. Initially: `index = 0`, `sum = 0`.\nAfter the fifth iteration: `index` becomes `5`. The condition `index < size` becomes `5 < 5`, which is false. The loop stops. `sum` is `400`. `average` is `400.0 / 5`, which is `80.0`.\n\nWhy is const used for array size?\nThe number of elements should remain fixed while the program uses the array: `const int size = 5;`. This makes the intention clear and prevents accidental changes to the size variable.',
        codeBlocks: [
          {
            caption: 'Complete C++ program: Array Sum & Average (Pages 26–29)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    const int size = 5;\n\n    int marks[size]{80, 75, 90, 85, 70};\n\n    int index = 0;\n    int sum = 0;\n\n    while (index < size) {\n        sum = sum + marks[index];\n        index = index + 1;\n    }\n\n    double average = static_cast<double>(sum) / size;\n\n    cout << "Sum: " << sum << \'\\n\';\n    cout << "Average: " << average;\n\n    return 0;\n}',
            expectedOutput: 'Sum: 400\nAverage: 80',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows standard library names to be used directly. Line 4: Starts the main function. Line 5: Declares a constant integer size and initializes it to 5. The keyword const means its value cannot be changed after initialization. Line 7: Declares an integer array named marks with five values. Line 9: Declares index and initializes it to 0. The first array position is numbered zero. Line 10: Declares sum and initializes it to zero because no marks have been added yet. Line 12: Checks whether the current index is less than the array size. Line 13: Adds the current array element to sum. Line 14: Increases the index by one to move to the next element. Line 15: Ends the loop body. The condition is checked again. Line 17: Converts sum to double before division so the average can contain a decimal part. Lines 19–20: Print the sum and average. Line 22: Ends the program.'
          }
        ],
        dryRunTable: {
          headers: ['Iteration', 'Index', 'Current value', 'Sum after addition'],
          rows: [
            ['1', '0', '80', '80'],
            ['2', '1', '75', '155'],
            ['3', '2', '90', '245'],
            ['4', '3', '85', '330'],
            ['5', '4', '70', '400']
          ]
        }
      },
      {
        id: 'types-of-programming-errors',
        title: '13. Types of Programming Errors',
        content:
          'Recognizing whether an issue is a compiler error, runtime error, or logical error helps diagnose variable and initialization mistakes effectively. See all 5 detailed Wrong/Correct examples in Common Mistakes.',
        comparisonTable: {
          headers: ['Error type', 'Meaning', 'Example'],
          rows: [
            ['Compiler error', 'Code violates C++ syntax or language rules', 'int age{8.9};'],
            [
              'Runtime error',
              'A problem occurs while the program is running',
              'Accessing an array outside its valid range can cause undefined behavior'
            ],
            [
              'Logical error',
              'Program runs but produces an incorrect result',
              'Calculating average using the wrong formula'
            ]
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Mistake 1: Using a variable before declaration',
        problem:
          'Wrong:\n#include <iostream>\nusing namespace std;\nint main() { cout << age; int age = 20; return 0; }\nWhy is it wrong? The variable age is used before it has been declared in the current scope.',
        correction:
          'Correct:\n#include <iostream>\nusing namespace std;\nint main() { int age = 20; cout << age; return 0; } // Output: 20'
      },
      {
        mistake: 'Mistake 2: Confusing = with ==',
        problem:
          'Wrong when checking equality:\nint marks = 80; if (marks = 50) { cout << "Marks condition is true"; }\nWhy is it wrong? = is the assignment operator; == is the equality comparison operator. The statement marks = 50 changes the value of marks to 50. The resulting value is nonzero, so the condition evaluates as true.',
        correction:
          'Correct:\nint marks = 80; if (marks == 50) { cout << "Marks are 50"; }'
      },
      {
        mistake: 'Mistake 3: Type mismatch',
        problem:
          'Problematic initialization:\nint average{85.5};\nWhy is it wrong? The value 85.5 is a decimal value. Brace initialization prevents this narrowing conversion to int.',
        correction: 'Correct:\ndouble average{85.5};'
      },
      {
        mistake: 'Mistake 4: Using an uninitialized variable',
        problem:
          'Wrong:\nint total; total = total + 10;\nWhy is it wrong? The program reads total before giving it a known value.',
        correction: 'Correct:\nint total{0}; total = total + 10;'
      },
      {
        mistake: 'Mistake 5: Declaring a variable without a meaningful name',
        problem:
          'Less readable:\nint x = 85; int y = 90;\nWhy is it wrong? Generic single-letter names hide what the variables represent.',
        correction:
          'Better:\nint mathsMarks = 85; int scienceMarks = 90;'
      }
    ],
    dsaConnection: {
      explanation:
        'Declaration and initialization are basic skills used throughout Data Structures and Algorithms. Before working with arrays, linked lists, stacks or queues, we must create variables to store values and track positions.\n\n• 14.1 Arrays: An array stores multiple values of the same type: int numbers[5]{10, 20, 30, 40, 50}; int index{0};. Here, numbers stores five integers, index stores the current position, and the first array element is at index 0.\n• 14.2 Linked lists: A linked list contains elements called nodes. Each node stores data and a link to another node. A pointer variable can store the address of a node: int value{25}; int* current = nullptr;. nullptr means the pointer currently points to no object. A pointer should be initialized before it is used.\n• 14.3 Stacks: A stack follows the Last In, First Out (LIFO) principle. A simple stack implementation may use a variable to track the top position: int top{-1};. Here, -1 represents that the stack is initially empty in this particular array-based implementation.\n• 14.4 Queues: A queue follows the First In, First Out (FIFO) principle. A simple array-based queue may use variables such as: int front{0}; int rear{-1};. These variables help track the positions used for removing and inserting elements in a basic implementation.\n\nKey idea:\nData structures rely on correctly declared and initialized variables. An incorrect initial value can cause an algorithm to behave incorrectly.',
      codeExample:
        '// 14.1 Arrays\nint numbers[5]{10, 20, 30, 40, 50};\nint index{0};\n\n// 14.2 Linked lists\nint value{25};\nint* current = nullptr;\n\n// 14.3 Stacks (LIFO)\nint top{-1};\n\n// 14.4 Queues (FIFO)\nint front{0};\nint rear{-1};',
      structureUsage: [
        { structure: 'Array', usage: 'Example variable: index — Tracks an element\'s position' },
        { structure: 'Linked list', usage: 'Example variable: current — Points to the current node' },
        { structure: 'Stack', usage: 'Example variable: top — Tracks the top element' },
        { structure: 'Queue', usage: 'Example variable: front, rear — Tracks removal and insertion positions' }
      ]
    },
    practiceQuestions: [
      {
        id: 'F02-A1',
        type: 'conceptual',
        question: '1. What is a variable? Why do we need variables in a program?',
        correctAnswer:
          'A variable is a named storage location used to hold a value. Variables allow programs to store, process and update information.',
        explanation:
          'What is a variable? A variable is a named storage location used to hold a value. Variables allow programs to store, process and update information.'
      },
      {
        id: 'F02-A2',
        type: 'conceptual',
        question: '2. What is the difference between declaration and initialization?',
        correctAnswer:
          'Declaration introduces a variable and specifies its type. Initialization gives the variable its first value when it is created. Example: int age; (Declaration), int marks{80}; (Declaration and initialization).',
        explanation:
          'Declaration vs initialization: Declaration introduces a variable and specifies its type. Initialization gives the variable its first value when it is created. Example: int age; (Declaration), int marks{80}; (Declaration and initialization).'
      },
      {
        id: 'F02-A3',
        type: 'conceptual',
        question: '3. Explain the difference between initialization and assignment with an example.',
        correctAnswer:
          'Initialization provides the first value when a variable is created. Assignment updates the value of an already existing variable: int age{20}; (Initialization), age = 21; (Assignment).',
        explanation:
          'Initialization vs assignment: Initialization provides the first value when a variable is created. Assignment updates the value of an already existing variable: int age{20}; (Initialization), age = 21; (Assignment).'
      },
      {
        id: 'F02-A4',
        type: 'conceptual',
        question: '4. What are copy initialization, direct initialization and brace initialization?',
        correctAnswer: 'Copy: int x = 10; | Direct: int x(10); | Brace: int x{10};',
        explanation:
          'Three initialization methods: Copy: int x = 10; | Direct: int x(10); | Brace: int x{10};'
      },
      {
        id: 'F02-A5',
        type: 'conceptual',
        question: '5. Why should an ordinary local variable be initialized before it is used?',
        correctAnswer:
          'Ordinary local variables are not automatically initialized to zero. Reading an uninitialized local variable can result in undefined behavior. Initialization ensures that the program starts with a known value.',
        explanation:
          'Why initialize local variables? Ordinary local variables are not automatically initialized to zero. Reading an uninitialized local variable can result in undefined behavior. Initialization ensures that the program starts with a known value.'
      },
      {
        id: 'F02-B1',
        type: 'predict_output',
        question: 'B. Predict the output — Question 1: What is the output?',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() { int number = 10; number = number + 5; number = number * 2; cout << number; return 0; }',
        correctAnswer: '30',
        explanation: 'Output: 30 — Initial value = 10; 10 + 5 = 15; 15 * 2 = 30.'
      },
      {
        id: 'F02-B2',
        type: 'predict_output',
        question: 'B. Predict the output — Question 2: What is the output?',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() { int a = 10, b = 20; int temp = a; a = b; b = temp; cout << a << " " << b; return 0; }',
        correctAnswer: '20 10',
        explanation:
          'Output: 20 10 — The two values are swapped using a temporary variable:\nStep: Initial -> a=10, b=20, temp=—\nStep: temp = a -> a=10, b=20, temp=10\nStep: a = b -> a=20, b=20, temp=10\nStep: b = temp -> a=20, b=10, temp=10'
      },
      {
        id: 'F02-B3',
        type: 'predict_output',
        question: 'B. Predict the output — Question 3: What is the output?',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() { double price = 25; int quantity{3}; double total = price * quantity; cout << total; return 0; }',
        correctAnswer: '75',
        explanation:
          'Output: 75 — price is initialized to 25.0, quantity is initialized to 3, total = 25.0 * 3. The result is 75.0, which is displayed as 75 by the default output formatting.'
      },
      {
        id: 'F02-C1',
        type: 'find_error',
        question: 'C. Find and correct the error — Question 1: Identify the error and rewrite the code correctly.',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() { cout << age; int age = 20; return 0; }',
        correctAnswer:
          '#include <iostream>\nusing namespace std;\nint main() { int age = 20; cout << age; return 0; } // Output: 20',
        explanation:
          'Problem: age is used before its declaration. Correct code:\n#include <iostream>\nusing namespace std;\nint main() { int age = 20; cout << age; return 0; } // Output: 20'
      },
      {
        id: 'F02-C2',
        type: 'find_error',
        question:
          'C. Find and correct the error — Question 2: Identify the error and correct the data type or initialization.',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() { int average{85.5}; cout << average; return 0; }',
        correctAnswer:
          '#include <iostream>\nusing namespace std;\nint main() { double average{85.5}; cout << average; return 0; } // Output: 85.5',
        explanation:
          'Problem: Brace initialization does not allow the narrowing conversion from 85.5 to int. Correct code:\n#include <iostream>\nusing namespace std;\nint main() { double average{85.5}; cout << average; return 0; } // Output: 85.5'
      },
      {
        id: 'F02-D1',
        type: 'coding',
        question:
          "D. Beginner coding exercises — Exercise 1: Student details — Write a C++ program that: Declares a student's age, percentage, and grade; Initializes all three variables; Prints all the details.",
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    int age{19}; double percentage{87.5}; char grade{\'A\'};\n    cout << "Age: " << age << \'\\n\' << "Percentage: " << percentage << \'\\n\' << "Grade: " << grade;\n    return 0;\n}',
        correctAnswer: 'Age: 19\nPercentage: 87.5\nGrade: A',
        explanation:
          'Output:\nAge: 19\nPercentage: 87.5\nGrade: A\n\nExplanation: age stores a whole number, percentage stores a decimal value, grade stores a single character, and all three variables are initialized using braces.'
      },
      {
        id: 'F02-D2',
        type: 'coding',
        question:
          'D. Beginner coding exercises — Exercise 2: Sum and average — Write a C++ program that: Declares three integer variables for three subject marks; Initializes them with values; Calculates their total; Calculates their average using double; Prints the total and average.',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    int subject1{80}, subject2{90}, subject3{85};\n    int total = subject1 + subject2 + subject3;\n    double average = static_cast<double>(total) / 3;\n    cout << "Total: " << total << \'\\n\' << "Average: " << average;\n    return 0;\n}',
        correctAnswer: 'Total: 255\nAverage: 85',
        explanation:
          'Output:\nTotal: 255\nAverage: 85\n\nExplanation: Three integer variables store the subject marks, total stores the sum, static_cast<double>(total) converts the total to double so division produces a decimal-capable result, and the program prints both.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Variable', remember: 'Named storage location' },
        { term: 'Declaration', remember: 'Introduces a variable and its type' },
        { term: 'Initialization', remember: 'Gives a variable its first value at creation' },
        { term: 'Assignment', remember: "Updates an existing variable's value" },
        { term: 'Identifier', remember: 'Name used to identify a variable' },
        { term: 'Data type', remember: 'Specifies the kind of value a variable stores' },
        { term: 'Type conversion', remember: 'Converts a value from one type to another' },
        { term: 'Narrowing', remember: 'Conversion that may lose information' },
        { term: 'Undefined behavior', remember: 'Program behavior not defined by the C++ language' },
        { term: 'int age;', remember: 'Syntax summary: // Declaration' },
        { term: 'int marks{85};', remember: 'Syntax summary: // Initialization' },
        { term: 'int a = 10;', remember: 'Syntax summary: // Copy initialization' },
        { term: 'int b(20);', remember: 'Syntax summary: // Direct initialization' },
        { term: 'int c{30};', remember: 'Syntax summary: // Brace initialization' },
        { term: 'age = 20;', remember: 'Syntax summary: // Assignment' },
        { term: 'int x, y, z; / int p{10}, q{20};', remember: 'Syntax summary: // Multiple declarations / initializations' },
        {
          term: 'const int size{5}; / int value = static_cast<int>(8.9);',
          remember: 'Syntax summary: // Constant variable / Explicit type conversion'
        }
      ],
      rules: [
        '1. Declare a variable before using it.',
        '2. Every variable has a data type.',
        '3. Initialize ordinary local variables before reading their values.',
        '4. Use = for assignment.',
        '5. Use == when checking equality.',
        '6. C++ variable names are case-sensitive.',
        '7. Brace initialization prevents narrowing conversions.',
        '8. Use double when decimal values are important.',
        '9. Use meaningful variable names.',
        '10. Use const when a value should not change after initialization.',
        'Final takeaway: Declaration tells C++ what a variable is. Initialization gives it its first value. Assignment changes its value later. These three concepts form the foundation for writing C++ programs and implementing DSA algorithms.'
      ]
    },
    furtherLearning: {
      nextTopic: 'Fundamental data types, ranges and conversions. Then continue with: 1. Operators and expressions',
      nextTopicId: 'F03',
      references: [
        {
          title: 'GeeksforGeeks – Variable Initialization in C++',
          url: 'https://www.geeksforgeeks.org/cpp/variable-initialization-in-c/'
        },
        {
          title: 'W3Schools – C++ Variables',
          url: 'https://www.w3schools.com/cpp/cpp_variables.asp'
        },
        {
          title: 'Cplusplus.com – Variables and Types',
          url: 'https://cplusplus.com/doc/tutorial/variables/'
        },
        {
          title: 'Microsoft Learn – Declarations and Definitions in C++',
          url: 'https://learn.microsoft.com/en-us/cpp/cpp/declarations-and-definitions-cpp?view=msvc-170'
        },
        {
          title: 'cppreference – Fundamental Types',
          url: 'https://en.cppreference.com/w/cpp/language/types'
        },
        {
          title: 'cppreference – Initialization',
          url: 'https://en.cppreference.com/w/cpp/language/initialization'
        }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F02_Declaration_and_Initialization.pdf',
      filename: 'F02_Declaration_and_Initialization.pdf'
    }
  },

  // =========================================================================
  // F03: Operators and Conditional Statements (Complete 56-Page PDF Content)
  // =========================================================================
  {
    id: 'F03',
    category: 'fundamental',
    moduleId: 'foundations',
    moduleName: 'Programming Foundations',
    title: 'Operators and Conditional Statements',
    subtitle: 'NOTE ID: F03 | Beginner Level | C++17 • SUBJECT: C++ Programming — DSA Foundation',
    language: 'C++ (C++17)',
    level: 'Beginner',
    estimatedStudyTime: '75-90 mins',
    purpose:
      'Master C++ arithmetic, relational, logical, assignment, and increment/decrement operators, operator precedence, conditional statements (if, if-else, else-if ladder, nested if, switch, ternary operator), practical problem solving, common beginner mistakes, and DSA decision checks.',
    keyMotto:
      'Operators perform calculations and comparisons; conditional statements decide which path executes.',
    conceptTags: [
      'operators',
      'arithmetic_operators',
      'integer_division',
      'modulus',
      'relational_operators',
      'logical_operators',
      'short_circuit_evaluation',
      'assignment_operators',
      'increment_decrement',
      'operator_precedence',
      'if_else',
      'else_if_ladder',
      'nested_if',
      'switch',
      'ternary_operator'
    ],
    prerequisiteTags: ['variable', 'data_type', 'constant', 'input_cin', 'output_cout', 'statement'],
    recommendedWhen: [
      'Performing arithmetic, integer division (/), remainder (%), and even/odd checks',
      'Combining boolean conditions with &&, ||, ! and short-circuit evaluation',
      'Tracing pre-increment (++x) vs post-increment (x++) and operator precedence',
      'Using if, if-else, else-if ladders, nested if, switch (with break), and ternary operators'
    ],
    learningObjectives: [
      'Understand what operators are and why they are used.',
      'Identify different types of C++ operators.',
      'Perform arithmetic and comparison operations.',
      'Combine multiple conditions using logical operators.',
      'Understand operator precedence and associativity.',
      'Use increment and decrement operators.',
      'Make decisions using conditional statements.',
      'Write programs using if, if-else, else-if, nested if and switch.',
      'Solve beginner programming problems using conditions.',
      'Understand how operators and conditions are used in DSA.'
    ],
    prerequisites: [
      'Variable: Named storage for a value (int age = 20;)',
      'Data type: Defines the type of data (int, float, char)',
      'Constant: A value that does not change (const int MAX = 100;)',
      'Input: Receiving information (cin >> age;)',
      'Output: Displaying information (cout << age;)',
      'Statement: An instruction in a program (int x = 10;)'
    ],
    introduction: {
      whatIsIt:
        'An operator is a symbol that performs a particular operation on one or more values. The values on which operators work are called operands. For example, in `int result = 10 + 5;`, `10` and `5` are operands, `+` is the operator, and `result` stores the answer, `15`.\n\nConditional statements allow a program to make decisions based on conditions. For example, consider a student examination system:\n• If marks are 40 or above, display Pass.\n• Otherwise, display Fail.\nThe program must check the student\'s marks before deciding what message to display. This decision-making process is performed using conditional statements.',
      whyNeeded: [
        'Perform mathematical calculations.',
        'Compare two values.',
        'Check whether a condition is true or false.',
        'Update variable values.',
        'Make decisions in a program.'
      ],
      analogy:
        'Imagine deciding whether to carry an umbrella:\n• If it is raining, carry an umbrella.\n• Otherwise, do not carry one.\nThis is the basic idea behind conditional statements.'
    },
    sections: [
      {
        id: 'arithmetic-operators',
        title: '4. Arithmetic Operators (+, -, *, /, %)',
        content:
          'Arithmetic operators perform mathematical calculations on numbers. C++ provides five basic arithmetic operators.\n\n4.1 Addition (+): Adds two values.\n4.2 Subtraction (-): Subtracts the second value from the first.\n4.3 Multiplication (*): Multiplies two values.\n4.4 Division (/): Divides one value by another. Important: When both operands are integers, C++ performs integer division and discards the fractional part.\n4.5 Modulus (%): The modulus operator returns the remainder after division. Because `17 = 5 × 3 + 2`, the remainder is `2`.\n\nImportant application: Checking even or odd numbers\n• If a number divided by 2 leaves remainder 0, it is even.\n• Otherwise, it is odd.\n\nRemember!\n• `/` gives the quotient.\n• `%` gives the remainder.\n• Integer division does not round the result.\n• Modulus is commonly used in even/odd checks and digit-related problems.',
        comparisonTable: {
          headers: ['Operator', 'Name', 'Example', 'Result'],
          rows: [
            ['+', 'Addition', '10 + 5', '15'],
            ['-', 'Subtraction', '10 - 5', '5'],
            ['*', 'Multiplication', '10 * 5', '50'],
            ['/', 'Division', '10 / 5', '2'],
            ['%', 'Modulus', '10 % 3', '1']
          ]
        },
        codeBlocks: [
          {
            caption: '4.1 Addition (+) (Pages 3–4)',
            code: 'int a = 10;\nint b = 20;\n\nint sum = a + b;\n\ncout << sum;',
            expectedOutput: '30',
            explanation:
              'Line 1: Creates variable a and stores 10. Line 2: Creates variable b and stores 20. Line 4: Adds both values and stores 30 in sum. Line 6: Displays the result.'
          },
          {
            caption: '4.2 Subtraction (-) (Pages 4–5)',
            code: 'int a = 50;\nint b = 20;\n\nint difference = a - b;\n\ncout << difference;',
            expectedOutput: '30'
          },
          {
            caption: '4.3 Multiplication (*) (Page 5)',
            code: 'int length = 5;\nint width = 4;\n\nint area = length * width;\n\ncout << area;',
            expectedOutput: '20'
          },
          {
            caption: '4.4 Integer Division (Page 6)',
            code: 'int a = 17;\nint b = 5;\n\ncout << a / b;',
            expectedOutput: '3',
            explanation: 'When both operands are integers, C++ performs integer division and discards the fractional part.'
          },
          {
            caption: '4.4 Floating-Point Division (Page 6)',
            code: 'double a = 17;\ndouble b = 5;\n\ncout << a / b;',
            expectedOutput: '3.4',
            explanation: 'With double operands, division keeps the decimal part.'
          },
          {
            caption: '4.5 Modulus (%) (Pages 6–7)',
            code: 'int a = 17;\nint b = 5;\n\ncout << a % b;',
            expectedOutput: '2',
            explanation: 'Because: 17 = 5 × 3 + 2. The remainder is 2.'
          },
          {
            caption: '4.5 Checking Even or Odd Numbers (Pages 7–8)',
            code: 'int number = 14;\n\nif (number % 2 == 0)\n    cout << "Even";\nelse\n    cout << "Odd";',
            expectedOutput: 'Even'
          }
        ]
      },
      {
        id: 'relational-operators',
        title: '5. Relational Operators',
        content:
          'Relational operators compare two values. They return a Boolean result:\n• `true` – condition is satisfied.\n• `false` – condition is not satisfied.\n\nIn normal C++ stream output, Boolean values are displayed as `1` for `true` and `0` for `false` unless `boolalpha` is used.',
        comparisonTable: {
          headers: ['Operator', 'Meaning', 'Example', 'Result'],
          rows: [
            ['==', 'Equal to', '10 == 10', 'true'],
            ['!=', 'Not equal to', '10 != 5', 'true'],
            ['>', 'Greater than', '10 > 5', 'true'],
            ['<', 'Less than', '5 < 10', 'true'],
            ['>=', 'Greater than or equal to', '10 >= 10', 'true'],
            ['<=', 'Less than or equal to', '5 <= 10', 'true']
          ]
        },
        codeBlocks: [
          {
            caption: 'Example 1: Comparing two numbers (Pages 8–9)',
            code: 'int a = 20;\nint b = 10;\n\ncout << (a > b);',
            expectedOutput: '1',
            explanation:
              'In normal C++ stream output, Boolean values are displayed as 1 for true and 0 for false unless boolalpha is used.'
          },
          {
            caption: 'Example 2: Comparing student marks (Pages 9–10)',
            code: 'int marks = 75;\n\nif (marks >= 40)\n    cout << "Pass";\nelse\n    cout << "Fail";',
            expectedOutput: 'Pass',
            explanation: 'The program checks whether 75 is greater than or equal to 40. Since the condition is true, Pass is displayed.'
          }
        ]
      },
      {
        id: 'logical-operators',
        title: '6. Logical Operators (&&, ||, !)',
        content:
          'Logical operators combine multiple conditions or reverse a condition. There are three main logical operators.\n\n6.1 Logical AND (&&)\nBoth conditions must be true. Example: A student can attend an examination if:\n• Attendance is at least 75%.\n• Examination fee is paid.\n\n6.2 Logical OR (||)\nAt least one condition must be true. Example: A student receives a scholarship if they satisfy either of two eligibility conditions.\n\n6.3 Logical NOT (!)\nReverses a Boolean condition.',
        comparisonTable: {
          headers: ['Operator', 'Name', 'Meaning'],
          rows: [
            ['&&', 'Logical AND', 'True when both conditions are true'],
            ['||', 'Logical OR', 'True when at least one condition is true'],
            ['!', 'Logical NOT', 'Reverses the condition']
          ]
        },
        codeBlocks: [
          {
            caption: '6.1 Logical AND (&&) (Pages 10–11)',
            code: 'int attendance = 85;\nbool feePaid = true;\n\nif (attendance >= 75 && feePaid)\n    cout << "Eligible";\nelse\n    cout << "Not Eligible";',
            expectedOutput: 'Eligible'
          },
          {
            caption: '6.2 Logical OR (||) (Pages 11–12)',
            code: 'int marks = 90;\nbool sportsQuota = false;\n\nif (marks >= 85 || sportsQuota)\n    cout << "Scholarship Eligible";\nelse\n    cout << "Not Eligible";',
            expectedOutput: 'Scholarship Eligible'
          },
          {
            caption: '6.3 Logical NOT (!) (Page 12)',
            code: 'bool isRaining = false;\n\nif (!isRaining)\n    cout << "Go outside";\nelse\n    cout << "Stay inside";',
            expectedOutput: 'Go outside'
          }
        ]
      },
      {
        id: 'truth-tables-and-short-circuit',
        title: '6.4 Truth Tables & Short-Circuit Evaluation',
        content:
          'For NOT (`!`):\n• When `A` is `True`, `!A` is `False`.\n• When `A` is `False`, `!A` is `True`.\n\nImportant: Short-circuit evaluation\n• In `A && B`, if `A` is false, `B` is not evaluated.\n• In `A || B`, if `A` is true, `B` is not evaluated.\nThis is useful when the second condition should only be evaluated after the first condition succeeds.',
        comparisonTable: {
          headers: ['A', 'B', 'A && B', 'A || B'],
          rows: [
            ['True', 'True', 'True', 'True'],
            ['True', 'False', 'False', 'True'],
            ['False', 'True', 'False', 'True'],
            ['False', 'False', 'False', 'False']
          ]
        }
      },
      {
        id: 'assignment-operators',
        title: '7. Assignment Operators',
        content:
          'Assignment operators assign or update values stored in variables.\n\nExecution trace of the example:\n1. Initially, `x = 10`.\n2. `x += 5` makes `x = 15`.\n3. `x *= 2` makes `x = 30`.',
        comparisonTable: {
          headers: ['Operator', 'Example', 'Equivalent expression'],
          rows: [
            ['=', 'x = 10', 'Assign 10 to x'],
            ['+=', 'x += 5', 'x = x + 5'],
            ['-=', 'x -= 5', 'x = x - 5'],
            ['*=', 'x *= 2', 'x = x * 2'],
            ['/=', 'x /= 2', 'x = x / 2'],
            ['%=', 'x %= 3', 'x = x % 3']
          ]
        },
        codeBlocks: [
          {
            caption: 'Compound Assignment Example (Pages 13–14)',
            code: 'int x = 10;\n\nx += 5;\ncout << x << endl;\n\nx *= 2;\ncout << x;',
            expectedOutput: '15\n30',
            explanation: '1. Initially, x = 10. 2. x += 5 makes x = 15. 3. x *= 2 makes x = 30.'
          }
        ]
      },
      {
        id: 'increment-decrement-operators',
        title: '8. Increment and Decrement Operators (++ and --)',
        content:
          'These operators increase or decrease a variable by one:\n• `++` : Increase by 1\n• `--` : Decrease by 1\n\nThere are two forms:\n8.1 Pre-increment (`++x`): The variable is increased first, then its value is used.\n8.2 Post-increment (`x++`): The current value is used first, then the variable is increased.\n8.3 Pre-decrement (`--x`): The variable is decreased first, then its value is used.\n8.4 Post-decrement (`x--`): The current value is used first, then the variable is decreased.',
        comparisonTable: {
          headers: ['Expression', 'Initial value', 'Printed value', 'Final value'],
          rows: [
            ['++x', '5', '6', '6'],
            ['x++', '5', '5', '6'],
            ['--x', '5', '4', '4'],
            ['x--', '5', '5', '4']
          ]
        },
        codeBlocks: [
          {
            caption: '8.1 Pre-increment (++x) (Page 15)',
            code: 'int x = 5;\n\ncout << ++x;',
            expectedOutput: '6'
          },
          {
            caption: '8.2 Post-increment (x++) (Pages 15–16)',
            code: 'int x = 5;\n\ncout << x++;\ncout << endl;\ncout << x;',
            expectedOutput: '5\n6'
          },
          {
            caption: '8.3 Pre-decrement (--x) (Page 16)',
            code: 'int x = 5;\n\ncout << --x;',
            expectedOutput: '4'
          },
          {
            caption: '8.4 Post-decrement (x--) (Pages 16–17)',
            code: 'int x = 5;\n\ncout << x-- << endl;\ncout << x;',
            expectedOutput: '5\n4'
          },
          {
            caption: 'Dry Run Example (Page 17)',
            code: 'int x = 4;\n\ncout << x++;\ncout << x;\ncout << ++x;',
            expectedOutput: '456',
            explanation: 'x++ prints 4 (x becomes 5), x prints 5, ++x increments x to 6 and prints 6.'
          }
        ],
        dryRunTable: {
          headers: ['Step', 'Statement', 'Value printed', 'Current x'],
          rows: [
            ['1', 'int x = 4', '—', '4'],
            ['2', 'x++', '4', '5'],
            ['3', 'x', '5', '5'],
            ['4', '++x', '6', '6']
          ]
        }
      },
      {
        id: 'operator-precedence',
        title: '9. Operator Precedence',
        content:
          'Operator precedence determines which operation is performed first when an expression contains multiple operators.\n\nIn `int result = 10 + 5 * 2;`, multiplication is performed before addition. Therefore: 10 + 5 × 2 = 10 + 10 = 20.\n\nRole of parentheses: Parentheses can change the normal evaluation order.\n\nImportant:\nUse parentheses whenever an expression becomes difficult to understand.',
        comparisonTable: {
          headers: ['Priority', 'Operators'],
          rows: [
            ['Higher', 'Postfix ++, --'],
            ['', 'Prefix ++, --, !'],
            ['', '*, /, %'],
            ['', '+, -'],
            ['', '<, <=, >, >='],
            ['', '==, !='],
            ['', '&&'],
            ['', '||'],
            ['', '?:'],
            ['Lower', '=, +=, -=, etc.']
          ]
        },
        codeBlocks: [
          {
            caption: 'Multiplication Before Addition (Page 18)',
            code: 'int result = 10 + 5 * 2;',
            expectedOutput: '20',
            explanation: 'Multiplication is performed before addition. Therefore: 10 + 5 × 2 = 10 + 10 = 20.'
          },
          {
            caption: 'Role of Parentheses (Page 19)',
            code: 'int a = 10 + 5 * 2;\nint b = (10 + 5) * 2;\n\ncout << a << endl;\ncout << b;',
            expectedOutput: '20\n30'
          }
        ]
      },
      {
        id: 'if-and-if-else',
        title: '10. Conditional Statements: if and if-else',
        content:
          'Conditional statements control the flow of program execution. C++ provides:\n1. `if` statement\n2. `if-else` statement\n3. `else-if` ladder\n4. Nested `if` statement\n5. `switch` statement\n6. Conditional (ternary) operator\n\n10.1 if statement\nThe `if` statement executes a block of code only when the given condition is true.\nFlow: Start → Check condition [True: Execute if block → Continue | False: Skip if block → Continue]\n\n10.2 if-else statement\nThe `if-else` statement is used when there are two possible outcomes. If the condition is true, the `if` block executes. Otherwise, the `else` block executes.',
        codeBlocks: [
          {
            caption: '10.1 if Statement Syntax (Page 20)',
            code: 'if (condition) {\n\n    // Statements\n\n}'
          },
          {
            caption: '10.1 Example: Check voting eligibility (Pages 20–21)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 20;\n\n    if (age >= 18) {\n        cout << "Eligible to vote";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Eligible to vote',
            explanation:
              'Line 1: Includes the input/output library. Line 2: Allows us to use standard library names without writing std::. Line 4: Program execution begins. Line 5: Stores age as 20. Line 7: Checks whether age is at least 18. Line 8: Displays the message because the condition is true. Line 11: Ends the program successfully.'
          },
          {
            caption: '10.2 if-else Statement Syntax (Page 22)',
            code: 'if (condition) {\n\n    // True block\n\n}\nelse {\n\n    // False block\n\n}'
          },
          {
            caption: '10.2 Example: Pass or fail (Pages 22–23)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks = 35;\n\n    if (marks >= 40) {\n        cout << "Pass";\n    }\n    else {\n        cout << "Fail";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Fail',
            explanation:
              'Line 5: Marks are stored as 35. Line 7: Checks whether marks are at least 40. The condition is false. The if block is skipped. The else block executes and prints Fail.'
          }
        ]
      },
      {
        id: 'else-if-ladder',
        title: '10.3 else-if Ladder',
        content:
          'The `else-if` ladder is used when a program needs to select one option from multiple conditions.\nThe conditions are checked from top to bottom. Once one condition becomes true, its block executes and the remaining branches are skipped.\n\nImportant:\nArrange conditions carefully. For example, if `marks >= 40` is checked first, then a student with `90` marks will also match it, and the later higher-grade conditions will never execute.',
        codeBlocks: [
          {
            caption: 'else-if Ladder Syntax (Page 24)',
            code: 'if (condition1) {\n    // Block 1\n}\nelse if (condition2) {\n    // Block 2\n}\nelse if (condition3) {\n    // Block 3\n}\nelse {\n    // Default block\n}'
          },
          {
            caption: 'Example: Student grading system (Pages 24–27)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks = 76;\n\n    if (marks >= 90) {\n        cout << "Grade A";\n    }\n    else if (marks >= 75) {\n        cout << "Grade B";\n    }\n    else if (marks >= 60) {\n        cout << "Grade C";\n    }\n    else if (marks >= 40) {\n        cout << "Grade D";\n    }\n    else {\n        cout << "Fail";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Grade B'
          }
        ],
        dryRunTable: {
          headers: ['Condition', 'Evaluation', 'Action'],
          rows: [
            ['marks >= 90', '76 >= 90 → False', 'Continue'],
            ['marks >= 75', '76 >= 75 → True', 'Print Grade B'],
            ['marks >= 60', 'Not checked', 'Skipped'],
            ['marks >= 40', 'Not checked', 'Skipped'],
            ['else', 'Not checked', 'Skipped']
          ]
        }
      },
      {
        id: 'nested-if',
        title: '10.4 Nested if Statement',
        content:
          'A nested `if` is an `if` statement written inside another `if` or `else` block. It is useful when a second decision depends on the result of the first decision.\n\nExecution of Entry Verification:\n1. The program checks whether `age` is at least `18`.\n2. Since `age` is `20`, the outer condition is true.\n3. It enters the outer `if` block.\n4. It checks whether the person has an ID.\n5. Since `hasID` is true, `Entry Allowed` is printed.',
        codeBlocks: [
          {
            caption: 'Nested if Syntax (Page 27)',
            code: 'if (condition1) {\n\n    if (condition2) {\n\n        // Statements\n\n    }\n\n}'
          },
          {
            caption: 'Example: Entry verification (Pages 27–30)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 20;\n    bool hasID = true;\n\n    if (age >= 18) {\n        if (hasID) {\n            cout << "Entry Allowed";\n        }\n        else {\n            cout << "ID Required";\n        }\n    }\n    else {\n        cout << "Not Eligible";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Entry Allowed',
            explanation:
              '1. Checks whether age >= 18. 2. Since age is 20, the outer condition is true. 3. Enters outer if block. 4. Checks hasID. 5. Since hasID is true, Entry Allowed is printed.'
          }
        ]
      },
      {
        id: 'switch-statement',
        title: '10.5 switch Statement',
        content:
          'The `switch` statement is used to select one option from several fixed choices based on the value of an expression. It is commonly used in menu-driven programs.\n\nCareful! Missing break\nIf `break` is omitted, execution can continue into the statements of subsequent cases. This behaviour is called fall-through. Always use `break` when you want only the matching case to execute.',
        comparisonTable: {
          headers: ['Component', 'Purpose'],
          rows: [
            ['switch', 'Starts the selection structure'],
            ['case', 'Defines a possible matching value'],
            ['break', 'Exits the switch'],
            ['default', 'Runs when no case matches']
          ]
        },
        codeBlocks: [
          {
            caption: 'switch Statement Syntax (Pages 30–31)',
            code: 'switch (expression) {\n\n    case value1:\n        // Statements\n        break;\n\n    case value2:\n        // Statements\n        break;\n\n    default:\n        // Default statements\n}'
          },
          {
            caption: 'Example: Simple menu selection (Pages 31–33)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int choice = 2;\n\n    switch (choice) {\n        case 1:\n            cout << "View Profile";\n            break;\n        case 2:\n            cout << "Practice Problems";\n            break;\n        case 3:\n            cout << "View Progress";\n            break;\n        default:\n            cout << "Invalid Choice";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Practice Problems',
            explanation:
              'choice stores 2. Case 1 does not match. Case 2 matches. Practice Problems is displayed. break exits the switch. Default is skipped.'
          }
        ]
      },
      {
        id: 'if-else-vs-switch',
        title: '10.5 Comparison: if-else vs switch',
        content: 'Choose `if-else` for general conditions, ranges, and logical operators, and `switch` for fixed menu or constant choices.',
        comparisonTable: {
          headers: ['if-else', 'switch'],
          rows: [
            ['Checks conditions', 'Matches expression against case values'],
            ['Supports ranges', 'Uses fixed case values'],
            ['Supports logical operators', 'Does not directly support arbitrary logical conditions in case labels'],
            ['Useful for complex decisions', 'Useful for menu choices']
          ]
        }
      },
      {
        id: 'ternary-operator',
        title: '10.6 Conditional Operator (Ternary Operator ?:)',
        content:
          'The conditional operator is a shorthand way of writing a simple `if-else` expression. It uses three operands, so it is called the ternary operator.\n\nSyntax:\n`condition ? expression1 : expression2;`\n• If `condition` is true, `expression1` is selected.\n• If `condition` is false, `expression2` is selected.',
        comparisonTable: {
          headers: ['if-else', 'Ternary'],
          rows: [
            ['Uses multiple statements', 'Compact expression'],
            ['Suitable for complex logic', 'Suitable for simple choices'],
            ['Can execute multiple instructions', 'Selects one of two expressions']
          ]
        },
        codeBlocks: [
          {
            caption: 'Example: Check pass or fail using ternary operator (Pages 34–35)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks = 55;\n\n    string result = (marks >= 40) ? "Pass" : "Fail";\n\n    cout << result;\n\n    return 0;\n}',
            expectedOutput: 'Pass',
            explanation:
              'Marks is 55. The condition checks whether marks are at least 40. Since it is true, "Pass" is selected and stored in result, then displayed.'
          }
        ]
      },
      {
        id: 'practical-programming-examples',
        title: '11. Practical Programming Examples',
        content:
          'These examples combine operators and conditional statements:\n• Example 1: Even or odd — Logic: A number is even when its remainder after division by 2 is zero.\n• Example 2: Largest of three numbers — Logic: Compare the first number with the other two. If it is greater than or equal to both, it is the largest. Otherwise, check the second number. If neither is largest, the third number is largest.\n• Example 3: Pass or fail.\n• Example 4: Menu-driven calculator.',
        codeBlocks: [
          {
            caption: 'Example 1: Even or odd (Pages 35–37)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int number;\n\n    cout << "Enter a number: ";\n    cin >> number;\n\n    if (number % 2 == 0) {\n        cout << "Even Number";\n    }\n    else {\n        cout << "Odd Number";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Enter a number: 17\nOdd Number'
          },
          {
            caption: 'Example 2: Largest of three numbers (Pages 37–39)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n\n    cout << "Enter three numbers: ";\n    cin >> a >> b >> c;\n\n    if (a >= b && a >= c) {\n        cout << "Largest: " << a;\n    }\n    else if (b >= a && b >= c) {\n        cout << "Largest: " << b;\n    }\n    else {\n        cout << "Largest: " << c;\n    }\n\n    return 0;\n}',
            expectedOutput: 'Enter three numbers: 12 27 19\nLargest: 27'
          },
          {
            caption: 'Example 3: Pass or fail (Pages 39–40)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks;\n\n    cout << "Enter marks: ";\n    cin >> marks;\n\n    if (marks >= 40) {\n        cout << "Pass";\n    }\n    else {\n        cout << "Fail";\n    }\n\n    return 0;\n}',
            expectedOutput: 'Enter marks: 39\nFail'
          },
          {
            caption: 'Example 4: Menu-driven calculator (Pages 41–43)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 20, b = 5;\n    int choice;\n\n    cout << "1. Addition\\n";\n    cout << "2. Subtraction\\n";\n    cout << "3. Multiplication\\n";\n    cout << "4. Division\\n";\n    cout << "Enter choice: ";\n    cin >> choice;\n\n    switch (choice) {\n        case 1: cout << a + b; break;\n        case 2: cout << a - b; break;\n        case 3: cout << a * b; break;\n        case 4: cout << a / b; break;\n        default: cout << "Invalid Choice";\n    }\n\n    return 0;\n}',
            expectedOutput: '1. Addition\n2. Subtraction\n3. Multiplication\n4. Division\nEnter choice: 3\n100'
          }
        ]
      },
      {
        id: 'types-of-programming-errors',
        title: '13. Types of Programming Errors',
        content:
          'Understanding compiler, runtime, and logical errors helps you debug operator and conditional statement mistakes. See all 6 Wrong/Correct comparisons in the Common Mistakes section.',
        comparisonTable: {
          headers: ['Error', 'Meaning'],
          rows: [
            ['Compiler error', 'Code violates C++ syntax or language rules'],
            ['Runtime error', 'Problem occurs during program execution'],
            ['Logical error', 'Program runs but produces an incorrect result']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: 'Mistake 1: Using = instead of ==',
        problem:
          'Wrong:\nif (marks = 40) { cout << "Pass"; }\nExplanation: = assigns a value; == compares two values. The wrong code changes the value of marks instead of checking equality.',
        correction: 'Correct:\nif (marks == 40) { cout << "Exactly 40"; }'
      },
      {
        mistake: 'Mistake 2: Using incorrect logical operators',
        problem:
          'Wrong:\nif (age >= 18 & hasID) { cout << "Allowed"; }\nExplanation: Use && for logical AND. A single & is a bitwise operator and behaves differently.',
        correction: 'Correct:\nif (age >= 18 && hasID) { cout << "Allowed"; }'
      },
      {
        mistake: 'Mistake 3: Missing break in switch',
        problem:
          'Wrong:\nswitch (choice) { case 1: cout << "One"; case 2: cout << "Two"; }\nExplanation: Without break, execution can fall through into the following case.',
        correction:
          'Correct:\nswitch (choice) { case 1: cout << "One"; break; case 2: cout << "Two"; break; }'
      },
      {
        mistake: 'Mistake 4: Incorrect condition ordering',
        problem:
          'Wrong:\nif (marks >= 40) cout << "Pass"; else if (marks >= 90) cout << "Excellent";\nExplanation: The more specific and higher threshold must be checked first.',
        correction:
          'Correct:\nif (marks >= 90) cout << "Excellent"; else if (marks >= 40) cout << "Pass"; else cout << "Fail";'
      },
      {
        mistake: 'Mistake 5: Confusing integer division',
        problem:
          'Wrong expectation:\nint result = 17 / 5; cout << result; // Actual output: 3',
        correction:
          'Correct (for decimal answer):\ndouble result = 17.0 / 5; cout << result; // Output: 3.4'
      },
      {
        mistake: 'Mistake 6: Adding a semicolon after if',
        problem:
          'Wrong:\nif (marks >= 40); { cout << "Pass"; }\nExplanation: The semicolon ends the if statement, leaving the following block independent of the condition.',
        correction: 'Correct:\nif (marks >= 40) { cout << "Pass"; }'
      }
    ],
    dsaConnection: {
      explanation:
        'Operators and conditional statements are fundamental to Data Structures and Algorithms. They help programs compare elements, update values, check boundaries, make decisions, and control data processing.\n\n• 12.1 Arrays: When working with arrays, conditions help check whether an index is within the valid range (between 0 and 4). With `index = 2`, output is `30`.\n• 12.2 Linked lists: When traversing a linked list, we check whether the current node exists before accessing its data (`if (current != nullptr)`).\n• 12.3 Stacks and queues: Before removing an element, we often check whether the structure is empty (`if (!isEmpty())`).\n• 12.4 Array example: Finding the largest element in `{8, 3, 11, 6}` — Output: `Largest: 11`.\n  Dry run:\n  - Initial: Current element `8`, Largest before `—`, Condition `—`, Largest after `8`\n  - Iteration 1: Current element `3`, Largest before `8`, Condition `3 > 8: False`, Largest after `8`\n  - Iteration 2: Current element `11`, Largest before `8`, Condition `11 > 8: True`, Largest after `11`\n  - Iteration 3: Current element `6`, Largest before `11`, Condition `6 > 11: False`, Largest after `11`',
      codeExample:
        '// 12.1 Arrays: Index boundary check\nint arr[5] = {10, 20, 30, 40, 50};\nint index = 2;\nif (index >= 0 && index < 5) {\n    cout << arr[index];\n}\nelse {\n    cout << "Invalid Index";\n}\n\n// 12.2 Linked lists: Null pointer guard\nif (current != nullptr) {\n    cout << current->data;\n}\n\n// 12.3 Stacks and queues: Empty check\nif (!isEmpty()) {\n    cout << "Element can be removed";\n}\nelse {\n    cout << "Structure is empty";\n}\n\n// 12.4 Array example: Finding the largest element\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[4] = {8, 3, 11, 6};\n    int largest = arr[0];\n\n    for (int i = 1; i < 4; i++) {\n        if (arr[i] > largest) {\n            largest = arr[i];\n        }\n    }\n\n    cout << "Largest: " << largest;\n    return 0;\n}',
      structureUsage: [
        {
          structure: 'Arrays (Boundary Check)',
          usage: 'if (index >= 0 && index < 5) checks whether an index is within the valid range (0 to 4).'
        },
        {
          structure: 'Linked lists',
          usage: 'if (current != nullptr) checks whether the current node exists before accessing current->data.'
        },
        {
          structure: 'Stacks and queues',
          usage: 'if (!isEmpty()) checks whether the structure is empty before removing an element.'
        },
        {
          structure: 'Array Max Search',
          usage: 'if (arr[i] > largest) updates largest while scanning {8, 3, 11, 6} to produce Largest: 11.'
        }
      ]
    },
    practiceQuestions: [
      {
        id: 'F03-A1',
        type: 'conceptual',
        question: '1. What is an operator? Explain the difference between an operator and an operand.',
        correctAnswer:
          'An operator is a symbol that performs an operation. Operands are the values on which the operator works. Example: In 10 + 20, + is the operator and 10 and 20 are operands.',
        explanation:
          'Operator and operand: An operator is a symbol that performs an operation. Operands are the values on which the operator works. Example: In 10 + 20, + is the operator and 10 and 20 are operands.'
      },
      {
        id: 'F03-A2',
        type: 'conceptual',
        question: '2. What is the difference between arithmetic and relational operators?',
        correctAnswer:
          'Arithmetic operators perform calculations. Relational operators compare values and produce true or false.',
        explanation:
          'Arithmetic vs relational operators: Arithmetic operators perform calculations. Relational operators compare values and produce true or false.'
      },
      {
        id: 'F03-A3',
        type: 'conceptual',
        question: '3. Explain the difference between logical AND and logical OR.',
        correctAnswer:
          'AND (&&) returns true only when both conditions are true. OR (||) returns true when at least one condition is true.',
        explanation:
          'AND vs OR: AND (&&) returns true only when both conditions are true. OR (||) returns true when at least one condition is true.'
      },
      {
        id: 'F03-A4',
        type: 'conceptual',
        question: '4. What is the difference between pre-increment and post-increment?',
        correctAnswer:
          'Pre-increment increases the variable before using its value. Post-increment uses the old value before increasing the variable.',
        explanation:
          'Pre-increment vs post-increment: Pre-increment increases the variable before using its value. Post-increment uses the old value before increasing the variable.'
      },
      {
        id: 'F03-A5',
        type: 'conceptual',
        question: '5. Differentiate between if-else and switch statements.',
        correctAnswer:
          'if-else evaluates conditions and supports ranges and compound logical expressions. switch matches one expression against fixed case values.',
        explanation:
          'if-else vs switch: if-else evaluates conditions and supports ranges and compound logical expressions. switch matches one expression against fixed case values.'
      },
      {
        id: 'F03-B1',
        type: 'predict_output',
        question: 'B. Predict the output — Question 1:',
        codeSnippet: 'int a = 15, b = 4;\n\ncout << a / b << endl;\ncout << a % b;',
        correctAnswer: '3\n3',
        explanation: 'Output: 3 and 3. 15 / 4 gives 3 and 15 % 4 gives 3.'
      },
      {
        id: 'F03-B2',
        type: 'predict_output',
        question: 'B. Predict the output — Question 2:',
        codeSnippet: 'int x = 5;\n\ncout << x++ << endl;\ncout << ++x;',
        correctAnswer: '5\n7',
        explanation:
          'Output: 5 and 7. x++ prints 5 and increments x to 6. ++x increments it to 7 before printing.'
      },
      {
        id: 'F03-B3',
        type: 'predict_output',
        question: 'B. Predict the output — Question 3:',
        codeSnippet: 'int a = 10;\n\nif (a > 5 && a < 15) { cout << "YES"; } else { cout << "NO"; }',
        correctAnswer: 'YES',
        explanation: 'Output: YES. Both conditions (10 > 5 and 10 < 15) are true.'
      },
      {
        id: 'F03-C1',
        type: 'find_error',
        question: 'C. Find and correct the error — Question 1: Identify the mistake and correct it.',
        codeSnippet: 'int marks = 50;\n\nif (marks = 50) { cout << "Match"; }',
        correctAnswer: 'if (marks == 50) { cout << "Match"; }',
        explanation: 'Use == for comparison: if (marks == 50) { cout << "Match"; }'
      },
      {
        id: 'F03-C2',
        type: 'find_error',
        question:
          'C. Find and correct the error — Question 2: Why might this program print both messages when choice is 1? Correct it.',
        codeSnippet:
          'switch (choice) {\n\n    case 1: cout << "One";\n\n    case 2: cout << "Two";\n\n}',
        correctAnswer:
          'switch (choice) { case 1: cout << "One"; break; case 2: cout << "Two"; break; }',
        explanation: 'Add break; after each case to prevent unintended fall-through.'
      },
      {
        id: 'F03-D1',
        type: 'coding',
        question:
          'D. Beginner coding exercises — 1. Write a C++ program that accepts an integer and checks whether it is positive, negative or zero.',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    int number;\n    cout << "Enter a number: "; cin >> number;\n    if (number > 0) cout << "Positive";\n    else if (number < 0) cout << "Negative";\n    else cout << "Zero";\n    return 0;\n}',
        correctAnswer: 'Enter a number: -5\nNegative',
        explanation: 'Sample output:\nEnter a number: -5\nNegative'
      },
      {
        id: 'F03-D2',
        type: 'coding',
        question:
          'D. Beginner coding exercises — 2. Write a C++ program that accepts student marks and displays Pass if marks are at least 40; otherwise display Fail.',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks;\n    cout << "Enter marks: "; cin >> marks;\n    if (marks >= 40) cout << "Pass";\n    else cout << "Fail";\n    return 0;\n}',
        correctAnswer: 'Enter marks: 40\nPass',
        explanation: 'Sample output:\nEnter marks: 40\nPass'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Operator', remember: 'Symbol that performs an operation' },
        { term: 'Operand', remember: 'Value on which an operator works' },
        { term: 'Condition', remember: 'Expression that evaluates to true or false' },
        { term: 'Boolean', remember: 'Data type representing true or false' },
        { term: 'Precedence', remember: 'Determines operator grouping order' },
        { term: 'Nested if', remember: 'An if statement inside another conditional block' },
        { term: 'Ternary operator', remember: 'Compact conditional expression using ?:' },
        { term: 'if', remember: 'Syntax summary: if (condition) { }' },
        { term: 'if-else', remember: 'Syntax summary: if (condition) { } else { }' },
        { term: 'else-if', remember: 'Syntax summary: if (...) { } else if (...) { }' },
        { term: 'Nested if (syntax)', remember: 'Syntax summary: if (...) { if (...) { } }' },
        { term: 'switch', remember: 'Syntax summary: switch (value) { case 1: break; }' },
        { term: 'Ternary', remember: 'Syntax summary: condition ? value1 : value2;' }
      ],
      rules: [
        '1. Use == for comparison and = for assignment.',
        '2. Integer division discards the fractional part.',
        '3. % returns the remainder.',
        '4. && requires both conditions to be true.',
        '5. || requires at least one condition to be true.',
        '6. Prefix increment changes the value before using it.',
        '7. Postfix increment uses the old value before changing it.',
        '8. Parentheses can clarify and change expression evaluation order.',
        '9. Use break to prevent unintended switch fall-through.',
        '10. In an else-if ladder, the first true branch executes.'
      ]
    },
    furtherLearning: {
      nextTopic:
        'Loops in C++ — Learn: for loop, while loop, do-while loop, nested loops, break and continue, loop-based number problems. Why next? Loops and conditional statements work together when processing arrays and solving DSA problems.',
      nextTopicId: 'F04',
      references: [
        {
          title: 'GeeksforGeeks – C++ Operators',
          url: 'https://www.geeksforgeeks.org/cpp/cpp-operators/'
        },
        {
          title: 'GeeksforGeeks – If-Else Statement',
          url: 'https://www.geeksforgeeks.org/cpp/cpp-if-else/'
        },
        {
          title: 'W3Schools – C++ Operators',
          url: 'https://www.w3schools.com/cpp/cpp_operators.asp'
        },
        {
          title: 'W3Schools – C++ Conditions',
          url: 'https://www.w3schools.com/cpp/cpp_conditions.asp'
        },
        {
          title: 'cppreference – Operator Precedence',
          url: 'https://en.cppreference.com/w/cpp/language/operator_precedence'
        },
        {
          title: 'Microsoft Learn – Switch Statement',
          url: 'https://learn.microsoft.com/en-us/cpp/cpp/switch-statement-cpp'
        }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F03_Operators_and_Conditional_Statements.pdf',
      filename: 'F03_Operators_and_Conditional_Statements.pdf'
    }
  },

  // =========================================================================
  // F04: Loop Statements (Complete 26-Page Handwritten PDF Content)
  // =========================================================================
  {
    id: 'F04',
    category: 'fundamental',
    moduleId: 'foundations',
    moduleName: 'Programming Foundations',
    title: 'Loop Statements',
    subtitle: 'Note ID: F04 | Audience: Absolute Beginners (DSA Learning Platform) • C++ (C++17 standard)',
    language: 'C++ (C++17 standard)',
    level: 'Beginner',
    estimatedStudyTime: '60-90 mins',
    purpose:
      'Learn what loops are, the three parts of every loop (initialization, condition, update), and how for, while, and do-while work, plus nested loops, break, continue, infinite loops, dry-run tracing, array traversal, common mistakes, and DSA connections.',
    keyMotto: 'Known count -> for. Unknown count -> while. Must happen once first -> do-while.',
    conceptTags: [
      'loops',
      'loop_components',
      'for_loop',
      'while_loop',
      'do_while_loop',
      'nested_loops',
      'break',
      'continue',
      'infinite_loops',
      'dry_run',
      'array_traversal',
      'linear_search',
      'reverse_traversal'
    ],
    prerequisiteTags: [
      'variables_and_data_types_f01',
      'operators_and_conditions_f03',
      'cin_and_cout_f02',
      'array_preview'
    ],
    recommendedWhen: [
      'Deciding between for, while, and do-while loops',
      'Tracing loop execution iteration by iteration using dry-run tables',
      'Preventing off-by-one errors (i < N vs i <= N), missing updates, stray semicolons, and unsigned wrap traps',
      'Traversing arrays, drawing nested-loop patterns, and using break/continue'
    ],
    learningObjectives: [
      'Repeat work using the right loop (for, while, do-while) and know why you chose it;',
      'Trace a loop by hand with a dry-run table, iteration by iteration;',
      'Write sum, counting, multiplication-table and array-traversal programs;',
      'Draw simple patterns with nested loops;',
      'Avoid infinite loops and off-by-one errors (plus master nested loops, break, and continue).'
    ],
    prerequisites: [
      'Variables and data types (int, double, bool) from F01.',
      'Operators: + - * / %, ++ --, +=, relational < <= > >= == != and logical && || (F03).',
      'if / else conditions (F03) and cin / cout (F02).',
      'Tiny preview of an array: a row of same-type variables numbered from 0, e.g. int marks[5] has marks[0] to marks[4].'
    ],
    introduction: {
      whatIsIt:
        'A loop repeats a block of code again and again while a condition stays true. One piece of code, many repeats. For 60 students you would write 60 lines, and for 1000 students, 1000. With a loop the same job is short, and the count can change by editing one number.',
      whyNeeded: [
        'Less code, fewer typing mistakes.',
        'The repeat count can be big or even unknown in advance (keep asking until the input is valid).',
        'Processing every element of an array (the heart of DSA) is impossible without loops.'
      ],
      analogy:
        'Why? A teacher calls roll numbers one by one: "call next roll number" is repeated until the list ends. The teacher keeps a counter in their head (the roll number) and stops when it passes the last student. Loops work exactly like that.'
    },
    sections: [
      {
        id: 'intro-without-vs-with-loop',
        title: '1. Introduction: Without a Loop vs With a Loop',
        content:
          'Without a loop, taking attendance of 3 students requires writing one line per student. For 60 students you would write 60 lines, and for 1000 students, 1000. With a loop the same job is short, and the count can change by editing one number.',
        codeBlocks: [
          {
            caption: 'Without a loop: taking attendance of 3 students (Page 2)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Roll 1 present\\n";\n    cout << "Roll 2 present\\n";\n    cout << "Roll 3 present\\n";\n    return 0;\n}',
            expectedOutput: 'Roll 1 present\nRoll 2 present\nRoll 3 present'
          },
          {
            caption: 'With a loop: taking attendance of 5 students (Page 2)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int roll = 1; roll <= 5; roll++) {\n        cout << "Roll " << roll << " present\\n";\n    }\n    return 0;\n}',
            expectedOutput: 'Roll 1 present\nRoll 2 present\nRoll 3 present\nRoll 4 present\nRoll 5 present',
            explanation:
              'Line 5: roll starts at 1, keeps going while roll <= 5, and grows by 1 each time. Line 6: this line is the loop body. It runs 5 times, so 5 lines appear.'
          }
        ]
      },
      {
        id: 'loop-components',
        title: '2. Loop Components (Initialization, Condition, Update)',
        content:
          'Almost every loop has three parts. If one is wrong, the loop breaks.\n\nRemember: Each time the body runs once, that is called an iteration. The `while (i <= 3)` loop below has 3 iterations. The loop variable (here `i`) is often called a counter.',
        comparisonTable: {
          headers: ['Part', 'Job', 'Example'],
          rows: [
            ['Initialization', 'Gives the loop variable its starting value. Happens once, before the first round.', 'int i = 1;'],
            ['Condition', 'Checked before each round. True means run the body, false means stop.', 'i <= 3'],
            ['Update', 'Changes the loop variable so the loop moves toward stopping.', 'i++']
          ]
        },
        codeBlocks: [
          {
            caption: 'Three Parts of a Loop (Page 3)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 1;           // 1. initialization\n    while (i <= 3) {     // 2. condition\n        cout << "Round " << i << "\\n";\n        i++;             // 3. update\n    }\n    return 0;\n}',
            expectedOutput: 'Round 1\nRound 2\nRound 3',
            explanation:
              'Line 5: initialization (runs once). Line 6: condition. True for i = 1, 2, 3 and false when i becomes 4. Line 8: update. Without it i would stay 1 forever.'
          }
        ]
      },
      {
        id: 'the-for-loop',
        title: '3. The for Loop',
        content:
          'Use `for` when you know how many times to repeat. It puts all three parts on one line, so nothing is forgotten.\n\nSyntax:\n`for (initialization; condition; update) { // body: runs while the condition is true }`\n\nOrder of execution: `initialization (once) -> check condition -> body -> update -> check condition -> body -> update ...` until the condition is false.\n\nFlowchart of a for loop:\n• Green ovals = start and end. Blue boxes = actions. Yellow diamond = a yes/no question.\n• Start → `i = 1 (init)` → `i <= 5 ?` [Yes → `print i` → `i++ (update)` → repeat back to `i <= 5 ?` | No → End].\n• Initialization runs only once.\n• After the body, the update runs and we go back to the condition.\n• When the answer is No, the loop ends and the program continues after it.\n\nTip: Declaring the counter inside the loop (`for (int i = 0; ...)`) limits it to the loop. It does not exist after the closing brace.',
        codeBlocks: [
          {
            caption: 'Printing 1 to 5 with for loop (Page 4)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        cout << i << " ";\n    }\n    cout << "\\n";\n    return 0;\n}',
            expectedOutput: '1 2 3 4 5',
            explanation:
              'Line 5: starts at 1, runs while i <= 5, adds 1 after each round. Line 6: prints the value and a space, so the numbers stay on one line.'
          },
          {
            caption: 'Sum of 1 to 5 using an accumulator (Page 5)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum = sum + i;\n    }\n    cout << "Sum = " << sum << "\\n";\n    return 0;\n}',
            expectedOutput: 'Sum = 15',
            explanation:
              'Line 5: sum starts at 0. This is an accumulator, a variable that collects a running total. Line 7: add the current i to the total. After 5 rounds: 1+2+3+4+5 = 15. (Dry run in Topic 11.)'
          },
          {
            caption: 'Step by 2 & Counting Down (Page 5)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 0; i <= 10; i += 2) {\n        cout << i << " ";\n    }\n    cout << "\\n";\n    for (int i = 5; i >= 1; i--) {\n        cout << i << " ";\n    }\n    cout << "Go!\\n";\n    return 0;\n}',
            expectedOutput: '0 2 4 6 8 10 \n5 4 3 2 1 Go!',
            explanation:
              'Line 5: the update does not have to be i++. Here it jumps by 2 to print even numbers. Line 9: counting down: start high, use >= and decrease with i--.'
          }
        ]
      },
      {
        id: 'the-while-loop',
        title: '4. The while Loop',
        content:
          'Use `while` when you do not know in advance how many times to repeat. You only know the condition that keeps it going.\n\nSyntax:\n`initialization; while (condition) { // body; update; }`\nThe condition is checked first. If it is false at the very beginning, the body never runs. Initialization and update are written by you, outside the brackets and inside the body.\n\nFlowchart of a while loop:\n• Start → `int i = 1;` → `i <= 5 ?` [Yes → `print i` → `i++ (inside body)` → repeat back to `i <= 5 ?` | No → End].\n• Same flow as `for`, but the three parts are spread over different places.\n• The question comes before the body.\n• If the very first answer is No, the body runs 0 times.',
        codeBlocks: [
          {
            caption: 'Money Doubling with while loop (Page 7)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int money = 100;\n    int months = 0;\n    while (money < 1000) {\n        money = money * 2;\n        months++;\n    }\n    cout << "Months: " << months << "\\n";\n    cout << "Money : " << money << "\\n";\n    return 0;\n}',
            expectedOutput: 'Months: 4\nMoney : 1600',
            explanation:
              'Line 5: two starting values: money and a month counter. Line 7: keep going while money is below 1000. We cannot guess the number of months easily, so while fits. Line 8: money doubles each month: 100, 200, 400, 800, 1600. Line 9: count the months (update).'
          },
          {
            caption: 'Counting Digits and Digit Sum of 4096 (Pages 7–8)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 4096;\n    int count = 0, sum = 0;\n    while (n > 0) {\n        sum = sum + n % 10;\n        n = n / 10;\n        count++;\n    }\n    cout << "Digits: " << count << "\\n";\n    cout << "Digit sum: " << sum << "\\n";\n    return 0;\n}',
            expectedOutput: 'Digits: 4\nDigit sum: 19',
            explanation:
              'Line 8: % 10 gives the last digit; it is added to sum. Line 9: integer division removes the last digit (4096 -> 409). Loop stops when n becomes 0.'
          }
        ]
      },
      {
        id: 'the-do-while-loop',
        title: '5. The do-while Loop',
        content:
          'Syntax:\n`do { // body } while (condition); // note the semicolon!`\n\nHere the body runs first and the condition is checked afterwards. That is why a `do-while` loop always runs at least once, even if the condition is false from the start.\n\nFlowchart of a do-while loop:\n• Start → `int i = 1;` → `print i` → `i++` → `i <= 5 ?` (<- checked AFTER body) [Yes → back up to `print i` | No → End].\n• The body and update come before the question.\n• So the body always executes once.\n• Yes goes back up for another round; No leaves the loop.\n\nWhere do-while is really useful:\nAsking the user for input at least once, and repeating while the input is invalid. The first question must be asked before we can check the answer.',
        codeBlocks: [
          {
            caption: 'Comparing while vs do-while when condition is initially false (Page 9)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 10;\n    cout << "while loop:\\n";\n    while (n < 5) {\n        cout << " n = " << n << "\\n";\n        n++;\n    }\n    cout << "do-while loop:\\n";\n    do {\n        cout << " n = " << n << "\\n";\n        n++;\n    } while (n < 5);\n    return 0;\n}',
            expectedOutput: 'while loop:\ndo-while loop:\n n = 10',
            explanation:
              'Line 7: 10 < 5 is false at the start, so the while body is skipped completely. Line 15: the do-while runs the body once (prints n = 10), then checks 11 < 5 which is false, and stops.'
          },
          {
            caption: 'Input Validation with do-while (Page 10)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks;\n    do {\n        cout << "Enter marks (0-100): ";\n        cin >> marks;\n    } while (marks < 0 || marks > 100);\n    cout << "\\nAccepted: " << marks << "\\n";\n    return 0;\n}',
            expectedOutput:
              'Enter marks (0-100): Enter marks (0-100): Enter marks (0-100): \nAccepted: 88',
            explanation:
              'Typed by the user: 150, then -3, then 88 (typed text is not shown in the output above). Line 8: reads one value into marks. Line 9: repeat while marks are below 0 or above 100. The prompt appeared 3 times because the first two answers were invalid.'
          }
        ]
      },
      {
        id: 'loop-comparison',
        title: '6. Loop Comparison (for vs while vs do-while)',
        content:
          'Tip: Quick rule: known count -> `for`. Unknown count -> `while`. Must happen once first -> `do-while`. Any loop can be rewritten as another type; choose the one that reads most clearly.',
        comparisonTable: {
          headers: ['', 'for', 'while', 'do-while'],
          rows: [
            ['Condition checked', 'before each round', 'before each round', 'after each round'],
            ['Minimum runs', '0', '0', '1'],
            ['Init / update', 'both inside the brackets', 'written outside / in the body', 'written outside / in the body'],
            [
              'Best when',
              'count is known (1 to 10, array of 5)',
              'count unknown, depends on a condition',
              'must run at least once (input menus, validation)'
            ],
            ['Ends with ;', 'no', 'no', 'yes: while (...);'],
            ['Example use', 'sum 1..N, array traversal', 'digit counting, savings goals', 'ask until input is valid']
          ]
        }
      },
      {
        id: 'nested-loops',
        title: '7. Nested Loops',
        content:
          'A loop placed inside another loop is a nested loop. The outer loop starts one round, and then the inner loop runs completely from start to finish. Then the outer loop moves to its next round.\n\nSyntax:\n`for (outer init; outer condition; outer update) { for (inner init; inner condition; inner update) { // inner body } }`\n\nRemember: Total runs of the inner body = (outer rounds) x (inner rounds). Example: outer 3 rounds x inner 3 rounds = 9 runs. If the inner count depends on the outer variable (like `col <= row`), add up each round instead.',
        codeBlocks: [
          {
            caption: 'Star Triangle Pattern with Nested Loops (Page 11)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int row = 1; row <= 4; row++) {\n        for (int col = 1; col <= row; col++) {\n            cout << "*";\n        }\n        cout << "\\n";\n    }\n    return 0;\n}',
            expectedOutput: '*\n**\n***\n****',
            explanation:
              'Line 5: outer loop: 4 rows. row is 1, 2, 3, 4. Line 6: inner loop: in row 1 it runs once, in row 2 twice, and so on. Line 7: prints a star with no new line, so stars stay in the same row. Line 9: runs after the inner loop ends and moves to the next line.'
          },
          {
            caption: '3 x 3 Multiplication Grid (Page 12)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 3; j++) {\n            cout << i * j << " ";\n        }\n        cout << "\\n";\n    }\n    return 0;\n}',
            expectedOutput: '1 2 3 \n2 4 6 \n3 6 9',
            explanation:
              'Line 7: every pair (i, j) is multiplied: a small 3 x 3 multiplication grid. The inner loop runs 3 x 3 = 9 times in total.'
          }
        ]
      },
      {
        id: 'break-and-continue',
        title: '8. break & 9. continue',
        content:
          '8. break\n`break` ends the loop immediately. The program jumps to the first line after the loop. Use it when you found what you were looking for, so there is no need to keep going.\nCareful! In nested loops, `break` leaves only the innermost loop it sits in, not all of them.\n\n9. continue\n`continue` skips the rest of the current iteration and jumps to the next one (in a `for` loop, it goes to the update step first).',
        comparisonTable: {
          headers: ['', 'break', 'continue'],
          rows: [
            ['What it does', 'stops the whole loop', 'skips only the current round'],
            ['Then goes to', 'the first line after the loop', 'the next iteration'],
            ['Typical use', 'searching, stopping early', 'ignoring invalid or unwanted values']
          ]
        },
        codeBlocks: [
          {
            caption: '8. break: Stop at First Failing Mark (Pages 12–13)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks[5] = {72, 65, 38, 90, 25};\n    for (int i = 0; i < 5; i++) {\n        if (marks[i] < 40) {\n            cout << "First fail: " << marks[i] << " at index " << i << "\\n";\n            break;\n        }\n    }\n    cout << "Search finished\\n";\n    return 0;\n}',
            expectedOutput: 'First fail: 38 at index 2\nSearch finished',
            explanation:
              'Line 7: check every mark. 72 and 65 are fine. Line 9: at index 2 the mark 38 is below 40, so we print it and leave the loop at once. Marks 90 and 25 are never checked. Line 12: runs after the loop, no matter how the loop ended.'
          },
          {
            caption: '9. continue: Ignore Invalid Marks (-1) (Page 13)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks[5] = {70, -1, 85, -1, 60};\n    int sum = 0, valid = 0;\n    for (int i = 0; i < 5; i++) {\n        if (marks[i] < 0) {\n            continue;\n        }\n        sum = sum + marks[i];\n        valid++;\n    }\n    cout << "Valid: " << valid << ", Sum: " << sum << "\\n";\n    return 0;\n}',
            expectedOutput: 'Valid: 3, Sum: 215',
            explanation:
              'Line 8: -1 means "no mark entered", so it must be ignored. Line 9: skips the two lines below, so -1 is neither added nor counted. The loop carries on with the next index.'
          }
        ]
      },
      {
        id: 'infinite-loops',
        title: '10. Infinite Loops',
        content:
          'An infinite loop never ends because its condition never becomes false. The program seems frozen (stop it with Ctrl + C).\n\nHow to avoid them:\n• Before running, ask: "what changes inside the loop so that the condition becomes false?"\n• Use `==` for comparison, never `=`.\n• Do a quick dry run for the first 2 or 3 rounds.\n• Print the counter while testing so you can see it moving.\n\nIntentional infinite loops are fine when a `break` provides the exit.',
        comparisonTable: {
          headers: ['Cause', 'Example'],
          rows: [
            ['Missing update', 'while (n > 0) { cout << n; } (n never changes)'],
            ['Update goes the wrong way', 'for (int i = 5; i > 0; i++) (i grows, always > 0)'],
            ['Condition always true', 'while (1 < 2) or while (n = 5) (= assigns 5, which is true)'],
            ['Stray semicolon', 'while (i < 3); (empty body, i never changes)']
          ]
        },
        codeBlocks: [
          {
            caption: 'Intentional Infinite Loop with break Exit (Page 14)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 1;\n    while (true) {\n        if (n > 3) {\n            break;\n        }\n        cout << n << "\\n";\n        n++;\n    }\n    return 0;\n}',
            expectedOutput: '1\n2\n3',
            explanation:
              'Line 6: always true, so the loop does not stop by itself. Line 8: the exit door: when n passes 3 we leave.'
          }
        ]
      },
      {
        id: 'dry-run-for-sum',
        title: '11. Dry Runs — A. for loop: sum of 1 to 5 (Topic 3)',
        content:
          'A dry run means running the code on paper, line by line, writing down every variable after each iteration. It is the best way to find loop bugs.\n\nOutput: `Sum = 15`. The condition is checked 6 times, but the body runs only 5 times.',
        dryRunTable: {
          headers: ['Iteration', 'i (at start)', 'i <= 5 ?', 'sum after body', 'then update'],
          rows: [
            ['1', '1', 'true', '0 + 1 = 1', 'i becomes 2'],
            ['2', '2', 'true', '1 + 2 = 3', 'i becomes 3'],
            ['3', '3', 'true', '3 + 3 = 6', 'i becomes 4'],
            ['4', '4', 'true', '6 + 4 = 10', 'i becomes 5'],
            ['5', '5', 'true', '10 + 5 = 15', 'i becomes 6'],
            ['check', '6', 'false', '15', 'loop ends']
          ]
        }
      },
      {
        id: 'dry-run-while-money',
        title: '11. Dry Runs — B. while loop: money doubling (Topic 4)',
        content: 'Step-by-step trace of `while (money < 1000)` starting from `money = 100`, `months = 0`.',
        dryRunTable: {
          headers: ['Iteration', 'money < 1000 ?', 'money after', 'months after'],
          rows: [
            ['start', '-', '100', '0'],
            ['1', '100 < 1000 true', '200', '1'],
            ['2', '200 < 1000 true', '400', '2'],
            ['3', '400 < 1000 true', '800', '3'],
            ['4', '800 < 1000 true', '1600', '4'],
            ['check', '1600 < 1000 false', '1600', '4 (stop)']
          ]
        }
      },
      {
        id: 'dry-run-while-digits',
        title: '11. Dry Runs — C. while loop: digits of 4096 (Topic 4)',
        content: 'Step-by-step trace of extracting digits with `n % 10` and `n / 10`.',
        dryRunTable: {
          headers: ['Round', 'n at start', 'n % 10 (last digit)', 'sum', 'n after (n / 10)', 'count'],
          rows: [
            ['1', '4096', '6', '6', '409', '1'],
            ['2', '409', '9', '15', '40', '2'],
            ['3', '40', '0', '15', '4', '3'],
            ['4', '4', '4', '19', '0', '4'],
            ['check', '0', '-', '19', '0 > 0 false', '4']
          ]
        }
      },
      {
        id: 'dry-run-nested-star',
        title: '11. Dry Runs — D. nested loops: the star triangle, 3 rows (Topic 7)',
        content: 'Total inner-body runs = `1 + 2 + 3 = 6`. For 4 rows: `1+2+3+4 = 10`.',
        dryRunTable: {
          headers: ['row', 'col values (inner loop)', 'inner runs', 'printed'],
          rows: [
            ['1', '1', '1', '*'],
            ['2', '1, 2', '2', '**'],
            ['3', '1, 2, 3', '3', '***']
          ]
        }
      },
      {
        id: 'dry-run-break-search',
        title: '11. Dry Runs — E. break: searching marks (Topic 8)',
        content: 'Step-by-step trace of stopping immediately at the first failing mark (`38`).',
        dryRunTable: {
          headers: ['i', 'marks[i]', 'marks[i] < 40 ?', 'action'],
          rows: [
            ['0', '72', 'false', 'continue looping'],
            ['1', '65', 'false', 'continue looping'],
            ['2', '38', 'true', 'print, then break']
          ]
        }
      },
      {
        id: 'practical-examples',
        title: '12. Practical Examples (Sum/Average, Multiplication Table, Array Traversal)',
        content:
          '3. Counting and traversing an array\nTraversal means visiting every element once. The index `i` walks from `0` to the last position. The third program prints each mark, counts passes (`40` or more) and finds the highest mark.\n\nRemember: Counting digits (Topic 4) and counting passes (below) both use a counter: start at 0 and add 1 when something happens.',
        codeBlocks: [
          {
            caption: '1. Sum and average of numbers 1 to 10 (Page 16)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 10; i++) {\n        sum = sum + i;\n    }\n    double average = static_cast<double>(sum) / 10;\n    cout << "Sum: " << sum << "\\n";\n    cout << "Average: " << average << "\\n";\n    return 0;\n}',
            expectedOutput: 'Sum: 55\nAverage: 5.5',
            explanation:
              'Line 9: cast to double before dividing, otherwise 55 / 10 would give 5 (integer division).'
          },
          {
            caption: '2. Multiplication table (Pages 16–17)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 7;\n    for (int i = 1; i <= 10; i++) {\n        cout << n << " x " << i << " = " << n * i << "\\n";\n    }\n    return 0;\n}',
            expectedOutput:
              '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70',
            explanation:
              'Line 5: change 7 to any number to get its table. Line 7: this expression is worked out first, then printed.'
          },
          {
            caption: '3. Counting and traversing an array (Page 17)',
            code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    constexpr int SIZE = 6;\n    int marks[SIZE] = {72, 35, 88, 40, 29, 91};\n    int passed = 0;\n    int highest = marks[0];\n    for (int i = 0; i < SIZE; i++) {\n        cout << "marks[" << i << "] = " << marks[i] << "\\n";\n        if (marks[i] >= 40) {\n            passed++;\n        }\n        if (marks[i] > highest) {\n            highest = marks[i];\n        }\n    }\n    cout << "Passed : " << passed << "\\n";\n    cout << "Highest: " << highest << "\\n";\n    return 0;\n}',
            expectedOutput:
              'marks[0] = 72\nmarks[1] = 35\nmarks[2] = 88\nmarks[3] = 40\nmarks[4] = 29\nmarks[5] = 91\nPassed : 4\nHighest: 91',
            explanation:
              'Line 5: the array size is stored in one named constant (F01). Line 8: start highest with the first element, then compare the others to it. Line 9: valid indexes are 0 to 5, so the condition is < and not <=. Line 12: counter: add 1 each time the mark is 40 or more. Marks 72, 88, 40, 91 pass, so 4.'
          }
        ]
      },
      {
        id: 'common-mistakes-overview',
        title: '13. Common Mistakes Overview: 3 Kinds of Errors',
        content:
          'Overview of compiler, runtime, and logical errors in loops. See all 7 detailed Wrong/Correct examples in Common Mistakes.',
        comparisonTable: {
          headers: ['Kind of error', 'Meaning', 'Loop example'],
          rows: [
            ['Compiler error', 'code breaks language rules; does not build', 'using the counter after the loop'],
            [
              'Runtime error',
              'builds, then misbehaves while running',
              'reading marks[5] in a 5-element array'
            ],
            ['Logical error', 'runs, but gives a wrong result', 'off-by-one, missing braces']
          ]
        }
      }
    ],
    commonMistakes: [
      {
        mistake: '1. Off-by-one: stopping one too early [logical error]',
        problem:
          'Wrong:\nfor (int i = 1; i < 5; i++) { // want 1 to 5\n    cout << i << " ";\n}\n// prints: 1 2 3 4\nWhy: < excludes the last value. Decide whether the limit is included, then pick < or <=.',
        correction:
          'Correct:\nfor (int i = 1; i <= 5; i++) {\n    cout << i << " ";\n}\n// prints: 1 2 3 4 5'
      },
      {
        mistake: '2. Off-by-one on arrays [runtime error (undefined behaviour)]',
        problem:
          'Wrong:\nint marks[5] = {70, 80, 90, 60, 50};\nfor (int i = 0; i <= 5; i++) { // i = 5 is outside\n    cout << marks[i];\n}\nWhy: an array of 5 has indexes 0 to 4. marks[5] reads memory that does not belong to the array, so the result is unpredictable. Use i < size.',
        correction:
          'Correct:\nfor (int i = 0; i < 5; i++) {\n    cout << marks[i];\n}'
      },
      {
        mistake: '3. Missing update (infinite loop) [logical error]',
        problem:
          'Wrong:\nint n = 5;\nwhile (n > 0) {\n    cout << n << " ";\n}\nWhy: nothing changes n, so n > 0 stays true forever.',
        correction:
          'Correct:\nint n = 5;\nwhile (n > 0) {\n    cout << n << " ";\n    n--;\n}'
      },
      {
        mistake: '4. Semicolon after for / while [logical error]',
        problem:
          'Wrong:\nfor (int i = 1; i <= 3; i++);\n{\n    cout << "Hi\\n"; // runs only ONCE\n}\nWhy: the ; is an empty loop body. The braces below are then just a normal block that runs once.',
        correction:
          'Correct:\nfor (int i = 1; i <= 3; i++) {\n    cout << "Hi\\n"; // runs 3 times\n}'
      },
      {
        mistake: '5. Missing braces [logical error]',
        problem:
          'Wrong:\nfor (int i = 1; i <= 3; i++)\n    cout << "Roll " << i << " ";\n    cout << "checked\\n"; // NOT in the loop\n// prints: Roll 1 Roll 2 Roll 3 checked\nWhy: without braces only the first statement belongs to the loop. Indentation does not matter to the compiler. Always use braces.',
        correction:
          'Correct:\nfor (int i = 1; i <= 3; i++) {\n    cout << "Roll " << i << " ";\n    cout << "checked\\n";\n}'
      },
      {
        mistake: '6. Using the counter outside its loop [compiler error]',
        problem:
          'Wrong:\nfor (int i = 1; i <= 3; i++) {\n    cout << i << " ";\n}\ncout << i; // error: i was not declared in this scope\nWhy: a counter declared inside for (...) dies at the closing brace. Declare it before the loop if you need it afterwards.',
        correction:
          'Correct:\nint i;\nfor (i = 1; i <= 3; i++) {\n    cout << i << " ";\n}\ncout << i; // prints 4'
      },
      {
        mistake: '7. Wrong condition direction [logical error]',
        problem:
          'Wrong:\nfor (int i = 5; i <= 1; i--) { // false at once\n    cout << i;\n}\nWhy: counting down needs >= (or >). With <= the condition is false at the start, so the body never runs.',
        correction:
          'Correct:\nfor (int i = 5; i >= 1; i--) {\n    cout << i;\n}'
      }
    ],
    dsaConnection: {
      explanation:
        'Almost every data-structure operation is a loop: visiting, searching, summing, or reversing the items. Arrays are walked with `for` loops using the index.\n\n1. Linear search (uses `break`): Check items one by one until the target is found. In the worst case you check them all. Line 8: `-1` means "not found yet". It is not a valid index. Line 12: stop at the first match, no need to look further. Output: `Found at index: 2`.\n2. Reverse traversal: Line 7: start at the last valid index (`4`) and move down to `0`. Output: `18 3 25 7 12`.\n\nOther places loops appear:\n• Stack / queue: loop to print all elements from `top` down to `0`, or from `front` to `rear`.\n• Linked list (preview): to visit every node you repeat "move to the next node" while there is a next node. Details come later.\n• Nested loops: compare every pair of items; later used for 2D arrays (tables) and sorting.\n• Time cost: one loop over N items does about N steps; a nested loop does about N x N. This idea becomes "time complexity" later.\n\nCareful! Be careful with `unsigned` counters (F01): `for (unsigned i = n - 1; i >= 0; i--)` never ends because an unsigned number is never below 0.',
      codeExample:
        '// 1. Linear search (uses break)\n#include <iostream>\nusing namespace std;\n\nint main() {\n    constexpr int N = 5;\n    int data[N] = {12, 7, 25, 3, 18};\n    int target = 25;\n    int foundAt = -1;\n    for (int i = 0; i < N; i++) {\n        if (data[i] == target) {\n            foundAt = i;\n            break;\n        }\n    }\n    cout << "Found at index: " << foundAt << "\\n";\n    return 0;\n}\n\n// 2. Reverse traversal\n/*\n#include <iostream>\nusing namespace std;\n\nint main() {\n    constexpr int N = 5;\n    int data[N] = {12, 7, 25, 3, 18};\n    for (int i = N - 1; i >= 0; i--) {\n        cout << data[i] << " ";\n    }\n    cout << "\\n";\n    return 0;\n}\n*/',
      structureUsage: [
        {
          structure: 'Linear search (uses break)',
          usage: 'Check items one by one until target is found; foundAt = -1 means "not found yet", break stops at first match.'
        },
        {
          structure: 'Reverse traversal',
          usage: 'Start at the last valid index (N - 1) and move down to 0 with i--.'
        },
        {
          structure: 'Stack / queue & Linked list (preview)',
          usage: 'Print elements from top down to 0 or front to rear; repeat "move to the next node" while there is a next node.'
        },
        {
          structure: 'Nested loops, Time cost & Unsigned trap',
          usage: 'Single loop ≈ N steps, nested loop ≈ N x N. Never use unsigned i with i >= 0 and i-- (infinite loop).'
        }
      ]
    },
    practiceQuestions: [
      {
        id: 'F04-Q1',
        type: 'conceptual',
        question: 'Q1. What is a loop? Give two reasons why programs need loops.',
        correctAnswer:
          'A loop repeats a block of code while a condition is true. Reasons: (1) avoids writing the same code many times; (2) handles unknown or large counts and lets us process every array element.',
        explanation:
          'Q1. A loop repeats a block of code while a condition is true. Reasons: (1) avoids writing the same code many times; (2) handles unknown or large counts and lets us process every array element.'
      },
      {
        id: 'F04-Q2',
        type: 'conceptual',
        question:
          'Q2. In for (int i = 0; i < 5; i++), name the initialization, condition and update. How many times does the body run?',
        correctAnswer:
          'Initialization int i = 0 (once at the start); condition i < 5 (checked before each round); update i++ (after each round). Body runs 5 times (i = 0, 1, 2, 3, 4).',
        explanation:
          'Q2. Initialization int i = 0 (once at the start); condition i < 5 (checked before each round); update i++ (after each round). Body runs 5 times (i = 0, 1, 2, 3, 4).'
      },
      {
        id: 'F04-Q3',
        type: 'conceptual',
        question: 'Q3. Explain the difference between while and do-while. Which one always runs at least once, and why?',
        correctAnswer:
          'while checks the condition first, so it may run 0 times. do-while runs the body first and checks afterwards, so it always runs at least once.',
        explanation:
          'Q3. while checks the condition first, so it may run 0 times. do-while runs the body first and checks afterwards, so it always runs at least once.'
      },
      {
        id: 'F04-Q4',
        type: 'conceptual',
        question: 'Q4. What is the difference between break and continue?',
        correctAnswer:
          'break stops the whole loop and jumps to the code after it; continue only skips the rest of the current iteration and moves to the next one.',
        explanation:
          'Q4. break stops the whole loop and jumps to the code after it; continue only skips the rest of the current iteration and moves to the next one.'
      },
      {
        id: 'F04-Q5',
        type: 'conceptual',
        question: 'Q5. Give two causes of an infinite loop and one way to avoid each.',
        correctAnswer:
          '(1) Missing update, e.g. forgetting n--; fix it by changing the variable inside the loop. (2) = instead of == in the condition; fix it by using ==. (A stray ; after while() also does it.)',
        explanation:
          'Q5. (1) Missing update, e.g. forgetting n--; fix it by changing the variable inside the loop. (2) = instead of == in the condition; fix it by using ==. (A stray ; after while() also does it.)'
      },
      {
        id: 'F04-P1',
        type: 'predict_output',
        question: 'P1. Predict the output:',
        codeSnippet: 'for (int i = 1; i <= 10; i += 3) {\n    cout << i << " ";\n}',
        correctAnswer: '1 4 7 10',
        explanation:
          'P1. Output: 1 4 7 10. i = 1, then 4, 7, 10; next would be 13, which is above 10, so the loop ends.'
      },
      {
        id: 'F04-P2',
        type: 'predict_output',
        question: 'P2. (how many times does count++ run, and what is printed?)',
        codeSnippet:
          'int count = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 2; j++) {\n        count++;\n    }\n}\ncout << count;',
        correctAnswer: '6',
        explanation:
          'P2. Output: 6. The outer loop runs 3 times and the inner loop 2 times each, so 3 x 2 = 6 increments.'
      },
      {
        id: 'F04-P3',
        type: 'predict_output',
        question: 'P3. Predict the output:',
        codeSnippet:
          'for (int i = 1; i <= 6; i++) {\n    if (i == 2) continue;\n    if (i == 5) break;\n    cout << i << " ";\n}',
        correctAnswer: '1 3 4',
        explanation:
          'P3. Output: 1 3 4. At i = 2 continue skips the print; i = 3 and 4 print; at i = 5 break ends the loop.'
      },
      {
        id: 'F04-E1',
        type: 'find_error',
        question: 'E1. (should print 1 to 5, each on its own line)',
        codeSnippet: 'for (int i = 1; i <= 5; i++);\n{\n    cout << i << "\\n";\n}',
        correctAnswer: 'Remove the semicolon after for (int i = 1; i <= 5; i++)',
        explanation:
          "E1. The semicolon after for(...) makes the loop body empty, and i is out of scope in the block (compiler error: 'i' was not declared). Remove the semicolon. Corrected output: 1 2 3 4 5, one per line."
      },
      {
        id: 'F04-E2',
        type: 'find_error',
        question: 'E2. (should print 5 4 3 2 1)',
        codeSnippet: 'int n = 5;\nwhile (n > 0) {\n    cout << n << " ";\n}',
        correctAnswer: 'Add n--; inside the loop.',
        explanation:
          'E2. Missing update gives an infinite loop. Add n--; inside the loop. Output after the fix: 5 4 3 2 1.'
      },
      {
        id: 'F04-C1',
        type: 'coding',
        question: 'C1. Use a for loop to find the sum of all even numbers from 1 to 20.',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 0;\n    for (int i = 2; i <= 20; i += 2) {\n        sum = sum + i;\n    }\n    cout << "Sum of even numbers 1-20: " << sum << "\\n";\n    return 0;\n}',
        correctAnswer: 'Sum of even numbers 1-20: 110',
        explanation:
          'C1 solution (compiled and run) Output:\nSum of even numbers 1-20: 110\nThe loop starts at 2 and adds 2 each time, so only even numbers are added: 2 + 4 + ... + 20 = 110.'
      },
      {
        id: 'F04-C2',
        type: 'coding',
        question: 'C2. Use nested loops to print this pattern (4 rows):\n1\n12\n123\n1234',
        codeSnippet:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int row = 1; row <= 4; row++) {\n        for (int col = 1; col <= row; col++) {\n            cout << col;\n        }\n        cout << "\\n";\n    }\n    return 0;\n}',
        correctAnswer: '1\n12\n123\n1234',
        explanation:
          'C2 solution (compiled and run) Output:\n1\n12\n123\n1234\nThe inner loop prints the column number col (not a star), and runs row times per row.'
      }
    ],
    quickRevision: {
      terms: [
        { term: 'Loop', remember: 'repeats code while a condition is true.' },
        { term: 'Iteration', remember: 'one run of the loop body.' },
        { term: 'Counter', remember: 'variable that tracks the rounds.' },
        { term: 'Accumulator', remember: 'variable that collects a total.' },
        { term: 'Nested loop', remember: 'a loop inside a loop.' },
        { term: 'Infinite loop', remember: 'a loop that never ends.' },
        { term: 'Traversal', remember: 'visiting every element once.' },
        { term: 'for (init; condition; update) { body }', remember: '// known count' },
        { term: 'init; while (condition) { body; update; }', remember: '// unknown count' },
        { term: 'do { body; } while (condition);', remember: '// runs at least once' },
        { term: 'break;', remember: '// leave the loop' },
        { term: 'continue;', remember: '// skip to next iteration' }
      ],
      rules: [
        'Important rules: The three parts: initialization (once), condition (each round), update (each round).',
        'Important rules: do-while ends with a semicolon; for and while do not.',
        'Important rules: Arrays of size N use indexes 0 to N-1, so loop with i < N.',
        'Important rules: break leaves only the innermost loop.',
        'Important rules: Always use braces { } for the loop body.',
        'Key points: Known count -> for. Unknown -> while. At least once -> do-while.',
        'Key points: Every loop needs something that eventually makes the condition false.',
        'Key points: Total runs of nested loops = outer x inner (or add up if inner depends on outer).',
        'Key points: Dry-run the first 2 or 3 iterations to catch bugs early.',
        'Compiler note: Programs compiled and run with g++ 13.3 using -std=c++17 -Wall -Wextra on 64-bit Linux. A for-each loop (for (int x : arr), C++11) exists too and comes with arrays.'
      ]
    },
    furtherLearning: {
      nextTopic: 'F05: Arrays (one-dimensional), then Functions.',
      nextTopicId: 'F05',
      references: [
        {
          title: 'GeeksforGeeks – C++ Loops',
          url: 'https://www.geeksforgeeks.org/cpp/cpp-loops/'
        },
        {
          title: 'W3Schools – C++ For Loop',
          url: 'https://www.w3schools.com/cpp/cpp_for_loop.asp'
        },
        {
          title: 'W3Schools – C++ While Loop',
          url: 'https://www.w3schools.com/cpp/cpp_while_loop.asp'
        },
        {
          title: 'W3Schools – C++ Do While Loop',
          url: 'https://www.w3schools.com/cpp/cpp_do_while_loop.asp'
        }
      ]
    },
    pdfDownload: {
      path: 'https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F04_Loop_Statements_Handwritten_Notes.pdf',
      filename: 'F04_Loop_Statements_Handwritten_Notes.pdf'
    }
  }
];
