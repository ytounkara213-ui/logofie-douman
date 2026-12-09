-- LOGÔFIÉ DOUMAN — commandes agricoles réelles, sans paiement en ligne.
-- À exécuter manuellement par un administrateur autorisé après revue de cette branche.
-- Les fonctions sont transactionnelles : elles réservent/restaurent le stock sans dépassement concurrent.

alter table public.product_listings
  add column if not exists quantity_remaining numeric(14,2);

update public.product_listings
set quantity_remaining = quantity
where quantity_remaining is null;

alter table public.product_listings
  alter column quantity_remaining set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.product_listings'::regclass
      and conname = 'product_listings_quantity_remaining_check'
  ) then
    alter table public.product_listings
      add constraint product_listings_quantity_remaining_check
      check (quantity_remaining >= 0 and quantity_remaining <= quantity);
  end if;
end $$;

create table if not exists public.market_orders (
  id uuid primary key default gen_random_uuid(),
  product_listing_id uuid not null references public.product_listings(id),
  product_name text not null,
  producer_name text not null,
  buyer_name text not null check (char_length(trim(buyer_name)) between 2 and 100),
  buyer_phone text not null check (char_length(regexp_replace(buyer_phone, '[^0-9]', '', 'g')) between 8 and 15),
  quantity numeric(14,2) not null check (quantity > 0),
  unit text not null,
  unit_price numeric(14,2) not null check (unit_price > 0),
  goods_total numeric(14,2) not null check (goods_total > 0),
  delivery_locality text not null check (char_length(trim(delivery_locality)) between 1 and 100),
  notes text check (notes is null or char_length(notes) <= 500),
  status text not null default 'pending'
    check (status in ('pending','accepted','preparing','ready_for_pickup','in_transit','delivered','rejected','cancelled')),
  status_note text check (status_note is null or char_length(status_note) <= 500),
  tracking_token_hash text not null unique check (length(tracking_token_hash) = 64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists market_orders_status_created_idx
  on public.market_orders(status, created_at asc);
create index if not exists market_orders_listing_created_idx
  on public.market_orders(product_listing_id, created_at desc);

alter table public.market_orders enable row level security;
revoke all on table public.market_orders from anon, authenticated;
grant all on table public.market_orders to service_role;

create or replace function public.create_market_order(
  p_product_id uuid,
  p_buyer_name text,
  p_buyer_phone text,
  p_delivery_locality text,
  p_quantity numeric,
  p_notes text,
  p_tracking_token_hash text
)
returns public.market_orders
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_product public.product_listings%rowtype;
  v_order public.market_orders%rowtype;
begin
  if p_quantity is null or p_quantity <= 0
     or char_length(trim(coalesce(p_buyer_name, ''))) not between 2 and 100
     or char_length(regexp_replace(coalesce(p_buyer_phone, ''), '[^0-9]', '', 'g')) not between 8 and 15
     or char_length(trim(coalesce(p_delivery_locality, ''))) not between 1 and 100
     or char_length(coalesce(p_notes, '')) > 500
     or length(coalesce(p_tracking_token_hash, '')) <> 64 then
    raise exception 'INVALID_ORDER_INPUT' using errcode = 'P0001';
  end if;

  select * into v_product
  from public.product_listings
  where id = p_product_id
  for update;

  if not found then
    raise exception 'PRODUCT_NOT_FOUND' using errcode = 'P0001';
  end if;
  if v_product.status <> 'approved' then
    raise exception 'PRODUCT_NOT_AVAILABLE' using errcode = 'P0001';
  end if;
  if v_product.quantity_remaining < p_quantity then
    raise exception 'INSUFFICIENT_STOCK' using errcode = 'P0001';
  end if;

  update public.product_listings
  set quantity_remaining = quantity_remaining - p_quantity
  where id = p_product_id;

  insert into public.market_orders (
    product_listing_id, product_name, producer_name, buyer_name, buyer_phone,
    quantity, unit, unit_price, goods_total, delivery_locality, notes,
    tracking_token_hash
  ) values (
    v_product.id, v_product.product, v_product.producer, trim(p_buyer_name), trim(p_buyer_phone),
    p_quantity, v_product.unit, v_product.price, round(p_quantity * v_product.price, 2),
    trim(p_delivery_locality), nullif(trim(coalesce(p_notes, '')), ''), p_tracking_token_hash
  )
  returning * into v_order;

  return v_order;
end;
$$;

create or replace function public.transition_market_order(
  p_order_id uuid,
  p_new_status text,
  p_status_note text default null
)
returns public.market_orders
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order public.market_orders%rowtype;
  v_allowed boolean := false;
begin
  select * into v_order
  from public.market_orders
  where id = p_order_id
  for update;

  if not found then
    raise exception 'ORDER_NOT_FOUND' using errcode = 'P0001';
  end if;

  v_allowed := case v_order.status
    when 'pending' then p_new_status in ('accepted', 'rejected', 'cancelled')
    when 'accepted' then p_new_status in ('preparing', 'cancelled')
    when 'preparing' then p_new_status in ('ready_for_pickup', 'cancelled')
    when 'ready_for_pickup' then p_new_status in ('in_transit', 'cancelled')
    when 'in_transit' then p_new_status = 'delivered'
    else false
  end;

  if not v_allowed then
    raise exception 'INVALID_ORDER_TRANSITION' using errcode = 'P0001';
  end if;

  if p_new_status in ('rejected', 'cancelled') then
    update public.product_listings
    set quantity_remaining = least(quantity, quantity_remaining + v_order.quantity)
    where id = v_order.product_listing_id;
  end if;

  update public.market_orders
  set status = p_new_status,
      status_note = coalesce(nullif(trim(p_status_note), ''), status_note),
      updated_at = now()
  where id = p_order_id
  returning * into v_order;

  return v_order;
end;
$$;

revoke all on function public.create_market_order(uuid,text,text,text,numeric,text,text) from public, anon, authenticated;
revoke all on function public.transition_market_order(uuid,text,text) from public, anon, authenticated;
grant execute on function public.create_market_order(uuid,text,text,text,numeric,text,text) to service_role;
grant execute on function public.transition_market_order(uuid,text,text) to service_role;
