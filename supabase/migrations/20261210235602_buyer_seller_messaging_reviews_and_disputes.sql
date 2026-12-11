create table if not exists public.marketplace_conversations (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references auth.users(id) on delete cascade,
  seller_id uuid not null references auth.users(id) on delete cascade,
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint marketplace_conversations_distinct_users check (buyer_id <> seller_id),
  constraint marketplace_conversations_buyer_vendor_unique unique (buyer_id, vendor_id)
);
create table if not exists public.marketplace_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.marketplace_conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 3000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  buyer_id uuid not null references auth.users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  body text check (body is null or char_length(trim(body)) <= 1200),
  status text not null default 'published' check (status in ('published','hidden')),
  created_at timestamptz not null default now(),
  constraint product_reviews_one_per_order_product unique (order_id, product_id)
);
create table if not exists public.order_disputes (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  buyer_id uuid not null references auth.users(id) on delete cascade,
  seller_id uuid not null references auth.users(id) on delete cascade,
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  opened_by uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('not_received','wrong_item','damaged','payment_issue','seller_unresponsive','buyer_issue','other')),
  details text not null check (char_length(trim(details)) between 10 and 3000),
  status text not null default 'open' check (status in ('open','in_review','resolved','rejected')),
  admin_response text check (admin_response is null or char_length(admin_response) <= 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint order_disputes_one_per_order_opener unique (order_id, opened_by)
);
create index if not exists marketplace_conversations_buyer_updated_idx on public.marketplace_conversations (buyer_id, updated_at desc);
create index if not exists marketplace_conversations_seller_updated_idx on public.marketplace_conversations (seller_id, updated_at desc);
create index if not exists marketplace_messages_conversation_created_idx on public.marketplace_messages (conversation_id, created_at asc);
create index if not exists product_reviews_product_created_idx on public.product_reviews (product_id, created_at desc) where status='published';
create index if not exists order_disputes_status_created_idx on public.order_disputes (status, created_at desc);
alter table public.marketplace_conversations enable row level security;
alter table public.marketplace_messages enable row level security;
alter table public.product_reviews enable row level security;
alter table public.order_disputes enable row level security;
grant select, insert on public.marketplace_conversations to authenticated;
grant select, insert on public.marketplace_messages to authenticated;
grant select, insert on public.product_reviews to authenticated;
grant select, insert, update on public.order_disputes to authenticated;
grant select on public.product_reviews to anon;
create policy "Conversation participants read conversations" on public.marketplace_conversations for select to authenticated using (buyer_id=(select auth.uid()) or seller_id=(select auth.uid()));
create policy "Buyers start conversations with approved sellers" on public.marketplace_conversations for insert to authenticated with check (buyer_id=(select auth.uid()) and buyer_id <> seller_id and exists (select 1 from public.vendors v where v.id=vendor_id and v.owner_id=seller_id and v.status='approved') and (product_id is null or exists (select 1 from public.products p where p.id=product_id and p.vendor_id=vendor_id and p.status='published')) and (order_id is null or exists (select 1 from public.orders o where o.id=order_id and o.customer_id=buyer_id and o.vendor_id=vendor_id)));
create policy "Conversation participants read messages" on public.marketplace_messages for select to authenticated using (exists (select 1 from public.marketplace_conversations c where c.id=conversation_id and (c.buyer_id=(select auth.uid()) or c.seller_id=(select auth.uid()))));
create policy "Conversation participants send messages" on public.marketplace_messages for insert to authenticated with check (sender_id=(select auth.uid()) and exists (select 1 from public.marketplace_conversations c where c.id=conversation_id and (c.buyer_id=(select auth.uid()) or c.seller_id=(select auth.uid()))));
create policy "Published reviews are public and buyers see their own" on public.product_reviews for select to anon, authenticated using (status='published' or buyer_id=(select auth.uid()) or ((select auth.jwt())->'app_metadata'->>'role')='admin');
create policy "Eligible buyers review completed purchases" on public.product_reviews for insert to authenticated with check (buyer_id=(select auth.uid()) and status='published' and exists (select 1 from public.orders o where o.id=order_id and o.customer_id=(select auth.uid()) and o.vendor_id=product_reviews.vendor_id and o.order_status='completed' and o.payment_status='received' and exists (select 1 from jsonb_array_elements(o.items) item where item->>'product_id'=product_reviews.product_id::text)));
create policy "Order participants read disputes and admins review all" on public.order_disputes for select to authenticated using (buyer_id=(select auth.uid()) or seller_id=(select auth.uid()) or ((select auth.jwt())->'app_metadata'->>'role')='admin');
create policy "Order participants open disputes" on public.order_disputes for insert to authenticated with check (opened_by=(select auth.uid()) and opened_by in (buyer_id,seller_id) and exists (select 1 from public.orders o join public.vendors v on v.id=o.vendor_id where o.id=order_id and o.customer_id=buyer_id and v.owner_id=seller_id and o.vendor_id=order_disputes.vendor_id and o.order_status <> 'cancelled'));
create policy "Only admins manage dispute outcomes" on public.order_disputes for update to authenticated using (((select auth.jwt())->'app_metadata'->>'role')='admin') with check (((select auth.jwt())->'app_metadata'->>'role')='admin');
create or replace function public.touch_marketplace_conversation() returns trigger language plpgsql set search_path='' as $$ begin update public.marketplace_conversations set updated_at=now() where id=new.conversation_id; return new; end; $$;
revoke all on function public.touch_marketplace_conversation() from public, anon, authenticated;
create trigger marketplace_message_touch_conversation after insert on public.marketplace_messages for each row execute function public.touch_marketplace_conversation();
do $$ begin
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='marketplace_conversations') then alter publication supabase_realtime add table public.marketplace_conversations; end if;
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='marketplace_messages') then alter publication supabase_realtime add table public.marketplace_messages; end if;
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='product_reviews') then alter publication supabase_realtime add table public.product_reviews; end if;
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='order_disputes') then alter publication supabase_realtime add table public.order_disputes; end if;
end $$;