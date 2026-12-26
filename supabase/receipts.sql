-- Run once, after schema.sql and upgrade.sql.
create sequence public.receipt_seq start 1001;
create table public.receipts (
  id uuid primary key default gen_random_uuid(),
  number text not null unique default 'AL' || nextval('public.receipt_seq'),
  -- no cascading foreign keys: issued receipts must outlive deleted bookings
  quote_id bigint not null, user_id uuid not null, checkout_id text not null,
  mpesa_ref text not null, customer_name text not null, email text,
  service text not null, items jsonb not null, amount int not null,
  paid_at timestamptz not null, pdf_path text, emailed_at timestamptz,
  revision_of uuid unique references public.receipts, reason text,
  created_at timestamptz not null default now()
);
create unique index one_per_payment on public.receipts (checkout_id) where revision_of is null;
create unique index one_per_mpesa on public.receipts (mpesa_ref) where revision_of is null;
alter table public.receipts enable row level security;
create policy "read receipts" on public.receipts for select using (auth.uid() = user_id or public.is_staff());

create function public.keep_receipt() returns trigger language plpgsql as $$
begin
  if tg_op = 'DELETE' then raise exception 'Receipts cannot be deleted'; end if;
  if (to_jsonb(new) - 'pdf_path' - 'emailed_at') <> (to_jsonb(old) - 'pdf_path' - 'emailed_at')
     or (old.pdf_path is not null and new.pdf_path is distinct from old.pdf_path)
  then raise exception 'Issued receipts cannot be changed'; end if;
  return new;
end $$;
create trigger receipts_immutable before update or delete on public.receipts for each row execute function public.keep_receipt();

-- Marks the payment and booking paid and issues the receipt in one transaction.
create function public.confirm_payment(p_checkout text) returns setof public.receipts
language plpgsql security definer set search_path = '' as $$
declare p public.payments;
begin
  select * into p from public.payments where checkout_id = p_checkout for update;
  if not found or p.receipt is null or p.status not in ('pending', 'paid') then return; end if;
  update public.payments set status = 'paid' where checkout_id = p_checkout;
  update public.quotes set status = 'paid' where id = p.quote_id and status in ('new', 'confirmed');
  if not exists (select 1 from public.receipts where checkout_id = p_checkout) then
    insert into public.receipts (quote_id, user_id, checkout_id, mpesa_ref, customer_name, email, service, items, amount, paid_at)
    select p.quote_id, p.user_id, p.checkout_id, p.receipt,
      coalesce(nullif(pr.full_name, ''), p.email, 'Customer'), p.email, q.service,
      jsonb_build_array(jsonb_build_object('description', concat_ws(', ', q.service,
        (select string_agg(key || ': ' || value, ', ') from jsonb_each_text(q.details))), 'unit', p.amount, 'qty', 1)),
      p.amount, now()
    from public.quotes q left join public.profiles pr on pr.id = q.user_id where q.id = p.quote_id;
  end if;
  return query select * from public.receipts where checkout_id = p_checkout and revision_of is null;
end $$;

-- Corrections (SQL Editor only): issues a new receipt; the old one stays. The total cannot change.
create function public.revise_receipt(p_old text, p_reason text, p_name text default null, p_items jsonb default null)
returns text language sql set search_path = '' as $$
  insert into public.receipts (quote_id, user_id, checkout_id, mpesa_ref, customer_name, email, service, items, amount, paid_at, revision_of, reason)
  select quote_id, user_id, checkout_id, mpesa_ref, coalesce(p_name, customer_name), email, service,
    coalesce(p_items, items), amount, paid_at, id, p_reason
  from public.receipts where number = p_old
    and (p_items is null or (select sum((i->>'unit')::numeric * (i->>'qty')::numeric) from jsonb_array_elements(p_items) i) = amount)
  returning number
$$;
revoke execute on function public.confirm_payment(text), public.revise_receipt(text, text, text, jsonb) from public, anon, authenticated;
grant execute on function public.confirm_payment(text) to service_role;

insert into storage.buckets (id, name, public) values ('receipts', 'receipts', false) on conflict do nothing;
