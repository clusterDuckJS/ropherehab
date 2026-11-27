-- Rophe Rehab Supabase Schema (Future Backend Integration)
-- Run this SQL in your Supabase project's SQL Editor when ready to enable
-- persistent appointment request storage and dynamic patient testimonials.

create extension if not exists "pgcrypto";

-- 1. Appointment Requests Table
create table if not exists public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  phone text not null check (char_length(trim(phone)) >= 7),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  service text not null,
  preferred_time text not null check (preferred_time in ('Morning', 'Evening', 'Either')),
  wsib_or_insurance boolean not null default false,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.appointment_requests enable row level security;

-- Allow public visitors to submit booking requests (anon INSERT only; no public SELECT to protect patient PII)
drop policy if exists "Allow public appointment submissions" on public.appointment_requests;
create policy "Allow public appointment submissions"
  on public.appointment_requests
  for insert
  to anon, authenticated
  with check (true);

-- Clinic staff (authenticated users) can view and manage requests
drop policy if exists "Authenticated staff can view appointments" on public.appointment_requests;
create policy "Authenticated staff can view appointments"
  on public.appointment_requests
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated staff can update appointments" on public.appointment_requests;
create policy "Authenticated staff can update appointments"
  on public.appointment_requests
  for update
  to authenticated
  using (true)
  with check (true);

-- 2. Published Patient Testimonials Table (optional future CMS)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  therapist_name text,
  highlight text not null,
  quote text not null,
  rating smallint not null default 5 check (rating between 1 and 5),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

drop policy if exists "Public can read published testimonials" on public.testimonials;
create policy "Public can read published testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (is_published = true);
