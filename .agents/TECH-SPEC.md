# TECH-SPEC — GoElf Platform

Tech Spec v1.0 — berdasarkan `.agents/PRD.md` + `.agents/DESIGN.md` + `design-references/`
Stack final: **Flutter (2 app mobile) + Next.js (web landing+admin) + Supabase + Mayar.id + Vercel**

---

## BAGIAN 1: Tech Stack & Arsitektur

### Tech Stack
| Layer | Technology | Version |
|-------|------------|---------|
| App Customer & Driver | Flutter (Dart) — Material You | **3.44.1** (stable, Jun 2026) |
| Web Landing + Admin | Next.js (App Router, React) | **16.3.0** (Aug 2026) |
| Language Web | TypeScript | 5.x |
| Styling Web | Tailwind CSS | 4.x |
| Backend | Next.js API Routes + Supabase | 16.3.0 / supabase-js **2.112.2** |
| Database | PostgreSQL 15 + PostGIS + Realtime (Supabase) | - |
| ORM/Query | supabase-js (client) + SQL RPC | 2.112.2 |
| Auth | Supabase Auth (Google OAuth + email/password) | - |
| Maps | Google Maps SDK (Flutter) + Places API + Distance Matrix API | - |
| Payment | Mayar.id (QRIS/VA/E-Wallet) | API v2 |
| Hosting | Vercel (web + API) | - |
| State (Flutter) | Riverpod | 3.x |
| State (Web) | TanStack Query | 5.x |
| Runtime dev | Bun | 1.x |

### Arsitektur Sistem
```
                    ┌────────────────────────────────────────────┐
                    │              Supabase (Postgres)           │
                    │  Auth · DB+PostGIS · Realtime · Storage    │
                    └───────────▲───────────────▲────────────────┘
       supabase-js              │ RLS+JWT        │ Realtime channel
┌───────────────┐   ┌───────────┴──────────┐     │  ┌──────────────────┐
│ App Customer  │──▶│  Next.js (Vercel)    │─────┴─▶│  App Driver       │
│  Flutter 3.44 │   │  /api/*  admin +     │        │  Flutter 3.44     │
│ MAPS · Mayar  │◀──│  landing  edge       │◀───────│  GPS broadcast    │
└───────────────┘   └──────────────────────┘        └──────────────────┘
        │                     │   ▲                        │
        ▼                     │   └─ webhook Mayar ─┐      ▼
  Google Places/             ▼            ▶   Mayar.id  ◀── QRIS payment
  Distance Matrix   ┌───────────────┐       (DP/Lunas)      └─ Bukti setor
                    │ Maps/Dir API  │
                    └───────────────┘
```

### Struktur Folder (monorepo)
```
goelf/
├── apps/
│   ├── customer/          # Flutter app customer (Android APK)
│   │   └── lib/
│   │       ├── app.dart           # MaterialApp, theme M3 (seed #1B6A4A)
│   │       ├── core/              # google_map, supabase client, theme tokens
│   │       ├── features/
│   │       │   ├── auth/          # splash/login google  [02]
│   │       │   ├── home/          # home penjadwalan      [03]
│   │       │   ├── booking/       # picker 04, quote 05, checkout 06
│   │       │   ├── tracking/      # live tracking 07
│   │       │   ├── history/       # riwayat 08
│   │       │   └── profile/       # profil 09
│   ├── driver/            # Flutter driver app
│   │   └── lib/features/  # login [10] home [11] task [12] saldo [13] sos
│   └── web/               # Next.js 16 (landing + admin)
│       ├── src/app/
│       │   ├── (landing)/ # 01 landing
│       │   ├── (auth)/    # admin login [14]
│       │   └── admin/     # radar 15, dispatcher 16, drivers 17, tariffs 18, ledger 19
│       └── src/lib/       # supabase, quota, mayar, maps
├── supabase/
│   ├── migrations/         # 001_init.sql, ...
│   ├── seed.sql
│   └── functions/          # edge: mayar_webhook, broadcast_sos
└── packages/              # shared types (if API dupe)
```

