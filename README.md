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
Lihat `.agents/PROGRESS.md` — implementasi: T-01 ✅, T-02 ✅, T-03..T-25 ⬜.