-- Invite codes
create table if not exists public.invite_codes (
  code text primary key,
  created_by uuid references public.profiles(id) on delete set null,
  note text,
  max_uses int default 1 check (max_uses > 0),
  uses int default 0,
  expires_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.invite_redemptions (
  code text references public.invite_codes(code) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  redeemed_at timestamptz default now(),
  primary key (code, user_id)
);

create index if not exists idx_invite_codes_expires on public.invite_codes (expires_at);

alter table public.invite_codes enable row level security;
alter table public.invite_redemptions enable row level security;

create policy "read codes" on public.invite_codes for select using (true);
create policy "admins create codes" on public.invite_codes
  for insert with check (exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
create policy "admins manage codes" on public.invite_codes
  for all using (exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "read own or admin redemptions" on public.invite_redemptions
  for select using (auth.uid() = user_id or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
create policy "insert own redemption" on public.invite_redemptions
  for insert with check (auth.uid() = user_id);

-- Moderation
create table if not exists public.moderation_queue (
  id bigint generated always as identity primary key,
  target_type text check (target_type in ('post','comment')),
  target_id uuid not null,
  reason text,
  status text default 'pending' check (status in ('pending','approved','removed')),
  reporter_id uuid references public.profiles(id) on delete set null,
  moderator_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now(),
  decided_at timestamptz
);

create table if not exists public.reports (
  id bigint generated always as identity primary key,
  target_type text check (target_type in ('post','comment')),
  target_id uuid not null,
  reason text,
  reporter_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

alter table public.moderation_queue enable row level security;
alter table public.reports enable row level security;

create policy "insert own report" on public.reports
  for insert with check (auth.uid() = reporter_id);
create policy "read own reports or admin" on public.reports
  for select using (auth.uid() = reporter_id or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "admins manage queue" on public.moderation_queue
  for all using (exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));