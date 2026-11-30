-- LOGOFIE MARKET WATCH
-- Run this SQL in the Supabase SQL Editor for the project's database.
-- Never put the Supabase service-role key in the browser or in GitHub.

create extension if not exists pgcrypto;

create table if not exists public.market_submissions (
  id uuid primary key default gen_random_uuid(),
  locality text not null,
  market_name text not null,
  product text not null,
  producer_price numeric(12,2),
  market_price numeric(12,2) not null,
  unit text not null,
  quantity numeric(12,2),
  observed_at date not null,
  correspondent_code text,
  notes text,
  photo_url text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now(),
  constraint producer_price_positive check (producer_price is null or producer_price > 0),
  constraint market_price_positive check (market_price > 0),
  constraint quantity_positive check (quantity is null or quantity > 0)
);

create table if not exists public.market_prices (
  id uuid primary key default gen_random_uuid(),
  locality text not null,
  market_name text not null,
  product text not null,
  producer_price numeric(12,2),
  market_price numeric(12,2) not null,
  unit text not null,
  observed_at date not null,
  source_type text not null default 'local_correspondent'
    check (source_type in ('official', 'local_correspondent', 'seller_declared', 'estimated')),
  source_label text not null default 'Correspondant local',
  submission_id uuid references public.market_submissions(id),
  published_at timestamptz not null default now(),
  constraint published_market_price_positive check (market_price > 0)
);

create index if not exists market_submissions_status_created_idx
  on public.market_submissions(status, created_at desc);
create index if not exists market_prices_locality_product_date_idx
  on public.market_prices(locality, product, observed_at desc);

alter table public.market_submissions enable row level security;
alter table public.market_prices enable row level security;

-- No public table policies are created. All access goes through the server API.
-- The server uses the service-role key stored only in its hosting environment.


-- Private registrations and transporter profiles; all access goes through the server API.
create table if not exists public.partner_registrations (
  id uuid primary key default gen_random_uuid(),
  role text not null check (role in ('producer','buyer','transporter')),
  name text not null check (char_length(trim(name)) between 2 and 100),
  phone text not null check (length(regexp_replace(phone, '[^0-9]', '', 'g')) between 8 and 15),
  locality text not null check (char_length(trim(locality)) between 1 and 100),
  activity text not null check (char_length(trim(activity)) between 1 and 180),
  quantity text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now()
);
create table if not exists public.transporter_profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  phone text not null check (length(regexp_replace(phone, '[^0-9]', '', 'g')) between 8 and 15),
  vehicle text not null check (char_length(trim(vehicle)) between 1 and 60),
  capacity text not null check (char_length(trim(capacity)) between 1 and 80),
  locality text not null check (char_length(trim(locality)) between 1 and 100),
  routes text not null check (char_length(trim(routes)) between 1 and 250),
  rate text,
  availability text not null check (char_length(trim(availability)) between 1 and 60),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now()
);
create index if not exists partner_registrations_status_created_idx on public.partner_registrations(status, created_at asc);
create index if not exists transporter_profiles_status_created_idx on public.transporter_profiles(status, created_at asc);
alter table public.partner_registrations enable row level security;
alter table public.transporter_profiles enable row level security;
revoke all on table public.partner_registrations from anon, authenticated;
revoke all on table public.transporter_profiles from anon, authenticated;
grant all on table public.partner_registrations to service_role;
grant all on table public.transporter_profiles to service_role;
