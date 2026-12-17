-- =========================================================================
-- AlgoPath Step 5 Migration: Dedicated `practice_attempts` Archive Table
-- Stores per-attempt Practice Test summaries + attempted Q&A snapshots
-- (Unattempted questions are intentionally excluded from `attempted_items`
--  and tracked via `not_attempted_count` to keep rows compact & scalable.)
-- Safe & Idempotent for Supabase PostgreSQL 15+
-- =========================================================================

create extension if not exists pgcrypto;

create table if not exists public.practice_attempts (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users on delete cascade,
    topic_id text not null,
    topic_name text not null,
    attempt_number integer not null default 1,
    attempted_count integer not null default 0,
    not_attempted_count integer not null default 0,
    correct_count integer not null default 0,
    partial_count integer not null default 0,
    wrong_count integer not null default 0,
    total_questions integer not null default 0,
    score_percentage integer not null default 0,
    attempted_items jsonb not null default '[]'::jsonb,
    finished_at timestamptz not null default now(),
    created_at timestamptz not null default now()
);

create index if not exists idx_practice_attempts_user_topic_time
    on public.practice_attempts(user_id, topic_id, finished_at desc);

alter table public.practice_attempts enable row level security;

drop policy if exists "Students can view own practice attempts" on public.practice_attempts;
create policy "Students can view own practice attempts"
on public.practice_attempts for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Students can insert own practice attempts" on public.practice_attempts;
create policy "Students can insert own practice attempts"
on public.practice_attempts for insert to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Students can delete own practice attempts" on public.practice_attempts;
create policy "Students can delete own practice attempts"
on public.practice_attempts for delete to authenticated
using (auth.uid() = user_id);

-- Enable Supabase Realtime replication for live Attempt History sync
do $$
begin
    if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
       and not exists (
           select 1 from pg_publication_tables
           where pubname = 'supabase_realtime'
             and schemaname = 'public'
             and tablename = 'practice_attempts'
       ) then
        alter publication supabase_realtime add table public.practice_attempts;
    end if;
end $$;
