-- LOGÔFIÉ DOUMAN — schéma SQL consolidé pour ENVIRONNEMENT DE TEST UNIQUEMENT
-- Préparé à partir de market-watch/server.js et des scripts SQL existants.
--
-- AVANT TOUTE UTILISATION :
-- 1) Vérifier que le projet Supabase est un PROJET DE TEST dédié et distinct de la production.
-- 2) Vérifier l'URL/ref du projet dans le tableau de bord avant toute exécution.
-- 3) Utiliser uniquement des données fictives.
-- 4) Ne jamais placer SUPABASE_SERVICE_ROLE_KEY dans le navigateur.
-- 5) Ce fichier n'a PAS été exécuté. Il ne crée aucun projet ni bucket à lui seul.
--
-- Le bucket Storage "market-product-photos" doit être créé séparément comme bucket PRIVÉ
-- dans le projet de test. L'API serveur utilise la clé service_role pour y accéder.
-- Aucun accès Storage public n'est prévu.
--
-- Ordre : ce fichier regroupe les tables et la fonction RPC nécessaires aux appels DB
-- actuellement présents dans market-watch/server.js. Il remplace, pour le test isolé,
-- l'assemblage manuel des scripts SQL qui se chevauchent. Ne pas le lancer sur la production.

begin;

create extension if not exists pgcrypto;

