# TASKS.md — GoElf Platform (Implementation Tasks v1.0)

Sumber: `.agents/TECH-SPEC.md` + `.agents/DESIGN.md` + `design-references/`
Breakdown: **per screen** (19 layar) · Ekstra: Testing + CI/CD · Project **baru**
Estimasi: S <1 hari · M 1-3 hari · L 3-7 hari · XL 1-3 minggu

---

## T-01: Setup Monorepo & Foundation

**Modul:** Foundation · **Phase:** Foundation · **Related FR:** —
**Prioritas:** 🔴 High · **Status:** ✅ Done · **Effort:** M
**Tech:** Flutter 3.44 · Next.js 16.3 · Bun · Supabase
**File:** `apps/{customer,driver,web}/`, `supabase/`, `.env.example`, `README.md`

### Dependensi
- Tidak ada

### Sub-task Checklist
- [x] `create-next-app` `apps/web` (App Router + TS + Tailwind 4)
- [x] `flutter create` `apps/customer` & `apps/driver`; package id `id.goelf.*`
- [x] `supabase init` di `supabase/`; pastikan `supabase start` (local DB + realtime) jalan
- [x] Lint: ESLint (flat config, Next 16) + Prettier (web), `flutter_lints` + `dart format` (mobile)
- [x] `.env.example` lengkap (Supabase, Google Maps, Mayar, Sentry — ref TECH-SPEC BAG 7)
- [x] `AGENTS.md` + `README.md` berisi perintah dev

### Acceptance Criteria
- [x] `bun dev` / `flutter run` jalan di ketiga app
- [x] `.env.example` 100% sesuai TECH-SPEC bagian 7

---

## T-02: Database Schema + RLS + Seed

**Modul:** Database · **Phase:** Foundation · **Screen:** N/A · **Related FR:** semua
**Prioritas:** 🔴 High · **Status:** ✅ Done · **Effort:** L
**File:** `supabase/migrations/0001_init.sql`, `supabase/seed.sql`

### Dependensi
- T-01

### Sub-task Checklist
- [x] Tabel 12 entity (TECH-SPEC BAG 2): profiles, drivers, vehicles, bookings, booking_points, payments, receipts, quote_cache, tariff, deposit_logs, sos_events
- [x] Enum: role, booking status, payment method/status, package, deposit reason
- [x] PostGIS di booking_points
- [x] RLS: customer own · driver assigned-only · admin full (`profiles.role='admin'`)
- [x] RPC `settle_booking` atomic: completed + payment(cash) + deposit delta -fee + lock bila saldo ≤ -100.000
- [x] RPC `topup_driver` (unlock via topup) + auto-lock trigger ≤ -100.000
- [x] Index: bookings(user_id, created), (status, pickup_time), driver task; deposit_logs(driver_id)
- [x] Seed: 1 admin, 3 driver, 2 tarif (all-in/non), 3 booking demo
- [x] `supabase db reset` green + verifikasi RLS via SQL

### Acceptance Criteria
- [ ] Reset idempotent; `settle_booking` berjalan atomic saat saldo minus
- [ ] Driver locked tidak mendapat task baru

---

## T-03: Design System Flutter (M3)

**Modul:** Design System · **Phase:** Foundation · **Screen:** N/A
**Prioritas:** 🔴 High · **Status:** ✅ Done · **Effort:** S
**File:** `apps/{customer,driver}/lib/core/theme/*.dart`, `lib/core/widgets/gf_widgets.dart`

### Dependensi
- T-01

### Sub-task Checklist
- [x] `ThemeData` ColorScheme.fromSeed `#1B6A4A`, 12 token light + 12 dark (DESIGN BAG 1)
- [x] Typography Inter + spacing/radius token
- [x] Komponen dasar: GfButton, GfTextField, GfChip, GfCard, GfSheet, GfSkeleton, GfBadge
- [x] Dark mode otomatis (ThemeMode.system)

### Acceptance Criteria
- [x] Warna & radius sama persis token DESIGN BAG 1 (unit-tested)

---

## T-04: Design System Web (Tailwind)

**Phase:** Foundation · **Prioritas:** 🔴 High · **Effort:** S
**File:** `apps/web/src/app/globals.css`, `src/components/ui/*.tsx`

### Dependensi
- T-01

