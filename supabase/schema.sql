-- Play With Me - Supabase Schema
-- Run this SQL in your Supabase SQL Editor

-- =====================
-- USERS
-- =====================
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  kakao_id text unique,
  username text unique not null,
  nickname text not null,
  school text,
  grade text,
  bio text,
  photo_url text,
  created_at timestamptz default now()
);

alter table public.users enable row level security;

create policy "Users are viewable by everyone"
  on public.users for select using (true);

create policy "Users can update their own profile"
  on public.users for update using (auth.uid() = id);

-- =====================
-- ACTIVITIES
-- =====================
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  host_id uuid references public.users(id) on delete cascade not null,
  title text not null,
  category text check (category in ('offline', 'online', 'study', 'other')) default 'offline',
  description text not null default '',
  location text,
  date timestamptz not null,
  max_participants int not null default 4,
  visibility text check (visibility in ('public', 'friends', 'close_friends')) default 'public',
  join_type text check (join_type in ('auto', 'approval')) default 'auto',
  status text check (status in ('open', 'closed', 'done')) default 'open',
  created_at timestamptz default now()
);

alter table public.activities enable row level security;

create policy "Public activities are viewable by everyone"
  on public.activities for select using (visibility = 'public');

create policy "Hosts can manage their activities"
  on public.activities for all using (auth.uid() = host_id);

create policy "Authenticated users can create activities"
  on public.activities for insert with check (auth.uid() = host_id);

-- =====================
-- PARTICIPANTS
-- =====================
create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid references public.activities(id) on delete cascade not null,
  user_id uuid references public.users(id) on delete cascade not null,
  status text check (status in ('pending', 'approved', 'rejected', 'auto_joined')) default 'pending',
  created_at timestamptz default now(),
  unique(activity_id, user_id)
);

alter table public.participants enable row level security;

create policy "Participants viewable by activity members"
  on public.participants for select using (
    auth.uid() = user_id or
    auth.uid() in (select host_id from public.activities where id = activity_id)
  );

create policy "Users can join activities"
  on public.participants for insert with check (auth.uid() = user_id);

create policy "Hosts can manage participants"
  on public.participants for update using (
    auth.uid() in (select host_id from public.activities where id = activity_id)
  );

-- =====================
-- FRIENDSHIPS
-- =====================
create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null,
  friend_id uuid references public.users(id) on delete cascade not null,
  source text check (source in ('kakao_sync', 'manual')) default 'manual',
  is_close_friend boolean default false,
  status text check (status in ('pending', 'accepted')) default 'pending',
  created_at timestamptz default now(),
  unique(user_id, friend_id)
);

alter table public.friendships enable row level security;

create policy "Users can view their own friendships"
  on public.friendships for select using (auth.uid() = user_id or auth.uid() = friend_id);

create policy "Users can create friend requests"
  on public.friendships for insert with check (auth.uid() = user_id);

create policy "Users can update friendship status"
  on public.friendships for update using (auth.uid() = friend_id or auth.uid() = user_id);

-- =====================
-- MESSAGES
-- =====================
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid references public.activities(id) on delete cascade not null,
  user_id uuid references public.users(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);

alter table public.messages enable row level security;

create policy "Messages viewable by approved participants"
  on public.messages for select using (
    auth.uid() in (
      select user_id from public.participants
      where activity_id = messages.activity_id
      and status in ('approved', 'auto_joined')
    )
    or auth.uid() in (select host_id from public.activities where id = messages.activity_id)
  );

create policy "Approved participants can send messages"
  on public.messages for insert with check (
    auth.uid() = user_id and (
      auth.uid() in (
        select user_id from public.participants
        where activity_id = messages.activity_id
        and status in ('approved', 'auto_joined')
      )
      or auth.uid() in (select host_id from public.activities where id = messages.activity_id)
    )
  );

-- Enable Realtime for messages
alter publication supabase_realtime add table public.messages;

-- =====================
-- NOTIFICATIONS
-- =====================
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null,
  type text check (type in ('join_request', 'join_approved', 'join_rejected', 'new_message', 'friend_request', 'friend_accepted')) not null,
  content text not null,
  read boolean default false,
  activity_id uuid references public.activities(id) on delete set null,
  created_at timestamptz default now()
);

alter table public.notifications enable row level security;

create policy "Users can view their own notifications"
  on public.notifications for select using (auth.uid() = user_id);

create policy "Users can update their own notifications"
  on public.notifications for update using (auth.uid() = user_id);

-- Enable Realtime for notifications
alter publication supabase_realtime add table public.notifications;
