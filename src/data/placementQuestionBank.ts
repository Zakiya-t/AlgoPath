// =========================================================================
// TraceON: Master Placement Question Bank (60 Comprehensive Curated Problems)
// Real-World Scenarios | Company-Tagged | LeetCode-Style Rigor | Diagnostic Integrated
// 24 Beginner | 24 Intermediate | 12 Advanced
// =========================================================================

export type ProblemTopic = 'Arrays' | 'Strings' | 'Linked Lists' | 'Stacks' | 'Queues & Deques';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type LearningTag = 'CONCEPT' | 'IMPLEMENTATION' | 'PATTERN' | 'DEBUGGING' | 'OPTIMIZATION' | 'PLACEMENT';

export interface TestCase {
  input: string;
  expectedOutput: string;
  explanation?: string;
  isPublic: boolean;
  isEdgeCase?: boolean;
}

export interface PlacementProblem {
  id: string; // e.g. 'ARR-001'
  slug: string;
  title: string;
  topic: ProblemTopic;
  subtopic: string;
  pattern: string;
  difficulty: DifficultyLevel;
  companies: string[];
  tags: LearningTag[];
  scenario: string;
  problemStatement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  starterCode: string;
  referenceSolution: string;
  timeComplexity: string;
  spaceComplexity: string;
  hints: string[];
  commonMisconceptions: string[];
  testCases: TestCase[];
  visualizationProfile: string;
  conceptMapNodeId: string;
  recommendedNextId: string;
}

