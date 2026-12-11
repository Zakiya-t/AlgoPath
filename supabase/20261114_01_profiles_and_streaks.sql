-- =========================================================================
-- AlgoPath Canonical Migration 01: Student Profiles, Onboarding & Streak Engine
-- Production-Ready, Idempotent Schema aligned with `src/services/learnerEngine.ts`
-- =========================================================================

create extension if not exists pgcrypto;

-- 1. Create or Upgrade Student Profiles Table (Single Source of Truth)
create table if not exists public.profiles (
    id uuid references auth.users on delete cascade primary key,
    email text not null,
    name text,
    avatar_url text,

    -- Real Activity & Streak Tracking (Starts at 0, no mock numbers)
    streak_days integer not null default 0,
    best_streak integer not null default 0,
    active_days integer not null default 0,
    last_active_date text default null,

    -- Onboarding Calibration & Level State
    self_assessed_tier text check (self_assessed_tier is null or self_assessed_tier in ('basic', 'intermediate', 'advanced')),
    diagnostic_completed boolean not null default false,
    diagnostic_score integer default null,
    onboarding_profile jsonb default null,
    level_badge text not null default 'Uncalibrated (Choose Level)',

    -- Gamified Metrics (Starts at default baseline)
    dsa_elo integer not null default 800,
    level integer not null default 1,
    xp integer not null default 0,
    total_xp integer not null default 0,
    xp_to_next integer not null default 100,
    coins integer not null default 20,
    rewarded_action_keys jsonb not null default '[]'::jsonb,

    -- Mastery & Analytics Aggregates
    overall_mastery integer not null default 0,
    theoretical_mastery integer not null default 0,
    coding_proficiency integer not null default 0,
    module_stats jsonb not null default '[]'::jsonb,
    coding_stats jsonb not null default '{}'::jsonb,
    recent_assessments jsonb not null default '[]'::jsonb,

    -- Skill Vector Breakdown
    radar_skills jsonb not null default '{
        "foundations": 0,
        "arrays": 0,
        "linkedLists": 0,
        "stacks": 0,
        "queues": 0
    }'::jsonb,

    -- Pedagogical Evidence & Concept Tracking
    mastered_concepts jsonb not null default '[]'::jsonb,
    strong_concepts jsonb not null default '[]'::jsonb,
    weak_concepts jsonb not null default '[]'::jsonb,
    active_misconceptions jsonb not null default '[]'::jsonb,
    weekly_activity jsonb not null default '[]'::jsonb,
    activity_history jsonb not null default '[]'::jsonb,
    recommendation jsonb,
    revision_items jsonb not null default '[]'::jsonb,

    -- Per-User Learning, Practice & Workspace State (No localStorage)
    completed_note_ids jsonb not null default '[]'::jsonb,
    solved_problem_ids jsonb not null default '[]'::jsonb,
    topic_practice_progress jsonb not null default '{}'::jsonb,
    personal_notes jsonb,
    mistake_vault jsonb,
    saved_questions jsonb,
    preferences jsonb not null default '{}'::jsonb,

    -- Timestamps
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- Safely upgrade existing `profiles` tables created by older schema versions
alter table public.profiles
    add column if not exists active_days integer not null default 0,
    add column if not exists best_streak integer not null default 0,
    add column if not exists last_active_date text,
    add column if not exists self_assessed_tier text,
    add column if not exists diagnostic_completed boolean not null default false,
    add column if not exists diagnostic_score integer,
    add column if not exists onboarding_profile jsonb,
    add column if not exists level_badge text not null default 'Uncalibrated (Choose Level)',
    add column if not exists total_xp integer not null default 0,
    add column if not exists xp_to_next integer not null default 100,
    add column if not exists rewarded_action_keys jsonb not null default '[]'::jsonb,
    add column if not exists overall_mastery integer not null default 0,
    add column if not exists theoretical_mastery integer not null default 0,
    add column if not exists coding_proficiency integer not null default 0,
    add column if not exists module_stats jsonb not null default '[]'::jsonb,
    add column if not exists coding_stats jsonb not null default '{}'::jsonb,
    add column if not exists recent_assessments jsonb not null default '[]'::jsonb,
    add column if not exists strong_concepts jsonb not null default '[]'::jsonb,
    add column if not exists weak_concepts jsonb not null default '[]'::jsonb,
    add column if not exists weekly_activity jsonb not null default '[]'::jsonb,
    add column if not exists activity_history jsonb not null default '[]'::jsonb,
    add column if not exists recommendation jsonb,
    add column if not exists revision_items jsonb not null default '[]'::jsonb,
    add column if not exists completed_note_ids jsonb not null default '[]'::jsonb,
    add column if not exists solved_problem_ids jsonb not null default '[]'::jsonb,
    add column if not exists topic_practice_progress jsonb not null default '{}'::jsonb,
    add column if not exists personal_notes jsonb,
    add column if not exists mistake_vault jsonb,
    add column if not exists saved_questions jsonb,
    add column if not exists preferences jsonb not null default '{}'::jsonb;

