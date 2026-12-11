-- =========================================================================
-- AlgoPath Step 2 Migration:
-- 1. Concept Mapping metadata on `coding_problems`
-- 2. Solved-only Editorial/Solution RLS on `problem_solutions`
-- 3. Atomic Submission & Problem Progress RPC (`record_coding_verdict`)
-- 4. Server-Side Graded Evaluation Questions (answer-protected view) & Attempts Log
-- Safe & Idempotent for Supabase PostgreSQL 15+
-- =========================================================================

create extension if not exists pgcrypto;

-- 1. Optional Concept/Note Mapping JSON column on `coding_problems`
alter table public.coding_problems
    add column if not exists concept_mapping jsonb not null default '{}'::jsonb;

-- 2. LeetCode-style Editorial Access: Only students who solved the problem can view reference solution directly
drop policy if exists "Allow solved students to read solution" on public.problem_solutions;
create policy "Allow solved students to read solution"
on public.problem_solutions for select to authenticated
using (
    exists (
        select 1 from public.student_problem_progress spp
        where spp.problem_id = problem_solutions.problem_id
          and spp.student_id = auth.uid()::text
          and spp.status = 'solved'
    )
);

-- 3. Atomic Coding Verdict RPC: records submission history + monotonically updates progress
create or replace function public.record_coding_verdict(
    p_problem_id text,
    p_language text,
    p_submitted_code text,
    p_status text,
    p_tests_passed integer,
    p_tests_total integer,
    p_execution_time_ms integer default 0,
    p_best_time_complexity text default null,
    p_best_space_complexity text default null,
    p_is_optimal boolean default false
)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
    v_uid text;
    v_sub_id uuid;
    v_prog_status text;
    v_solved_at timestamptz;
begin
    if auth.uid() is null then
        raise exception 'Authentication required to record submissions';
    end if;

    v_uid := auth.uid()::text;
    v_prog_status := case when p_status = 'accepted' then 'solved' else 'attempted' end;
    v_solved_at := case when p_status = 'accepted' then now() else null end;

    insert into public.coding_submissions (
        student_id,
        problem_id,
        language,
        submitted_code,
        status,
        tests_passed,
        tests_total,
        execution_time_ms,
        code_quality_score,
        is_optimal
    ) values (
        v_uid,
        p_problem_id,
        coalesce(nullif(p_language, ''), 'cpp17'),
        p_submitted_code,
        p_status,
        coalesce(p_tests_passed, 0),
        coalesce(p_tests_total, 0),
        coalesce(p_execution_time_ms, 0),
        case when p_status = 'accepted' then 100 else 0 end,
        coalesce(p_is_optimal, false)
    )
    returning id into v_sub_id;

    insert into public.student_problem_progress (
        student_id,
        problem_id,
        status,
        attempts_count,
        best_time_complexity,
        best_space_complexity,
        solved_at,
        last_attempted_at
    ) values (
        v_uid,
        p_problem_id,
        v_prog_status,
        1,
        p_best_time_complexity,
        p_best_space_complexity,
        v_solved_at,
        now()
    )
    on conflict (student_id, problem_id) do update set
        status = case
            when student_problem_progress.status = 'solved' or excluded.status = 'solved'
                then 'solved'
            else 'attempted'
        end,
        attempts_count = student_problem_progress.attempts_count + 1,
        best_time_complexity = coalesce(excluded.best_time_complexity, student_problem_progress.best_time_complexity),
        best_space_complexity = coalesce(excluded.best_space_complexity, student_problem_progress.best_space_complexity),
        solved_at = coalesce(student_problem_progress.solved_at, excluded.solved_at),
        last_attempted_at = now();

    return jsonb_build_object(
        'submission_id', v_sub_id,
        'status', v_prog_status
    );
end;
$$;

revoke all on function public.record_coding_verdict(text, text, text, text, integer, integer, integer, text, text, boolean) from public;
grant execute on function public.record_coding_verdict(text, text, text, text, integer, integer, integer, text, text, boolean) to authenticated;

-- 4. Protected Graded Evaluation Questions Table (Answer keys restricted to service_role)
create table if not exists public.evaluation_questions (
    id text primary key,
    topic_id text not null,
    topic_name text not null,
    type text not null check (type in ('concept', 'output', 'error', 'reasoning')),
    question text not null,
    code_snippet text,
    options jsonb not null default '[]'::jsonb,
    correct_answer text not null,
    hint text not null default '',
    misconception_tag text not null default '',
    explanation text not null default '',
    recommended_note_id text not null,
    recommended_note_section text not null default '',
    created_at timestamptz not null default now()
);

create index if not exists idx_eval_questions_topic on public.evaluation_questions(topic_id);

alter table public.evaluation_questions enable row level security;
-- No public/authenticated SELECT policy on `evaluation_questions` so `correct_answer` stays hidden.

-- Safe Public View without `correct_answer` or `explanation`
create or replace view public.evaluation_questions_public as
select
    id,
    topic_id,
    topic_name,
    type,
    question,
    code_snippet,
    options,
    hint,
    misconception_tag,
    recommended_note_id,
    recommended_note_section
from public.evaluation_questions;

grant select on public.evaluation_questions_public to anon, authenticated;

-- 5. Graded Evaluation Attempts Audit Log
create table if not exists public.evaluation_attempts (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users on delete cascade,
    topic_id text not null,
    topic_name text not null,
    mode text not null default 'test',
    score_percentage integer not null check (score_percentage >= 0 and score_percentage <= 100),
    correct_count integer not null default 0,
    total_questions integer not null default 0,
    passed boolean not null default false,
    misconceptions_detected jsonb not null default '[]'::jsonb,
    submitted_answers jsonb not null default '{}'::jsonb,
    graded_by text not null default 'server',
    created_at timestamptz not null default now()
);

create index if not exists idx_eval_attempts_user_topic on public.evaluation_attempts(user_id, topic_id, created_at desc);

alter table public.evaluation_attempts enable row level security;

drop policy if exists "Users can view own evaluation attempts" on public.evaluation_attempts;
create policy "Users can view own evaluation attempts"
on public.evaluation_attempts for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert own evaluation attempts" on public.evaluation_attempts;
create policy "Users can insert own evaluation attempts"
on public.evaluation_attempts for insert to authenticated
with check (auth.uid() = user_id);
