-- LOGÔFIÉ DOUMAN — liaison des annonces aux photos privées validées par le producteur.
-- À exécuter APRÈS admin_market_schema.sql et product_photo_storage_schema.sql.
-- Compatible avec une installation où product_listings existe déjà.

create table if not exists public.product_listings (
  id uuid primary key default gen_random_uuid(),
  product text not null check (char_length(trim(product)) between 1 and 100),
  description text not null check (char_length(trim(description)) between 1 and 500),
  producer text not null check (char_length(trim(producer)) between 1 and 100),
  phone text not null check (char_length(phone) between 8 and 30),
  locality text not null check (char_length(trim(locality)) between 1 and 100),
  photo_url text,
  photo_asset_id uuid references public.product_photo_assets(id),
  quantity numeric(14,2) not null check (quantity > 0),
  unit text not null check (char_length(unit) between 1 and 20),
  price numeric(14,2) not null check (price > 0),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text check (review_note is null or char_length(review_note) <= 500),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- admin_market_schema.sql créait auparavant photo_url NOT NULL sans photo_asset_id.
-- L'API actuelle insère photo_asset_id et génère l'URL signée à la lecture.
alter table public.product_listings
  add column if not exists photo_asset_id uuid references public.product_photo_assets(id);

alter table public.product_listings
  alter column photo_url drop not null;

create index if not exists product_listings_status_created_idx
  on public.product_listings(status, created_at);
create index if not exists product_listings_photo_asset_id_idx
  on public.product_listings(photo_asset_id);

alter table public.product_listings enable row level security;
-- Aucune politique publique : accès exclusivement via l'API serveur.