### Sub-task Checklist
- [x] CSS variables token M3 (primary/on-surface/surface/dll)
- [x] Button, Input, Card, Table, Badge, Skeleton, Sheet/Modal (tanpa lib UI baru)
- [x] Layout admin: sidebar + topbar; dark toggle

### Acceptance Criteria
- [x] Komponen pakai token CSS; render seperti export Stitch (verifikasi build+SSR)

---

## T-05: Landing Page [01]

**Modul:** Web — Landing · **Phase:** Core · **Screen:** 01
**Prioritas:** 🔴 High · **Status:** ✅ Done · **Effort:** M
**File:** `apps/web/src/app/(landing)/page.tsx` + components

### Dependensi
- T-04

### Sub-task Checklist
- [x] Hero: UVP + CTA "Pasang Aplikasi" (link APK) + tombol WA
- [x] Cara kerja 3 langkah; pilihan armada; contoh tarif (static dulu)
- [x] FAQ + kontak admin; footer
- [x] SEO meta + OG image; `next/image`; LCP < 2.5s

### Acceptance Criteria
- [x] Sesuai export Stitch landing (struktur + copy + CTA sama)

### Referensi Design
- 👁 `design-references/landing/goelf_landing_page_typography_refined/`

---

## T-06: Backend API (quote · checkout · admin · response format)

**Modul:** API · **Phase:** Core · **Screen:** 04,05,06,16,18,19 · **Related FR:** 05,06,08,09,17,18
**Prioritas:** 🔴 High · **Status:** ✅ Done · **Effort:** L
**File:** `apps/web/src/app/api/**/route.ts`, `src/lib/{api,quote,mayar,maps,supabase}.ts`

### Dependensi
- T-02 (DB), T-01

### Sub-task Checklist
- [x] `lib/api/withApi`: format sukses/error standar + error.code + trace_id
- [x] `POST /api/quote` — Distance Matrix server-side, cache 24h (quote_cache), fallback haversine×1.4, retry 3× backoff
- [x] `POST /api/bookings` — simpan booking; **hitung harga dari server** (tarif aktif), jangan trust client
- [x] `POST /api/checkout` — create transaksi Mayar (DP 30% / lunas); webhook handler (HMAC verify, idempotent via mayar_ref UNIQUE)
- [x] Admin: assign booking (validasi bentrok ±3 jam), create/top-up driver (RPC), GET/PATCH tariff, ledger + export CSV
- [x] `GET /api/health`

### Acceptance Criteria
- [x] Price dihitung server (grand_total pin dari booking di webhook); duplikat webhook tidak double-post (update hanya status=pending)
- [x] Maps key tidak bocor ke client (GOOGLE_MAPS_SERVER_KEY server-only)

---

## T-07: Customer — Splash, Login & Profil [02, 09]

**Modul:** Autentikasi · **Phase:** Core · **Screen:** 02, 09 · **FR:** FR-01
**Prioritas:** 🔴 High · **Status:** ⬜ Todo · **Effort:** M
**File:** `apps/customer/lib/features/{auth,profile}/`

### Dependensi
- T-02, T-03

### Sub-task Checklist
- [ ] Google Sign-In (supabase OAuth) + upsert `profiles` role=customer
- [ ] Splash [02]: cek session → Home/Login; animasi logo
- [ ] Profil [09]: nama/avatar/email, menu: bantuan (WA), hapus akun (request), logout + confirm
- [ ] Guard: halaman booking butuh login

### Acceptance Criteria
- [ ] Login sekali → session persist; logout bersih; profil dari Google

### Referensi Design
- `app-customer/splash_login/` · `app-customer/profil_saya/`

---

## T-08: Customer — Home [03]

**Phase:** Core · **Screen:** 03 · **Effort:** S · **Prioritas:** 🔴 High
**File:** `apps/customer/lib/features/home/`

### Dependensi
- T-07

### Sub-task Checklist
- [ ] Header sapaan + CTA "Pesan Elf" → Picker; quick pickup field
- [ ] Section Cara Kerja (3 langkah), Paket all-in vs non (info chip)
- [ ] Tombol "Panggil Admin" (WA)
- [ ] Bottom nav 3: Home, Riwayat, Profil

### Acceptance Criteria
- [ ] Semua CTA routing benar; sesuai export `app-customer/home_customer/`

---