-- 1. Relevés de prix soumis par les correspondants
create table public.market_submissions (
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

create table public.market_prices (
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

create unique index market_prices_submission_id_unique
  on public.market_prices(submission_id)
  where submission_id is not null;
create index market_submissions_status_created_idx
  on public.market_submissions(status, created_at desc);
create index market_prices_locality_product_date_idx
  on public.market_prices(locality, product, observed_at desc);

-- 2. Inscriptions des producteurs, acheteurs et transporteurs
create table public.partner_registrations (
  id uuid primary key default gen_random_uuid(),
  role text not null check (role in ('producer', 'buyer', 'transporter')),
  name text not null check (char_length(trim(name)) between 2 and 100),
  phone text not null check (
    length(regexp_replace(phone, '[^0-9]', '', 'g')) between 8 and 15
  ),
  locality text not null check (char_length(trim(locality)) between 1 and 100),
  activity text not null check (char_length(trim(activity)) between 1 and 180),
  quantity text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  reviewed_at timestamptz,
  review_note text check (review_note is null or char_length(review_note) <= 500),
  created_at timestamptz not null default now()
);
create index partner_registrations_status_created_idx
  on public.partner_registrations(status, created_at);

-- 3. Profils transporteurs
create table public.transporter_profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  phone text not null check (
    length(regexp_replace(phone, '[^0-9]', '', 'g')) between 8 and 15
  ),
  vehicle text not null check (char_length(trim(vehicle)) between 1 and 60),
  capacity text not null check (char_length(trim(capacity)) between 1 and 80),
  locality text not null check (char_length(trim(locality)) between 1 and 100),
  routes text not null check (char_length(trim(routes)) between 1 and 250),
  rate text,
  availability text not null check (char_length(trim(availability)) between 1 and 60),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  reviewed_at timestamptz,
  review_note text check (review_note is null or char_length(review_note) <= 500),
  created_at timestamptz not null default now()
);
create index transporter_profiles_status_created_idx
  on public.transporter_profiles(status, created_at);

-- 4. Photos privées et validation explicite par le producteur
-- Le consentement stocké ici concerne l'envoi et la retouche du fichier.
-- Il ne doit pas être déduit du simple consentement à l'aperçu local du prototype.
create table public.product_photo_assets (
  id uuid primary key default gen_random_uuid(),
  producer_name text not null check (char_length(trim(producer_name)) between 2 and 100),
  producer_phone text not null check (
    length(regexp_replace(producer_phone, '[^0-9]', '', 'g')) between 8 and 15
  ),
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

-- 5. Annonces produits reliées à une photo privée validée
-- Une annonce ne peut être soumise que si elle référence une photo acceptée par le producteur.
create table public.product_listings (
  id uuid primary key default gen_random_uuid(),
  product text not null check (char_length(trim(product)) between 1 and 100),
  description text not null check (char_length(trim(description)) between 1 and 500),
  producer text not null check (char_length(trim(producer)) between 1 and 100),
  phone text not null check (
    length(regexp_replace(phone, '[^0-9]', '', 'g')) between 8 and 15
  ),
  locality text not null check (char_length(trim(locality)) between 1 and 100),
  photo_url text,
  photo_asset_id uuid not null references public.product_photo_assets(id),
  quantity numeric(14,2) not null check (quantity > 0),
  unit text not null check (char_length(unit) between 1 and 20),
  price numeric(14,2) not null check (price > 0),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  review_note text check (review_note is null or char_length(review_note) <= 500),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index product_listings_status_created_idx
  on public.product_listings(status, created_at);
create index product_listings_photo_asset_id_idx
  on public.product_listings(photo_asset_id);

-- 6. Suivi financier déclaratif : aucun paiement ni encaissement
create table public.finance_entries (
  id uuid primary key default gen_random_uuid(),
  entry_type text not null check (entry_type in ('sale', 'transport', 'expense')),
  label text not null check (char_length(trim(label)) between 2 and 120),
  gross_amount numeric(14,2) not null check (gross_amount > 0),
  commission_rate numeric(5,2) not null default 0
    check (commission_rate >= 0 and commission_rate <= 10),
  commission_amount numeric(14,2)
    generated always as (round(gross_amount * commission_rate / 100, 2)) stored,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  transaction_date date not null default current_date,
  notes text check (notes is null or char_length(notes) <= 500),
  created_at timestamptz not null default now(),
  constraint expense_has_no_commission check (entry_type <> 'expense' or commission_rate = 0)
);
create index finance_entries_type_status_date_idx
  on public.finance_entries(entry_type, status, transaction_date desc);

-- 7. Validation atomique d'un relevé de prix (appelée par server.js)
create or replace function public.review_market_submission(
  p_submission_id uuid,
  p_decision text,
  p_review_note text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_submission public.market_submissions%rowtype;
  v_price_id uuid;
begin
  if p_decision not in ('approve', 'reject') then
    raise exception 'Invalid decision';
  end if;

  select *
    into v_submission
    from public.market_submissions
   where id = p_submission_id
     and status = 'pending'
   for update;

  if not found then
    return jsonb_build_object('outcome', 'not_found');
  end if;

  if p_decision = 'reject' then
    update public.market_submissions
       set status = 'rejected',
           reviewed_at = now(),
           review_note = nullif(left(trim(coalesce(p_review_note, '')), 500), '')
     where id = p_submission_id;
    return jsonb_build_object('outcome', 'rejected');
  end if;

  insert into public.market_prices (
    locality, market_name, product, producer_price, market_price,
    unit, observed_at, source_type, source_label, submission_id
  ) values (
    v_submission.locality,
    v_submission.market_name,
    v_submission.product,
    v_submission.producer_price,
    v_submission.market_price,
    v_submission.unit,
    v_submission.observed_at,
    'local_correspondent',
    case
      when v_submission.correspondent_code is not null and v_submission.correspondent_code <> ''
        then 'Correspondant ' || v_submission.correspondent_code
      else 'Correspondant local'
    end,
    v_submission.id
  )
  returning id into v_price_id;

  update public.market_submissions
     set status = 'approved',
         reviewed_at = now(),
         review_note = nullif(left(trim(coalesce(p_review_note, '')), 500), '')
   where id = p_submission_id;

  return jsonb_build_object('outcome', 'approved', 'price_id', v_price_id);
end;
$$;

-- 8. RLS : aucune politique publique. Toutes les opérations passent par l'API serveur.
alter table public.market_submissions enable row level security;
alter table public.market_prices enable row level security;
alter table public.partner_registrations enable row level security;
alter table public.transporter_profiles enable row level security;
alter table public.product_photo_assets enable row level security;
alter table public.product_listings enable row level security;
alter table public.finance_entries enable row level security;

revoke all on table public.market_submissions from anon, authenticated;
revoke all on table public.market_prices from anon, authenticated;
revoke all on table public.partner_registrations from anon, authenticated;
revoke all on table public.transporter_profiles from anon, authenticated;
revoke all on table public.product_photo_assets from anon, authenticated;
revoke all on table public.product_listings from anon, authenticated;
revoke all on table public.finance_entries from anon, authenticated;

grant all on table public.market_submissions to service_role;
grant all on table public.market_prices to service_role;
grant all on table public.partner_registrations to service_role;
grant all on table public.transporter_profiles to service_role;
grant all on table public.product_photo_assets to service_role;
grant all on table public.product_listings to service_role;
grant all on table public.finance_entries to service_role;

revoke all on function public.review_market_submission(uuid, text, text) from public;
revoke all on function public.review_market_submission(uuid, text, text) from anon;
revoke all on function public.review_market_submission(uuid, text, text) from authenticated;
grant execute on function public.review_market_submission(uuid, text, text) to service_role;

commit;

-- Contrôles manuels à faire AVANT une éventuelle exécution sur le seul projet de test :
-- - confirmer que toutes les tables et colonnes correspondent aux requêtes de server.js ;
-- - confirmer que le bucket market-product-photos existe et reste privé ;
-- - tester RLS et les permissions avec des comptes de test ;
-- - confirmer que le consentement upload/retouche est distinct de l'aperçu local ;
-- - prévoir une politique de suppression/rétention des photos et des données personnelles.
