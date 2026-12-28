-- Run this SQL in your Supabase Dashboard -> SQL Editor
-- Project: nycnknpatyeamffwtsre (BrightSmile Dental Care)

create extension if not exists pgcrypto;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 120),
  phone text not null check (char_length(trim(phone)) >= 10 and char_length(phone) <= 25),
  email text check (email is null or (char_length(email) <= 160 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$')),
  preferred_date date not null,
  preferred_time text not null check (char_length(trim(preferred_time)) between 5 and 20),
  service text not null check (char_length(trim(service)) between 2 and 120),
  message text check (message is null or char_length(message) <= 1000),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- Index for reviewing upcoming bookings inside the Supabase dashboard
create index if not exists idx_appointments_preferred_date
  on public.appointments (preferred_date, preferred_time);

-- Protect patient contact details with Row Level Security (RLS)
alter table public.appointments enable row level security;

-- Allow website visitors to submit new pending appointment requests only.
-- SELECT, UPDATE, and DELETE remain closed by default so patient details stay
-- private and accessible only to clinic staff inside the Supabase dashboard
-- (or a server using the private service role key).
drop policy if exists "Allow public appointment submissions" on public.appointments;
create policy "Allow public appointment submissions"
  on public.appointments
  for insert
  to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Allow authenticated read appointments" on public.appointments;
drop policy if exists "Allow authenticated update appointments" on public.appointments;