### Code Snippets (inti)
```ts
// apps/web/src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";
export const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { auth: { persistSession: true } }
);
```

```dart
// apps/customer/lib/core/supabase.dart
import 'package:supabase_flutter/supabase_flutter.dart';
final supabase = Supabase.instance.client;
```
```ts
// vercel.json (web)
{ "crons": [ { "path": "/api/cron/inactive-sos", "schedule": "*/15 * * * *" } ] }
```

### Justifikasi
- **Flutter:** 2 app native (GPS foreground service, offline cache, APK direct) — design system M3 sudah siap (Material You)
- **Next.js 16 + Vercel:** landing/landing + admin SPA ringan, API route siap, zero-ops deploy
- **Supabase:** sudah dipilih di PRD (realtime GPS, RLS, auth) — menghindari backend terpisah
- **Vercel:** tanpa biaya maintenance, auto-deploy + preview per PR, pixel

---

## BAGIAN 2: Database Design

### Ringkasan
| Item | Detail |
|------|--------|
| Database | PostgreSQL 15 (Supabase, PostGIS) |
| Access | supabase-js + SQL (migration plain SQL, pakai Supabase Migrations) |
| Pendekatan | Relational + PostGIS geometry |
| Tools Migrasi | Supabase CLI `supabase migration new` |

### Entity Overview
| Entity | Field | Type | Constraints | Cardinality |
|--------|-------|------|-------------|-------------|
| profiles | id | uuid | PK, FKs auth.users.id | |
| | full_name | text | NOT NULL | |
| | avatar_url | text | NULL | |
| | role | enum('customer','driver','admin') | NOT NULL, DEF 'customer' | |
| | created_at | timestamptz | NOT NULL DEF now() | |
| drivers | id | uuid | PK, FKs profiles.id | 1:1 profile |
| | phone | text | NOT NULL UNIQUE | |
| | vehicle_plate | text | NOT NULL UNIQUE | |
| | deposit_balance | numeric(12,2) | NOT NULL DEF 0, CK >= -100000 | |
| | status | enum('active','locked','inactive') | NOT NULL DEF 'active' | |
| | current_lat/lng | double precision | NULL | (realtime) |
| vehicles | id | uuid | PK | |
| | plate | text | UNIQUE | |
| | capacity | int | CHECK 9..19 1:1 driver |
| bookings | id | uuid | PK | |
| | user_id | uuid | FK profiles.id NOT NULL | N:1 customer |
| | driver_id | uuid | FK drivers.id NULL | N:1 driver |
| | status | enum(pending,assigned,dp_paid,paid,active,completed,cancelled) | NOT NULL DEF pending | |
| | package | enum(all_in,non_all_in) | NOT NULL | |
| | subtotal/fee grand_total | numeric(12,2) | NOT NULL | |
| | route | jsonb | NOT NULL (points[], distance_km) | |
| | total_km | numeric(6,1) | NOT NULL | |
| | pickup_time | timestamptz | NULL | |
| | payment_method | enum(online,cash) | NOT NULL | |
| | payment_status | enum(unpaid,pending,dp_paid,paid) | total NOT NULL DEF unpaid | |
| | created_at | timestamptz | NOT NULL | |
| bookings_points | id | uuid | PK | |
| booking_id | uuid | FK bookings CASCADE | N:1 booking |
| index/title/lat/lng | int/text/double | NOT NULL | Order stepper |
| payments | id | uuid | PK | |
| booking_id | uuid | FK bookings | N:1 |
| amount | numeric(12,2) | NOT NULL | |
| method | enum(mayar_qris,mayar_va,mayar_ewallet,cash,deposit_deduction) | NOT NULL | |
| status | enum(pending,success,failed) | NOT NULL | |
| mayar_ref/ref | text | NULL UNIQUE | |
| receipts | id | uuid | PK | |
| driver_id | uuid | FK drivers | N:1 |
| amount | numeric(12,2) | NOT NULL | |
| proof_url | text | NOT NULL (storage) | |
| status | enum(pending,verified,rejected) | DEF pending | |
| deposit_logs | id | uuid | PK | |
| driver_id | uuid | FK drivers | N:1 |
| delta | numeric(12,2) | NOT NULL (toep-up + / deduksi -) | |
| reason | text | NOT NULL (cash_settlement / topup / admin_adjust) | |
| ref_booking_id | uuid | NULL | |
| tariffs | id | uuid | PK | |
| name | text | NOT NULL | |
| base_rate / rate_per_km / fee_percent / fuel_per_km / toll_km | numeric(10,2)/numeric(4,2) | NOT NULL | |
| is_active | boolean | DEF false | 1 row aktif |
| updated_at | timestamptz | NOT NULL | |
| sos_events | id | uuid | PK | |
| driver_id/booking_id | uuid | NOT NULL | |
| created_at | timestamptz | NOT NULL | |
| resolved | boolean | DEF false | |