## T-09: Customer — Picker Multi-Titik [04]

**Screen:** 04 · **FR:** FR-04 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/customer/lib/features/booking/picker/`

### Dependensi
- T-07, T-06, T-03

### Sub-task Checklist
- [ ] Google Maps (Flutter) + Places autocomplete: pickup + max 4 waypoint + drop
- [ ] ≥2 titik valid → polyline + total km (via `/quote`) dengan spinner
- [ ] Pilih tanggal & jam (min besok; hari ini opsional)
- [ ] Validasi urutan & max 6 titik → Next

### Acceptance Criteria
- [ ] Polyline & jarak update saat titik berubah

### Referensi
- `app-customer/pilih_titik_1_3/`

---

## T-10: Quote & Rincian Harga [05]

**Modul:** Booking · **Screen:** 05 · **FR:** 05,06,07,10
**Prioritas:** 🔴 High · **Status:** ⬜ Todo · **Effort:** M
**File:** `apps/customer/lib/features/booking/quote/`

### Dependensi
- T-09, T-06

### Sub-task Checklist
- [ ] Breakdown: base + km×rate + fuel (all-in) + fee% → total; toggle paket → dengan server
- [ ] Rincian expandable + "Tanya Admin" (WA)
- [ ] Split bill: jumlah orang → Rp/orang (sisa ke orang ke-1) + share WA (isi rute, tanggal, total, per-org)
- [ ] Lanjut ke Checkout

### Acceptance Criteria
- [ ] Total sesuai rumus TECH-SPEC; berubah saat ganti paket

### Referensi
- `app-customer/rincian_paket_2_3/`

---

## T-11: Checkout & Mayar [06]

**Screen:** 06 · **FR:** 08, 09 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/customer/lib/features/booking/checkout/` + API (dari T-06)

### Dependensi
- T-06, T-10

### Sub-task Checklist
- [ ] UI: DP 30% / Lunas online / Cash; terj Par syarat
- [ ] Online: POST booking → POST checkout → webview Mayar → webhook → sukses sheet + share WA
- [ ] Cash: `payment_method=cash`, status unpaid, info"bayar ke driver saat awal perjalanan"
- [ ] Error path: retry; ganti metode; batal

### Acceptance Criteria
- [ ] Payment riskend-ke-end di sandbox Mayar; duplikat webhook aman

### Referensi
- `app-customer/pembayaran_3_3/`

---

## T-12: Live Tracking [07]

**Screen:** 07 · **FR:** 12, 13 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/customer/lib/features/tracking/`

### Dependensi
- T-02, T-11

### Sub-task Checklist
- [ ] Subscribe channel `bookings:{id}` → marker driver live (update < 2 detik)
- [ ] Progress stepper: pickup → waypoint → dropoff; status assigned → active → completed
- [ ] Info driver: nama, plat, wa link; empty state "menunggu dispatch"
- [ ] Sinyal hilang >5 menit → badge amber "posisi terakhir"

### Acceptance Criteria
- [ ] 2 emulator: marker mengikuti posisi; stepper maju benar

### Referensi
- `app-customer/live_tracking/`

---

## T-13: Customer — Riwayat [08]

**Screen:** 08 · **FR:** — · **Effort:** S · **Prioritas:** 🟡 Mid
**File:** `apps/customer/lib/features/history/`

### Dependensi
- T-07

### Sub-task Checklist
- [ ] List riwayat + filter chip (semua/aktif/selesai/batal) + pagination
- [ ] Card: rute, tanggal, harga, badge status → tap buka detail (readonly tracking)
- [ ] Empty state + CTA

### Referensi
- `app-customer/riwayat_perjalanan/`

---

## T-14: Driver — Auth & Home [10, 11]

**Screen:** 10, 11 · **FR:** 02, 13 (SOS), 14 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/driver/lib/features/{auth,home}/`

### Dependensi
- T-02, T-03

### Sub-task Checklist
- [ ] Login HP + password (auth username formatting sesuai TECH-SPEC)
- [ ] Guard: driver locked/inactive → blokir + pesan "hubungi admin"
- [ ] Home [11]: kartu saldo + task hari ini + empty state; akses profil mini
- [ ] FAB SOS global (semua layar driver, cooldown 5 detik, insert sos_events)
- [ ] Nav: Home | Riwayat | Saldo

