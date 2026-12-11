-- =========================================================================
-- AlgoPath: Question Bank & Student Submissions Schema Migration (DDL + RLS)
-- Single source of truth for the optional server-side coding bank/judge.
-- Note: Currently the frontend reads problems from `src/data/placementQuestionBank.ts`
-- and saves solved problem IDs on `public.profiles`.
-- Seed rows live separately in `supabase/20261116_seed_60_placement_problems.sql`.
-- =========================================================================

create extension if not exists pgcrypto;

-- 1. Main Coding Problems Table
create table if not exists public.coding_problems (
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
create table if not exists public.problem_examples (
    id uuid primary key default gen_random_uuid(),
    problem_id text not null references public.coding_problems(id) on delete cascade,
    example_order integer not null,
    input_text text not null,
    expected_output text not null,
    explanation text,
    unique(problem_id, example_order)
);

-- 3. Problem Progressive Hints Table
create table if not exists public.problem_hints (
    id uuid primary key default gen_random_uuid(),
    problem_id text not null references public.coding_problems(id) on delete cascade,
    hint_order integer not null,
    content text not null,
    unique(problem_id, hint_order)
);

-- 4. Protected Reference Solution & Editorial Table
create table if not exists public.problem_solutions (
    problem_id text primary key references public.coding_problems(id) on delete cascade,
    language text not null default 'cpp17',
    reference_code text not null,
    editorial jsonb not null,
    time_complexity text not null,
    space_complexity text not null
);

-- 5. Protected Test Cases Table (Public & Hidden)
create table if not exists public.problem_test_cases (
    id text primary key,
    problem_id text not null references public.coding_problems(id) on delete cascade,
    input_text text not null,
    expected_output text not null,
    visibility text not null check (visibility in ('public', 'hidden')),
    test_order integer not null
);

-- 6. Student Submissions Table
create table if not exists public.coding_submissions (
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
create table if not exists public.student_problem_progress (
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
create index if not exists idx_problems_topic_level on public.coding_problems(topic, difficulty_level);
create index if not exists idx_problems_published on public.coding_problems(published, topic);
create index if not exists idx_submissions_student_problem on public.coding_submissions(student_id, problem_id);
create index if not exists idx_progress_student on public.student_problem_progress(student_id, status);

-- =========================================================================
-- Atomic PostgreSQL Import Function for Single Transaction Question Import
-- =========================================================================
create or replace function public.import_algopath_problem(
    p_problem jsonb
)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
    v_id text;
    item jsonb;
    v_order integer;
begin
    v_id := p_problem ->> 'id';

    if v_id is null or v_id = '' then
        raise exception 'Question ID is required';
    end if;

    -- Upsert parent problem record
    insert into public.coding_problems (
        id, slug, title, topic, subtopic,
        difficulty_level, learning_stage,
        pattern_tags, learning_objective, prerequisites,
        problem_statement, input_format, output_format,
        constraints, starter_code, visualization_profile,
        source_audit, validation_status, published, version
    )
    values (
        v_id,
        p_problem ->> 'slug',
        p_problem ->> 'title',
        p_problem ->> 'topic',
        p_problem ->> 'subtopic',
        p_problem ->> 'difficulty_level',
        p_problem ->> 'learning_stage',
        array(select jsonb_array_elements_text(
            coalesce(p_problem -> 'pattern_tags', '[]'::jsonb)
        )),
        p_problem ->> 'learning_objective',
        array(select jsonb_array_elements_text(
            coalesce(p_problem -> 'prerequisites', '[]'::jsonb)
        )),
        p_problem #>> '{problem,statement}',
        p_problem #>> '{problem,input_format}',
        p_problem #>> '{problem,output_format}',
        coalesce(p_problem #> '{problem,constraints}', '[]'::jsonb),
        p_problem #>> '{starter_code,template}',
        coalesce(p_problem -> 'visualization_profile', '{}'::jsonb),
        coalesce(p_problem -> 'source_audit', '{}'::jsonb),
        coalesce(p_problem #>> '{validation,status}', 'draft'),
        coalesce((p_problem ->> 'published')::boolean, false),
        coalesce((p_problem ->> 'version')::integer, 1)
    )
    on conflict (id) do update set
        slug = excluded.slug,
        title = excluded.title,
        topic = excluded.topic,
        subtopic = excluded.subtopic,
        difficulty_level = excluded.difficulty_level,
        learning_stage = excluded.learning_stage,
        pattern_tags = excluded.pattern_tags,
        learning_objective = excluded.learning_objective,
        prerequisites = excluded.prerequisites,
        problem_statement = excluded.problem_statement,
        input_format = excluded.input_format,
        output_format = excluded.output_format,
        constraints = excluded.constraints,
        starter_code = excluded.starter_code,
        visualization_profile = excluded.visualization_profile,
        source_audit = excluded.source_audit,
        validation_status = excluded.validation_status,
        published = excluded.published,
        version = excluded.version,
        updated_at = now();

    -- Replace Examples
    delete from public.problem_examples where problem_id = v_id;
    v_order := 1;
    for item in
        select value from jsonb_array_elements(
            coalesce(p_problem #> '{problem,examples}', '[]'::jsonb)
        )
    loop
        insert into public.problem_examples (
            problem_id, example_order, input_text,
            expected_output, explanation
        )
        values (
            v_id,
            coalesce((item ->> 'order')::integer, v_order),
            item ->> 'input',
            item ->> 'output',
            item ->> 'explanation'
        );
        v_order := v_order + 1;
    end loop;

    -- Replace Hints
    delete from public.problem_hints where problem_id = v_id;
    v_order := 1;
    for item in
        select value from jsonb_array_elements(
            coalesce(p_problem -> 'hints', '[]'::jsonb)
        )
    loop
        insert into public.problem_hints (
            problem_id, hint_order, content
        )
        values (
            v_id,
            coalesce((item ->> 'order')::integer, v_order),
            item ->> 'content'
        );
        v_order := v_order + 1;
    end loop;

    -- Upsert Solution and Editorial
    insert into public.problem_solutions (
        problem_id, language, reference_code,
        editorial, time_complexity, space_complexity
    )
    values (
        v_id,
        p_problem #>> '{reference_solution,language}',
        p_problem #>> '{reference_solution,code}',
        coalesce(p_problem -> 'editorial', '{}'::jsonb),
        p_problem #>> '{reference_solution,time_complexity}',
        p_problem #>> '{reference_solution,space_complexity}'
    )
    on conflict (problem_id) do update set
        language = excluded.language,
        reference_code = excluded.reference_code,
        editorial = excluded.editorial,
        time_complexity = excluded.time_complexity,
        space_complexity = excluded.space_complexity;

    -- Replace Test Cases
    delete from public.problem_test_cases where problem_id = v_id;
    v_order := 1;
    for item in
        select value from jsonb_array_elements(
            coalesce(p_problem -> 'test_cases', '[]'::jsonb)
        )
    loop
        insert into public.problem_test_cases (
            id, problem_id, input_text,
            expected_output, visibility, test_order
        )
        values (
            item ->> 'id',
            v_id,
            item ->> 'input',
            item ->> 'expected_output',
            coalesce(item ->> 'visibility', 'hidden'),
            coalesce((item ->> 'order')::integer, v_order)
        );
        v_order := v_order + 1;
    end loop;

    return v_id;
end;
$$;

revoke all on function public.import_algopath_problem(jsonb) from public, anon, authenticated;
grant execute on function public.import_algopath_problem(jsonb) to service_role;

-- =========================================================================
-- Idempotent Row Level Security (RLS) Policies
-- =========================================================================
alter table public.coding_problems enable row level security;
alter table public.problem_examples enable row level security;
alter table public.problem_hints enable row level security;
alter table public.problem_solutions enable row level security;
alter table public.problem_test_cases enable row level security;
alter table public.coding_submissions enable row level security;
alter table public.student_problem_progress enable row level security;

-- Students can read published problems, examples, and hints
drop policy if exists "Allow read published problems" on public.coding_problems;
create policy "Allow read published problems"
on public.coding_problems for select to public, authenticated
using (published = true);

drop policy if exists "Allow read published problem examples" on public.problem_examples;
create policy "Allow read published problem examples"
on public.problem_examples for select to public, authenticated
using (
    exists (
        select 1 from public.coding_problems p
        where p.id = problem_id and p.published = true
    )
);

drop policy if exists "Allow read published problem hints" on public.problem_hints;
create policy "Allow read published problem hints"
on public.problem_hints for select to public, authenticated
using (
    exists (
        select 1 from public.coding_problems p
        where p.id = problem_id and p.published = true
    )
);

-- Public test cases can be viewed by students; hidden test cases stay restricted
drop policy if exists "Allow students to view public test cases only" on public.problem_test_cases;
create policy "Allow students to view public test cases only"
on public.problem_test_cases for select to public, authenticated
using (visibility = 'public');

-- Submissions: Authenticated students can only view and insert their own submissions
drop policy if exists "Allow students to view own submissions" on public.coding_submissions;
create policy "Allow students to view own submissions"
on public.coding_submissions for select to authenticated
using (auth.uid()::text = student_id);

drop policy if exists "Allow students to insert submissions" on public.coding_submissions;
create policy "Allow students to insert submissions"
on public.coding_submissions for insert to authenticated
with check (auth.uid()::text = student_id);

-- Progress: Authenticated students can only view, insert, and update their own progress
drop policy if exists "Allow students to view own progress" on public.student_problem_progress;
create policy "Allow students to view own progress"
on public.student_problem_progress for select to authenticated
using (auth.uid()::text = student_id);

drop policy if exists "Allow students to upsert own progress" on public.student_problem_progress;
create policy "Allow students to upsert own progress"
on public.student_problem_progress for insert to authenticated
with check (auth.uid()::text = student_id);

drop policy if exists "Allow students to update own progress" on public.student_problem_progress;
create policy "Allow students to update own progress"
on public.student_problem_progress for update to authenticated
using (auth.uid()::text = student_id)
with check (auth.uid()::text = student_id);

