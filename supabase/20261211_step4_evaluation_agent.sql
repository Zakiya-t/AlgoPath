-- =========================================================================
-- AlgoPath Step 4 Migration: DoubtTrace Graded Evaluation Agent (75% / 25%)
-- 1. Stateful server-side `evaluation_sessions` (hidden keys + test isolation)
-- 2. Extend `evaluation_questions` for adaptive tiers & descriptive rubrics
-- 3. Extend `evaluation_attempts` for Coding (75%), Quiz+Descriptive (25%),
--    `agent_trace`, `agent_review`, and HITL `dispute_flag`
-- 4. New `evaluation_coding_tasks` table + 14 Foundations (F01-F07) C++17 tasks
-- Safe & Idempotent for Supabase PostgreSQL 15+
-- =========================================================================

create extension if not exists pgcrypto;

-- 1. Extend `evaluation_questions` for adaptive selection & descriptive prompts
alter table public.evaluation_questions
    add column if not exists difficulty_tier text not null default 'core'
        check (difficulty_tier in ('foundational', 'core', 'advanced')),
    add column if not exists concept_tag text not null default '',
    add column if not exists is_descriptive boolean not null default false,
    add column if not exists rubric_keywords jsonb not null default '[]'::jsonb,
    add column if not exists sample_key_points text not null default '';

-- Refresh public view (excludes `correct_answer`, `explanation`, `rubric_keywords`, `sample_key_points`)
drop view if exists public.evaluation_questions_public;
create view public.evaluation_questions_public as
select
    id,
    topic_id,
    topic_name,
    type,
    difficulty_tier,
    concept_tag,
    is_descriptive,
    question,
    code_snippet,
    options,
    hint,
    misconception_tag,
    recommended_note_id,
    recommended_note_section
from public.evaluation_questions;

grant select on public.evaluation_questions_public to anon, authenticated;

-- 2. Server-only Stateful Evaluation Sessions (strict RLS: NO direct client SELECT)
create table if not exists public.evaluation_sessions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users on delete cascade,
    topic_id text not null,
    topic_name text not null,
    mode text not null default 'test',
    difficulty_mode text not null default 'Medium' check (difficulty_mode in ('Medium', 'Complex')),
    assessment_tier text not null default 'standard',
    duration_minutes integer not null default 100,
    selected_coding_problem_id text not null,
    coding_source text not null check (coding_source in ('agent_dynamic', 'coding_problems', 'evaluation_coding_tasks')),
    coding_problem_payload jsonb not null default '{}'::jsonb,
    selected_mcq_ids jsonb not null default '[]'::jsonb,
    mcq_payload jsonb not null default '[]'::jsonb,
    descriptive_prompt jsonb not null default '{}'::jsonb,
    agent_plan_trace jsonb not null default '[]'::jsonb,
    learner_snapshot jsonb not null default '{}'::jsonb,
    status text not null default 'active' check (status in ('active', 'submitted', 'expired')),
    created_at timestamptz not null default now(),
    submitted_at timestamptz
);

-- Safe additive upgrades if evaluation_sessions already existed from prior Step 4 run
alter table public.evaluation_sessions
    add column if not exists difficulty_mode text not null default 'Medium',
    add column if not exists assessment_tier text not null default 'standard',
    add column if not exists duration_minutes integer not null default 100,
    add column if not exists coding_problem_payload jsonb not null default '{}'::jsonb;

alter table public.evaluation_sessions drop constraint if exists evaluation_sessions_coding_source_check;
alter table public.evaluation_sessions add constraint evaluation_sessions_coding_source_check
    check (coding_source in ('agent_dynamic', 'coding_problems', 'evaluation_coding_tasks'));

create index if not exists idx_eval_sessions_user_topic
    on public.evaluation_sessions(user_id, topic_id, created_at desc);

alter table public.evaluation_sessions enable row level security;
-- Intentionally NO client SELECT/INSERT/UPDATE policies so server-side answer keys & hidden tests stay protected.

