-- BrandVate contact form. Run once in Supabase Dashboard -> SQL Editor (safe to re-run).
-- Visitors can only ADD enquiries. Read them in Table Editor -> enquiries (dashboard login only).

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200 and email like '%@%'),
  phone text not null default '' check (char_length(phone) <= 40),
  services text not null default '' check (char_length(services) <= 400),
  package text not null default '' check (char_length(package) <= 120),
  timeline text not null default '' check (char_length(timeline) <= 120),
  meeting_platform text not null default '' check (char_length(meeting_platform) <= 80),
  meeting_date text not null default '' check (char_length(meeting_date) <= 20),
  meeting_time text not null default '' check (char_length(meeting_time) <= 20),
  message text not null default '' check (char_length(message) <= 5000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'quoted', 'booked')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

drop policy if exists "enquiries public insert" on public.enquiries;
create policy "enquiries public insert" on public.enquiries
  for insert to anon, authenticated with check (status = 'new');
