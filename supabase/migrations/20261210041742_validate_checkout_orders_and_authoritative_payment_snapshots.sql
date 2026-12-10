create or replace function public.prepare_marketplace_order()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_store_name text;
  v_wave_phone text;
  v_maxit_phone text;
  v_vendor_status text;
  v_customer_name text;
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty integer;
  v_total numeric(12,2) := 0;
  v_items jsonb := '[]'::jsonb;
begin
  if (select auth.uid()) is null or new.customer_id <> (select auth.uid()) then
    raise exception 'You can only place orders for your own account';
  end if;

  select store_name, wave_phone, maxit_phone, status
    into v_store_name, v_wave_phone, v_maxit_phone, v_vendor_status
  from public.vendors
  where id = new.vendor_id
  for share;

  if not found or v_vendor_status <> 'approved' then
    raise exception 'This seller is not currently accepting orders';
  end if;

  if exists (
    select 1 from public.vendors
    where id = new.vendor_id and owner_id = new.customer_id
  ) then
    raise exception 'Sellers cannot order from their own store';
  end if;

  if new.payment_method = 'wave' then
    new.payment_phone := coalesce(v_wave_phone, '');
  elsif new.payment_method = 'maxit' then
    new.payment_phone := coalesce(v_maxit_phone, '');
  else
    raise exception 'Choose a supported payment method';
  end if;

  if new.payment_phone = '' then
    raise exception 'This seller has not configured that payment method';
  end if;

  new.company_name := v_store_name;
  select coalesce(full_name, '') into v_customer_name
  from public.profiles where id = new.customer_id;
  new.customer_name := coalesce(v_customer_name, '');

  for v_item in select value from jsonb_array_elements(new.items)
  loop
    if coalesce(v_item->>'product_id','') = '' then
      raise exception 'An order item is missing its product';
    end if;
    begin
      v_qty := (v_item->>'qty')::integer;
    exception when others then
      raise exception 'Invalid product quantity';
    end;
    if v_qty is null or v_qty < 1 then
      raise exception 'Product quantity must be at least one';
    end if;

    select * into v_product
    from public.products
    where id = (v_item->>'product_id')::uuid
    for update;

    if not found or v_product.vendor_id <> new.vendor_id or v_product.status <> 'published' then
      raise exception 'One of the products is no longer available from this seller';
    end if;
    if v_product.stock_quantity < v_qty then
      raise exception 'Not enough stock for %', v_product.title;
    end if;

    update public.products
    set stock_quantity = stock_quantity - v_qty,
        updated_at = now()
    where id = v_product.id;

    v_total := v_total + (v_product.price_xof * v_qty);
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'product_id', v_product.id,
      'title', v_product.title,
      'price_xof', v_product.price_xof,
      'qty', v_qty
    ));
  end loop;

  if v_total <= 0 then
    raise exception 'Order total must be greater than zero';
  end if;

  new.items := v_items;
  new.total_xof := v_total;
  new.payment_status := 'awaiting_customer';
  new.customer_marked_paid_at := null;
  new.seller_confirmed_at := null;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists prepare_marketplace_order_before_insert on public.orders;
create trigger prepare_marketplace_order_before_insert
before insert on public.orders
for each row execute function public.prepare_marketplace_order();

revoke all on function public.prepare_marketplace_order() from public, anon, authenticated;