-- 3. Extend `evaluation_attempts` for Hybrid 75/25 Scoring + Agent Trace + HITL Dispute
alter table public.evaluation_attempts
    add column if not exists session_id uuid,
    add column if not exists difficulty_mode text default 'Medium',
    add column if not exists assessment_tier text default 'standard',
    add column if not exists duration_minutes integer default 100,
    add column if not exists time_taken_seconds integer default 0,
    add column if not exists coding_score integer,
    add column if not exists quiz_score integer,
    add column if not exists descriptive_score integer,
    add column if not exists coding_problem_id text,
    add column if not exists submitted_code text,
    add column if not exists coding_tests_passed integer default 0,
    add column if not exists coding_tests_total integer default 0,
    add column if not exists coding_time_complexity text,
    add column if not exists coding_space_complexity text,
    add column if not exists agent_trace jsonb not null default '[]'::jsonb,
    add column if not exists agent_review jsonb not null default '{}'::jsonb,
    add column if not exists dispute_flag jsonb;

drop policy if exists "Users can update own dispute flag on evaluation attempts" on public.evaluation_attempts;
create policy "Users can update own dispute flag on evaluation attempts"
on public.evaluation_attempts for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- 4. Protected Foundations Coding Tasks Table (F01-F07) for 75% Coding Evaluation
create table if not exists public.evaluation_coding_tasks (
    id text primary key,
    topic_id text not null,
    title text not null,
    pattern text not null,
    difficulty_level text not null check (difficulty_level in ('beginner', 'intermediate', 'advanced')),
    problem_statement text not null,
    input_format text not null,
    output_format text not null,
    constraints jsonb not null default '[]'::jsonb,
    starter_code text not null,
    reference_code text not null,
    target_time_complexity text not null,
    target_space_complexity text not null,
    hints jsonb not null default '[]'::jsonb,
    public_test_cases jsonb not null default '[]'::jsonb,
    hidden_test_cases jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create index if not exists idx_eval_coding_tasks_topic
    on public.evaluation_coding_tasks(topic_id, difficulty_level);

alter table public.evaluation_coding_tasks enable row level security;
-- Strictly server-side only (accessed by `start-evaluation` and `grade-evaluation` using service_role).

-- 5. Seed 14 Foundations C++17 Coding Tasks (2 per topic F01..F07)
INSERT INTO public.evaluation_coding_tasks (
    id, topic_id, title, pattern, difficulty_level,
    problem_statement, input_format, output_format, constraints,
    starter_code, reference_code, target_time_complexity, target_space_complexity,
    hints, public_test_cases, hidden_test_cases
) VALUES
-- F01
(
    'F01-C1', 'F01',
    'Precision Grade Average with Safe Type Casting',
    'Explicit static_cast<double>',
    'beginner',
    'A grading utility stores total points earned and total submissions as int values. Naive division (totalMarks / students) triggers integer truncation. Given totalMarks and students, compute and print the exact average rounded to 2 decimal places.',
    'Two space-separated integers: totalMarks and students.',
    'Print the exact average formatted to 2 decimal places (if students == 0, print 0.00).',
    '["0 <= totalMarks <= 10^9", "0 <= students <= 10^6", "Avoid integer division truncation"]'::jsonb,
    $code$#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int totalMarks, students;
    if (!(cin >> totalMarks >> students)) return 0;

    // TODO: Use static_cast<double> to compute the average to 2 decimal places.

    return 0;
}$code$,
    $code$#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int totalMarks, students;
    if (!(cin >> totalMarks >> students)) return 0;
    double avg = (students == 0) ? 0.0 : static_cast<double>(totalMarks) / students;
    cout << fixed << setprecision(2) << avg << "\n";
    return 0;
}$code$,
    'O(1)', 'O(1)',
    '["Cast totalMarks using static_cast<double>(totalMarks) before dividing by students.", "Guard against division by zero when students == 0."]'::jsonb,
    '[{"input":"5 2","expectedOutput":"2.50","isPublic":true},{"input":"10 3","expectedOutput":"3.33","isPublic":true}]'::jsonb,
    '[{"input":"0 4","expectedOutput":"0.00","isPublic":false},{"input":"199 4","expectedOutput":"49.75","isPublic":false},{"input":"100 0","expectedOutput":"0.00","isPublic":false}]'::jsonb
),
(
    'F01-C2', 'F01',
    'Overflow-Safe 64-bit Product Calculator',
    'Width Promotion to long long',
    'intermediate',
    'Multiplying two 32-bit int operands whose product exceeds 2,147,483,647 causes signed overflow (Undefined Behavior). Read two integers a and b and output their exact 64-bit product and difference (a * b and a - b).',
    'Two space-separated integers a and b.',
    'Print two space-separated integers: (a * b) and (a - b).',
    '["-10^9 <= a, b <= 10^9", "Use 64-bit integer promotion before multiplying"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;

    // TODO: Output exact product and difference without 32-bit overflow.

    return 0;
}$code$,
    $code$#include <iostream>
