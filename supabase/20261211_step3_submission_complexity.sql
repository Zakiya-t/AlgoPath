-- =========================================================================
-- AlgoPath Step 3 Migration:
-- Store analyzed Time & Space Complexity on every `coding_submissions` row
-- and extend `record_coding_verdict` atomically (safe & idempotent).
-- =========================================================================

alter table public.coding_submissions
    add column if not exists time_complexity text,
    add column if not exists space_complexity text;

-- Replace RPC cleanly with complexity parameters (preserving backwards-compatible defaults)
drop function if exists public.record_coding_verdict(text, text, text, text, integer, integer, integer, text, text, boolean);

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
    p_is_optimal boolean default false,
    p_memory_used_kb integer default 0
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
        memory_used_kb,
        time_complexity,
        space_complexity,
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
        coalesce(p_memory_used_kb, 0),
        p_best_time_complexity,
        p_best_space_complexity,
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

revoke all on function public.record_coding_verdict(text, text, text, text, integer, integer, integer, text, text, boolean, integer) from public;
grant execute on function public.record_coding_verdict(text, text, text, text, integer, integer, integer, text, text, boolean, integer) to authenticated;

-- Enable Supabase Realtime replication for live Coding & Evaluation tracking
do $$
declare
    t text;
begin
    if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
        foreach t in array array['coding_submissions', 'student_problem_progress', 'evaluation_attempts']
        loop
            if exists (select 1 from information_schema.tables where table_schema = 'public' and table_name = t)
               and not exists (
                   select 1 from pg_publication_tables
                   where pubname = 'supabase_realtime'
                     and schemaname = 'public'
                     and tablename = t
               ) then
                execute format('alter publication supabase_realtime add table public.%I', t);
            end if;
        end loop;
    end if;
end $$;
