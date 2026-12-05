-- Portfolio Platform Initial Schema (Supabase / PostgreSQL)
-- Run this migration in your Supabase SQL Editor when enabling cloud persistence.

create table if not exists public.portfolio_state (
  id text primary key default 'primary',
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_inquiries (
  id text primary key,
  name text not null,
  email text not null,
  company text default '',
  opportunity_type text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  email_delivered boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.portfolio_state enable row level security;
alter table public.contact_inquiries enable row level security;

-- Public read access to published portfolio content only via server API (service_role bypasses RLS)
create policy "Public read portfolio state"
  on public.portfolio_state
  for select
  using (true);

-- Inquiries are private; only service_role (server-side API) can read/write
create policy "Deny anon select inquiries"
  on public.contact_inquiries
  for select
  using (false);