alter table public.profiles
    alter column level_badge set default 'Uncalibrated (Choose Level)';

-- Backfill `active_days` from legacy `total_active_days` if that old column exists
do $$
begin
    if exists (
        select 1 from information_schema.columns
        where table_schema = 'public' and table_name = 'profiles' and column_name = 'total_active_days'
    ) then
        execute 'update public.profiles set active_days = coalesce(active_days, total_active_days, 0) where coalesce(active_days, 0) = 0 and coalesce(total_active_days, 0) > 0';
    end if;
end $$;

-- 2. Optional Server-Side Student Activity Audit Log (Currently frontend computes activity on `profiles`)
create table if not exists public.student_activity_log (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    activity_type text not null,
    activity_date date not null default current_date,
    metadata jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);

create index if not exists idx_student_activity_date
on public.student_activity_log(user_id, activity_date);

-- 3. Stored Procedure: Server-Side Streak Update (Synced to `active_days`)
create or replace function public.record_student_activity(
    p_user_id uuid,
    p_activity_type text,
    p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
    v_last_active date;
    v_streak int;
    v_best int;
    v_today date := current_date;
    v_total_days int;
    v_new_streak int;
begin
    insert into public.student_activity_log (user_id, activity_type, activity_date, metadata)
    values (p_user_id, p_activity_type, v_today, p_metadata);

    select
        nullif(last_active_date, '')::date,
        coalesce(streak_days, 0),
        coalesce(best_streak, 0),
        coalesce(active_days, 0)
    into v_last_active, v_streak, v_best, v_total_days
    from public.profiles
    where id = p_user_id;

    if not found then
        return jsonb_build_object('success', false, 'error', 'Profile not found');
    end if;

    if v_last_active is null then
        v_new_streak := 1;
        v_total_days := 1;
    elsif v_last_active = v_today then
        v_new_streak := v_streak;
    elsif v_last_active = v_today - 1 then
        v_new_streak := v_streak + 1;
        v_total_days := v_total_days + 1;
    else
        v_new_streak := 1;
        v_total_days := v_total_days + 1;
    end if;

    if v_new_streak > v_best then
        v_best := v_new_streak;
    end if;

    update public.profiles set
        streak_days = v_new_streak,
        best_streak = v_best,
        last_active_date = to_char(v_today, 'YYYY-MM-DD'),
        active_days = v_total_days,
        updated_at = now()
    where id = p_user_id;

    return jsonb_build_object(
        'success', true,
        'streak_days', v_new_streak,
        'best_streak', v_best,
        'active_days', v_total_days,
        'is_new_day', (v_last_active is null or v_last_active <> v_today)
    );
end;
$$;

-- 4. Auto-Profile Creation on New User Signup (Supabase Auth Hook)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
    insert into public.profiles (
        id,
        email,
        name,
        streak_days,
        best_streak,
        active_days,
        last_active_date,
        diagnostic_completed,
        level_badge
    ) values (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
        0,
        0,
        0,
        null,
        false,
        'Uncalibrated (Choose Level)'
    )
    on conflict (id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- 5. Idempotent Row Level Security (RLS) — supports SELECT, INSERT, and UPDATE for upserts
alter table public.profiles enable row level security;
alter table public.student_activity_log enable row level security;

drop policy if exists "Students can view their own profile" on public.profiles;
create policy "Students can view their own profile"
on public.profiles for select to authenticated
using (auth.uid() = id);

drop policy if exists "Students can insert their own profile" on public.profiles;
create policy "Students can insert their own profile"
on public.profiles for insert to authenticated
with check (auth.uid() = id);

drop policy if exists "Students can update their own profile" on public.profiles;
create policy "Students can update their own profile"
on public.profiles for update to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Students can view own activity log" on public.student_activity_log;
create policy "Students can view own activity log"
on public.student_activity_log for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Students can insert own activity log" on public.student_activity_log;
create policy "Students can insert own activity log"
on public.student_activity_log for insert to authenticated
with check (auth.uid() = user_id);

-- 6. Enable Supabase Realtime replication for live Dashboard updates on `profiles`
do $$
begin
    if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
       and not exists (
           select 1 from pg_publication_tables
           where pubname = 'supabase_realtime'
             and schemaname = 'public'
             and tablename = 'profiles'
       ) then
        alter publication supabase_realtime add table public.profiles;
    end if;
end $$;
