-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  handle text unique,
  avatar_url text,
  neighborhood text,
  role text default 'user',
  created_at timestamptz default now()
);

-- Posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  text text,
  media_urls text[] default '{}',
  visibility text default 'public',
  created_at timestamptz default now()
);

-- Comments
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  text text not null,
  created_at timestamptz default now()
);

-- Reactions
create table if not exists public.reactions (
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  type text check (type in ('like','love','smile')),
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);

-- Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  geo_hash text,
  created_at timestamptz default now()
);

-- RSVPs
create table if not exists public.event_rsvps (
  event_id uuid references public.events(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  status text check (status in ('going','interested')),
  created_at timestamptz default now(),
  primary key (event_id, user_id)
);

-- Indexes
create index if not exists idx_posts_created on public.posts (created_at desc);
create index if not exists idx_comments_post on public.comments (post_id, created_at);
create index if not exists idx_events_starts on public.events (starts_at);

-- RLS
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
alter table public.events enable row level security;
alter table public.event_rsvps enable row level security;

-- Profiles
create policy "read profiles" on public.profiles for select using (true);
create policy "insert self" on public.profiles for insert with check (auth.uid() = id);
create policy "update self" on public.profiles for update using (auth.uid() = id);

-- Posts
create policy "read posts" on public.posts for select using (true);
create policy "insert own post" on public.posts for insert with check (auth.uid() = user_id);
create policy "update own post" on public.posts for update using (auth.uid() = user_id);
create policy "delete own or admin post" on public.posts for delete using (auth.uid() = user_id or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- Comments
create policy "read comments" on public.comments for select using (true);
create policy "insert own comment" on public.comments for insert with check (auth.uid() = user_id);
create policy "update own comment" on public.comments for update using (auth.uid() = user_id);
create policy "delete own or admin comment" on public.comments for delete using (auth.uid() = user_id or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- Reactions
create policy "read reactions" on public.reactions for select using (true);
create policy "upsert own reaction" on public.reactions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Events
create policy "read events" on public.events for select using (true);
create policy "insert own event" on public.events for insert with check (auth.uid() = host_id);
create policy "update own event" on public.events for update using (auth.uid() = host_id);
create policy "delete own or admin event" on public.events for delete using (auth.uid() = host_id or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- RSVPs
create policy "read rsvps" on public.event_rsvps for select using (true);
create policy "upsert own rsvp" on public.event_rsvps for all using (auth.uid() = user_id) with check (auth.uid() = user_id);