### Referensi
- `design-references/app-driver/c1._login_driver_light_mode/` · `c2._home_penjadwalan/`

---

## T-15: Driver — Task Detail & Cash Settlement [12]

**Screen:** 12 · **FR:** 14, 15 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/driver/lib/features/task/`

### Dependensi
- T-14, T-02

### Sub-task Checklist
- [ ] Detail: rute titik, penumpang, alamat WA, total & sisa bayar, tombol navigasi Maps
- [ ] Stepper per titik (RPC update booking_points "tiba/berangkat")
- [ ] Modal "Terima Pelunasan Cash": hitung terima − fee → confirm → RPC settle_booking
- [ ] Setelah settle: saldo baru tampil, task pindah ke riwayat

### Acceptance Criteria
- [ ] settle sekali saja (idempoten); saldo lock otomatis saat ≤ -100k

### Referensi
- `app-driver/c3._task_detail_active/`

---

## T-16: Driver — Saldo & Setoran [13]

**Screen:** 13 · **FR:** 16 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/driver/lib/features/saldo/`, Supabase Storage

### Dependensi
- T-14

### Sub-task Checklist
- [ ] Saldo besar + chip (aman/tipis/locked) + progress
- [ ] Riwayat deposit (filter tipe: topup, cash_settlement, adjust) pagination
- [ ] Upload bukti setoran: pick/file → storage `receipts/{driverId}/` (≤5MB, MIME whitelist) → row pending
- [ ] Status bukti: menunggu verifikasi → verified (refuser-view admin di T-20)

### Acceptance Criteria
- [ ] Saldo ter-update realtime setelah topup admin; bukti terlihat sudah read

### Referensi
- `app-driver/c4._saldo_deposit_setoran/`

---

## T-17: Admin — Login & Shell [14]

**Screen:** 14 · **FR:** 03 · **Effort:** M · **Prioritas:** ⭐ High
**File:** `apps/web/src/app/(auth)/login/page.tsx`, `app/admin/layout.tsx`, `src`

### Dependensi
- T-04

### Sub-task Checklist
- [ ] Login email+password (SSR cookies) → guard role admin → /admin/radar
- [ ] Shell: sidebar + topbar, dark toggle, logout
- [ ] Middleware: route `/admin*` butuh session + role admin

### Acceptance Criteria
- [ ] Non-admin redirect; tanpa session → login

### Referensi
- `admin/goelf_admin_login_with_logo/`

---

## T-18: Admin — Fleet Radar [15]

**Screen:** 15 · **Prioritas:** 🔴 High · **Effort:** M
**File:** `apps/web/src/app/admin/radar/`

### Dependensi
- T-17, T-02

### Sub-task Checklist
- [ ] Google Maps: marker per driver (plat + warna status online/offline/locked/task)
- [ ] Subscribe `gps:{driverId}` + `sos:admin` → live update <5 detik
- [ ] Panel list filter status; klik marker → info card + [Lihat Task]
- [ ] SOS: overlay merah + resolve

### Acceptance Criteria
- [ ] Posisi mitra berpindah saat driver pindah (simulasikan)

---

## T-19: Dispatcher — Assign [16]

**Screen:** 16 · **FR-M** · **Prioritas:** 🔴 High · **Effort: M**
**File:** `apps/web/src/app/admin/dispatch/`

### Dependensi
- T-17, T-02

### Sub-task Checklist
- [ ] Queue booking pending (filter paket) + alur pick
- [ ] List driver aktif (tidak locked) + kartu saldo; bentrok waktu validasi
- [ ] Assign via PATCH API → realtime notify driver (channel)
- [ ] Unassign dengan alasan

### AC
- [ ] conflict terdeteksi & diblok; driver menerima task instant

### Referensi
- `admin/goelf_admin_dispatcher/`

---

## T-20: Admin — Drivers & Top-up [17]

**Screen:** 17 · **Effort:** M · **Status:** ⬜ Todo
**File:** `apps/web/src/app/admin/drivers/`

### Dependensi
- T-17, T-06

### Sub-task Checklist
- [ ] Tabel driver (search, status filter, lock badge)
- [ ] Create modal (nama, HP, plat, password) + edit + toggle aktif
- [ ] Top-up modal → RPC topup_driver → saldo & log; unlock saat saldo ≥ batas
- [ ] Verifikasi bukti setoran (dari T-16) → verified/rejected

