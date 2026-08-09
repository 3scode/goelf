-- 0001_init.sql — GoElf schema
-- Database: Supabase Postgres 15 + PostGIS

create extension if not exists postgis;

-- ============ ENUMS ============
create type user_role as enum ('customer', 'driver', 'admin');
create type booking_status as enum ('pending', 'assigned', 'dp_paid', 'paid', 'active', 'completed', 'cancelled');
create type payment_method as enum ('mayar_qris', 'mayar_va', 'mayar_ewallet', 'cash', 'deposit_deduction');
create type payment_status as enum ('unpaid', 'pending', 'dp_paid', 'paid');
create type package_type as enum ('all_in', 'non_all_in');
create type deposit_reason as enum ('cash_settlement', 'topup', 'adjust');
create type receipt_status as enum ('pending', 'verified', 'rejected');
create type driver_status as enum ('active', 'locked', 'inactive');
create type txn_status as enum ('pending', 'success', 'failed');

-- ============ TABLES ============
create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  full_name     text not null,
  avatar_url    text,
  role          user_role not null default 'customer',
  created_at    timestamptz not null default now()
);

create table public.vehicles (
  id         uuid primary key default gen_random_uuid(),
  plate      text not null unique,
  capacity   int not null check (capacity between 9 and 19),
  photo_url  text
);

create table public.drivers (
  id              uuid primary key references public.profiles (id) on delete cascade,
  phone           text not null unique,
  vehicle_plate   text not null unique references public.vehicles (plate),
  deposit_balance numeric(12,2) not null default 0 check (deposit_balance >= -100000),
  status          driver_status not null default 'active',
  current_lat     double precision,
  current_lng     double precision,
  updated_at      timestamptz not null default now()
);

create table public.bookings (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles (id),
  driver_id      uuid references public.drivers (id),
  status         booking_status not null default 'pending',
  package        package_type not null,
  subtotal       numeric(12,2) not null,
  fee_amount     numeric(12,2) not null,
  grand_total    numeric(12,2) not null,
  total_km       numeric(6,1) not null,
  route          jsonb not null,
  pickup_time    timestamptz,
  passenger_qty  int not null default 1 check (passenger_qty between 1 and 19),
  payment_method payment_method not null default 'cash',
  payment_status payment_status not null default 'unpaid',
  created_at     timestamptz not null default now()
);

create table public.booking_points (
  id          uuid primary key default gen_random_uuid(),
  booking_id  uuid not null references public.bookings (id) on delete cascade,
  index       int not null check (index between 0 and 5),
  title       text not null,
  lat         double precision not null,
  lng         double precision not null,
  reached_at  timestamptz,
  departed_at timestamptz,
  unique (booking_id, index)
);

create table public.payments (
  id          uuid primary key default gen_random_uuid(),
  booking_id  uuid not null references public.bookings (id),
  amount      numeric(12,2) not null check (amount > 0),
  method      payment_method not null,
  status      txn_status not null default 'pending',
  mayar_ref   text unique,
  created_at  timestamptz not null default now()
);

create table public.receipts (
  id          uuid primary key default gen_random_uuid(),
  driver_id   uuid not null references public.drivers (id),
  amount      numeric(12,2) not null check (amount > 0),
  proof_url   text not null,
  status      receipt_status not null default 'pending',
  created_at  timestamptz not null default now()
);

create table public.deposit_logs (
  id            uuid primary key default gen_random_uuid(),
  driver_id     uuid not null references public.drivers (id),
  delta         numeric(12,2) not null,
  reason        deposit_reason not null,
  ref_booking_id uuid references public.bookings (id),
  created_at    timestamptz not null default now()
);

create table public.tariffs (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  base_rate   numeric(10,2) not null check (base_rate > 0),
  rate_per_km numeric(10,2) not null check (rate_per_km > 0),
  fee_percent numeric(4,2) not null check (fee_percent between 0 and 100),
  solar_km_rate numeric(10,2) not null default 0,
  is_active   boolean not null default false,
  updated_at  timestamptz not null default now()
);

create table public.sos_events (
  id          uuid primary key default gen_random_uuid(),
  driver_id   uuid not null references public.drivers (id),
  booking_id  uuid references public.bookings (id),
  resolved    boolean not null default false,
  created_at  timestamptz not null default now()
);

create table public.quote_cache (
  id         uuid primary key default gen_random_uuid(),
  route_hash text not null unique,
  total_km   numeric(6,1) not null,
  created_at timestamptz not null default now()
);

-- ============ INDEXES ============
create index bookings_user_created_idx on public.bookings (user_id, created_at desc);
create index bookings_status_pickup_idx on public.bookings (status, pickup_time);
create index bookings_driver_status_idx on public.bookings (driver_id, status);
create index deposit_logs_driver_idx on public.deposit_logs (driver_id, created_at desc);
create index receipts_driver_idx on public.receipts (driver_id, created_at desc);

-- ============ RLS ============
alter table public.profiles enable row level security;
alter table public.vehicles enable row level security;
alter table public.drivers enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_points enable row level security;
alter table public.payments enable row level security;
alter table public.receipts enable row level security;
alter table public.deposit_logs enable row level security;
alter table public.tariffs enable row level security;
alter table public.sos_events enable row level security;
alter table public.quote_cache enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

create or replace function public.is_driver() returns boolean
language sql stable security definer
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'driver')
$$;

-- profiles: owner sendiri atau admin
create policy "profiles_self_read" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles_self_update" on public.profiles for update using (auth.uid() = id);

