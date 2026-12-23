-- SauceLab accounts + feed. Paste into Supabase > SQL Editor > New query > Run.
create table if not exists public.profiles(
  id uuid primary key references auth.users on delete cascade,
  name text, handle text unique, photo text, bio text,
  created_at timestamptz default now());
create table if not exists public.posts(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  text text check (char_length(text) <= 500), title text, genre text, dur real,
  cover text, audio_path text, project jsonb,
  created_at timestamptz default now());
create table if not exists public.likes(
  post_id uuid references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  primary key(post_id,user_id));
create table if not exists public.comments(
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 300),
  created_at timestamptz default now());
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.likes enable row level security;
alter table public.comments enable row level security;
create policy "read profiles" on public.profiles for select using (true);
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "read posts" on public.posts for select using (true);
create policy "own posts insert" on public.posts for insert with check (auth.uid() = user_id);
create policy "own posts delete" on public.posts for delete using (auth.uid() = user_id);
create policy "read likes" on public.likes for select using (true);
create policy "own likes insert" on public.likes for insert with check (auth.uid() = user_id);
create policy "own likes delete" on public.likes for delete using (auth.uid() = user_id);
create policy "read comments" on public.comments for select using (true);
create policy "own comments insert" on public.comments for insert with check (auth.uid() = user_id);
create policy "own comments delete" on public.comments for delete using (auth.uid() = user_id);
insert into storage.buckets (id, name, public, file_size_limit) values ('tracks','tracks',true,26214400) on conflict (id) do nothing;
create policy "read tracks" on storage.objects for select using (bucket_id = 'tracks');
create policy "upload own tracks" on storage.objects for insert to authenticated with check (bucket_id = 'tracks' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete own tracks" on storage.objects for delete to authenticated using (bucket_id = 'tracks' and (storage.foldername(name))[1] = auth.uid()::text);
