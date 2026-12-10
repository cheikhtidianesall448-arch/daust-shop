alter table public.orders
  add column if not exists order_status text not null default 'pending'
  check (order_status in ('pending','confirmed','preparing','ready_for_pickup','shipped','completed','cancelled'));

create index if not exists orders_vendor_status_created_idx
  on public.orders (vendor_id, order_status, created_at desc);
create index if not exists orders_customer_status_created_idx
  on public.orders (customer_id, order_status, created_at desc);

grant update (order_status, payment_status, customer_marked_paid_at, seller_confirmed_at, updated_at)
  on public.orders to authenticated;

create or replace function public.guard_order_payment_transition()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_is_seller boolean;
  v_is_customer boolean;
begin
  if new.customer_id <> old.customer_id
     or new.vendor_id <> old.vendor_id
     or new.company_name <> old.company_name
     or new.customer_name <> old.customer_name
     or new.items <> old.items
     or new.total_xof <> old.total_xof
     or new.payment_method <> old.payment_method
     or new.payment_phone <> old.payment_phone
     or new.created_at <> old.created_at then
    raise exception 'Order details cannot be changed after checkout';
  end if;

  v_is_customer := old.customer_id = (select auth.uid());
  select exists (
    select 1 from public.vendors v
    where v.id = old.vendor_id and v.owner_id = (select auth.uid())
  ) into v_is_seller;

  if new.payment_status is distinct from old.payment_status then
    if old.payment_status = 'awaiting_customer'
       and new.payment_status = 'customer_says_paid'
       and v_is_customer then
      new.customer_marked_paid_at := now();
      new.seller_confirmed_at := null;
    elsif old.payment_status = 'customer_says_paid'
       and new.payment_status = 'received'
       and v_is_seller then
      new.seller_confirmed_at := now();
    else
      raise exception 'This payment status transition is not allowed for your account';
    end if;
  elsif new.customer_marked_paid_at is distinct from old.customer_marked_paid_at
     or new.seller_confirmed_at is distinct from old.seller_confirmed_at then
    raise exception 'Payment timestamps are managed by the system';
  end if;

  if new.order_status is distinct from old.order_status then
    if v_is_seller then
      if old.order_status = 'pending'
         and new.order_status in ('confirmed','cancelled') then
        null;
      elsif old.order_status = 'confirmed'
         and new.order_status in ('preparing','cancelled') then
        null;
      elsif old.order_status = 'preparing'
         and new.order_status in ('ready_for_pickup','shipped','cancelled') then
        null;
      else
        raise exception 'This seller order transition is not allowed';
      end if;
      if new.order_status = 'cancelled' and old.payment_status = 'received' then
        raise exception 'A paid order must be resolved before cancellation';
      end if;
    elsif v_is_customer then
      if old.order_status = 'pending' and new.order_status = 'cancelled'
         and old.payment_status <> 'received' then
        null;
      elsif old.order_status in ('ready_for_pickup','shipped')
         and new.order_status = 'completed' then
        null;
      else
        raise exception 'This customer order transition is not allowed';
      end if;
    else
      raise exception 'Only the customer or assigned seller can update this order';
    end if;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

revoke all on function public.guard_order_payment_transition() from public, anon, authenticated;

do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='orders') then
    alter publication supabase_realtime add table public.orders;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='products') then
    alter publication supabase_realtime add table public.products;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='vendors') then
    alter publication supabase_realtime add table public.vendors;
  end if;
end $$;
