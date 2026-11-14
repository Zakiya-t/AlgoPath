-- =========================================================================
-- AlgoPath Migration 01: Student Profiles, Real Streak Engine & Diagnostic State
-- Production-Ready, Formatted Schema for Supabase PostgreSQL
-- =========================================================================

create extension if not exists pgcrypto;

-- 1. Create or Upgrade Student Profiles Table
create table if not exists public.profiles (
    id uuid references auth.users on delete cascade primary key,
    email text not null,
    name text,
    avatar_url text,
    
    -- Real Activity & Streak Tracking (Starts at 0, no mock numbers)
    streak_days integer not null default 0,
    best_streak integer not null default 0,
    last_active_date date default null,
    total_active_days integer not null default 0,
    
    -- Diagnostic & Onboarding State
    self_assessed_tier text check (self_assessed_tier in ('basic', 'intermediate', 'advanced')),
    diagnostic_completed boolean not null default false,
    diagnostic_score numeric(5,2) default null,
    verified_tier text default null,
    level_badge text not null default 'Uncalibrated (Select Starting Level)',
    
    -- Gamified Metrics (Starts at default baseline)
    dsa_elo integer not null default 800,
    level integer not null default 1,
    xp integer not null default 0,
    coins integer not null default 20,
    
    -- Skill Vector Breakdown (Updated upon Diagnostic & Practice)
    radar_skills jsonb not null default '{
        "foundations": 0,
        "arrays": 0,
        "linkedLists": 0,
        "stacks": 0,
        "queues": 0
    }'::jsonb,
    
    -- Pedagogical Evidence
    mastered_concepts jsonb not null default '[]'::jsonb,
    weak_concepts jsonb not null default '[]'::jsonb,
    active_misconceptions jsonb not null default '[]'::jsonb,
    
    -- Timestamps
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- 2. Student Activity Audit Log (For honest, date-based streak verification)
create table if not exists public.student_activity_log (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    activity_type text not null,      -- 'diagnostic_completed', 'coding_submission', 'theory_lesson'
    activity_date date not null default current_date,
    metadata jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);

create index if not exists idx_student_activity_date 
on public.student_activity_log(user_id, activity_date);

-- 3. Stored Procedure: Calculate and Update Real Streak
-- Rule:
-- If active today -> keep current streak
-- If active yesterday -> streak += 1
-- If missed a day -> reset streak to 1
create or replace function public.record_student_activity(
    p_user_id uuid,
    p_activity_type text,
    p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
as $$
declare
    v_last_active date;
    v_streak int;
    v_best int;
    v_today date := current_date;
    v_total_days int;
    v_new_streak int;
begin
    -- 1. Log the activity entry
    insert into public.student_activity_log (user_id, activity_type, activity_date, metadata)
    values (p_user_id, p_activity_type, v_today, p_metadata);

    -- 2. Fetch current profile streak info
    select last_active_date, streak_days, best_streak, total_active_days
    into v_last_active, v_streak, v_best, v_total_days
    from public.profiles
    where id = p_user_id;

    if not found then
        return jsonb_build_object('success', false, 'error', 'Profile not found');
    end if;

    -- 3. Calculate new streak
    if v_last_active is null then
        -- First ever activity
        v_new_streak := 1;
        v_total_days := 1;
    elsif v_last_active = v_today then
        -- Already active today, streak remains same
        v_new_streak := v_streak;
    elsif v_last_active = v_today - 1 then
        -- Active yesterday -> streak increases!
        v_new_streak := v_streak + 1;
        v_total_days := v_total_days + 1;
    else
        -- Missed more than 1 day -> streak resets to 1
        v_new_streak := 1;
        v_total_days := v_total_days + 1;
    end if;

    -- Update best streak
    if v_new_streak > v_best then
        v_best := v_new_streak;
    end if;

    -- 4. Update profile record
    update public.profiles set
        streak_days = v_new_streak,
        best_streak = v_best,
        last_active_date = v_today,
        total_active_days = v_total_days,
        updated_at = now()
    where id = p_user_id;

    return jsonb_build_object(
        'success', true,
        'streak_days', v_new_streak,
        'best_streak', v_best,
        'is_new_day', (v_last_active is null or v_last_active <> v_today)
    );
end;
$$;

-- 4. Auto-Profile Creation on New User Signup (Supabase Auth Hook)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
    insert into public.profiles (
        id,
        email,
        name,
        streak_days,
        best_streak,
        last_active_date,
        diagnostic_completed,
        level_badge
    ) values (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
        0,                                                  -- Starts at 0 real days
        0,
        null,                                               -- No active date yet
        false,                                              -- Diagnostic pending
        'Uncalibrated (Select Starting Level)'
    )
    on conflict (id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- 5. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.student_activity_log enable row level security;

-- Profile Policies
create policy "Students can view their own profile"
on public.profiles for select to authenticated
using (auth.uid() = id);

create policy "Students can update their own profile"
on public.profiles for update to authenticated
using (auth.uid() = id);

-- Activity Log Policies
create policy "Students can view own activity log"
on public.student_activity_log for select to authenticated
using (auth.uid() = user_id);
