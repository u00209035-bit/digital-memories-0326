-- 03/26: mavjud bazani saytga moslash. Ma'lumot o'chirilmaydi.
-- DIQQAT: shu jadvallardagi ESKI RLS policy'lar o'chirilib, qaytadan yoziladi.
begin;
alter table public.students add column if not exists slug text, add column if not exists featured boolean not null default false;
update public.students set slug = 'talaba-' || left(id::text, 8) where slug is null or slug = '';
create unique index if not exists students_slug_key on public.students (slug);
alter table public.memories add column if not exists category text not null default 'Classroom';
alter table public.timeline add column if not exists phase text;
create table if not exists public.site_settings (id int primary key default 1, group_name text default '03/26',
  motto text default 'One group. Different stories. Endless memories.', hero_text text default 'We came as strangers. We became a story.',
  hero_description text default 'Guruhimizning raqamli xotiralar arxivi.', hero_image_url text,
  location text default 'Toshkent', mentors text default 'Guruh ustozlari', values_list jsonb default '["Samimiylik","Hurmat"]');
insert into public.site_settings (id) values (1) on conflict do nothing;
create table if not exists public.time_capsules (id uuid primary key default gen_random_uuid(),
  author text not null check (char_length(author) <= 40), unlock_year text not null,
  message text not null check (char_length(message) <= 1000), created_at timestamptz not null default now());

create or replace function public.is_admin() returns boolean language sql stable set search_path = ''
as $$ select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin' $$;

do $$ declare p record; t text; begin
  foreach t in array array['students','memories','timeline','guestbook','site_settings','time_capsules'] loop
    execute format('alter table public.%I enable row level security', t);
    for p in select policyname from pg_policies where schemaname='public' and tablename=t loop
      execute format('drop policy %I on public.%I', p.policyname, t);
    end loop;
    execute format('create policy "admin all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    if t <> 'time_capsules' then
      execute format('create policy "public read" on public.%I for select using (true)', t);
    end if;
    if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
-- Vaqt kapsulasi matni yashirin qoladi (faqat admin o'qiydi)
create policy "public insert" on public.time_capsules for insert with check (true);
create policy "public insert" on public.guestbook for insert with check (
  char_length(btrim(name)) between 2 and 40 and char_length(btrim(message)) between 2 and 500);

create or replace function public.guestbook_limit() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.created_at := now();
  if (select count(*) from public.guestbook where created_at > now() - interval '1 minute') >= 10 then
    raise exception 'Juda ko''p xabar, birozdan keyin urinib ko''ring';
  end if;
  return new;
end $$;
drop trigger if exists guestbook_limit on public.guestbook;
create trigger guestbook_limit before insert on public.guestbook for each row execute function public.guestbook_limit();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('memories','memories',true,52428800, array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "0326 admin media" on storage.objects;
create policy "0326 admin media" on storage.objects for all to authenticated
  using (bucket_id = 'memories' and public.is_admin()) with check (bucket_id = 'memories' and public.is_admin());
commit;

-- Storage'da eski ortiqcha policy bormi? Natijani tekshiring:
select policyname, cmd, roles, qual, with_check from pg_policies where schemaname='storage' and tablename='objects';
