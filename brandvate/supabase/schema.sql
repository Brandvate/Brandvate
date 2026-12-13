-- BrandVate contact form. Run once in Supabase Dashboard -> SQL Editor (safe to re-run).
-- Visitors can only ADD enquiries. Read them in Table Editor -> enquiries (dashboard login only).

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  business text not null default '' check (char_length(business) <= 160),
  email text not null check (char_length(email) between 3 and 200 and email like '%@%'),
  whatsapp text not null default '' check (char_length(whatsapp) <= 40),
  location text not null default '' check (char_length(location) <= 160),
  link text not null default '' check (char_length(link) <= 300),
  stage text not null default '' check (char_length(stage) <= 120),
  services text not null default '' check (char_length(services) <= 600),
  goals text not null default '' check (char_length(goals) <= 800),
  timeline text not null default '' check (char_length(timeline) <= 120),
  contact_method text not null default '' check (char_length(contact_method) <= 80),
  message text not null default '' check (char_length(message) <= 5000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'quoted', 'booked')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

drop policy if exists "enquiries public insert" on public.enquiries;
create policy "enquiries public insert" on public.enquiries
  for insert to anon, authenticated with check (status = 'new');
