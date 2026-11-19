-- =========================================================================
-- TraceON: 60 Master Placement Problems Complete Migration (DDL + SEED)
-- Safe & Self-Contained: Automatically creates tables if not present
-- Strictly Separates Public Specifications from Protected Hidden Tests & Solutions
-- =========================================================================

BEGIN;

-- =========================================================================
-- TraceON: DDL Schema Migration (Relations, Indexes, RLS Policies)
-- Guaranteed Idempotent (CREATE TABLE IF NOT EXISTS)
-- =========================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Main Coding Problems Table
CREATE TABLE IF NOT EXISTS public.coding_problems (
    id text primary key,
    slug text not null unique,
    title text not null,
    topic text not null,
    subtopic text,
    difficulty_level text not null
        check (difficulty_level in ('beginner', 'intermediate', 'advanced', 'expert')),
    learning_stage text not null
        check (learning_stage in ('learn', 'practice', 'master')),
    pattern_tags text[] not null default '{}',
    learning_objective text not null,
    prerequisites text[] not null default '{}',
    problem_statement text not null,
    input_format text not null,
    output_format text not null,
    constraints jsonb not null default '[]',
    starter_code text not null,
    visualization_profile jsonb not null default '{}',
    source_audit jsonb not null default '{}',
    validation_status text not null default 'draft',
    published boolean not null default false,
    version integer not null default 1,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- 2. Problem Examples Table
CREATE TABLE IF NOT EXISTS public.problem_examples (
    id uuid primary key default gen_random_uuid(),
    problem_id text not null references public.coding_problems(id) on delete cascade,
    example_order integer not null,
    input_text text not null,
    expected_output text not null,
    explanation text,
    unique(problem_id, example_order)
);

-- 3. Problem Progressive Hints Table
CREATE TABLE IF NOT EXISTS public.problem_hints (
    id uuid primary key default gen_random_uuid(),
    problem_id text not null references public.coding_problems(id) on delete cascade,
    hint_order integer not null,
    content text not null,
    unique(problem_id, hint_order)
);

-- 4. Protected Reference Solution & Editorial Table
CREATE TABLE IF NOT EXISTS public.problem_solutions (
    problem_id text primary key references public.coding_problems(id) on delete cascade,
    language text not null default 'cpp17',
    reference_code text not null,
    editorial jsonb not null,
    time_complexity text not null,
    space_complexity text not null
);

-- 5. Protected Test Cases Table (Public & Hidden)
CREATE TABLE IF NOT EXISTS public.problem_test_cases (
    id text primary key,
    problem_id text not null references public.coding_problems(id) on delete cascade,
    input_text text not null,
    expected_output text not null,
    visibility text not null check (visibility in ('public', 'hidden')),
    test_order integer not null
);

-- 6. Student Submissions Table
CREATE TABLE IF NOT EXISTS public.coding_submissions (
    id uuid primary key default gen_random_uuid(),
    student_id text not null,
    problem_id text not null references public.coding_problems(id) on delete cascade,
    language text not null default 'cpp17',
    submitted_code text not null,
    status text not null check (status in ('accepted', 'wrong_answer', 'time_limit_exceeded', 'compilation_error', 'runtime_error')),
    tests_passed integer not null default 0,
    tests_total integer not null default 0,
    execution_time_ms integer default 0,
    memory_used_kb integer default 0,
    code_quality_score integer default 0,
    is_optimal boolean default false,
    created_at timestamptz not null default now()
);

-- 7. Student Problem Progress Tracking Table
CREATE TABLE IF NOT EXISTS public.student_problem_progress (
    student_id text not null,
    problem_id text not null references public.coding_problems(id) on delete cascade,
    status text not null check (status in ('unattempted', 'attempted', 'solved')),
    attempts_count integer not null default 0,
    best_time_complexity text,
    best_space_complexity text,
    solved_at timestamptz,
    last_attempted_at timestamptz not null default now(),
    primary key (student_id, problem_id)
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_problems_topic_level on public.coding_problems(topic, difficulty_level);
CREATE INDEX IF NOT EXISTS idx_problems_published on public.coding_problems(published, topic);
CREATE INDEX IF NOT EXISTS idx_submissions_student_problem on public.coding_submissions(student_id, problem_id);
CREATE INDEX IF NOT EXISTS idx_progress_student on public.student_problem_progress(student_id, status);

-- Row Level Security (RLS)
ALTER TABLE public.coding_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problem_examples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problem_hints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problem_solutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problem_test_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coding_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_problem_progress ENABLE ROW LEVEL SECURITY;

-- Idempotent RLS Policies
DROP POLICY IF EXISTS "Allow read published problems" ON public.coding_problems;
CREATE POLICY "Allow read published problems"
ON public.coding_problems FOR SELECT TO public, authenticated
USING (published = true);

DROP POLICY IF EXISTS "Allow read published problem examples" ON public.problem_examples;
CREATE POLICY "Allow read published problem examples"
ON public.problem_examples FOR SELECT TO public, authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.coding_problems p
        WHERE p.id = problem_id AND p.published = true
    )
);

DROP POLICY IF EXISTS "Allow read published problem hints" ON public.problem_hints;
CREATE POLICY "Allow read published problem hints"
ON public.problem_hints FOR SELECT TO public, authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.coding_problems p
        WHERE p.id = problem_id AND p.published = true
    )
);

DROP POLICY IF EXISTS "Allow students to view public test cases only" ON public.problem_test_cases;
CREATE POLICY "Allow students to view public test cases only"
ON public.problem_test_cases FOR SELECT TO public, authenticated
USING (visibility = 'public');

DROP POLICY IF EXISTS "Allow students to view own submissions" ON public.coding_submissions;
CREATE POLICY "Allow students to view own submissions"
ON public.coding_submissions FOR SELECT TO public, authenticated
USING (true);

DROP POLICY IF EXISTS "Allow students to insert submissions" ON public.coding_submissions;
CREATE POLICY "Allow students to insert submissions"
ON public.coding_submissions FOR INSERT TO public, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Allow students to view own progress" ON public.student_problem_progress;
CREATE POLICY "Allow students to view own progress"
ON public.student_problem_progress FOR SELECT TO public, authenticated
USING (true);

DROP POLICY IF EXISTS "Allow students to upsert own progress" ON public.student_problem_progress;
CREATE POLICY "Allow students to upsert own progress"
ON public.student_problem_progress FOR INSERT TO public, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Allow students to update own progress" ON public.student_problem_progress;
CREATE POLICY "Allow students to update own progress"
ON public.student_problem_progress FOR UPDATE TO public, authenticated
USING (true);


-- -------------------------------------------------------------------------
-- SEED DATA: 60 MASTER PLACEMENT PROBLEMS & 292 TEST CASES
-- -------------------------------------------------------------------------
-- -------------------------------------------------------------------------
-- Problem: ARR-001 - Sensor Telemetry Boundary: Extreme Value Calibration
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-001', 'min-max-sensor-telemetry', 'Sensor Telemetry Boundary: Extreme Value Calibration', 'Arrays', 'Array Traversal', 'beginner', 'learn',
    ARRAY['Single-Pass Traversal & Running Extremes', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Single-Pass Traversal & Running Extremes for placement interviews at TCS Digital, Infosys, Wipro, Cognizant.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
You are developing a telemetry firmware component for an industrial IoT temperature monitor. Every second, temperature readings in milli-Kelvin are logged into a fixed buffer. Before the diagnostics pipeline executes, you must identify the minimum and maximum temperatures observed during the recording window without modifying or reordering the streaming buffer.

### Problem Statement
Given an array of N integers representing telemetry readings, find and output the minimum and maximum values in a single sequential pass. You must not sort or modify the original array.', 'First line contains an integer N (number of elements).\nSecond line contains N space-separated integers representing the array elements.', 'Print two space-separated integers: the minimum value followed by the maximum value.', '["1 <= N <= 200000","-10^9 <= A[i] <= 10^9","O(N) Time complexity required","O(1) Auxiliary space required"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<long long> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    // TODO: Find minimum and maximum in single pass without sorting.

    return 0;
}', '{"profile":"linear-scan-two-pointers","conceptMapNode":"arr-traversal"}'::jsonb, '{"companies":["TCS Digital","Infosys","Wipro","Cognizant"],"recommendedNextId":"ARR-002"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-001';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-001', 1, 'Initialize both minVal and maxVal to arr[0], never to zero (which fails if all readings are negative).');
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-001', 2, 'Iterate through the array starting from index 1 and compare each element independently against both running extremes.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-001', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<long long> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    long long minVal = arr[0];
    long long maxVal = arr[0];

    for (int i = 1; i < n; i++) {
        if (arr[i] < minVal) minVal = arr[i];
        if (arr[i] > maxVal) maxVal = arr[i];
    }

    cout << minVal << " " << maxVal << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Single-Pass Traversal & Running Extremes.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Initializing min/max to 0 instead of arr[0] (fails when all inputs are negative or large positives).","Calling sort() which takes O(N log N) time and violates the single pass requirement."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-001';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-1', 'ARR-001', '5\n10 4 8 -2 15', '-2 15', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-2', 'ARR-001', '1\n42', '42 42', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-3', 'ARR-001', '4\n-10 -20 -30 -40', '-40 -10', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-4', 'ARR-001', '5\n7 7 7 7 7', '7 7', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-5', 'ARR-001', '2\n1000000000 -1000000000', '-1000000000 1000000000', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-6', 'ARR-001', '3
-50 -10 -90', '-90 -10\n', 'hidden', 6
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-001-TC-7', 'ARR-001', '6
100 100 100 100 100 100', '100 100\n', 'hidden', 7
);

-- -------------------------------------------------------------------------
-- Problem: ARR-002 - Audio Stream Buffer Inversion: In-Place Reversal
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-002', 'in-place-audio-reversal', 'Audio Stream Buffer Inversion: In-Place Reversal', 'Arrays', 'Two Pointers', 'beginner', 'learn',
    ARRAY['Opposite-Direction Two Pointers', 'CONCEPT', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Opposite-Direction Two Pointers for placement interviews at Amazon, Cisco, Qualcomm.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An embedded digital signal processor receives an incoming audio frame. To implement a reverse audio reverb effect on a DSP chip with strictly constrained RAM, the audio sample buffer must be reversed in-place without allocating a second buffer.

### Problem Statement
Given an array of N integers representing audio samples, reverse the array in-place using two converging pointers. The first element becomes the last, and so on. No secondary array allocation is permitted.', 'First line contains N.\nSecond line contains N space-separated integers.', 'Print the reversed array on a single line separated by single spaces.', '["1 <= N <= 200000","-10^9 <= A[i] <= 10^9","O(N) Time complexity","O(1) Auxiliary space"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<long long> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];

    // TODO: Reverse the array in-place using two pointers.

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << arr[i];
    }
    cout << "\\n";
    return 0;
}', '{"profile":"two-pointers-in-place-swap","conceptMapNode":"arr-two-pointers"}'::jsonb, '{"companies":["Amazon","Cisco","Qualcomm"],"recommendedNextId":"ARR-003"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-002';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-002', 1, 'Place pointer left at index 0 and right at index n - 1.');
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-002', 2, 'Swap arr[left] with arr[right], then advance left and decrement right until they cross.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-002', 'cpp17', '#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<long long> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];

    int left = 0, right = n - 1;
    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << arr[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Opposite-Direction Two Pointers.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Using left <= right (unnecessarily swapping the center element with itself on odd length).","Allocating an auxiliary vector which violates the O(1) space invariant."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-002';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-002-TC-1', 'ARR-002', '5\n1 2 3 4 5', '5 4 3 2 1', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-002-TC-2', 'ARR-002', '4\n10 20 30 40', '40 30 20 10', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-002-TC-3', 'ARR-002', '1\n99', '99', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-002-TC-4', 'ARR-002', '2\n-5 5', '5 -5', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-002-TC-5', 'ARR-002', '1
999', '999\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-002-TC-6', 'ARR-002', '6
-10 20 -30 40 -50 60', '60 -50 40 -30 20 -10\n', 'hidden', 6
);

-- -------------------------------------------------------------------------
-- Problem: ARR-003 - Audit Log Integrity: Check Sorted Invariant
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-003', 'verify-chronological-audit-log', 'Audit Log Integrity: Check Sorted Invariant', 'Arrays', 'Adjacent Traversal', 'beginner', 'learn',
    ARRAY['Pairwise Invariant Checking', 'CONCEPT', 'IMPLEMENTATION', 'DEBUGGING']::text[],
    'Master Pairwise Invariant Checking for placement interviews at Wipro, Accenture, Cognizant.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A financial security service ingests timestamped ledger entries. If clock drift or packet reordering causes any timestamp to appear before its predecessor, the ledger must immediately trigger a compliance alert. Determine whether the log timestamps are sorted in non-decreasing order.