### AC
- [ ] Create → driver langsung loginable; topup tercatat log

### Referensi
- `admin/goelf_admin_driver_management/`

---

## T-21: Tariff Manager [18]

**Screen:** 18 · **Effort:** S · **Prioritas:** 🟡 Mid · **Status:** ⬜ Todo
**File:** `apps/web/src/app/admin/tariffs/`

### Dependensi
- T-17

### Sub-task Checklist
- [ ] Form: base_rate, rate/km, fee%, solar/km, tol; contoh perhitungan live (20 km)
- [ ] Simpan → tarif lama nonaktif, baru aktif; ada riwayat perubahan
- [ ] Catatan "berlaku untuk booking baru"

### AC
- [ ] Hanya satu tarif aktif; contoh kalkulasi sesuai rumus

### Referensi
- `admin/goelf_admin_tariff_manager/`

---

## T-22: Ledger [19]

**Screen:** 19 · **Effort:** M · **Prioritas:** 🟡 Mid · **Status:** ⬜ Todo
**File:** `apps/web/src/app/admin/ledger/`

### Dependensi
- T-17, T-06

### Sub-task Checklist
- [ ] Filter rentang tanggal + KPI: omset, fee terkumpul, payout cash, total topup
- [ ] Tabel gabungan booking/payment/deposit; tombol export CSV (GET)
- [ ] Pagination

### AC
- [ ] Angka = agregasi DB; CSV benar saat ekspor

### Referensi
- `admin/goelf_admin_ledger/`

---

## T-23: Testing (Unit + Integration + E2E)

**Phase:** Enhancement · **Effort:** L · **Prioritas:** 🔴 (go/no-go)
**File:** seluruh app

### Dependensi
- T-05..T-22, T-02

### Sub-task Checklist
- [ ] 4web unit: Vitest — quote calc, fallback haversine, tariff switch, error map (coverage ≥80% core)
- [ ] Integrasi web: quote, bookings, webhook idempotent (Supabase local + mock Maps/Mayar/MSW)
- [ ] Unit Flutter: quote/booking state, login, settlement (mock repo)
- [ ] Integration Flutter: picker → quote → submit flow (ribe)
- [ ] E2E web (Playwright): admin login → radar → dispatch → tariff
- [ ] E2E mobile (Maestro): login → booking → tracking smoke

### AC
- [ ] `bun test` + `flutter test` hijau di CI; tidak flaky

---

## T-24: CI/CD Pipeline

**Phase:** Infrastructure · **Effort:** M · **Prioritas:** 🔴
**File:** `.github/workflows/{ci,deploy,apk}.yml`

### Dependensi
- T-23

### Sub-task Checklist
- [ ] CI: lint + typecheck + unit (web & Flutter) di PR; `flutter analyze`
- [ ] Stage test: integration (Supabase local) + Playwright
- [ ] Deploy: Vercel preview per PR; prod dari tag; `supabase db push` gate sebelum deploy
- [ ] Smoke post-prod: health + radar; rollback doc (vercel rollback + restore PG)

### AC
- [ ] PR wajib path hijau; prod deploy hanya oleh tag + migration aman

---

## T-25: Deployment & Env Awal

**Phase:** Infrastructure · **Effort:** S · **Prioritas:** 🔴 (release 1)
**File:** .env (Vercel), docs/deploy.md

### Dependensi
- T-24

### Sub-task Checklist
- [ ] Buat project Vercel + set env prod (SUPABASE, Maps, Mayar, Sentry)
- [ ] `supabase db push` prod + seed admin manual (jangan seed demo di prod)
- [ ] Build APK release customer+driver (flutter build apk --release) → taruh di releases
- [ ] Custom domain + HTTPS; smoke test (health + login) pasca-deploy

### AC
- [ ] Website prod + 2 APK terdistribusi; Mayar sandbox disetujui

---

## Ringkasan Task

| Fase | # | Estimasi |
|------|---|----------|
| Foundation (T-01..T-04) | 4 | S+S+L+S |
| Core (T-05..T-22) | 18 | M..L |
| Enhancement (T-23) | 1 | L |
| Infrastructure (T-24..T-25) | 2 | M,L |
| **Total** | **25** | ~7-8 minggu solo |