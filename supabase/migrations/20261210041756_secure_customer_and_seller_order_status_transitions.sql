drop function if exists public.mark_order_payment_paid(uuid);
drop function if exists public.seller_confirm_order_payment(uuid);

revoke update on public.orders from authenticated;
grant update (payment_status, customer_marked_paid_at, seller_confirmed_at, updated_at) on public.orders to authenticated;

drop policy if exists "Order participants can update payment state" on public.orders;
create policy "Order participants can update payment state"
on public.orders for update to authenticated
using (
  customer_id = (select auth.uid())
  or exists (
    select 1 from public.vendors v
    where v.id = vendor_id and v.owner_id = (select auth.uid())
  )
)
with check (
  customer_id = (select auth.uid())
  or exists (
    select 1 from public.vendors v
    where v.id = vendor_id and v.owner_id = (select auth.uid())
  )
);

create or replace function public.guard_order_payment_transition()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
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

  if old.payment_status = 'awaiting_customer'
     and new.payment_status = 'customer_says_paid'
     and old.customer_id = (select auth.uid()) then
    new.customer_marked_paid_at := now();
    new.seller_confirmed_at := null;
  elsif old.payment_status = 'customer_says_paid'
     and new.payment_status = 'received'
     and exists (
       select 1 from public.vendors v
       where v.id = old.vendor_id and v.owner_id = (select auth.uid())
     ) then
    new.seller_confirmed_at := now();
  else
    raise exception 'This payment status transition is not allowed for your account';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists guard_order_payment_transition_before_update on public.orders;
create trigger guard_order_payment_transition_before_update
before update on public.orders
for each row execute function public.guard_order_payment_transition();

revoke all on function public.guard_order_payment_transition() from public, anon, authenticated;