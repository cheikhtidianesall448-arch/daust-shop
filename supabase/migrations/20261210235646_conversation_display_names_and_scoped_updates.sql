alter table public.marketplace_conversations add column if not exists buyer_name text not null default 'Buyer', add column if not exists seller_name text not null default 'Seller';
grant update (updated_at) on public.marketplace_conversations to authenticated;
create policy "Conversation participants touch conversations" on public.marketplace_conversations for update to authenticated using (buyer_id=(select auth.uid()) or seller_id=(select auth.uid())) with check (buyer_id=(select auth.uid()) or seller_id=(select auth.uid()));
revoke update on public.order_disputes from authenticated;
grant update (status,admin_response,updated_at) on public.order_disputes to authenticated;