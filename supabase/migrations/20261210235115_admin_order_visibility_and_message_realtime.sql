create index if not exists admin_messages_recipient_created_idx
  on public.admin_messages (recipient_id, created_at desc);

drop policy if exists "Admins can view all orders" on public.orders;
create policy "Admins can view all orders"
on public.orders for select to authenticated
using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname='supabase_realtime' and schemaname='public' and tablename='admin_messages'
  ) then
    alter publication supabase_realtime add table public.admin_messages;
  end if;
end $$;
