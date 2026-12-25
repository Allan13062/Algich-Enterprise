create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text check (length(full_name) <= 100),
  phone text check (length(phone) <= 30)
);
create table public.quotes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  service text not null check (length(service) <= 40),
  details jsonb not null check (pg_column_size(details) < 4000),
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.quotes enable row level security;
create policy "read own profile" on public.profiles for select using (auth.uid() = id);
create policy "update own profile" on public.profiles for update using (auth.uid() = id);
create policy "read own quotes" on public.quotes for select using (auth.uid() = user_id);
create policy "add own quotes" on public.quotes for insert with check (auth.uid() = user_id and status = 'new');

create function public.new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name) values (new.id, left(new.raw_user_meta_data->>'full_name', 100));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.new_user();
