// TraceON Basic Diagnostic Question Bank (v1.0.0)
// 30 Objective / Tracing Questions + 2 Practical Coding Tasks
// Generated from initial-assessment/basic/basic_bank_v1.json

export interface DiagnosticOption {
  id: string;
  text: string;
  misconception: string | null;
}

export interface DiagnosticQuestion {
  id: string;
  section: string;
  format: string;
  difficulty: number;
  concepts: string[];
  skills: Record<string, number>;
  stem: string;
  code?: string[];
  expected_output?: string;
  options: DiagnosticOption[];
  answer: string;
  explanation: string;
}

export interface CodingTaskTestCase {
  category: string;
  input: string;
  expected: string;
}

export interface DiagnosticCodingTask {
  id: string;
  title: string;
  difficulty: number;
  concepts: string[];
  skills: Record<string, number>;
  statement: string;
  input_format: string;
  output_format: string;
  constraints: string;
  starter_code: string[];
  reference_solution: string[];
  complexity: { time: string; space: string };
  tests: CodingTaskTestCase[];
  rubric: {
    correctness: number;
    edge_cases: number;
    efficiency: number;
    code_quality: number;
  };
}

export interface DiagnosticBank {
  bank_id: string;
  version: string;
  title: string;
  language: string;
  status?: string;
  source_note?: string;
  total_items?: number;
  time_limit_minutes?: number;
  rubric?: {
    passing_score?: number;
    tier_thresholds?: Record<string, number>;
  };
  skills?: Record<string, string>;
  concepts: string[];
  questions: DiagnosticQuestion[];
  coding_tasks: DiagnosticCodingTask[];
}

