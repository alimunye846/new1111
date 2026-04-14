create extension if not exists pgcrypto;

create type public.account_role as enum ('viewer', 'creator', 'admin');
create type public.application_status as enum ('pending', 'approved', 'rejected', 'needs_more_info');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  role public.account_role not null default 'viewer',
  age_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.creator_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references public.profiles(id) on delete cascade,
  legal_name text not null,
  display_name text not null,
  country text not null,
  status public.application_status not null default 'pending',
  admin_notes text,
  submitted_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  video_path text,
  thumbnail_path text,
  restricted_18 boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
