# GoElf Platform

Travel elf rombongan: booking online, harga transparan, cash-friendly, tracking live.
Flutter (customer & driver) + Next.js (landing & admin) + Supabase.

## Struktur
- `apps/web` — Next.js 16 (App Router, TS, Tailwind 4) — landing + admin + API `/api/*`
- `apps/customer` — Flutter 3.44 app customer
- `apps/driver` — Flutter 3.44 app driver
- `supabase/` — migrations, seed, config lok
- `.agents/` — DESIGN.md, PRD.md, TECH-SPEC.md, TASKS.md, PROGRESS.md
- `design-references/` — ekspor Google Stitch (screen.png + code.html per layar)

## Perintah dev
```bash
# web (wajib bun, bukan npm/yarn)
cd apps/web && bun install && bun dev        # http://localhost:3000
bun lint                                     # ESLint
bun format                                   # Prettier

# supabase local (port 40001-40009 — range default 5432x dipakai proses lain di host)
bunx supabase start && bunx supabase db reset

# flutter (butuh Flutter SDK + Android SDK)
export PATH=$HOME/.flutter-sdk/bin:$PATH
cd apps/customer && flutter pub get && flutter run
cd apps/driver  && flutter pub get && flutter run
```

## Env
Salin `.env.example` ke tepat: web → `apps/web/.env.local`, Flutter pakai `--dart-define` saat run/build (lihat `.env.example`).

## Status
Lihat `.agents/PROGRESS.md` — implementasi: T-01 ✅, T-02 ✅, T-03 ✅, T-04 ✅, T-05 ✅, T-06..T-25 ⬜.

## Log Perubahan

| Tanggal | Task | Perubahan |
|---------|------|-----------|
| 2026-08-09 | T-06 | Backend API: `withApi` (format sukses/error + trace_id + error.code), `POST /api/quote` (Distance Matrix cache 24h `quote_cache` + fallback haversine×1.4 + retry 3×), `POST /api/bookings` (harga dihitung server dari tarif aktif), `POST /api/checkout` + webhook Mayar (HMAC verify + idempotent via `payments.mayar_ref` UNIQUE), admin: daftar/assign booking (validasi bentrok ±3 jam), create driver & topup (RPC), GET/PATCH tarif, ledger + export CSV, `GET /api/health` |
| 2026-08-09 | T-05 | Landing page — penyelarasan ulang dengan `design-references`: logo resmi `public/images/goelf_logo.png`, nav h-20 + CTA `primary-container`, hero tombol APK outline `border-primary-container`, fitur ikon bulat + titik live pulse, steps dengan garis penghubung, CTA banner `primary-container` + tombol WA `#25D366`, kartu unduh (customer solid / driver outline), sosial ikon footer |
| 2026-08-09 | T-01 | Setup monorepo + tooling lint/format web (`apps/web` ESLint flat + Prettier), README root |
| 2026-08-09 | T-02 | Database: `supabase/migrations/0001_init.sql` + `seed.sql` — schema, RLS, RPC `settle_booking` & `topup_driver`; `db reset` idempotent |
| 2026-08-09 | T-03 | Design System Flutter M3 (customer & driver): `app_colors.dart`, `app_theme.dart` (token light/dark, Inter), `gf_widgets.dart` (GfButton/TextField/Chip/Card/Sheet/Skeleton/Badge), dark mode otomatis, 3 widget test per app |
| 2026-08-09 | T-04 | Design System Web Tailwind 4: token CSS light/dark di `globals.css`, UI kit (`button`, `input`, `kit` — Card/Badge/Table/Skeleton/Sheet), AdminShell (sidebar+topbar+dark toggle), font Inter |

*Log ditambah manual per task sebelum commit — baris terbaru paling atas.*