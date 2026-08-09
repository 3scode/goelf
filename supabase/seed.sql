-- seed.sql — GoElf dev data
-- 1 admin, 3 driver (auth user), 2 tarif, 3 booking demo

-- Auth users (password: goelf1234)
insert into auth.users (id, email, encrypted_password, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, aud, role, email_confirmed_at)
values
  ('00000000-0000-0000-0000-000000000001', 'admin@goelf.id', crypt('goelf1234', gen_salt('bf')),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Admin GoElf"}', now(), now(), 'authenticated', 'authenticated', now()),
  ('00000000-0000-0000-0000-000000000011', 'erik@goelf.id', crypt('goelf1234', gen_salt('bf')),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Erik Supriadi"}', now(), now(), 'authenticated', 'authenticated', now()),
  ('00000000-0000-0000-0000-000000000012', 'budi@goelf.id', crypt('goelf1234', gen_salt('bf')),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Budi Hartono"}', now(), now(), 'authenticated', 'authenticated', now()),
  ('00000000-0000-0000-0000-000000000013', 'tono@goelf.id', crypt('goelf1234', gen_salt('bf')),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Tono Wibowo"}', now(), now(), 'authenticated', 'authenticated', now()),
  ('00000000-0000-0000-0000-000000000021', 'sari@example.com', crypt('goelf1234', gen_salt('bf')),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Sari Rahayu"}', now(), now(), 'authenticated', 'authenticated', now())
on conflict (id) do nothing;

insert into public.profiles (id, full_name, role)
values
  ('00000000-0000-0000-0000-000000000001', 'Admin GoElf', 'admin'),
  ('00000000-0000-0000-0000-000000000011', 'Erik Supriadi', 'driver'),
  ('00000000-0000-0000-0000-000000000012', 'Budi Hartono', 'driver'),
  ('00000000-0000-0000-0000-000000000013', 'Tono Wibowo', 'driver'),
  ('00000000-0000-0000-0000-000000000021', 'Sari Rahayu', 'customer')
on conflict (id) do nothing;

insert into public.vehicles (id, plate, capacity)
values
  ('10000000-0000-0000-0000-000000000001', 'E 1234 AB', 14),
  ('10000000-0000-0000-0000-000000000002', 'E 5678 CD', 14),
  ('10000000-0000-0000-0000-000000000003', 'E 9012 EF', 19)
on conflict (id) do nothing;

insert into public.drivers (id, phone, vehicle_plate, deposit_balance, status)
values
  ('00000000-0000-0000-0000-000000000011', '081234567801', 'E 1234 AB', 250000, 'active'),
  ('00000000-0000-0000-0000-000000000012', '081234567802', 'E 5678 CD', 0, 'active'),
  ('00000000-0000-0000-0000-000000000013', '081234567803', 'E 9012 EF', -50000, 'locked')
on conflict (id) do nothing;
insert into public.tariffs (name, base_rate, rate_per_km, fee_percent, solar_km_rate, is_active)
values
  ('All-In (Include BBM & Tol)', 1000000, 7000, 20, 2500, true),
  ('Non All-In', 850000, 6000, 20, 0, false)
on conflict (id) do nothing;

-- 3 demo bookings + points
insert into public.bookings (id, user_id, driver_id, status, package, subtotal, fee_amount, grand_total, total_km, route, pickup_time, passenger_qty, payment_method, payment_status)
values
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000021', '00000000-0000-0000-0000-000000000011',
   'assigned', 'all_in', 1250000, 250000, 1500000, 35.8,
   '[{"lat":-6.9175,"lng":107.6191,"title":"Bandung"},{"lat":-6.2088,"lng":106.8456,"title":"Jakarta"}]',
   now() + interval '2 hours', 14, 'cash', 'unpaid'),
  ('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000021', '00000000-0000-0000-0000-000000000012',
   'dp_paid', 'non_all_in', 980000, 196000, 1176000, 42.1,
   '[{"lat":-6.9175,"lng":107.6191,"title":"Bandung"},{"lat":-7.7956,"lng":110.3695,"title":"Yogyakarta"}]',
   now() + interval '1 day', 19, 'mayar_qris', 'dp_paid'),
  ('20000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000021', null,
   'pending', 'all_in', 650000, 130000, 780000, 4.2,
   '[{"lat":-6.2088,"lng":106.8456,"title":"Jakarta"},{"lat":-6.1774,"lng":106.6293,"title":"Tangerang"}]',
   null, 3, 'cash', 'unpaid')
on conflict (id) do nothing;

insert into public.booking_points (booking_id, index, title, lat, lng)
values
  ('20000000-0000-0000-0000-000000000001', 0, 'Bandung', -6.9175,  107.6191),
  ('20000000-0000-0000-0000-000000000001', 1, 'Jakarta', -6.2088,  106.8456),
  ('20000000-0000-0000-0000-000000000002', 0, 'Bandung', -6.9175,  107.6191)
on conflict (booking_id, index) do nothing;