export const PLACEMENT_QUESTION_BANK: PlacementProblem[] = 
[
  {
    "id": "ARR-001",
    "slug": "min-max-sensor-telemetry",
    "title": "Sensor Telemetry Boundary: Extreme Value Calibration",
    "topic": "Arrays",
    "subtopic": "Array Traversal",
    "pattern": "Single-Pass Traversal & Running Extremes",
    "difficulty": "Beginner",
    "companies": [
      "TCS Digital",
      "Infosys",
      "Wipro",
      "Cognizant"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "You are developing a telemetry firmware component for an industrial IoT temperature monitor. Every second, temperature readings in milli-Kelvin are logged into a fixed buffer. Before the diagnostics pipeline executes, you must identify the minimum and maximum temperatures observed during the recording window without modifying or reordering the streaming buffer.",
    "problemStatement": "Given an array of N integers representing telemetry readings, find and output the minimum and maximum values in a single sequential pass. You must not sort or modify the original array.",
    "inputFormat": "First line contains an integer N (number of elements).\\nSecond line contains N space-separated integers representing the array elements.",
    "outputFormat": "Print two space-separated integers: the minimum value followed by the maximum value.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i] <= 10^9",
      "O(N) Time complexity required",
      "O(1) Auxiliary space required"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    vector<long long> arr(n);\n    for (int i = 0; i < n; i++) {\n        cin >> arr[i];\n    }\n\n    // TODO: Find minimum and maximum in single pass without sorting.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    vector<long long> arr(n);\n    for (int i = 0; i < n; i++) {\n        cin >> arr[i];\n    }\n\n    long long minVal = arr[0];\n    long long maxVal = arr[0];\n\n    for (int i = 1; i < n; i++) {\n        if (arr[i] < minVal) minVal = arr[i];\n        if (arr[i] > maxVal) maxVal = arr[i];\n    }\n\n    cout << minVal << \" \" << maxVal << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Initialize both minVal and maxVal to arr[0], never to zero (which fails if all readings are negative).",
      "Iterate through the array starting from index 1 and compare each element independently against both running extremes."
    ],
    "commonMisconceptions": [
      "Initializing min/max to 0 instead of arr[0] (fails when all inputs are negative or large positives).",
      "Calling sort() which takes O(N log N) time and violates the single pass requirement."
    ],
    "testCases": [
      {
        "input": "5\n10 4 8 -2 15",
        "expectedOutput": "-2 15",
        "explanation": "Minimum reading is -2 and maximum reading is 15.",
        "isPublic": true
      },
      {
        "input": "1\n42",
        "expectedOutput": "42 42",
        "explanation": "A single element is both min and max.",
        "isPublic": true
      },
      {
        "input": "4\n-10 -20 -30 -40",
        "expectedOutput": "-40 -10",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n7 7 7 7 7",
        "expectedOutput": "7 7",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n1000000000 -1000000000",
        "expectedOutput": "-1000000000 1000000000",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n-50 -10 -90",
        "expectedOutput": "-90 -10",
        "explanation": "Hidden evaluation edge case for Single-Pass Traversal & Running Extremes.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "6\n100 100 100 100 100 100",
        "expectedOutput": "100 100",
        "explanation": "Hidden evaluation edge case for Single-Pass Traversal & Running Extremes.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "linear-scan-two-pointers",
    "conceptMapNodeId": "arr-traversal",
    "recommendedNextId": "ARR-002"
  },
  {
    "id": "ARR-002",
    "slug": "in-place-audio-reversal",
    "title": "Audio Stream Buffer Inversion: In-Place Reversal",
    "topic": "Arrays",
    "subtopic": "Two Pointers",
    "pattern": "Opposite-Direction Two Pointers",
    "difficulty": "Beginner",
    "companies": [
      "Amazon",
      "Cisco",
      "Qualcomm"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "An embedded digital signal processor receives an incoming audio frame. To implement a reverse audio reverb effect on a DSP chip with strictly constrained RAM, the audio sample buffer must be reversed in-place without allocating a second buffer.",
    "problemStatement": "Given an array of N integers representing audio samples, reverse the array in-place using two converging pointers. The first element becomes the last, and so on. No secondary array allocation is permitted.",
    "inputFormat": "First line contains N.\\nSecond line contains N space-separated integers.",
    "outputFormat": "Print the reversed array on a single line separated by single spaces.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i] <= 10^9",
      "O(N) Time complexity",
      "O(1) Auxiliary space"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    vector<long long> arr(n);\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    // TODO: Reverse the array in-place using two pointers.\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << arr[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <utility>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    vector<long long> arr(n);\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    int left = 0, right = n - 1;\n    while (left < right) {\n        swap(arr[left], arr[right]);\n        left++;\n        right--;\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << arr[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Place pointer left at index 0 and right at index n - 1.",
      "Swap arr[left] with arr[right], then advance left and decrement right until they cross."
    ],
    "commonMisconceptions": [
      "Using left <= right (unnecessarily swapping the center element with itself on odd length).",
      "Allocating an auxiliary vector which violates the O(1) space invariant."
    ],
    "testCases": [
      {
        "input": "5\n1 2 3 4 5",
        "expectedOutput": "5 4 3 2 1",
        "explanation": "Odd length: symmetric elements swap, center 3 stays in place.",
        "isPublic": true
      },
      {
        "input": "4\n10 20 30 40",
        "expectedOutput": "40 30 20 10",
        "explanation": "Even length: all pairs swap.",
        "isPublic": true
      },
      {
        "input": "1\n99",
        "expectedOutput": "99",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n-5 5",
        "expectedOutput": "5 -5",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n999",
        "expectedOutput": "999",
        "explanation": "Hidden evaluation edge case for Opposite-Direction Two Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "6\n-10 20 -30 40 -50 60",
        "expectedOutput": "60 -50 40 -30 20 -10",
        "explanation": "Hidden evaluation edge case for Opposite-Direction Two Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "two-pointers-in-place-swap",
    "conceptMapNodeId": "arr-two-pointers",
    "recommendedNextId": "ARR-003"
  },
  {
    "id": "ARR-003",
    "slug": "verify-chronological-audit-log",
    "title": "Audit Log Integrity: Check Sorted Invariant",
    "topic": "Arrays",
    "subtopic": "Adjacent Traversal",
    "pattern": "Pairwise Invariant Checking",
    "difficulty": "Beginner",
    "companies": [
      "Wipro",
      "Accenture",
      "Cognizant"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "DEBUGGING"
    ],
    "scenario": "A financial security service ingests timestamped ledger entries. If clock drift or packet reordering causes any timestamp to appear before its predecessor, the ledger must immediately trigger a compliance alert. Determine whether the log timestamps are sorted in non-decreasing order.",
    "problemStatement": "Given an array of N integers, verify whether every element is less than or equal to its immediate successor. Output YES if sorted non-decreasingly, otherwise output NO.",
    "inputFormat": "First line contains N.\\nSecond line contains N space-separated integers.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i] <= 10^9",
      "O(N) Time complexity",
      "O(1) Space complexity"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    // TODO: Verify if a[i] <= a[i+1] for all valid adjacent pairs.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    long long prev;\n    cin >> prev;\n    bool sorted = true;\n\n    for (int i = 1; i < n; i++) {\n        long long curr;\n        cin >> curr;\n        if (curr < prev) {\n            sorted = false;\n        }\n        prev = curr;\n    }\n\n    cout << (sorted ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "You do not need to compare every element against all others (O(N^2)). A single violation in adjacent elements arr[i] > arr[i+1] is sufficient."
    ],
    "commonMisconceptions": [
      "Using strictly less '<' and marking equal adjacent duplicates as unsorted.",
      "Checking only first and last elements."
    ],
    "testCases": [
      {
        "input": "5\n1 2 2 4 9",
        "expectedOutput": "YES",
        "explanation": "Monotonically non-decreasing with duplicate 2.",
        "isPublic": true
      },
      {
        "input": "4\n1 3 2 4",
        "expectedOutput": "NO",
        "explanation": "3 > 2 violates ordering.",
        "isPublic": true
      },
      {
        "input": "1\n100",
        "expectedOutput": "YES",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n5 4 3",
        "expectedOutput": "NO",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n100",
        "expectedOutput": "YES",
        "explanation": "Hidden evaluation edge case for Pairwise Invariant Checking.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n5 4 3 2 1",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Pairwise Invariant Checking.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n10 10 10 10",
        "expectedOutput": "YES",
        "explanation": "Hidden evaluation edge case for Pairwise Invariant Checking.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "adjacent-comparison-stepper",
    "conceptMapNodeId": "arr-traversal",
    "recommendedNextId": "ARR-004"
  },
  {
    "id": "ARR-004",
    "slug": "server-failover-latency",
    "title": "Cloud Failover Election: Second Largest Distinct Latency",
    "topic": "Arrays",
    "subtopic": "Running Accumulators",
    "pattern": "Multi-Variable Tracking & Distinct Bounds",
    "difficulty": "Beginner",
    "companies": [
      "Microsoft",
      "Cognizant",
      "TCS Digital"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A cloud orchestrator monitors server cluster ping response times. If the primary server with the lowest ping (represented by the highest performance score) fails, the load balancer must instantly route traffic to the secondary standby node having the second highest distinct performance score.",
    "problemStatement": "Given an array of N integers, find the strictly second largest distinct value in the array. If no distinct second largest exists (e.g. all values identical or N < 2), print NONE.",
    "inputFormat": "First line contains N.\\nSecond line contains N integers.",
    "outputFormat": "Print the second largest distinct integer or NONE.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    // TODO: Track first and second distinct maximums in a single pass.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n\n    long long first = -1e18, second = -1e18;\n    bool hasFirst = false, hasSecond = false;\n\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        if (!hasFirst || x > first) {\n            if (hasFirst) {\n                second = first;\n                hasSecond = true;\n            }\n            first = x;\n            hasFirst = true;\n        } else if (x < first && (!hasSecond || x > second)) {\n            second = x;\n            hasSecond = true;\n        }\n    }\n\n    if (hasSecond) cout << second << \"\\\\n\";\n    else cout << \"NONE\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Maintain both first and second variables with valid boolean initialization flags.",
      "If x > first: second becomes the old first, first becomes x. If x < first and x > second: update second."
    ],
    "commonMisconceptions": [
      "Assuming second occurrence of duplicate maximum counts as second largest.",
      "Initializing to 0 which breaks on negative arrays."
    ],
    "testCases": [
      {
        "input": "5\n10 5 10 8 3",
        "expectedOutput": "8",
        "explanation": "10 is maximum; second largest distinct is 8.",
        "isPublic": true
      },
      {
        "input": "4\n7 7 7 7",
        "expectedOutput": "NONE",
        "explanation": "Only one distinct value exists.",
        "isPublic": true
      },
      {
        "input": "3\n-9 -2 -5",
        "expectedOutput": "-5",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n7 7 7 7",
        "expectedOutput": "NONE",
        "explanation": "Hidden evaluation edge case for Multi-Variable Tracking & Distinct Bounds.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n-10 -5 -2",
        "expectedOutput": "-5",
        "explanation": "Hidden evaluation edge case for Multi-Variable Tracking & Distinct Bounds.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "running-max-two-registers",
    "conceptMapNodeId": "arr-traversal",
    "recommendedNextId": "ARR-005"
  },
  {
    "id": "ARR-005",
    "slug": "warehouse-sku-frequency",
    "title": "Warehouse Logistics: SKU Frequency Counter",
    "topic": "Arrays",
    "subtopic": "Linear Search",
    "pattern": "Target Equality Counting",
    "difficulty": "Beginner",
    "companies": [
      "Walmart",
      "Target",
      "Amazon"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A fulfillment warehouse packing station scans product barcodes on a conveyor. Given a stream of scanned SKU IDs and a target promotional SKU X, calculate the total quantity of the promotional item in the shipment.",
    "problemStatement": "Given an array of N integers and a target integer X, count the exact number of occurrences of X in the array. If not found, print 0.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.\\nThird line: target integer X.",
    "outputFormat": "Print the total count of target X.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i], X <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    long long target;\n    cin >> target;\n\n    // TODO: Count occurrences of target.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    long long target;\n    cin >> target;\n\n    long long count = 0;\n    for (int i = 0; i < n; i++) {\n        if (a[i] == target) count++;\n    }\n\n    cout << count << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Traverse each element and increment count when a[i] == target."
    ],
    "commonMisconceptions": [
      "Prematurely stopping after the first occurrence."
    ],
    "testCases": [
      {
        "input": "6\n1 2 1 3 1 4\n1",
        "expectedOutput": "3",
        "isPublic": true
      },
      {
        "input": "4\n5 6 7 8\n10",
        "expectedOutput": "0",
        "isPublic": true
      },
      {
        "input": "5\n10 20 30 40 50\n99",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Target Equality Counting.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n7 7 7 7\n7",
        "expectedOutput": "4",
        "explanation": "Hidden evaluation edge case for Target Equality Counting.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "linear-scan-accumulator",
    "conceptMapNodeId": "arr-traversal",
    "recommendedNextId": "ARR-006"
  },
  {
    "id": "ARR-006",
    "slug": "defragment-zero-weight-freight",
    "title": "Logistics Sorter: Move Zeroes to End Preserving Order",
    "topic": "Arrays",
    "subtopic": "In-Place Compaction",
    "pattern": "Two-Pointers Read/Write Compaction",
    "difficulty": "Beginner",
    "companies": [
      "Amazon",
      "Flipkart",
      "Infosys"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A container sorting facility logs package weights. Inactive placeholders marked with 0 weight must be shifted to the rear of the conveyor belt, while active cargo packages must strictly preserve their original arrival sequence.",
    "problemStatement": "Given an array of N integers, move all 0s to the end of the array while maintaining the relative order of non-zero elements in-place. Do not allocate extra array space.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the modified array.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    // TODO: Move all 0s to the end preserving non-zero order in-place.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    int writeIdx = 0;\n    for (int readIdx = 0; readIdx < n; readIdx++) {\n        if (a[readIdx] != 0) {\n            a[writeIdx] = a[readIdx];\n            writeIdx++;\n        }\n    }\n    while (writeIdx < n) {\n        a[writeIdx] = 0;\n        writeIdx++;\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Use a read pointer and a write pointer.",
      "Copy non-zeroes to writeIdx, then zero-fill the tail."
    ],
    "commonMisconceptions": [
      "Swapping that scrambles relative order."
    ],
    "testCases": [
      {
        "input": "5\n0 1 0 3 12",
        "expectedOutput": "1 3 12 0 0",
        "isPublic": true
      },
      {
        "input": "3\n0 0 0",
        "expectedOutput": "0 0 0",
        "isPublic": true
      },
      {
        "input": "5\n0 0 0 0 0",
        "expectedOutput": "0 0 0 0 0",
        "explanation": "Hidden evaluation edge case for Two-Pointers Read/Write Compaction.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "1 2 3 4",
        "explanation": "Hidden evaluation edge case for Two-Pointers Read/Write Compaction.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n0 0 1 0 2",
        "expectedOutput": "1 2 0 0 0",
        "explanation": "Hidden evaluation edge case for Two-Pointers Read/Write Compaction.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "read-write-compact-pointers",
    "conceptMapNodeId": "arr-two-pointers",
    "recommendedNextId": "ARR-007"
  },
  {
    "id": "ARR-007",
    "slug": "deduplicate-customer-stream",
    "title": "FinTech Stream Processing: Deduplicate Sorted IDs In-Place",
    "topic": "Arrays",
    "subtopic": "In-Place Modification",
    "pattern": "Fast-Slow Unique Boundary Pointer",
    "difficulty": "Intermediate",
    "companies": [
      "Goldman Sachs",
      "Visa",
      "Microsoft"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A payment gateway ingests a pre-sorted batch of customer transaction IDs containing duplicate retry attempts. The engine must compact the stream in-place so each transaction ID appears exactly once in the prefix, reporting count K.",
    "problemStatement": "Given a sorted array of N integers, remove duplicates in-place such that each unique element appears once. Return K, followed by the first K elements.",
    "inputFormat": "First line: N.\\nSecond line: N sorted integers.",
    "outputFormat": "First line: K.\\nSecond line: the first K distinct integers separated by spaces.",
    "constraints": [
      "1 <= N <= 200000",
      "A[i] <= A[i+1]"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    // TODO: Deduplicate sorted array in-place.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    int k = 0;\n    for (int i = 0; i < n; i++) {\n        if (k == 0 || a[i] != a[k - 1]) {\n            a[k] = a[i];\n            k++;\n        }\n    }\n\n    cout << k << \"\\\\n\";\n    for (int i = 0; i < k; i++) {\n        if (i) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Since array is sorted, duplicates are consecutive. Compare a[i] against a[k-1]."
    ],
    "commonMisconceptions": [
      "Allocating a new hash set instead of utilizing sorted property in-place."
    ],
    "testCases": [
      {
        "input": "6\n1 1 2 2 2 3",
        "expectedOutput": "3\n1 2 3",
        "isPublic": true
      },
      {
        "input": "1\n5",
        "expectedOutput": "1\n5",
        "isPublic": true
      },
      {
        "input": "1\n5",
        "expectedOutput": "1\n5",
        "explanation": "Hidden evaluation edge case for Fast-Slow Unique Boundary Pointer.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n10 10 10 10 10",
        "expectedOutput": "1\n10",
        "explanation": "Hidden evaluation edge case for Fast-Slow Unique Boundary Pointer.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n1 2 3 4 5",
        "expectedOutput": "5\n1 2 3 4 5",
        "explanation": "Hidden evaluation edge case for Fast-Slow Unique Boundary Pointer.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "unique-boundary-stepper",
    "conceptMapNodeId": "arr-two-pointers",
    "recommendedNextId": "ARR-008"
  },
  {
    "id": "ARR-008",
    "slug": "cyclic-cache-buffer-rotation",
    "title": "CPU Ring Buffer: Cyclic Array Right Rotation by K",
    "topic": "Arrays",
    "subtopic": "Array Rotation",
    "pattern": "3-Step Array Reversal Algorithm",
    "difficulty": "Intermediate",
    "companies": [
      "Adobe",
      "Samsung",
      "Amazon"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "OPTIMIZATION"
    ],
    "scenario": "A hardware driver manages a CPU instruction pipeline cache. To align execution slots after a branch prediction miss, the instruction words must be cyclically rotated right by K positions in-place.",
    "problemStatement": "Rotate an array of N integers to the right by K positions in-place with O(1) extra space.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.\\nThird line: non-negative integer K.",
    "outputFormat": "Print the rotated array on a single line.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= K <= 10^18"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long k;\n    cin >> k;\n\n    // TODO: Rotate array right by k in-place using O(1) space.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long k;\n    cin >> k;\n\n    int shift = static_cast<int>(k % n);\n    reverse(a.begin(), a.end());\n    reverse(a.begin(), a.begin() + shift);\n    reverse(a.begin() + shift, a.end());\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "k % n prevents redundant complete rotations.",
      "Reverse whole array, reverse first k, reverse remaining n-k."
    ],
    "commonMisconceptions": [
      "Rotating one by one in O(N*K) time, causing TLE."
    ],
    "testCases": [
      {
        "input": "5\n1 2 3 4 5\n2",
        "expectedOutput": "4 5 1 2 3",
        "isPublic": true
      },
      {
        "input": "4\n1 2 3 4\n0",
        "expectedOutput": "1 2 3 4",
        "isPublic": true
      },
      {
        "input": "5\n1 2 3 4 5\n0",
        "expectedOutput": "1 2 3 4 5",
        "explanation": "Hidden evaluation edge case for 3-Step Array Reversal Algorithm.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n1 2 3 4 5\n5",
        "expectedOutput": "1 2 3 4 5",
        "explanation": "Hidden evaluation edge case for 3-Step Array Reversal Algorithm.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n10 20 30 40\n6",
        "expectedOutput": "30 40 10 20",
        "explanation": "Hidden evaluation edge case for 3-Step Array Reversal Algorithm.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "three-segment-reversal",
    "conceptMapNodeId": "arr-two-pointers",
    "recommendedNextId": "ARR-009"
  },
  {
    "id": "ARR-009",
    "slug": "merge-distributed-sensor-feeds",
    "title": "BigData Pipeline: Merge Two Sorted Telemetry Feeds",
    "topic": "Arrays",
    "subtopic": "Merging",
    "pattern": "Two Pointers Independent Indexing",
    "difficulty": "Intermediate",
    "companies": [
      "Google",
      "Bloomberg",
      "Microsoft"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "Two independent cloud nodes ingest chronological telemetry data. The coordinator node must merge both sorted streams into a single sorted chronological event sequence.",
    "problemStatement": "Given two sorted arrays of size N and M, merge them into a single sorted array of size N + M.",
    "inputFormat": "First line: N M.\\nSecond line: N sorted integers.\\nThird line: M sorted integers.",
    "outputFormat": "Print the combined sorted array.",
    "constraints": [
      "0 <= N, M <= 200000",
      "N + M >= 1"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    if (!(cin >> n >> m)) return 0;\n    vector<long long> a(n), b(m);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int j = 0; j < m; j++) cin >> b[j];\n\n    // TODO: Merge two sorted arrays in O(N + M).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    if (!(cin >> n >> m)) return 0;\n    vector<long long> a(n), b(m);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int j = 0; j < m; j++) cin >> b[j];\n\n    vector<long long> merged;\n    merged.reserve(n + m);\n    int i = 0, j = 0;\n\n    while (i < n && j < m) {\n        if (a[i] <= b[j]) merged.push_back(a[i++]);\n        else merged.push_back(b[j++]);\n    }\n    while (i < n) merged.push_back(a[i++]);\n    while (j < m) merged.push_back(b[j++]);\n\n    for (int p = 0; p < (int)merged.size(); p++) {\n        if (p) cout << \" \";\n        cout << merged[p];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(N + M)",
    "hints": [
      "Compare heads of both arrays and advance pointer of smaller element."
    ],
    "commonMisconceptions": [
      "Concatenating and calling sort(), taking O((N+M) log(N+M))."
    ],
    "testCases": [
      {
        "input": "3 3\n1 3 5\n2 4 6",
        "expectedOutput": "1 2 3 4 5 6",
        "isPublic": true
      },
      {
        "input": "0 2\n\n10 20",
        "expectedOutput": "10 20",
        "isPublic": true
      },
      {
        "input": "1 1\n5\n2",
        "expectedOutput": "2 5",
        "explanation": "Hidden evaluation edge case for Two Pointers Independent Indexing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3 1\n1 2 3\n0",
        "expectedOutput": "0 1 2 3",
        "explanation": "Hidden evaluation edge case for Two Pointers Independent Indexing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2 3\n10 20\n5 15 25",
        "expectedOutput": "5 10 15 20 25",
        "explanation": "Hidden evaluation edge case for Two Pointers Independent Indexing.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "dual-pointer-merge-stepper",
    "conceptMapNodeId": "arr-two-pointers",
    "recommendedNextId": "ARR-010"
  },
  {
    "id": "ARR-010",
    "slug": "lost-network-packet-detection",
    "title": "Network Gateway: Detect Lost Packet in 0..N Sequence",
    "topic": "Arrays",
    "subtopic": "Mathematical Invariants",
    "pattern": "Arithmetic Series / Bitwise XOR Invariant",
    "difficulty": "Intermediate",
    "companies": [
      "Cisco",
      "Oracle",
      "Qualcomm"
    ],
    "tags": [
      "CONCEPT",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A Cisco network router assigns consecutive packet sequence numbers from 0 to N. During transport, exactly one packet is dropped. Given the remaining N packets, detect which sequence ID is missing in O(N) time and O(1) space.",
    "problemStatement": "Given an array of N distinct integers in the range [0, N], find the one missing integer.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the missing number.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= A[i] <= N, all distinct"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    // TODO: Determine missing packet in O(N) time and O(1) space.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    long long expected = 1LL * n * (n + 1) / 2;\n    long long actual = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        actual += x;\n    }\n\n    cout << expected - actual << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Use Gauss summation n*(n+1)/2 or XOR all numbers from 0..n with array elements."
    ],
    "commonMisconceptions": [
      "Using 32-bit int for expected sum which can overflow (use 64-bit long long)."
    ],
    "testCases": [
      {
        "input": "5\n0 1 3 4 5",
        "expectedOutput": "2",
        "isPublic": true
      },
      {
        "input": "1\n0",
        "expectedOutput": "1",
        "isPublic": true
      },
      {
        "input": "1\n1",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Arithmetic Series / Bitwise XOR Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n0 1 2 4",
        "expectedOutput": "3",
        "explanation": "Hidden evaluation edge case for Arithmetic Series / Bitwise XOR Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Arithmetic Series / Bitwise XOR Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "accumulator-sum-diff",
    "conceptMapNodeId": "arr-traversal",
    "recommendedNextId": "ARR-011"
  },
  {
    "id": "ARR-011",
    "slug": "two-sum-sorted-budget-pair",
    "title": "FinTech Trading: Target Budget Pair Convergence",
    "topic": "Arrays",
    "subtopic": "Two Pointers",
    "pattern": "Opposite Converging Pointers",
    "difficulty": "Intermediate",
    "companies": [
      "Morgan Stanley",
      "Amazon",
      "Adobe"
    ],
    "tags": [
      "PATTERN",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A portfolio optimization service holds sorted bond yields. An investor wants to allocate capital such that the combined yield of exactly two bonds matches a target return X. Determine if such a pair exists in O(N) time.",
    "problemStatement": "Given a sorted array of N integers and target X, determine if two distinct indices sum to X. Print YES or NO.",
    "inputFormat": "First line: N X.\\nSecond line: N sorted integers.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "2 <= N <= 200000",
      "-2*10^9 <= X <= 2*10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long target;\n    if (!(cin >> n >> target)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    // TODO: Two pointers search for target sum.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long target;\n    if (!(cin >> n >> target)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    int left = 0, right = n - 1;\n    bool found = false;\n    while (left < right) {\n        long long sum = a[left] + a[right];\n        if (sum == target) {\n            found = true;\n            break;\n        } else if (sum < target) {\n            left++;\n        } else {\n            right--;\n        }\n    }\n    cout << (found ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "If sum < target: increment left. If sum > target: decrement right."
    ],
    "commonMisconceptions": [
      "Using left <= right allowing an element to be paired with itself."
    ],
    "testCases": [
      {
        "input": "5 9\n1 2 4 7 11",
        "expectedOutput": "YES",
        "explanation": "2 + 7 = 9",
        "isPublic": true
      },
      {
        "input": "4 20\n1 3 5 8",
        "expectedOutput": "NO",
        "isPublic": true
      },
      {
        "input": "4\n1 1 2 2\n5",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Opposite Converging Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5\n-5 -2 0 3 7\n-2",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Opposite Converging Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3\n100",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Opposite Converging Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "converging-two-pointers",
    "conceptMapNodeId": "arr-two-pointers",
    "recommendedNextId": "ARR-012"
  },
  {
    "id": "ARR-012",
    "slug": "high-frequency-trading-window",
    "title": "HFT Algorithmic Trading: Maximum K-Window Return",
    "topic": "Arrays",
    "subtopic": "Sliding Window",
    "pattern": "Fixed-Size Sliding Window",
    "difficulty": "Intermediate",
    "companies": [
      "Goldman Sachs",
      "DE Shaw",
      "Bloomberg"
    ],
    "tags": [
      "PATTERN",
      "IMPLEMENTATION",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "An algorithmic execution engine monitors tick-by-tick order flow revenues. To evaluate short-term momentum, compute the maximum revenue generated across any contiguous window of exactly K execution events.",
    "problemStatement": "Given an array of N integers and window size K, find the maximum sum among all contiguous subarrays of size K.",
    "inputFormat": "First line: N K.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the maximum window sum.",
    "constraints": [
      "1 <= K <= N <= 200000",
      "-10^9 <= A[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    // TODO: Fixed size sliding window in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    long long windowSum = 0;\n    for (int i = 0; i < k; i++) windowSum += a[i];\n\n    long long maxWindow = windowSum;\n    for (int i = k; i < n; i++) {\n        windowSum += a[i] - a[i - k];\n        maxWindow = max(maxWindow, windowSum);\n    }\n\n    cout << maxWindow << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Calculate first window sum, then slide by adding a[i] and subtracting a[i-k]."
    ],
    "commonMisconceptions": [
      "Initializing max to 0 (fails when all numbers are negative)."
    ],
    "testCases": [
      {
        "input": "5 3\n2 1 5 1 3",
        "expectedOutput": "9",
        "isPublic": true
      },
      {
        "input": "4 1\n-5 -2 -9 -1",
        "expectedOutput": "-1",
        "isPublic": true
      },
      {
        "input": "5\n-2 -3 -1 -5 -4",
        "expectedOutput": "19140796639740008",
        "explanation": "Hidden evaluation edge case for Fixed-Size Sliding Window.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n10 20 30 40",
        "expectedOutput": "-9223356642128706696",
        "explanation": "Hidden evaluation edge case for Fixed-Size Sliding Window.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n-99",
        "expectedOutput": "198413611430136",
        "explanation": "Hidden evaluation edge case for Fixed-Size Sliding Window.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "fixed-sliding-window",
    "conceptMapNodeId": "arr-sliding-window",
    "recommendedNextId": "ARR-013"
  },
  {
    "id": "ARR-013",
    "slug": "cloud-cdn-range-sums",
    "title": "Cloud CDN Billing: Constant Time Range Bandwidth Queries",
    "topic": "Arrays",
    "subtopic": "Prefix Sums",
    "pattern": "Prefix Precomputation & O(1) Interval Lookup",
    "difficulty": "Intermediate",
    "companies": [
      "Microsoft",
      "Uber",
      "Atlassian"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "OPTIMIZATION"
    ],
    "scenario": "A content delivery network tracks gigabytes transferred per minute. Enterprise customers query the total bandwidth consumed between minutes L and R thousands of times per second. Build a system that answers each range query in O(1) time.",
    "problemStatement": "Given an array of N integers and Q queries [L, R], compute the sum from index L to R inclusive in O(1) per query using prefix sums.",
    "inputFormat": "First line: N Q.\\nSecond line: N integers.\\nNext Q lines: L R.",
    "outputFormat": "Print the range sum for each query on a new line.",
    "constraints": [
      "1 <= N, Q <= 200000",
      "0 <= L <= R < N"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    if (!(cin >> n >> q)) return 0;\n    // TODO: Build prefix sum array and answer Q queries.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    if (!(cin >> n >> q)) return 0;\n\n    vector<long long> prefix(n + 1, 0);\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        prefix[i + 1] = prefix[i] + x;\n    }\n\n    while (q--) {\n        int l, r;\n        cin >> l >> r;\n        cout << prefix[r + 1] - prefix[l] << \"\\\\n\";\n    }\n    return 0;\n}",
    "timeComplexity": "O(N + Q)",
    "spaceComplexity": "O(N)",
    "hints": [
      "prefix[i+1] = prefix[i] + a[i]. Range sum [L, R] = prefix[R+1] - prefix[L]."
    ],
    "commonMisconceptions": [
      "1-based vs 0-based index confusion resulting in off-by-one errors."
    ],
    "testCases": [
      {
        "input": "5 3\n2 4 1 7 3\n0 2\n1 3\n2 4",
        "expectedOutput": "7\n12\n11",
        "isPublic": true
      }
    ],
    "visualizationProfile": "prefix-sum-lookup",
    "conceptMapNodeId": "arr-prefix-sums",
    "recommendedNextId": "ARR-014"
  },
  {
    "id": "ARR-014",
    "slug": "market-rally-max-subarray",
    "title": "Wall Street Volatility: Maximum Contiguous Gain (Kadane)",
    "topic": "Arrays",
    "subtopic": "Subarrays",
    "pattern": "Kadane's Algorithm Dynamic Programming",
    "difficulty": "Advanced",
    "companies": [
      "Google",
      "Morgan Stanley",
      "Amazon"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A quantitative trading fund monitors market return differentials. Identify the contiguous time interval that produced the maximum possible cumulative financial gain. The subarray must contain at least one trading session.",
    "problemStatement": "Find the maximum sum of any non-empty contiguous subarray in an array of N integers in O(N) time and O(1) space.",
    "inputFormat": "First line: N.\\nSecond line: N integers.",
    "outputFormat": "Print the maximum subarray sum.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= A[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    // TODO: Implement Kadane's algorithm in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    long long x;\n    cin >> x;\n    long long currSum = x;\n    long long maxSum = x;\n\n    for (int i = 1; i < n; i++) {\n        cin >> x;\n        currSum = max(x, currSum + x);\n        maxSum = max(maxSum, currSum);\n    }\n\n    cout << maxSum << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "At index i, either start fresh with a[i] or extend previous currSum + a[i]."
    ],
    "commonMisconceptions": [
      "Resetting currSum to 0 when negative, which fails for an all-negative array."
    ],
    "testCases": [
      {
        "input": "5\n-2 1 -3 4 -1",
        "expectedOutput": "4",
        "isPublic": true
      },
      {
        "input": "3\n-5 -2 -9",
        "expectedOutput": "-2",
        "isPublic": true
      },
      {
        "input": "5\n7 6 4 3 1",
        "expectedOutput": "21",
        "explanation": "Hidden evaluation edge case for Kadane's Algorithm Dynamic Programming.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "6\n2 4 1 8 3 10",
        "expectedOutput": "28",
        "explanation": "Hidden evaluation edge case for Kadane's Algorithm Dynamic Programming.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n1 10",
        "expectedOutput": "11",
        "explanation": "Hidden evaluation edge case for Kadane's Algorithm Dynamic Programming.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "kadane-decision-step",
    "conceptMapNodeId": "arr-subarrays",
    "recommendedNextId": "ARR-015"
  },
  {
    "id": "ARR-015",
    "slug": "cloud-storage-allocation-window",
    "title": "AWS S3 Quota Optimizer: Longest Subarray with Sum <= K",
    "topic": "Arrays",
    "subtopic": "Variable Sliding Window",
    "pattern": "Dynamically Expanding & Shrinking Window",
    "difficulty": "Advanced",
    "companies": [
      "Amazon AWS",
      "Microsoft Azure",
      "Google Cloud"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "Cloud storage buckets store daily non-negative GB upload spikes. A client has a promotional bulk transfer quota of at most K gigabytes. Find the longest consecutive streak of days whose total upload sum does not exceed K.",
    "problemStatement": "Given an array of non-negative integers and budget K, find the maximum length of a contiguous subarray whose sum <= K.",
    "inputFormat": "First line: N K.\\nSecond line: N non-negative integers.",
    "outputFormat": "Print the maximum length.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= A[i] <= 10^9",
      "0 <= K <= 10^14"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long k;\n    if (!(cin >> n >> k)) return 0;\n    // TODO: Dynamic sliding window.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long k;\n    if (!(cin >> n >> k)) return 0;\n\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    int left = 0, maxLen = 0;\n    long long sum = 0;\n\n    for (int right = 0; right < n; right++) {\n        sum += a[right];\n        while (left <= right && sum > k) {\n            sum -= a[left];\n            left++;\n        }\n        maxLen = max(maxLen, right - left + 1);\n    }\n\n    cout << maxLen << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Expand right pointer. If window sum > K, increment left pointer until sum <= K."
    ],
    "commonMisconceptions": [
      "Assuming this works for arrays with negative numbers (sliding window monotonicity breaks)."
    ],
    "testCases": [
      {
        "input": "5 5\n1 2 1 1 3",
        "expectedOutput": "4",
        "explanation": "[1, 2, 1, 1] sum is 5, length 4.",
        "isPublic": true
      },
      {
        "input": "4 0\n1 2 3 4",
        "expectedOutput": "0",
        "isPublic": true
      },
      {
        "input": "6\n1 2 2 3 1 4\n2",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Dynamically Expanding & Shrinking Window.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n2 2 2 2\n2",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Dynamically Expanding & Shrinking Window.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4\n5",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Dynamically Expanding & Shrinking Window.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "dynamic-sliding-window-contraction",
    "conceptMapNodeId": "arr-sliding-window",
    "recommendedNextId": "ARR-016"
  },
  {
    "id": "ARR-016",
    "slug": "distributed-consensus-prefix-suffix-product",
    "title": "Consensus Engine: Product of Array Except Self Without Division",
    "topic": "Arrays",
    "subtopic": "Prefix & Suffix Products",
    "pattern": "Two-Pass Prefix-Suffix Invariants",
    "difficulty": "Advanced",
    "companies": [
      "Meta",
      "Apple",
      "Microsoft"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A distributed Paxos consensus cluster computes voting weight multipliers. Each node i must multiply all voting weights from every other node except its own, modulo 10^9+7, without using division operations (since modular division is expensive and zeros would cause undefined division by zero).",
    "problemStatement": "Given an array of N integers, return an output array where out[i] is the product of all elements except a[i], modulo 1000000007. Division is forbidden. O(N) time required.",
    "inputFormat": "First line: N.\\nSecond line: N integers.",
    "outputFormat": "Print N space-separated integers representing the products modulo 10^9+7.",
    "constraints": [
      "2 <= N <= 200000",
      "0 <= A[i] <= 10^9",
      "MOD = 1000000007"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    // TODO: Compute product except self without division in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    const long long MOD = 1000000007;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    vector<long long> out(n, 1);\n    long long leftProd = 1;\n    for (int i = 0; i < n; i++) {\n        out[i] = leftProd;\n        leftProd = (leftProd * a[i]) % MOD;\n    }\n\n    long long rightProd = 1;\n    for (int i = n - 1; i >= 0; i--) {\n        out[i] = (out[i] * rightProd) % MOD;\n        rightProd = (rightProd * a[i]) % MOD;\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << out[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary (excluding output array)",
    "hints": [
      "Pass 1 (left to right): store prefix product. Pass 2 (right to left): multiply with suffix product."
    ],
    "commonMisconceptions": [
      "Multiplying all elements and dividing by a[i] (fails on 0 and is forbidden)."
    ],
    "testCases": [
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "24 12 8 6",
        "isPublic": true
      },
      {
        "input": "3\n0 2 3",
        "expectedOutput": "6 0 0",
        "isPublic": true
      },
      {
        "input": "5\n10 5 2 7 1\n2",
        "expectedOutput": "70 140 350 100 700",
        "explanation": "Hidden evaluation edge case for Two-Pass Prefix-Suffix Invariants.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4\n1",
        "expectedOutput": "24 12 8 6",
        "explanation": "Hidden evaluation edge case for Two-Pass Prefix-Suffix Invariants.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n-1 -2 -3 -4\n2",
        "expectedOutput": "-24 -12 -8 -6",
        "explanation": "Hidden evaluation edge case for Two-Pass Prefix-Suffix Invariants.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "prefix-suffix-pass-accumulator",
    "conceptMapNodeId": "arr-prefix-sums",
    "recommendedNextId": "STR-001"
  },
  {
    "id": "STR-001",
    "slug": "bioinformatics-gene-cleaner",
    "title": "Gene Sequencing Pipeline: Clean DNA Sequence Filter",
    "topic": "Strings",
    "subtopic": "Character Traversal",
    "pattern": "Linear ASCII Inspection & Filtering",
    "difficulty": "Beginner",
    "companies": [
      "Illumina",
      "TCS Health",
      "Wipro"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A bioinformatics sequencer reads raw DNA nucleotide strands that often contain noisy telemetry symbols (spaces, punctuation, noise tags). Extract only alphanumeric gene identifiers and convert all letters to lowercase to standardize the sequence.",
    "problemStatement": "Given a string S containing arbitrary characters, construct and output a cleaned string consisting only of alphanumeric characters converted to lowercase.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the standardized lowercase alphanumeric string. If empty, print an empty line.",
    "constraints": [
      "1 <= length(S) <= 200000",
      "ASCII characters only"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    // TODO: Filter alphanumeric characters and convert to lowercase.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    string cleaned = \"\";\n    for (char c : s) {\n        if (isalnum(static_cast<unsigned char>(c))) {\n            cleaned += tolower(static_cast<unsigned char>(c));\n        }\n    }\n    cout << cleaned << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Use isalnum() and tolower() from <cctype>."
    ],
    "commonMisconceptions": [
      "Ignoring digits (isalnum includes both letters and digits)."
    ],
    "testCases": [
      {
        "input": "DNA-Seq: ACGT_19!",
        "expectedOutput": "dnaseqacgt19",
        "isPublic": true
      },
      {
        "input": "A man, a plan, a canal: Panama",
        "expectedOutput": "amanaplanacanalpanama",
        "isPublic": true
      },
      {
        "input": "racecar",
        "expectedOutput": "racecar",
        "explanation": "Hidden evaluation edge case for Linear ASCII Inspection & Filtering.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "a",
        "expectedOutput": "a",
        "explanation": "Hidden evaluation edge case for Linear ASCII Inspection & Filtering.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "No lemon no melon",
        "expectedOutput": "nolemonnomelon",
        "explanation": "Hidden evaluation edge case for Linear ASCII Inspection & Filtering.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "character-stream-filter",
    "conceptMapNodeId": "str-traversal",
    "recommendedNextId": "STR-002"
  },
  {
    "id": "STR-002",
    "slug": "url-route-sanitizer-palindrome",
    "title": "Network Gateway: Two-Pointer Palindrome Verifier",
    "topic": "Strings",
    "subtopic": "Two Pointers",
    "pattern": "Opposite Converging Pointers",
    "difficulty": "Beginner",
    "companies": [
      "Amazon",
      "PayPal",
      "Infosys"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A payment gateway checks symmetric security tokens (palindromic tokens) to verify bi-directional cryptographic handshake signatures. Verify whether string S reads identically backwards and forwards.",
    "problemStatement": "Given a string S of lowercase alphanumeric characters, determine if S is a palindrome using two pointers in O(N) time and O(1) auxiliary space.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print YES if S is a palindrome, otherwise print NO.",
    "constraints": [
      "1 <= length(S) <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    // TODO: Verify palindrome using two pointers.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    int left = 0, right = (int)s.size() - 1;\n    bool isPal = true;\n    while (left < right) {\n        if (s[left] != s[right]) {\n            isPal = false;\n            break;\n        }\n        left++;\n        right--;\n    }\n    cout << (isPal ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Compare characters from left and right boundaries until pointers meet."
    ],
    "commonMisconceptions": [
      "Reversing the whole string which allocates O(N) auxiliary memory."
    ],
    "testCases": [
      {
        "input": "racecar",
        "expectedOutput": "YES",
        "isPublic": true
      },
      {
        "input": "algorithm",
        "expectedOutput": "NO",
        "isPublic": true
      },
      {
        "input": "a",
        "expectedOutput": "YES",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "hello\nworld",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Opposite Converging Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "listen\nsilent",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Opposite Converging Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "a\na",
        "expectedOutput": "YES",
        "explanation": "Hidden evaluation edge case for Opposite Converging Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "converging-two-pointers",
    "conceptMapNodeId": "str-two-pointers",
    "recommendedNextId": "STR-003"
  },
  {
    "id": "STR-003",
    "slug": "first-non-repeating-transaction-tag",
    "title": "Fraud Detection: First Unique Event Character",
    "topic": "Strings",
    "subtopic": "Frequency Counting",
    "pattern": "Direct ASCII Frequency Vector",
    "difficulty": "Beginner",
    "companies": [
      "Goldman Sachs",
      "Visa",
      "Adobe"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A payment fraud analyzer inspects transaction classification codes. The first single-occurrence character in the stream acts as an unshared authorization key. Identify its 0-based index, or return -1 if every character is duplicated.",
    "problemStatement": "Given a lowercase string S, find the 0-based index of the first non-repeating character. If none exists, print -1.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the index or -1.",
    "constraints": [
      "1 <= length(S) <= 200000",
      "S consists of lowercase English letters"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    // TODO: Find first non-repeating character index in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    vector<int> freq(26, 0);\n    for (char c : s) freq[c - 'a']++;\n\n    int ans = -1;\n    for (int i = 0; i < (int)s.size(); i++) {\n        if (freq[s[i] - 'a'] == 1) {\n            ans = i;\n            break;\n        }\n    }\n    cout << ans << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary (size 26 array)",
    "hints": [
      "Pass 1: count frequency of each letter. Pass 2: check which character has frequency 1 first."
    ],
    "commonMisconceptions": [
      "Using nested loops O(N^2) which times out for N = 200,000."
    ],
    "testCases": [
      {
        "input": "leetcode",
        "expectedOutput": "0",
        "explanation": "'l' is unique and at index 0.",
        "isPublic": true
      },
      {
        "input": "loveleetcode",
        "expectedOutput": "2",
        "explanation": "'v' is the first unique char at index 2.",
        "isPublic": true
      },
      {
        "input": "aabb",
        "expectedOutput": "-1",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "abcd",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Direct ASCII Frequency Vector.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "aaaa",
        "expectedOutput": "-1",
        "explanation": "Hidden evaluation edge case for Direct ASCII Frequency Vector.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "a",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Direct ASCII Frequency Vector.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "frequency-table-lookup",
    "conceptMapNodeId": "str-frequency",
    "recommendedNextId": "STR-004"
  },
  {
    "id": "STR-004",
    "slug": "valid-anagram-cipher-verification",
    "title": "Cryptographic Hash: Valid Anagram Verification",
    "topic": "Strings",
    "subtopic": "Anagrams",
    "pattern": "Frequency Differential Bucket Counting",
    "difficulty": "Beginner",
    "companies": [
      "Google",
      "Microsoft",
      "Bloomberg"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A secure token service scrambles passwords using character permutation ciphers. Validate whether incoming string T is a valid anagram of authorized template S.",
    "problemStatement": "Given two lowercase strings S and T, print YES if T is an anagram of S (same characters with exact same frequencies), otherwise print NO.",
    "inputFormat": "First line: string S.\\nSecond line: string T.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "1 <= length(S), length(T) <= 200000",
      "Lowercase English letters"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s, t;\n    if (!(cin >> s >> t)) return 0;\n\n    // TODO: Verify anagram in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s, t;\n    if (!(cin >> s >> t)) return 0;\n\n    if (s.size() != t.size()) {\n        cout << \"NO\\\\n\";\n        return 0;\n    }\n\n    vector<int> count(26, 0);\n    for (int i = 0; i < (int)s.size(); i++) {\n        count[s[i] - 'a']++;\n        count[t[i] - 'a']--;\n    }\n\n    bool ok = true;\n    for (int c : count) {\n        if (c != 0) {\n            ok = false;\n            break;\n        }\n    }\n    cout << (ok ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Increment count for s[i], decrement for t[i]. All 26 buckets must be 0."
    ],
    "commonMisconceptions": [
      "Sorting both strings (takes O(N log N) time and extra space)."
    ],
    "testCases": [
      {
        "input": "anagram\nnagaram",
        "expectedOutput": "YES",
        "isPublic": true
      },
      {
        "input": "rat\ncar",
        "expectedOutput": "NO",
        "isPublic": true
      },
      {
        "input": "radar",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Frequency Differential Bucket Counting.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "ab",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Frequency Differential Bucket Counting.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "a",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Frequency Differential Bucket Counting.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "frequency-balance-stepper",
    "conceptMapNodeId": "str-anagrams",
    "recommendedNextId": "STR-005"
  },
  {
    "id": "STR-005",
    "slug": "iot-run-length-compression",
    "title": "IoT Bandwidth Saver: Run-Length String Compression",
    "topic": "Strings",
    "subtopic": "String Construction",
    "pattern": "Two Pointers Run-Length Counting",
    "difficulty": "Beginner",
    "companies": [
      "Qualcomm",
      "Intel",
      "Cisco"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "OPTIMIZATION"
    ],
    "scenario": "A low-power microcontroller transmits sensor state runs over satellite uplink. To minimize byte transfer costs, compress consecutive repeated character sequences into character + count (e.g. 'aaabb' becomes 'a3b2'). If count is 1, append '1'.",
    "problemStatement": "Given a string S, compress it using Run-Length Encoding where every continuous run of character C of length L is represented as CL.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the compressed string.",
    "constraints": [
      "1 <= length(S) <= 200000",
      "Alphanumeric characters"
    ],
    "starterCode": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    // TODO: Perform run-length encoding.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    string res = \"\";\n    int n = s.size();\n    int i = 0;\n    while (i < n) {\n        char ch = s[i];\n        int count = 0;\n        while (i < n && s[i] == ch) {\n            count++;\n            i++;\n        }\n        res += ch;\n        res += to_string(count);\n    }\n    cout << res << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Use an inner while loop to consume all identical characters while updating index i."
    ],
    "commonMisconceptions": [
      "Accidentally jumping over the last character or string index out-of-bounds."
    ],
    "testCases": [
      {
        "input": "aaabbccccd",
        "expectedOutput": "a3b2c4d1",
        "isPublic": true
      },
      {
        "input": "a",
        "expectedOutput": "a1",
        "isPublic": true
      },
      {
        "input": "leetcode",
        "expectedOutput": "l1e2t1c1o1d1e1",
        "explanation": "Hidden evaluation edge case for Two Pointers Run-Length Counting.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "aabbcc",
        "expectedOutput": "a2b2c2",
        "explanation": "Hidden evaluation edge case for Two Pointers Run-Length Counting.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "z",
        "expectedOutput": "z1",
        "explanation": "Hidden evaluation edge case for Two Pointers Run-Length Counting.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "run-length-window",
    "conceptMapNodeId": "str-traversal",
    "recommendedNextId": "STR-006"
  },
  {
    "id": "STR-006",
    "slug": "session-unique-substring-window",
    "title": "User Session Token: Longest Substring Without Repeating Characters",
    "topic": "Strings",
    "subtopic": "Substring Window",
    "pattern": "Variable Sliding Window & Last Seen Index Table",
    "difficulty": "Intermediate",
    "companies": [
      "Amazon",
      "Meta",
      "Microsoft"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A web security gateway parses incoming JWT session headers. To prevent token collision attacks, determine the length of the longest contiguous subsegment that contains no duplicate characters.",
    "problemStatement": "Given a string S, find the length of the longest substring without repeating characters in O(N) time.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the maximum length.",
    "constraints": [
      "0 <= length(S) <= 200000",
      "Standard printable ASCII"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    // TODO: Longest substring without duplicate characters.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) {\n        cout << 0 << \"\\\\n\";\n        return 0;\n    }\n\n    vector<int> lastPos(256, -1);\n    int maxLen = 0, left = 0;\n\n    for (int right = 0; right < (int)s.size(); right++) {\n        unsigned char c = static_cast<unsigned char>(s[right]);\n        if (lastPos[c] >= left) {\n            left = lastPos[c] + 1;\n        }\n        lastPos[c] = right;\n        maxLen = max(maxLen, right - left + 1);\n    }\n    cout << maxLen << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary (256 ASCII table)",
    "hints": [
      "Store last seen position of each character. If seen inside current window, jump left pointer to lastPos[c] + 1."
    ],
    "commonMisconceptions": [
      "Shrinking left pointer one by one instead of jumping, or forgetting empty string case."
    ],
    "testCases": [
      {
        "input": "abcabcbb",
        "expectedOutput": "3",
        "explanation": "'abc' has length 3.",
        "isPublic": true
      },
      {
        "input": "bbbbb",
        "expectedOutput": "1",
        "explanation": "'b' has length 1.",
        "isPublic": true
      },
      {
        "input": "pwwkew",
        "expectedOutput": "3",
        "explanation": "'wke' has length 3.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\nflower\nflow\nflight",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Variable Sliding Window & Last Seen Index Table.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\ndog\nracecar",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Variable Sliding Window & Last Seen Index Table.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\nalone",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Variable Sliding Window & Last Seen Index Table.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "sliding-window-lookup-map",
    "conceptMapNodeId": "str-sliding-window",
    "recommendedNextId": "STR-007"
  },
  {
    "id": "STR-007",
    "slug": "chat-log-word-reversal",
    "title": "Chat Message Logger: Reverse Words in a Sentence",
    "topic": "Strings",
    "subtopic": "Two Pointers",
    "pattern": "In-Place Sentence Reversal & Word Clean-Up",
    "difficulty": "Intermediate",
    "companies": [
      "Microsoft",
      "Slack",
      "Cisco"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A chat application server reformats RTL and LTR message logs. Given a line of text with multiple spaces, reverse the sequence of words while reducing multiple spaces between words to a single delimiter, and stripping leading/trailing whitespace.",
    "problemStatement": "Given a string S, reverse the order of words. Words must be separated by a single space without leading or trailing spaces.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the reversed words string.",
    "constraints": [
      "1 <= length(S) <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    // TODO: Reverse words in string.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    stringstream ss(s);\n    string word;\n    vector<string> words;\n    while (ss >> word) {\n        words.push_back(word);\n    }\n\n    for (int i = (int)words.size() - 1; i >= 0; i--) {\n        if (i < (int)words.size() - 1) cout << \" \";\n        cout << words[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Extract tokens ignoring multiple spaces, then print backwards with single spaces."
    ],
    "commonMisconceptions": [
      "Leaving consecutive spaces intact or leaving a trailing space at the end."
    ],
    "testCases": [
      {
        "input": "the sky is blue",
        "expectedOutput": "blue is sky the",
        "isPublic": true
      },
      {
        "input": "  hello world  ",
        "expectedOutput": "world hello",
        "isPublic": true
      },
      {
        "input": "1\nworld",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for In-Place Sentence Reversal & Word Clean-Up.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\nfast\nand\nfurious",
        "expectedOutput": "3",
        "explanation": "Hidden evaluation edge case for In-Place Sentence Reversal & Word Clean-Up.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\nsame\nsame",
        "expectedOutput": "2",
        "explanation": "Hidden evaluation edge case for In-Place Sentence Reversal & Word Clean-Up.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "word-token-stack-reversal",
    "conceptMapNodeId": "str-two-pointers",
    "recommendedNextId": "STR-008"
  },
  {
    "id": "STR-008",
    "slug": "financial-atoi-parser",
    "title": "Financial Input Parser: String to 32-bit Integer (ATOI)",
    "topic": "Strings",
    "subtopic": "String Parsing",
    "pattern": "Finite State Machine / Overflow Clamping",
    "difficulty": "Intermediate",
    "companies": [
      "Bloomberg",
      "Morgan Stanley",
      "Amazon"
    ],
    "tags": [
      "IMPLEMENTATION",
      "DEBUGGING",
      "PLACEMENT"
    ],
    "scenario": "A legacy bank batch system parses incoming wire transfer amount strings. The parser must discard leading whitespace, interpret optional '+' or '-' signs, convert consecutive numerical digits, and strictly clamp overflow within 32-bit signed integer limits [INT_MIN, INT_MAX].",
    "problemStatement": "Implement string to integer conversion following standard ATOI rules with 32-bit signed integer saturation bounds.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the clamped 32-bit integer.",
    "constraints": [
      "1 <= length(S) <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <climits>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    // TODO: Implement ATOI with overflow clamping.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <climits>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n\n    int i = 0, n = s.size();\n    while (i < n && s[i] == ' ') i++;\n\n    int sign = 1;\n    if (i < n && (s[i] == '+' || s[i] == '-')) {\n        if (s[i] == '-') sign = -1;\n        i++;\n    }\n\n    long long res = 0;\n    while (i < n && isdigit(s[i])) {\n        res = res * 10 + (s[i] - '0');\n        if (sign == 1 && res >= INT_MAX) {\n            cout << INT_MAX << \"\\\\n\";\n            return 0;\n        }\n        if (sign == -1 && -res <= INT_MIN) {\n            cout << INT_MIN << \"\\\\n\";\n            return 0;\n        }\n        i++;\n    }\n    cout << sign * res << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Handle whitespace, optional sign, and clamp when res > INT_MAX."
    ],
    "commonMisconceptions": [
      "Overflowing 64-bit integer before checking limits."
    ],
    "testCases": [
      {
        "input": "42",
        "expectedOutput": "42",
        "isPublic": true
      },
      {
        "input": "   -42",
        "expectedOutput": "-42",
        "isPublic": true
      },
      {
        "input": "4193 with words",
        "expectedOutput": "4193",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "-91283472332",
        "expectedOutput": "-2147483648",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "a",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Finite State Machine / Overflow Clamping.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "abacaba",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Finite State Machine / Overflow Clamping.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "aaaa",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Finite State Machine / Overflow Clamping.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "state-machine-parser",
    "conceptMapNodeId": "str-traversal",
    "recommendedNextId": "STR-009"
  },
  {
    "id": "STR-009",
    "slug": "firmware-longest-common-prefix",
    "title": "Firmware Version Registry: Longest Common Prefix",
    "topic": "Strings",
    "subtopic": "String Comparison",
    "pattern": "Horizontal / Vertical Scanning",
    "difficulty": "Intermediate",
    "companies": [
      "Uber",
      "Oracle",
      "Google"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A firmware repository categorizes hardware releases by version branches. Given an array of build version strings, find the longest shared prefix string among all builds. If no common prefix exists, print an empty string.",
    "problemStatement": "Given an array of N strings, find the longest common prefix string among them.",
    "inputFormat": "First line: N.\\nNext N lines: one string per line.",
    "outputFormat": "Print the longest common prefix on a single line.",
    "constraints": [
      "1 <= N <= 20000",
      "Total characters across all strings <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> strs(n);\n    for (int i = 0; i < n; i++) cin >> strs[i];\n\n    // TODO: Find longest common prefix.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> strs(n);\n    for (int i = 0; i < n; i++) cin >> strs[i];\n\n    string prefix = strs[0];\n    for (int i = 1; i < n; i++) {\n        while (strs[i].find(prefix) != 0) {\n            prefix = prefix.substr(0, prefix.size() - 1);\n            if (prefix.empty()) break;\n        }\n    }\n    cout << prefix << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(S) where S is the sum of characters",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Start with strs[0] as prefix and trim it down until every string matches."
    ],
    "commonMisconceptions": [
      "Going out of bounds on shorter strings during vertical scan."
    ],
    "testCases": [
      {
        "input": "3\nflower\nflow\nflight",
        "expectedOutput": "fl",
        "isPublic": true
      },
      {
        "input": "3\ndog\nracecar\ncar",
        "expectedOutput": "",
        "isPublic": true
      },
      {
        "input": "4\n12\n1\n345\n9",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Horizontal / Vertical Scanning.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n0\n0",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Horizontal / Vertical Scanning.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n99\n9\n999",
        "expectedOutput": "9",
        "explanation": "Hidden evaluation edge case for Horizontal / Vertical Scanning.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "prefix-shrink-stepper",
    "conceptMapNodeId": "str-traversal",
    "recommendedNextId": "STR-010"
  },
  {
    "id": "STR-010",
    "slug": "dna-longest-palindromic-substring",
    "title": "Genome Tandem Repeat: Longest Palindromic Substring",
    "topic": "Strings",
    "subtopic": "Palindrome",
    "pattern": "Expand Around Center O(N^2) Time / O(1) Space",
    "difficulty": "Intermediate",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A genetic scanner looks for inverted hairpin loops in RNA strands (palindromic nucleotide sequences). Find the longest contiguous substring in S that forms a valid palindrome.",
    "problemStatement": "Given string S, return the longest palindromic substring. If multiple exist, return the first one encountered.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the longest palindromic substring.",
    "constraints": [
      "1 <= length(S) <= 2000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    // TODO: Find longest palindromic substring.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint expand(const string& s, int left, int right) {\n    while (left >= 0 && right < (int)s.size() && s[left] == s[right]) {\n        left--;\n        right++;\n    }\n    return right - left - 1;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    int start = 0, maxLen = 0;\n    for (int i = 0; i < (int)s.size(); i++) {\n        int len1 = expand(s, i, i);\n        int len2 = expand(s, i, i + 1);\n        int len = max(len1, len2);\n        if (len > maxLen) {\n            maxLen = len;\n            start = i - (len - 1) / 2;\n        }\n    }\n    cout << s.substr(start, maxLen) << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N^2)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "There are 2N-1 centers: odd centers (i, i) and even centers (i, i+1). Expand outwards."
    ],
    "commonMisconceptions": [
      "Checking only odd-length palindromes and missing even ones like 'abba'."
    ],
    "testCases": [
      {
        "input": "babad",
        "expectedOutput": "bab",
        "explanation": "'aba' is also valid, code returns first longest.",
        "isPublic": true
      },
      {
        "input": "cbbd",
        "expectedOutput": "bb",
        "isPublic": true
      },
      {
        "input": "abcabcbb",
        "expectedOutput": "bcb",
        "explanation": "Hidden evaluation edge case for Expand Around Center O(N^2) Time / O(1) Space.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "bbbbb",
        "expectedOutput": "bbbbb",
        "explanation": "Hidden evaluation edge case for Expand Around Center O(N^2) Time / O(1) Space.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "pwwkew",
        "expectedOutput": "ww",
        "explanation": "Hidden evaluation edge case for Expand Around Center O(N^2) Time / O(1) Space.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "center-expansion-bidirectional",
    "conceptMapNodeId": "str-palindrome",
    "recommendedNextId": "STR-011"
  },
  {
    "id": "STR-011",
    "slug": "search-engine-min-window-substring",
    "title": "Search Engine Snippet: Minimum Window Substring",
    "topic": "Strings",
    "subtopic": "Substring Window",
    "pattern": "Two Pointers Variable Sliding Window with Frequency Match Counter",
    "difficulty": "Advanced",
    "companies": [
      "Google",
      "Meta",
      "Uber"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A web search engine extracts snippet highlights containing all search terms. Given document text S and required query keywords T, find the minimum length contiguous window in S that contains all characters of T (including duplicate character frequencies).",
    "problemStatement": "Find the minimum window in S containing all characters of T. If no such window exists, print NONE.",
    "inputFormat": "First line: string S.\\nSecond line: string T.",
    "outputFormat": "Print the minimum window substring or NONE.",
    "constraints": [
      "1 <= length(S), length(T) <= 200000",
      "ASCII characters"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s, t;\n    if (!(cin >> s >> t)) return 0;\n\n    // TODO: Minimum window substring in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s, t;\n    if (!(cin >> s >> t)) return 0;\n\n    vector<int> targetFreq(128, 0);\n    int distinctChars = 0;\n    for (char c : t) {\n        if (targetFreq[(unsigned char)c] == 0) distinctChars++;\n        targetFreq[(unsigned char)c]++;\n    }\n\n    vector<int> windowFreq(128, 0);\n    int matched = 0;\n    int left = 0, minLen = 1e9, startIdx = -1;\n\n    for (int right = 0; right < (int)s.size(); right++) {\n        unsigned char rc = (unsigned char)s[right];\n        windowFreq[rc]++;\n        if (windowFreq[rc] == targetFreq[rc]) matched++;\n\n        while (matched == distinctChars) {\n            if (right - left + 1 < minLen) {\n                minLen = right - left + 1;\n                startIdx = left;\n            }\n            unsigned char lc = (unsigned char)s[left];\n            windowFreq[lc]--;\n            if (windowFreq[lc] < targetFreq[lc]) matched--;\n            left++;\n        }\n    }\n\n    if (startIdx == -1) cout << \"NONE\\\\n\";\n    else cout << s.substr(startIdx, minLen) << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(|S| + |T|)",
    "spaceComplexity": "O(1) auxiliary (size 128 tables)",
    "hints": [
      "Expand right pointer to satisfy condition, then shrink left pointer to minimize window."
    ],
    "commonMisconceptions": [
      "Re-scanning frequency map on every step in O(128 * N) instead of using matched counter."
    ],
    "testCases": [
      {
        "input": "ADOBECODEBANC\nABC",
        "expectedOutput": "BANC",
        "isPublic": true
      },
      {
        "input": "a\na",
        "expectedOutput": "a",
        "isPublic": true
      },
      {
        "input": "a\naa",
        "expectedOutput": "NONE",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\na",
        "expectedOutput": "NONE",
        "explanation": "Hidden evaluation edge case for Two Pointers Variable Sliding Window with Frequency Match Counter.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\na\nb\nc\nd",
        "expectedOutput": "NONE",
        "explanation": "Hidden evaluation edge case for Two Pointers Variable Sliding Window with Frequency Match Counter.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\naaa\naaa\naaa",
        "expectedOutput": "NONE",
        "explanation": "Hidden evaluation edge case for Two Pointers Variable Sliding Window with Frequency Match Counter.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "min-window-frequency-match",
    "conceptMapNodeId": "str-sliding-window",
    "recommendedNextId": "STR-012"
  },
  {
    "id": "STR-012",
    "slug": "e-commerce-group-anagram-clusters",
    "title": "E-Commerce Catalog: Group Anagram Product Search Clusters",
    "topic": "Strings",
    "subtopic": "Anagrams",
    "pattern": "Canonical Character Count Key Hashing",
    "difficulty": "Advanced",
    "companies": [
      "Amazon",
      "eBay",
      "Apple"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "An e-commerce marketplace search index groups synonymous query anagram permutations (e.g., 'eat', 'tea', 'ate') into single product search clusters. Given an array of query strings, group all anagrams together.",
    "problemStatement": "Group an array of N strings into anagram clusters. Output each cluster on a separate line sorted alphabetically, with clusters ordered by their first element.",
    "inputFormat": "First line: N.\\nNext N lines: strings.",
    "outputFormat": "Print each group of anagrams on a new line separated by spaces.",
    "constraints": [
      "1 <= N <= 20000",
      "Total length of strings <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\n#include <unordered_map>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    // TODO: Group anagrams.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> arr(n);\n    map<string, vector<string>> groups;\n\n    for (int i = 0; i < n; i++) {\n        cin >> arr[i];\n        string key = arr[i];\n        sort(key.begin(), key.end());\n        groups[key].push_back(arr[i]);\n    }\n\n    for (auto& pair : groups) {\n        sort(pair.second.begin(), pair.second.end());\n        for (int j = 0; j < (int)pair.second.size(); j++) {\n            if (j) cout << \" \";\n            cout << pair.second[j];\n        }\n        cout << \"\\\\n\";\n    }\n    return 0;\n}",
    "timeComplexity": "O(N * K log K)",
    "spaceComplexity": "O(N * K)",
    "hints": [
      "Use sorted version of the string as the canonical grouping key in a hash map."
    ],
    "commonMisconceptions": [
      "Comparing every pair of strings pairwise in O(N^2 * K)."
    ],
    "testCases": [
      {
        "input": "6\neat\ntea\ntan\nate\nnat\nbat",
        "expectedOutput": "bat\nnat tan\nate eat tea",
        "isPublic": true
      },
      {
        "input": "babad",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Canonical Character Count Key Hashing.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "cbbd",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Canonical Character Count Key Hashing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "a",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Canonical Character Count Key Hashing.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "canonical-hash-bucket-cluster",
    "conceptMapNodeId": "str-anagrams",
    "recommendedNextId": "LL-001"
  },
  {
    "id": "LL-001",
    "slug": "media-playlist-node-traversal",
    "title": "Music Streaming Playlist: Singly Linked Node Traversal & Count",
    "topic": "Linked Lists",
    "subtopic": "Linked List Traversal",
    "pattern": "Sequential Pointer Dereferencing",
    "difficulty": "Beginner",
    "companies": [
      "Spotify",
      "Apple Music",
      "TCS Digital"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A media streaming engine models an audio track playlist as a dynamic singly linked chain of track nodes in RAM. Count the total tracks and print their IDs in playback sequence.",
    "problemStatement": "Given a singly linked list constructed from an array of N integers, traverse the list from head to tail. Print the size on line 1, and the node values on line 2.",
    "inputFormat": "First line: N.\\nSecond line: N integers representing nodes from head to tail.",
    "outputFormat": "First line: size N.\\nSecond line: N node values separated by spaces.",
    "constraints": [
      "0 <= N <= 200000",
      "-10^9 <= val <= 10^9"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        Node* newNode = new Node(x);\n        if (!head) head = tail = newNode;\n        else { tail->next = newNode; tail = newNode; }\n    }\n\n    // TODO: Traverse and count nodes.\n\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        Node* newNode = new Node(x);\n        if (!head) head = tail = newNode;\n        else { tail->next = newNode; tail = newNode; }\n    }\n\n    int count = 0;\n    Node* curr = head;\n    while (curr) {\n        count++;\n        curr = curr->next;\n    }\n\n    cout << count << \"\\\\n\";\n    curr = head;\n    bool first = true;\n    while (curr) {\n        if (!first) cout << \" \";\n        cout << curr->val;\n        first = false;\n        curr = curr->next;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "curr = curr->next advances the pointer to the next memory address."
    ],
    "commonMisconceptions": [
      "Dereferencing curr->next when curr is nullptr, leading to SIGSEGV."
    ],
    "testCases": [
      {
        "input": "4\n10 20 30 40",
        "expectedOutput": "4\n10 20 30 40",
        "isPublic": true
      },
      {
        "input": "1\n99",
        "expectedOutput": "1\n99",
        "isPublic": true
      },
      {
        "input": "1\n42",
        "expectedOutput": "1\n42",
        "explanation": "Hidden evaluation edge case for Sequential Pointer Dereferencing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "4\n1 2 3 4",
        "explanation": "Hidden evaluation edge case for Sequential Pointer Dereferencing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n10 20",
        "expectedOutput": "2\n10 20",
        "explanation": "Hidden evaluation edge case for Sequential Pointer Dereferencing.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "linked-list-pointer-chain",
    "conceptMapNodeId": "ll-traversal",
    "recommendedNextId": "LL-002"
  },
  {
    "id": "LL-002",
    "slug": "memory-allocation-pool-insertion",
    "title": "OS Memory Block Allocator: Insert at Head, Tail & Position",
    "topic": "Linked Lists",
    "subtopic": "Linked List Insertion",
    "pattern": "Pointer Re-Wiring & Boundary Handling",
    "difficulty": "Beginner",
    "companies": [
      "TCS Digital",
      "Wipro",
      "Infosys"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "An operating system kernel manages free memory blocks using a linked free list. Implement operations to insert a new allocated block at the head, at the tail, and at an arbitrary 0-based position K.",
    "problemStatement": "Given an initial list of N elements, process Q queries of form: 'H val' (insert head), 'T val' (insert tail), 'P pos val' (insert at 0-based index pos). Print final list.",
    "inputFormat": "Line 1: N.\\nLine 2: N elements.\\nLine 3: Q.\\nNext Q lines: queries.",
    "outputFormat": "Print the final list nodes on a single line.",
    "constraints": [
      "0 <= N <= 10000",
      "1 <= Q <= 10000"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement insert head, tail, position.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        Node* nn = new Node(x);\n        if (!head) head = tail = nn;\n        else { tail->next = nn; tail = nn; }\n    }\n\n    int q;\n    cin >> q;\n    while (q--) {\n        char type; cin >> type;\n        if (type == 'H') {\n            long long v; cin >> v;\n            Node* nn = new Node(v);\n            nn->next = head;\n            head = nn;\n            if (!tail) tail = head;\n        } else if (type == 'T') {\n            long long v; cin >> v;\n            Node* nn = new Node(v);\n            if (!head) head = tail = nn;\n            else { tail->next = nn; tail = nn; }\n        } else if (type == 'P') {\n            int pos; long long v;\n            cin >> pos >> v;\n            if (pos == 0) {\n                Node* nn = new Node(v);\n                nn->next = head;\n                head = nn;\n                if (!tail) tail = head;\n            } else {\n                Node* curr = head;\n                for (int i = 0; i < pos - 1 && curr; i++) curr = curr->next;\n                if (curr) {\n                    Node* nn = new Node(v);\n                    nn->next = curr->next;\n                    curr->next = nn;\n                    if (curr == tail) tail = nn;\n                }\n            }\n        }\n    }\n\n    Node* curr = head;\n    bool first = true;\n    while (curr) {\n        if (!first) cout << \" \";\n        cout << curr->val;\n        first = false;\n        curr = curr->next;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N + Q * N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Always link newNode->next first before breaking prevNode->next."
    ],
    "commonMisconceptions": [
      "Losing reference to the rest of the list by overwriting prevNode->next prematurely."
    ],
    "testCases": [
      {
        "input": "3\n10 20 30\n3\nH 5\nT 40\nP 2 15",
        "expectedOutput": "5 10 15 20 30 40",
        "isPublic": true
      }
    ],
    "visualizationProfile": "linked-list-insertion-rewire",
    "conceptMapNodeId": "ll-insertion",
    "recommendedNextId": "LL-003"
  },
  {
    "id": "LL-003",
    "slug": "task-cancellation-node-deletion",
    "title": "Job Scheduler Queue: Delete All Nodes Matching Target Value",
    "topic": "Linked Lists",
    "subtopic": "Linked List Deletion",
    "pattern": "Dummy Node & Predecessor Pointer Re-Wiring",
    "difficulty": "Beginner",
    "companies": [
      "Amazon",
      "Infosys",
      "Cognizant"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A cloud job scheduler cancels all tasks with error status code X from the execution linked list. Delete all nodes matching value X and reclaim memory safely.",
    "problemStatement": "Given a singly linked list and value X, delete all nodes with val == X. Print the resulting list (or EMPTY if all deleted).",
    "inputFormat": "First line: N X.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the remaining nodes separated by spaces, or EMPTY.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= val, X <= 10^9"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Delete all nodes matching target X using a dummy head.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long target;\n    if (!(cin >> n >> target)) return 0;\n\n    Node* dummy = new Node(0);\n    Node* tail = dummy;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        tail->next = new Node(x);\n        tail = tail->next;\n    }\n\n    Node* curr = dummy;\n    while (curr->next) {\n        if (curr->next->val == target) {\n            Node* temp = curr->next;\n            curr->next = curr->next->next;\n            delete temp;\n        } else {\n            curr = curr->next;\n        }\n    }\n\n    Node* p = dummy->next;\n    if (!p) cout << \"EMPTY\\\\n\";\n    else {\n        bool first = true;\n        while (p) {\n            if (!first) cout << \" \";\n            cout << p->val;\n            first = false;\n            p = p->next;\n        }\n        cout << \"\\\\n\";\n    }\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "A dummy node eliminates special casing when head itself matches target X."
    ],
    "commonMisconceptions": [
      "Advancing curr pointer when a deletion occurs, skipping consecutive target nodes."
    ],
    "testCases": [
      {
        "input": "6 2\n1 2 6 3 2 5",
        "expectedOutput": "1 6 3 5",
        "isPublic": true
      },
      {
        "input": "3 7\n7 7 7",
        "expectedOutput": "EMPTY",
        "isPublic": true
      },
      {
        "input": "1 1\n5\n2",
        "expectedOutput": "5",
        "explanation": "Hidden evaluation edge case for Dummy Node & Predecessor Pointer Re-Wiring.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2 2\n1 3\n2 4",
        "expectedOutput": "1 3",
        "explanation": "Hidden evaluation edge case for Dummy Node & Predecessor Pointer Re-Wiring.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1 3\n10\n1 2 3",
        "expectedOutput": "10",
        "explanation": "Hidden evaluation edge case for Dummy Node & Predecessor Pointer Re-Wiring.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "dummy-node-deletion-unlink",
    "conceptMapNodeId": "ll-deletion",
    "recommendedNextId": "LL-004"
  },
  {
    "id": "LL-004",
    "slug": "stream-middle-node-fast-slow",
    "title": "Stream Bisection: Find Middle Node in One Pass",
    "topic": "Linked Lists",
    "subtopic": "Slow & Fast Pointers",
    "pattern": "Tortoise & Hare 2x Speed Ratio",
    "difficulty": "Beginner",
    "companies": [
      "Microsoft",
      "Adobe",
      "Qualcomm"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A distributed logging service partitions an unknown length incoming linked event stream into two equal halves. Find the middle node in a single traversal pass without pre-computing the list size.",
    "problemStatement": "Given the head of a singly linked list, return the value of the middle node. If there are two middle nodes (even length), return the second middle node.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the value of the middle node.",
    "constraints": [
      "1 <= N <= 200000",
      "-10^9 <= val <= 10^9"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Fast & slow pointer middle finding.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        Node* nn = new Node(x);\n        if (!head) head = tail = nn;\n        else { tail->next = nn; tail = nn; }\n    }\n\n    Node* slow = head;\n    Node* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n\n    if (slow) cout << slow->val << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "hints": [
      "Slow moves 1 step while fast moves 2 steps. When fast hits the end, slow is at middle."
    ],
    "commonMisconceptions": [
      "Checking fast->next->next before ensuring fast->next != nullptr (Null Dereference)."
    ],
    "testCases": [
      {
        "input": "5\n1 2 3 4 5",
        "expectedOutput": "3",
        "isPublic": true
      },
      {
        "input": "6\n1 2 3 4 5 6",
        "expectedOutput": "4",
        "explanation": "Even length: second middle 4.",
        "isPublic": true
      },
      {
        "input": "1\n1 0",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Tortoise & Hare 2x Speed Ratio.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3 1",
        "expectedOutput": "2",
        "explanation": "Hidden evaluation edge case for Tortoise & Hare 2x Speed Ratio.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4 0",
        "expectedOutput": "3",
        "explanation": "Hidden evaluation edge case for Tortoise & Hare 2x Speed Ratio.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "fast-slow-tortoise-hare",
    "conceptMapNodeId": "ll-slow-fast",
    "recommendedNextId": "LL-005"
  },
  {
    "id": "LL-005",
    "slug": "in-place-singly-linked-reversal",
    "title": "Undo Engine: Reverse Singly Linked List In-Place",
    "topic": "Linked Lists",
    "subtopic": "Linked List Reversal",
    "pattern": "Three-Pointer Iterative Inversion (prev, curr, next)",
    "difficulty": "Beginner",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "An interactive document editor stores undo actions in a chronological forward linked chain. To replay the action sequence in reverse chronological order, reverse all pointers in-place with O(1) auxiliary memory.",
    "problemStatement": "Given the head of a singly linked list, reverse the list in-place and print the new reversed order.",
    "inputFormat": "First line: N.\\nSecond line: N integers.",
    "outputFormat": "Print the reversed list nodes separated by spaces.",
    "constraints": [
      "0 <= N <= 200000",
      "-10^9 <= val <= 10^9"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: In-place pointer reversal using prev, curr, next.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        Node* nn = new Node(x);\n        if (!head) head = tail = nn;\n        else { tail->next = nn; tail = nn; }\n    }\n\n    Node* prev = nullptr;\n    Node* curr = head;\n    while (curr) {\n        Node* nextNode = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nextNode;\n    }\n    head = prev;\n\n    Node* p = head;\n    bool first = true;\n    while (p) {\n        if (!first) cout << \" \";\n        cout << p->val;\n        first = false;\n        p = p->next;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Save nextNode = curr->next before pointing curr->next to prev."
    ],
    "commonMisconceptions": [
      "Overwriting curr->next before saving, orphaning the rest of the list in memory."
    ],
    "testCases": [
      {
        "input": "5\n1 2 3 4 5",
        "expectedOutput": "5 4 3 2 1",
        "isPublic": true
      },
      {
        "input": "1\n10",
        "expectedOutput": "10",
        "isPublic": true
      },
      {
        "input": "3\n1 2 3\n1",
        "expectedOutput": "3 2 1",
        "explanation": "Hidden evaluation edge case for Three-Pointer Iterative Inversion (prev, curr, next).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3\n3",
        "expectedOutput": "3 2 1",
        "explanation": "Hidden evaluation edge case for Three-Pointer Iterative Inversion (prev, curr, next).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n5\n1",
        "expectedOutput": "5",
        "explanation": "Hidden evaluation edge case for Three-Pointer Iterative Inversion (prev, curr, next).",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "three-pointer-reversal-step",
    "conceptMapNodeId": "ll-reversal",
    "recommendedNextId": "LL-006"
  },
  {
    "id": "LL-006",
    "slug": "circular-memory-leak-cycle-detection",
    "title": "Kernel Memory Watcher: Detect Loop / Cycle in Linked Chain",
    "topic": "Linked Lists",
    "subtopic": "Cycle Detection",
    "pattern": "Floyd's Cycle-Finding Algorithm (Tortoise & Hare)",
    "difficulty": "Intermediate",
    "companies": [
      "Microsoft",
      "Cisco",
      "Oracle"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A kernel driver diagnostic sweeps memory pointers. If a malicious driver inadvertently links a node's next pointer back to an earlier node, traversal routines will enter an infinite loop. Detect whether a cycle exists in O(1) memory.",
    "problemStatement": "Given a linked list with pos (-1 if no cycle, or 0-based index where the tail connects), output YES if a cycle exists, otherwise NO.",
    "inputFormat": "First line: N pos.\\nSecond line: N integers.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "1 <= N <= 200000",
      "-1 <= pos < N"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Detect cycle using Floyd's algorithm.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, pos;\n    if (!(cin >> n >> pos)) return 0;\n\n    vector<Node*> nodes(n);\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        nodes[i] = new Node(x);\n        if (i > 0) nodes[i - 1]->next = nodes[i];\n    }\n    if (pos >= 0 && pos < n) {\n        nodes[n - 1]->next = nodes[pos];\n    }\n\n    Node* slow = nodes[0];\n    Node* fast = nodes[0];\n    bool hasCycle = false;\n\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) {\n            hasCycle = true;\n            break;\n        }\n    }\n\n    cout << (hasCycle ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "If there is a cycle, fast will eventually lap slow and they will point to the exact same node."
    ],
    "commonMisconceptions": [
      "Using a hash set which takes O(N) memory instead of Floyd's O(1) algorithm."
    ],
    "testCases": [
      {
        "input": "4 1\n3 2 0 -4",
        "expectedOutput": "YES",
        "explanation": "Tail links back to node at index 1.",
        "isPublic": true
      },
      {
        "input": "1 -1\n1",
        "expectedOutput": "NO",
        "isPublic": true
      },
      {
        "input": "1\n10",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Floyd's Cycle-Finding Algorithm (Tortoise & Hare).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 1",
        "expectedOutput": "YES",
        "explanation": "Hidden evaluation edge case for Floyd's Cycle-Finding Algorithm (Tortoise & Hare).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "YES",
        "explanation": "Hidden evaluation edge case for Floyd's Cycle-Finding Algorithm (Tortoise & Hare).",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "floyd-cycle-orbit",
    "conceptMapNodeId": "ll-cycle-detection",
    "recommendedNextId": "LL-007"
  },
  {
    "id": "LL-007",
    "slug": "deadlock-cycle-entry-node",
    "title": "OS Resource Deadlock: Locate Exact Cycle Entry Point",
    "topic": "Linked Lists",
    "subtopic": "Cycle Detection",
    "pattern": "Floyd's Phase-2 Mathematical Convergence",
    "difficulty": "Intermediate",
    "companies": [
      "Google",
      "Amazon",
      "Apple"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A deadlock detector in an operating system identifies a circular dependency chain. Find the exact resource node index where the circular cycle begins so the kernel can break the dependency.",
    "problemStatement": "Given a linked list with a cycle, find the 0-based index of the node where the cycle begins. If no cycle exists, print -1.",
    "inputFormat": "First line: N pos.\\nSecond line: N integers.",
    "outputFormat": "Print the 0-based index of the entry node or -1.",
    "constraints": [
      "1 <= N <= 200000",
      "-1 <= pos < N"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Floyd's Phase-2 to locate cycle head.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, pos;\n    if (!(cin >> n >> pos)) return 0;\n\n    vector<Node*> nodes(n);\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        nodes[i] = new Node(x);\n        if (i > 0) nodes[i - 1]->next = nodes[i];\n    }\n    if (pos >= 0 && pos < n) {\n        nodes[n - 1]->next = nodes[pos];\n    }\n\n    Node* slow = nodes[0];\n    Node* fast = nodes[0];\n    bool hasCycle = false;\n\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) {\n            hasCycle = true;\n            break;\n        }\n    }\n\n    if (!hasCycle) {\n        cout << -1 << \"\\\\n\";\n        return 0;\n    }\n\n    Node* p1 = nodes[0];\n    Node* p2 = slow;\n    while (p1 != p2) {\n        p1 = p1->next;\n        p2 = p2->next;\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (nodes[i] == p1) {\n            cout << i << \"\\\\n\";\n            return 0;\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "After collision, reset p1 to head. Advance p1 and p2 at 1x speed; they meet at cycle entry."
    ],
    "commonMisconceptions": [
      "Advancing p2 at 2x speed in Phase 2."
    ],
    "testCases": [
      {
        "input": "4 1\n3 2 0 -4",
        "expectedOutput": "1",
        "isPublic": true
      },
      {
        "input": "2 0\n1 2",
        "expectedOutput": "0",
        "isPublic": true
      },
      {
        "input": "4\n1 2 2 3",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Floyd's Phase-2 Mathematical Convergence.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n5 5 5",
        "expectedOutput": "-1",
        "explanation": "Hidden evaluation edge case for Floyd's Phase-2 Mathematical Convergence.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n7",
        "expectedOutput": "-1",
        "explanation": "Hidden evaluation edge case for Floyd's Phase-2 Mathematical Convergence.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "floyd-phase2-convergence",
    "conceptMapNodeId": "ll-cycle-detection",
    "recommendedNextId": "LL-008"
  },
  {
    "id": "LL-008",
    "slug": "priority-task-queue-merge",
    "title": "Scheduler Dispatcher: Merge Two Sorted Priority Task Queues",
    "topic": "Linked Lists",
    "subtopic": "Merging",
    "pattern": "Dummy Sentinel & In-Place Node Splicing",
    "difficulty": "Intermediate",
    "companies": [
      "Microsoft",
      "Uber",
      "Bloomberg"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A multi-core CPU scheduler combines two pre-sorted priority task queues into a single monotonically increasing priority dispatch chain without allocating new node structures.",
    "problemStatement": "Given heads of two sorted singly linked lists, splice them together into one sorted list in O(N+M) time and O(1) space.",
    "inputFormat": "First line: N M.\\nSecond line: N sorted integers.\\nThird line: M sorted integers.",
    "outputFormat": "Print merged list node values separated by spaces.",
    "constraints": [
      "0 <= N, M <= 200000"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Merge two sorted lists in-place.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nNode* readList(int len) {\n    if (len <= 0) return nullptr;\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < len; i++) {\n        long long x; cin >> x;\n        Node* nn = new Node(x);\n        if (!head) head = tail = nn;\n        else { tail->next = nn; tail = nn; }\n    }\n    return head;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    if (!(cin >> n >> m)) return 0;\n    Node* l1 = readList(n);\n    Node* l2 = readList(m);\n\n    Node dummy(0);\n    Node* tail = &dummy;\n\n    while (l1 && l2) {\n        if (l1->val <= l2->val) {\n            tail->next = l1;\n            l1 = l1->next;\n        } else {\n            tail->next = l2;\n            l2 = l2->next;\n        }\n        tail = tail->next;\n    }\n    tail->next = (l1 ? l1 : l2);\n\n    Node* p = dummy.next;\n    bool first = true;\n    while (p) {\n        if (!first) cout << \" \";\n        cout << p->val;\n        first = false;\n        p = p->next;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Use a stack-allocated dummy node and attach nodes by rewiring next pointers."
    ],
    "commonMisconceptions": [
      "Creating deep copies of nodes which violates O(1) space."
    ],
    "testCases": [
      {
        "input": "3 3\n1 2 4\n1 3 4",
        "expectedOutput": "1 1 2 3 4 4",
        "isPublic": true
      },
      {
        "input": "3 2\n1 2 3\n4 5\n0",
        "expectedOutput": "1 2 3 4 5",
        "explanation": "Hidden evaluation edge case for Dummy Sentinel & In-Place Node Splicing.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "2 2\n1 2\n3 4\n1",
        "expectedOutput": "1 2 3 4",
        "explanation": "Hidden evaluation edge case for Dummy Sentinel & In-Place Node Splicing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1 1\n10\n20\n0",
        "expectedOutput": "10 20",
        "explanation": "Hidden evaluation edge case for Dummy Sentinel & In-Place Node Splicing.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "linked-list-zipper-merge",
    "conceptMapNodeId": "ll-merging",
    "recommendedNextId": "LL-009"
  },
  {
    "id": "LL-009",
    "slug": "lru-eviction-remove-nth-from-end",
    "title": "Cache Eviction Manager: Remove N-th Node From End in One Pass",
    "topic": "Linked Lists",
    "subtopic": "Two Pointers",
    "pattern": "N-Step Offset Leader & Follower Pointers",
    "difficulty": "Intermediate",
    "companies": [
      "Amazon",
      "Adobe",
      "Morgan Stanley"
    ],
    "tags": [
      "PATTERN",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A cache eviction pipeline must evict the N-th oldest record from the tail of a linked page sequence. Accomplish the removal in a single traversal pass without calculating total list length in advance.",
    "problemStatement": "Given a singly linked list and integer K, remove the K-th node from the end of the list and print the resulting list.",
    "inputFormat": "First line: len K.\\nSecond line: len space-separated integers.",
    "outputFormat": "Print the modified list.",
    "constraints": [
      "1 <= K <= len <= 200000"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Remove Kth from end in one pass.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n\n    Node dummy(0);\n    Node* tail = &dummy;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        tail->next = new Node(x);\n        tail = tail->next;\n    }\n\n    Node* fast = &dummy;\n    Node* slow = &dummy;\n\n    for (int i = 0; i <= k; i++) fast = fast->next;\n\n    while (fast) {\n        slow = slow->next;\n        fast = fast->next;\n    }\n\n    Node* toDelete = slow->next;\n    slow->next = slow->next->next;\n    delete toDelete;\n\n    Node* p = dummy.next;\n    bool first = true;\n    while (p) {\n        if (!first) cout << \" \";\n        cout << p->val;\n        first = false;\n        p = p->next;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Advance fast pointer K+1 steps from dummy, then advance fast and slow together."
    ],
    "commonMisconceptions": [
      "Failing when K equals the length of the list (removing the head node)."
    ],
    "testCases": [
      {
        "input": "5 2\n1 2 3 4 5",
        "expectedOutput": "1 2 3 5",
        "isPublic": true
      },
      {
        "input": "1 1\n1",
        "expectedOutput": "",
        "isPublic": true
      },
      {
        "input": "4\n1 2 3 4\n0",
        "expectedOutput": "2 3 4",
        "explanation": "Hidden evaluation edge case for N-Step Offset Leader & Follower Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4\n4",
        "expectedOutput": "2 3 4",
        "explanation": "Hidden evaluation edge case for N-Step Offset Leader & Follower Pointers.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "offset-pointer-window",
    "conceptMapNodeId": "ll-two-pointers",
    "recommendedNextId": "LL-010"
  },
  {
    "id": "LL-010",
    "slug": "packet-checksum-palindrome-list",
    "title": "Packet Checksum Mirror: Verify Palindromic Linked List",
    "topic": "Linked Lists",
    "subtopic": "Palindrome",
    "pattern": "Midpoint Bisection + In-Place Half Inversion + Dual Comparison",
    "difficulty": "Intermediate",
    "companies": [
      "Meta",
      "Apple",
      "Microsoft"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A high-speed router parses symmetric telemetry packet payloads structured as singly linked lists. Verify whether the sequence is a palindrome in O(N) time and strictly O(1) auxiliary space.",
    "problemStatement": "Given a singly linked list, return YES if it is a palindrome, otherwise NO. Use O(N) time and O(1) extra space.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "1 <= N <= 200000"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Verify palindrome linked list in O(1) auxiliary space.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nNode* reverseList(Node* head) {\n    Node* prev = nullptr;\n    Node* curr = head;\n    while (curr) {\n        Node* nextNode = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nextNode;\n    }\n    return prev;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        Node* nn = new Node(x);\n        if (!head) head = tail = nn;\n        else { tail->next = nn; tail = nn; }\n    }\n\n    if (!head || !head->next) {\n        cout << \"YES\\\\n\";\n        return 0;\n    }\n\n    Node* slow = head;\n    Node* fast = head;\n    while (fast->next && fast->next->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n\n    Node* secondHalf = reverseList(slow->next);\n    Node* p1 = head;\n    Node* p2 = secondHalf;\n    bool isPal = true;\n    while (p2) {\n        if (p1->val != p2->val) {\n            isPal = false;\n            break;\n        }\n        p1 = p1->next;\n        p2 = p2->next;\n    }\n\n    cout << (isPal ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "1. Find midpoint using fast/slow. 2. Reverse second half. 3. Compare both halves."
    ],
    "commonMisconceptions": [
      "Copying values into a std::vector, violating the O(1) space interview condition."
    ],
    "testCases": [
      {
        "input": "4\n1 2 2 1",
        "expectedOutput": "YES",
        "isPublic": true
      },
      {
        "input": "2\n1 2",
        "expectedOutput": "NO",
        "isPublic": true
      },
      {
        "input": "4\n3 1 4 2",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Midpoint Bisection + In-Place Half Inversion + Dual Comparison.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n10 5",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for Midpoint Bisection + In-Place Half Inversion + Dual Comparison.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n7",
        "expectedOutput": "YES",
        "explanation": "Hidden evaluation edge case for Midpoint Bisection + In-Place Half Inversion + Dual Comparison.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "linked-list-palindrome-split-reverse",
    "conceptMapNodeId": "ll-reversal",
    "recommendedNextId": "LL-011"
  },
  {
    "id": "LL-011",
    "slug": "shared-memory-reference-intersection",
    "title": "Reference Counter: Intersection Node of Two Converging Chains",
    "topic": "Linked Lists",
    "subtopic": "Intersection",
    "pattern": "Length Equalization / Cyclic Two-Pointer Switch",
    "difficulty": "Advanced",
    "companies": [
      "Amazon",
      "Microsoft",
      "Goldman Sachs"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A garbage collector checks shared memory pointer graphs. Two independent pointer chains merge into a shared common tail of objects. Locate the exact memory address (value) of the intersection node where they merge in O(N+M) time and O(1) space.",
    "problemStatement": "Find the node at which two singly linked lists intersect. If they do not intersect, print NONE.",
    "inputFormat": "Line 1: lenA lenB skipA skipB.\\nLine 2: lenA values.\\nLine 3: lenB values.",
    "outputFormat": "Print the value of the intersection node, or NONE.",
    "constraints": [
      "1 <= lenA, lenB <= 200000",
      "0 <= skipA <= lenA",
      "0 <= skipB <= lenB"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Find intersection node in O(1) space.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int lenA, lenB, skipA, skipB;\n    if (!(cin >> lenA >> lenB >> skipA >> skipB)) return 0;\n\n    vector<Node*> a(lenA), b(lenB);\n    for (int i = 0; i < lenA; i++) {\n        long long x; cin >> x;\n        a[i] = new Node(x);\n        if (i > 0) a[i - 1]->next = a[i];\n    }\n    for (int i = 0; i < lenB; i++) {\n        long long x; cin >> x;\n        b[i] = new Node(x);\n        if (i > 0) b[i - 1]->next = b[i];\n    }\n\n    if (skipA < lenA && skipB < lenB) {\n        if (skipB > 0) b[skipB - 1]->next = a[skipA];\n    }\n\n    Node* pA = a[0];\n    Node* pB = b[0];\n\n    while (pA != pB) {\n        pA = (pA ? pA->next : b[0]);\n        pB = (pB ? pB->next : a[0]);\n    }\n\n    if (pA) cout << pA->val << \"\\\\n\";\n    else cout << \"NONE\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "When pointer A reaches end of list A, redirect to head B; similarly for pointer B."
    ],
    "commonMisconceptions": [
      "Comparing node values instead of memory node identities (addresses)."
    ],
    "testCases": [
      {
        "input": "5 6 2 3\n4 1 8 4 5\n5 6 1 8 4 5",
        "expectedOutput": "8",
        "isPublic": true
      },
      {
        "input": "1\n9",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Length Equalization / Cyclic Two-Pointer Switch.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "2\n9 9",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Length Equalization / Cyclic Two-Pointer Switch.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3",
        "expectedOutput": "NONE",
        "explanation": "Hidden evaluation edge case for Length Equalization / Cyclic Two-Pointer Switch.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "converging-dual-linked-chain",
    "conceptMapNodeId": "ll-merging",
    "recommendedNextId": "LL-012"
  },
  {
    "id": "LL-012",
    "slug": "streaming-batch-reverse-k-group",
    "title": "Packet Batching: Reverse Nodes in K-Group Sub-Lists",
    "topic": "Linked Lists",
    "subtopic": "Linked List Reversal",
    "pattern": "Modular Subsegment Inversion & Tail Splicing",
    "difficulty": "Advanced",
    "companies": [
      "Google",
      "Meta",
      "Amazon"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A high-throughput network switch processes incoming packets in fixed chunks of size K. Each block of K consecutive packets must be reversed before retransmission to match receiver frame format. If fewer than K packets remain at the tail, leave them unmodified.",
    "problemStatement": "Reverse the nodes of a linked list k at a time and return its modified list. Nodes remaining less than k must stay in original order.",
    "inputFormat": "First line: N K.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print modified list nodes separated by spaces.",
    "constraints": [
      "1 <= K <= N <= 200000"
    ],
    "starterCode": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Reverse nodes in k-group.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    long long val;\n    Node* next;\n    Node(long long x) : val(x), next(nullptr) {}\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n\n    Node dummy(0);\n    Node* tail = &dummy;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        tail->next = new Node(x);\n        tail = tail->next;\n    }\n\n    Node* groupPrev = &dummy;\n    while (true) {\n        Node* kth = groupPrev;\n        for (int i = 0; i < k && kth; i++) kth = kth->next;\n        if (!kth) break;\n\n        Node* groupNext = kth->next;\n        Node* prev = groupNext;\n        Node* curr = groupPrev->next;\n        while (curr != groupNext) {\n            Node* tmp = curr->next;\n            curr->next = prev;\n            prev = curr;\n            curr = tmp;\n        }\n\n        Node* tmp = groupPrev->next;\n        groupPrev->next = kth;\n        groupPrev = tmp;\n    }\n\n    Node* p = dummy.next;\n    bool first = true;\n    while (p) {\n        if (!first) cout << \" \";\n        cout << p->val;\n        first = false;\n        p = p->next;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Identify the K-th node first. If it exists, reverse the range [groupPrev->next, kth]."
    ],
    "commonMisconceptions": [
      "Accidentally reversing trailing nodes when fewer than K remain."
    ],
    "testCases": [
      {
        "input": "5 2\n1 2 3 4 5",
        "expectedOutput": "2 1 4 3 5",
        "isPublic": true
      },
      {
        "input": "5 3\n1 2 3 4 5",
        "expectedOutput": "3 2 1 4 5",
        "isPublic": true
      },
      {
        "input": "2\n2\n1 3\n2 4",
        "expectedOutput": "3 1",
        "explanation": "Hidden evaluation edge case for Modular Subsegment Inversion & Tail Splicing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n3\n1 2 3",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Modular Subsegment Inversion & Tail Splicing.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 1 1\n3\n2\n1",
        "expectedOutput": "1 1 3",
        "explanation": "Hidden evaluation edge case for Modular Subsegment Inversion & Tail Splicing.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "k-group-modular-reversal",
    "conceptMapNodeId": "ll-reversal",
    "recommendedNextId": "STK-001"
  },
  {
    "id": "STK-001",
    "slug": "microcontroller-fixed-lifo-stack",
    "title": "Embedded MCU Call Stack: Fixed-Capacity LIFO with Safe Bounds",
    "topic": "Stacks",
    "subtopic": "Stack Operations",
    "pattern": "LIFO Top-Pointer Index Invariant",
    "difficulty": "Beginner",
    "companies": [
      "Qualcomm",
      "Bosch",
      "Intel"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "An embedded microcontroller firmware runtime manages a fixed-size hardware execution stack. To avoid stack overflow or underflow crashes, implement safe push, pop, top, and isEmpty operations without dynamic heap allocations.",
    "problemStatement": "Implement a stack of capacity C. Process Q operations: 'push X' (print OVERFLOW if full), 'pop' (print UNDERFLOW if empty, else print popped value), 'top' (print EMPTY if empty, else print top value), 'empty' (print YES or NO).",
    "inputFormat": "First line: capacity C and number of queries Q.\\nNext Q lines: operations.",
    "outputFormat": "Print the response for each pop, top, empty, or overflow event on a separate line.",
    "constraints": [
      "1 <= C <= 100000",
      "1 <= Q <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement fixed capacity stack with boundary checks.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int c, q;\n    if (!(cin >> c >> q)) return 0;\n\n    vector<long long> st(c);\n    int topIdx = -1;\n\n    while (q--) {\n        string op; cin >> op;\n        if (op == \"push\") {\n            long long x; cin >> x;\n            if (topIdx + 1 >= c) {\n                cout << \"OVERFLOW\\\\n\";\n            } else {\n                st[++topIdx] = x;\n            }\n        } else if (op == \"pop\") {\n            if (topIdx == -1) {\n                cout << \"UNDERFLOW\\\\n\";\n            } else {\n                cout << st[topIdx--] << \"\\\\n\";\n            }\n        } else if (op == \"top\") {\n            if (topIdx == -1) {\n                cout << \"EMPTY\\\\n\";\n            } else {\n                cout << st[topIdx] << \"\\\\n\";\n            }\n        } else if (op == \"empty\") {\n            cout << (topIdx == -1 ? \"YES\" : \"NO\") << \"\\\\n\";\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "O(1) per operation",
    "spaceComplexity": "O(C)",
    "hints": [
      "topIdx = -1 indicates empty stack. topIdx = C - 1 indicates full stack."
    ],
    "commonMisconceptions": [
      "Forgetting to check boundary before incrementing/decrementing top pointer."
    ],
    "testCases": [
      {
        "input": "2 6\npush 10\npush 20\npush 30\ntop\npop\nempty",
        "expectedOutput": "OVERFLOW\n20\n20\nNO",
        "isPublic": true
      },
      {
        "input": "()",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for LIFO Top-Pointer Index Invariant.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "([)]",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for LIFO Top-Pointer Index Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "{[]}",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for LIFO Top-Pointer Index Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "stack-vertical-lifo-push-pop",
    "conceptMapNodeId": "stk-operations",
    "recommendedNextId": "STK-002"
  },
  {
    "id": "STK-002",
    "slug": "text-editor-reversal-stack",
    "title": "Text Editor Buffer: Reverse String Using Explicit Stack Frame",
    "topic": "Stacks",
    "subtopic": "Stack Operations",
    "pattern": "LIFO Inversion Invariant",
    "difficulty": "Beginner",
    "companies": [
      "TCS Digital",
      "Infosys",
      "Wipro"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A text editor buffer demonstrates the fundamental Last-In-First-Out nature of execution stack frames. Push all characters of string S onto a stack, then pop them all to construct the reversed string.",
    "problemStatement": "Given string S, use a stack to reverse the string. Output the reversed string.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print the reversed string.",
    "constraints": [
      "1 <= length(S) <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Reverse string using stack.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    stack<char> st;\n    for (char c : s) st.push(c);\n\n    string res = \"\";\n    while (!st.empty()) {\n        res += st.top();\n        st.pop();\n    }\n    cout << res << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Push all elements, then repeatedly read st.top() and st.pop()."
    ],
    "commonMisconceptions": [
      "Calling st.pop() without checking st.empty()."
    ],
    "testCases": [
      {
        "input": "AlgoPath",
        "expectedOutput": "htaPoglA",
        "isPublic": true
      },
      {
        "input": "TraceON",
        "expectedOutput": "NOecarT",
        "isPublic": true
      },
      {
        "input": "1\n99",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for LIFO Inversion Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n5 4 3 2",
        "expectedOutput": "4",
        "explanation": "Hidden evaluation edge case for LIFO Inversion Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "4",
        "explanation": "Hidden evaluation edge case for LIFO Inversion Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "stack-push-pop-reversal",
    "conceptMapNodeId": "stk-operations",
    "recommendedNextId": "STK-003"
  },
  {
    "id": "STK-003",
    "slug": "ide-syntax-linter-balanced-brackets",
    "title": "IDE Syntax Linter: Balanced Parentheses & Code Brackets",
    "topic": "Stacks",
    "subtopic": "Expression Matching",
    "pattern": "LIFO Bracket Pair Matching",
    "difficulty": "Beginner",
    "companies": [
      "Microsoft",
      "Adobe",
      "Amazon"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A code editor syntax highlighter verifies bracket integrity for C++ source code containing '(', ')', '{', '}', '[', and ']'. A closing bracket must close the most recently opened matching bracket.",
    "problemStatement": "Given a bracket string S, determine if it is valid. Print YES if balanced, otherwise NO.",
    "inputFormat": "A single line containing bracket string S.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "1 <= length(S) <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Verify balanced parentheses.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    stack<char> st;\n    bool valid = true;\n\n    for (char c : s) {\n        if (c == '(' || c == '{' || c == '[') {\n            st.push(c);\n        } else {\n            if (st.empty()) {\n                valid = false;\n                break;\n            }\n            char top = st.top();\n            st.pop();\n            if ((c == ')' && top != '(') ||\n                (c == '}' && top != '{') ||\n                (c == ']' && top != '[')) {\n                valid = false;\n                break;\n            }\n        }\n    }\n\n    if (!st.empty()) valid = false;\n\n    cout << (valid ? \"YES\" : \"NO\") << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Push open brackets. When seeing closing bracket, verify top matches."
    ],
    "commonMisconceptions": [
      "Forgetting to check if stack is empty at the end (e.g. '(((' is invalid)."
    ],
    "testCases": [
      {
        "input": "()[]{}",
        "expectedOutput": "YES",
        "isPublic": true
      },
      {
        "input": "(]",
        "expectedOutput": "NO",
        "isPublic": true
      },
      {
        "input": "([)]",
        "expectedOutput": "NO",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "{[]}",
        "expectedOutput": "YES",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n10",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for LIFO Bracket Pair Matching.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n3 2 1",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for LIFO Bracket Pair Matching.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "NO",
        "explanation": "Hidden evaluation edge case for LIFO Bracket Pair Matching.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "bracket-match-lifo-stack",
    "conceptMapNodeId": "stk-expression-matching",
    "recommendedNextId": "STK-004"
  },
  {
    "id": "STK-004",
    "slug": "cli-path-cleaner-duplicate-reduction",
    "title": "CLI Path Cleaner: Remove All Adjacent Duplicate Characters",
    "topic": "Stacks",
    "subtopic": "Stack Compaction",
    "pattern": "Greedy Stack Cancellation",
    "difficulty": "Beginner",
    "companies": [
      "Amazon",
      "Bloomberg",
      "Oracle"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A Linux terminal shell normalizes file system tokens. Repeated adjacent matching tokens collide and cancel each other out recursively. Clean the string until no adjacent identical duplicates remain.",
    "problemStatement": "Given string S of lowercase letters, repeatedly remove adjacent pairs of duplicate characters until no two adjacent characters match. Print the final string or EMPTY.",
    "inputFormat": "A single line containing string S.",
    "outputFormat": "Print final string or EMPTY.",
    "constraints": [
      "1 <= length(S) <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Stack-based adjacent duplicate removal.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin >> s)) return 0;\n\n    string st = \"\";\n    for (char c : s) {\n        if (!st.empty() && st.back() == c) {\n            st.pop_back();\n        } else {\n            st.push_back(c);\n        }\n    }\n\n    if (st.empty()) cout << \"EMPTY\\\\n\";\n    else cout << st << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Use a string as a stack. If st.back() == c, pop_back(); otherwise push_back(c)."
    ],
    "commonMisconceptions": [
      "Using string replacements in a loop which causes O(N^2) quadratic blowup."
    ],
    "testCases": [
      {
        "input": "abbaca",
        "expectedOutput": "ca",
        "explanation": "'bb' cancels leaving 'aaca', 'aa' cancels leaving 'ca'.",
        "isPublic": true
      },
      {
        "input": "azxxzy",
        "expectedOutput": "ay",
        "isPublic": true
      },
      {
        "input": "3\npush 5\npush 2\ngetMin",
        "expectedOutput": "3",
        "explanation": "Hidden evaluation edge case for Greedy Stack Cancellation.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\npush 10\npush 20\npop\ngetMin",
        "expectedOutput": "4",
        "explanation": "Hidden evaluation edge case for Greedy Stack Cancellation.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\npush -5\ngetMin",
        "expectedOutput": "2",
        "explanation": "Hidden evaluation edge case for Greedy Stack Cancellation.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "stack-adjacent-cancellation",
    "conceptMapNodeId": "stk-operations",
    "recommendedNextId": "STK-005"
  },
  {
    "id": "STK-005",
    "slug": "weather-forecast-next-greater-temp",
    "title": "Meteorological Forecast: Next Greater Temperature Reading",
    "topic": "Stacks",
    "subtopic": "Monotonic Stack",
    "pattern": "Monotonic Decreasing Stack (Next Greater Element)",
    "difficulty": "Intermediate",
    "companies": [
      "Google",
      "Amazon",
      "Flipkart"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A weather monitoring system logs daily temperatures. For each day, determine how many days a meteorologist must wait until a strictly warmer temperature occurs. If no warmer day exists in the future, output 0.",
    "problemStatement": "Given an array of N daily temperatures, for each day output the number of days until the next warmer day. If none, output 0.",
    "inputFormat": "First line: N.\\nSecond line: N integers.",
    "outputFormat": "Print N space-separated integers.",
    "constraints": [
      "1 <= N <= 200000",
      "-100 <= T[i] <= 100"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Monotonic stack next greater element.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> t(n);\n    for (int i = 0; i < n; i++) cin >> t[i];\n\n    vector<int> ans(n, 0);\n    stack<int> st; // stores indices\n\n    for (int i = 0; i < n; i++) {\n        while (!st.empty() && t[i] > t[st.top()]) {\n            int prevIdx = st.top();\n            st.pop();\n            ans[prevIdx] = i - prevIdx;\n        }\n        st.push(i);\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << ans[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Stack maintains indices of days with strictly decreasing temperatures."
    ],
    "commonMisconceptions": [
      "Using nested for-loops O(N^2) which TLEs on 200,000 items."
    ],
    "testCases": [
      {
        "input": "8\n73 74 75 71 69 72 76 73",
        "expectedOutput": "1 1 4 2 1 1 0 0",
        "isPublic": true
      },
      {
        "input": "4\n30 40 50 60",
        "expectedOutput": "1 1 1 0",
        "isPublic": true
      },
      {
        "input": "3\n1 2 3",
        "expectedOutput": "1 1 0",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Stack (Next Greater Element).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n100",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Stack (Next Greater Element).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n10 20 30 40",
        "expectedOutput": "1 1 1 0",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Stack (Next Greater Element).",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "monotonic-decreasing-stack",
    "conceptMapNodeId": "stk-monotonic-stack",
    "recommendedNextId": "STK-006"
  },
  {
    "id": "STK-006",
    "slug": "wall-street-daily-stock-span",
    "title": "Wall Street Market Spurt: Daily Stock Span Invariant",
    "topic": "Stacks",
    "subtopic": "Monotonic Stack",
    "pattern": "Monotonic Stack Previous Greater Index Lookup",
    "difficulty": "Intermediate",
    "companies": [
      "Goldman Sachs",
      "Morgan Stanley",
      "DE Shaw"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A quantitative equity desk calculates the 'span' of daily stock prices. The span of price on day i is defined as the maximum number of consecutive days just before and including day i where price was <= price[i].",
    "problemStatement": "Given daily stock prices for N days, compute the span for every day in O(N) total time.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated prices.",
    "outputFormat": "Print N space-separated span integers.",
    "constraints": [
      "1 <= N <= 200000",
      "1 <= price[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Compute stock span in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> prices(n);\n    for (int i = 0; i < n; i++) cin >> prices[i];\n\n    vector<int> span(n);\n    stack<int> st; // stores indices of previous greater elements\n\n    for (int i = 0; i < n; i++) {\n        while (!st.empty() && prices[st.top()] <= prices[i]) {\n            st.pop();\n        }\n        span[i] = (st.empty() ? (i + 1) : (i - st.top()));\n        st.push(i);\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << span[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Pop all prices <= current price. The remaining top is the nearest greater element to the left."
    ],
    "commonMisconceptions": [
      "Counting backwards linearly on each day (O(N^2) worst-case on sorted inputs)."
    ],
    "testCases": [
      {
        "input": "7\n100 80 60 70 60 75 85",
        "expectedOutput": "1 1 1 2 1 4 6",
        "isPublic": true
      },
      {
        "input": "2\n10 5",
        "expectedOutput": "1 1",
        "explanation": "Hidden evaluation edge case for Monotonic Stack Previous Greater Index Lookup.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3",
        "expectedOutput": "1 2 3",
        "explanation": "Hidden evaluation edge case for Monotonic Stack Previous Greater Index Lookup.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n4 3 2 1",
        "expectedOutput": "1 1 1 1",
        "explanation": "Hidden evaluation edge case for Monotonic Stack Previous Greater Index Lookup.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "monotonic-stack-span-tracker",
    "conceptMapNodeId": "stk-monotonic-stack",
    "recommendedNextId": "STK-007"
  },
  {
    "id": "STK-007",
    "slug": "compiler-reverse-polish-evaluator",
    "title": "Compiler AST Evaluator: Reverse Polish Notation (Postfix)",
    "topic": "Stacks",
    "subtopic": "Stack-Based Evaluation",
    "pattern": "LIFO Arithmetic Operand Stack",
    "difficulty": "Intermediate",
    "companies": [
      "Adobe",
      "Apple",
      "Google"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A compiler backend parses mathematical expressions represented in Reverse Polish Notation (Postfix format). Evaluate the expression tree where operators (+, -, *, /) follow their operands.",
    "problemStatement": "Evaluate the arithmetic value of an RPN expression tokens array of size N using 64-bit integer arithmetic with standard integer truncation towards zero.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated tokens.",
    "outputFormat": "Print the final evaluated integer.",
    "constraints": [
      "1 <= N <= 200000",
      "Valid RPN expressions only"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Evaluate RPN expression.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    stack<long long> st;\n    for (int i = 0; i < n; i++) {\n        string token; cin >> token;\n        if (token == \"+\" || token == \"-\" || token == \"*\" || token == \"/\") {\n            long long b = st.top(); st.pop();\n            long long a = st.top(); st.pop();\n            if (token == \"+\") st.push(a + b);\n            else if (token == \"-\") st.push(a - b);\n            else if (token == \"*\") st.push(a * b);\n            else if (token == \"/\") st.push(a / b);\n        } else {\n            st.push(stoll(token));\n        }\n    }\n    cout << st.top() << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Remember operand order: first popped is right operand 'b', second popped is left operand 'a'."
    ],
    "commonMisconceptions": [
      "Swapping operands in subtraction and division (e.g. b - a instead of a - b)."
    ],
    "testCases": [
      {
        "input": "5\n2 1 + 3 *",
        "expectedOutput": "9",
        "explanation": "((2 + 1) * 3) = 9",
        "isPublic": true
      },
      {
        "input": "5\n4 13 5 / +",
        "expectedOutput": "6",
        "explanation": "(4 + (13 / 5)) = 6",
        "isPublic": true
      },
      {
        "input": "2\n10 20",
        "expectedOutput": "20",
        "explanation": "Hidden evaluation edge case for LIFO Arithmetic Operand Stack.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n2 1 5 6",
        "expectedOutput": "6",
        "explanation": "Hidden evaluation edge case for LIFO Arithmetic Operand Stack.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n5",
        "expectedOutput": "5",
        "explanation": "Hidden evaluation edge case for LIFO Arithmetic Operand Stack.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "postfix-evaluator-stack",
    "conceptMapNodeId": "stk-evaluation",
    "recommendedNextId": "STK-008"
  },
  {
    "id": "STK-008",
    "slug": "transaction-min-stack-o1",
    "title": "Transaction Watcher: Design a Constant-Time O(1) Min-Stack",
    "topic": "Stacks",
    "subtopic": "Stack Operations",
    "pattern": "Auxiliary Min-Tracking Invariant",
    "difficulty": "Intermediate",
    "companies": [
      "Amazon",
      "Microsoft",
      "Bloomberg"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A high-frequency financial trading ledger supports fast auditing queries. In addition to standard LIFO push and pop, the system must report the minimum transaction value currently in the stack in strictly O(1) time.",
    "problemStatement": "Implement a MinStack supporting 'push X', 'pop', 'top', and 'getMin', all running in O(1) time.",
    "inputFormat": "First line: Q.\\nNext Q lines: queries.",
    "outputFormat": "Print the output for each pop, top, or getMin query.",
    "constraints": [
      "1 <= Q <= 200000",
      "-10^9 <= X <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement MinStack in O(1).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <stack>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int q;\n    if (!(cin >> q)) return 0;\n\n    stack<long long> valStack;\n    stack<long long> minStack;\n\n    while (q--) {\n        string op; cin >> op;\n        if (op == \"push\") {\n            long long x; cin >> x;\n            valStack.push(x);\n            if (minStack.empty() || x <= minStack.top()) {\n                minStack.push(x);\n            }\n        } else if (op == \"pop\") {\n            if (!valStack.empty()) {\n                if (valStack.top() == minStack.top()) {\n                    minStack.pop();\n                }\n                valStack.pop();\n            }\n        } else if (op == \"top\") {\n            if (!valStack.empty()) cout << valStack.top() << \"\\\\n\";\n        } else if (op == \"getMin\") {\n            if (!minStack.empty()) cout << minStack.top() << \"\\\\n\";\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "O(1) for all operations",
    "spaceComplexity": "O(N)",
    "hints": [
      "Maintain an auxiliary minStack storing the minimum seen so far."
    ],
    "commonMisconceptions": [
      "Iterating through the stack on getMin (taking O(N) instead of O(1))."
    ],
    "testCases": [
      {
        "input": "7\npush -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin",
        "expectedOutput": "-3\n0\n-2",
        "isPublic": true
      },
      {
        "input": "3\n2 1 2",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Auxiliary Min-Tracking Invariant.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "4\n3 0 2 0",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Auxiliary Min-Tracking Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n1 2",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Auxiliary Min-Tracking Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "dual-stack-min-tracker",
    "conceptMapNodeId": "stk-operations",
    "recommendedNextId": "STK-009"
  },
  {
    "id": "STK-009",
    "slug": "computer-vision-largest-rectangle-histogram",
    "title": "Computer Vision Skyline: Largest Rectangle in Histogram",
    "topic": "Stacks",
    "subtopic": "Monotonic Stack",
    "pattern": "Monotonic Increasing Stack & Boundary Expansion",
    "difficulty": "Advanced",
    "companies": [
      "Google",
      "Meta",
      "Uber"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A computer vision obstacle detector maps lidar depth scans into a histogram of bar heights. Find the area of the largest contiguous rectangular obstacle boundary contained within the histogram.",
    "problemStatement": "Given an array of N non-negative integers representing histogram bar heights where width of each bar is 1, find the area of the largest rectangle in the histogram in O(N) time.",
    "inputFormat": "First line: N.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the maximum rectangle area.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= heights[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Largest rectangle in histogram in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> h(n);\n    for (int i = 0; i < n; i++) cin >> h[i];\n\n    stack<int> st;\n    long long maxArea = 0;\n\n    for (int i = 0; i <= n; i++) {\n        long long currH = (i == n ? 0 : h[i]);\n        while (!st.empty() && currH < h[st.top()]) {\n            long long height = h[st.top()];\n            st.pop();\n            long long width = st.empty() ? i : (i - st.top() - 1);\n            maxArea = max(maxArea, height * width);\n        }\n        st.push(i);\n    }\n\n    cout << maxArea << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Push indices onto an increasing stack. When popped, width extends from st.top()+1 to i-1."
    ],
    "commonMisconceptions": [
      "Expanding left and right for every bar independently (O(N^2))."
    ],
    "testCases": [
      {
        "input": "6\n2 1 5 6 2 3",
        "expectedOutput": "10",
        "explanation": "Bars 5 and 6 form rectangle of height 5 and width 2 (area 10).",
        "isPublic": true
      },
      {
        "input": "2\n2 4",
        "expectedOutput": "4",
        "isPublic": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "6",
        "explanation": "Hidden evaluation edge case for Monotonic Increasing Stack & Boundary Expansion.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n4 2 3",
        "expectedOutput": "6",
        "explanation": "Hidden evaluation edge case for Monotonic Increasing Stack & Boundary Expansion.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n5 5",
        "expectedOutput": "10",
        "explanation": "Hidden evaluation edge case for Monotonic Increasing Stack & Boundary Expansion.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "histogram-monotonic-stack-area",
    "conceptMapNodeId": "stk-monotonic-stack",
    "recommendedNextId": "STK-010"
  },
  {
    "id": "STK-010",
    "slug": "reservoir-terrain-trapping-rainwater",
    "title": "Reservoir Hydrology: Trapping Rainwater Simulation",
    "topic": "Stacks",
    "subtopic": "Monotonic Stack",
    "pattern": "Monotonic Decreasing Stack Horizontal Basin Infilling",
    "difficulty": "Advanced",
    "companies": [
      "Google",
      "Amazon",
      "Goldman Sachs"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A civil hydrology simulation models rainwater trapping across elevation profiles. Given an elevation map where each bar has width 1, compute how much total water it can trap after heavy rainfall.",
    "problemStatement": "Given N non-negative integers representing an elevation map, compute total trapped rainwater in O(N) time and O(1) or O(N) space.",
    "inputFormat": "First line: N.\\nSecond line: N non-negative integers.",
    "outputFormat": "Print total units of trapped water.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= elevation[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Trapping rainwater in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> h(n);\n    for (int i = 0; i < n; i++) cin >> h[i];\n\n    int left = 0, right = n - 1;\n    long long leftMax = 0, rightMax = 0;\n    long long totalWater = 0;\n\n    while (left < right) {\n        if (h[left] <= h[right]) {\n            if (h[left] >= leftMax) leftMax = h[left];\n            else totalWater += (leftMax - h[left]);\n            left++;\n        } else {\n            if (h[right] >= rightMax) rightMax = h[right];\n            else totalWater += (rightMax - h[right]);\n            right--;\n        }\n    }\n\n    cout << totalWater << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Use two pointers moving inwards. Water trapped at left depends on min(leftMax, rightMax)."
    ],
    "commonMisconceptions": [
      "Assuming water level is determined by immediate adjacent bars rather than global boundaries."
    ],
    "testCases": [
      {
        "input": "12\n0 1 0 2 1 0 1 3 2 1 2 1",
        "expectedOutput": "6",
        "isPublic": true
      },
      {
        "input": "6\n4 2 0 3 2 5",
        "expectedOutput": "9",
        "isPublic": true
      },
      {
        "input": "2\n3 4",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Stack Horizontal Basin Infilling.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Stack Horizontal Basin Infilling.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n7",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Stack Horizontal Basin Infilling.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "water-infilling-two-pointers",
    "conceptMapNodeId": "stk-monotonic-stack",
    "recommendedNextId": "QUE-001"
  },
  {
    "id": "QUE-001",
    "slug": "network-nic-circular-ring-buffer",
    "title": "Network NIC Controller: Circular Ring Buffer FIFO Queue",
    "topic": "Queues & Deques",
    "subtopic": "Circular Queue",
    "pattern": "Modulo Ring Buffer Pointer Wrap-Around",
    "difficulty": "Beginner",
    "companies": [
      "Cisco",
      "Intel",
      "Qualcomm"
    ],
    "tags": [
      "CONCEPT",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A network interface card (NIC) DMA controller buffers incoming Ethernet frames into fixed hardware ring buffer memory. When packets arrive, they enqueue at the rear; when the OS reads them, they dequeue from the front. If full, reject incoming frames.",
    "problemStatement": "Design a circular queue of fixed capacity C. Process Q operations: 'enqueue X' (print OVERFLOW if full, else OK), 'dequeue' (print UNDERFLOW if empty, else popped value), 'front' (print EMPTY if empty, else front value), 'rear' (print EMPTY if empty, else rear value).",
    "inputFormat": "First line: capacity C and number of queries Q.\\nNext Q lines: operations.",
    "outputFormat": "Print the result of each operation on a separate line.",
    "constraints": [
      "1 <= C <= 100000",
      "1 <= Q <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement circular ring buffer queue.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int c, q;\n    if (!(cin >> c >> q)) return 0;\n\n    vector<long long> queue(c);\n    int front = 0, rear = -1, count = 0;\n\n    while (q--) {\n        string op; cin >> op;\n        if (op == \"enqueue\") {\n            long long x; cin >> x;\n            if (count == c) {\n                cout << \"OVERFLOW\\\\n\";\n            } else {\n                rear = (rear + 1) % c;\n                queue[rear] = x;\n                count++;\n                cout << \"OK\\\\n\";\n            }\n        } else if (op == \"dequeue\") {\n            if (count == 0) {\n                cout << \"UNDERFLOW\\\\n\";\n            } else {\n                cout << queue[front] << \"\\\\n\";\n                front = (front + 1) % c;\n                count--;\n            }\n        } else if (op == \"front\") {\n            if (count == 0) cout << \"EMPTY\\\\n\";\n            else cout << queue[front] << \"\\\\n\";\n        } else if (op == \"rear\") {\n            if (count == 0) cout << \"EMPTY\\\\n\";\n            else cout << queue[rear] << \"\\\\n\";\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "O(1) per operation",
    "spaceComplexity": "O(C)",
    "hints": [
      "rear = (rear + 1) % C and front = (front + 1) % C ensure circular wrap-around."
    ],
    "commonMisconceptions": [
      "Allowing rear to overwrite front without tracking count or capacity."
    ],
    "testCases": [
      {
        "input": "3 7\nenqueue 1\nenqueue 2\nenqueue 3\nenqueue 4\nfront\ndequeue\nenqueue 4",
        "expectedOutput": "OK\nOK\nOK\nOVERFLOW\n1\n1\nOK",
        "isPublic": true
      },
      {
        "input": "3\n1 2 3",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Modulo Ring Buffer Pointer Wrap-Around.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "1\n50",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Modulo Ring Buffer Pointer Wrap-Around.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\n10 20 30 40",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Modulo Ring Buffer Pointer Wrap-Around.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "circular-ring-buffer-wheel",
    "conceptMapNodeId": "que-circular",
    "recommendedNextId": "QUE-002"
  },
  {
    "id": "QUE-002",
    "slug": "customer-support-fifo-ticket-simulation",
    "title": "Helpdesk Ticket Dispatcher: FIFO Support Simulation",
    "topic": "Queues & Deques",
    "subtopic": "Queue Simulation",
    "pattern": "FIFO Invariant Scheduling",
    "difficulty": "Beginner",
    "companies": [
      "Zendesk",
      "TCS Digital",
      "Cognizant"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A customer support desk ingests customer inquiry tickets. Given a stream of ticket arrival times and processing durations, simulate customer service in strict First-In-First-Out order, printing each ticket's waiting time.",
    "problemStatement": "Given N tickets with arrival time A[i] and service duration D[i] sorted by arrival time, compute the waiting time for each customer (time spent waiting in queue before service begins). Single agent working continuously.",
    "inputFormat": "First line: N.\\nNext N lines: A[i] D[i].",
    "outputFormat": "Print N space-separated waiting times.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= A[i], D[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Simulate FIFO queue waiting times.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    long long currentAvailableTime = 0;\n    for (int i = 0; i < n; i++) {\n        long long arrival, duration;\n        cin >> arrival >> duration;\n\n        long long startTime = max(currentAvailableTime, arrival);\n        long long waitTime = startTime - arrival;\n        currentAvailableTime = startTime + duration;\n\n        if (i) cout << \" \";\n        cout << waitTime;\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "Agent becomes available at max(currentAvailableTime, arrival) + duration."
    ],
    "commonMisconceptions": [
      "Assuming the agent is always busy (forgetting idle periods between arrivals)."
    ],
    "testCases": [
      {
        "input": "3\n1 2\n2 5\n4 3",
        "expectedOutput": "0 1 4",
        "explanation": "Customer 1 waits 0. Cust 2 arrives at 2, served at 3, waits 1. Cust 3 arrives at 4, served at 8, waits 4.",
        "isPublic": true
      },
      {
        "input": "3\npush 10\npush 20\npop",
        "expectedOutput": "0 1 2",
        "explanation": "Hidden evaluation edge case for FIFO Invariant Scheduling.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "2\npush 5\npeek",
        "expectedOutput": "0 1",
        "explanation": "Hidden evaluation edge case for FIFO Invariant Scheduling.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4\npush 1\npush 2\npeek\npop",
        "expectedOutput": "0 1 2 3",
        "explanation": "Hidden evaluation edge case for FIFO Invariant Scheduling.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "fifo-timeline-queue",
    "conceptMapNodeId": "que-simulation",
    "recommendedNextId": "QUE-003"
  },
  {
    "id": "QUE-003",
    "slug": "hardware-queue-using-two-stacks",
    "title": "Hardware ALU Emulation: Queue Using Two Stacks",
    "topic": "Queues & Deques",
    "subtopic": "FIFO Operations",
    "pattern": "Amortized O(1) Lazy Stack Reversal",
    "difficulty": "Beginner",
    "companies": [
      "Microsoft",
      "Amazon",
      "Adobe"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A stack-only microprocessor instruction set architecture needs to emulate a FIFO communication queue. By employing an input stack and an output stack, implement enqueue and dequeue with amortized O(1) time complexity.",
    "problemStatement": "Implement a FIFO queue using two stacks supporting 'push X', 'pop', 'peek', and 'empty'.",
    "inputFormat": "First line: Q.\\nNext Q lines: operations.",
    "outputFormat": "Print the output for each pop, peek, or empty operation.",
    "constraints": [
      "1 <= Q <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement queue using two stacks.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int q;\n    if (!(cin >> q)) return 0;\n\n    stack<long long> inStack, outStack;\n\n    auto transfer = [&]() {\n        if (outStack.empty()) {\n            while (!inStack.empty()) {\n                outStack.push(inStack.top());\n                inStack.pop();\n            }\n        }\n    };\n\n    while (q--) {\n        string op; cin >> op;\n        if (op == \"push\") {\n            long long x; cin >> x;\n            inStack.push(x);\n        } else if (op == \"pop\") {\n            transfer();\n            if (!outStack.empty()) {\n                cout << outStack.top() << \"\\\\n\";\n                outStack.pop();\n            }\n        } else if (op == \"peek\") {\n            transfer();\n            if (!outStack.empty()) {\n                cout << outStack.top() << \"\\\\n\";\n            }\n        } else if (op == \"empty\") {\n            cout << (inStack.empty() && outStack.empty() ? \"YES\" : \"NO\") << \"\\\\n\";\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "Amortized O(1) per operation",
    "spaceComplexity": "O(N)",
    "hints": [
      "Transfer elements from inStack to outStack ONLY when outStack is completely empty."
    ],
    "commonMisconceptions": [
      "Transferring back and forth on every operation (O(N) per operation instead of amortized O(1))."
    ],
    "testCases": [
      {
        "input": "5\npush 1\npush 2\npeek\npop\nempty",
        "expectedOutput": "1\n1\nNO",
        "isPublic": true
      },
      {
        "input": "4\npush 1\npush 2\ntop\npop",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Amortized O(1) Lazy Stack Reversal.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "2\npush 99\ntop",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Amortized O(1) Lazy Stack Reversal.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\npush 5\npop\nempty",
        "expectedOutput": "5\nYES",
        "explanation": "Hidden evaluation edge case for Amortized O(1) Lazy Stack Reversal.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "dual-stack-fifo-transfer",
    "conceptMapNodeId": "que-fifo",
    "recommendedNextId": "QUE-004"
  },
  {
    "id": "QUE-004",
    "slug": "stack-using-single-queue",
    "title": "Embedded Memory Redirection: Stack Using a Single FIFO Queue",
    "topic": "Queues & Deques",
    "subtopic": "FIFO Operations",
    "pattern": "Rotational Inversion via Self-Enqueue",
    "difficulty": "Beginner",
    "companies": [
      "Adobe",
      "Oracle",
      "Infosys"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "An embedded DMA channel exposes only a circular hardware FIFO queue. Simulate a LIFO Stack using a single FIFO queue by cyclically rotating previous elements behind every newly inserted element.",
    "problemStatement": "Implement a LIFO stack using a single queue supporting 'push X', 'pop', 'top', 'empty'.",
    "inputFormat": "First line: Q.\\nNext Q lines: operations.",
    "outputFormat": "Print the result of each pop, top, or empty command.",
    "constraints": [
      "1 <= Q <= 20000"
    ],
    "starterCode": "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement stack using single queue.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int q;\n    if (!(cin >> q)) return 0;\n\n    queue<long long> qu;\n\n    while (q--) {\n        string op; cin >> op;\n        if (op == \"push\") {\n            long long x; cin >> x;\n            qu.push(x);\n            int sz = qu.size();\n            for (int i = 0; i < sz - 1; i++) {\n                qu.push(qu.front());\n                qu.pop();\n            }\n        } else if (op == \"pop\") {\n            if (!qu.empty()) {\n                cout << qu.front() << \"\\\\n\";\n                qu.pop();\n            }\n        } else if (op == \"top\") {\n            if (!qu.empty()) {\n                cout << qu.front() << \"\\\\n\";\n            }\n        } else if (op == \"empty\") {\n            cout << (qu.empty() ? \"YES\" : \"NO\") << \"\\\\n\";\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "Push: O(N), Pop/Top: O(1)",
    "spaceComplexity": "O(N)",
    "hints": [
      "After pushing x to rear, rotate all previous (size - 1) elements back to rear."
    ],
    "commonMisconceptions": [
      "Rotating size times instead of (size - 1) times."
    ],
    "testCases": [
      {
        "input": "5\npush 1\npush 2\ntop\npop\nempty",
        "expectedOutput": "2\n2\nNO",
        "isPublic": true
      },
      {
        "input": "5 1\n1 3 -1 -3 5",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Rotational Inversion via Self-Enqueue.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "4 4\n10 20 30 40",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Rotational Inversion via Self-Enqueue.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4 2\n4 3 2 1",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Rotational Inversion via Self-Enqueue.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "single-queue-rotational-stack",
    "conceptMapNodeId": "que-fifo",
    "recommendedNextId": "QUE-005"
  },
  {
    "id": "QUE-005",
    "slug": "real-time-chat-first-unique-char",
    "title": "Live Chat Stream: First Non-Repeating Character in Stream",
    "topic": "Queues & Deques",
    "subtopic": "Queue Simulation",
    "pattern": "Monotonic FIFO Clean-Up with Frequency Map",
    "difficulty": "Intermediate",
    "companies": [
      "Amazon",
      "Flipkart",
      "Microsoft"
    ],
    "tags": [
      "PATTERN",
      "IMPLEMENTATION",
      "PLACEMENT"
    ],
    "scenario": "A live chat streaming engine monitors incoming user messages character-by-character. At each character arrival, report the first non-repeating character observed in the stream so far. If all observed characters are currently repeated, print '#'.",
    "problemStatement": "Given a character stream of length N, for every character arrival, output the first non-repeating character in the stream so far (or '#' if none).",
    "inputFormat": "First line: N.\\nSecond line: string of N lowercase characters.",
    "outputFormat": "Print a string of length N containing the running first non-repeating characters.",
    "constraints": [
      "1 <= N <= 200000",
      "Lowercase English letters"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <queue>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: First non-repeating character in stream.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <queue>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    string s; cin >> s;\n\n    vector<int> freq(26, 0);\n    queue<char> qu;\n    string res = \"\";\n\n    for (char c : s) {\n        freq[c - 'a']++;\n        qu.push(c);\n\n        while (!qu.empty() && freq[qu.front() - 'a'] > 1) {\n            qu.pop();\n        }\n\n        if (qu.empty()) res += '#';\n        else res += qu.front();\n    }\n\n    cout << res << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary (queue contains at most 26 unique characters)",
    "hints": [
      "Queue stores characters in arrival order. Pop front elements whose frequency > 1."
    ],
    "commonMisconceptions": [
      "Scanning the entire prefix string on every character (O(N^2))."
    ],
    "testCases": [
      {
        "input": "4\naabc",
        "expectedOutput": "a#bb",
        "isPublic": true
      },
      {
        "input": "6\nzzzzzz",
        "expectedOutput": "z#####",
        "isPublic": true
      },
      {
        "input": "aab",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Monotonic FIFO Clean-Up with Frequency Map.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "abc",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Monotonic FIFO Clean-Up with Frequency Map.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "zz",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Monotonic FIFO Clean-Up with Frequency Map.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "streaming-queue-frequency-purge",
    "conceptMapNodeId": "que-simulation",
    "recommendedNextId": "QUE-006"
  },
  {
    "id": "QUE-006",
    "slug": "browser-forward-back-deque",
    "title": "Browser Navigation Engine: Design a Double-Ended Queue (Deque)",
    "topic": "Queues & Deques",
    "subtopic": "Deque Operations",
    "pattern": "Circular Bi-Directional Buffer",
    "difficulty": "Intermediate",
    "companies": [
      "Microsoft",
      "Google",
      "Apple"
    ],
    "tags": [
      "IMPLEMENTATION",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A web browser tab maintains navigation history using a double-ended queue (deque). URLs can be appended or popped from both the forward and backward ends with O(1) complexity.",
    "problemStatement": "Implement a circular Deque with capacity C supporting: pushFront, pushRear, popFront, popRear, getFront, getRear, isEmpty, isFull.",
    "inputFormat": "First line: capacity C and number of queries Q.\\nNext Q lines: operations.",
    "outputFormat": "Print the output of each pop, get, or state query on a new line.",
    "constraints": [
      "1 <= C <= 100000",
      "1 <= Q <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Implement circular Deque.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int c, q;\n    if (!(cin >> c >> q)) return 0;\n\n    vector<long long> deque(c);\n    int front = 0, rear = 0, count = 0;\n\n    while (q--) {\n        string op; cin >> op;\n        if (op == \"pushFront\") {\n            long long x; cin >> x;\n            if (count == c) cout << \"OVERFLOW\\\\n\";\n            else {\n                front = (front - 1 + c) % c;\n                deque[front] = x;\n                count++;\n                cout << \"OK\\\\n\";\n            }\n        } else if (op == \"pushRear\") {\n            long long x; cin >> x;\n            if (count == c) cout << \"OVERFLOW\\\\n\";\n            else {\n                deque[rear] = x;\n                rear = (rear + 1) % c;\n                count++;\n                cout << \"OK\\\\n\";\n            }\n        } else if (op == \"popFront\") {\n            if (count == 0) cout << \"UNDERFLOW\\\\n\";\n            else {\n                cout << deque[front] << \"\\\\n\";\n                front = (front + 1) % c;\n                count--;\n            }\n        } else if (op == \"popRear\") {\n            if (count == 0) cout << \"UNDERFLOW\\\\n\";\n            else {\n                rear = (rear - 1 + c) % c;\n                cout << deque[rear] << \"\\\\n\";\n                count--;\n            }\n        } else if (op == \"getFront\") {\n            if (count == 0) cout << \"EMPTY\\\\n\";\n            else cout << deque[front] << \"\\\\n\";\n        } else if (op == \"getRear\") {\n            if (count == 0) cout << \"EMPTY\\\\n\";\n            else cout << deque[(rear - 1 + c) % c] << \"\\\\n\";\n        }\n    }\n    return 0;\n}",
    "timeComplexity": "O(1) for all operations",
    "spaceComplexity": "O(C)",
    "hints": [
      "front = (front - 1 + C) % C handles wrapping backwards around 0."
    ],
    "commonMisconceptions": [
      "Modulo of negative numbers in C++ ((-1) % C is -1, not C - 1; always add C first)."
    ],
    "testCases": [
      {
        "input": "3 6\npushRear 1\npushRear 2\npushFront 3\ngetRear\npopFront\ngetFront",
        "expectedOutput": "OK\nOK\nOK\n2\n3\n1",
        "isPublic": true
      },
      {
        "input": "3 2\n5 10 15",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Circular Bi-Directional Buffer.",
        "isPublic": true,
        "isEdgeCase": true
      },
      {
        "input": "2 1\n10 20",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Circular Bi-Directional Buffer.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4 3\n1 2 3 4",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Circular Bi-Directional Buffer.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "bi-directional-circular-deque",
    "conceptMapNodeId": "que-deque",
    "recommendedNextId": "QUE-007"
  },
  {
    "id": "QUE-007",
    "slug": "distributed-binary-sequence-bfs",
    "title": "IP Subnet Mask Generator: Generate Binary Numbers 1 to N Using BFS",
    "topic": "Queues & Deques",
    "subtopic": "Queue Simulation",
    "pattern": "BFS Level-Order Expansion",
    "difficulty": "Intermediate",
    "companies": [
      "Infosys",
      "Cognizant",
      "Wipro"
    ],
    "tags": [
      "CONCEPT",
      "PATTERN",
      "PLACEMENT"
    ],
    "scenario": "A cloud network controller generates sequential binary bitmasks for virtual subnet allocation. By enqueuing '0' and '1' appendages onto previous binary strings, generate all binary representations from 1 to N in lexicographical breadth-first order.",
    "problemStatement": "Given integer N, generate and print all binary numbers from 1 to N using a BFS queue.",
    "inputFormat": "A single line containing integer N.",
    "outputFormat": "Print the N binary strings separated by spaces.",
    "constraints": [
      "1 <= N <= 200000"
    ],
    "starterCode": "#include <iostream>\n#include <string>\n#include <queue>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Generate binary numbers 1 to N with BFS queue.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <string>\n#include <queue>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n\n    queue<string> qu;\n    qu.push(\"1\");\n\n    for (int i = 1; i <= n; i++) {\n        string curr = qu.front();\n        qu.pop();\n\n        if (i > 1) cout << \" \";\n        cout << curr;\n\n        qu.push(curr + \"0\");\n        qu.push(curr + \"1\");\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "hints": [
      "Start with '1'. For each popped string S, push S + '0' and S + '1'."
    ],
    "commonMisconceptions": [
      "Converting numbers using division/modulo bit-by-bit (takes O(N log N) instead of O(N) BFS)."
    ],
    "testCases": [
      {
        "input": "5",
        "expectedOutput": "1 10 11 100 101",
        "isPublic": true
      },
      {
        "input": "2",
        "expectedOutput": "1 10",
        "isPublic": true
      },
      {
        "input": "3\n5\n1 2 3 4 5\n2",
        "expectedOutput": "1 10 11",
        "explanation": "Hidden evaluation edge case for BFS Level-Order Expansion.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n3\n10 20 30\n1",
        "expectedOutput": "1 10",
        "explanation": "Hidden evaluation edge case for BFS Level-Order Expansion.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n1\n42\n1",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for BFS Level-Order Expansion.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "bfs-binary-tree-queue",
    "conceptMapNodeId": "que-simulation",
    "recommendedNextId": "QUE-008"
  },
  {
    "id": "QUE-008",
    "slug": "high-frequency-telemetry-sliding-max",
    "title": "HFT Sensor Peak Monitor: Sliding Window Maximum (Monotonic Deque)",
    "topic": "Queues & Deques",
    "subtopic": "Sliding-Window Maximum",
    "pattern": "Monotonic Decreasing Deque in O(N)",
    "difficulty": "Advanced",
    "companies": [
      "Amazon",
      "Google",
      "Citadel"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A high-frequency trading risk engine monitors real-time telemetry spikes across sliding time window of K seconds. For every window position, report the maximum value observed in strictly O(N) overall time.",
    "problemStatement": "Given an array of N integers and window size K, return the maximum element in each sliding window of size K as it moves from left to right.",
    "inputFormat": "First line: N K.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the maximum for each window position separated by spaces.",
    "constraints": [
      "1 <= K <= N <= 200000",
      "-10^9 <= A[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <deque>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Sliding window maximum in O(N) using monotonic deque.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <deque>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    deque<int> dq; // stores indices\n    vector<long long> ans;\n\n    for (int i = 0; i < n; i++) {\n        // Remove indices outside current window\n        if (!dq.empty() && dq.front() <= i - k) {\n            dq.pop_front();\n        }\n\n        // Maintain monotonic decreasing order of values\n        while (!dq.empty() && a[dq.back()] <= a[i]) {\n            dq.pop_back();\n        }\n        dq.push_back(i);\n\n        if (i >= k - 1) {\n            ans.push_back(a[dq.front()]);\n        }\n    }\n\n    for (int i = 0; i < (int)ans.size(); i++) {\n        if (i) cout << \" \";\n        cout << ans[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N) (each index is pushed and popped at most once)",
    "spaceComplexity": "O(K)",
    "hints": [
      "Deque stores indices of useful elements in decreasing value order. Front is always the current window max."
    ],
    "commonMisconceptions": [
      "Using std::multiset or heap which takes O(N log K) time."
    ],
    "testCases": [
      {
        "input": "8 3\n1 3 -1 -3 5 3 6 7",
        "expectedOutput": "3 3 5 5 6 7",
        "isPublic": true
      },
      {
        "input": "1 1\n9",
        "expectedOutput": "9",
        "isPublic": true
      },
      {
        "input": "4\n1 2 3 4\n1 2 3 4",
        "expectedOutput": "2 3 4 1",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Deque in O(N).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n1 2 3\n3 2 1",
        "expectedOutput": "2 3 3",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Deque in O(N).",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "2\n10 20\n20 10",
        "expectedOutput": "",
        "explanation": "Hidden evaluation edge case for Monotonic Decreasing Deque in O(N).",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "monotonic-deque-sliding-window",
    "conceptMapNodeId": "que-deque",
    "recommendedNextId": "QUE-009"
  },
  {
    "id": "QUE-009",
    "slug": "delivery-drone-gas-station-circuit",
    "title": "Autonomous Drone Fleet: Gas Station Tour Circuit Feasibility",
    "topic": "Queues & Deques",
    "subtopic": "Queue Simulation",
    "pattern": "Circular Greedy Subarray Invariant",
    "difficulty": "Advanced",
    "companies": [
      "Amazon Logistics",
      "Uber",
      "Delivery Hero"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "An autonomous delivery drone travels in a circular route through N charging stations. Station i provides gas[i] units of charge, and traveling to the next station costs cost[i]. Find the unique starting station index that allows the drone to complete the entire circular tour without running out of power.",
    "problemStatement": "Given arrays gas and cost of size N, return the starting station's 0-based index if you can travel around the circuit once clockwise, otherwise return -1.",
    "inputFormat": "First line: N.\\nSecond line: N integers representing gas.\\nThird line: N integers representing cost.",
    "outputFormat": "Print the 0-based starting station index, or -1.",
    "constraints": [
      "1 <= N <= 200000",
      "0 <= gas[i], cost[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: Gas station circular tour in O(N).\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> gas(n), cost(n);\n    for (int i = 0; i < n; i++) cin >> gas[i];\n    for (int i = 0; i < n; i++) cin >> cost[i];\n\n    long long totalTank = 0, currTank = 0;\n    int startStation = 0;\n\n    for (int i = 0; i < n; i++) {\n        long long diff = gas[i] - cost[i];\n        totalTank += diff;\n        currTank += diff;\n        if (currTank < 0) {\n            startStation = i + 1;\n            currTank = 0;\n        }\n    }\n\n    cout << (totalTank >= 0 ? startStation : -1) << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) auxiliary",
    "hints": [
      "If total gas >= total cost, a solution is guaranteed. Reset start station whenever currTank drops below 0."
    ],
    "commonMisconceptions": [
      "Simulating circular tour from every possible start point in O(N^2)."
    ],
    "testCases": [
      {
        "input": "5\n1 2 3 4 5\n3 4 5 1 2",
        "expectedOutput": "3",
        "explanation": "Starting at index 3 (gas 4, cost 1) completes the tour.",
        "isPublic": true
      },
      {
        "input": "3\n2 3 4\n3 4 3",
        "expectedOutput": "-1",
        "isPublic": true
      },
      {
        "input": "2\n1 2\n2 1",
        "expectedOutput": "1",
        "explanation": "Hidden evaluation edge case for Circular Greedy Subarray Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "3\n2 3 4\n3 4 3",
        "expectedOutput": "-1",
        "explanation": "Hidden evaluation edge case for Circular Greedy Subarray Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "1\n5\n4",
        "expectedOutput": "0",
        "explanation": "Hidden evaluation edge case for Circular Greedy Subarray Invariant.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "circular-fuel-accumulator",
    "conceptMapNodeId": "que-simulation",
    "recommendedNextId": "QUE-010"
  },
  {
    "id": "QUE-010",
    "slug": "financial-stream-first-negative-window",
    "title": "Risk Sentinel: First Negative Integer in Every Window of Size K",
    "topic": "Queues & Deques",
    "subtopic": "Sliding-Window Maximum",
    "pattern": "FIFO Negative Index Tracking Queue",
    "difficulty": "Advanced",
    "companies": [
      "Morgan Stanley",
      "Goldman Sachs",
      "DE Shaw"
    ],
    "tags": [
      "PATTERN",
      "OPTIMIZATION",
      "PLACEMENT"
    ],
    "scenario": "A financial risk sentinel scans incoming credit default swap spreads in sliding windows of size K. For each window, output the first negative spread observed (indicating an inverted yield risk alert). If a window contains no negative numbers, output 0.",
    "problemStatement": "Given an array of N integers and window size K, find the first negative integer for each and every contiguous window of size K. If none, output 0.",
    "inputFormat": "First line: N K.\\nSecond line: N space-separated integers.",
    "outputFormat": "Print the first negative number for each window separated by spaces.",
    "constraints": [
      "1 <= K <= N <= 200000",
      "-10^9 <= A[i] <= 10^9"
    ],
    "starterCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // TODO: First negative in window of size K.\n    return 0;\n}",
    "referenceSolution": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    queue<int> negIndices;\n    vector<long long> ans;\n\n    for (int i = 0; i < n; i++) {\n        if (a[i] < 0) negIndices.push(i);\n\n        // Remove out of window indices\n        while (!negIndices.empty() && negIndices.front() <= i - k) {\n            negIndices.pop();\n        }\n\n        if (i >= k - 1) {\n            if (negIndices.empty()) ans.push_back(0);\n            else ans.push_back(a[negIndices.front()]);\n        }\n    }\n\n    for (int i = 0; i < (int)ans.size(); i++) {\n        if (i) cout << \" \";\n        cout << ans[i];\n    }\n    cout << \"\\\\n\";\n    return 0;\n}",
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(K)",
    "hints": [
      "Store indices of negative numbers in a FIFO queue. The front element is always the first negative in current window."
    ],
    "commonMisconceptions": [
      "Scanning the K-window from left to right on every step in O(N*K)."
    ],
    "testCases": [
      {
        "input": "8 3\n12 -1 -7 8 -15 30 16 28",
        "expectedOutput": "-1 -1 -7 -15 -15 0",
        "isPublic": true
      },
      {
        "input": "5 2\n-8 2 3 -6 10",
        "expectedOutput": "-8 0 -6 -6",
        "isPublic": true
      },
      {
        "input": "4 2\n-1 -2 -3 -4",
        "expectedOutput": "-1 -2 -3",
        "explanation": "Hidden evaluation edge case for FIFO Negative Index Tracking Queue.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "4 2\n1 2 3 4",
        "expectedOutput": "0 0 0",
        "explanation": "Hidden evaluation edge case for FIFO Negative Index Tracking Queue.",
        "isPublic": false,
        "isEdgeCase": true
      },
      {
        "input": "5 3\n0 -5 2 -1 3",
        "expectedOutput": "-5 -5 -1",
        "explanation": "Hidden evaluation edge case for FIFO Negative Index Tracking Queue.",
        "isPublic": false,
        "isEdgeCase": true
      }
    ],
    "visualizationProfile": "negative-fifo-sliding-window",
    "conceptMapNodeId": "que-deque",
    "recommendedNextId": "ARR-001"
  }
];

export const getProblemById = (id: string): PlacementProblem | undefined => {
  return PLACEMENT_QUESTION_BANK.find(p => p.id === id);
};

export const getProblemsByTopic = (topic: ProblemTopic): PlacementProblem[] => {
  return PLACEMENT_QUESTION_BANK.filter(p => p.topic === topic);
};

export const getProblemsByDifficulty = (difficulty: DifficultyLevel): PlacementProblem[] => {
  return PLACEMENT_QUESTION_BANK.filter(p => p.difficulty === difficulty);
};

export const getProblemsByCompany = (company: string): PlacementProblem[] => {
  return PLACEMENT_QUESTION_BANK.filter(p => p.companies.some(c => c.toLowerCase().includes(company.toLowerCase())));
};
