-- Relier les annonces aux photos privées validées par leur producteur.
alter table public.product_listings
  add column if not exists photo_asset_id uuid references public.product_photo_assets(id);
alter table public.product_listings
  alter column photo_url drop not null;
alter table public.product_listings
  drop constraint if exists product_listings_photo_url_check;
create index if not exists product_listings_photo_asset_id_idx
  on public.product_listings(photo_asset_id);
