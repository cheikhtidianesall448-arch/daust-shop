revoke all on public.orders from public, anon, authenticated;
grant select, insert on public.orders to authenticated;
grant update (payment_status, customer_marked_paid_at, seller_confirmed_at, updated_at) on public.orders to authenticated;