-- LOGÔFIÉ DOUMAN — stockage privé et validation des photos de produits
-- Bucket market-product-photos est privé ; seuls les appels serveur avec service role accèdent aux fichiers.

create table if not exists public.product_photo_assets (
  id uuid primary key default gen_random_uuid(),
  producer_name text not null check (char_length(trim(producer_name)) between 2 and 100),
  producer_phone text not null check (char_length(producer_phone) between 8 and 30),
  original_photo_path text not null unique,
  enhanced_photo_path text not null unique,
  photo_consent_at timestamptz not null,
  producer_decision text not null default 'pending'
    check (producer_decision in ('pending', 'accepted', 'rejected')),
  producer_decision_token_hash text,
  producer_decision_expires_at timestamptz,
  producer_decided_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.product_photo_assets enable row level security;
-- Aucune politique publique : toutes les opérations passent par le serveur privé.

