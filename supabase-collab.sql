-- SauceLab: cloud save + live collab
create table if not exists public.projects(
  id text primary key,
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  title text,
  json text not null,
  meta jsonb,
  collab_code text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create table if not exists public.project_members(
  project_id text references public.projects(id) on delete cascade,
  user_id uuid references auth.users on delete cascade,
  joined_at timestamptz default now(),
  primary key(project_id,user_id)
);
alter table public.projects enable row level security;
alter table public.project_members enable row level security;

create or replace function public.is_member(pid text) returns boolean language sql security definer set search_path=public stable as $$
  select exists(select 1 from projects p where p.id=pid and p.owner=auth.uid())
      or exists(select 1 from project_members m where m.project_id=pid and m.user_id=auth.uid());
$$;

drop policy if exists "proj read" on public.projects;
drop policy if exists "proj insert" on public.projects;
drop policy if exists "proj update" on public.projects;
drop policy if exists "proj delete" on public.projects;
create policy "proj read" on public.projects for select using (public.is_member(id));
create policy "proj insert" on public.projects for insert with check (owner=auth.uid());
create policy "proj update" on public.projects for update using (public.is_member(id));
create policy "proj delete" on public.projects for delete using (owner=auth.uid());

drop policy if exists "members read" on public.project_members;
drop policy if exists "members leave" on public.project_members;
create policy "members read" on public.project_members for select using (public.is_member(project_id));
create policy "members leave" on public.project_members for delete using (user_id=auth.uid() or exists(select 1 from public.projects p where p.id=project_id and p.owner=auth.uid()));

create or replace function public.join_project(pid text, code text) returns boolean language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null then return false; end if;
  if not exists(select 1 from projects where id=pid and collab_code is not null and collab_code=code) then return false; end if;
  insert into project_members(project_id,user_id) values(pid,auth.uid()) on conflict do nothing;
  return true;
end $$;
grant execute on function public.join_project(text,text) to authenticated;
grant execute on function public.is_member(text) to authenticated;

insert into storage.buckets(id,name,public) values('audio','audio',false) on conflict (id) do nothing;
drop policy if exists "audio read" on storage.objects;
drop policy if exists "audio write" on storage.objects;
drop policy if exists "audio update" on storage.objects;
create policy "audio read" on storage.objects for select to authenticated using (bucket_id='audio' and public.is_member((storage.foldername(name))[1]));
create policy "audio write" on storage.objects for insert to authenticated with check (bucket_id='audio' and (public.is_member((storage.foldername(name))[1]) or not exists(select 1 from public.projects p where p.id=(storage.foldername(name))[1])));
create policy "audio update" on storage.objects for update to authenticated using (bucket_id='audio' and public.is_member((storage.foldername(name))[1]));