export const BASIC_DIAGNOSTIC_BANK: DiagnosticBank = {
  "bank_id": "traceon-diagnostic-basic",
  "version": "1.0.0",
  "title": "TraceON Foundation Check",
  "language": "C++17",
  "status": "draft-pending-pilot",
  "source_note": "All questions are original. External platforms were used only as references for topic coverage and difficulty calibration.",
  "skills": {
    "knowledge": "Recalls and applies definitions and concepts",
    "tracing": "Predicts program behaviour by stepping through code",
    "debugging": "Finds and explains faulty logic or boundaries",
    "reasoning": "Chooses approaches and analyses efficiency",
    "implementation": "Writes working code independently"
  },
  "concepts": [
    "variables_types",
    "operators",
    "conditionals",
    "loops",
    "functions",
    "parameter_passing",
    "array_basics",
    "array_traversal",
    "array_search_aggregate",
    "edge_cases",
    "complexity",
    "pointers",
    "linked_list",
    "stack",
    "queue",
    "problem_solving"
  ],
  "questions": [
    {
      "id": "BAS-001",
      "section": "A",
      "format": "mcq",
      "difficulty": 1,
      "concepts": [
        "variables_types"
      ],
      "skills": {
        "knowledge": 1.0
      },
      "stem": "You need a variable to store the average of three integer marks, such as 82, 77 and 90, without losing the fractional part. Which declaration is most suitable?",
      "options": [
        {
          "id": "a",
          "text": "int avg;",
          "misconception": "Believes int can hold fractional values"
        },
        {
          "id": "b",
          "text": "double avg;",
          "misconception": null
        },
        {
          "id": "c",
          "text": "char avg;",
          "misconception": "Confuses char with a general small-number type"
        },
        {
          "id": "d",
          "text": "bool avg;",
          "misconception": "Does not distinguish true/false from numeric storage"
        }
      ],
      "answer": "b",
      "explanation": "An average of integers is generally fractional, so a floating-point type such as double is needed."
    },
    {
      "id": "BAS-002",
      "section": "A",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "operators",
        "variables_types"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    cout << (7 / 2 * 2.0 + 7 % 3);",
        "    return 0;",
        "}"
      ],
      "expected_output": "7",
      "options": [
        {
          "id": "a",
          "text": "6",
          "misconception": "Ignores the remainder term"
        },
        {
          "id": "b",
          "text": "7",
          "misconception": null
        },
        {
          "id": "c",
          "text": "8",
          "misconception": "Uses real division 7/2 = 3.5 instead of integer division"
        },
        {
          "id": "d",
          "text": "9",
          "misconception": "Evaluates 7 % 3 incorrectly"
        }
      ],
      "answer": "b",
      "explanation": "7/2 is integer division = 3. 3*2.0 = 6.0. 7%3 = 1. Total = 7.0, which prints as 7."
    },
    {
      "id": "BAS-003",
      "section": "A",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "conditionals"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int x = 15;",
        "    if (x > 10) {",
        "        if (x % 2 == 0) cout << \"A\";",
        "        else if (x % 5 == 0) cout << \"B\";",
        "        else cout << \"C\";",
        "    } else cout << \"D\";",
        "    cout << \"E\";",
        "    return 0;",
        "}"
      ],
      "expected_output": "BE",
      "options": [
        {
          "id": "a",
          "text": "B",
          "misconception": "Forgets the statement after the if/else block always runs"
        },
        {
          "id": "b",
          "text": "CE",
          "misconception": "Skips the else-if condition"
        },
        {
          "id": "c",
          "text": "BE",
          "misconception": null
        },
        {
          "id": "d",
          "text": "DE",
          "misconception": "Misreads the outer condition"
        }
      ],
      "answer": "c",
      "explanation": "15 > 10 so the outer branch runs. 15 is odd, and 15 % 5 == 0, so B prints. E then prints unconditionally."
    },
    {
      "id": "BAS-004",
      "section": "A",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "loops"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int sum = 0;",
        "    for (int i = 1; i <= 10; i++) {",
        "        if (i % 3 == 0) continue;",
        "        if (i > 7) break;",
        "        sum += i;",
        "    }",
        "    cout << sum;",
        "    return 0;",
        "}"
      ],
      "expected_output": "19",
      "options": [
        {
          "id": "a",
          "text": "12",
          "misconception": "Stops the loop too early"
        },
        {
          "id": "b",
          "text": "28",
          "misconception": "Ignores the effect of continue"
        },
        {
          "id": "c",
          "text": "37",
          "misconception": "Ignores the effect of break"
        },
        {
          "id": "d",
          "text": "19",
          "misconception": null
        }
      ],
      "answer": "d",
      "explanation": "Added values: 1, 2, 4, 5, 7. Multiples of 3 are skipped, and the loop breaks at i = 8. Sum = 19."
    },
    {
      "id": "BAS-005",
      "section": "A",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "functions"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int f(int a, int b) { return a * b + 1; }",
        "int main() {",
        "    cout << f(f(1, 2), 3);",
        "    return 0;",
        "}"
      ],
      "expected_output": "10",
      "options": [
        {
          "id": "a",
          "text": "7",
          "misconception": "Mis-evaluates nested call order"
        },
        {
          "id": "b",
          "text": "9",
          "misconception": "Forgets the +1 in the outer call"
        },
        {
          "id": "c",
          "text": "10",
          "misconception": null
        },
        {
          "id": "d",
          "text": "6",
          "misconception": "Ignores return value of inner call"
        }
      ],
      "answer": "c",
      "explanation": "f(1,2) = 1*2+1 = 3. Then f(3,3) = 3*3+1 = 10."
    },
    {
      "id": "BAS-006",
      "section": "B",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "loops",
        "conditionals"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print? (A trailing space is not significant.)",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    for (int i = 0; i < 5; i++) {",
        "        cout << (i % 2 ? i * i : i) << \" \";",
        "    }",
        "    return 0;",
        "}"
      ],
      "expected_output": "0 1 2 9 4",
      "options": [
        {
          "id": "a",
          "text": "0 1 4 9 16",
          "misconception": "Squares every value"
        },
        {
          "id": "b",
          "text": "0 1 2 9 4",
          "misconception": null
        },
        {
          "id": "c",
          "text": "0 1 2 3 4",
          "misconception": "Ignores the conditional operator"
        },
        {
          "id": "d",
          "text": "1 9",
          "misconception": "Prints only odd-indexed results"
        }
      ],
      "answer": "b",
      "explanation": "Odd i (1 and 3) print i*i = 1 and 9. Even i (0, 2, 4) print i."
    },
    {
      "id": "BAS-007",
      "section": "B",
      "format": "find_error",
      "difficulty": 2,
      "concepts": [
        "array_basics",
        "edge_cases"
      ],
      "skills": {
        "debugging": 1.0
      },
      "stem": "This code is meant to fill an array with 0, 1, 2, 3, 4. What is the problem?",
      "code": [
        "int a[5];",
        "for (int i = 0; i <= 5; i++) {",
        "    a[i] = i;",
        "}"
      ],
      "options": [
        {
          "id": "a",
          "text": "The array should be declared with size 6.",
          "misconception": "Changes the data to fit a wrong loop"
        },
        {
          "id": "b",
          "text": "The loop writes a[5], which is outside the array bounds.",
          "misconception": null
        },
        {
          "id": "c",
          "text": "The loop should start from 1.",
          "misconception": "Believes arrays are 1-indexed"
        },
        {
          "id": "d",
          "text": "Arrays cannot be filled using a loop.",
          "misconception": "Misunderstands array assignment"
        }
      ],
      "answer": "b",
      "explanation": "Valid indices for a size-5 array are 0 to 4. Using i <= 5 writes to a[5], which is undefined behaviour."
    },
    {
      "id": "BAS-008",
      "section": "B",
      "format": "find_error",
      "difficulty": 1,
      "concepts": [
        "array_traversal",
        "loops"
      ],
      "skills": {
        "debugging": 1.0
      },
      "stem": "This code should print every element of an array a of size n. What is wrong?",
      "code": [
        "for (int i = 1; i < n; i++) {",
        "    cout << a[i] << \" \";",
        "}"
      ],
      "options": [
        {
          "id": "a",
          "text": "It skips the first element a[0].",
          "misconception": null
        },
        {
          "id": "b",
          "text": "It reads past the end of the array.",
          "misconception": "Confuses < n with <= n"
        },
        {
          "id": "c",
          "text": "It prints the elements in reverse.",
          "misconception": "Misreads loop direction"
        },
        {
          "id": "d",
          "text": "Nothing is wrong.",
          "misconception": "Does not check the starting index"
        }
      ],
      "answer": "a",
      "explanation": "Indices run from 0 to n-1. Starting at 1 omits a[0]."
    },
    {
      "id": "BAS-009",
      "section": "B",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "parameter_passing",
        "functions"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "void a(int x) { x += 10; }",
        "void b(int &x) { x += 10; }",
        "int main() {",
        "    int v = 1;",
        "    a(v);",
        "    b(v);",
        "    cout << v;",
        "    return 0;",
        "}"
      ],
      "expected_output": "11",
      "options": [
        {
          "id": "a",
          "text": "1",
          "misconception": "Thinks neither function changes v"
        },
        {
          "id": "b",
          "text": "11",
          "misconception": null
        },
        {
          "id": "c",
          "text": "21",
          "misconception": "Thinks both functions change v"
        },
        {
          "id": "d",
          "text": "10",
          "misconception": "Confuses the starting value"
        }
      ],
      "answer": "b",
      "explanation": "a receives a copy, so v is unchanged. b receives a reference, so v becomes 11."
    },
    {
      "id": "BAS-010",
      "section": "C",
      "format": "complexity",
      "difficulty": 1,
      "concepts": [
        "complexity",
        "loops"
      ],
      "skills": {
        "reasoning": 1.0
      },
      "stem": "What is the time complexity of this code in terms of n?",
      "code": [
        "long long sum = 0;",
        "for (int i = 0; i < n; i++) {",
        "    sum += a[i];",
        "}"
      ],
      "options": [
        {
          "id": "a",
          "text": "O(1)",
          "misconception": "Ignores the loop"
        },
        {
          "id": "b",
          "text": "O(log n)",
          "misconception": "Confuses loops with halving"
        },
        {
          "id": "c",
          "text": "O(n)",
          "misconception": null
        },
        {
          "id": "d",
          "text": "O(n^2)",
          "misconception": "Assumes any loop implies quadratic time"
        }
      ],
      "answer": "c",
      "explanation": "The loop body runs once per element, so the work grows linearly with n."
    },
    {
      "id": "BAS-011",
      "section": "C",
      "format": "complexity",
      "difficulty": 2,
      "concepts": [
        "complexity",
        "loops"
      ],
      "skills": {
        "reasoning": 1.0
      },
      "stem": "What is the time complexity of this code?",
      "code": [
        "for (int i = 0; i < n; i++) {",
        "    for (int j = i; j < n; j++) {",
        "        cnt++;",
        "    }",
        "}"
      ],
      "options": [
        {
          "id": "a",
          "text": "O(n)",
          "misconception": "Counts only the outer loop"
        },
        {
          "id": "b",
          "text": "O(n log n)",
          "misconception": "Pattern-matches to common complexities"
        },
        {
          "id": "c",
          "text": "O(n^2)",
          "misconception": null
        },
        {
          "id": "d",
          "text": "O(2^n)",
          "misconception": "Confuses nested loops with exponential growth"
        }
      ],
      "answer": "c",
      "explanation": "The inner loop runs n, n-1, ..., 1 times, giving n(n+1)/2 operations, which is O(n^2)."
    },
    {
      "id": "BAS-012",
      "section": "C",
      "format": "reasoning",
      "difficulty": 2,
      "concepts": [
        "complexity",
        "array_basics",
        "array_search_aggregate"
      ],
      "skills": {
        "reasoning": 1.0
      },
      "stem": "An unsorted array has n elements. Which statement is correct?",
      "options": [
        {
          "id": "a",
          "text": "Reading a[k] and finding a value x both take O(n) time in the worst case.",
          "misconception": "Thinks indexing requires scanning"
        },
        {
          "id": "b",
          "text": "Reading a[k] takes O(n); finding a value x takes O(1).",
          "misconception": "Reverses the two costs"
        },
        {
          "id": "c",
          "text": "Reading a[k] takes O(1); finding a value x takes O(n) in the worst case.",
          "misconception": null
        },
        {
          "id": "d",
          "text": "Both take O(1) time.",
          "misconception": "Thinks searching is free"
        }
      ],
      "answer": "c",
      "explanation": "Indexing computes an address directly. Finding an unknown value may require checking every element."
    },
    {
      "id": "BAS-013",
      "section": "C",
      "format": "reasoning",
      "difficulty": 2,
      "concepts": [
        "complexity",
        "problem_solving"
      ],
      "skills": {
        "reasoning": 1.0
      },
      "stem": "To compute 1 + 2 + ... + n for large n, which approach is more efficient?",
      "options": [
        {
          "id": "a",
          "text": "A loop adding each number, O(n)",
          "misconception": "Does not recognise a closed form"
        },
        {
          "id": "b",
          "text": "The formula n*(n+1)/2, O(1)",
          "misconception": null
        },
        {
          "id": "c",
          "text": "A nested loop, O(n^2)",
          "misconception": "Believes more loops are more thorough"
        },
        {
          "id": "d",
          "text": "All have the same efficiency",
          "misconception": "Does not compare growth rates"
        }
      ],
      "answer": "b",
      "explanation": "The formula uses a constant number of operations regardless of n. Use a 64-bit type to avoid overflow for large n."
    },
    {
      "id": "BAS-014",
      "section": "D",
      "format": "predict_output",
      "difficulty": 1,
      "concepts": [
        "array_basics"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a[] = {4, 8, 15, 16, 23};",
        "    a[2] = a[1] + a[4];",
        "    cout << a[2] << \" \" << a[0];",
        "    return 0;",
        "}"
      ],
      "expected_output": "31 4",
      "options": [
        {
          "id": "a",
          "text": "31 4",
          "misconception": null
        },
        {
          "id": "b",
          "text": "23 4",
          "misconception": "Misreads which indices are added"
        },
        {
          "id": "c",
          "text": "31 8",
          "misconception": "Treats a[0] as the second element"
        },
        {
          "id": "d",
          "text": "24 4",
          "misconception": "Adds a[1] and a[3]"
        }
      ],
      "answer": "a",
      "explanation": "a[1] = 8 and a[4] = 23, so a[2] becomes 31. a[0] stays 4."
    },
    {
      "id": "BAS-015",
      "section": "D",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "array_traversal",
        "loops"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a[] = {3, 1, 4, 1, 5};",
        "    int s = 0;",
        "    for (int i = 0; i < 5; i += 2) s += a[i];",
        "    cout << s;",
        "    return 0;",
        "}"
      ],
      "expected_output": "12",
      "options": [
        {
          "id": "a",
          "text": "14",
          "misconception": "Sums all elements"
        },
        {
          "id": "b",
          "text": "12",
          "misconception": null
        },
        {
          "id": "c",
          "text": "7",
          "misconception": "Sums the elements at odd indices incorrectly"
        },
        {
          "id": "d",
          "text": "8",
          "misconception": "Stops after two terms"
        }
      ],
      "answer": "b",
      "explanation": "The loop visits indices 0, 2, 4: 3 + 4 + 5 = 12."
    },
    {
      "id": "BAS-016",
      "section": "D",
      "format": "predict_output",
      "difficulty": 3,
      "concepts": [
        "array_search_aggregate",
        "edge_cases"
      ],
      "skills": {
        "tracing": 0.5,
        "debugging": 0.5
      },
      "stem": "This code is meant to find the minimum of the array. What does it actually print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a[] = {5, 3, 9};",
        "    int mn = 0;",
        "    for (int i = 0; i < 3; i++) {",
        "        if (a[i] < mn) mn = a[i];",
        "    }",
        "    cout << mn;",
        "    return 0;",
        "}"
      ],
      "expected_output": "0",
      "options": [
        {
          "id": "a",
          "text": "3",
          "misconception": "Assumes the code does what its intent says"
        },
        {
          "id": "b",
          "text": "5",
          "misconception": "Picks the first element"
        },
        {
          "id": "c",
          "text": "9",
          "misconception": "Confuses min with max"
        },
        {
          "id": "d",
          "text": "0",
          "misconception": null
        }
      ],
      "answer": "d",
      "explanation": "mn starts at 0 and no element is smaller than 0, so it stays 0. Initialise mn with a[0] instead."
    },
    {
      "id": "BAS-017",
      "section": "D",
      "format": "predict_output",
      "difficulty": 3,
      "concepts": [
        "array_search_aggregate",
        "loops"
      ],
      "skills": {
        "tracing": 0.5,
        "debugging": 0.5
      },
      "stem": "The code should print the index of the FIRST occurrence of x, or -1 if absent. What does it print for this input?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a[] = {7, 2, 7, 9};",
        "    int x = 7, idx = -1;",
        "    for (int i = 0; i < 4; i++) {",
        "        if (a[i] == x) idx = i;",
        "    }",
        "    cout << idx;",
        "    return 0;",
        "}"
      ],
      "expected_output": "2",
      "options": [
        {
          "id": "a",
          "text": "0",
          "misconception": "Assumes the intended behaviour"
        },
        {
          "id": "b",
          "text": "2",
          "misconception": null
        },
        {
          "id": "c",
          "text": "-1",
          "misconception": "Thinks duplicates cause failure"
        },
        {
          "id": "d",
          "text": "3",
          "misconception": "Off-by-one when tracing"
        }
      ],
      "answer": "b",
      "explanation": "idx is overwritten on every match, so it ends at the last match, index 2. Add a break after the first match."
    },
    {
      "id": "BAS-018",
      "section": "D",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "array_search_aggregate"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a[] = {2, 5, 2, 2, 7, 5};",
        "    int cnt = 0;",
        "    for (int i = 0; i < 6; i++) if (a[i] == a[0]) cnt++;",
        "    cout << cnt;",
        "    return 0;",
        "}"
      ],
      "expected_output": "3",
      "options": [
        {
          "id": "a",
          "text": "1",
          "misconception": "Counts only a[0] itself"
        },
        {
          "id": "b",
          "text": "2",
          "misconception": "Miscounts occurrences"
        },
        {
          "id": "c",
          "text": "3",
          "misconception": null
        },
        {
          "id": "d",
          "text": "6",
          "misconception": "Counts every iteration"
        }
      ],
      "answer": "c",
      "explanation": "a[0] is 2, and the value 2 appears at indices 0, 2 and 3."
    },
    {
      "id": "BAS-019",
      "section": "D",
      "format": "edge_case",
      "difficulty": 2,
      "concepts": [
        "edge_cases",
        "array_search_aggregate"
      ],
      "skills": {
        "debugging": 0.5,
        "reasoning": 0.5
      },
      "stem": "This function returns the maximum of the first n elements. Which input is most likely to make it fail?",
      "code": [
        "int maxOf(const int a[], int n) {",
        "    int mx = a[0];",
        "    for (int i = 1; i < n; i++)",
        "        if (a[i] > mx) mx = a[i];",
        "    return mx;",
        "}"
      ],
      "options": [
        {
          "id": "a",
          "text": "n = 1",
          "misconception": "Thinks single-element input is a problem"
        },
        {
          "id": "b",
          "text": "All elements equal",
          "misconception": "Thinks duplicates break max"
        },
        {
          "id": "c",
          "text": "n = 0",
          "misconception": null
        },
        {
          "id": "d",
          "text": "Negative numbers",
          "misconception": "Associates negatives with failure (the code handles them)"
        }
      ],
      "answer": "c",
      "explanation": "With n = 0 there is no valid a[0] to read. The caller must guard against empty input."
    },
    {
      "id": "BAS-020",
      "section": "E",
      "format": "predict_output",
      "difficulty": 2,
      "concepts": [
        "pointers"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int x = 10;",
        "    int *p = &x;",
        "    *p = *p + 5;",
        "    cout << x << \" \" << (*p == x);",
        "    return 0;",
        "}"
      ],
      "expected_output": "15 1",
      "options": [
        {
          "id": "a",
          "text": "10 1",
          "misconception": "Thinks changing *p does not change x"
        },
        {
          "id": "b",
          "text": "15 0",
          "misconception": "Thinks *p and x are different values"
        },
        {
          "id": "c",
          "text": "15 1",
          "misconception": null
        },
        {
          "id": "d",
          "text": "10 0",
          "misconception": "Does not understand pointer aliasing"
        }
      ],
      "answer": "c",
      "explanation": "p holds the address of x. Writing through *p modifies x, so x = 15 and the comparison is true (1)."
    },
    {
      "id": "BAS-021",
      "section": "E",
      "format": "predict_output",
      "difficulty": 3,
      "concepts": [
        "pointers"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a = 3, b = 7;",
        "    int *p = &a, *q = &b;",
        "    *p = *q;",
        "    q = p;",
        "    *q = 1;",
        "    cout << a << \" \" << b;",
        "    return 0;",
        "}"
      ],
      "expected_output": "1 7",
      "options": [
        {
          "id": "a",
          "text": "7 1",
          "misconception": "Thinks q = p copies the value into b"
        },
        {
          "id": "b",
          "text": "1 1",
          "misconception": "Confuses pointer reassignment with value assignment"
        },
        {
          "id": "c",
          "text": "7 7",
          "misconception": "Ignores the final write"
        },
        {
          "id": "d",
          "text": "1 7",
          "misconception": null
        }
      ],
      "answer": "d",
      "explanation": "*p = *q sets a to 7. q = p makes q point at a. *q = 1 sets a to 1. b is never changed after that and stays 7."
    },
    {
      "id": "BAS-022",
      "section": "E",
      "format": "predict_output",
      "difficulty": 3,
      "concepts": [
        "pointers",
        "array_basics"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "int main() {",
        "    int a[] = {10, 20, 30, 40};",
        "    int *p = a;",
        "    p += 2;",
        "    cout << *p << \" \" << *(p - 1) << \" \" << p[1];",
        "    return 0;",
        "}"
      ],
      "expected_output": "30 20 40",
      "options": [
        {
          "id": "a",
          "text": "20 10 30",
          "misconception": "Moves by one element instead of two"
        },
        {
          "id": "b",
          "text": "30 20 40",
          "misconception": null
        },
        {
          "id": "c",
          "text": "30 40 20",
          "misconception": "Reverses pointer direction"
        },
        {
          "id": "d",
          "text": "30 10 40",
          "misconception": "Misreads *(p - 1)"
        }
      ],
      "answer": "b",
      "explanation": "p += 2 makes p point to a[2] = 30. *(p-1) is a[1] = 20 and p[1] is a[3] = 40."
    },
    {
      "id": "BAS-023",
      "section": "F",
      "format": "mcq",
      "difficulty": 2,
      "concepts": [
        "linked_list"
      ],
      "skills": {
        "knowledge": 1.0
      },
      "stem": "Which declaration correctly defines a node of a singly linked list of integers?",
      "options": [
        {
          "id": "a",
          "text": "struct Node { int data; Node next; };",
          "misconception": "A struct cannot contain itself by value"
        },
        {
          "id": "b",
          "text": "struct Node { int data; Node* next; };",
          "misconception": null
        },
        {
          "id": "c",
          "text": "struct Node { int data; int next; };",
          "misconception": "Does not understand that links are addresses"
        },
        {
          "id": "d",
          "text": "struct Node { Node* data; int next; };",
          "misconception": "Swaps the roles of data and link"
        }
      ],
      "answer": "b",
      "explanation": "A node stores its value and a pointer to the next node. Containing a Node by value would require infinite size."
    },
    {
      "id": "BAS-024",
      "section": "F",
      "format": "predict_output",
      "difficulty": 3,
      "concepts": [
        "linked_list",
        "pointers"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "The list is 4 -> 9 -> 2 -> 7 -> null. What does this program print?",
      "code": [
        "#include <iostream>",
        "using namespace std;",
        "struct Node { int data; Node* next; };",
        "int main() {",
        "    Node n4{7, nullptr}; Node n3{2, &n4}; Node n2{9, &n3}; Node n1{4, &n2};",
        "    Node* p = &n1;",
        "    int s = 0;",
        "    while (p) {",
        "        s += p->data;",
        "        p = p->next ? p->next->next : nullptr;",
        "    }",
        "    cout << s;",
        "    return 0;",
        "}"
      ],
      "expected_output": "6",
      "options": [
        {
          "id": "a",
          "text": "22",
          "misconception": "Sums every node"
        },
        {
          "id": "b",
          "text": "11",
          "misconception": "Adds the first and last nodes"
        },
        {
          "id": "c",
          "text": "13",
          "misconception": "Adds the first two nodes"
        },
        {
          "id": "d",
          "text": "6",
          "misconception": null
        }
      ],
      "answer": "d",
      "explanation": "The loop visits nodes 1 and 3 (values 4 and 2), skipping every other node. 4 + 2 = 6."
    },
    {
      "id": "BAS-025",
      "section": "F",
      "format": "ds_trace",
      "difficulty": 2,
      "concepts": [
        "linked_list",
        "pointers"
      ],
      "skills": {
        "reasoning": 0.5,
        "knowledge": 0.5
      },
      "stem": "head points to the first node of a list. Which statements, in order, correctly insert the node pointed to by n at the front of the list?",
      "options": [
        {
          "id": "a",
          "text": "head = n; n->next = head;",
          "misconception": "Overwrites head first, creating a self-loop and losing the old list"
        },
        {
          "id": "b",
          "text": "n->next = head; head = n;",
          "misconception": null
        },
        {
          "id": "c",
          "text": "head->next = n; head = n;",
          "misconception": "Links in the wrong direction"
        },
        {
          "id": "d",
          "text": "n->next = nullptr; head = n;",
          "misconception": "Discards the existing list"
        }
      ],
      "answer": "b",
      "explanation": "First attach the old list behind n, then move head to n. Reversing the order loses the old list."
    },
    {
      "id": "BAS-026",
      "section": "G",
      "format": "ds_trace",
      "difficulty": 2,
      "concepts": [
        "stack"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "#include <stack>",
        "using namespace std;",
        "int main() {",
        "    stack<int> s;",
        "    s.push(1); s.push(2); s.push(3);",
        "    s.pop();",
        "    s.push(4);",
        "    s.pop();",
        "    s.pop();",
        "    cout << s.top();",
        "    return 0;",
        "}"
      ],
      "expected_output": "1",
      "options": [
        {
          "id": "a",
          "text": "1",
          "misconception": null
        },
        {
          "id": "b",
          "text": "2",
          "misconception": "Removes one element too few"
        },
        {
          "id": "c",
          "text": "3",
          "misconception": "Treats the stack as a queue"
        },
        {
          "id": "d",
          "text": "4",
          "misconception": "Ignores pops"
        }
      ],
      "answer": "a",
      "explanation": "Stack evolves: [1,2,3] -> [1,2] -> [1,2,4] -> [1,2] -> [1]. top() is 1."
    },
    {
      "id": "BAS-027",
      "section": "G",
      "format": "ds_trace",
      "difficulty": 2,
      "concepts": [
        "stack"
      ],
      "skills": {
        "reasoning": 1.0
      },
      "stem": "Operations on an empty stack: push 5, push 8, pop, push 3, push 6, pop, pop. In what order are the values removed?",
      "options": [
        {
          "id": "a",
          "text": "5, 8, 3",
          "misconception": "Uses FIFO order"
        },
        {
          "id": "b",
          "text": "8, 6, 3",
          "misconception": null
        },
        {
          "id": "c",
          "text": "8, 3, 6",
          "misconception": "Removes the wrong item after pushing 6"
        },
        {
          "id": "d",
          "text": "5, 3, 6",
          "misconception": "Confuses bottom and top"
        }
      ],
      "answer": "b",
      "explanation": "Pop removes 8. After pushing 3 and 6 the next pops remove 6 then 3."
    },
    {
      "id": "BAS-028",
      "section": "G",
      "format": "ds_trace",
      "difficulty": 2,
      "concepts": [
        "queue"
      ],
      "skills": {
        "tracing": 1.0
      },
      "stem": "What does this program print?",
      "code": [
        "#include <iostream>",
        "#include <queue>",
        "using namespace std;",
        "int main() {",
        "    queue<int> q;",
        "    q.push(1); q.push(2); q.push(3);",
        "    q.pop();",
        "    q.push(4);",
        "    q.pop();",
        "    cout << q.front();",
        "    return 0;",
        "}"
      ],
      "expected_output": "3",
      "options": [
        {
          "id": "a",
          "text": "1",
          "misconception": "Ignores dequeues"
        },
        {
          "id": "b",
          "text": "2",
          "misconception": "Removes one element too few"
        },
        {
          "id": "c",
          "text": "3",
          "misconception": null
        },
        {
          "id": "d",
          "text": "4",
          "misconception": "Treats the queue as a stack"
        }
      ],
      "answer": "c",
      "explanation": "Queue evolves: [1,2,3] -> [2,3] -> [2,3,4] -> [3,4]. front() is 3."
    },
    {
      "id": "BAS-029",
      "section": "G",
      "format": "mcq",
      "difficulty": 1,
      "concepts": [
        "stack",
        "queue"
      ],
      "skills": {
        "knowledge": 1.0
      },
      "stem": "Which pairing of structure and use case is most appropriate?",
      "options": [
        {
          "id": "a",
          "text": "Undo history: queue; print jobs: stack",
          "misconception": "Swaps LIFO and FIFO"
        },
        {
          "id": "b",
          "text": "Undo history: stack; print jobs: queue",
          "misconception": null
        },
        {
          "id": "c",
          "text": "Both should use a stack",
          "misconception": "Does not distinguish ordering policies"
        },
        {
          "id": "d",
          "text": "Both should use a queue",
          "misconception": "Does not distinguish ordering policies"
        }
      ],
      "answer": "b",
      "explanation": "Undo reverses the most recent action first (LIFO). Print jobs are served in arrival order (FIFO)."
    },
    {
      "id": "BAS-030",
      "section": "H",
      "format": "reasoning",
      "difficulty": 3,
      "concepts": [
        "problem_solving",
        "array_traversal"
      ],
      "skills": {
        "reasoning": 1.0
      },
      "stem": "Given n numbers, you must count how many are strictly greater than their average. Which approach is correct and simple?",
      "options": [
        {
          "id": "a",
          "text": "Compare each number with the first number while reading.",
          "misconception": "Substitutes an arbitrary value for the average"
        },
        {
          "id": "b",
          "text": "Compute the sum, derive the average, then make a second pass counting larger values.",
          "misconception": null
        },
        {
          "id": "c",
          "text": "Sort the numbers and count the upper half.",
          "misconception": "Confuses average with median"
        },
        {
          "id": "d",
          "text": "Compare each number with the running average in a single pass and count immediately.",
          "misconception": "The final average is unknown until all values are read"
        }
      ],
      "answer": "b",
      "explanation": "The average depends on all values, so you need the total first. A second pass then counts correctly."
    }
  ],
  "coding_tasks": [
    {
      "id": "BAS-C01",
      "title": "Array Analysis",
      "difficulty": 2,
      "concepts": [
        "array_traversal",
        "array_search_aggregate",
        "edge_cases"
      ],
      "skills": {
        "implementation": 1.0
      },
      "statement": "Read an array of integers and print its sum, minimum and maximum.",
      "input_format": "First line: n. Second line: n integers.",
      "output_format": "One line: sum min max, separated by single spaces.",
      "constraints": "1 <= n <= 100000; -1000000000 <= a[i] <= 1000000000. The sum can exceed the 32-bit range.",
      "starter_code": [
        "#include <bits/stdc++.h>",
        "using namespace std;",
        "",
        "int main() {",
        "    // your code here",
        "    return 0;",
        "}"
      ],
      "reference_solution": [
        "#include <bits/stdc++.h>",
        "using namespace std;",
        "int main() {",
        "    int n;",
        "    cin >> n;",
        "    long long sum = 0;",
        "    long long mn = LLONG_MAX, mx = LLONG_MIN;",
        "    for (int i = 0; i < n; i++) {",
        "        long long x;",
        "        cin >> x;",
        "        sum += x;",
        "        mn = min(mn, x);",
        "        mx = max(mx, x);",
        "    }",
        "    cout << sum << \" \" << mn << \" \" << mx << endl;",
        "    return 0;",
        "}"
      ],
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "tests": [
        {
          "category": "sample",
          "input": "5\n3 -1 4 1 5\n",
          "expected": "12 -1 5"
        },
        {
          "category": "single_element",
          "input": "1\n7\n",
          "expected": "7 7 7"
        },
        {
          "category": "all_negative",
          "input": "3\n-5 -2 -9\n",
          "expected": "-16 -9 -2"
        },
        {
          "category": "overflow_32bit",
          "input": "4\n1000000000 1000000000 1000000000 1000000000\n",
          "expected": "4000000000 1000000000 1000000000"
        },
        {
          "category": "all_equal",
          "input": "6\n2 2 2 2 2 2\n",
          "expected": "12 2 2"
        },
        {
          "category": "zero_and_negative",
          "input": "2\n0 -1\n",
          "expected": "-1 -1 0"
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
      "id": "BAS-C02",
      "title": "Array Transformation",
      "difficulty": 2,
      "concepts": [
        "array_traversal",
        "conditionals",
        "edge_cases"
      ],
      "skills": {
        "implementation": 1.0
      },
      "statement": "Read an array and a target value. Print all elements that are not equal to the target, in their original order. If no elements remain, print EMPTY.",
      "input_format": "First line: n. Second line: n integers. Third line: the target value.",
      "output_format": "The remaining elements separated by single spaces, or EMPTY.",
      "constraints": "1 <= n <= 100000; -1000000000 <= a[i], target <= 1000000000.",
      "starter_code": [
        "#include <bits/stdc++.h>",
        "using namespace std;",
        "",
        "int main() {",
        "    // your code here",
        "    return 0;",
        "}"
      ],
      "reference_solution": [
        "#include <bits/stdc++.h>",
        "using namespace std;",
        "int main() {",
        "    int n;",
        "    cin >> n;",
        "    vector<long long> a(n);",
        "    for (auto &x : a) cin >> x;",
        "    long long t;",
        "    cin >> t;",
        "    vector<long long> r;",
        "    for (long long x : a) if (x != t) r.push_back(x);",
        "    if (r.empty()) { cout << \"EMPTY\" << endl; return 0; }",
        "    for (size_t i = 0; i < r.size(); i++) {",
        "        if (i) cout << ' ';",
        "        cout << r[i];",
        "    }",
        "    cout << endl;",
        "    return 0;",
        "}"
      ],
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "tests": [
        {
          "category": "sample",
          "input": "6\n1 2 3 2 5 2\n2\n",
          "expected": "1 3 5"
        },
        {
          "category": "all_removed",
          "input": "3\n4 4 4\n4\n",
          "expected": "EMPTY"
        },
        {
          "category": "single_element_kept",
          "input": "1\n9\n3\n",
          "expected": "9"
        },
        {
          "category": "negatives_and_zero",
          "input": "5\n-1 0 -1 7 0\n0\n",
          "expected": "-1 -1 7"
        },
        {
          "category": "target_absent",
          "input": "4\n5 6 7 8\n10\n",
          "expected": "5 6 7 8"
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