using namespace std;

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    cout << (a * b) << " " << (a - b) << "\n";
    return 0;
}$code$,
    'O(1)', 'O(1)',
    '["Store or cast operands as long long BEFORE multiplication."]'::jsonb,
    '[{"input":"100000 100000","expectedOutput":"10000000000 0","isPublic":true},{"input":"-50000 40000","expectedOutput":"-2000000000 -90000","isPublic":true}]'::jsonb,
    '[{"input":"1000000000 1000000000","expectedOutput":"1000000000000000000 0","isPublic":false},{"input":"0 -123456","expectedOutput":"0 123456","isPublic":false}]'::jsonb
),

-- F02
(
    'F02-C1', 'F02',
    'Deterministic Accumulator Initialization',
    'Zero-Initialized Accumulators',
    'beginner',
    'In C++, local primitive variables left uninitialized hold indeterminate garbage values. Read an integer N followed by N sensor readings, and compute the exact sum and the count of strictly positive readings (> 0).',
    'First line: integer N. Second line: N space-separated integers.',
    'Print two space-separated integers: totalSum and positiveCount.',
    '["1 <= N <= 100000", "-10^6 <= val <= 10^6", "O(N) Time, O(1) Space"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;

    // TODO: Properly initialize accumulators and compute sum and positive count.

    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << totalSum << " " << positiveCount << "\n";
    return 0;
}$code$,
    'O(N)', 'O(1)',
    '["Explicitly brace-initialize long long totalSum{0}; and int positiveCount{0};.", "Remember 0 is NOT strictly positive."]'::jsonb,
    '[{"input":"4\n10 -3 0 5","expectedOutput":"12 2","isPublic":true},{"input":"3\n-5 -2 0","expectedOutput":"-7 0","isPublic":true}]'::jsonb,
    '[{"input":"1\n100000","expectedOutput":"100000 1","isPublic":false},{"input":"5\n1000000 1000000 1000000 -1000000 0","expectedOutput":"2000000 3","isPublic":false}]'::jsonb
),
(
    'F02-C2', 'F02',
    'Immutable Threshold & Scope-Safe Minimum Tracker',
    'const Guard & Running Minimum',
    'intermediate',
    'Read integer N and an immutable threshold T, followed by N integers. Count how many values are greater than or equal to T, and track the global minimum reading without accidentally shadowing variables or assuming the minimum is >= 0.',
    'First line: N and T. Second line: N space-separated integers.',
    'Print two space-separated integers: countAboveOrEqualT and minimumValue.',
    '["1 <= N <= 100000", "-10^9 <= val, T <= 10^9"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    int n;
    long long tInput;
    if (!(cin >> n >> tInput)) return 0;
    const long long threshold = tInput;

    // TODO: Count elements >= threshold and track true minimum value.

    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << cnt << " " << minVal << "\n";
    return 0;
}$code$,
    'O(N)', 'O(1)',
    '["Initialize minVal from the first reading (i == 0), never to 0 or threshold."]'::jsonb,
    '[{"input":"5 50\n49 50 100 10 55","expectedOutput":"3 10","isPublic":true},{"input":"3 -5\n-10 -5 -2","expectedOutput":"2 -10","isPublic":true}]'::jsonb,
    '[{"input":"2 100\n1 2","expectedOutput":"0 1","isPublic":false},{"input":"1 -999999999\n-999999999","expectedOutput":"1 -999999999","isPublic":false}]'::jsonb
),