### Cardinality Summary
| Relation | Type | Notes |
|----------|------|-------|
| Profile → Driver | 1:1 | driver data melekat user role driver |
| User → Booking | 1:N | customer punya banyak booking |
| Booking → BookingPoint | 1:N | max 6 baris (pickup+4 waypoint+dropoff) |
| Booking → Payment | 1:N | DP + pelunasan |
| Driver → Deposits/SOS | 1:N | - |

### Index Strategy
- `bookings(user_id, created_at DESC)` — riwayat customer
- `bookings(status, pickup_time)` — queue dispatcher
- `bookings(driver_id, status)` — task list driver
- `driver_deposits(driver_id, created_at)` — saldo history
- PostGIS: `drivers` tidak perlu index (update posisi terakhir saja), GPS history dilog via `gps_logs(driver_id, created_at)`

### Data Flow
Customer submit → booking (status=pending) → admin assign driver (status=assigned) → payment DP online → status=dp_paid → driver navigasi per booking_points → tiba tujuan → pelunasan (cash / webhook) → completed; fee 20% (tariff.fee_percent) dikurangkan ke deposit driver via RPC atomic.

### Data Migration Strategy
- **Legacy:** tidak ada sistem lama — greenfield, tanpa migration data
- **Versioning:** `supabase/migrations/0001_init.sql` ke atas; semua perubahan lewat migration
- **Rollback:** `supabase db reset` di local; prod via backup point-in-time (PITR Supabase)

### Seed Data
| Data | Purpose | Qty |
|------|---------|-----|
| admin (profiles+auth) | akses awal | 1 |
| driver demo (3) + akun | testing task/flow | 3 |
| tariff default (all_in & non_all-in, base 1jt, rate 7rb/km, fee 20%) | quote flow | 1 |
| booking demo | beta/screenshot admin | 3 |

---

## BAGIAN 3: Interface Design

> Semua screen (19) dari DESIGN.md — customer/driver via Supabase RealTime; web admin via Next.js
Server Action & BS: supabase-js + React hooks; Flutter: Riverpod + `supabase_flutter` channel

### Endpoint List (Next.js API, path `/api`)
| Method | Path | Description | Screen | Auth |
|--------|------|-------------|--------|------|
| GET | `/api/health` | health check | - | No |
| POST | `/api/quote` | hitung jarak + rincian harga | 04→05 | Yes (customer) |
| POST | `/api/bookings` | simpan booking | 05 | Yes |
| POST | `/api/checkout` | bikin transaksi Mayar (DP/lunas) | 06 | Yes |
| POST | `/api/payments/mayar-webhook` | webhook Mayar → update status | 06 | signature |
| GET | `/api/admin/bookings?status=` | daftar pesanan (radar) | 15-16 | Yes (admin) |
| PATCH | `/api/admin/bookings/:id/assign` | dispatcher assign | 16 | Yes (admin) |
| POST | `/api/admin/drivers` | quick create driver | 17 | Yes (admin) |
| POST | `/api/admin/drivers/:id/topup` | topup saldo | 17 | Yes (admin) |
| GET/PATCH | `/api/admin/tariffs` | config tarif | 18 | Yes (admin) |
| GET | `/api/admin/ledger?from&to&page` | rekap + export CSV | 19 | Yes (admin) |
| POST | `/api/driver/settle` | terima cash → deduction RPC | 12 | Yes (driver) |
| POST | `/api/receipts` | upload bukti setor | 13 | Yes (driver) |

