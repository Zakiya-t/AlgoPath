import { LearningNote } from '../../types';

export const F01_NOTE: LearningNote = {
  "id": "F01",
  "category": "fundamental",
  "moduleId": "foundations",
  "moduleName": "Programming Foundations",
  "title": "Variables and Data Types",
  "subtitle": "DSA Learning Platform - Beginner Level • C++ (examples use the C++17 standard)",
  "language": "C++ (C++17 standard)",
  "level": "Beginner",
  "estimatedStudyTime": "60-90 mins",
  "purpose": "Master data, variables, memory addresses, naming rules, fundamental data types, type modifiers, sizeof, constants, type conversion, common mistakes, and DSA foundations.",
  "keyMotto": "A variable is a named place in memory that stores one value, and that value can change while the program runs.",
  "conceptTags": [
    "variables",
    "data_types",
    "naming_rules",
    "int_char_float_double_bool",
    "modifiers",
    "sizeof",
    "const_constexpr",
    "static_cast",
    "dsa_arrays_stacks"
  ],
  "prerequisiteTags": [
    "basic_cpp_compilation"
  ],
  "recommendedWhen": [
    "Choosing between int, char, float, double, bool, and void",
    "Preventing uninitialized variable garbage values and narrowing conversions",
    "Fixing integer division traps (7 / 2 = 3 vs 3.5) with static_cast<double>",
    "Using const, constexpr, type modifiers, and <climits> safely"
  ],
  "learningObjectives": [
    "Explain what data and a variable are, and why programs need them;",
    "Declare, initialize and change variables, and follow the naming rules;",
    "Pick the right type: int, char, float, double, bool;",
    "Use modifiers (short, long, signed, unsigned) and check sizes with sizeof;",
    "Protect values with const / constexpr;",
    "Convert types safely (implicit conversion and static_cast);",
    "Store a student's name, age, marks and pass/fail status, and spot common mistakes."
  ],
  "prerequisites": [
    "You only need to know how to compile and run a tiny C++ program.",
    "Quick recap of the skeleton: #include <iostream>, using namespace std;, int main(), cout <<, and return 0;."
  ],
  "introduction": {
    "whatIsIt": "Data means the facts a program works with: a student's name, age 19, marks 87.5, or whether the student passed. A program takes data in, processes it, and gives results out. A variable is a named place in memory that stores one value, and that value can change while the program runs.",
    "analogy": "Why? Think of a store room full of labelled boxes. The label is the variable name, the kind of box is the data type (an egg tray holds eggs, not milk), and the stuff inside is the value. You can swap the stuff, but the box kind stays the same.",
    "whyNeeded": [
      "Remember values (marks typed by a user, a running total).",
      "Reuse a value many times without retyping it.",
      "Change values (age becomes 20, score goes up).",
      "Readable code: total is clearer than a raw memory address."
    ]
  },
  "sections": [
    {
      "id": "prerequisites-skeleton",
      "title": "Prerequisites: Quick Recap of the C++ Skeleton",
      "content": "You only need to know how to compile and run a tiny C++ program. Below is the minimal C++17 skeleton and what each line does.",
      "codeBlocks": [
        {
          "caption": "Tiny C++ Program Skeleton (Page 1)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, C++!\" << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "Hello, C++!",
          "explanation": "Line 1: #include <iostream> brings in cout (printing). Line 2: using namespace std; lets us write cout instead of std::cout. Line 4: main is where every C++ program starts running. Line 5: cout << prints; \"\\n\" moves to a new line; every statement ends with ;. Line 6: return 0; tells the system the program finished normally."
        }
      ]
    },
    {
      "id": "variables-memory-steps",
      "title": "Variables: Memory Layout, 3 Steps & Initialization Styles",
      "content": "Computer memory (RAM) is like a very long row of tiny numbered cells called bytes. The number of a cell is its address. When you create a variable, C++ reserves some cells for it. You use the name; the compiler keeps track of the address.\n\nSyntax: datatype name = value;   Several of one type: int a = 1, b = 2, c;\n\nRemember: In C++ the = sign means \"store the right side into the left side\", not \"is equal to\". The right side is worked out first, so age = age + 1; means: take the old age, add 1, store it back.\n\nCareful! A local variable declared without a value holds garbage (an unpredictable leftover). Reading it is undefined behaviour. Always initialize.",
      "comparisonTable": {
        "headers": [
          "Variable Name (on top)",
          "Value Inside",
          "Type & Size",
          "Address (below — example)"
        ],
        "rows": [
          [
            "marks",
            "87.5",
            "double (8 bytes)",
            "1000"
          ],
          [
            "age",
            "19",
            "int (4 bytes)",
            "1008"
          ],
          [
            "grade",
            "'A'",
            "char (1)",
            "1012"
          ],
          [
            "passed",
            "true",
            "bool (1)",
            "1013"
          ]
        ]
      },
      "dryRunTable": {
        "headers": [
          "Step in the Life of a Variable",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "Declaration",
            "Create the variable (reserve memory)",
            "int age;"
          ],
          [
            "Initialization",
            "Give it a value at the moment it is created",
            "int age = 19;"
          ],
          [
            "Assignment",
            "Replace the value later",
            "age = 20;"
          ]
        ]
      },
      "codeBlocks": [
        {
          "caption": "Declaration, Initialization & Assignment (Page 3)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age;            // declare: make a box named age\n    age = 19;           // assign: put 19 inside\n    int rollNo = 12;    // declare + initialize together\n    age = age + 1;      // change the value later\n    cout << \"Age: \" << age << \"\\n\";\n    cout << \"Roll: \" << rollNo << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "Age: 20\nRoll: 12",
          "explanation": "Line 5: declares age but gives no value yet. Line 6: = stores 19 into age. Line 8: new value = 19 + 1 = 20, so the old 19 is replaced."
        },
        {
          "caption": "Other Ways to Initialize (Page 3)",
          "code": "int a = 5;    // \"equals\" style (used in these notes)\nint b(3);     // parentheses style\nint c{2};     // brace style (C++11)",
          "explanation": "All three work. The brace style is stricter: int x{3.5}; is a compile error because it would lose the .5 (a \"narrowing\" conversion)."
        }
      ]
    },
    {
      "id": "naming-rules",
      "title": "Naming Rules (Identifiers & Keywords)",
      "content": "A variable name is called an identifier. Rules:\n1. Only letters (A-Z, a-z), digits (0-9) and underscore _ .\n2. Cannot start with a digit.\n3. No spaces and no symbols such as - @ # % . .\n4. Cannot be a keyword (a word C++ already uses, like int, class, return).\n5. Case-sensitive: marks, Marks, MARKS are three different variables.\n6. Avoid names starting with _ or containing __ (reserved for the compiler).\n\nCommon keywords to recognise: int char float double bool void short long signed unsigned const constexpr if else for while return class new delete true false. A code editor usually colours them.\n\nTip: Use meaningful names: totalMarks beats x. Pick one style (camelCase or snake_case) and stay with it. Constants are usually written UPPER_CASE.",
      "comparisonTable": {
        "headers": [
          "Name",
          "Valid?",
          "Reason"
        ],
        "rows": [
          [
            "studentAge, student_age",
            "Yes",
            "letters/underscore only"
          ],
          [
            "marks1",
            "Yes",
            "digit is allowed, just not first"
          ],
          [
            "1marks",
            "No",
            "starts with a digit"
          ],
          [
            "my marks",
            "No",
            "contains a space"
          ],
          [
            "my-marks, total$",
            "No",
            "symbol not allowed"
          ],
          [
            "int, class, new",
            "No",
            "keywords"
          ],
          [
            "Total and total",
            "Yes",
            "valid, but different variables"
          ]
        ]
      }
    },
    {
      "id": "data-types-overview",
      "title": "Data Types (Strongly Typed C++ Type Families)",
      "content": "A data type tells the compiler what kind of value a variable holds. C++ is strongly typed: every variable needs a type before it is used. The type tells the compiler:\n• how much memory to reserve;\n• what kind of values are allowed (whole number? text? true/false?);\n• which operations make sense (you can add numbers, not add true to a letter);\n• how to read the bits stored in memory.\n\nExample: the bit pattern 01000001 is the number 65 if the type is int, but the letter 'A' if the type is char.\n\nstring (text) comes from the standard library, not the fundamental types, but we use it for names. It needs #include <string>.",
      "comparisonTable": {
        "headers": [
          "Family",
          "Examples",
          "In this note?"
        ],
        "rows": [
          [
            "Fundamental (built-in)",
            "int char float double bool void",
            "Yes"
          ],
          [
            "Derived",
            "arrays, pointers, references",
            "Later"
          ],
          [
            "User-defined",
            "struct, class, enum",
            "Later"
          ]
        ]
      }
    },
    {
      "id": "fundamental-data-types",
      "title": "Fundamental Data Types (int, char, float, double, bool, void)",
      "content": "Sizes in the table below are typical, not guaranteed; see Type Size and Range.\n\n• int: counts, ages, roll numbers, array indexes.\n• char: one character in single quotes. It is stored as a small number (the character code; 'A' is 65 in ASCII). Escape characters like '\\n' (new line) and '\\t' (tab) are also a single char.\n• float / double: numbers with a decimal part. A plain literal such as 3.14 is a double; add f (3.14f) for a float.\n• bool: true or false. By default cout prints them as 1 and 0 (use boolalpha for words). Any non-zero number converts to true.\n• void: means \"nothing\". Used as a function return type (void printLine()). You cannot create a variable of type void.",
      "comparisonTable": {
        "headers": [
          "Type",
          "Stores",
          "Examples",
          "Typical size"
        ],
        "rows": [
          [
            "int",
            "whole numbers",
            "25  -7  0",
            "4 bytes"
          ],
          [
            "char",
            "one character",
            "'A'  '7'  '$'",
            "1 byte"
          ],
          [
            "float",
            "decimals, ~6-7 digits",
            "3.14f  0.5f",
            "4 bytes"
          ],
          [
            "double",
            "decimals, ~15-16 digits",
            "3.14159  87.5",
            "8 bytes"
          ],
          [
            "bool",
            "true or false",
            "true  false",
            "1 byte"
          ],
          [
            "void",
            "no value at all",
            "(none)",
            "no variables"
          ]
        ]
      },
      "dryRunTable": {
        "headers": [
          "Compare",
          "float vs double",
          "char vs string"
        ],
        "rows": [
          [
            "Typical size / Kind",
            "float: 4 bytes | double: 8 bytes",
            "char: fundamental type | string: library type, needs <string>"
          ],
          [
            "Precision / Holds",
            "float: ~6-7 digits | double: ~15-16 digits",
            "char: exactly one character | string: sequence of characters (text)"
          ],
          [
            "Literal / Quotes",
            "float: 3.14f | double: 3.14 (default)",
            "char: 'A' single quotes | string: \"Asha\" double quotes"
          ],
          [
            "Use when / Wrong use",
            "float: memory tight | double: normal decimals",
            "Wrong: char c = \"A\"; error | string s = 'Asha'; error"
          ]
        ]
      },
      "codeBlocks": [
        {
          "caption": "Fundamental Data Types in Action (Page 6)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int rollNo = 101;\n    char grade = 'A';\n    float height = 5.8f;\n    double marks = 87.456789;\n    bool isPass = true;\n\n    cout << rollNo << \"\\n\";\n    cout << grade << \"\\n\";\n    cout << height << \"\\n\";\n    cout << marks << \"\\n\";\n    cout << isPass << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "101\nA\n5.8\n87.4568\n1",
          "explanation": "Line 5-9: one variable of each common type. Line 14: notice 87.456789 printed as 87.4568: cout shows about 6 significant digits by default. The variable still holds the full value. Line 15: a bool prints as 1."
        }
      ]
    },
    {
      "id": "type-modifiers",
      "title": "Type Modifiers & How Integer Ranges Are Decided",
      "content": "A modifier changes the size or sign of a basic type.\n\nValid combinations: short int (or short), unsigned short, unsigned int, long, unsigned long, long long, unsigned long long, long double. Not valid: unsigned double, long float, short double.\n\nRemember: Plain char may be signed or unsigned depending on the compiler. Use signed char / unsigned char if it matters.\n\nHow range is decided: With n bits you can make 2^n different values. Unsigned: 0 to 2^n - 1. Signed: -2^(n-1) to 2^(n-1) - 1.",
      "comparisonTable": {
        "headers": [
          "Modifier",
          "What it does",
          "Example"
        ],
        "rows": [
          [
            "short",
            "smaller integer (at least 16 bits)",
            "short s = 100;"
          ],
          [
            "long",
            "bigger integer (at least 32 bits)",
            "long n = 100000L;"
          ],
          [
            "long long",
            "even bigger (at least 64 bits)",
            "long long big = 5000000000LL;"
          ],
          [
            "signed",
            "can store negative and positive (default for int)",
            "signed int t = -5;"
          ],
          [
            "unsigned",
            "only 0 and positive; doubles the positive range",
            "unsigned int u = 5;"
          ]
        ]
      },
      "dryRunTable": {
        "headers": [
          "Bits",
          "Signed range (-2^(n-1) to 2^(n-1)-1)",
          "Unsigned range (0 to 2^n - 1)",
          "Signed vs Unsigned Behavior"
        ],
        "rows": [
          [
            "8",
            "-128 to 127",
            "0 to 255",
            "Signed: negative yes | Unsigned: negative no"
          ],
          [
            "16",
            "-32,768 to 32,767",
            "0 to 65,535",
            "Past limit (signed): undefined behaviour (do not rely on it)"
          ],
          [
            "32",
            "-2,147,483,648 to 2,147,483,647",
            "0 to 4,294,967,295",
            "Past limit (unsigned): wraps around like an odometer (999 -> 000)"
          ],
          [
            "64",
            "-9,223,372,036,854,775,808 to 9,223,372,036,854,775,807",
            "0 to 18,446,744,073,709,551,615",
            "Use signed: default for most numbers | unsigned: non-negative / bit work"
          ]
        ]
      }
    },
    {
      "id": "type-size-and-range",
      "title": "Type Size and Range (sizeof, Platform Differences & <climits>)",
      "content": "The sizeof operator gives the size, in bytes, of a type or a variable. (A byte is 8 bits on all common computers.) Syntax: sizeof(type) or sizeof(variable).\n\nWhy can sizes vary? The C++ standard only promises minimums and an order, so the language can run on many kinds of computers.\n\nTip: Need a big number (above about 2 billion)? Use long long. Need an exact size? Use int32_t / int64_t from <cstdint>.",
      "comparisonTable": {
        "headers": [
          "Guaranteed by C++ Standard",
          "Not Guaranteed (Platform Dependent)"
        ],
        "rows": [
          [
            "sizeof(char) == 1",
            "Exact number of bytes for each type."
          ],
          [
            "short >= 16 bits, int >= 16 bits",
            "Example: long is 4 bytes on 64-bit Windows"
          ],
          [
            "long >= 32 bits, long long >= 64 bits",
            "but 8 bytes on 64-bit Linux/macOS."
          ],
          [
            "short <= int <= long <= long long (in size)",
            "Sizes above may differ across compilers/machines."
          ]
        ]
      },
      "codeBlocks": [
        {
          "caption": "Checking Type & Variable Sizes with sizeof (Page 8)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"char      : \" << sizeof(char) << \"\\n\";\n    cout << \"bool      : \" << sizeof(bool) << \"\\n\";\n    cout << \"short     : \" << sizeof(short) << \"\\n\";\n    cout << \"int       : \" << sizeof(int) << \"\\n\";\n    cout << \"long      : \" << sizeof(long) << \"\\n\";\n    cout << \"long long : \" << sizeof(long long) << \"\\n\";\n    cout << \"float     : \" << sizeof(float) << \"\\n\";\n    cout << \"double    : \" << sizeof(double) << \"\\n\";\n    int marks = 90;\n    cout << \"marks     : \" << sizeof(marks) << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "char      : 1\nbool      : 1\nshort     : 2\nint       : 4\nlong      : 8\nlong long : 8\nfloat     : 4\ndouble    : 8\nmarks     : 4",
          "explanation": "Output above is from g++ 13 on 64-bit Linux (your computer may print different numbers for some lines). Line 5: sizeof(char) is always 1 by definition. Line 14-15: works on a variable too: marks is an int, so 4."
        },
        {
          "caption": "<climits> Constants (INT_MIN, INT_MAX, UINT_MAX) & Unsigned Wrap (Page 9)",
          "code": "#include <iostream>\n#include <climits>\nusing namespace std;\n\nint main() {\n    cout << \"int min      : \" << INT_MIN << \"\\n\";\n    cout << \"int max      : \" << INT_MAX << \"\\n\";\n    cout << \"unsigned max : \" << UINT_MAX << \"\\n\";\n    unsigned int u = 0;\n    u = u - 1;\n    cout << \"0 - 1        : \" << u << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "int min      : -2147483648\nint max      : 2147483647\nunsigned max : 4294967295\n0 - 1        : 4294967295",
          "explanation": "Line 2: <climits> provides INT_MAX, INT_MIN, UINT_MAX. Line 10-11: unsigned 0 minus 1 cannot be negative, so it wraps to the largest value (4294967295)."
        }
      ]
    },
    {
      "id": "constants",
      "title": "Constants (const vs constexpr)",
      "content": "A constant is a value that must not change. Two kinds: literals written directly (10, 3.5, 'A', \"hi\", true) and named constants made with const or constexpr.\n\nWhy use named constants?\n• No \"magic numbers\": PASS_MARK explains itself, 40 does not.\n• Change it in one place and the whole program updates.\n• The compiler stops accidental changes.\n• const: set once at creation and never changed after. It must be initialized: const int N; is an error.\n• constexpr: the value must be known by the compiler before the program runs. It is automatically const.\n\nCareful! PASS_MARK = 50; after declaring const int PASS_MARK = 40; is a compile error: \"assignment of read-only variable\".",
      "comparisonTable": {
        "headers": [
          "Feature",
          "const",
          "constexpr"
        ],
        "rows": [
          [
            "Value known",
            "may be decided while running",
            "must be known at compile time"
          ],
          [
            "Can change later?",
            "no",
            "no"
          ],
          [
            "As array size",
            "only if its value is a compile-time constant",
            "always OK"
          ],
          [
            "Use for",
            "values that must not change",
            "fixed numbers: sizes, limits, PASS_MARK"
          ]
        ]
      },
      "codeBlocks": [
        {
          "caption": "Using const & constexpr (Page 10)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    const int PASS_MARK = 40;\n    constexpr int MAX_STUDENTS = 5;\n    int marks = 35;\n\n    cout << \"Pass mark: \" << PASS_MARK << \"\\n\";\n    cout << \"Max students: \" << MAX_STUDENTS << \"\\n\";\n    if (marks >= PASS_MARK) cout << \"Pass\\n\";\n    else cout << \"Fail\\n\";\n    return 0;\n}",
          "expectedOutput": "Pass mark: 40\nMax students: 5\nFail",
          "explanation": "Line 5: a read-only constant. Line 6: a compile-time constant (fine for sizes). Line 11: marks is 35, which is below 40, so \"Fail\"."
        }
      ]
    },
    {
      "id": "type-conversion",
      "title": "Type Conversion (Implicit Conversion & Explicit static_cast)",
      "content": "Type conversion means turning a value of one type into another. It happens in two ways.\n\n1. Implicit conversion (automatic): The compiler converts for you. Safe when going to a bigger type, risky when going to a smaller one (information can be lost).\n• double d = 7; becomes 7.0 (safe: int to double).\n• int x = 9.99; becomes 9 (the decimal part is cut off, not rounded).\n• 'A' + 1 gives 66: the char becomes an int before adding.\n• bool b = 25; gives true (any non-zero is true).\nPromotion ladder (smaller / simpler -> bigger / wider): bool -> char -> short -> int -> long -> long long -> float -> double -> long double. In a mixed expression the smaller side is converted up.\n\nCareful! Integer division trap: if both sides are ints the answer is an int. 7 / 2 is 3, not 3.5. Even double avg = 7 / 2; stores 3, because the division happens before the storing.\n\n2. Explicit conversion (casting): You tell the compiler exactly what to do: static_cast<type>(value). The old C style (double)x also works, but static_cast is clearer and safer.\n\nRemember: A cast works only for that expression. The variable keeps its own type. Cast an operand before dividing: static_cast<double>(total) / n is right, static_cast<double>(total / n) is too late (the integer division is already done). To round a decimal use round() from <cmath>.",
      "comparisonTable": {
        "headers": [
          "",
          "Implicit",
          "Explicit (static_cast)"
        ],
        "rows": [
          [
            "Who decides",
            "compiler",
            "programmer"
          ],
          [
            "Written in code?",
            "no",
            "yes: static_cast<int>(x)"
          ],
          [
            "Risk",
            "silent data loss may go unnoticed",
            "shows clearly that you meant it"
          ]
        ]
      },
      "dryRunTable": {
        "headers": [
          "Expression",
          "Result",
          "Why"
        ],
        "rows": [
          [
            "static_cast<int>(-3.9)",
            "-3",
            "cuts toward zero (does not round)"
          ],
          [
            "static_cast<char>(66)",
            "'B'",
            "66 is the code for B"
          ],
          [
            "7 / 2.0",
            "3.5",
            "int becomes double"
          ]
        ]
      },
      "codeBlocks": [
        {
          "caption": "Implicit Conversion vs static_cast (Page 12)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 7, b = 2;\n    cout << \"a / b          = \" << a / b << \"\\n\";\n    cout << \"a / 2.0        = \" << a / 2.0 << \"\\n\";\n    cout << \"cast a, then / = \" << static_cast<double>(a) / b << \"\\n\";\n\n    double price = 9.99;\n    int whole = price;\n    cout << \"9.99 in an int = \" << whole << \"\\n\";\n\n    char c = 'A';\n    cout << \"c + 1          = \" << c + 1 << \"\\n\";\n    cout << \"char of c + 1  = \" << static_cast<char>(c + 1) << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "a / b          = 3\na / 2.0        = 3.5\ncast a, then / = 3.5\n9.99 in an int = 9\nc + 1          = 66\nchar of c + 1  = B",
          "explanation": "Line 6: a / b: int / int, so the answer is 3. Line 7: a / 2.0: a becomes 7.0 first, so 3.5. Line 8: cast a to double first, then divide: 3.5. Line 11-12: double stored in int: the .99 is dropped. Line 15: 'A' is 65, so c + 1 is the int 66. Line 16: cast the 66 back to char to print the letter B."
        }
      ]
    },
    {
      "id": "practical-examples",
      "title": "Practical Examples: Student Record & Total/Average Dry Run",
      "content": "Example 1 designs a complete student record (name, age, marks, grade, passed). Example 2 demonstrates calculating total and average and traces execution step by step.\n\nRemember: At step 5, total and average did not update by themselves. A variable only changes when you assign to it again.",
      "comparisonTable": {
        "headers": [
          "Information (Example 1)",
          "Type",
          "Why"
        ],
        "rows": [
          [
            "name",
            "string",
            "text"
          ],
          [
            "age",
            "int",
            "whole number"
          ],
          [
            "marks",
            "double",
            "may have a decimal (87.5)"
          ],
          [
            "grade",
            "char",
            "one letter"
          ],
          [
            "passed",
            "bool",
            "yes/no"
          ]
        ]
      },
      "codeBlocks": [
        {
          "caption": "Example 1: Student Record with boolalpha (Page 14)",
          "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"Asha\";\n    int age = 19;\n    double marks = 87.5;\n    char grade = 'A';\n    bool passed = marks >= 40;\n\n    cout << \"Name   : \" << name << \"\\n\";\n    cout << \"Age    : \" << age << \"\\n\";\n    cout << \"Marks  : \" << marks << \"\\n\";\n    cout << \"Grade  : \" << grade << \"\\n\";\n    cout << \"Passed : \" << passed << \"\\n\";\n    cout << \"Passed : \" << boolalpha << passed << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "Name   : Asha\nAge    : 19\nMarks  : 87.5\nGrade  : A\nPassed : 1\nPassed : true",
          "explanation": "Line 10: marks >= 40 is true or false; that result is stored in the bool passed. Line 16: passed prints as 1 (true). Line 17: boolalpha switches printing to the words true/false."
        },
        {
          "caption": "Example 2: Total & Average Computation (Page 15)",
          "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int maths = 80;\n    int science = 70;\n    int total = maths + science;\n    double average = total / 2.0;\n    maths = 90;\n    total = maths + science;\n    average = total / 2.0;\n    cout << total << \" \" << average << \"\\n\";\n    return 0;\n}",
          "expectedOutput": "160 80",
          "explanation": "Variables are updated sequentially. Reassigning maths at line 9 does not automatically recompute total until line 10 explicitly runs total = maths + science;."
        }
      ],
      "dryRunTable": {
        "headers": [
          "Step",
          "Line run",
          "maths",
          "science",
          "total",
          "average"
        ],
        "rows": [
          [
            "1",
            "int maths = 80;",
            "80",
            "-",
            "-",
            "-"
          ],
          [
            "2",
            "int science = 70;",
            "80",
            "70",
            "-",
            "-"
          ],
          [
            "3",
            "int total = maths + science;",
            "80",
            "70",
            "150",
            "-"
          ],
          [
            "4",
            "double average = total / 2.0;",
            "80",
            "70",
            "150",
            "75"
          ],
          [
            "5",
            "maths = 90;",
            "90",
            "70",
            "150",
            "75"
          ],
          [
            "6",
            "total = maths + science;",
            "90",
            "70",
            "160",
            "75"
          ],
          [
            "7",
            "average = total / 2.0;",
            "90",
            "70",
            "160",
            "80"
          ]
        ]
      }
    },
    {
      "id": "error-kinds-summary",
      "title": "Common Mistakes Overview: 3 Kinds of Errors",
      "content": "Understanding whether a bug is a Compiler error, Runtime error, or Logical error helps you diagnose issues rapidly. See all 7 Wrong/Correct code comparisons in the Common Mistakes section below.",
      "comparisonTable": {
        "headers": [
          "Kind of error",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "Compiler error",
            "code breaks the rules; the program does not build",
            "missing ; , bad name"
          ],
          [
            "Runtime error",
            "builds fine, but fails while running",
            "integer divide by zero (usually crashes)"
          ],
          [
            "Logical error",
            "builds and runs, but the answer is wrong",
            "7 / 2 gives 3 when you wanted 3.5"
          ]
        ]
      }
    }
  ],
  "commonMistakes": [
    {
      "mistake": "1. Invalid names [compiler error]",
      "problem": "Wrong:\nint 2marks = 90;\nint new = 5;\nint my-score = 7;\nWhy: names cannot start with a digit, be a keyword, or contain - .",
      "correction": "Correct:\nint marks2 = 90;\nint newValue = 5;\nint myScore = 7;"
    },
    {
      "mistake": "2. Double quotes for a char [compiler error]",
      "problem": "Wrong:\nchar grade = \"A\";\nWhy: \"A\" is text (a string); a char needs single quotes.",
      "correction": "Correct:\nchar grade = 'A';"
    },
    {
      "mistake": "3. Wrong case [compiler error]",
      "problem": "Wrong:\nint Marks = 50;\ncout << marks;\nWhy: C++ is case-sensitive; marks was never declared.",
      "correction": "Correct:\nint Marks = 50;\ncout << Marks;"
    },
    {
      "mistake": "4. Decimal in an int / integer division [logical error]",
      "problem": "Wrong:\nint price = 9.99;    // stores 9\ndouble avg = 7 / 2;  // stores 3\nWhy: an int has no decimal part, and int / int gives an int.",
      "correction": "Correct:\ndouble price = 9.99;\ndouble avg = 7 / 2.0; // 3.5"
    },
    {
      "mistake": "5. Using a variable before giving it a value [logical error / undefined]",
      "problem": "Wrong:\nint total;\ntotal = total + 10;\nWhy: an uninitialized variable holds garbage, so the result is unpredictable. (The compiler may warn.)",
      "correction": "Correct:\nint total = 0;\ntotal = total + 10;"
    },
    {
      "mistake": "6. Changing a const [compiler error]",
      "problem": "Wrong:\nconst int MAX = 5;\nMAX = 10;\nWhy: a const is read-only after initialization.",
      "correction": "Correct:\nconst int MAX = 5;\nint limit = 10; // use a normal variable if it must change"
    },
    {
      "mistake": "7. Number too big for int [logical error (overflow)]",
      "problem": "Wrong:\nint big = 2147483647;\nbig = big + 1;\nWhy: signed int overflow is undefined behaviour; use a bigger type.",
      "correction": "Correct:\nlong long big = 2147483647;\nbig = big + 1; // 2147483648"
    }
  ],
  "dsaConnection": {
    "explanation": "Data structures are built from variables. The type you pick decides how much memory is used and how big the values can be.\n\n• Arrays (many variables of one type in a row): int marks[5] is 5 ints side by side (indexed 0 to 4). 5 ints x 4 bytes = 20 bytes. Dry run: i=0 -> 70 (total 70), i=1 -> 85 (total 155), i=2 -> 60 (total 215), i=3 -> 90 (total 305), i=4 -> 45 (total 350). Output: Total : 350, Average : 70, Bytes : 20.\n• Stack (just integers and an array): A stack (LIFO) can be built from int st[CAPACITY] (using constexpr int CAPACITY = 100;) plus one int variable top = -1 (-1 means empty, index 0 is a real slot).\n• Linked lists and queues (preview): Each node of a linked list stores a data variable (like an int) plus a link to the next node. A queue keeps int variables such as front, rear and size to track its items.\n• Tip (DSA habits): use long long for sums that may pass 2 billion; use constexpr for sizes; use double only when decimals are needed.\n• Careful! Unsigned trap: for (unsigned i = n - 1; i >= 0; i--) never ends, because an unsigned number is never below 0 (at 0 it wraps to a huge value).",
    "codeExample": "// 1. Arrays: many variables of one type in a row (Page 18)\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks[5] = {70, 85, 60, 90, 45};\n    int total = 0;\n    for (int i = 0; i < 5; i++) {\n        total = total + marks[i];\n    }\n    double average = static_cast<double>(total) / 5;\n    cout << \"Total   : \" << total << \"\\n\";    // 350\n    cout << \"Average : \" << average << \"\\n\";  // 70\n    cout << \"Bytes   : \" << sizeof(marks) << \"\\n\"; // 20\n    return 0;\n}\n\n// 2. Stack: just integers and an array (Page 19)\n/*\nconstexpr int CAPACITY = 100;\nint st[CAPACITY];\nint top = -1; // -1 means the stack is empty\ntop = top + 1; st[top] = 7;\ntop = top + 1; st[top] = 12;\ncout << \"top index: \" << top << \"\\n\";      // 1\ncout << \"top value: \" << st[top] << \"\\n\";  // 12\n*/",
    "structureUsage": [
      {
        "structure": "Arrays (Contiguous Memory)",
        "usage": "int marks[5] = {70, 85, 60, 90, 45}; (20 bytes total) — Line 6: total starts at 0; Line 10: static_cast<double>(total) / 5."
      },
      {
        "structure": "Stack (Array + top Index)",
        "usage": "constexpr int CAPACITY = 100; int st[CAPACITY]; int top = -1; — Pushing 7 then 12 yields top index: 1, top value: 12."
      },
      {
        "structure": "Linked Lists & Queues (Preview)",
        "usage": "Linked list node stores data (int) + next link; Queue tracks front, rear, and size int variables."
      },
      {
        "structure": "DSA Habits & Unsigned Trap",
        "usage": "Use long long for sums > 2B, constexpr for sizes, double only for decimals. Never write for (unsigned i = n - 1; i >= 0; i--)."
      }
    ]
  },
  "practiceQuestions": [
    {
      "id": "Q1",
      "type": "conceptual",
      "question": "Q1. What is a variable? Explain the difference between declaring and initializing it.",
      "correctAnswer": "Declaring creates it (int age;); initializing gives it its first value (int age = 19;).",
      "explanation": "A variable is a named place in memory that stores a value which can change. Declaring creates it (int age;); initializing gives it its first value (int age = 19;)."
    },
    {
      "id": "Q2",
      "type": "conceptual",
      "question": "Q2. Give two reasons why C++ needs a data type for every variable.",
      "correctAnswer": "(1) How much memory to reserve. (2) Allowed values/operations and how to read stored bits.",
      "explanation": "(1) It tells the compiler how much memory to reserve. (2) It says what kind of values and operations are allowed / how to read the stored bits."
    },
    {
      "id": "Q3",
      "type": "conceptual",
      "question": "Q3. Which of these are valid names? student_age, 2ndYear, marks1, my-score, double, Total. Give a reason for each invalid one.",
      "correctAnswer": "Valid: student_age, marks1, Total. Invalid: 2ndYear, my-score, double.",
      "explanation": "Valid: student_age, marks1, Total. Invalid: 2ndYear (starts with a digit), my-score (hyphen is a symbol), double (keyword)."
    },
    {
      "id": "Q4",
      "type": "conceptual",
      "question": "Q4. Choose a type for: roll number, average marks, grade letter, \"fee paid?\". What is the difference between 'A' and \"A\"?",
      "correctAnswer": "roll number int; average double; grade char; fee paid bool.",
      "explanation": "roll number int; average double; grade char; fee paid bool. 'A' is one char; \"A\" is a string (text)."
    },
    {
      "id": "Q5",
      "type": "conceptual",
      "question": "Q5. Why can sizeof(long) differ between computers? Which header gives INT_MAX?",
      "correctAnswer": "Standard gives minimums only; <climits> gives INT_MAX.",
      "explanation": "The standard only gives minimum sizes, so compilers choose what suits the machine (long is 4 bytes on 64-bit Windows, 8 on 64-bit Linux). <climits> gives INT_MAX."
    },
    {
      "id": "P1",
      "type": "predict_output",
      "question": "P1. Predict the output:",
      "codeSnippet": "int a = 9, b = 4;\ncout << a / b << \" \" << static_cast<double>(a) / b;",
      "correctAnswer": "2 2.25",
      "explanation": "Output: 2 2.25. int / int = 2 (decimal dropped). After casting a to double, 9.0 / 4 = 2.25."
    },
    {
      "id": "P2",
      "type": "predict_output",
      "question": "P2. Predict the output (hint: 'C' has code 67):",
      "codeSnippet": "char c = 'C';\ncout << c << \" \" << c + 1 << \" \" << static_cast<char>(c + 1);",
      "correctAnswer": "C 68 D",
      "explanation": "Output: C 68 D. A char alone prints as a letter; c + 1 is the int 68; casting 68 back to char gives D."
    },
    {
      "id": "P3",
      "type": "predict_output",
      "question": "P3. Predict the output:",
      "codeSnippet": "double d = 9.99;\nint n = d;\nbool ok = n;\ncout << n << \" \" << ok;",
      "correctAnswer": "9 1",
      "explanation": "Output: 9 1. 9.99 is cut to 9 when stored in an int; non-zero 9 becomes true, printed as 1."
    },
    {
      "id": "E1",
      "type": "find_error",
      "question": "E1. Find and correct the error (3 compiler errors):",
      "codeSnippet": "// Wrong:\nint 1stMark = 80;\nchar grade = \"B\";\nfloat Pi = 3.14;\ncout << pi;",
      "correctAnswer": "int firstMark = 80; char grade = 'B'; cout << Pi;",
      "explanation": "Fix: int firstMark = 80; (digit first), char grade = 'B'; (single quotes), cout << Pi; (case-sensitive: Pi is not pi)."
    },
    {
      "id": "E2",
      "type": "find_error",
      "question": "E2. Find and correct the error (builds fine but prints 8, wanted 8.5):",
      "codeSnippet": "// Wrong:\nint total = 17;\nint students = 2;\ndouble average = total / students;\ncout << average;",
      "correctAnswer": "static_cast<double>(total) / students",
      "explanation": "Logical error: int / int gives 8. Fix: static_cast<double>(total) / students which prints 8.5."
    },
    {
      "id": "C1",
      "type": "coding",
      "question": "C1. Coding Exercise: Store a student's name (string), roll number, marks in 3 subjects. Print the total, the average (as a double) and whether the average is at least 40.",
      "codeSnippet": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"Ravi\";\n    int rollNo = 12;\n    int m1 = 70, m2 = 80, m3 = 90;\n    int total = m1 + m2 + m3;\n    double average = total / 3.0;\n    bool passed = average >= 40;\n\n    cout << \"Name    : \" << name << \"\\n\";\n    cout << \"Roll No : \" << rollNo << \"\\n\";\n    cout << \"Total   : \" << total << \"\\n\";\n    cout << \"Average : \" << average << \"\\n\";\n    cout << \"Passed  : \" << boolalpha << passed << \"\\n\";\n    return 0;\n}",
      "correctAnswer": "Name : Ravi, Roll No : 12, Total : 240, Average : 80, Passed : true",
      "explanation": "C1 solution (compiled and run) Output: Name : Ravi | Roll No : 12 | Total : 240 | Average : 80 | Passed : true"
    },
    {
      "id": "C2",
      "type": "coding",
      "question": "C2. Coding Exercise: Convert 37 degrees Celsius to Fahrenheit using F = C x 9 / 5 + 32. Make sure the answer keeps its decimal part.",
      "codeSnippet": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int celsius = 37;\n    double fahrenheit = celsius * 9.0 / 5 + 32;\n    cout << \"Fahrenheit: \" << fahrenheit << \"\\n\";\n    return 0;\n}",
      "correctAnswer": "Fahrenheit: 98.6",
      "explanation": "C2 solution (compiled and run) Output: Fahrenheit: 98.6. Using 9.0 makes the maths use decimals. With only ints, 37 * 9 / 5 + 32 would give 98, losing the .6."
    }
  ],
  "quickRevision": {
    "terms": [
      {
        "term": "Data / Variable",
        "remember": "Data: facts a program uses. Variable: named memory location holding a changeable value."
      },
      {
        "term": "Identifier / Keyword",
        "remember": "Identifier: the name you give. Keyword: a reserved word."
      },
      {
        "term": "Data type / Constant",
        "remember": "Data type: kind of value + size + allowed operations. Constant: value that cannot change after it is set."
      },
      {
        "term": "sizeof / Conversion",
        "remember": "sizeof: operator giving size in bytes. Implicit conversion: automatic; explicit cast: written by you."
      },
      {
        "term": "type name; // declare",
        "remember": "Syntax summary: declare variable (reserves memory)."
      },
      {
        "term": "type name = value; // declare + initialize",
        "remember": "Syntax summary: create and set initial value together."
      },
      {
        "term": "name = value; // assign",
        "remember": "Syntax summary: update existing variable value."
      },
      {
        "term": "const type NAME = value;",
        "remember": "Constant (constexpr type NAME = value; for compile-time constant)."
      },
      {
        "term": "sizeof(type_or_variable) / static_cast<type>(value)",
        "remember": "Size in bytes / explicit conversion."
      }
    ],
    "rules": [
      "Important rules: Names: letters, digits, underscore; not first digit; no keywords; case-sensitive.",
      "Important rules: 'A' = char, \"A\" = string.",
      "Important rules: Always initialize variables.",
      "Important rules: int / int = int. Use a decimal literal or a cast for decimal answers.",
      "Important rules: Sizes vary by compiler/computer; check with sizeof. Use long long for big values.",
      "Important rules: A decimal stored in an int is cut off (not rounded).",
      "Key point: Type first, then name, then (ideally) a value.",
      "Key point: A variable only changes when you assign to it.",
      "Key point: Casts change the expression, not the variable.",
      "Key point: Pick the smallest type that is safe, but never risk overflow."
    ]
  },
  "furtherLearning": {
    "nextTopic": "F02: Input and Output (cin and cout), then Operators and Expressions",
    "nextTopicId": "F02",
    "references": [
      {
        "title": "GeeksforGeeks: C++ Data Types",
        "url": "https://www.geeksforgeeks.org/cpp/cpp-data-types/"
      },
      {
        "title": "W3Schools: C++ Variables",
        "url": "https://www.w3schools.com/cpp/cpp_variables.asp"
      },
      {
        "title": "W3Schools: C++ Data Types",
        "url": "https://www.w3schools.com/cpp/cpp_data_types.asp"
      },
      {
        "title": "cplusplus.com: Variables and Types Tutorial",
        "url": "https://cplusplus.com/doc/tutorial/variables/"
      }
    ]
  },
  "pdfDownload": {
    "path": "https://abmjgjyniyynjiftzlwd.supabase.co/storage/v1/object/public/course-notes/F01_Variables_and_Data_Types_Handwritten_Notes.pdf",
    "filename": "F01_Variables_and_Data_Types_Handwritten_Notes.pdf"
  }
};