-- F03
(
    'F03-C1', 'F03',
    'Boundary-Safe Exam Classification Gate',
    'Mutual-Exclusion Branching',
    'beginner',
    'Given an integer score, classify it strictly: "Invalid" if score < 0 or score > 100; otherwise "Distinction" if score >= 85; otherwise "Pass" if score >= 50; otherwise "Revise".',
    'Single integer score.',
    'Print exact label: Invalid, Distinction, Pass, or Revise.',
    '["-1000 <= score <= 1000", "Handle boundary scores 0, 50, 85, 100 accurately"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    int score;
    if (!(cin >> score)) return 0;

    // TODO: Classify score with clean if / else if guards.

    return 0;
}$code$,
    $code$#include <iostream>
using namespace std;

int main() {
    int score;
    if (!(cin >> score)) return 0;
    if (score < 0 || score > 100) cout << "Invalid\n";
    else if (score >= 85) cout << "Distinction\n";
    else if (score >= 50) cout << "Pass\n";
    else cout << "Revise\n";
    return 0;
}$code$,
    'O(1)', 'O(1)',
    '["Check out-of-range (< 0 || > 100) FIRST before checking >= 85."]'::jsonb,
    '[{"input":"85","expectedOutput":"Distinction","isPublic":true},{"input":"50","expectedOutput":"Pass","isPublic":true},{"input":"105","expectedOutput":"Invalid","isPublic":true}]'::jsonb,
    '[{"input":"-1","expectedOutput":"Invalid","isPublic":false},{"input":"0","expectedOutput":"Revise","isPublic":false},{"input":"49","expectedOutput":"Revise","isPublic":false},{"input":"100","expectedOutput":"Distinction","isPublic":false}]'::jsonb
),
(
    'F03-C2', 'F03',
    'Boolean Precedence & Compound Policy Evaluator',
    'Logical Precedence & Short-Circuit',
    'intermediate',
    'A security policy grants access ("Yes") ONLY if: (a is even AND b is strictly positive) OR (c is divisible by 3 AND a + b > c). Otherwise output "No".',
    'Three space-separated integers a, b, c.',
    'Print Yes or No.',
    '["-10^6 <= a, b, c <= 10^6", "Remember negative even numbers satisfy a % 2 == 0"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    if (!(cin >> a >> b >> c)) return 0;

    // TODO: Evaluate exact compound boolean expression.

    return 0;
}$code$,
    $code$#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    if (!(cin >> a >> b >> c)) return 0;
    bool ok = ((a % 2 == 0) && (b > 0)) || ((c % 3 == 0) && (a + b > c));
    cout << (ok ? "Yes\n" : "No\n");
    return 0;
}$code$,
    'O(1)', 'O(1)',
    '["Parenthesize both && halves around || to make precedence unambiguous."]'::jsonb,
    '[{"input":"4 2 10","expectedOutput":"Yes","isPublic":true},{"input":"3 2 6","expectedOutput":"No","isPublic":true}]'::jsonb,
    '[{"input":"5 5 9","expectedOutput":"Yes","isPublic":false},{"input":"-4 1 7","expectedOutput":"Yes","isPublic":false},{"input":"1 -2 3","expectedOutput":"No","isPublic":false}]'::jsonb
),