Real-time channels: `bookings:{id}` (tracking), `gps:{driverId}`, `sos:admin`.

### Response Format
```json
// Sukses
{ "success": true, "data": { "id": "..." }, "error": null, "meta": null }
// Error
{ "success": false, "data": null, "error": { "code": "DEPOSIT_LOCKED",
  "message": "Saldo minus melebihi batas. Hubungi admin." }, "meta": null }
```

### Error Codes
| Code | HTTP | Desk |
|------|------|------|
| VALIDATION_ERROR | 422 | Input tidak valid |
| NOT_FOUND | 404 | Resource tidak ada |
| UNAUTHORIZED | 401 | Token invalid/expired |
| FORBIDDEN | 403 | role tidak punya akses |
| DEPOSIT_LOCKED | 409 | saldo ≤ -100rb → lock |
| ROUTE_FAILED | 502 | Distance Matrix gagal |
| PAYMENT_FAILED | 402 | Mayar reject |
| INTERNAL_ERROR | 500 | server error |
| RATE_LIMITED | 429 | too many bets |

### Pagination
- Page-based: `?page=1&limit=20` → `meta: { page, limit, total, totalPages }`
- Widget: riwayat 08, ledger 19

### Code Snippets
```ts
// app/api/admin/drivers/route.ts (Next.js 16)
export async function GET(req: Request) {
  const data = await sbAdmin.from("drivers")... // pass-through service role (server-only)
}
// quote: call Google DistanceMatrix, cache 24h (Redis? no, DB table quote_cache keyed md5(route))
```

---

## BAGIAN 4: Alur Logika & Business Rules

**Alur Booking (Customer):**
1. [04] Google Places autocomplete → titik (min pickup+dropoff, max 6 total)
2. [05] POST /api/quote → Distance Matrix → subtotal = base + km×rate + fuel/toll (all_in) → fee% → grand total
3. [05] opsi split bill → share WA
4. [06] checkout → Mayar (DP 30%/lunas) → webhook → dp_paid/paid; atau cash → unpaid
5. [07] supabase realtime `bookings:{id}` → marker driver < 2s

**Alur Cash Settlement (Driver):**
1. Driver konfirmasi "Terima Pelunasan Cash" → RPC `settle_booking(${bookingId})`
2. RPC: booking.completed + insert payment(cash) + driver_deposits delta = -(fee) + set drivers.status = 'locked' bila new balance <= -100000
3. UI saldo baru + snackbar

**Business Rules (PRD):**
- DP minimal 30% (Mayar); cash = dp 0 (unpaid)
- Deposit lock di -100.000; driver locked → task baru ditolak sampai admin topup
- Fee % dari `tariffs` aktif; tarif baru berlaku utk booking baru
- Max 5 waypoint (1 pickup + 4); max 25 titik Distance Matrix (15 segments max)
- SOS cooldown 5s; auto-resolved 30 menit / ack admin
- Split bill: pembulatan ke atas, sisa di orang pertama

