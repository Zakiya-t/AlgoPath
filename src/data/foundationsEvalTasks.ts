// =========================================================================
// AlgoPath Foundations C++17 Evaluation Tasks (F01 - F07)
// Mirrors `supabase/20261211_step4_evaluation_agent.sql` for local dev
// fallback when Supabase Edge Functions (`start-evaluation` / `grade-evaluation`)
// are not yet deployed remotely.
// =========================================================================

export interface FoundationEvalCodingTask {
  id: string;
  topicId: string;
  title: string;
  pattern: string;
  difficulty: 'Beginner' | 'Intermediate';
  problemStatement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  starterCode: string;
  referenceCode: string;
  targetTimeComplexity: string;
  targetSpaceComplexity: string;
  hints: string[];
  testCases: { input: string; expectedOutput: string; isPublic: boolean }[];
}

export const FOUNDATIONS_EVAL_TASKS: FoundationEvalCodingTask[] = [
  {
    id: 'F01-C1',
    topicId: 'F01',
    title: 'Precision Grade Average with Safe Type Casting',
    pattern: 'Explicit static_cast<double>',
    difficulty: 'Beginner',
    problemStatement:
      'A grading utility stores total points earned and total submissions as int values. Naive division (totalMarks / students) triggers integer truncation. Given totalMarks and students, compute and print the exact average rounded to 2 decimal places.',
    inputFormat: 'Two space-separated integers: totalMarks and students.',
    outputFormat: 'Print the exact average formatted to 2 decimal places (if students == 0, print 0.00).',
    constraints: ['0 <= totalMarks <= 10^9', '0 <= students <= 10^6', 'Avoid integer division truncation'],
    starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int totalMarks, students;
    if (!(cin >> totalMarks >> students)) return 0;

    // TODO: Use static_cast<double> to compute the average to 2 decimal places.

    return 0;
}`,
    referenceCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int totalMarks, students;
    if (!(cin >> totalMarks >> students)) return 0;
    double avg = (students == 0) ? 0.0 : static_cast<double>(totalMarks) / students;
    cout << fixed << setprecision(2) << avg << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(1)',
    targetSpaceComplexity: 'O(1)',
    hints: [
      'Cast totalMarks using static_cast<double>(totalMarks) before dividing by students.',
      'Guard against division by zero when students == 0.'
    ],
    testCases: [
      { input: '5 2', expectedOutput: '2.50', isPublic: true },
      { input: '10 3', expectedOutput: '3.33', isPublic: true },
      { input: '0 4', expectedOutput: '0.00', isPublic: false },
      { input: '199 4', expectedOutput: '49.75', isPublic: false },
      { input: '100 0', expectedOutput: '0.00', isPublic: false }
    ]
  },
  {
    id: 'F01-C2',
    topicId: 'F01',
    title: 'Overflow-Safe 64-bit Product Calculator',
    pattern: 'Width Promotion to long long',
    difficulty: 'Intermediate',
    problemStatement:
      'Multiplying two 32-bit int operands whose product exceeds 2,147,483,647 causes signed overflow (Undefined Behavior). Read two integers a and b and output their exact 64-bit product and difference (a * b and a - b).',
    inputFormat: 'Two space-separated integers a and b.',
    outputFormat: 'Print two space-separated integers: (a * b) and (a - b).',
    constraints: ['-10^9 <= a, b <= 10^9', 'Use 64-bit integer promotion before multiplying'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;

    // TODO: Output exact product and difference without 32-bit overflow.

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    cout << (a * b) << " " << (a - b) << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(1)',
    targetSpaceComplexity: 'O(1)',
    hints: ['Store or cast operands as long long BEFORE multiplication.'],
    testCases: [
      { input: '100000 100000', expectedOutput: '10000000000 0', isPublic: true },
      { input: '-50000 40000', expectedOutput: '-2000000000 -90000', isPublic: true },
      { input: '1000000000 1000000000', expectedOutput: '1000000000000000000 0', isPublic: false },
      { input: '0 -123456', expectedOutput: '0 123456', isPublic: false }
    ]
  },
  {
    id: 'F02-C1',
    topicId: 'F02',
    title: 'Deterministic Accumulator Initialization',
    pattern: 'Zero-Initialized Accumulators',
    difficulty: 'Beginner',
    problemStatement:
      'In C++, local primitive variables left uninitialized hold indeterminate garbage values. Read an integer N followed by N sensor readings, and compute the exact sum and the count of strictly positive readings (> 0).',
    inputFormat: 'First line: integer N. Second line: N space-separated integers.',
    outputFormat: 'Print two space-separated integers: totalSum and positiveCount.',
    constraints: ['1 <= N <= 100000', '-10^6 <= val <= 10^6', 'O(N) Time, O(1) Space'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;

    // TODO: Properly initialize accumulators and compute sum and positive count.

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long totalSum = 0;
    int positiveCount = 0;
    for (int i = 0; i < n; ++i) {
        long long x;
        cin >> x;
        totalSum += x;
        if (x > 0) ++positiveCount;
    }
    cout << totalSum << " " << positiveCount << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(N)',
    targetSpaceComplexity: 'O(1)',
    hints: [
      'Explicitly brace-initialize long long totalSum{0}; and int positiveCount{0};.',
      'Remember 0 is NOT strictly positive.'
    ],
    testCases: [
      { input: '4\n10 -3 0 5', expectedOutput: '12 2', isPublic: true },
      { input: '3\n-5 -2 0', expectedOutput: '-7 0', isPublic: true },
      { input: '1\n100000', expectedOutput: '100000 1', isPublic: false },
      { input: '5\n1000000 1000000 1000000 -1000000 0', expectedOutput: '2000000 3', isPublic: false }
    ]
  },
  {
    id: 'F02-C2',
    topicId: 'F02',
    title: 'Immutable Threshold & Scope-Safe Minimum Tracker',
    pattern: 'const Guard & Running Minimum',
    difficulty: 'Intermediate',
    problemStatement:
      'Read integer N and an immutable threshold T, followed by N integers. Count how many values are greater than or equal to T, and track the global minimum reading without accidentally shadowing variables or assuming the minimum is >= 0.',
    inputFormat: 'First line: N and T. Second line: N space-separated integers.',
    outputFormat: 'Print two space-separated integers: countAboveOrEqualT and minimumValue.',
    constraints: ['1 <= N <= 100000', '-10^9 <= val, T <= 10^9'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    long long tInput;
    if (!(cin >> n >> tInput)) return 0;
    const long long threshold = tInput;

    // TODO: Count elements >= threshold and track true minimum value.

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long tInput;
    if (!(cin >> n >> tInput)) return 0;
    const long long threshold = tInput;
    long long minVal = 0;
    int cnt = 0;
    for (int i = 0; i < n; ++i) {
        long long x;
        cin >> x;
        if (i == 0 || x < minVal) minVal = x;
        if (x >= threshold) ++cnt;
    }
    cout << cnt << " " << minVal << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(N)',
    targetSpaceComplexity: 'O(1)',
    hints: ['Initialize minVal from the first reading (i == 0), never to 0 or threshold.'],
    testCases: [
      { input: '5 50\n49 50 100 10 55', expectedOutput: '3 10', isPublic: true },
      { input: '3 -5\n-10 -5 -2', expectedOutput: '2 -10', isPublic: true },
      { input: '2 100\n1 2', expectedOutput: '0 1', isPublic: false },
      { input: '1 -999999999\n-999999999', expectedOutput: '1 -999999999', isPublic: false }
    ]
  },
  {
    id: 'F03-C1',
    topicId: 'F03',
    title: 'Boundary-Safe Exam Classification Gate',
    pattern: 'Mutual-Exclusion Branching',
    difficulty: 'Beginner',
    problemStatement:
      'Given an integer score, classify it strictly: "Invalid" if score < 0 or score > 100; otherwise "Distinction" if score >= 85; otherwise "Pass" if score >= 50; otherwise "Revise".',
    inputFormat: 'Single integer score.',
    outputFormat: 'Print exact label: Invalid, Distinction, Pass, or Revise.',
    constraints: ['-1000 <= score <= 1000', 'Handle boundary scores 0, 50, 85, 100 accurately'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int score;
    if (!(cin >> score)) return 0;

    // TODO: Classify score with clean if / else if guards.

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

int main() {
    int score;
    if (!(cin >> score)) return 0;
    if (score < 0 || score > 100) cout << "Invalid\\n";
    else if (score >= 85) cout << "Distinction\\n";
    else if (score >= 50) cout << "Pass\\n";
    else cout << "Revise\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(1)',
    targetSpaceComplexity: 'O(1)',
    hints: ['Check out-of-range (< 0 || > 100) FIRST before checking >= 85.'],
    testCases: [
      { input: '85', expectedOutput: 'Distinction', isPublic: true },
      { input: '50', expectedOutput: 'Pass', isPublic: true },
      { input: '105', expectedOutput: 'Invalid', isPublic: true },
      { input: '-1', expectedOutput: 'Invalid', isPublic: false },
      { input: '0', expectedOutput: 'Revise', isPublic: false },
      { input: '49', expectedOutput: 'Revise', isPublic: false }
    ]
  },
  {
    id: 'F03-C2',
    topicId: 'F03',
    title: 'Boolean Precedence & Compound Policy Evaluator',
    pattern: 'Logical Precedence & Short-Circuit',
    difficulty: 'Intermediate',
    problemStatement:
      'A security policy grants access ("Yes") ONLY if: (a is even AND b is strictly positive) OR (c is divisible by 3 AND a + b > c). Otherwise output "No".',
    inputFormat: 'Three space-separated integers a, b, c.',
    outputFormat: 'Print Yes or No.',
    constraints: ['-10^6 <= a, b, c <= 10^6', 'Remember negative even numbers satisfy a % 2 == 0'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    if (!(cin >> a >> b >> c)) return 0;

    // TODO: Evaluate exact compound boolean expression.

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    if (!(cin >> a >> b >> c)) return 0;
    bool ok = ((a % 2 == 0) && (b > 0)) || ((c % 3 == 0) && (a + b > c));
    cout << (ok ? "Yes\\n" : "No\\n");
    return 0;
}`,
    targetTimeComplexity: 'O(1)',
    targetSpaceComplexity: 'O(1)',
    hints: ['Parenthesize both && halves around || to make precedence unambiguous.'],
    testCases: [
      { input: '4 2 10', expectedOutput: 'Yes', isPublic: true },
      { input: '3 2 6', expectedOutput: 'No', isPublic: true },
      { input: '5 5 9', expectedOutput: 'Yes', isPublic: false },
      { input: '-4 1 7', expectedOutput: 'Yes', isPublic: false },
      { input: '1 -2 3', expectedOutput: 'No', isPublic: false }
    ]
  },
  {
    id: 'F04-C1',
    topicId: 'F04',
    title: 'Zero-Safe Digit Sum & Length Counter',
    pattern: 'do-while Sentinel Iteration',
    difficulty: 'Beginner',
    problemStatement:
      'Given a non-negative integer N, compute the sum of its decimal digits and the total number of digits. Note that N = 0 has digit sum 0 and digit count 1.',
    inputFormat: 'Single non-negative integer N.',
    outputFormat: 'Print two space-separated integers: digitSum and digitCount.',
    constraints: ['0 <= N <= 10^18', 'Handle N = 0 correctly'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    if (!(cin >> n)) return 0;

    // TODO: Compute digitSum and digitCount (handle n == 0!).

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    if (!(cin >> n)) return 0;
    long long sum = 0;
    int count = 0;
    do {
        sum += (n % 10);
        ++count;
        n /= 10;
    } while (n > 0);
    cout << sum << " " << count << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(log10 N)',
    targetSpaceComplexity: 'O(1)',
    hints: ['A do { ... } while (n > 0); loop runs at least once so N = 0 gives 0 1.'],
    testCases: [
      { input: '405', expectedOutput: '9 3', isPublic: true },
      { input: '0', expectedOutput: '0 1', isPublic: true },
      { input: '999999', expectedOutput: '54 6', isPublic: false },
      { input: '1000000000000', expectedOutput: '1 13', isPublic: false }
    ]
  },
  {
    id: 'F04-C2',
    topicId: 'F04',
    title: 'Range Prime Counter with Square-Root Bound',
    pattern: 'Nested Loop Optimization',
    difficulty: 'Intermediate',
    problemStatement:
      'Given two positive integers L and R (L <= R), count how many prime numbers exist in the inclusive range [L, R]. Use an i * i <= x inner loop bound and remember 1 is not prime.',
    inputFormat: 'Two space-separated integers L and R.',
    outputFormat: 'Print a single integer: the count of primes in [L, R].',
    constraints: ['1 <= L <= R <= 50000', 'Avoid O(R^2) nested loops'],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int l, r;
    if (!(cin >> l >> r)) return 0;

    // TODO: Count primes in [l, r] using i * i <= num.

    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

bool isPrime(int x) {
    if (x < 2) return false;
    for (int d = 2; d * d <= x; ++d) {
        if (x % d == 0) return false;
    }
    return true;
}

int main() {
    int l, r;
    if (!(cin >> l >> r)) return 0;
    int cnt = 0;
    for (int x = l; x <= r; ++x) {
        if (isPrime(x)) ++cnt;
    }
    cout << cnt << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O((R-L) sqrt(R))',
    targetSpaceComplexity: 'O(1)',
    hints: ['Always reject numbers < 2 immediately before entering the divisor loop.'],
    testCases: [
      { input: '1 10', expectedOutput: '4', isPublic: true },
      { input: '10 20', expectedOutput: '4', isPublic: true },
      { input: '1 1', expectedOutput: '0', isPublic: false },
      { input: '2 2', expectedOutput: '1', isPublic: false },
      { input: '1 100', expectedOutput: '25', isPublic: false }
    ]
  },
  {
    id: 'F05-C1',
    topicId: 'F05',
    title: 'Recursive Fast Exponentiation Function',
    pattern: 'Base Case & Binary Recursion',
    difficulty: 'Beginner',
    problemStatement:
      'Implement a recursive function fastPow(long long base, int exp) returning base^exp in O(log exp) recursive calls. Ensure the base case exp == 0 cleanly returns 1.',
    inputFormat: 'Two space-separated integers: base and exp.',
    outputFormat: 'Print the exact 64-bit integer value base^exp.',
    constraints: ['0 <= base <= 10', '0 <= exp <= 18', 'Result fits in signed 64-bit long long'],
    starterCode: `#include <iostream>
using namespace std;

long long fastPow(long long base, int exp) {
    // TODO: Handle base case and recursive divide-by-2 step.
    return 1;
}

int main() {
    long long base;
    int exp;
    if (!(cin >> base >> exp)) return 0;
    cout << fastPow(base, exp) << "\\n";
    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

long long fastPow(long long base, int exp) {
    if (exp == 0) return 1;
    long long half = fastPow(base, exp / 2);
    if (exp % 2 == 0) return half * half;
    return half * half * base;
}

int main() {
    long long base;
    int exp;
    if (!(cin >> base >> exp)) return 0;
    cout << fastPow(base, exp) << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(log N)',
    targetSpaceComplexity: 'O(log N)',
    hints: ['Compute half = fastPow(base, exp / 2) once so you do not branch into two identical recursive calls.'],
    testCases: [
      { input: '2 10', expectedOutput: '1024', isPublic: true },
      { input: '5 0', expectedOutput: '1', isPublic: true },
      { input: '3 5', expectedOutput: '243', isPublic: false },
      { input: '0 4', expectedOutput: '0', isPublic: false },
      { input: '10 12', expectedOutput: '1000000000000', isPublic: false }
    ]
  },
  {
    id: 'F05-C2',
    topicId: 'F05',
    title: 'In-Place Pass-by-Reference Reorder & Scale',
    pattern: 'Pass-by-Reference Mutation (&)',
    difficulty: 'Intermediate',
    problemStatement:
      'Implement a void function applyTransform(long long &x, long long &y, long long mult) that mutates the caller variables directly: first swap x and y if x > y so x <= y, then add 10 to x and multiply y by mult.',
    inputFormat: 'Three space-separated integers: a, b, and mult.',
    outputFormat: 'Print the transformed values a and b separated by a space.',
    constraints: ['-10^6 <= a, b <= 10^6', '1 <= mult <= 1000', 'Function must return void and mutate via references'],
    starterCode: `#include <iostream>
using namespace std;

void applyTransform(long long &x, long long &y, long long mult) {
    // TODO: Ensure x <= y, then x += 10 and y *= mult in place.
}

int main() {
    long long a, b, mult;
    if (!(cin >> a >> b >> mult)) return 0;
    applyTransform(a, b, mult);
    cout << a << " " << b << "\\n";
    return 0;
}`,
    referenceCode: `#include <iostream>
#include <algorithm>
using namespace std;

void applyTransform(long long &x, long long &y, long long mult) {
    if (x > y) swap(x, y);
    x += 10;
    y *= mult;
}

int main() {
    long long a, b, mult;
    if (!(cin >> a >> b >> mult)) return 0;
    applyTransform(a, b, mult);
    cout << a << " " << b << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(1)',
    targetSpaceComplexity: 'O(1)',
    hints: ['Notice pass-by-value drops changes when the function returns; use long long & parameters.'],
    testCases: [
      { input: '12 4 3', expectedOutput: '14 36', isPublic: true },
      { input: '4 12 2', expectedOutput: '14 24', isPublic: true },
      { input: '-5 -20 4', expectedOutput: '-10 -20', isPublic: false },
      { input: '7 7 1', expectedOutput: '17 7', isPublic: false }
    ]
  },
  {
    id: 'F06-C1',
    topicId: 'F06',
    title: 'Null-Safe Pointer Dereference Swap',
    pattern: 'Pointers & Nullptr Guard',
    difficulty: 'Beginner',
    problemStatement:
      'Write a function swapViaPointers(long long *p1, long long *p2) that first checks neither pointer is nullptr, then swaps the pointed-to values using dereferencing (*p1, *p2). Read a and b, pass &a and &b, and print updated a and b.',
    inputFormat: 'Two space-separated integers a and b.',
    outputFormat: 'Print swapped integers: old b followed by old a.',
    constraints: ['-10^9 <= a, b <= 10^9', 'Must check nullptr before dereferencing'],
    starterCode: `#include <iostream>
using namespace std;

void swapViaPointers(long long *p1, long long *p2) {
    // TODO: Check nullptr, then dereference and swap values.
}

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    swapViaPointers(&a, &b);
    cout << a << " " << b << "\\n";
    return 0;
}`,
    referenceCode: `#include <iostream>
using namespace std;

void swapViaPointers(long long *p1, long long *p2) {
    if (!p1 || !p2) return;
    long long tmp = *p1;
    *p1 = *p2;
    *p2 = tmp;
}

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    swapViaPointers(&a, &b);
    cout << a << " " << b << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(1)',
    targetSpaceComplexity: 'O(1)',
    hints: ['Swapping p1 and p2 locally only reassigns local pointer copies; swap *p1 and *p2 instead.'],
    testCases: [
      { input: '15 -8', expectedOutput: '-8 15', isPublic: true },
      { input: '0 42', expectedOutput: '42 0', isPublic: true },
      { input: '-1000000000 1000000000', expectedOutput: '1000000000 -1000000000', isPublic: false },
      { input: '7 7', expectedOutput: '7 7', isPublic: false }
    ]
  },
  {
    id: 'F06-C2',
    topicId: 'F06',
    title: 'Pointer Arithmetic Extremum & Offset Locator',
    pattern: 'Contiguous Pointer Iteration',
    difficulty: 'Intermediate',
    problemStatement:
      'Given N integers stored in contiguous memory, scan the buffer using pointer arithmetic (ptr to ptr + N) to find the maximum value and its earliest 0-based index (bestPtr - basePtr). Handle all-negative arrays cleanly.',
    inputFormat: 'First line: integer N. Second line: N space-separated integers.',
    outputFormat: 'Print two space-separated integers: maxValue and earliestIndex.',
    constraints: ['1 <= N <= 100000', '-10^9 <= A[i] <= 10^9', 'O(N) Time, O(1) extra pointer state'],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<long long> arr(n);
    for (int i = 0; i < n; ++i) cin >> arr[i];

    // TODO: Walk arr.data() with pointers to find max value and earliest index.

    return 0;
}`,
    referenceCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<long long> arr(n);
    for (int i = 0; i < n; ++i) cin >> arr[i];

    long long *base = arr.data();
    long long *end = base + n;
    long long *best = base;
    for (long long *p = base + 1; p < end; ++p) {
        if (*p > *best) best = p;
    }
    cout << *best << " " << (best - base) << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(N)',
    targetSpaceComplexity: 'O(1)',
    hints: [
      'Initialize best = arr.data(), then advance p from base + 1 up to < base + n.',
      'Subtract pointers (best - base) to compute exact index offset.'
    ],
    testCases: [
      { input: '5\n-10 -3 -25 -3 -8', expectedOutput: '-3 1', isPublic: true },
      { input: '4\n2 9 1 9', expectedOutput: '9 1', isPublic: true },
      { input: '1\n-50', expectedOutput: '-50 0', isPublic: false },
      { input: '4\n10 20 30 40', expectedOutput: '40 3', isPublic: false }
    ]
  },
  {
    id: 'F07-C1',
    topicId: 'F07',
    title: 'Student Struct Top-Scorer Finder',
    pattern: 'Struct Records & Aggregation',
    difficulty: 'Beginner',
    problemStatement:
      'Define a struct Student with string name and int score. Given N student records, find and print the name and score of the student with the highest score (on ties, keep the student who appeared first).',
    inputFormat: 'First line: integer N. Next N lines: name (no spaces) followed by integer score.',
    outputFormat: 'Print topStudentName followed by topScore.',
    constraints: ['1 <= N <= 10000', '0 <= score <= 1000'],
    starterCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Student {
    string name;
    int score;
};

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;

    // TODO: Read N Student records and print top scorer (earliest on tie).

    return 0;
}`,
    referenceCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Student {
    string name;
    int score;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<Student> list(n);
    for (int i = 0; i < n; ++i) {
        cin >> list[i].name >> list[i].score;
    }
    const Student *best = &list[0];
    for (int i = 1; i < n; ++i) {
        if (list[i].score > best->score) best = &list[i];
    }
    cout << best->name << " " << best->score << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(N)',
    targetSpaceComplexity: 'O(N)',
    hints: ['Use strict > (not >=) when updating best so ties preserve the earliest student.'],
    testCases: [
      { input: '3\nAlice 82\nBob 95\nCara 95', expectedOutput: 'Bob 95', isPublic: true },
      { input: '2\nZara 60\nLeo 75', expectedOutput: 'Leo 75', isPublic: true },
      { input: '1\nSolo 0', expectedOutput: 'Solo 0', isPublic: false },
      { input: '4\nA 10\nB 20\nC 30\nD 40', expectedOutput: 'D 40', isPublic: false }
    ]
  },
  {
    id: 'F07-C2',
    topicId: 'F07',
    title: 'Const-Reference Inventory Struct Evaluator',
    pattern: 'const vector<Struct>& Zero-Copy Pass',
    difficulty: 'Intermediate',
    problemStatement:
      'Represent warehouse entries with struct Item { long long id; long long price; int qty; };. Write a function accepting const vector<Item> &items and threshold T that computes total inventory value (sum of price * qty) and counts how many items have individual line value >= T.',
    inputFormat: 'First line: N and T. Next N lines: id, price, and qty.',
    outputFormat: 'Print two space-separated integers: totalInventoryValue and highValueCount.',
    constraints: ['1 <= N <= 100000', '0 <= price <= 10^6', '0 <= qty <= 10^4'],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

struct Item {
    long long id;
    long long price;
    int qty;
};

pair<long long, int> analyzeInventory(const vector<Item> &items, long long threshold) {
    // TODO: Compute total value (long long) and count of items where price * qty >= threshold.
    return {0, 0};
}

int main() {
    int n;
    long long threshold;
    if (!(cin >> n >> threshold)) return 0;
    vector<Item> items(n);
    for (int i = 0; i < n; ++i) {
        cin >> items[i].id >> items[i].price >> items[i].qty;
    }
    auto res = analyzeInventory(items, threshold);
    cout << res.first << " " << res.second << "\\n";
    return 0;
}`,
    referenceCode: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

struct Item {
    long long id;
    long long price;
    int qty;
};

pair<long long, int> analyzeInventory(const vector<Item> &items, long long threshold) {
    long long total = 0;
    int count = 0;
    for (const Item &it : items) {
        long long lineVal = it.price * it.qty;
        total += lineVal;
        if (lineVal >= threshold) ++count;
    }
    return {total, count};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long threshold;
    if (!(cin >> n >> threshold)) return 0;
    vector<Item> items(n);
    for (int i = 0; i < n; ++i) {
        cin >> items[i].id >> items[i].price >> items[i].qty;
    }
    auto res = analyzeInventory(items, threshold);
    cout << res.first << " " << res.second << "\\n";
    return 0;
}`,
    targetTimeComplexity: 'O(N)',
    targetSpaceComplexity: 'O(N)',
    hints: ['Pass const vector<Item>& and loop by const Item& to avoid copying the entire array.'],
    testCases: [
      { input: '3 100\n101 25 4\n102 10 5\n103 60 2', expectedOutput: '270 2', isPublic: true },
      { input: '2 500\n1 100 2\n2 50 5', expectedOutput: '450 0', isPublic: false },
      { input: '1 1\n9 1000000 1000', expectedOutput: '1000000000 1', isPublic: false }
    ]
  }
];

export const TOPIC_TO_DSA_CODING_IDS: Record<string, string[]> = {
  A01: ['ARR-001', 'ARR-002', 'ARR-003'],
  A02: ['ARR-005', 'ARR-009', 'ARR-001'],
  A03: ['ARR-002', 'ARR-003', 'ARR-004', 'ARR-006', 'ARR-007', 'ARR-008', 'ARR-010'],
  A04: ['ARR-008', 'ARR-013', 'ARR-016'],
  A05: [
    'ARR-006', 'ARR-007', 'ARR-009', 'ARR-011', 'ARR-012', 'ARR-015',
    'STR-002', 'STR-003', 'STR-004', 'STR-006', 'STR-007', 'STR-011', 'STR-012'
  ],
  A06: ['ARR-014', 'ARR-016', 'ARR-015'],
  STR: [
    'STR-001', 'STR-002', 'STR-003', 'STR-004', 'STR-005', 'STR-006',
    'STR-007', 'STR-008', 'STR-009', 'STR-010', 'STR-011', 'STR-012'
  ],
  LL01: ['LL-001', 'LL-002'],
  LL02: ['LL-001', 'LL-002', 'LL-003'],
  LL03: ['LL-004', 'LL-005', 'LL-009', 'LL-010', 'LL-012'],
  LL04: ['LL-006', 'LL-007', 'LL-008', 'LL-004'],
  LL05: ['LL-006', 'LL-007', 'LL-008', 'LL-011', 'LL-012'],
  ST01: ['STK-001', 'STK-002', 'STK-003', 'STK-004', 'STK-008'],
  ST02: ['STK-001', 'STK-002'],
  ST03: ['STK-001', 'STK-002', 'STK-003'],
  ST04: ['STK-003', 'STK-007'],
  ST05: ['STK-002', 'STK-003', 'STK-004', 'STK-008'],
  ST06: ['STK-005', 'STK-006', 'STK-008', 'STK-009', 'STK-010'],
  Q01: ['QUE-001', 'QUE-002', 'QUE-003', 'QUE-004', 'QUE-005', 'QUE-007', 'QUE-010'],
  Q02: ['QUE-001', 'QUE-002'],
  Q03: ['QUE-001', 'QUE-002', 'QUE-006'],
  Q04: ['QUE-001', 'QUE-006', 'QUE-008'],
  Q05: ['QUE-002', 'QUE-007', 'QUE-009'],
  Q06: ['QUE-003', 'QUE-004', 'QUE-005', 'QUE-008', 'QUE-009', 'QUE-010']
};