-- F04
(
    'F04-C1', 'F04',
    'Zero-Safe Digit Sum & Length Counter',
    'do-while Sentinel Iteration',
    'beginner',
    'Given a non-negative integer N, compute the sum of its decimal digits and the total number of digits. Note that N = 0 has digit sum 0 and digit count 1.',
    'Single non-negative integer N.',
    'Print two space-separated integers: digitSum and digitCount.',
    '["0 <= N <= 10^18", "Handle N = 0 correctly"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    long long n;
    if (!(cin >> n)) return 0;

    // TODO: Compute digitSum and digitCount (handle n == 0!).

    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << sum << " " << count << "\n";
    return 0;
}$code$,
    'O(log10 N)', 'O(1)',
    '["A do { ... } while (n > 0); loop runs at least once so N = 0 gives 0 1."]'::jsonb,
    '[{"input":"405","expectedOutput":"9 3","isPublic":true},{"input":"0","expectedOutput":"0 1","isPublic":true}]'::jsonb,
    '[{"input":"999999","expectedOutput":"54 6","isPublic":false},{"input":"1000000000000","expectedOutput":"1 13","isPublic":false}]'::jsonb
),
(
    'F04-C2', 'F04',
    'Range Prime Counter with Square-Root Bound',
    'Nested Loop Optimization',
    'intermediate',
    'Given two positive integers L and R (L <= R), count how many prime numbers exist in the inclusive range [L, R]. Use an i * i <= x inner loop bound and remember 1 is not prime.',
    'Two space-separated integers L and R.',
    'Print a single integer: the count of primes in [L, R].',
    '["1 <= L <= R <= 50000", "Avoid O(R^2) nested loops"]'::jsonb,
    $code$#include <iostream>
using namespace std;

int main() {
    int l, r;
    if (!(cin >> l >> r)) return 0;

    // TODO: Count primes in [l, r] using i * i <= num.

    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << cnt << "\n";
    return 0;
}$code$,
    'O((R-L) sqrt(R))', 'O(1)',
    '["Always reject numbers < 2 immediately before entering the divisor loop."]'::jsonb,
    '[{"input":"1 10","expectedOutput":"4","isPublic":true},{"input":"10 20","expectedOutput":"4","isPublic":true}]'::jsonb,
    '[{"input":"1 1","expectedOutput":"0","isPublic":false},{"input":"2 2","expectedOutput":"1","isPublic":false},{"input":"1 100","expectedOutput":"25","isPublic":false}]'::jsonb
),

-- F05
(
    'F05-C1', 'F05',
    'Recursive Fast Exponentiation Function',
    'Base Case & Binary Recursion',
    'beginner',
    'Implement a recursive function fastPow(long long base, int exp) returning base^exp in O(log exp) recursive calls. Ensure the base case exp == 0 cleanly returns 1.',
    'Two space-separated integers: base and exp.',
    'Print the exact 64-bit integer value base^exp.',
    '["0 <= base <= 10", "0 <= exp <= 18", "Result fits in signed 64-bit long long"]'::jsonb,
    $code$#include <iostream>
using namespace std;

long long fastPow(long long base, int exp) {
    // TODO: Handle base case and recursive divide-by-2 step.
    return 1;
}

int main() {
    long long base;
    int exp;
    if (!(cin >> base >> exp)) return 0;
    cout << fastPow(base, exp) << "\n";
    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << fastPow(base, exp) << "\n";
    return 0;
}$code$,
    'O(log N)', 'O(log N)',
    '["Compute half = fastPow(base, exp / 2) once so you do not branch into two identical recursive calls."]'::jsonb,
    '[{"input":"2 10","expectedOutput":"1024","isPublic":true},{"input":"5 0","expectedOutput":"1","isPublic":true}]'::jsonb,
    '[{"input":"3 5","expectedOutput":"243","isPublic":false},{"input":"0 4","expectedOutput":"0","isPublic":false},{"input":"10 12","expectedOutput":"1000000000000","isPublic":false}]'::jsonb
),
(
    'F05-C2', 'F05',
    'In-Place Pass-by-Reference Reorder & Scale',
    'Pass-by-Reference Mutation (&)',
    'intermediate',
    'Implement a void function applyTransform(long long &x, long long &y, long long mult) that mutates the caller variables directly: first swap x and y if x > y so x <= y, then add 10 to x and multiply y by mult.',
    'Three space-separated integers: a, b, and mult.',
    'Print the transformed values a and b separated by a space.',
    '["-10^6 <= a, b <= 10^6", "1 <= mult <= 1000", "Function must return void and mutate via references"]'::jsonb,
    $code$#include <iostream>
using namespace std;

void applyTransform(long long &x, long long &y, long long mult) {
    // TODO: Ensure x <= y, then x += 10 and y *= mult in place.
}

int main() {
    long long a, b, mult;
    if (!(cin >> a >> b >> mult)) return 0;
    applyTransform(a, b, mult);
    cout << a << " " << b << "\n";
    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << a << " " << b << "\n";
    return 0;
}$code$,
    'O(1)', 'O(1)',
    '["Notice pass-by-value drops changes when the function returns; use long long & parameters."]'::jsonb,
    '[{"input":"12 4 3","expectedOutput":"14 36","isPublic":true},{"input":"4 12 2","expectedOutput":"14 24","isPublic":true}]'::jsonb,
    '[{"input":"-5 -20 4","expectedOutput":"-10 -20","isPublic":false},{"input":"7 7 1","expectedOutput":"17 7","isPublic":false}]'::jsonb
),