### Problem Statement
Given an array of N integers, verify whether every element is less than or equal to its immediate successor. Output YES if sorted non-decreasingly, otherwise output NO.', 'First line contains N.\nSecond line contains N space-separated integers.', 'Print YES or NO.', '["1 <= N <= 200000","-10^9 <= A[i] <= 10^9","O(N) Time complexity","O(1) Space complexity"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // TODO: Verify if a[i] <= a[i+1] for all valid adjacent pairs.

    return 0;
}', '{"profile":"adjacent-comparison-stepper","conceptMapNode":"arr-traversal"}'::jsonb, '{"companies":["Wipro","Accenture","Cognizant"],"recommendedNextId":"ARR-004"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-003';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-003', 1, 'You do not need to compare every element against all others (O(N^2)). A single violation in adjacent elements arr[i] > arr[i+1] is sufficient.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-003', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long prev;
    cin >> prev;
    bool sorted = true;

    for (int i = 1; i < n; i++) {
        long long curr;
        cin >> curr;
        if (curr < prev) {
            sorted = false;
        }
        prev = curr;
    }

    cout << (sorted ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Pairwise Invariant Checking.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Using strictly less ''<'' and marking equal adjacent duplicates as unsorted.","Checking only first and last elements."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-003';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-1', 'ARR-003', '5\n1 2 2 4 9', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-2', 'ARR-003', '4\n1 3 2 4', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-3', 'ARR-003', '1\n100', 'YES', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-4', 'ARR-003', '3\n5 4 3', 'NO', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-5', 'ARR-003', '1
100', 'YES\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-6', 'ARR-003', '5
5 4 3 2 1', 'NO\n', 'hidden', 6
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-003-TC-7', 'ARR-003', '4
10 10 10 10', 'YES\n', 'hidden', 7
);

-- -------------------------------------------------------------------------
-- Problem: ARR-004 - Cloud Failover Election: Second Largest Distinct Latency
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-004', 'server-failover-latency', 'Cloud Failover Election: Second Largest Distinct Latency', 'Arrays', 'Running Accumulators', 'beginner', 'learn',
    ARRAY['Multi-Variable Tracking & Distinct Bounds', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Multi-Variable Tracking & Distinct Bounds for placement interviews at Microsoft, Cognizant, TCS Digital.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A cloud orchestrator monitors server cluster ping response times. If the primary server with the lowest ping (represented by the highest performance score) fails, the load balancer must instantly route traffic to the secondary standby node having the second highest distinct performance score.

### Problem Statement
Given an array of N integers, find the strictly second largest distinct value in the array. If no distinct second largest exists (e.g. all values identical or N < 2), print NONE.', 'First line contains N.\nSecond line contains N integers.', 'Print the second largest distinct integer or NONE.', '["1 <= N <= 200000","-10^9 <= A[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    // TODO: Track first and second distinct maximums in a single pass.

    return 0;
}', '{"profile":"running-max-two-registers","conceptMapNode":"arr-traversal"}'::jsonb, '{"companies":["Microsoft","Cognizant","TCS Digital"],"recommendedNextId":"ARR-005"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-004';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-004', 1, 'Maintain both first and second variables with valid boolean initialization flags.');
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-004', 2, 'If x > first: second becomes the old first, first becomes x. If x < first and x > second: update second.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-004', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long first = -1e18, second = -1e18;
    bool hasFirst = false, hasSecond = false;

    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (!hasFirst || x > first) {
            if (hasFirst) {
                second = first;
                hasSecond = true;
            }
            first = x;
            hasFirst = true;
        } else if (x < first && (!hasSecond || x > second)) {
            second = x;
            hasSecond = true;
        }
    }

    if (hasSecond) cout << second << "\\n";
    else cout << "NONE\\n";
    return 0;
}', '{"approach":"Optimal solution using Multi-Variable Tracking & Distinct Bounds.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Assuming second occurrence of duplicate maximum counts as second largest.","Initializing to 0 which breaks on negative arrays."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-004';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-004-TC-1', 'ARR-004', '5\n10 5 10 8 3', '8', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-004-TC-2', 'ARR-004', '4\n7 7 7 7', 'NONE', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-004-TC-3', 'ARR-004', '3\n-9 -2 -5', '-5', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-004-TC-4', 'ARR-004', '4
7 7 7 7', 'NONE\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-004-TC-5', 'ARR-004', '3
-10 -5 -2', '-5\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-005 - Warehouse Logistics: SKU Frequency Counter
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-005', 'warehouse-sku-frequency', 'Warehouse Logistics: SKU Frequency Counter', 'Arrays', 'Linear Search', 'beginner', 'learn',
    ARRAY['Target Equality Counting', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Target Equality Counting for placement interviews at Walmart, Target, Amazon.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A fulfillment warehouse packing station scans product barcodes on a conveyor. Given a stream of scanned SKU IDs and a target promotional SKU X, calculate the total quantity of the promotional item in the shipment.

### Problem Statement
Given an array of N integers and a target integer X, count the exact number of occurrences of X in the array. If not found, print 0.', 'First line: N.\nSecond line: N space-separated integers.\nThird line: target integer X.', 'Print the total count of target X.', '["1 <= N <= 200000","-10^9 <= A[i], X <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    long long target;
    cin >> target;

    // TODO: Count occurrences of target.

    return 0;
}', '{"profile":"linear-scan-accumulator","conceptMapNode":"arr-traversal"}'::jsonb, '{"companies":["Walmart","Target","Amazon"],"recommendedNextId":"ARR-006"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-005';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-005', 1, 'Traverse each element and increment count when a[i] == target.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-005', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    long long target;
    cin >> target;

    long long count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == target) count++;
    }

    cout << count << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Target Equality Counting.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Prematurely stopping after the first occurrence."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-005';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-005-TC-1', 'ARR-005', '6\n1 2 1 3 1 4\n1', '3', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-005-TC-2', 'ARR-005', '4\n5 6 7 8\n10', '0', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-005-TC-3', 'ARR-005', '5
10 20 30 40 50
99', '0\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-005-TC-4', 'ARR-005', '4
7 7 7 7
7', '4\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: ARR-006 - Logistics Sorter: Move Zeroes to End Preserving Order
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-006', 'defragment-zero-weight-freight', 'Logistics Sorter: Move Zeroes to End Preserving Order', 'Arrays', 'In-Place Compaction', 'beginner', 'learn',
    ARRAY['Two-Pointers Read/Write Compaction', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Two-Pointers Read/Write Compaction for placement interviews at Amazon, Flipkart, Infosys.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A container sorting facility logs package weights. Inactive placeholders marked with 0 weight must be shifted to the rear of the conveyor belt, while active cargo packages must strictly preserve their original arrival sequence.

### Problem Statement
Given an array of N integers, move all 0s to the end of the array while maintaining the relative order of non-zero elements in-place. Do not allocate extra array space.', 'First line: N.\nSecond line: N space-separated integers.', 'Print the modified array.', '["1 <= N <= 200000","-10^9 <= A[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // TODO: Move all 0s to the end preserving non-zero order in-place.

    return 0;
}', '{"profile":"read-write-compact-pointers","conceptMapNode":"arr-two-pointers"}'::jsonb, '{"companies":["Amazon","Flipkart","Infosys"],"recommendedNextId":"ARR-007"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-006';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-006', 1, 'Use a read pointer and a write pointer.');
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-006', 2, 'Copy non-zeroes to writeIdx, then zero-fill the tail.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-006', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    int writeIdx = 0;
    for (int readIdx = 0; readIdx < n; readIdx++) {
        if (a[readIdx] != 0) {
            a[writeIdx] = a[readIdx];
            writeIdx++;
        }
    }
    while (writeIdx < n) {
        a[writeIdx] = 0;
        writeIdx++;
    }

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Two-Pointers Read/Write Compaction.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Swapping that scrambles relative order."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-006';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-006-TC-1', 'ARR-006', '5\n0 1 0 3 12', '1 3 12 0 0', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-006-TC-2', 'ARR-006', '3\n0 0 0', '0 0 0', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-006-TC-3', 'ARR-006', '5
0 0 0 0 0', '0 0 0 0 0\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-006-TC-4', 'ARR-006', '4
1 2 3 4', '1 2 3 4\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-006-TC-5', 'ARR-006', '5
0 0 1 0 2', '1 2 0 0 0\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-007 - FinTech Stream Processing: Deduplicate Sorted IDs In-Place
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-007', 'deduplicate-customer-stream', 'FinTech Stream Processing: Deduplicate Sorted IDs In-Place', 'Arrays', 'In-Place Modification', 'intermediate', 'practice',
    ARRAY['Fast-Slow Unique Boundary Pointer', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Fast-Slow Unique Boundary Pointer for placement interviews at Goldman Sachs, Visa, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A payment gateway ingests a pre-sorted batch of customer transaction IDs containing duplicate retry attempts. The engine must compact the stream in-place so each transaction ID appears exactly once in the prefix, reporting count K.

### Problem Statement
Given a sorted array of N integers, remove duplicates in-place such that each unique element appears once. Return K, followed by the first K elements.', 'First line: N.\nSecond line: N sorted integers.', 'First line: K.\nSecond line: the first K distinct integers separated by spaces.', '["1 <= N <= 200000","A[i] <= A[i+1]"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // TODO: Deduplicate sorted array in-place.
    return 0;
}', '{"profile":"unique-boundary-stepper","conceptMapNode":"arr-two-pointers"}'::jsonb, '{"companies":["Goldman Sachs","Visa","Microsoft"],"recommendedNextId":"ARR-008"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-007';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-007', 1, 'Since array is sorted, duplicates are consecutive. Compare a[i] against a[k-1].');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-007', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    int k = 0;
    for (int i = 0; i < n; i++) {
        if (k == 0 || a[i] != a[k - 1]) {
            a[k] = a[i];
            k++;
        }
    }

    cout << k << "\\n";
    for (int i = 0; i < k; i++) {
        if (i) cout << " ";
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Fast-Slow Unique Boundary Pointer.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Allocating a new hash set instead of utilizing sorted property in-place."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-007';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-007-TC-1', 'ARR-007', '6\n1 1 2 2 2 3', '3\n1 2 3', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-007-TC-2', 'ARR-007', '1\n5', '1\n5', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-007-TC-3', 'ARR-007', '1
5', '1\n5\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-007-TC-4', 'ARR-007', '5
10 10 10 10 10', '1\n10\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-007-TC-5', 'ARR-007', '5
1 2 3 4 5', '5\n1 2 3 4 5\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-008 - CPU Ring Buffer: Cyclic Array Right Rotation by K
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-008', 'cyclic-cache-buffer-rotation', 'CPU Ring Buffer: Cyclic Array Right Rotation by K', 'Arrays', 'Array Rotation', 'intermediate', 'practice',
    ARRAY['3-Step Array Reversal Algorithm', 'IMPLEMENTATION', 'PATTERN', 'OPTIMIZATION']::text[],
    'Master 3-Step Array Reversal Algorithm for placement interviews at Adobe, Samsung, Amazon.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A hardware driver manages a CPU instruction pipeline cache. To align execution slots after a branch prediction miss, the instruction words must be cyclically rotated right by K positions in-place.

### Problem Statement
Rotate an array of N integers to the right by K positions in-place with O(1) extra space.', 'First line: N.\nSecond line: N space-separated integers.\nThird line: non-negative integer K.', 'Print the rotated array on a single line.', '["1 <= N <= 200000","0 <= K <= 10^18"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long k;
    cin >> k;

    // TODO: Rotate array right by k in-place using O(1) space.
    return 0;
}', '{"profile":"three-segment-reversal","conceptMapNode":"arr-two-pointers"}'::jsonb, '{"companies":["Adobe","Samsung","Amazon"],"recommendedNextId":"ARR-009"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-008';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-008', 1, 'k % n prevents redundant complete rotations.');
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-008', 2, 'Reverse whole array, reverse first k, reverse remaining n-k.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-008', 'cpp17', '#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long k;
    cin >> k;

    int shift = static_cast<int>(k % n);
    reverse(a.begin(), a.end());
    reverse(a.begin(), a.begin() + shift);
    reverse(a.begin() + shift, a.end());

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using 3-Step Array Reversal Algorithm.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Rotating one by one in O(N*K) time, causing TLE."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-008';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-008-TC-1', 'ARR-008', '5\n1 2 3 4 5\n2', '4 5 1 2 3', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-008-TC-2', 'ARR-008', '4\n1 2 3 4\n0', '1 2 3 4', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-008-TC-3', 'ARR-008', '5
1 2 3 4 5
0', '1 2 3 4 5\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-008-TC-4', 'ARR-008', '5
1 2 3 4 5
5', '1 2 3 4 5\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-008-TC-5', 'ARR-008', '4
10 20 30 40
6', '30 40 10 20\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-009 - BigData Pipeline: Merge Two Sorted Telemetry Feeds
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-009', 'merge-distributed-sensor-feeds', 'BigData Pipeline: Merge Two Sorted Telemetry Feeds', 'Arrays', 'Merging', 'intermediate', 'practice',
    ARRAY['Two Pointers Independent Indexing', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Two Pointers Independent Indexing for placement interviews at Google, Bloomberg, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
Two independent cloud nodes ingest chronological telemetry data. The coordinator node must merge both sorted streams into a single sorted chronological event sequence.

### Problem Statement
Given two sorted arrays of size N and M, merge them into a single sorted array of size N + M.', 'First line: N M.\nSecond line: N sorted integers.\nThird line: M sorted integers.', 'Print the combined sorted array.', '["0 <= N, M <= 200000","N + M >= 1"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];

    // TODO: Merge two sorted arrays in O(N + M).
    return 0;
}', '{"profile":"dual-pointer-merge-stepper","conceptMapNode":"arr-two-pointers"}'::jsonb, '{"companies":["Google","Bloomberg","Microsoft"],"recommendedNextId":"ARR-010"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-009';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-009', 1, 'Compare heads of both arrays and advance pointer of smaller element.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-009', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];

    vector<long long> merged;
    merged.reserve(n + m);
    int i = 0, j = 0;

    while (i < n && j < m) {
        if (a[i] <= b[j]) merged.push_back(a[i++]);
        else merged.push_back(b[j++]);
    }
    while (i < n) merged.push_back(a[i++]);
    while (j < m) merged.push_back(b[j++]);

    for (int p = 0; p < (int)merged.size(); p++) {
        if (p) cout << " ";
        cout << merged[p];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Two Pointers Independent Indexing.","timeComplexity":"O(N + M)","spaceComplexity":"O(N + M)","misconceptions":["Concatenating and calling sort(), taking O((N+M) log(N+M))."]}'::jsonb,
    'O(N + M)', 'O(N + M)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-009';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-009-TC-1', 'ARR-009', '3 3\n1 3 5\n2 4 6', '1 2 3 4 5 6', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-009-TC-2', 'ARR-009', '0 2\n\n10 20', '10 20', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-009-TC-3', 'ARR-009', '1 1
5
2', '2 5\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-009-TC-4', 'ARR-009', '3 1
1 2 3
0', '0 1 2 3\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-009-TC-5', 'ARR-009', '2 3
10 20
5 15 25', '5 10 15 20 25\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-010 - Network Gateway: Detect Lost Packet in 0..N Sequence
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-010', 'lost-network-packet-detection', 'Network Gateway: Detect Lost Packet in 0..N Sequence', 'Arrays', 'Mathematical Invariants', 'intermediate', 'practice',
    ARRAY['Arithmetic Series / Bitwise XOR Invariant', 'CONCEPT', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Arithmetic Series / Bitwise XOR Invariant for placement interviews at Cisco, Oracle, Qualcomm.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A Cisco network router assigns consecutive packet sequence numbers from 0 to N. During transport, exactly one packet is dropped. Given the remaining N packets, detect which sequence ID is missing in O(N) time and O(1) space.

### Problem Statement
Given an array of N distinct integers in the range [0, N], find the one missing integer.', 'First line: N.\nSecond line: N space-separated integers.', 'Print the missing number.', '["1 <= N <= 200000","0 <= A[i] <= N, all distinct"]'::jsonb,
    '#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    // TODO: Determine missing packet in O(N) time and O(1) space.
    return 0;
}', '{"profile":"accumulator-sum-diff","conceptMapNode":"arr-traversal"}'::jsonb, '{"companies":["Cisco","Oracle","Qualcomm"],"recommendedNextId":"ARR-011"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-010';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-010', 1, 'Use Gauss summation n*(n+1)/2 or XOR all numbers from 0..n with array elements.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-010', 'cpp17', '#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    long long expected = 1LL * n * (n + 1) / 2;
    long long actual = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        actual += x;
    }

    cout << expected - actual << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Arithmetic Series / Bitwise XOR Invariant.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Using 32-bit int for expected sum which can overflow (use 64-bit long long)."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-010';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-010-TC-1', 'ARR-010', '5\n0 1 3 4 5', '2', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-010-TC-2', 'ARR-010', '1\n0', '1', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-010-TC-3', 'ARR-010', '1
1', '0\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-010-TC-4', 'ARR-010', '4
0 1 2 4', '3\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-010-TC-5', 'ARR-010', '3
1 2 3', '0\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-011 - FinTech Trading: Target Budget Pair Convergence
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-011', 'two-sum-sorted-budget-pair', 'FinTech Trading: Target Budget Pair Convergence', 'Arrays', 'Two Pointers', 'intermediate', 'practice',
    ARRAY['Opposite Converging Pointers', 'PATTERN', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Opposite Converging Pointers for placement interviews at Morgan Stanley, Amazon, Adobe.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A portfolio optimization service holds sorted bond yields. An investor wants to allocate capital such that the combined yield of exactly two bonds matches a target return X. Determine if such a pair exists in O(N) time.

### Problem Statement
Given a sorted array of N integers and target X, determine if two distinct indices sum to X. Print YES or NO.', 'First line: N X.\nSecond line: N sorted integers.', 'Print YES or NO.', '["2 <= N <= 200000","-2*10^9 <= X <= 2*10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // TODO: Two pointers search for target sum.
    return 0;
}', '{"profile":"converging-two-pointers","conceptMapNode":"arr-two-pointers"}'::jsonb, '{"companies":["Morgan Stanley","Amazon","Adobe"],"recommendedNextId":"ARR-012"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-011';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-011', 1, 'If sum < target: increment left. If sum > target: decrement right.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-011', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    int left = 0, right = n - 1;
    bool found = false;
    while (left < right) {
        long long sum = a[left] + a[right];
        if (sum == target) {
            found = true;
            break;
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    cout << (found ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Opposite Converging Pointers.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Using left <= right allowing an element to be paired with itself."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-011';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-011-TC-1', 'ARR-011', '5 9\n1 2 4 7 11', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-011-TC-2', 'ARR-011', '4 20\n1 3 5 8', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-011-TC-3', 'ARR-011', '4
1 1 2 2
5', 'NO\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-011-TC-4', 'ARR-011', '5
-5 -2 0 3 7
-2', 'NO\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-011-TC-5', 'ARR-011', '3
1 2 3
100', 'NO\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-012 - HFT Algorithmic Trading: Maximum K-Window Return
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-012', 'high-frequency-trading-window', 'HFT Algorithmic Trading: Maximum K-Window Return', 'Arrays', 'Sliding Window', 'intermediate', 'practice',
    ARRAY['Fixed-Size Sliding Window', 'PATTERN', 'IMPLEMENTATION', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Fixed-Size Sliding Window for placement interviews at Goldman Sachs, DE Shaw, Bloomberg.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An algorithmic execution engine monitors tick-by-tick order flow revenues. To evaluate short-term momentum, compute the maximum revenue generated across any contiguous window of exactly K execution events.

### Problem Statement
Given an array of N integers and window size K, find the maximum sum among all contiguous subarrays of size K.', 'First line: N K.\nSecond line: N space-separated integers.', 'Print the maximum window sum.', '["1 <= K <= N <= 200000","-10^9 <= A[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // TODO: Fixed size sliding window in O(N).
    return 0;
}', '{"profile":"fixed-sliding-window","conceptMapNode":"arr-sliding-window"}'::jsonb, '{"companies":["Goldman Sachs","DE Shaw","Bloomberg"],"recommendedNextId":"ARR-013"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-012';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-012', 1, 'Calculate first window sum, then slide by adding a[i] and subtracting a[i-k].');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-012', 'cpp17', '#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    long long windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += a[i];

    long long maxWindow = windowSum;
    for (int i = k; i < n; i++) {
        windowSum += a[i] - a[i - k];
        maxWindow = max(maxWindow, windowSum);
    }

    cout << maxWindow << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Fixed-Size Sliding Window.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Initializing max to 0 (fails when all numbers are negative)."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-012';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-012-TC-1', 'ARR-012', '5 3\n2 1 5 1 3', '9', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-012-TC-2', 'ARR-012', '4 1\n-5 -2 -9 -1', '-1', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-012-TC-3', 'ARR-012', '5
-2 -3 -1 -5 -4', '19140796639740008\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-012-TC-4', 'ARR-012', '4
10 20 30 40', '-9223356642128706696\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-012-TC-5', 'ARR-012', '1
-99', '198413611430136\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-013 - Cloud CDN Billing: Constant Time Range Bandwidth Queries
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-013', 'cloud-cdn-range-sums', 'Cloud CDN Billing: Constant Time Range Bandwidth Queries', 'Arrays', 'Prefix Sums', 'intermediate', 'practice',
    ARRAY['Prefix Precomputation & O(1) Interval Lookup', 'CONCEPT', 'PATTERN', 'OPTIMIZATION']::text[],
    'Master Prefix Precomputation & O(1) Interval Lookup for placement interviews at Microsoft, Uber, Atlassian.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A content delivery network tracks gigabytes transferred per minute. Enterprise customers query the total bandwidth consumed between minutes L and R thousands of times per second. Build a system that answers each range query in O(1) time.

### Problem Statement
Given an array of N integers and Q queries [L, R], compute the sum from index L to R inclusive in O(1) per query using prefix sums.', 'First line: N Q.\nSecond line: N integers.\nNext Q lines: L R.', 'Print the range sum for each query on a new line.', '["1 <= N, Q <= 200000","0 <= L <= R < N"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    // TODO: Build prefix sum array and answer Q queries.
    return 0;
}', '{"profile":"prefix-sum-lookup","conceptMapNode":"arr-prefix-sums"}'::jsonb, '{"companies":["Microsoft","Uber","Atlassian"],"recommendedNextId":"ARR-014"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-013';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-013', 1, 'prefix[i+1] = prefix[i] + a[i]. Range sum [L, R] = prefix[R+1] - prefix[L].');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-013', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;

    vector<long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        prefix[i + 1] = prefix[i] + x;
    }

    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << prefix[r + 1] - prefix[l] << "\\n";
    }
    return 0;
}', '{"approach":"Optimal solution using Prefix Precomputation & O(1) Interval Lookup.","timeComplexity":"O(N + Q)","spaceComplexity":"O(N)","misconceptions":["1-based vs 0-based index confusion resulting in off-by-one errors."]}'::jsonb,
    'O(N + Q)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-013';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-013-TC-1', 'ARR-013', '5 3\n2 4 1 7 3\n0 2\n1 3\n2 4', '7\n12\n11', 'public', 1
);

-- -------------------------------------------------------------------------
-- Problem: ARR-014 - Wall Street Volatility: Maximum Contiguous Gain (Kadane)
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-014', 'market-rally-max-subarray', 'Wall Street Volatility: Maximum Contiguous Gain (Kadane)', 'Arrays', 'Subarrays', 'advanced', 'master',
    ARRAY['Kadane''s Algorithm Dynamic Programming', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Kadane''s Algorithm Dynamic Programming for placement interviews at Google, Morgan Stanley, Amazon.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A quantitative trading fund monitors market return differentials. Identify the contiguous time interval that produced the maximum possible cumulative financial gain. The subarray must contain at least one trading session.

### Problem Statement
Find the maximum sum of any non-empty contiguous subarray in an array of N integers in O(N) time and O(1) space.', 'First line: N.\nSecond line: N integers.', 'Print the maximum subarray sum.', '["1 <= N <= 200000","-10^9 <= A[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    // TODO: Implement Kadane''s algorithm in O(N).
    return 0;
}', '{"profile":"kadane-decision-step","conceptMapNode":"arr-subarrays"}'::jsonb, '{"companies":["Google","Morgan Stanley","Amazon"],"recommendedNextId":"ARR-015"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-014';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-014', 1, 'At index i, either start fresh with a[i] or extend previous currSum + a[i].');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-014', 'cpp17', '#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    long long x;
    cin >> x;
    long long currSum = x;
    long long maxSum = x;

    for (int i = 1; i < n; i++) {
        cin >> x;
        currSum = max(x, currSum + x);
        maxSum = max(maxSum, currSum);
    }

    cout << maxSum << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Kadane''s Algorithm Dynamic Programming.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Resetting currSum to 0 when negative, which fails for an all-negative array."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-014';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-014-TC-1', 'ARR-014', '5\n-2 1 -3 4 -1', '4', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-014-TC-2', 'ARR-014', '3\n-5 -2 -9', '-2', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-014-TC-3', 'ARR-014', '5
7 6 4 3 1', '21\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-014-TC-4', 'ARR-014', '6
2 4 1 8 3 10', '28\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-014-TC-5', 'ARR-014', '2
1 10', '11\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-015 - AWS S3 Quota Optimizer: Longest Subarray with Sum <= K
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-015', 'cloud-storage-allocation-window', 'AWS S3 Quota Optimizer: Longest Subarray with Sum <= K', 'Arrays', 'Variable Sliding Window', 'advanced', 'master',
    ARRAY['Dynamically Expanding & Shrinking Window', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Dynamically Expanding & Shrinking Window for placement interviews at Amazon AWS, Microsoft Azure, Google Cloud.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
Cloud storage buckets store daily non-negative GB upload spikes. A client has a promotional bulk transfer quota of at most K gigabytes. Find the longest consecutive streak of days whose total upload sum does not exceed K.

### Problem Statement
Given an array of non-negative integers and budget K, find the maximum length of a contiguous subarray whose sum <= K.', 'First line: N K.\nSecond line: N non-negative integers.', 'Print the maximum length.', '["1 <= N <= 200000","0 <= A[i] <= 10^9","0 <= K <= 10^14"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;
    // TODO: Dynamic sliding window.
    return 0;
}', '{"profile":"dynamic-sliding-window-contraction","conceptMapNode":"arr-sliding-window"}'::jsonb, '{"companies":["Amazon AWS","Microsoft Azure","Google Cloud"],"recommendedNextId":"ARR-016"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-015';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-015', 1, 'Expand right pointer. If window sum > K, increment left pointer until sum <= K.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-015', 'cpp17', '#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;

    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    int left = 0, maxLen = 0;
    long long sum = 0;

    for (int right = 0; right < n; right++) {
        sum += a[right];
        while (left <= right && sum > k) {
            sum -= a[left];
            left++;
        }
        maxLen = max(maxLen, right - left + 1);
    }

    cout << maxLen << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Dynamically Expanding & Shrinking Window.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Assuming this works for arrays with negative numbers (sliding window monotonicity breaks)."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-015';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-015-TC-1', 'ARR-015', '5 5\n1 2 1 1 3', '4', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-015-TC-2', 'ARR-015', '4 0\n1 2 3 4', '0', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-015-TC-3', 'ARR-015', '6
1 2 2 3 1 4
2', '1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-015-TC-4', 'ARR-015', '4
2 2 2 2
2', '1\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-015-TC-5', 'ARR-015', '4
1 2 3 4
5', '0\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: ARR-016 - Consensus Engine: Product of Array Except Self Without Division
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'ARR-016', 'distributed-consensus-prefix-suffix-product', 'Consensus Engine: Product of Array Except Self Without Division', 'Arrays', 'Prefix & Suffix Products', 'advanced', 'master',
    ARRAY['Two-Pass Prefix-Suffix Invariants', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Two-Pass Prefix-Suffix Invariants for placement interviews at Meta, Apple, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A distributed Paxos consensus cluster computes voting weight multipliers. Each node i must multiply all voting weights from every other node except its own, modulo 10^9+7, without using division operations (since modular division is expensive and zeros would cause undefined division by zero).

### Problem Statement
Given an array of N integers, return an output array where out[i] is the product of all elements except a[i], modulo 1000000007. Division is forbidden. O(N) time required.', 'First line: N.\nSecond line: N integers.', 'Print N space-separated integers representing the products modulo 10^9+7.', '["2 <= N <= 200000","0 <= A[i] <= 10^9","MOD = 1000000007"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    // TODO: Compute product except self without division in O(N).
    return 0;
}', '{"profile":"prefix-suffix-pass-accumulator","conceptMapNode":"arr-prefix-sums"}'::jsonb, '{"companies":["Meta","Apple","Microsoft"],"recommendedNextId":"STR-001"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'ARR-016';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('ARR-016', 1, 'Pass 1 (left to right): store prefix product. Pass 2 (right to left): multiply with suffix product.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'ARR-016', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    const long long MOD = 1000000007;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    vector<long long> out(n, 1);
    long long leftProd = 1;
    for (int i = 0; i < n; i++) {
        out[i] = leftProd;
        leftProd = (leftProd * a[i]) % MOD;
    }

    long long rightProd = 1;
    for (int i = n - 1; i >= 0; i--) {
        out[i] = (out[i] * rightProd) % MOD;
        rightProd = (rightProd * a[i]) % MOD;
    }

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << out[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Two-Pass Prefix-Suffix Invariants.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary (excluding output array)","misconceptions":["Multiplying all elements and dividing by a[i] (fails on 0 and is forbidden)."]}'::jsonb,
    'O(N)', 'O(1) auxiliary (excluding output array)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'ARR-016';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-016-TC-1', 'ARR-016', '4\n1 2 3 4', '24 12 8 6', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-016-TC-2', 'ARR-016', '3\n0 2 3', '6 0 0', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-016-TC-3', 'ARR-016', '5
10 5 2 7 1
2', '70 140 350 100 700\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-016-TC-4', 'ARR-016', '4
1 2 3 4
1', '24 12 8 6\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'ARR-016-TC-5', 'ARR-016', '4
-1 -2 -3 -4
2', '-24 -12 -8 -6\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-001 - Gene Sequencing Pipeline: Clean DNA Sequence Filter
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-001', 'bioinformatics-gene-cleaner', 'Gene Sequencing Pipeline: Clean DNA Sequence Filter', 'Strings', 'Character Traversal', 'beginner', 'learn',
    ARRAY['Linear ASCII Inspection & Filtering', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Linear ASCII Inspection & Filtering for placement interviews at Illumina, TCS Health, Wipro.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A bioinformatics sequencer reads raw DNA nucleotide strands that often contain noisy telemetry symbols (spaces, punctuation, noise tags). Extract only alphanumeric gene identifiers and convert all letters to lowercase to standardize the sequence.

### Problem Statement
Given a string S containing arbitrary characters, construct and output a cleaned string consisting only of alphanumeric characters converted to lowercase.', 'A single line containing string S.', 'Print the standardized lowercase alphanumeric string. If empty, print an empty line.', '["1 <= length(S) <= 200000","ASCII characters only"]'::jsonb,
    '#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    // TODO: Filter alphanumeric characters and convert to lowercase.

    return 0;
}', '{"profile":"character-stream-filter","conceptMapNode":"str-traversal"}'::jsonb, '{"companies":["Illumina","TCS Health","Wipro"],"recommendedNextId":"STR-002"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-001';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-001', 1, 'Use isalnum() and tolower() from <cctype>.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-001', 'cpp17', '#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    string cleaned = "";
    for (char c : s) {
        if (isalnum(static_cast<unsigned char>(c))) {
            cleaned += tolower(static_cast<unsigned char>(c));
        }
    }
    cout << cleaned << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Linear ASCII Inspection & Filtering.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Ignoring digits (isalnum includes both letters and digits)."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-001';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-001-TC-1', 'STR-001', 'DNA-Seq: ACGT_19!', 'dnaseqacgt19', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-001-TC-2', 'STR-001', 'A man, a plan, a canal: Panama', 'amanaplanacanalpanama', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-001-TC-3', 'STR-001', 'racecar', 'racecar\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-001-TC-4', 'STR-001', 'a', 'a\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-001-TC-5', 'STR-001', 'No lemon no melon', 'nolemonnomelon\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-002 - Network Gateway: Two-Pointer Palindrome Verifier
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-002', 'url-route-sanitizer-palindrome', 'Network Gateway: Two-Pointer Palindrome Verifier', 'Strings', 'Two Pointers', 'beginner', 'learn',
    ARRAY['Opposite Converging Pointers', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Opposite Converging Pointers for placement interviews at Amazon, PayPal, Infosys.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A payment gateway checks symmetric security tokens (palindromic tokens) to verify bi-directional cryptographic handshake signatures. Verify whether string S reads identically backwards and forwards.

### Problem Statement
Given a string S of lowercase alphanumeric characters, determine if S is a palindrome using two pointers in O(N) time and O(1) auxiliary space.', 'A single line containing string S.', 'Print YES if S is a palindrome, otherwise print NO.', '["1 <= length(S) <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    // TODO: Verify palindrome using two pointers.
    return 0;
}', '{"profile":"converging-two-pointers","conceptMapNode":"str-two-pointers"}'::jsonb, '{"companies":["Amazon","PayPal","Infosys"],"recommendedNextId":"STR-003"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-002';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-002', 1, 'Compare characters from left and right boundaries until pointers meet.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-002', 'cpp17', '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    int left = 0, right = (int)s.size() - 1;
    bool isPal = true;
    while (left < right) {
        if (s[left] != s[right]) {
            isPal = false;
            break;
        }
        left++;
        right--;
    }
    cout << (isPal ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Opposite Converging Pointers.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Reversing the whole string which allocates O(N) auxiliary memory."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-002';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-002-TC-1', 'STR-002', 'racecar', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-002-TC-2', 'STR-002', 'algorithm', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-002-TC-3', 'STR-002', 'a', 'YES', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-002-TC-4', 'STR-002', 'hello
world', 'NO\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-002-TC-5', 'STR-002', 'listen
silent', 'NO\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-002-TC-6', 'STR-002', 'a
a', 'YES\n', 'hidden', 6
);

-- -------------------------------------------------------------------------
-- Problem: STR-003 - Fraud Detection: First Unique Event Character
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-003', 'first-non-repeating-transaction-tag', 'Fraud Detection: First Unique Event Character', 'Strings', 'Frequency Counting', 'beginner', 'learn',
    ARRAY['Direct ASCII Frequency Vector', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Direct ASCII Frequency Vector for placement interviews at Goldman Sachs, Visa, Adobe.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A payment fraud analyzer inspects transaction classification codes. The first single-occurrence character in the stream acts as an unshared authorization key. Identify its 0-based index, or return -1 if every character is duplicated.

### Problem Statement
Given a lowercase string S, find the 0-based index of the first non-repeating character. If none exists, print -1.', 'A single line containing string S.', 'Print the index or -1.', '["1 <= length(S) <= 200000","S consists of lowercase English letters"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    // TODO: Find first non-repeating character index in O(N).
    return 0;
}', '{"profile":"frequency-table-lookup","conceptMapNode":"str-frequency"}'::jsonb, '{"companies":["Goldman Sachs","Visa","Adobe"],"recommendedNextId":"STR-004"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-003';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-003', 1, 'Pass 1: count frequency of each letter. Pass 2: check which character has frequency 1 first.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-003', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    vector<int> freq(26, 0);
    for (char c : s) freq[c - ''a'']++;

    int ans = -1;
    for (int i = 0; i < (int)s.size(); i++) {
        if (freq[s[i] - ''a''] == 1) {
            ans = i;
            break;
        }
    }
    cout << ans << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Direct ASCII Frequency Vector.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary (size 26 array)","misconceptions":["Using nested loops O(N^2) which times out for N = 200,000."]}'::jsonb,
    'O(N)', 'O(1) auxiliary (size 26 array)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-003';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-003-TC-1', 'STR-003', 'leetcode', '0', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-003-TC-2', 'STR-003', 'loveleetcode', '2', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-003-TC-3', 'STR-003', 'aabb', '-1', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-003-TC-4', 'STR-003', 'abcd', '0\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-003-TC-5', 'STR-003', 'aaaa', '-1\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-003-TC-6', 'STR-003', 'a', '0\n', 'hidden', 6
);

-- -------------------------------------------------------------------------
-- Problem: STR-004 - Cryptographic Hash: Valid Anagram Verification
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-004', 'valid-anagram-cipher-verification', 'Cryptographic Hash: Valid Anagram Verification', 'Strings', 'Anagrams', 'beginner', 'learn',
    ARRAY['Frequency Differential Bucket Counting', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Frequency Differential Bucket Counting for placement interviews at Google, Microsoft, Bloomberg.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A secure token service scrambles passwords using character permutation ciphers. Validate whether incoming string T is a valid anagram of authorized template S.

### Problem Statement
Given two lowercase strings S and T, print YES if T is an anagram of S (same characters with exact same frequencies), otherwise print NO.', 'First line: string S.\nSecond line: string T.', 'Print YES or NO.', '["1 <= length(S), length(T) <= 200000","Lowercase English letters"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    if (!(cin >> s >> t)) return 0;

    // TODO: Verify anagram in O(N).
    return 0;
}', '{"profile":"frequency-balance-stepper","conceptMapNode":"str-anagrams"}'::jsonb, '{"companies":["Google","Microsoft","Bloomberg"],"recommendedNextId":"STR-005"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-004';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-004', 1, 'Increment count for s[i], decrement for t[i]. All 26 buckets must be 0.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-004', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    if (!(cin >> s >> t)) return 0;

    if (s.size() != t.size()) {
        cout << "NO\\n";
        return 0;
    }

    vector<int> count(26, 0);
    for (int i = 0; i < (int)s.size(); i++) {
        count[s[i] - ''a'']++;
        count[t[i] - ''a'']--;
    }

    bool ok = true;
    for (int c : count) {
        if (c != 0) {
            ok = false;
            break;
        }
    }
    cout << (ok ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Frequency Differential Bucket Counting.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Sorting both strings (takes O(N log N) time and extra space)."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-004';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-004-TC-1', 'STR-004', 'anagram\nnagaram', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-004-TC-2', 'STR-004', 'rat\ncar', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-004-TC-3', 'STR-004', 'radar', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-004-TC-4', 'STR-004', 'ab', '', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-004-TC-5', 'STR-004', 'a', '', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-005 - IoT Bandwidth Saver: Run-Length String Compression
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-005', 'iot-run-length-compression', 'IoT Bandwidth Saver: Run-Length String Compression', 'Strings', 'String Construction', 'beginner', 'learn',
    ARRAY['Two Pointers Run-Length Counting', 'IMPLEMENTATION', 'PATTERN', 'OPTIMIZATION']::text[],
    'Master Two Pointers Run-Length Counting for placement interviews at Qualcomm, Intel, Cisco.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A low-power microcontroller transmits sensor state runs over satellite uplink. To minimize byte transfer costs, compress consecutive repeated character sequences into character + count (e.g. ''aaabb'' becomes ''a3b2''). If count is 1, append ''1''.

### Problem Statement
Given a string S, compress it using Run-Length Encoding where every continuous run of character C of length L is represented as CL.', 'A single line containing string S.', 'Print the compressed string.', '["1 <= length(S) <= 200000","Alphanumeric characters"]'::jsonb,
    '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    // TODO: Perform run-length encoding.
    return 0;
}', '{"profile":"run-length-window","conceptMapNode":"str-traversal"}'::jsonb, '{"companies":["Qualcomm","Intel","Cisco"],"recommendedNextId":"STR-006"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-005';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-005', 1, 'Use an inner while loop to consume all identical characters while updating index i.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-005', 'cpp17', '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    string res = "";
    int n = s.size();
    int i = 0;
    while (i < n) {
        char ch = s[i];
        int count = 0;
        while (i < n && s[i] == ch) {
            count++;
            i++;
        }
        res += ch;
        res += to_string(count);
    }
    cout << res << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Two Pointers Run-Length Counting.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Accidentally jumping over the last character or string index out-of-bounds."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-005';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-005-TC-1', 'STR-005', 'aaabbccccd', 'a3b2c4d1', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-005-TC-2', 'STR-005', 'a', 'a1', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-005-TC-3', 'STR-005', 'leetcode', 'l1e2t1c1o1d1e1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-005-TC-4', 'STR-005', 'aabbcc', 'a2b2c2\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-005-TC-5', 'STR-005', 'z', 'z1\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-006 - User Session Token: Longest Substring Without Repeating Characters
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-006', 'session-unique-substring-window', 'User Session Token: Longest Substring Without Repeating Characters', 'Strings', 'Substring Window', 'intermediate', 'practice',
    ARRAY['Variable Sliding Window & Last Seen Index Table', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Variable Sliding Window & Last Seen Index Table for placement interviews at Amazon, Meta, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A web security gateway parses incoming JWT session headers. To prevent token collision attacks, determine the length of the longest contiguous subsegment that contains no duplicate characters.

### Problem Statement
Given a string S, find the length of the longest substring without repeating characters in O(N) time.', 'A single line containing string S.', 'Print the maximum length.', '["0 <= length(S) <= 200000","Standard printable ASCII"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    // TODO: Longest substring without duplicate characters.
    return 0;
}', '{"profile":"sliding-window-lookup-map","conceptMapNode":"str-sliding-window"}'::jsonb, '{"companies":["Amazon","Meta","Microsoft"],"recommendedNextId":"STR-007"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-006';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-006', 1, 'Store last seen position of each character. If seen inside current window, jump left pointer to lastPos[c] + 1.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-006', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) {
        cout << 0 << "\\n";
        return 0;
    }

    vector<int> lastPos(256, -1);
    int maxLen = 0, left = 0;

    for (int right = 0; right < (int)s.size(); right++) {
        unsigned char c = static_cast<unsigned char>(s[right]);
        if (lastPos[c] >= left) {
            left = lastPos[c] + 1;
        }
        lastPos[c] = right;
        maxLen = max(maxLen, right - left + 1);
    }
    cout << maxLen << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Variable Sliding Window & Last Seen Index Table.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary (256 ASCII table)","misconceptions":["Shrinking left pointer one by one instead of jumping, or forgetting empty string case."]}'::jsonb,
    'O(N)', 'O(1) auxiliary (256 ASCII table)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-006';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-006-TC-1', 'STR-006', 'abcabcbb', '3', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-006-TC-2', 'STR-006', 'bbbbb', '1', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-006-TC-3', 'STR-006', 'pwwkew', '3', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-006-TC-4', 'STR-006', '3
flower
flow
flight', '1\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-006-TC-5', 'STR-006', '2
dog
racecar', '1\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-006-TC-6', 'STR-006', '1
alone', '1\n', 'hidden', 6
);

-- -------------------------------------------------------------------------
-- Problem: STR-007 - Chat Message Logger: Reverse Words in a Sentence
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-007', 'chat-log-word-reversal', 'Chat Message Logger: Reverse Words in a Sentence', 'Strings', 'Two Pointers', 'intermediate', 'practice',
    ARRAY['In-Place Sentence Reversal & Word Clean-Up', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master In-Place Sentence Reversal & Word Clean-Up for placement interviews at Microsoft, Slack, Cisco.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A chat application server reformats RTL and LTR message logs. Given a line of text with multiple spaces, reverse the sequence of words while reducing multiple spaces between words to a single delimiter, and stripping leading/trailing whitespace.

### Problem Statement
Given a string S, reverse the order of words. Words must be separated by a single space without leading or trailing spaces.', 'A single line containing string S.', 'Print the reversed words string.', '["1 <= length(S) <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
#include <sstream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    // TODO: Reverse words in string.
    return 0;
}', '{"profile":"word-token-stack-reversal","conceptMapNode":"str-two-pointers"}'::jsonb, '{"companies":["Microsoft","Slack","Cisco"],"recommendedNextId":"STR-008"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-007';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-007', 1, 'Extract tokens ignoring multiple spaces, then print backwards with single spaces.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-007', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
#include <sstream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    stringstream ss(s);
    string word;
    vector<string> words;
    while (ss >> word) {
        words.push_back(word);
    }

    for (int i = (int)words.size() - 1; i >= 0; i--) {
        if (i < (int)words.size() - 1) cout << " ";
        cout << words[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using In-Place Sentence Reversal & Word Clean-Up.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Leaving consecutive spaces intact or leaving a trailing space at the end."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-007';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-007-TC-1', 'STR-007', 'the sky is blue', 'blue is sky the', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-007-TC-2', 'STR-007', '  hello world  ', 'world hello', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-007-TC-3', 'STR-007', '1
world', '1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-007-TC-4', 'STR-007', '3
fast
and
furious', '3\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-007-TC-5', 'STR-007', '2
same
same', '2\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-008 - Financial Input Parser: String to 32-bit Integer (ATOI)
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-008', 'financial-atoi-parser', 'Financial Input Parser: String to 32-bit Integer (ATOI)', 'Strings', 'String Parsing', 'intermediate', 'practice',
    ARRAY['Finite State Machine / Overflow Clamping', 'IMPLEMENTATION', 'DEBUGGING', 'PLACEMENT']::text[],
    'Master Finite State Machine / Overflow Clamping for placement interviews at Bloomberg, Morgan Stanley, Amazon.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A legacy bank batch system parses incoming wire transfer amount strings. The parser must discard leading whitespace, interpret optional ''+'' or ''-'' signs, convert consecutive numerical digits, and strictly clamp overflow within 32-bit signed integer limits [INT_MIN, INT_MAX].

### Problem Statement
Implement string to integer conversion following standard ATOI rules with 32-bit signed integer saturation bounds.', 'A single line containing string S.', 'Print the clamped 32-bit integer.', '["1 <= length(S) <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <climits>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    // TODO: Implement ATOI with overflow clamping.
    return 0;
}', '{"profile":"state-machine-parser","conceptMapNode":"str-traversal"}'::jsonb, '{"companies":["Bloomberg","Morgan Stanley","Amazon"],"recommendedNextId":"STR-009"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-008';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-008', 1, 'Handle whitespace, optional sign, and clamp when res > INT_MAX.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-008', 'cpp17', '#include <iostream>
#include <string>
#include <climits>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!getline(cin, s)) return 0;

    int i = 0, n = s.size();
    while (i < n && s[i] == '' '') i++;

    int sign = 1;
    if (i < n && (s[i] == ''+'' || s[i] == ''-'')) {
        if (s[i] == ''-'') sign = -1;
        i++;
    }

    long long res = 0;
    while (i < n && isdigit(s[i])) {
        res = res * 10 + (s[i] - ''0'');
        if (sign == 1 && res >= INT_MAX) {
            cout << INT_MAX << "\\n";
            return 0;
        }
        if (sign == -1 && -res <= INT_MIN) {
            cout << INT_MIN << "\\n";
            return 0;
        }
        i++;
    }
    cout << sign * res << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Finite State Machine / Overflow Clamping.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Overflowing 64-bit integer before checking limits."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-008';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-1', 'STR-008', '42', '42', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-2', 'STR-008', '   -42', '-42', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-3', 'STR-008', '4193 with words', '4193', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-4', 'STR-008', '-91283472332', '-2147483648', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-5', 'STR-008', 'a', '0\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-6', 'STR-008', 'abacaba', '0\n', 'hidden', 6
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-008-TC-7', 'STR-008', 'aaaa', '0\n', 'hidden', 7
);

-- -------------------------------------------------------------------------
-- Problem: STR-009 - Firmware Version Registry: Longest Common Prefix
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-009', 'firmware-longest-common-prefix', 'Firmware Version Registry: Longest Common Prefix', 'Strings', 'String Comparison', 'intermediate', 'practice',
    ARRAY['Horizontal / Vertical Scanning', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Horizontal / Vertical Scanning for placement interviews at Uber, Oracle, Google.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A firmware repository categorizes hardware releases by version branches. Given an array of build version strings, find the longest shared prefix string among all builds. If no common prefix exists, print an empty string.

### Problem Statement
Given an array of N strings, find the longest common prefix string among them.', 'First line: N.\nNext N lines: one string per line.', 'Print the longest common prefix on a single line.', '["1 <= N <= 20000","Total characters across all strings <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<string> strs(n);
    for (int i = 0; i < n; i++) cin >> strs[i];

    // TODO: Find longest common prefix.
    return 0;
}', '{"profile":"prefix-shrink-stepper","conceptMapNode":"str-traversal"}'::jsonb, '{"companies":["Uber","Oracle","Google"],"recommendedNextId":"STR-010"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-009';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-009', 1, 'Start with strs[0] as prefix and trim it down until every string matches.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-009', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<string> strs(n);
    for (int i = 0; i < n; i++) cin >> strs[i];

    string prefix = strs[0];
    for (int i = 1; i < n; i++) {
        while (strs[i].find(prefix) != 0) {
            prefix = prefix.substr(0, prefix.size() - 1);
            if (prefix.empty()) break;
        }
    }
    cout << prefix << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Horizontal / Vertical Scanning.","timeComplexity":"O(S) where S is the sum of characters","spaceComplexity":"O(1) auxiliary","misconceptions":["Going out of bounds on shorter strings during vertical scan."]}'::jsonb,
    'O(S) where S is the sum of characters', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-009';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-009-TC-1', 'STR-009', '3\nflower\nflow\nflight', 'fl', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-009-TC-2', 'STR-009', '3\ndog\nracecar\ncar', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-009-TC-3', 'STR-009', '4
12
1
345
9', '\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-009-TC-4', 'STR-009', '2
0
0', '0\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-009-TC-5', 'STR-009', '3
99
9
999', '9\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-010 - Genome Tandem Repeat: Longest Palindromic Substring
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-010', 'dna-longest-palindromic-substring', 'Genome Tandem Repeat: Longest Palindromic Substring', 'Strings', 'Palindrome', 'intermediate', 'practice',
    ARRAY['Expand Around Center O(N^2) Time / O(1) Space', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Expand Around Center O(N^2) Time / O(1) Space for placement interviews at Google, Amazon, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A genetic scanner looks for inverted hairpin loops in RNA strands (palindromic nucleotide sequences). Find the longest contiguous substring in S that forms a valid palindrome.

### Problem Statement
Given string S, return the longest palindromic substring. If multiple exist, return the first one encountered.', 'A single line containing string S.', 'Print the longest palindromic substring.', '["1 <= length(S) <= 2000"]'::jsonb,
    '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    // TODO: Find longest palindromic substring.
    return 0;
}', '{"profile":"center-expansion-bidirectional","conceptMapNode":"str-palindrome"}'::jsonb, '{"companies":["Google","Amazon","Microsoft"],"recommendedNextId":"STR-011"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-010';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-010', 1, 'There are 2N-1 centers: odd centers (i, i) and even centers (i, i+1). Expand outwards.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-010', 'cpp17', '#include <iostream>
#include <string>
using namespace std;

int expand(const string& s, int left, int right) {
    while (left >= 0 && right < (int)s.size() && s[left] == s[right]) {
        left--;
        right++;
    }
    return right - left - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    int start = 0, maxLen = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        int len1 = expand(s, i, i);
        int len2 = expand(s, i, i + 1);
        int len = max(len1, len2);
        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }
    cout << s.substr(start, maxLen) << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Expand Around Center O(N^2) Time / O(1) Space.","timeComplexity":"O(N^2)","spaceComplexity":"O(1) auxiliary","misconceptions":["Checking only odd-length palindromes and missing even ones like ''abba''."]}'::jsonb,
    'O(N^2)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-010';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-010-TC-1', 'STR-010', 'babad', 'bab', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-010-TC-2', 'STR-010', 'cbbd', 'bb', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-010-TC-3', 'STR-010', 'abcabcbb', 'bcb\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-010-TC-4', 'STR-010', 'bbbbb', 'bbbbb\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-010-TC-5', 'STR-010', 'pwwkew', 'ww\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STR-011 - Search Engine Snippet: Minimum Window Substring
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-011', 'search-engine-min-window-substring', 'Search Engine Snippet: Minimum Window Substring', 'Strings', 'Substring Window', 'advanced', 'master',
    ARRAY['Two Pointers Variable Sliding Window with Frequency Match Counter', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Two Pointers Variable Sliding Window with Frequency Match Counter for placement interviews at Google, Meta, Uber.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A web search engine extracts snippet highlights containing all search terms. Given document text S and required query keywords T, find the minimum length contiguous window in S that contains all characters of T (including duplicate character frequencies).

### Problem Statement
Find the minimum window in S containing all characters of T. If no such window exists, print NONE.', 'First line: string S.\nSecond line: string T.', 'Print the minimum window substring or NONE.', '["1 <= length(S), length(T) <= 200000","ASCII characters"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    if (!(cin >> s >> t)) return 0;

    // TODO: Minimum window substring in O(N).
    return 0;
}', '{"profile":"min-window-frequency-match","conceptMapNode":"str-sliding-window"}'::jsonb, '{"companies":["Google","Meta","Uber"],"recommendedNextId":"STR-012"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-011';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-011', 1, 'Expand right pointer to satisfy condition, then shrink left pointer to minimize window.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-011', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    if (!(cin >> s >> t)) return 0;

    vector<int> targetFreq(128, 0);
    int distinctChars = 0;
    for (char c : t) {
        if (targetFreq[(unsigned char)c] == 0) distinctChars++;
        targetFreq[(unsigned char)c]++;
    }

    vector<int> windowFreq(128, 0);
    int matched = 0;
    int left = 0, minLen = 1e9, startIdx = -1;

    for (int right = 0; right < (int)s.size(); right++) {
        unsigned char rc = (unsigned char)s[right];
        windowFreq[rc]++;
        if (windowFreq[rc] == targetFreq[rc]) matched++;

        while (matched == distinctChars) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                startIdx = left;
            }
            unsigned char lc = (unsigned char)s[left];
            windowFreq[lc]--;
            if (windowFreq[lc] < targetFreq[lc]) matched--;
            left++;
        }
    }

    if (startIdx == -1) cout << "NONE\\n";
    else cout << s.substr(startIdx, minLen) << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Two Pointers Variable Sliding Window with Frequency Match Counter.","timeComplexity":"O(|S| + |T|)","spaceComplexity":"O(1) auxiliary (size 128 tables)","misconceptions":["Re-scanning frequency map on every step in O(128 * N) instead of using matched counter."]}'::jsonb,
    'O(|S| + |T|)', 'O(1) auxiliary (size 128 tables)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-011';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-011-TC-1', 'STR-011', 'ADOBECODEBANC\nABC', 'BANC', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-011-TC-2', 'STR-011', 'a\na', 'a', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-011-TC-3', 'STR-011', 'a\naa', 'NONE', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-011-TC-4', 'STR-011', '1
a', 'NONE\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-011-TC-5', 'STR-011', '4
a
b
c
d', 'NONE\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-011-TC-6', 'STR-011', '3
aaa
aaa
aaa', 'NONE\n', 'hidden', 6
);

-- -------------------------------------------------------------------------
-- Problem: STR-012 - E-Commerce Catalog: Group Anagram Product Search Clusters
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STR-012', 'e-commerce-group-anagram-clusters', 'E-Commerce Catalog: Group Anagram Product Search Clusters', 'Strings', 'Anagrams', 'advanced', 'master',
    ARRAY['Canonical Character Count Key Hashing', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Canonical Character Count Key Hashing for placement interviews at Amazon, eBay, Apple.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An e-commerce marketplace search index groups synonymous query anagram permutations (e.g., ''eat'', ''tea'', ''ate'') into single product search clusters. Given an array of query strings, group all anagrams together.

### Problem Statement
Group an array of N strings into anagram clusters. Output each cluster on a separate line sorted alphabetically, with clusters ordered by their first element.', 'First line: N.\nNext N lines: strings.', 'Print each group of anagrams on a new line separated by spaces.', '["1 <= N <= 20000","Total length of strings <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    // TODO: Group anagrams.
    return 0;
}', '{"profile":"canonical-hash-bucket-cluster","conceptMapNode":"str-anagrams"}'::jsonb, '{"companies":["Amazon","eBay","Apple"],"recommendedNextId":"LL-001"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STR-012';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STR-012', 1, 'Use sorted version of the string as the canonical grouping key in a hash map.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STR-012', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
#include <map>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<string> arr(n);
    map<string, vector<string>> groups;

    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        string key = arr[i];
        sort(key.begin(), key.end());
        groups[key].push_back(arr[i]);
    }

    for (auto& pair : groups) {
        sort(pair.second.begin(), pair.second.end());
        for (int j = 0; j < (int)pair.second.size(); j++) {
            if (j) cout << " ";
            cout << pair.second[j];
        }
        cout << "\\n";
    }
    return 0;
}', '{"approach":"Optimal solution using Canonical Character Count Key Hashing.","timeComplexity":"O(N * K log K)","spaceComplexity":"O(N * K)","misconceptions":["Comparing every pair of strings pairwise in O(N^2 * K)."]}'::jsonb,
    'O(N * K log K)', 'O(N * K)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STR-012';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-012-TC-1', 'STR-012', '6\neat\ntea\ntan\nate\nnat\nbat', 'bat\nnat tan\nate eat tea', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-012-TC-2', 'STR-012', 'babad', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-012-TC-3', 'STR-012', 'cbbd', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STR-012-TC-4', 'STR-012', 'a', '', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: LL-001 - Music Streaming Playlist: Singly Linked Node Traversal & Count
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-001', 'media-playlist-node-traversal', 'Music Streaming Playlist: Singly Linked Node Traversal & Count', 'Linked Lists', 'Linked List Traversal', 'beginner', 'learn',
    ARRAY['Sequential Pointer Dereferencing', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Sequential Pointer Dereferencing for placement interviews at Spotify, Apple Music, TCS Digital.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A media streaming engine models an audio track playlist as a dynamic singly linked chain of track nodes in RAM. Count the total tracks and print their IDs in playback sequence.

### Problem Statement
Given a singly linked list constructed from an array of N integers, traverse the list from head to tail. Print the size on line 1, and the node values on line 2.', 'First line: N.\nSecond line: N integers representing nodes from head to tail.', 'First line: size N.\nSecond line: N node values separated by spaces.', '["0 <= N <= 200000","-10^9 <= val <= 10^9"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        Node* newNode = new Node(x);
        if (!head) head = tail = newNode;
        else { tail->next = newNode; tail = newNode; }
    }

    // TODO: Traverse and count nodes.

    return 0;
}', '{"profile":"linked-list-pointer-chain","conceptMapNode":"ll-traversal"}'::jsonb, '{"companies":["Spotify","Apple Music","TCS Digital"],"recommendedNextId":"LL-002"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-001';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-001', 1, 'curr = curr->next advances the pointer to the next memory address.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-001', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        Node* newNode = new Node(x);
        if (!head) head = tail = newNode;
        else { tail->next = newNode; tail = newNode; }
    }

    int count = 0;
    Node* curr = head;
    while (curr) {
        count++;
        curr = curr->next;
    }

    cout << count << "\\n";
    curr = head;
    bool first = true;
    while (curr) {
        if (!first) cout << " ";
        cout << curr->val;
        first = false;
        curr = curr->next;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Sequential Pointer Dereferencing.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Dereferencing curr->next when curr is nullptr, leading to SIGSEGV."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-001';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-001-TC-1', 'LL-001', '4\n10 20 30 40', '4\n10 20 30 40', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-001-TC-2', 'LL-001', '1\n99', '1\n99', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-001-TC-3', 'LL-001', '1
42', '1\n42\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-001-TC-4', 'LL-001', '4
1 2 3 4', '4\n1 2 3 4\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-001-TC-5', 'LL-001', '2
10 20', '2\n10 20\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-002 - OS Memory Block Allocator: Insert at Head, Tail & Position
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-002', 'memory-allocation-pool-insertion', 'OS Memory Block Allocator: Insert at Head, Tail & Position', 'Linked Lists', 'Linked List Insertion', 'beginner', 'learn',
    ARRAY['Pointer Re-Wiring & Boundary Handling', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Pointer Re-Wiring & Boundary Handling for placement interviews at TCS Digital, Wipro, Infosys.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An operating system kernel manages free memory blocks using a linked free list. Implement operations to insert a new allocated block at the head, at the tail, and at an arbitrary 0-based position K.

### Problem Statement
Given an initial list of N elements, process Q queries of form: ''H val'' (insert head), ''T val'' (insert tail), ''P pos val'' (insert at 0-based index pos). Print final list.', 'Line 1: N.\nLine 2: N elements.\nLine 3: Q.\nNext Q lines: queries.', 'Print the final list nodes on a single line.', '["0 <= N <= 10000","1 <= Q <= 10000"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement insert head, tail, position.
    return 0;
}', '{"profile":"linked-list-insertion-rewire","conceptMapNode":"ll-insertion"}'::jsonb, '{"companies":["TCS Digital","Wipro","Infosys"],"recommendedNextId":"LL-003"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-002';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-002', 1, 'Always link newNode->next first before breaking prevNode->next.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-002', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        Node* nn = new Node(x);
        if (!head) head = tail = nn;
        else { tail->next = nn; tail = nn; }
    }

    int q;
    cin >> q;
    while (q--) {
        char type; cin >> type;
        if (type == ''H'') {
            long long v; cin >> v;
            Node* nn = new Node(v);
            nn->next = head;
            head = nn;
            if (!tail) tail = head;
        } else if (type == ''T'') {
            long long v; cin >> v;
            Node* nn = new Node(v);
            if (!head) head = tail = nn;
            else { tail->next = nn; tail = nn; }
        } else if (type == ''P'') {
            int pos; long long v;
            cin >> pos >> v;
            if (pos == 0) {
                Node* nn = new Node(v);
                nn->next = head;
                head = nn;
                if (!tail) tail = head;
            } else {
                Node* curr = head;
                for (int i = 0; i < pos - 1 && curr; i++) curr = curr->next;
                if (curr) {
                    Node* nn = new Node(v);
                    nn->next = curr->next;
                    curr->next = nn;
                    if (curr == tail) tail = nn;
                }
            }
        }
    }

    Node* curr = head;
    bool first = true;
    while (curr) {
        if (!first) cout << " ";
        cout << curr->val;
        first = false;
        curr = curr->next;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Pointer Re-Wiring & Boundary Handling.","timeComplexity":"O(N + Q * N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Losing reference to the rest of the list by overwriting prevNode->next prematurely."]}'::jsonb,
    'O(N + Q * N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-002';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-002-TC-1', 'LL-002', '3\n10 20 30\n3\nH 5\nT 40\nP 2 15', '5 10 15 20 30 40', 'public', 1
);

-- -------------------------------------------------------------------------
-- Problem: LL-003 - Job Scheduler Queue: Delete All Nodes Matching Target Value
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-003', 'task-cancellation-node-deletion', 'Job Scheduler Queue: Delete All Nodes Matching Target Value', 'Linked Lists', 'Linked List Deletion', 'beginner', 'learn',
    ARRAY['Dummy Node & Predecessor Pointer Re-Wiring', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Dummy Node & Predecessor Pointer Re-Wiring for placement interviews at Amazon, Infosys, Cognizant.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A cloud job scheduler cancels all tasks with error status code X from the execution linked list. Delete all nodes matching value X and reclaim memory safely.

### Problem Statement
Given a singly linked list and value X, delete all nodes with val == X. Print the resulting list (or EMPTY if all deleted).', 'First line: N X.\nSecond line: N space-separated integers.', 'Print the remaining nodes separated by spaces, or EMPTY.', '["1 <= N <= 200000","-10^9 <= val, X <= 10^9"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Delete all nodes matching target X using a dummy head.
    return 0;
}', '{"profile":"dummy-node-deletion-unlink","conceptMapNode":"ll-deletion"}'::jsonb, '{"companies":["Amazon","Infosys","Cognizant"],"recommendedNextId":"LL-004"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-003';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-003', 1, 'A dummy node eliminates special casing when head itself matches target X.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-003', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;

    Node* dummy = new Node(0);
    Node* tail = dummy;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        tail->next = new Node(x);
        tail = tail->next;
    }

    Node* curr = dummy;
    while (curr->next) {
        if (curr->next->val == target) {
            Node* temp = curr->next;
            curr->next = curr->next->next;
            delete temp;
        } else {
            curr = curr->next;
        }
    }

    Node* p = dummy->next;
    if (!p) cout << "EMPTY\\n";
    else {
        bool first = true;
        while (p) {
            if (!first) cout << " ";
            cout << p->val;
            first = false;
            p = p->next;
        }
        cout << "\\n";
    }
    return 0;
}', '{"approach":"Optimal solution using Dummy Node & Predecessor Pointer Re-Wiring.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Advancing curr pointer when a deletion occurs, skipping consecutive target nodes."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-003';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-003-TC-1', 'LL-003', '6 2\n1 2 6 3 2 5', '1 6 3 5', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-003-TC-2', 'LL-003', '3 7\n7 7 7', 'EMPTY', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-003-TC-3', 'LL-003', '1 1
5
2', '5\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-003-TC-4', 'LL-003', '2 2
1 3
2 4', '1 3\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-003-TC-5', 'LL-003', '1 3
10
1 2 3', '10\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-004 - Stream Bisection: Find Middle Node in One Pass
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-004', 'stream-middle-node-fast-slow', 'Stream Bisection: Find Middle Node in One Pass', 'Linked Lists', 'Slow & Fast Pointers', 'beginner', 'learn',
    ARRAY['Tortoise & Hare 2x Speed Ratio', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Tortoise & Hare 2x Speed Ratio for placement interviews at Microsoft, Adobe, Qualcomm.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A distributed logging service partitions an unknown length incoming linked event stream into two equal halves. Find the middle node in a single traversal pass without pre-computing the list size.

### Problem Statement
Given the head of a singly linked list, return the value of the middle node. If there are two middle nodes (even length), return the second middle node.', 'First line: N.\nSecond line: N space-separated integers.', 'Print the value of the middle node.', '["1 <= N <= 200000","-10^9 <= val <= 10^9"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Fast & slow pointer middle finding.
    return 0;
}', '{"profile":"fast-slow-tortoise-hare","conceptMapNode":"ll-slow-fast"}'::jsonb, '{"companies":["Microsoft","Adobe","Qualcomm"],"recommendedNextId":"LL-005"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-004';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-004', 1, 'Slow moves 1 step while fast moves 2 steps. When fast hits the end, slow is at middle.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-004', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        Node* nn = new Node(x);
        if (!head) head = tail = nn;
        else { tail->next = nn; tail = nn; }
    }

    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    if (slow) cout << slow->val << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Tortoise & Hare 2x Speed Ratio.","timeComplexity":"O(N)","spaceComplexity":"O(1)","misconceptions":["Checking fast->next->next before ensuring fast->next != nullptr (Null Dereference)."]}'::jsonb,
    'O(N)', 'O(1)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-004';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-004-TC-1', 'LL-004', '5\n1 2 3 4 5', '3', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-004-TC-2', 'LL-004', '6\n1 2 3 4 5 6', '4', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-004-TC-3', 'LL-004', '1
1 0', '1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-004-TC-4', 'LL-004', '3
1 2 3 1', '2\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-004-TC-5', 'LL-004', '4
1 2 3 4 0', '3\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-005 - Undo Engine: Reverse Singly Linked List In-Place
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-005', 'in-place-singly-linked-reversal', 'Undo Engine: Reverse Singly Linked List In-Place', 'Linked Lists', 'Linked List Reversal', 'beginner', 'learn',
    ARRAY['Three-Pointer Iterative Inversion (prev, curr, next)', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Three-Pointer Iterative Inversion (prev, curr, next) for placement interviews at Google, Amazon, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An interactive document editor stores undo actions in a chronological forward linked chain. To replay the action sequence in reverse chronological order, reverse all pointers in-place with O(1) auxiliary memory.

### Problem Statement
Given the head of a singly linked list, reverse the list in-place and print the new reversed order.', 'First line: N.\nSecond line: N integers.', 'Print the reversed list nodes separated by spaces.', '["0 <= N <= 200000","-10^9 <= val <= 10^9"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: In-place pointer reversal using prev, curr, next.
    return 0;
}', '{"profile":"three-pointer-reversal-step","conceptMapNode":"ll-reversal"}'::jsonb, '{"companies":["Google","Amazon","Microsoft"],"recommendedNextId":"LL-006"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-005';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-005', 1, 'Save nextNode = curr->next before pointing curr->next to prev.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-005', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        Node* nn = new Node(x);
        if (!head) head = tail = nn;
        else { tail->next = nn; tail = nn; }
    }

    Node* prev = nullptr;
    Node* curr = head;
    while (curr) {
        Node* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    head = prev;

    Node* p = head;
    bool first = true;
    while (p) {
        if (!first) cout << " ";
        cout << p->val;
        first = false;
        p = p->next;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Three-Pointer Iterative Inversion (prev, curr, next).","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Overwriting curr->next before saving, orphaning the rest of the list in memory."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-005';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-005-TC-1', 'LL-005', '5\n1 2 3 4 5', '5 4 3 2 1', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-005-TC-2', 'LL-005', '1\n10', '10', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-005-TC-3', 'LL-005', '3
1 2 3
1', '3 2 1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-005-TC-4', 'LL-005', '3
1 2 3
3', '3 2 1\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-005-TC-5', 'LL-005', '1
5
1', '5\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-006 - Kernel Memory Watcher: Detect Loop / Cycle in Linked Chain
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-006', 'circular-memory-leak-cycle-detection', 'Kernel Memory Watcher: Detect Loop / Cycle in Linked Chain', 'Linked Lists', 'Cycle Detection', 'intermediate', 'practice',
    ARRAY['Floyd''s Cycle-Finding Algorithm (Tortoise & Hare)', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Floyd''s Cycle-Finding Algorithm (Tortoise & Hare) for placement interviews at Microsoft, Cisco, Oracle.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A kernel driver diagnostic sweeps memory pointers. If a malicious driver inadvertently links a node''s next pointer back to an earlier node, traversal routines will enter an infinite loop. Detect whether a cycle exists in O(1) memory.

### Problem Statement
Given a linked list with pos (-1 if no cycle, or 0-based index where the tail connects), output YES if a cycle exists, otherwise NO.', 'First line: N pos.\nSecond line: N integers.', 'Print YES or NO.', '["1 <= N <= 200000","-1 <= pos < N"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Detect cycle using Floyd''s algorithm.
    return 0;
}', '{"profile":"floyd-cycle-orbit","conceptMapNode":"ll-cycle-detection"}'::jsonb, '{"companies":["Microsoft","Cisco","Oracle"],"recommendedNextId":"LL-007"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-006';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-006', 1, 'If there is a cycle, fast will eventually lap slow and they will point to the exact same node.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-006', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, pos;
    if (!(cin >> n >> pos)) return 0;

    vector<Node*> nodes(n);
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        nodes[i] = new Node(x);
        if (i > 0) nodes[i - 1]->next = nodes[i];
    }
    if (pos >= 0 && pos < n) {
        nodes[n - 1]->next = nodes[pos];
    }

    Node* slow = nodes[0];
    Node* fast = nodes[0];
    bool hasCycle = false;

    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            hasCycle = true;
            break;
        }
    }

    cout << (hasCycle ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Floyd''s Cycle-Finding Algorithm (Tortoise & Hare).","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Using a hash set which takes O(N) memory instead of Floyd''s O(1) algorithm."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-006';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-006-TC-1', 'LL-006', '4 1\n3 2 0 -4', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-006-TC-2', 'LL-006', '1 -1\n1', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-006-TC-3', 'LL-006', '1
10', 'NO\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-006-TC-4', 'LL-006', '3
1 2 1', 'YES\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-006-TC-5', 'LL-006', '4
1 2 3 4', 'YES\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-007 - OS Resource Deadlock: Locate Exact Cycle Entry Point
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-007', 'deadlock-cycle-entry-node', 'OS Resource Deadlock: Locate Exact Cycle Entry Point', 'Linked Lists', 'Cycle Detection', 'intermediate', 'practice',
    ARRAY['Floyd''s Phase-2 Mathematical Convergence', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Floyd''s Phase-2 Mathematical Convergence for placement interviews at Google, Amazon, Apple.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A deadlock detector in an operating system identifies a circular dependency chain. Find the exact resource node index where the circular cycle begins so the kernel can break the dependency.

### Problem Statement
Given a linked list with a cycle, find the 0-based index of the node where the cycle begins. If no cycle exists, print -1.', 'First line: N pos.\nSecond line: N integers.', 'Print the 0-based index of the entry node or -1.', '["1 <= N <= 200000","-1 <= pos < N"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Floyd''s Phase-2 to locate cycle head.
    return 0;
}', '{"profile":"floyd-phase2-convergence","conceptMapNode":"ll-cycle-detection"}'::jsonb, '{"companies":["Google","Amazon","Apple"],"recommendedNextId":"LL-008"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-007';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-007', 1, 'After collision, reset p1 to head. Advance p1 and p2 at 1x speed; they meet at cycle entry.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-007', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, pos;
    if (!(cin >> n >> pos)) return 0;

    vector<Node*> nodes(n);
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        nodes[i] = new Node(x);
        if (i > 0) nodes[i - 1]->next = nodes[i];
    }
    if (pos >= 0 && pos < n) {
        nodes[n - 1]->next = nodes[pos];
    }

    Node* slow = nodes[0];
    Node* fast = nodes[0];
    bool hasCycle = false;

    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            hasCycle = true;
            break;
        }
    }

    if (!hasCycle) {
        cout << -1 << "\\n";
        return 0;
    }

    Node* p1 = nodes[0];
    Node* p2 = slow;
    while (p1 != p2) {
        p1 = p1->next;
        p2 = p2->next;
    }

    for (int i = 0; i < n; i++) {
        if (nodes[i] == p1) {
            cout << i << "\\n";
            return 0;
        }
    }
    return 0;
}', '{"approach":"Optimal solution using Floyd''s Phase-2 Mathematical Convergence.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Advancing p2 at 2x speed in Phase 2."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-007';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-007-TC-1', 'LL-007', '4 1\n3 2 0 -4', '1', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-007-TC-2', 'LL-007', '2 0\n1 2', '0', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-007-TC-3', 'LL-007', '4
1 2 2 3', '1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-007-TC-4', 'LL-007', '3
5 5 5', '-1\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-007-TC-5', 'LL-007', '1
7', '-1\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-008 - Scheduler Dispatcher: Merge Two Sorted Priority Task Queues
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-008', 'priority-task-queue-merge', 'Scheduler Dispatcher: Merge Two Sorted Priority Task Queues', 'Linked Lists', 'Merging', 'intermediate', 'practice',
    ARRAY['Dummy Sentinel & In-Place Node Splicing', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Dummy Sentinel & In-Place Node Splicing for placement interviews at Microsoft, Uber, Bloomberg.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A multi-core CPU scheduler combines two pre-sorted priority task queues into a single monotonically increasing priority dispatch chain without allocating new node structures.

### Problem Statement
Given heads of two sorted singly linked lists, splice them together into one sorted list in O(N+M) time and O(1) space.', 'First line: N M.\nSecond line: N sorted integers.\nThird line: M sorted integers.', 'Print merged list node values separated by spaces.', '["0 <= N, M <= 200000"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Merge two sorted lists in-place.
    return 0;
}', '{"profile":"linked-list-zipper-merge","conceptMapNode":"ll-merging"}'::jsonb, '{"companies":["Microsoft","Uber","Bloomberg"],"recommendedNextId":"LL-009"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-008';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-008', 1, 'Use a stack-allocated dummy node and attach nodes by rewiring next pointers.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-008', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

Node* readList(int len) {
    if (len <= 0) return nullptr;
    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < len; i++) {
        long long x; cin >> x;
        Node* nn = new Node(x);
        if (!head) head = tail = nn;
        else { tail->next = nn; tail = nn; }
    }
    return head;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    Node* l1 = readList(n);
    Node* l2 = readList(m);

    Node dummy(0);
    Node* tail = &dummy;

    while (l1 && l2) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }
    tail->next = (l1 ? l1 : l2);

    Node* p = dummy.next;
    bool first = true;
    while (p) {
        if (!first) cout << " ";
        cout << p->val;
        first = false;
        p = p->next;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Dummy Sentinel & In-Place Node Splicing.","timeComplexity":"O(N + M)","spaceComplexity":"O(1) auxiliary","misconceptions":["Creating deep copies of nodes which violates O(1) space."]}'::jsonb,
    'O(N + M)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-008';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-008-TC-1', 'LL-008', '3 3\n1 2 4\n1 3 4', '1 1 2 3 4 4', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-008-TC-2', 'LL-008', '3 2
1 2 3
4 5
0', '1 2 3 4 5\n', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-008-TC-3', 'LL-008', '2 2
1 2
3 4
1', '1 2 3 4\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-008-TC-4', 'LL-008', '1 1
10
20
0', '10 20\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: LL-009 - Cache Eviction Manager: Remove N-th Node From End in One Pass
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-009', 'lru-eviction-remove-nth-from-end', 'Cache Eviction Manager: Remove N-th Node From End in One Pass', 'Linked Lists', 'Two Pointers', 'intermediate', 'practice',
    ARRAY['N-Step Offset Leader & Follower Pointers', 'PATTERN', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master N-Step Offset Leader & Follower Pointers for placement interviews at Amazon, Adobe, Morgan Stanley.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A cache eviction pipeline must evict the N-th oldest record from the tail of a linked page sequence. Accomplish the removal in a single traversal pass without calculating total list length in advance.

### Problem Statement
Given a singly linked list and integer K, remove the K-th node from the end of the list and print the resulting list.', 'First line: len K.\nSecond line: len space-separated integers.', 'Print the modified list.', '["1 <= K <= len <= 200000"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Remove Kth from end in one pass.
    return 0;
}', '{"profile":"offset-pointer-window","conceptMapNode":"ll-two-pointers"}'::jsonb, '{"companies":["Amazon","Adobe","Morgan Stanley"],"recommendedNextId":"LL-010"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-009';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-009', 1, 'Advance fast pointer K+1 steps from dummy, then advance fast and slow together.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-009', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;

    Node dummy(0);
    Node* tail = &dummy;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        tail->next = new Node(x);
        tail = tail->next;
    }

    Node* fast = &dummy;
    Node* slow = &dummy;

    for (int i = 0; i <= k; i++) fast = fast->next;

    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }

    Node* toDelete = slow->next;
    slow->next = slow->next->next;
    delete toDelete;

    Node* p = dummy.next;
    bool first = true;
    while (p) {
        if (!first) cout << " ";
        cout << p->val;
        first = false;
        p = p->next;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using N-Step Offset Leader & Follower Pointers.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Failing when K equals the length of the list (removing the head node)."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-009';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-009-TC-1', 'LL-009', '5 2\n1 2 3 4 5', '1 2 3 5', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-009-TC-2', 'LL-009', '1 1\n1', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-009-TC-3', 'LL-009', '4
1 2 3 4
0', '2 3 4\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-009-TC-4', 'LL-009', '4
1 2 3 4
4', '2 3 4\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: LL-010 - Packet Checksum Mirror: Verify Palindromic Linked List
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-010', 'packet-checksum-palindrome-list', 'Packet Checksum Mirror: Verify Palindromic Linked List', 'Linked Lists', 'Palindrome', 'intermediate', 'practice',
    ARRAY['Midpoint Bisection + In-Place Half Inversion + Dual Comparison', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Midpoint Bisection + In-Place Half Inversion + Dual Comparison for placement interviews at Meta, Apple, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A high-speed router parses symmetric telemetry packet payloads structured as singly linked lists. Verify whether the sequence is a palindrome in O(N) time and strictly O(1) auxiliary space.

### Problem Statement
Given a singly linked list, return YES if it is a palindrome, otherwise NO. Use O(N) time and O(1) extra space.', 'First line: N.\nSecond line: N space-separated integers.', 'Print YES or NO.', '["1 <= N <= 200000"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Verify palindrome linked list in O(1) auxiliary space.
    return 0;
}', '{"profile":"linked-list-palindrome-split-reverse","conceptMapNode":"ll-reversal"}'::jsonb, '{"companies":["Meta","Apple","Microsoft"],"recommendedNextId":"LL-011"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-010';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-010', 1, '1. Find midpoint using fast/slow. 2. Reverse second half. 3. Compare both halves.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-010', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* curr = head;
    while (curr) {
        Node* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        Node* nn = new Node(x);
        if (!head) head = tail = nn;
        else { tail->next = nn; tail = nn; }
    }

    if (!head || !head->next) {
        cout << "YES\\n";
        return 0;
    }

    Node* slow = head;
    Node* fast = head;
    while (fast->next && fast->next->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    Node* secondHalf = reverseList(slow->next);
    Node* p1 = head;
    Node* p2 = secondHalf;
    bool isPal = true;
    while (p2) {
        if (p1->val != p2->val) {
            isPal = false;
            break;
        }
        p1 = p1->next;
        p2 = p2->next;
    }

    cout << (isPal ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Midpoint Bisection + In-Place Half Inversion + Dual Comparison.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Copying values into a std::vector, violating the O(1) space interview condition."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-010';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-010-TC-1', 'LL-010', '4\n1 2 2 1', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-010-TC-2', 'LL-010', '2\n1 2', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-010-TC-3', 'LL-010', '4
3 1 4 2', 'NO\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-010-TC-4', 'LL-010', '2
10 5', 'NO\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-010-TC-5', 'LL-010', '1
7', 'YES\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: LL-011 - Reference Counter: Intersection Node of Two Converging Chains
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-011', 'shared-memory-reference-intersection', 'Reference Counter: Intersection Node of Two Converging Chains', 'Linked Lists', 'Intersection', 'advanced', 'master',
    ARRAY['Length Equalization / Cyclic Two-Pointer Switch', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Length Equalization / Cyclic Two-Pointer Switch for placement interviews at Amazon, Microsoft, Goldman Sachs.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A garbage collector checks shared memory pointer graphs. Two independent pointer chains merge into a shared common tail of objects. Locate the exact memory address (value) of the intersection node where they merge in O(N+M) time and O(1) space.

### Problem Statement
Find the node at which two singly linked lists intersect. If they do not intersect, print NONE.', 'Line 1: lenA lenB skipA skipB.\nLine 2: lenA values.\nLine 3: lenB values.', 'Print the value of the intersection node, or NONE.', '["1 <= lenA, lenB <= 200000","0 <= skipA <= lenA","0 <= skipB <= lenB"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Find intersection node in O(1) space.
    return 0;
}', '{"profile":"converging-dual-linked-chain","conceptMapNode":"ll-merging"}'::jsonb, '{"companies":["Amazon","Microsoft","Goldman Sachs"],"recommendedNextId":"LL-012"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-011';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-011', 1, 'When pointer A reaches end of list A, redirect to head B; similarly for pointer B.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-011', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int lenA, lenB, skipA, skipB;
    if (!(cin >> lenA >> lenB >> skipA >> skipB)) return 0;

    vector<Node*> a(lenA), b(lenB);
    for (int i = 0; i < lenA; i++) {
        long long x; cin >> x;
        a[i] = new Node(x);
        if (i > 0) a[i - 1]->next = a[i];
    }
    for (int i = 0; i < lenB; i++) {
        long long x; cin >> x;
        b[i] = new Node(x);
        if (i > 0) b[i - 1]->next = b[i];
    }

    if (skipA < lenA && skipB < lenB) {
        if (skipB > 0) b[skipB - 1]->next = a[skipA];
    }

    Node* pA = a[0];
    Node* pB = b[0];

    while (pA != pB) {
        pA = (pA ? pA->next : b[0]);
        pB = (pB ? pB->next : a[0]);
    }

    if (pA) cout << pA->val << "\\n";
    else cout << "NONE\\n";
    return 0;
}', '{"approach":"Optimal solution using Length Equalization / Cyclic Two-Pointer Switch.","timeComplexity":"O(N + M)","spaceComplexity":"O(1) auxiliary","misconceptions":["Comparing node values instead of memory node identities (addresses)."]}'::jsonb,
    'O(N + M)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-011';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-011-TC-1', 'LL-011', '5 6 2 3\n4 1 8 4 5\n5 6 1 8 4 5', '8', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-011-TC-2', 'LL-011', '1
9', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-011-TC-3', 'LL-011', '2
9 9', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-011-TC-4', 'LL-011', '3
1 2 3', 'NONE\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: LL-012 - Packet Batching: Reverse Nodes in K-Group Sub-Lists
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'LL-012', 'streaming-batch-reverse-k-group', 'Packet Batching: Reverse Nodes in K-Group Sub-Lists', 'Linked Lists', 'Linked List Reversal', 'advanced', 'master',
    ARRAY['Modular Subsegment Inversion & Tail Splicing', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Modular Subsegment Inversion & Tail Splicing for placement interviews at Google, Meta, Amazon.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A high-throughput network switch processes incoming packets in fixed chunks of size K. Each block of K consecutive packets must be reversed before retransmission to match receiver frame format. If fewer than K packets remain at the tail, leave them unmodified.

### Problem Statement
Reverse the nodes of a linked list k at a time and return its modified list. Nodes remaining less than k must stay in original order.', 'First line: N K.\nSecond line: N space-separated integers.', 'Print modified list nodes separated by spaces.', '["1 <= K <= N <= 200000"]'::jsonb,
    '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Reverse nodes in k-group.
    return 0;
}', '{"profile":"k-group-modular-reversal","conceptMapNode":"ll-reversal"}'::jsonb, '{"companies":["Google","Meta","Amazon"],"recommendedNextId":"STK-001"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'LL-012';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('LL-012', 1, 'Identify the K-th node first. If it exists, reverse the range [groupPrev->next, kth].');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'LL-012', 'cpp17', '#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node* next;
    Node(long long x) : val(x), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;

    Node dummy(0);
    Node* tail = &dummy;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        tail->next = new Node(x);
        tail = tail->next;
    }

    Node* groupPrev = &dummy;
    while (true) {
        Node* kth = groupPrev;
        for (int i = 0; i < k && kth; i++) kth = kth->next;
        if (!kth) break;

        Node* groupNext = kth->next;
        Node* prev = groupNext;
        Node* curr = groupPrev->next;
        while (curr != groupNext) {
            Node* tmp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = tmp;
        }

        Node* tmp = groupPrev->next;
        groupPrev->next = kth;
        groupPrev = tmp;
    }

    Node* p = dummy.next;
    bool first = true;
    while (p) {
        if (!first) cout << " ";
        cout << p->val;
        first = false;
        p = p->next;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Modular Subsegment Inversion & Tail Splicing.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Accidentally reversing trailing nodes when fewer than K remain."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'LL-012';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-012-TC-1', 'LL-012', '5 2\n1 2 3 4 5', '2 1 4 3 5', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-012-TC-2', 'LL-012', '5 3\n1 2 3 4 5', '3 2 1 4 5', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-012-TC-3', 'LL-012', '2
2
1 3
2 4', '3 1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-012-TC-4', 'LL-012', '1
3
1 2 3', '1\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'LL-012-TC-5', 'LL-012', '3
1 1 1
3
2
1', '1 1 3\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STK-001 - Embedded MCU Call Stack: Fixed-Capacity LIFO with Safe Bounds
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-001', 'microcontroller-fixed-lifo-stack', 'Embedded MCU Call Stack: Fixed-Capacity LIFO with Safe Bounds', 'Stacks', 'Stack Operations', 'beginner', 'learn',
    ARRAY['LIFO Top-Pointer Index Invariant', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master LIFO Top-Pointer Index Invariant for placement interviews at Qualcomm, Bosch, Intel.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An embedded microcontroller firmware runtime manages a fixed-size hardware execution stack. To avoid stack overflow or underflow crashes, implement safe push, pop, top, and isEmpty operations without dynamic heap allocations.

### Problem Statement
Implement a stack of capacity C. Process Q operations: ''push X'' (print OVERFLOW if full), ''pop'' (print UNDERFLOW if empty, else print popped value), ''top'' (print EMPTY if empty, else print top value), ''empty'' (print YES or NO).', 'First line: capacity C and number of queries Q.\nNext Q lines: operations.', 'Print the response for each pop, top, empty, or overflow event on a separate line.', '["1 <= C <= 100000","1 <= Q <= 200000"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement fixed capacity stack with boundary checks.
    return 0;
}', '{"profile":"stack-vertical-lifo-push-pop","conceptMapNode":"stk-operations"}'::jsonb, '{"companies":["Qualcomm","Bosch","Intel"],"recommendedNextId":"STK-002"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-001';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-001', 1, 'topIdx = -1 indicates empty stack. topIdx = C - 1 indicates full stack.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-001', 'cpp17', '#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    if (!(cin >> c >> q)) return 0;

    vector<long long> st(c);
    int topIdx = -1;

    while (q--) {
        string op; cin >> op;
        if (op == "push") {
            long long x; cin >> x;
            if (topIdx + 1 >= c) {
                cout << "OVERFLOW\\n";
            } else {
                st[++topIdx] = x;
            }
        } else if (op == "pop") {
            if (topIdx == -1) {
                cout << "UNDERFLOW\\n";
            } else {
                cout << st[topIdx--] << "\\n";
            }
        } else if (op == "top") {
            if (topIdx == -1) {
                cout << "EMPTY\\n";
            } else {
                cout << st[topIdx] << "\\n";
            }
        } else if (op == "empty") {
            cout << (topIdx == -1 ? "YES" : "NO") << "\\n";
        }
    }
    return 0;
}', '{"approach":"Optimal solution using LIFO Top-Pointer Index Invariant.","timeComplexity":"O(1) per operation","spaceComplexity":"O(C)","misconceptions":["Forgetting to check boundary before incrementing/decrementing top pointer."]}'::jsonb,
    'O(1) per operation', 'O(C)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-001';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-001-TC-1', 'STK-001', '2 6\npush 10\npush 20\npush 30\ntop\npop\nempty', 'OVERFLOW\n20\n20\nNO', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-001-TC-2', 'STK-001', '()', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-001-TC-3', 'STK-001', '([)]', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-001-TC-4', 'STK-001', '{[]}', '', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: STK-002 - Text Editor Buffer: Reverse String Using Explicit Stack Frame
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-002', 'text-editor-reversal-stack', 'Text Editor Buffer: Reverse String Using Explicit Stack Frame', 'Stacks', 'Stack Operations', 'beginner', 'learn',
    ARRAY['LIFO Inversion Invariant', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master LIFO Inversion Invariant for placement interviews at TCS Digital, Infosys, Wipro.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A text editor buffer demonstrates the fundamental Last-In-First-Out nature of execution stack frames. Push all characters of string S onto a stack, then pop them all to construct the reversed string.

### Problem Statement
Given string S, use a stack to reverse the string. Output the reversed string.', 'A single line containing string S.', 'Print the reversed string.', '["1 <= length(S) <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Reverse string using stack.
    return 0;
}', '{"profile":"stack-push-pop-reversal","conceptMapNode":"stk-operations"}'::jsonb, '{"companies":["TCS Digital","Infosys","Wipro"],"recommendedNextId":"STK-003"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-002';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-002', 1, 'Push all elements, then repeatedly read st.top() and st.pop().');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-002', 'cpp17', '#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    stack<char> st;
    for (char c : s) st.push(c);

    string res = "";
    while (!st.empty()) {
        res += st.top();
        st.pop();
    }
    cout << res << "\\n";
    return 0;
}', '{"approach":"Optimal solution using LIFO Inversion Invariant.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Calling st.pop() without checking st.empty()."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-002';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-002-TC-1', 'STK-002', 'AlgoPath', 'htaPoglA', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-002-TC-2', 'STK-002', 'TraceON', 'NOecarT', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-002-TC-3', 'STK-002', '1
99', '1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-002-TC-4', 'STK-002', '4
5 4 3 2', '4\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-002-TC-5', 'STK-002', '4
1 2 3 4', '4\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STK-003 - IDE Syntax Linter: Balanced Parentheses & Code Brackets
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-003', 'ide-syntax-linter-balanced-brackets', 'IDE Syntax Linter: Balanced Parentheses & Code Brackets', 'Stacks', 'Expression Matching', 'beginner', 'learn',
    ARRAY['LIFO Bracket Pair Matching', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master LIFO Bracket Pair Matching for placement interviews at Microsoft, Adobe, Amazon.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A code editor syntax highlighter verifies bracket integrity for C++ source code containing ''('', '')'', ''{'', ''}'', ''['', and '']''. A closing bracket must close the most recently opened matching bracket.

### Problem Statement
Given a bracket string S, determine if it is valid. Print YES if balanced, otherwise NO.', 'A single line containing bracket string S.', 'Print YES or NO.', '["1 <= length(S) <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Verify balanced parentheses.
    return 0;
}', '{"profile":"bracket-match-lifo-stack","conceptMapNode":"stk-expression-matching"}'::jsonb, '{"companies":["Microsoft","Adobe","Amazon"],"recommendedNextId":"STK-004"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-003';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-003', 1, 'Push open brackets. When seeing closing bracket, verify top matches.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-003', 'cpp17', '#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    stack<char> st;
    bool valid = true;

    for (char c : s) {
        if (c == ''('' || c == ''{'' || c == ''['') {
            st.push(c);
        } else {
            if (st.empty()) {
                valid = false;
                break;
            }
            char top = st.top();
            st.pop();
            if ((c == '')'' && top != ''('') ||
                (c == ''}'' && top != ''{'') ||
                (c == '']'' && top != ''['')) {
                valid = false;
                break;
            }
        }
    }

    if (!st.empty()) valid = false;

    cout << (valid ? "YES" : "NO") << "\\n";
    return 0;
}', '{"approach":"Optimal solution using LIFO Bracket Pair Matching.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Forgetting to check if stack is empty at the end (e.g. ''((('' is invalid)."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-003';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-1', 'STK-003', '()[]{}', 'YES', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-2', 'STK-003', '(]', 'NO', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-3', 'STK-003', '([)]', 'NO', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-4', 'STK-003', '{[]}', 'YES', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-5', 'STK-003', '1
10', 'NO\n', 'hidden', 5
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-6', 'STK-003', '3
3 2 1', 'NO\n', 'hidden', 6
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-003-TC-7', 'STK-003', '4
1 2 3 4', 'NO\n', 'hidden', 7
);

-- -------------------------------------------------------------------------
-- Problem: STK-004 - CLI Path Cleaner: Remove All Adjacent Duplicate Characters
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-004', 'cli-path-cleaner-duplicate-reduction', 'CLI Path Cleaner: Remove All Adjacent Duplicate Characters', 'Stacks', 'Stack Compaction', 'beginner', 'learn',
    ARRAY['Greedy Stack Cancellation', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Greedy Stack Cancellation for placement interviews at Amazon, Bloomberg, Oracle.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A Linux terminal shell normalizes file system tokens. Repeated adjacent matching tokens collide and cancel each other out recursively. Clean the string until no adjacent identical duplicates remain.

### Problem Statement
Given string S of lowercase letters, repeatedly remove adjacent pairs of duplicate characters until no two adjacent characters match. Print the final string or EMPTY.', 'A single line containing string S.', 'Print final string or EMPTY.', '["1 <= length(S) <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Stack-based adjacent duplicate removal.
    return 0;
}', '{"profile":"stack-adjacent-cancellation","conceptMapNode":"stk-operations"}'::jsonb, '{"companies":["Amazon","Bloomberg","Oracle"],"recommendedNextId":"STK-005"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-004';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-004', 1, 'Use a string as a stack. If st.back() == c, pop_back(); otherwise push_back(c).');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-004', 'cpp17', '#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;

    string st = "";
    for (char c : s) {
        if (!st.empty() && st.back() == c) {
            st.pop_back();
        } else {
            st.push_back(c);
        }
    }

    if (st.empty()) cout << "EMPTY\\n";
    else cout << st << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Greedy Stack Cancellation.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Using string replacements in a loop which causes O(N^2) quadratic blowup."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-004';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-004-TC-1', 'STK-004', 'abbaca', 'ca', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-004-TC-2', 'STK-004', 'azxxzy', 'ay', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-004-TC-3', 'STK-004', '3
push 5
push 2
getMin', '3\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-004-TC-4', 'STK-004', '4
push 10
push 20
pop
getMin', '4\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-004-TC-5', 'STK-004', '2
push -5
getMin', '2\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STK-005 - Meteorological Forecast: Next Greater Temperature Reading
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-005', 'weather-forecast-next-greater-temp', 'Meteorological Forecast: Next Greater Temperature Reading', 'Stacks', 'Monotonic Stack', 'intermediate', 'practice',
    ARRAY['Monotonic Decreasing Stack (Next Greater Element)', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Monotonic Decreasing Stack (Next Greater Element) for placement interviews at Google, Amazon, Flipkart.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A weather monitoring system logs daily temperatures. For each day, determine how many days a meteorologist must wait until a strictly warmer temperature occurs. If no warmer day exists in the future, output 0.

### Problem Statement
Given an array of N daily temperatures, for each day output the number of days until the next warmer day. If none, output 0.', 'First line: N.\nSecond line: N integers.', 'Print N space-separated integers.', '["1 <= N <= 200000","-100 <= T[i] <= 100"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Monotonic stack next greater element.
    return 0;
}', '{"profile":"monotonic-decreasing-stack","conceptMapNode":"stk-monotonic-stack"}'::jsonb, '{"companies":["Google","Amazon","Flipkart"],"recommendedNextId":"STK-006"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-005';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-005', 1, 'Stack maintains indices of days with strictly decreasing temperatures.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-005', 'cpp17', '#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];

    vector<int> ans(n, 0);
    stack<int> st; // stores indices

    for (int i = 0; i < n; i++) {
        while (!st.empty() && t[i] > t[st.top()]) {
            int prevIdx = st.top();
            st.pop();
            ans[prevIdx] = i - prevIdx;
        }
        st.push(i);
    }

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << ans[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Monotonic Decreasing Stack (Next Greater Element).","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Using nested for-loops O(N^2) which TLEs on 200,000 items."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-005';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-005-TC-1', 'STK-005', '8\n73 74 75 71 69 72 76 73', '1 1 4 2 1 1 0 0', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-005-TC-2', 'STK-005', '4\n30 40 50 60', '1 1 1 0', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-005-TC-3', 'STK-005', '3
1 2 3', '1 1 0\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-005-TC-4', 'STK-005', '1
100', '0\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-005-TC-5', 'STK-005', '4
10 20 30 40', '1 1 1 0\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STK-006 - Wall Street Market Spurt: Daily Stock Span Invariant
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-006', 'wall-street-daily-stock-span', 'Wall Street Market Spurt: Daily Stock Span Invariant', 'Stacks', 'Monotonic Stack', 'intermediate', 'practice',
    ARRAY['Monotonic Stack Previous Greater Index Lookup', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Monotonic Stack Previous Greater Index Lookup for placement interviews at Goldman Sachs, Morgan Stanley, DE Shaw.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A quantitative equity desk calculates the ''span'' of daily stock prices. The span of price on day i is defined as the maximum number of consecutive days just before and including day i where price was <= price[i].

### Problem Statement
Given daily stock prices for N days, compute the span for every day in O(N) total time.', 'First line: N.\nSecond line: N space-separated prices.', 'Print N space-separated span integers.', '["1 <= N <= 200000","1 <= price[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Compute stock span in O(N).
    return 0;
}', '{"profile":"monotonic-stack-span-tracker","conceptMapNode":"stk-monotonic-stack"}'::jsonb, '{"companies":["Goldman Sachs","Morgan Stanley","DE Shaw"],"recommendedNextId":"STK-007"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-006';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-006', 1, 'Pop all prices <= current price. The remaining top is the nearest greater element to the left.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-006', 'cpp17', '#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> prices(n);
    for (int i = 0; i < n; i++) cin >> prices[i];

    vector<int> span(n);
    stack<int> st; // stores indices of previous greater elements

    for (int i = 0; i < n; i++) {
        while (!st.empty() && prices[st.top()] <= prices[i]) {
            st.pop();
        }
        span[i] = (st.empty() ? (i + 1) : (i - st.top()));
        st.push(i);
    }

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << span[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Monotonic Stack Previous Greater Index Lookup.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Counting backwards linearly on each day (O(N^2) worst-case on sorted inputs)."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-006';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-006-TC-1', 'STK-006', '7\n100 80 60 70 60 75 85', '1 1 1 2 1 4 6', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-006-TC-2', 'STK-006', '2
10 5', '1 1\n', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-006-TC-3', 'STK-006', '3
1 2 3', '1 2 3\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-006-TC-4', 'STK-006', '4
4 3 2 1', '1 1 1 1\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: STK-007 - Compiler AST Evaluator: Reverse Polish Notation (Postfix)
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-007', 'compiler-reverse-polish-evaluator', 'Compiler AST Evaluator: Reverse Polish Notation (Postfix)', 'Stacks', 'Stack-Based Evaluation', 'intermediate', 'practice',
    ARRAY['LIFO Arithmetic Operand Stack', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master LIFO Arithmetic Operand Stack for placement interviews at Adobe, Apple, Google.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A compiler backend parses mathematical expressions represented in Reverse Polish Notation (Postfix format). Evaluate the expression tree where operators (+, -, *, /) follow their operands.

### Problem Statement
Evaluate the arithmetic value of an RPN expression tokens array of size N using 64-bit integer arithmetic with standard integer truncation towards zero.', 'First line: N.\nSecond line: N space-separated tokens.', 'Print the final evaluated integer.', '["1 <= N <= 200000","Valid RPN expressions only"]'::jsonb,
    '#include <iostream>
#include <string>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Evaluate RPN expression.
    return 0;
}', '{"profile":"postfix-evaluator-stack","conceptMapNode":"stk-evaluation"}'::jsonb, '{"companies":["Adobe","Apple","Google"],"recommendedNextId":"STK-008"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-007';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-007', 1, 'Remember operand order: first popped is right operand ''b'', second popped is left operand ''a''.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-007', 'cpp17', '#include <iostream>
#include <string>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    stack<long long> st;
    for (int i = 0; i < n; i++) {
        string token; cin >> token;
        if (token == "+" || token == "-" || token == "*" || token == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (token == "+") st.push(a + b);
            else if (token == "-") st.push(a - b);
            else if (token == "*") st.push(a * b);
            else if (token == "/") st.push(a / b);
        } else {
            st.push(stoll(token));
        }
    }
    cout << st.top() << "\\n";
    return 0;
}', '{"approach":"Optimal solution using LIFO Arithmetic Operand Stack.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Swapping operands in subtraction and division (e.g. b - a instead of a - b)."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-007';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-007-TC-1', 'STK-007', '5\n2 1 + 3 *', '9', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-007-TC-2', 'STK-007', '5\n4 13 5 / +', '6', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-007-TC-3', 'STK-007', '2
10 20', '20\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-007-TC-4', 'STK-007', '4
2 1 5 6', '6\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-007-TC-5', 'STK-007', '1
5', '5\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STK-008 - Transaction Watcher: Design a Constant-Time O(1) Min-Stack
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-008', 'transaction-min-stack-o1', 'Transaction Watcher: Design a Constant-Time O(1) Min-Stack', 'Stacks', 'Stack Operations', 'intermediate', 'practice',
    ARRAY['Auxiliary Min-Tracking Invariant', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Auxiliary Min-Tracking Invariant for placement interviews at Amazon, Microsoft, Bloomberg.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A high-frequency financial trading ledger supports fast auditing queries. In addition to standard LIFO push and pop, the system must report the minimum transaction value currently in the stack in strictly O(1) time.

### Problem Statement
Implement a MinStack supporting ''push X'', ''pop'', ''top'', and ''getMin'', all running in O(1) time.', 'First line: Q.\nNext Q lines: queries.', 'Print the output for each pop, top, or getMin query.', '["1 <= Q <= 200000","-10^9 <= X <= 10^9"]'::jsonb,
    '#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement MinStack in O(1).
    return 0;
}', '{"profile":"dual-stack-min-tracker","conceptMapNode":"stk-operations"}'::jsonb, '{"companies":["Amazon","Microsoft","Bloomberg"],"recommendedNextId":"STK-009"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-008';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-008', 1, 'Maintain an auxiliary minStack storing the minimum seen so far.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-008', 'cpp17', '#include <iostream>
#include <stack>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    if (!(cin >> q)) return 0;

    stack<long long> valStack;
    stack<long long> minStack;

    while (q--) {
        string op; cin >> op;
        if (op == "push") {
            long long x; cin >> x;
            valStack.push(x);
            if (minStack.empty() || x <= minStack.top()) {
                minStack.push(x);
            }
        } else if (op == "pop") {
            if (!valStack.empty()) {
                if (valStack.top() == minStack.top()) {
                    minStack.pop();
                }
                valStack.pop();
            }
        } else if (op == "top") {
            if (!valStack.empty()) cout << valStack.top() << "\\n";
        } else if (op == "getMin") {
            if (!minStack.empty()) cout << minStack.top() << "\\n";
        }
    }
    return 0;
}', '{"approach":"Optimal solution using Auxiliary Min-Tracking Invariant.","timeComplexity":"O(1) for all operations","spaceComplexity":"O(N)","misconceptions":["Iterating through the stack on getMin (taking O(N) instead of O(1))."]}'::jsonb,
    'O(1) for all operations', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-008';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-008-TC-1', 'STK-008', '7\npush -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin', '-3\n0\n-2', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-008-TC-2', 'STK-008', '3
2 1 2', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-008-TC-3', 'STK-008', '4
3 0 2 0', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-008-TC-4', 'STK-008', '2
1 2', '', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: STK-009 - Computer Vision Skyline: Largest Rectangle in Histogram
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-009', 'computer-vision-largest-rectangle-histogram', 'Computer Vision Skyline: Largest Rectangle in Histogram', 'Stacks', 'Monotonic Stack', 'advanced', 'master',
    ARRAY['Monotonic Increasing Stack & Boundary Expansion', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Monotonic Increasing Stack & Boundary Expansion for placement interviews at Google, Meta, Uber.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A computer vision obstacle detector maps lidar depth scans into a histogram of bar heights. Find the area of the largest contiguous rectangular obstacle boundary contained within the histogram.

### Problem Statement
Given an array of N non-negative integers representing histogram bar heights where width of each bar is 1, find the area of the largest rectangle in the histogram in O(N) time.', 'First line: N.\nSecond line: N space-separated integers.', 'Print the maximum rectangle area.', '["1 <= N <= 200000","0 <= heights[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Largest rectangle in histogram in O(N).
    return 0;
}', '{"profile":"histogram-monotonic-stack-area","conceptMapNode":"stk-monotonic-stack"}'::jsonb, '{"companies":["Google","Meta","Uber"],"recommendedNextId":"STK-010"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-009';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-009', 1, 'Push indices onto an increasing stack. When popped, width extends from st.top()+1 to i-1.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-009', 'cpp17', '#include <iostream>
#include <vector>
#include <stack>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];

    stack<int> st;
    long long maxArea = 0;

    for (int i = 0; i <= n; i++) {
        long long currH = (i == n ? 0 : h[i]);
        while (!st.empty() && currH < h[st.top()]) {
            long long height = h[st.top()];
            st.pop();
            long long width = st.empty() ? i : (i - st.top() - 1);
            maxArea = max(maxArea, height * width);
        }
        st.push(i);
    }

    cout << maxArea << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Monotonic Increasing Stack & Boundary Expansion.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Expanding left and right for every bar independently (O(N^2))."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-009';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-009-TC-1', 'STK-009', '6\n2 1 5 6 2 3', '10', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-009-TC-2', 'STK-009', '2\n2 4', '4', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-009-TC-3', 'STK-009', '4
1 2 3 4', '6\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-009-TC-4', 'STK-009', '3
4 2 3', '6\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-009-TC-5', 'STK-009', '2
5 5', '10\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: STK-010 - Reservoir Hydrology: Trapping Rainwater Simulation
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'STK-010', 'reservoir-terrain-trapping-rainwater', 'Reservoir Hydrology: Trapping Rainwater Simulation', 'Stacks', 'Monotonic Stack', 'advanced', 'master',
    ARRAY['Monotonic Decreasing Stack Horizontal Basin Infilling', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Monotonic Decreasing Stack Horizontal Basin Infilling for placement interviews at Google, Amazon, Goldman Sachs.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A civil hydrology simulation models rainwater trapping across elevation profiles. Given an elevation map where each bar has width 1, compute how much total water it can trap after heavy rainfall.

### Problem Statement
Given N non-negative integers representing an elevation map, compute total trapped rainwater in O(N) time and O(1) or O(N) space.', 'First line: N.\nSecond line: N non-negative integers.', 'Print total units of trapped water.', '["1 <= N <= 200000","0 <= elevation[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Trapping rainwater in O(N).
    return 0;
}', '{"profile":"water-infilling-two-pointers","conceptMapNode":"stk-monotonic-stack"}'::jsonb, '{"companies":["Google","Amazon","Goldman Sachs"],"recommendedNextId":"QUE-001"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'STK-010';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('STK-010', 1, 'Use two pointers moving inwards. Water trapped at left depends on min(leftMax, rightMax).');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'STK-010', 'cpp17', '#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];

    int left = 0, right = n - 1;
    long long leftMax = 0, rightMax = 0;
    long long totalWater = 0;

    while (left < right) {
        if (h[left] <= h[right]) {
            if (h[left] >= leftMax) leftMax = h[left];
            else totalWater += (leftMax - h[left]);
            left++;
        } else {
            if (h[right] >= rightMax) rightMax = h[right];
            else totalWater += (rightMax - h[right]);
            right--;
        }
    }

    cout << totalWater << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Monotonic Decreasing Stack Horizontal Basin Infilling.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Assuming water level is determined by immediate adjacent bars rather than global boundaries."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'STK-010';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-010-TC-1', 'STK-010', '12\n0 1 0 2 1 0 1 3 2 1 2 1', '6', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-010-TC-2', 'STK-010', '6\n4 2 0 3 2 5', '9', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-010-TC-3', 'STK-010', '2
3 4', '0\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-010-TC-4', 'STK-010', '4
1 2 3 4', '0\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'STK-010-TC-5', 'STK-010', '1
7', '0\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: QUE-001 - Network NIC Controller: Circular Ring Buffer FIFO Queue
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-001', 'network-nic-circular-ring-buffer', 'Network NIC Controller: Circular Ring Buffer FIFO Queue', 'Queues & Deques', 'Circular Queue', 'beginner', 'learn',
    ARRAY['Modulo Ring Buffer Pointer Wrap-Around', 'CONCEPT', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Modulo Ring Buffer Pointer Wrap-Around for placement interviews at Cisco, Intel, Qualcomm.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A network interface card (NIC) DMA controller buffers incoming Ethernet frames into fixed hardware ring buffer memory. When packets arrive, they enqueue at the rear; when the OS reads them, they dequeue from the front. If full, reject incoming frames.

### Problem Statement
Design a circular queue of fixed capacity C. Process Q operations: ''enqueue X'' (print OVERFLOW if full, else OK), ''dequeue'' (print UNDERFLOW if empty, else popped value), ''front'' (print EMPTY if empty, else front value), ''rear'' (print EMPTY if empty, else rear value).', 'First line: capacity C and number of queries Q.\nNext Q lines: operations.', 'Print the result of each operation on a separate line.', '["1 <= C <= 100000","1 <= Q <= 200000"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement circular ring buffer queue.
    return 0;
}', '{"profile":"circular-ring-buffer-wheel","conceptMapNode":"que-circular"}'::jsonb, '{"companies":["Cisco","Intel","Qualcomm"],"recommendedNextId":"QUE-002"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-001';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-001', 1, 'rear = (rear + 1) % C and front = (front + 1) % C ensure circular wrap-around.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-001', 'cpp17', '#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    if (!(cin >> c >> q)) return 0;

    vector<long long> queue(c);
    int front = 0, rear = -1, count = 0;

    while (q--) {
        string op; cin >> op;
        if (op == "enqueue") {
            long long x; cin >> x;
            if (count == c) {
                cout << "OVERFLOW\\n";
            } else {
                rear = (rear + 1) % c;
                queue[rear] = x;
                count++;
                cout << "OK\\n";
            }
        } else if (op == "dequeue") {
            if (count == 0) {
                cout << "UNDERFLOW\\n";
            } else {
                cout << queue[front] << "\\n";
                front = (front + 1) % c;
                count--;
            }
        } else if (op == "front") {
            if (count == 0) cout << "EMPTY\\n";
            else cout << queue[front] << "\\n";
        } else if (op == "rear") {
            if (count == 0) cout << "EMPTY\\n";
            else cout << queue[rear] << "\\n";
        }
    }
    return 0;
}', '{"approach":"Optimal solution using Modulo Ring Buffer Pointer Wrap-Around.","timeComplexity":"O(1) per operation","spaceComplexity":"O(C)","misconceptions":["Allowing rear to overwrite front without tracking count or capacity."]}'::jsonb,
    'O(1) per operation', 'O(C)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-001';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-001-TC-1', 'QUE-001', '3 7\nenqueue 1\nenqueue 2\nenqueue 3\nenqueue 4\nfront\ndequeue\nenqueue 4', 'OK\nOK\nOK\nOVERFLOW\n1\n1\nOK', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-001-TC-2', 'QUE-001', '3
1 2 3', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-001-TC-3', 'QUE-001', '1
50', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-001-TC-4', 'QUE-001', '4
10 20 30 40', '', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: QUE-002 - Helpdesk Ticket Dispatcher: FIFO Support Simulation
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-002', 'customer-support-fifo-ticket-simulation', 'Helpdesk Ticket Dispatcher: FIFO Support Simulation', 'Queues & Deques', 'Queue Simulation', 'beginner', 'learn',
    ARRAY['FIFO Invariant Scheduling', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master FIFO Invariant Scheduling for placement interviews at Zendesk, TCS Digital, Cognizant.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A customer support desk ingests customer inquiry tickets. Given a stream of ticket arrival times and processing durations, simulate customer service in strict First-In-First-Out order, printing each ticket''s waiting time.

### Problem Statement
Given N tickets with arrival time A[i] and service duration D[i] sorted by arrival time, compute the waiting time for each customer (time spent waiting in queue before service begins). Single agent working continuously.', 'First line: N.\nNext N lines: A[i] D[i].', 'Print N space-separated waiting times.', '["1 <= N <= 200000","0 <= A[i], D[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Simulate FIFO queue waiting times.
    return 0;
}', '{"profile":"fifo-timeline-queue","conceptMapNode":"que-simulation"}'::jsonb, '{"companies":["Zendesk","TCS Digital","Cognizant"],"recommendedNextId":"QUE-003"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-002';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-002', 1, 'Agent becomes available at max(currentAvailableTime, arrival) + duration.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-002', 'cpp17', '#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    long long currentAvailableTime = 0;
    for (int i = 0; i < n; i++) {
        long long arrival, duration;
        cin >> arrival >> duration;

        long long startTime = max(currentAvailableTime, arrival);
        long long waitTime = startTime - arrival;
        currentAvailableTime = startTime + duration;

        if (i) cout << " ";
        cout << waitTime;
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using FIFO Invariant Scheduling.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Assuming the agent is always busy (forgetting idle periods between arrivals)."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-002';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-002-TC-1', 'QUE-002', '3\n1 2\n2 5\n4 3', '0 1 4', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-002-TC-2', 'QUE-002', '3
push 10
push 20
pop', '0 1 2\n', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-002-TC-3', 'QUE-002', '2
push 5
peek', '0 1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-002-TC-4', 'QUE-002', '4
push 1
push 2
peek
pop', '0 1 2 3\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: QUE-003 - Hardware ALU Emulation: Queue Using Two Stacks
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-003', 'hardware-queue-using-two-stacks', 'Hardware ALU Emulation: Queue Using Two Stacks', 'Queues & Deques', 'FIFO Operations', 'beginner', 'learn',
    ARRAY['Amortized O(1) Lazy Stack Reversal', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Amortized O(1) Lazy Stack Reversal for placement interviews at Microsoft, Amazon, Adobe.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A stack-only microprocessor instruction set architecture needs to emulate a FIFO communication queue. By employing an input stack and an output stack, implement enqueue and dequeue with amortized O(1) time complexity.

### Problem Statement
Implement a FIFO queue using two stacks supporting ''push X'', ''pop'', ''peek'', and ''empty''.', 'First line: Q.\nNext Q lines: operations.', 'Print the output for each pop, peek, or empty operation.', '["1 <= Q <= 200000"]'::jsonb,
    '#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement queue using two stacks.
    return 0;
}', '{"profile":"dual-stack-fifo-transfer","conceptMapNode":"que-fifo"}'::jsonb, '{"companies":["Microsoft","Amazon","Adobe"],"recommendedNextId":"QUE-004"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-003';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-003', 1, 'Transfer elements from inStack to outStack ONLY when outStack is completely empty.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-003', 'cpp17', '#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    if (!(cin >> q)) return 0;

    stack<long long> inStack, outStack;

    auto transfer = [&]() {
        if (outStack.empty()) {
            while (!inStack.empty()) {
                outStack.push(inStack.top());
                inStack.pop();
            }
        }
    };

    while (q--) {
        string op; cin >> op;
        if (op == "push") {
            long long x; cin >> x;
            inStack.push(x);
        } else if (op == "pop") {
            transfer();
            if (!outStack.empty()) {
                cout << outStack.top() << "\\n";
                outStack.pop();
            }
        } else if (op == "peek") {
            transfer();
            if (!outStack.empty()) {
                cout << outStack.top() << "\\n";
            }
        } else if (op == "empty") {
            cout << (inStack.empty() && outStack.empty() ? "YES" : "NO") << "\\n";
        }
    }
    return 0;
}', '{"approach":"Optimal solution using Amortized O(1) Lazy Stack Reversal.","timeComplexity":"Amortized O(1) per operation","spaceComplexity":"O(N)","misconceptions":["Transferring back and forth on every operation (O(N) per operation instead of amortized O(1))."]}'::jsonb,
    'Amortized O(1) per operation', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-003';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-003-TC-1', 'QUE-003', '5\npush 1\npush 2\npeek\npop\nempty', '1\n1\nNO', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-003-TC-2', 'QUE-003', '4
push 1
push 2
top
pop', '1\n', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-003-TC-3', 'QUE-003', '2
push 99
top', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-003-TC-4', 'QUE-003', '3
push 5
pop
empty', '5\nYES\n', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: QUE-004 - Embedded Memory Redirection: Stack Using a Single FIFO Queue
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-004', 'stack-using-single-queue', 'Embedded Memory Redirection: Stack Using a Single FIFO Queue', 'Queues & Deques', 'FIFO Operations', 'beginner', 'learn',
    ARRAY['Rotational Inversion via Self-Enqueue', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master Rotational Inversion via Self-Enqueue for placement interviews at Adobe, Oracle, Infosys.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An embedded DMA channel exposes only a circular hardware FIFO queue. Simulate a LIFO Stack using a single FIFO queue by cyclically rotating previous elements behind every newly inserted element.

### Problem Statement
Implement a LIFO stack using a single queue supporting ''push X'', ''pop'', ''top'', ''empty''.', 'First line: Q.\nNext Q lines: operations.', 'Print the result of each pop, top, or empty command.', '["1 <= Q <= 20000"]'::jsonb,
    '#include <iostream>
#include <queue>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement stack using single queue.
    return 0;
}', '{"profile":"single-queue-rotational-stack","conceptMapNode":"que-fifo"}'::jsonb, '{"companies":["Adobe","Oracle","Infosys"],"recommendedNextId":"QUE-005"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-004';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-004', 1, 'After pushing x to rear, rotate all previous (size - 1) elements back to rear.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-004', 'cpp17', '#include <iostream>
#include <queue>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    if (!(cin >> q)) return 0;

    queue<long long> qu;

    while (q--) {
        string op; cin >> op;
        if (op == "push") {
            long long x; cin >> x;
            qu.push(x);
            int sz = qu.size();
            for (int i = 0; i < sz - 1; i++) {
                qu.push(qu.front());
                qu.pop();
            }
        } else if (op == "pop") {
            if (!qu.empty()) {
                cout << qu.front() << "\\n";
                qu.pop();
            }
        } else if (op == "top") {
            if (!qu.empty()) {
                cout << qu.front() << "\\n";
            }
        } else if (op == "empty") {
            cout << (qu.empty() ? "YES" : "NO") << "\\n";
        }
    }
    return 0;
}', '{"approach":"Optimal solution using Rotational Inversion via Self-Enqueue.","timeComplexity":"Push: O(N), Pop/Top: O(1)","spaceComplexity":"O(N)","misconceptions":["Rotating size times instead of (size - 1) times."]}'::jsonb,
    'Push: O(N), Pop/Top: O(1)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-004';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-004-TC-1', 'QUE-004', '5\npush 1\npush 2\ntop\npop\nempty', '2\n2\nNO', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-004-TC-2', 'QUE-004', '5 1
1 3 -1 -3 5', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-004-TC-3', 'QUE-004', '4 4
10 20 30 40', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-004-TC-4', 'QUE-004', '4 2
4 3 2 1', '', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: QUE-005 - Live Chat Stream: First Non-Repeating Character in Stream
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-005', 'real-time-chat-first-unique-char', 'Live Chat Stream: First Non-Repeating Character in Stream', 'Queues & Deques', 'Queue Simulation', 'intermediate', 'practice',
    ARRAY['Monotonic FIFO Clean-Up with Frequency Map', 'PATTERN', 'IMPLEMENTATION', 'PLACEMENT']::text[],
    'Master Monotonic FIFO Clean-Up with Frequency Map for placement interviews at Amazon, Flipkart, Microsoft.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A live chat streaming engine monitors incoming user messages character-by-character. At each character arrival, report the first non-repeating character observed in the stream so far. If all observed characters are currently repeated, print ''#''.

### Problem Statement
Given a character stream of length N, for every character arrival, output the first non-repeating character in the stream so far (or ''#'' if none).', 'First line: N.\nSecond line: string of N lowercase characters.', 'Print a string of length N containing the running first non-repeating characters.', '["1 <= N <= 200000","Lowercase English letters"]'::jsonb,
    '#include <iostream>
#include <string>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: First non-repeating character in stream.
    return 0;
}', '{"profile":"streaming-queue-frequency-purge","conceptMapNode":"que-simulation"}'::jsonb, '{"companies":["Amazon","Flipkart","Microsoft"],"recommendedNextId":"QUE-006"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-005';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-005', 1, 'Queue stores characters in arrival order. Pop front elements whose frequency > 1.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-005', 'cpp17', '#include <iostream>
#include <string>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    string s; cin >> s;

    vector<int> freq(26, 0);
    queue<char> qu;
    string res = "";

    for (char c : s) {
        freq[c - ''a'']++;
        qu.push(c);

        while (!qu.empty() && freq[qu.front() - ''a''] > 1) {
            qu.pop();
        }

        if (qu.empty()) res += ''#'';
        else res += qu.front();
    }

    cout << res << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Monotonic FIFO Clean-Up with Frequency Map.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary (queue contains at most 26 unique characters)","misconceptions":["Scanning the entire prefix string on every character (O(N^2))."]}'::jsonb,
    'O(N)', 'O(1) auxiliary (queue contains at most 26 unique characters)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-005';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-005-TC-1', 'QUE-005', '4\naabc', 'a#bb', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-005-TC-2', 'QUE-005', '6\nzzzzzz', 'z#####', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-005-TC-3', 'QUE-005', 'aab', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-005-TC-4', 'QUE-005', 'abc', '', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-005-TC-5', 'QUE-005', 'zz', '', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: QUE-006 - Browser Navigation Engine: Design a Double-Ended Queue (Deque)
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-006', 'browser-forward-back-deque', 'Browser Navigation Engine: Design a Double-Ended Queue (Deque)', 'Queues & Deques', 'Deque Operations', 'intermediate', 'practice',
    ARRAY['Circular Bi-Directional Buffer', 'IMPLEMENTATION', 'PATTERN', 'PLACEMENT']::text[],
    'Master Circular Bi-Directional Buffer for placement interviews at Microsoft, Google, Apple.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A web browser tab maintains navigation history using a double-ended queue (deque). URLs can be appended or popped from both the forward and backward ends with O(1) complexity.

### Problem Statement
Implement a circular Deque with capacity C supporting: pushFront, pushRear, popFront, popRear, getFront, getRear, isEmpty, isFull.', 'First line: capacity C and number of queries Q.\nNext Q lines: operations.', 'Print the output of each pop, get, or state query on a new line.', '["1 <= C <= 100000","1 <= Q <= 200000"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Implement circular Deque.
    return 0;
}', '{"profile":"bi-directional-circular-deque","conceptMapNode":"que-deque"}'::jsonb, '{"companies":["Microsoft","Google","Apple"],"recommendedNextId":"QUE-007"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-006';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-006', 1, 'front = (front - 1 + C) % C handles wrapping backwards around 0.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-006', 'cpp17', '#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    if (!(cin >> c >> q)) return 0;

    vector<long long> deque(c);
    int front = 0, rear = 0, count = 0;

    while (q--) {
        string op; cin >> op;
        if (op == "pushFront") {
            long long x; cin >> x;
            if (count == c) cout << "OVERFLOW\\n";
            else {
                front = (front - 1 + c) % c;
                deque[front] = x;
                count++;
                cout << "OK\\n";
            }
        } else if (op == "pushRear") {
            long long x; cin >> x;
            if (count == c) cout << "OVERFLOW\\n";
            else {
                deque[rear] = x;
                rear = (rear + 1) % c;
                count++;
                cout << "OK\\n";
            }
        } else if (op == "popFront") {
            if (count == 0) cout << "UNDERFLOW\\n";
            else {
                cout << deque[front] << "\\n";
                front = (front + 1) % c;
                count--;
            }
        } else if (op == "popRear") {
            if (count == 0) cout << "UNDERFLOW\\n";
            else {
                rear = (rear - 1 + c) % c;
                cout << deque[rear] << "\\n";
                count--;
            }
        } else if (op == "getFront") {
            if (count == 0) cout << "EMPTY\\n";
            else cout << deque[front] << "\\n";
        } else if (op == "getRear") {
            if (count == 0) cout << "EMPTY\\n";
            else cout << deque[(rear - 1 + c) % c] << "\\n";
        }
    }
    return 0;
}', '{"approach":"Optimal solution using Circular Bi-Directional Buffer.","timeComplexity":"O(1) for all operations","spaceComplexity":"O(C)","misconceptions":["Modulo of negative numbers in C++ ((-1) % C is -1, not C - 1; always add C first)."]}'::jsonb,
    'O(1) for all operations', 'O(C)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-006';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-006-TC-1', 'QUE-006', '3 6\npushRear 1\npushRear 2\npushFront 3\ngetRear\npopFront\ngetFront', 'OK\nOK\nOK\n2\n3\n1', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-006-TC-2', 'QUE-006', '3 2
5 10 15', '', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-006-TC-3', 'QUE-006', '2 1
10 20', '', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-006-TC-4', 'QUE-006', '4 3
1 2 3 4', '', 'hidden', 4
);

-- -------------------------------------------------------------------------
-- Problem: QUE-007 - IP Subnet Mask Generator: Generate Binary Numbers 1 to N Using BFS
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-007', 'distributed-binary-sequence-bfs', 'IP Subnet Mask Generator: Generate Binary Numbers 1 to N Using BFS', 'Queues & Deques', 'Queue Simulation', 'intermediate', 'practice',
    ARRAY['BFS Level-Order Expansion', 'CONCEPT', 'PATTERN', 'PLACEMENT']::text[],
    'Master BFS Level-Order Expansion for placement interviews at Infosys, Cognizant, Wipro.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A cloud network controller generates sequential binary bitmasks for virtual subnet allocation. By enqueuing ''0'' and ''1'' appendages onto previous binary strings, generate all binary representations from 1 to N in lexicographical breadth-first order.

### Problem Statement
Given integer N, generate and print all binary numbers from 1 to N using a BFS queue.', 'A single line containing integer N.', 'Print the N binary strings separated by spaces.', '["1 <= N <= 200000"]'::jsonb,
    '#include <iostream>
#include <string>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Generate binary numbers 1 to N with BFS queue.
    return 0;
}', '{"profile":"bfs-binary-tree-queue","conceptMapNode":"que-simulation"}'::jsonb, '{"companies":["Infosys","Cognizant","Wipro"],"recommendedNextId":"QUE-008"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-007';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-007', 1, 'Start with ''1''. For each popped string S, push S + ''0'' and S + ''1''.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-007', 'cpp17', '#include <iostream>
#include <string>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;

    queue<string> qu;
    qu.push("1");

    for (int i = 1; i <= n; i++) {
        string curr = qu.front();
        qu.pop();

        if (i > 1) cout << " ";
        cout << curr;

        qu.push(curr + "0");
        qu.push(curr + "1");
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using BFS Level-Order Expansion.","timeComplexity":"O(N)","spaceComplexity":"O(N)","misconceptions":["Converting numbers using division/modulo bit-by-bit (takes O(N log N) instead of O(N) BFS)."]}'::jsonb,
    'O(N)', 'O(N)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-007';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-007-TC-1', 'QUE-007', '5', '1 10 11 100 101', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-007-TC-2', 'QUE-007', '2', '1 10', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-007-TC-3', 'QUE-007', '3
5
1 2 3 4 5
2', '1 10 11\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-007-TC-4', 'QUE-007', '2
3
10 20 30
1', '1 10\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-007-TC-5', 'QUE-007', '1
1
42
1', '1\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: QUE-008 - HFT Sensor Peak Monitor: Sliding Window Maximum (Monotonic Deque)
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-008', 'high-frequency-telemetry-sliding-max', 'HFT Sensor Peak Monitor: Sliding Window Maximum (Monotonic Deque)', 'Queues & Deques', 'Sliding-Window Maximum', 'advanced', 'master',
    ARRAY['Monotonic Decreasing Deque in O(N)', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Monotonic Decreasing Deque in O(N) for placement interviews at Amazon, Google, Citadel.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A high-frequency trading risk engine monitors real-time telemetry spikes across sliding time window of K seconds. For every window position, report the maximum value observed in strictly O(N) overall time.

### Problem Statement
Given an array of N integers and window size K, return the maximum element in each sliding window of size K as it moves from left to right.', 'First line: N K.\nSecond line: N space-separated integers.', 'Print the maximum for each window position separated by spaces.', '["1 <= K <= N <= 200000","-10^9 <= A[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <deque>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Sliding window maximum in O(N) using monotonic deque.
    return 0;
}', '{"profile":"monotonic-deque-sliding-window","conceptMapNode":"que-deque"}'::jsonb, '{"companies":["Amazon","Google","Citadel"],"recommendedNextId":"QUE-009"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-008';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-008', 1, 'Deque stores indices of useful elements in decreasing value order. Front is always the current window max.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-008', 'cpp17', '#include <iostream>
#include <vector>
#include <deque>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    deque<int> dq; // stores indices
    vector<long long> ans;

    for (int i = 0; i < n; i++) {
        // Remove indices outside current window
        if (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }

        // Maintain monotonic decreasing order of values
        while (!dq.empty() && a[dq.back()] <= a[i]) {
            dq.pop_back();
        }
        dq.push_back(i);

        if (i >= k - 1) {
            ans.push_back(a[dq.front()]);
        }
    }

    for (int i = 0; i < (int)ans.size(); i++) {
        if (i) cout << " ";
        cout << ans[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Monotonic Decreasing Deque in O(N).","timeComplexity":"O(N) (each index is pushed and popped at most once)","spaceComplexity":"O(K)","misconceptions":["Using std::multiset or heap which takes O(N log K) time."]}'::jsonb,
    'O(N) (each index is pushed and popped at most once)', 'O(K)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-008';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-008-TC-1', 'QUE-008', '8 3\n1 3 -1 -3 5 3 6 7', '3 3 5 5 6 7', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-008-TC-2', 'QUE-008', '1 1\n9', '9', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-008-TC-3', 'QUE-008', '4
1 2 3 4
1 2 3 4', '2 3 4 1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-008-TC-4', 'QUE-008', '3
1 2 3
3 2 1', '2 3 3\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-008-TC-5', 'QUE-008', '2
10 20
20 10', '\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: QUE-009 - Autonomous Drone Fleet: Gas Station Tour Circuit Feasibility
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-009', 'delivery-drone-gas-station-circuit', 'Autonomous Drone Fleet: Gas Station Tour Circuit Feasibility', 'Queues & Deques', 'Queue Simulation', 'advanced', 'master',
    ARRAY['Circular Greedy Subarray Invariant', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master Circular Greedy Subarray Invariant for placement interviews at Amazon Logistics, Uber, Delivery Hero.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
An autonomous delivery drone travels in a circular route through N charging stations. Station i provides gas[i] units of charge, and traveling to the next station costs cost[i]. Find the unique starting station index that allows the drone to complete the entire circular tour without running out of power.

### Problem Statement
Given arrays gas and cost of size N, return the starting station''s 0-based index if you can travel around the circuit once clockwise, otherwise return -1.', 'First line: N.\nSecond line: N integers representing gas.\nThird line: N integers representing cost.', 'Print the 0-based starting station index, or -1.', '["1 <= N <= 200000","0 <= gas[i], cost[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: Gas station circular tour in O(N).
    return 0;
}', '{"profile":"circular-fuel-accumulator","conceptMapNode":"que-simulation"}'::jsonb, '{"companies":["Amazon Logistics","Uber","Delivery Hero"],"recommendedNextId":"QUE-010"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-009';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-009', 1, 'If total gas >= total cost, a solution is guaranteed. Reset start station whenever currTank drops below 0.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-009', 'cpp17', '#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> gas(n), cost(n);
    for (int i = 0; i < n; i++) cin >> gas[i];
    for (int i = 0; i < n; i++) cin >> cost[i];

    long long totalTank = 0, currTank = 0;
    int startStation = 0;

    for (int i = 0; i < n; i++) {
        long long diff = gas[i] - cost[i];
        totalTank += diff;
        currTank += diff;
        if (currTank < 0) {
            startStation = i + 1;
            currTank = 0;
        }
    }

    cout << (totalTank >= 0 ? startStation : -1) << "\\n";
    return 0;
}', '{"approach":"Optimal solution using Circular Greedy Subarray Invariant.","timeComplexity":"O(N)","spaceComplexity":"O(1) auxiliary","misconceptions":["Simulating circular tour from every possible start point in O(N^2)."]}'::jsonb,
    'O(N)', 'O(1) auxiliary'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-009';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-009-TC-1', 'QUE-009', '5\n1 2 3 4 5\n3 4 5 1 2', '3', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-009-TC-2', 'QUE-009', '3\n2 3 4\n3 4 3', '-1', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-009-TC-3', 'QUE-009', '2
1 2
2 1', '1\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-009-TC-4', 'QUE-009', '3
2 3 4
3 4 3', '-1\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-009-TC-5', 'QUE-009', '1
5
4', '0\n', 'hidden', 5
);

-- -------------------------------------------------------------------------
-- Problem: QUE-010 - Risk Sentinel: First Negative Integer in Every Window of Size K
-- -------------------------------------------------------------------------
INSERT INTO public.coding_problems (
    id, slug, title, topic, subtopic, difficulty_level, learning_stage,
    pattern_tags, learning_objective, prerequisites, problem_statement,
    input_format, output_format, constraints, starter_code,
    visualization_profile, source_audit, validation_status, published, version
) VALUES (
    'QUE-010', 'financial-stream-first-negative-window', 'Risk Sentinel: First Negative Integer in Every Window of Size K', 'Queues & Deques', 'Sliding-Window Maximum', 'advanced', 'master',
    ARRAY['FIFO Negative Index Tracking Queue', 'PATTERN', 'OPTIMIZATION', 'PLACEMENT']::text[],
    'Master FIFO Negative Index Tracking Queue for placement interviews at Morgan Stanley, Goldman Sachs, DE Shaw.',
    ARRAY['Basic C++ Syntax', 'Data Structures']::text[],
    '### Real-World Placement Scenario
A financial risk sentinel scans incoming credit default swap spreads in sliding windows of size K. For each window, output the first negative spread observed (indicating an inverted yield risk alert). If a window contains no negative numbers, output 0.

### Problem Statement
Given an array of N integers and window size K, find the first negative integer for each and every contiguous window of size K. If none, output 0.', 'First line: N K.\nSecond line: N space-separated integers.', 'Print the first negative number for each window separated by spaces.', '["1 <= K <= N <= 200000","-10^9 <= A[i] <= 10^9"]'::jsonb,
    '#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: First negative in window of size K.
    return 0;
}', '{"profile":"negative-fifo-sliding-window","conceptMapNode":"que-deque"}'::jsonb, '{"companies":["Morgan Stanley","Goldman Sachs","DE Shaw"],"recommendedNextId":"ARR-001"}'::jsonb, 'published', true, 1
) ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    problem_statement = EXCLUDED.problem_statement,
    starter_code = EXCLUDED.starter_code,
    constraints = EXCLUDED.constraints,
    updated_at = now();
DELETE FROM public.problem_hints WHERE problem_id = 'QUE-010';
INSERT INTO public.problem_hints (problem_id, hint_order, content)
VALUES ('QUE-010', 1, 'Store indices of negative numbers in a FIFO queue. The front element is always the first negative in current window.');
INSERT INTO public.problem_solutions (
    problem_id, language, reference_code, editorial, time_complexity, space_complexity
) VALUES (
    'QUE-010', 'cpp17', '#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    queue<int> negIndices;
    vector<long long> ans;

    for (int i = 0; i < n; i++) {
        if (a[i] < 0) negIndices.push(i);

        // Remove out of window indices
        while (!negIndices.empty() && negIndices.front() <= i - k) {
            negIndices.pop();
        }

        if (i >= k - 1) {
            if (negIndices.empty()) ans.push_back(0);
            else ans.push_back(a[negIndices.front()]);
        }
    }

    for (int i = 0; i < (int)ans.size(); i++) {
        if (i) cout << " ";
        cout << ans[i];
    }
    cout << "\\n";
    return 0;
}', '{"approach":"Optimal solution using FIFO Negative Index Tracking Queue.","timeComplexity":"O(N)","spaceComplexity":"O(K)","misconceptions":["Scanning the K-window from left to right on every step in O(N*K)."]}'::jsonb,
    'O(N)', 'O(K)'
) ON CONFLICT (problem_id) DO UPDATE SET
    reference_code = EXCLUDED.reference_code,
    editorial = EXCLUDED.editorial,
    time_complexity = EXCLUDED.time_complexity,
    space_complexity = EXCLUDED.space_complexity;
DELETE FROM public.problem_test_cases WHERE problem_id = 'QUE-010';
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-010-TC-1', 'QUE-010', '8 3\n12 -1 -7 8 -15 30 16 28', '-1 -1 -7 -15 -15 0', 'public', 1
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-010-TC-2', 'QUE-010', '5 2\n-8 2 3 -6 10', '-8 0 -6 -6', 'public', 2
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-010-TC-3', 'QUE-010', '4 2
-1 -2 -3 -4', '-1 -2 -3\n', 'hidden', 3
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-010-TC-4', 'QUE-010', '4 2
1 2 3 4', '0 0 0\n', 'hidden', 4
);
INSERT INTO public.problem_test_cases (
    id, problem_id, input_text, expected_output, visibility, test_order
) VALUES (
    'QUE-010-TC-5', 'QUE-010', '5 3
0 -5 2 -1 3', '-5 -5 -1\n', 'hidden', 5
);


COMMIT;
