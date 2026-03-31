-- ============================================================
-- Markdownify API — Database Schema
-- Run this in the Supabase SQL Editor (single execution)
-- ============================================================

-- 1. Enable required extensions
-- ============================================================
create extension if not exists "pgcrypto";

-- 2. api_keys table
-- ============================================================
create table public.api_keys (
  id               uuid        primary key default gen_random_uuid(),
  api_key          text        unique not null default ('mk_' || encode(gen_random_bytes(32), 'hex')),
  user_email       text        not null,
  created_at       timestamptz not null default now(),
  status           text        not null default 'active'
                    check (status in ('active', 'revoked')),
  credits_remaining integer    not null default 1000
);

-- Index for fast key lookups on every API request
create index idx_api_keys_api_key on public.api_keys (api_key);

-- 3. api_logs table
-- ============================================================
create table public.api_logs (
  id           uuid        primary key default gen_random_uuid(),
  api_key_id   uuid        not null references public.api_keys (id) on delete cascade,
  target_url   text        not null,
  created_at   timestamptz not null default now(),
  status_code  integer     not null
);

-- Index for querying logs by key
create index idx_api_logs_api_key_id on public.api_logs (api_key_id);

-- 4. Row Level Security
-- ============================================================
-- Enable RLS on both tables. The Next.js backend uses the
-- Service Role Key which bypasses RLS entirely, so no
-- permissive policies are needed for server-side access.
--
-- The restrictive default (deny-all) ensures that anon / 
-- authenticated JWTs from the client can never touch these
-- tables directly.
-- ============================================================

alter table public.api_keys  enable row level security;
alter table public.api_logs  enable row level security;

-- Deny-all baseline: no policy = no access for non-service roles.
-- Add granular policies below only if you later expose these
-- tables to end-users via Supabase client-side auth.