-- F06
(
    'F06-C1', 'F06',
    'Null-Safe Pointer Dereference Swap',
    'Pointers & Nullptr Guard',
    'beginner',
    'Write a function swapViaPointers(long long *p1, long long *p2) that first checks neither pointer is nullptr, then swaps the pointed-to values using dereferencing (*p1, *p2). Read a and b, pass &a and &b, and print updated a and b.',
    'Two space-separated integers a and b.',
    'Print swapped integers: old b followed by old a.',
    '["-10^9 <= a, b <= 10^9", "Must check nullptr before dereferencing"]'::jsonb,
    $code$#include <iostream>
using namespace std;

void swapViaPointers(long long *p1, long long *p2) {
    // TODO: Check nullptr, then dereference and swap values.
}

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    swapViaPointers(&a, &b);
    cout << a << " " << b << "\n";
    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << a << " " << b << "\n";
    return 0;
}$code$,
    'O(1)', 'O(1)',
    '["Swapping p1 and p2 locally only reassigns local pointer copies; swap *p1 and *p2 instead."]'::jsonb,
    '[{"input":"15 -8","expectedOutput":"-8 15","isPublic":true},{"input":"0 42","expectedOutput":"42 0","isPublic":true}]'::jsonb,
    '[{"input":"-1000000000 1000000000","expectedOutput":"1000000000 -1000000000","isPublic":false},{"input":"7 7","expectedOutput":"7 7","isPublic":false}]'::jsonb
),
(
    'F06-C2', 'F06',
    'Pointer Arithmetic Extremum & Offset Locator',
    'Contiguous Pointer Iteration',
    'intermediate',
    'Given N integers stored in contiguous memory, scan the buffer using pointer arithmetic (ptr to ptr + N) to find the maximum value and its earliest 0-based index (bestPtr - basePtr). Handle all-negative arrays cleanly.',
    'First line: integer N. Second line: N space-separated integers.',
    'Print two space-separated integers: maxValue and earliestIndex.',
    '["1 <= N <= 100000", "-10^9 <= A[i] <= 10^9", "O(N) Time, O(1) extra pointer state"]'::jsonb,
    $code$#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<long long> arr(n);
    for (int i = 0; i < n; ++i) cin >> arr[i];

    // TODO: Walk arr.data() with pointers to find max value and earliest index.

    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << *best << " " << (best - base) << "\n";
    return 0;
}$code$,
    'O(N)', 'O(1)',
    '["Initialize best = arr.data(), then advance p from base + 1 up to < base + n.", "Subtract pointers (best - base) to compute exact index offset."]'::jsonb,
    '[{"input":"5\n-10 -3 -25 -3 -8","expectedOutput":"-3 1","isPublic":true},{"input":"4\n2 9 1 9","expectedOutput":"9 1","isPublic":true}]'::jsonb,
    '[{"input":"1\n-50","expectedOutput":"-50 0","isPublic":false},{"input":"4\n10 20 30 40","expectedOutput":"40 3","isPublic":false}]'::jsonb
),

