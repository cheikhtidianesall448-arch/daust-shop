create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete restrict,
  vendor_id uuid not null references public.vendors(id) on delete restrict,
  company_name text not null,
  customer_name text not null default '',
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) > 0),
  total_xof numeric(12,2) not null check (total_xof > 0),
  payment_method text not null check (payment_method in ('wave','maxit')),
  payment_phone text not null,
  payment_status text not null default 'awaiting_customer'
    check (payment_status in ('awaiting_customer','customer_says_paid','received')),
  customer_marked_paid_at timestamptz,
  seller_confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_customer_created_idx on public.orders(customer_id, created_at desc);
create index if not exists orders_vendor_created_idx on public.orders(vendor_id, created_at desc);

alter table public.orders enable row level security;

grant select, insert on public.orders to authenticated;
grant update on public.orders to authenticated;

drop policy if exists "Customers can create their own orders" on public.orders;
create policy "Customers can create their own orders"
on public.orders for insert to authenticated
with check (
  customer_id = (select auth.uid())
  and exists (
    select 1 from public.vendors v
    where v.id = vendor_id
      and v.status = 'approved'
      and v.owner_id <> (select auth.uid())
  )
  and payment_status = 'awaiting_customer'
  and customer_marked_paid_at is null
  and seller_confirmed_at is null
);

drop policy if exists "Customers and sellers can view relevant orders" on public.orders;
create policy "Customers and sellers can view relevant orders"
on public.orders for select to authenticated
using (
  customer_id = (select auth.uid())
  or exists (
    select 1 from public.vendors v
    where v.id = vendor_id and v.owner_id = (select auth.uid())
  )
);