grant update (read_at) on public.marketplace_messages to authenticated;
create policy "Recipients mark incoming messages as read"
on public.marketplace_messages for update to authenticated
using (
  sender_id <> (select auth.uid())
  and exists (
    select 1 from public.marketplace_conversations c
    where c.id=conversation_id
      and (c.buyer_id=(select auth.uid()) or c.seller_id=(select auth.uid()))
  )
)
with check (
  sender_id <> (select auth.uid())
  and exists (
    select 1 from public.marketplace_conversations c
    where c.id=conversation_id
      and (c.buyer_id=(select auth.uid()) or c.seller_id=(select auth.uid()))
  )
);