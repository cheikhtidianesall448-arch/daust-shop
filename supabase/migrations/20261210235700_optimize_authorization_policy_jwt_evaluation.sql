alter policy "Users message the admin and admin replies" on public.admin_messages
  with check (
    sender_id = (select auth.uid())
    and (
      recipient_id = 'd5c19abf-e77d-4d1c-ac09-d737b10de26c'::uuid
      or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
    )
  );

alter policy "Admins manage categories" on public.categories
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

alter policy "Admins manage all products" on public.products
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

alter policy "Published products and owners can read products" on public.products
  using (
    (status = 'published' and exists (
      select 1 from public.vendors v where v.id = products.vendor_id and v.status = 'approved'
    ))
    or exists (
      select 1 from public.vendors v where v.id = products.vendor_id and v.owner_id = (select auth.uid())
    )
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

alter policy "Users read their own profile" on public.profiles
  using (
    id = (select auth.uid())
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

alter policy "Admins manage vendors" on public.vendors
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

alter policy "Vendors are visible to public when approved" on public.vendors
  using (
    status = 'approved'
    or owner_id = (select auth.uid())
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

alter policy "Customers and sellers can view relevant orders" on public.orders
  using (
    customer_id = (select auth.uid())
    or exists (
      select 1 from public.vendors v
      where v.id = orders.vendor_id and v.owner_id = (select auth.uid())
    )
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Admins can view all orders" on public.orders;
