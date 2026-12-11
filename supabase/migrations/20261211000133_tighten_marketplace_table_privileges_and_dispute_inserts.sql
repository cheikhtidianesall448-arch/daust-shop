revoke all on public.marketplace_conversations, public.marketplace_messages, public.product_reviews, public.order_disputes from public, anon, authenticated;
grant select, insert on public.marketplace_conversations to authenticated;
grant update (updated_at) on public.marketplace_conversations to authenticated;
grant select, insert on public.marketplace_messages to authenticated;
grant select, insert on public.product_reviews to authenticated;
grant select on public.product_reviews to anon;
grant select, insert on public.order_disputes to authenticated;
grant update (status,admin_response,updated_at) on public.order_disputes to authenticated;

drop policy if exists "Order participants open disputes" on public.order_disputes;
create policy "Order participants open disputes"
on public.order_disputes for insert to authenticated
with check (
  opened_by=(select auth.uid())
  and opened_by in (buyer_id,seller_id)
  and status='open'
  and admin_response is null
  and exists (
    select 1 from public.orders o
    join public.vendors v on v.id=o.vendor_id
    where o.id=order_id
      and o.customer_id=buyer_id
      and v.owner_id=seller_id
      and o.vendor_id=order_disputes.vendor_id
      and o.order_status <> 'cancelled'
  )
);