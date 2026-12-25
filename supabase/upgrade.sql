alter table public.quotes add column price int check (price > 0), add column driver_name text,
  add column driver_phone text, add column vehicle_plate text, add column notified boolean not null default false;
drop policy "add own quotes" on public.quotes;
create policy "add own quotes" on public.quotes for insert with check (auth.uid() = user_id and status = 'new'
  and price is null and driver_name is null and driver_phone is null and vehicle_plate is null and notified = false);

create table public.staff (user_id uuid primary key references auth.users on delete cascade);
alter table public.staff enable row level security;
create function public.is_staff() returns boolean language sql security definer stable set search_path = '' as
$$ select exists (select 1 from public.staff where user_id = auth.uid()) $$;
create policy "staff read quotes" on public.quotes for select using (public.is_staff());
create policy "staff update quotes" on public.quotes for update using (public.is_staff());
create policy "staff read profiles" on public.profiles for select using (public.is_staff());

create table public.payments (
  checkout_id text primary key,
  quote_id bigint not null references public.quotes on delete cascade,
  user_id uuid not null, email text, amount int not null,
  status text not null default 'pending', receipt text,
  created_at timestamptz not null default now()
);
alter table public.payments enable row level security;
create policy "read own payments" on public.payments for select using (auth.uid() = user_id or public.is_staff());

-- After you have signed in once on the site, run this with your email:
-- insert into public.staff select id from auth.users where email = 'algichenterprise@gmail.com';