### Error Handling & Retry
**Global:** Next.js route → wrapper `withApi` (try/catch → error map); Flutter `repository` throws AppException → UI snackbar
**Retry:** Distance Matrix: 3× exponential (500ms→2s) lalu fallback haversine×1.4; Mayar webhook: retry 3× (platform queue); GPS upload: retry 3× buffer
**Idempotency:** booking insert + payment via `X-Idempotency-Key` (hash client) → simpan `payments.mayar_ref UK`
**Circuit breaker:** tidak adapt di v1 (opsi: cek rate limit Maps per jam → quote fail graceful, mobile cache tarif 24h)

### Fallback per Fitur
| Fitur | Primary | Fallback | Degradasi |
|-------|---------|----------|-----------|
| Jarak | Distance Matrix | haversine ×1,4 | estimasi kasar |
| Payment | Mayar | cash ke driver | tidak online |
| Maps picker | Google Places | input manual koordinat (dev) | autocomplete |
| Realtime GPS | channel supabase | polling 10s (driver app) | latensi 10s |

### Bussiness Rules (additional)
- `drivers.status` locked → tidak muncul di list assign; baru muncul setelah topup (/api/admin/drivers/:id/topup mengubah status)
- Payment webhook hanya update status; grand total pin dari booking (bukan dari body webhook)

---

## BAGIAN 5: Keamanan, Performa, CI/CD & Deployment

### Keamanan
- RLS semua tabel (customer own; driver assigned; admin via `profiles.role='admin'` policy `((select role from profiles where id = auth.uid()) = 'admin')`)
- Google Maps key: restriction HTTP referrer (web) — Flutter harus tak punya secret; panggil Distance Matrix dari server only
- Supabase JWT 24h; refresh token via supabase-js
- Upload bukti: MIME whitelist (jpg/png/pdf), size ≤ 5MB, path `receipts/{driverId}/{uuid}`
- Admin route guard: middleware + RLS tetap
- Mayar: webhook signature verify (`X-Mayar-Signature` HMAC)
- Vercel: env di dashboard, tidak commit `.env`

### Performa
- Quote < 800ms (cache 24h `tariff_cache`)
- Realtime GPS broadcast < 2s (channel `gps:{driverId}`, update ~5s interval)
- Landing LCP < 2.5s (Vercel CDN + Image)
- Fore ground service drain minimal, `broadcast` gps 5s /pergerakan

### CI/CD Pipeline
**Branch:** GitHub Flow (trunk `main` + PR)

| Stage | Trigger | Actions |
|-------|---------|---------|
| Build | push branch | `bun run lint && bunx tsc --noEmit && bun run test:unit` |
| Test | PR → main | integration (supabase local) + Flutter `flutter analyze` + `flutter test` |
| Staging | merge → main | auto-deploy Vercel preview + DB migration check |
| Production | tag `vX.Y.Z` | deploy prod + `supabase db push` + smoke (health + radar) |

**Rollback:**
- Code: `vercel rollback --prod` (revert release)
- DB: restore backups (Supabase dashboard, PITR 7 hari)
- Verification: health + smoke radar after rollback

### Deployment (Vercel)
- `vercel --prod` (auto on merge main)
- Cron vercel.json: `/api/cron/auto-sos-reset` every 15min
- Android: APK direct (build `flutter build apk`) → Simpan di release; customer settings download

### Development Setup
```bash
git clone <repo> & cd oku
cd goelf
# web
cd apps/web && bun install && bunx vercel dev / bun dev
# flutter (2 terminal)
cd apps/customer && flutter pub get && flutter run
cd apps/driver  && flutter pub get && flutter run
# supabase local
npx supabase start && npx supabase db reset && bunx supabase seed
```

---

## BAGIAN 6: Monitoring & Observability

