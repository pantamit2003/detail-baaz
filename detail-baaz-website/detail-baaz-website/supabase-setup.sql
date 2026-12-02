-- Supabase > SQL Editor mein paste karke Run karo
create table if not exists public.videos (
  id bigint generated always as identity primary key,
  title text,
  path text not null,
  created_at timestamptz default now()
);
alter table public.videos enable row level security;
create policy "public can view videos" on public.videos for select using (true);
create policy "admin can add videos" on public.videos for insert to authenticated with check (true);
create policy "admin can delete videos" on public.videos for delete to authenticated using (true);

insert into storage.buckets (id, name, public) values ('videos','videos',true) on conflict (id) do nothing;
create policy "public can read video files" on storage.objects for select using (bucket_id = 'videos');
create policy "admin can upload video files" on storage.objects for insert to authenticated with check (bucket_id = 'videos');
create policy "admin can delete video files" on storage.objects for delete to authenticated using (bucket_id = 'videos');