-- drivers: admin semua; driver diri sendiri; customer baca minimal (nama/plat utk tracking)
create policy "drivers_admin_all" on public.drivers for all using (public.is_admin());
create policy "drivers_self_read" on public.drivers for select using (auth.uid() = id);
create policy "drivers_customer_read" on public.drivers for select using (public.is_admin() or public.is_driver() or exists (
  select 1 from public.bookings b where b.driver_id = public.drivers.id and b.user_id = auth.uid()
));

-- bookings: customer own, driver assigned, admin all
create policy "bookings_owner" on public.bookings for all using (user_id = auth.uid());
create policy "bookings_driver" on public.bookings for select using (driver_id = auth.uid());
create policy "bookings_admin" on public.bookings for all using (public.is_admin());

-- booking_points via booking
create policy "points_via_booking" on public.booking_points for all using (
  exists (select 1 from public.bookings b where b.id = booking_id and (
    b.user_id = auth.uid() or b.driver_id = auth.uid() or public.is_admin()))
);

-- payments: owner/admin; driver tidak (admin via booking)
create policy "payments_owner" on public.payments for select using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.user_id = auth.uid())
);
create policy "payments_admin" on public.payments for all using (public.is_admin());

-- receipts: driver own, admin all
create policy "receipts_self" on public.receipts for all using (driver_id = auth.uid());
create policy "receipts_admin" on public.receipts for all using (public.is_admin());

-- deposit_logs: driver own, admin all
create policy "deposits_self" on public.deposit_logs for select using (driver_id = auth.uid());
create policy "deposits_admin" on public.deposit_logs for all using (public.is_admin());

-- tariffs: admin write, everyone read
create policy "tariffs_read" on public.tariffs for select using (true);
create policy "tariffs_write" on public.tariffs for all using (public.is_admin());

-- sos: driver create own, admin all
create policy "sos_self_insert" on public.sos_events for insert with check (driver_id = auth.uid());
create policy "sos_self_read" on public.sos_events for select using (driver_id = auth.uid());
create policy "sos_admin" on public.sos_events for all using (public.is_admin());

-- quote_cache: server only (service role)
create policy "quote_cache_none" on public.quote_cache for all using (false);

-- ============ RPC ============
-- settle_booking: konfirmasi cash pelunasan → booking completed + payment + deposit fee, lock bila <= -100000
create or replace function public.settle_booking(p_booking_id uuid)
returns public.bookings
language plpgsql
security definer
as $$
declare
  v_booking public.bookings;
  v_fee numeric(12,2);
  v_balance numeric(12,2);
begin
  select * into v_booking from public.bookings where id = p_booking_id for update;
  if v_booking is null then raise exception 'NOT_FOUND';
  end if;
  if v_booking.driver_id is distinct from auth.uid() then raise exception 'FORBIDDEN';
  end if;
  if v_booking.status in ('completed', 'cancelled') then return v_booking; end if;

  v_fee := v_booking.fee_amount;

  update public.bookings
     set status = 'completed', payment_status = 'paid'
   where id = p_booking_id;

  insert into public.payments (booking_id, amount, method, status)
  values (p_booking_id, v_booking.grand_total, 'cash', 'success');

  update public.drivers
     set deposit_balance = deposit_balance - v_fee,
         status = case when deposit_balance - v_fee <= -100000 then 'locked'::driver_status else status end
   where id = v_booking.driver_id
   returning deposit_balance into v_balance;

  insert into public.deposit_logs (driver_id, delta, reason, ref_booking_id)
  values (v_booking.driver_id, -v_fee, 'cash_settlement', p_booking_id);

  select * into v_booking from public.bookings where id = p_booking_id;
  return v_booking;
end;
$$;

-- topup_driver: admin menambah saldo deposit
create or replace function public.topup_driver(p_driver_id uuid, p_amount numeric(12,2), p_note text default null)
returns numeric(12,2)
language plpgsql
security definer
as $$
declare v_balance numeric(12,2);
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;
  if p_amount <= 0 then raise exception 'VALIDATION_ERROR'; end if;

  insert into public.deposit_logs (driver_id, delta, reason)
  values (p_driver_id, p_amount, 'topup');

  update public.drivers
     set deposit_balance = deposit_balance + p_amount,
         status = 'active'
   where id = p_driver_id
   returning deposit_balance into v_balance;

  return v_balance;
end $$;

-- point status: driver menandai tiba/berangkat per titik
create or replace function public.mark_point(p_point_id uuid, p_event text)
returns void
language plpgsql
security definer
as $$
declare v_booking_id uuid;
begin
  select booking_id into v_booking_id from public.booking_points where id = p_point_id;
  if v_booking_id is null then raise exception 'NOT_FOUND'; end if;
  if not exists (select 1 from public.bookings where id = v_booking_id and driver_id = auth.uid()) then
    raise exception 'FORBIDDEN';
  end if;
  if p_event = 'reached' then
    update public.booking_points set reached_at = now() where id = p_point_id;
  elsif p_event = 'departed' then
    update public.booking_points set departed_at = now() where id = p_point_id;
  else
    raise exception 'VALIDATION_ERROR';
  end if;
end $$;

-- sos: cooldown 5s server-side
create or replace function public.trigger_sos(p_driver_id uuid)
returns void
language plpgsql
security definer
as $$
begin
  if exists (select 1 from public.sos_events
             where driver_id = p_driver_id and resolved = false
               and created_at > now() - interval '5 seconds') then
    return; -- cooldown
  end if;
  insert into public.sos_events (driver_id) values (p_driver_id);
end $$;

-- ============ TRIGGER AUTO-LOCK (double safety via constraint check) ============
create or replace function public.lock_check() returns trigger
language plpgsql as $$
begin
  if NEW.deposit_balance <= -100000 then
    NEW.status := 'locked';
  end if;
  return NEW;
end $$;

create trigger trg_driver_lock before update on public.drivers
for each row execute function public.lock_check();