- **Logging:** JSON structured (Pino) — `{ts, level, msg, trace_id, source}`; Vercel Logs aggregation di dashboard; retention 30 hari (paid) / 7 hari (hobby)
- **Metrics:**
| Metric | Target | Warning | Critical |
|--------|--------|---------|----------|
| Request rate | baseline | +100% | +500% |
| Error rate | <1% | >1% (5 min) | >5% |
| Latency P95 | <500ms | >1s | >2s |
| Realtime delivery | <2s | >5s | >15s |
| Payment webhook fail | 0 | >0 | 3 berturut |
- **Tracing:** Auto via Vercel (Vercel Analytics); `trace_id` di log (X-Trace-Id header)
- **Alerting:** Slack webhook → #goelf-alerts (error rate jangka, webhook Mayar gagal, quote gagal ×>20 menit)
- **Error Tracking:** Sentry (Flutter apps + Next.js) — source map auto upload on deploy
- **Dashboard:** Vercel Analytics (web) + Sentry issues; bisnis via query SQL Supabase (rekap booking per hari)

---

## BAGIAN 7: Environment Variables

**Database (web API)**
- `NEXT_PUBLIC_SUPABASE_URL` — project URL — `https://abc.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — anon key — `eyJ...`
- `SUPABASE_SERVICE_ROLE_KEY` — server only (quote, webhook, admin API) — `eyJsvc...`

**Auth & payment**
- `JWT_SECRET` — (Mayar signature HMAC) — `mk_sec...`
- `MAYAR_API_TOKEN` — token Mayar — `token123`
- `MAYAR_WEBHOOK_SECRET` — signature verify — `whsec_...`
- `MAYAR_CALLBACK_URL` — `https://api.goelf.id/api/payments/mayar-webhook`

**Maps**
- `GOOGLE_MAPS_SERVER_KEY` — server Distance Matrix/Geocode — `AIza...`
- (`NEXT_PUBLIC_GOOGLE_MAPS_JS_KEY` — web client, restricted)

**App Config**
- `NEXT_PUBLIC_APP_URL` — base — `https://goelf.vercel.app`
- `APP_BASE_URL` — internal API base (webhook) — same
- `NODE_ENV` / `VERCEL_ENV`

**Monitoring**
- `SENTRY_DSN` — DSN — `https://xxx@sentry.io/xxx`

---

## BAGIAN 8: Testing Strategy

- **Unit (web):** Vitest + Testing Library (quote calc, error map, role guard) — cover: logic pricing, haversine fallback, tariff switch
- **Unit (Flutter):** `flutter test` — Riverpod controllers (quote state, login state, settlement logic) — mock repository
- **Integration:** Supabase local (docker) — API route testing: quote, checkout, webhook hit, RPC settle & lock threshold
- **E2E:** Web: Playwright — admin login → radar → assign → tariff edit; Flutter: Maestro (smoke: login → booking → tracking) — e2e Dr without device app on CI (device farm optional)
- **Folder:**
```
apps/web/tests/{unit,integration,e2e}
apps/customer/test/ ; apps/driver/test/
supabase/tests/   # SQL unit: deposit lock, settle
```
- **Config:** CI: `bun run test` (web) + `flutter test` ; copy Postgres: Supabase local w/ seed; mock: Google Maps & Mayar (MSW)
- **Coverage:** line ≥80%, branch ≥70% (web core); Flutter: coverage ≥ 70% untuk logika (hapus UI)

---

## BAGIAN 9: Data Migration & Seeding (Legacy)

Tidak ada legacy system — GoElf greenfield. `BAGIAN 9 skip` (tidak ada tabel dari sistem lama).
- Migrasi dari staging → prod: `supabase db push` / DB PITR
- Seed prod: accounts admin 1 + operator pool
- Rollback: DB restore pre-migration + Vercel revert

---

### Validasi Checklist Tech Spec
- [x] Stack sesuai DESIGN.md (Flutter+Next.js+Supabase+Vercel)
- [x] Semua 19 screens tercover di Interface (REST + realtime)
- [x] Entity lengkap + constraints + cardinality
- [x] Pricing engine & deposit lock rules private server
- [x] Error codes + fallback + retry
- [x] CI/CD GitHub Flow + rollback
- [x] Env vars lengkap (database, auth, maps, payment, monitoring)
- [x] Testing unit/integration/E2E
- [x] Migration & slide greenfield