-- F07
(
    'F07-C1', 'F07',
    'Student Struct Top-Scorer Finder',
    'Struct Records & Aggregation',
    'beginner',
    'Define a struct Student with string name and int score. Given N student records, find and print the name and score of the student with the highest score (on ties, keep the student who appeared first).',
    'First line: integer N. Next N lines: name (no spaces) followed by integer score.',
    'Print topStudentName followed by topScore.',
    '["1 <= N <= 10000", "0 <= score <= 1000"]'::jsonb,
    $code$#include <iostream>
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
}$code$,
    $code$#include <iostream>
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
    cout << best->name << " " << best->score << "\n";
    return 0;
}$code$,
    'O(N)', 'O(N)',
    '["Use strict > (not >=) when updating best so ties preserve the earliest student."]'::jsonb,
    '[{"input":"3\nAlice 82\nBob 95\nCara 95","expectedOutput":"Bob 95","isPublic":true},{"input":"2\nZara 60\nLeo 75","expectedOutput":"Leo 75","isPublic":true}]'::jsonb,
    '[{"input":"1\nSolo 0","expectedOutput":"Solo 0","isPublic":false},{"input":"4\nA 10\nB 20\nC 30\nD 40","expectedOutput":"D 40","isPublic":false}]'::jsonb
),
(
    'F07-C2', 'F07',
    'Const-Reference Inventory Struct Evaluator',
    'const vector<Struct>& Zero-Copy Pass',
    'intermediate',
    'Represent warehouse entries with struct Item { long long id; long long price; int qty; };. Write a function accepting const vector<Item> &items and threshold T that computes total inventory value (sum of price * qty) and counts how many items have individual line value >= T.',
    'First line: N and T. Next N lines: id, price, and qty.',
    'Print two space-separated integers: totalInventoryValue and highValueCount.',
    '["1 <= N <= 100000", "0 <= price <= 10^6", "0 <= qty <= 10^4"]'::jsonb,
    $code$#include <iostream>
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
    cout << res.first << " " << res.second << "\n";
    return 0;
}$code$,
    $code$#include <iostream>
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
    cout << res.first << " " << res.second << "\n";
    return 0;
}$code$,
    'O(N)', 'O(N)',
    '["Pass const vector<Item>& and loop by const Item& to avoid copying the entire array."]'::jsonb,
    '[{"input":"3 100\n101 25 4\n102 10 5\n103 60 2","expectedOutput":"270 2","isPublic":true}]'::jsonb,
    '[{"input":"2 500\n1 100 2\n2 50 5","expectedOutput":"450 0","isPublic":false},{"input":"1 1\n9 1000000 1000","expectedOutput":"1000000000 1","isPublic":false}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    topic_id = EXCLUDED.topic_id,
    title = EXCLUDED.title,
    pattern = EXCLUDED.pattern,
    difficulty_level = EXCLUDED.difficulty_level,
    problem_statement = EXCLUDED.problem_statement,
    input_format = EXCLUDED.input_format,
    output_format = EXCLUDED.output_format,
    constraints = EXCLUDED.constraints,
    starter_code = EXCLUDED.starter_code,
    reference_code = EXCLUDED.reference_code,
    target_time_complexity = EXCLUDED.target_time_complexity,
    target_space_complexity = EXCLUDED.target_space_complexity,
    hints = EXCLUDED.hints,
    public_test_cases = EXCLUDED.public_test_cases,
    hidden_test_cases = EXCLUDED.hidden_test_cases;

-- Ensure `evaluation_attempts` broadcasts via supabase_realtime if publication exists
do $$
begin
    if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
        begin
            alter publication supabase_realtime add table public.evaluation_attempts;
        exception when duplicate_object then
            null;
        end;
    end if;
end $$;
