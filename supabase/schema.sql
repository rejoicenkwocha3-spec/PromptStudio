-- PromptStudio schema. Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text,
  plan text not null default 'free' check (plan in ('free','starter','plus','studio')),
  credits_used int not null default 0,
  credits_reset_at timestamptz not null default date_trunc('month', now()),
  stripe_customer_id text,
  created_at timestamptz not null default now()
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null check (char_length(content) <= 500),
  created_at timestamptz not null default now()
);
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  instructions text not null,
  schedule text not null default 'manual' check (schedule in ('manual','daily','weekly')),
  status text not null default 'idle' check (status in ('idle','done','failed')),
  last_output text, last_run_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.integrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null, note text,
  created_at timestamptz not null default now(),
  unique (user_id, provider)
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1,
  created_at timestamptz not null default now()
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  stripe_session_id text unique not null, amount_total int, plan text,
  created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, message text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.memories enable row level security;
alter table public.tasks enable row level security;
alter table public.integrations enable row level security;
alter table public.usage_events enable row level security;
alter table public.payments enable row level security;
alter table public.contact_messages enable row level security;

-- profiles: read own; update only non-privileged columns (plan/credits are server-managed)
create policy "profiles read own" on public.profiles for select using (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated, anon;
grant update (full_name) on public.profiles to authenticated;

create policy "conv own" on public.conversations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "msg own" on public.messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "mem own" on public.memories for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "task own" on public.tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "int own" on public.integrations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "usage read own" on public.usage_events for select using (auth.uid() = user_id);
create policy "pay read own" on public.payments for select using (auth.uid() = user_id);
-- contact_messages / payments writes: service role only (no policies).

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
-- backfill existing users
insert into public.profiles (id, email) select id, email from auth.users on conflict do nothing;

-- Credit metering (security definer so users cannot edit their own counters).
create or replace function public.plan_limit(p text) returns int language sql immutable as $$
  select case p when 'starter' then 300 when 'plus' then 1000 when 'studio' then 4000 else 25 end $$;

create or replace function public.consume_credit(kind text, amount int default 1) returns boolean
language plpgsql security definer set search_path = public as $$
declare prof public.profiles;
begin
  select * into prof from public.profiles where id = auth.uid() for update;
  if not found then return false; end if;
  if prof.credits_reset_at < date_trunc('month', now()) then
    update public.profiles set credits_used = 0, credits_reset_at = date_trunc('month', now()) where id = prof.id;
    prof.credits_used := 0;
  end if;
  if prof.credits_used + amount > public.plan_limit(prof.plan) then return false; end if;
  update public.profiles set credits_used = credits_used + amount where id = prof.id;
  insert into public.usage_events (user_id, kind, credits) values (prof.id, kind, amount);
  return true;
end $$;
revoke all on function public.consume_credit(text,int) from public, anon;
grant execute on function public.consume_credit(text,int) to authenticated;
