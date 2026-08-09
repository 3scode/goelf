# GoElf Platform

Monorepo travel Elf rombongan: Flutter (customer & driver) + Next.js (landing & admin) + Supabase.

## Struktur
- `apps/web` — Next.js 16 (App Router, TS, Tailwind 4) — landing + admin + API `/api/*`
- `apps/customer` — Flutter 3.44 app customer (Android APK)
- `apps/driver` — Flutter 3.44 app driver
- `supabase/` — migrations, seed, RPC
- `.agents/` — DESIGN.md, PRD.md, TECH-SPEC.md, TASKS.md, PROGRESS.md
- `design-references/` — ekspor Google Stitch (screen.png + code.html per layar)

## Perintah dev
```bash
# web
cd apps/web && bun install && bun dev          # http://localhost:3000
# supabase local
bunx supabase start && bunx supabase db reset   # dari root
# flutter (butuh SDK, Android SDK)
export PATH=$HOME/.flutter-sdk/bin:$PATH
cd apps/customer && flutter pub get && flutter run
cd apps/driver  && flutter pub get && flutter run
```

## Konvensi
- Runtime: **bun** (jangan npm/yarn)
- Version pin: Flutter 3.44.x · Next.js 16.x · supabase-js 2.112.x (cek TECH-SPEC)
- 1 task = 1 commit: `T-XX: <judul>`
- Status task dilacak di `.agents/TASKS.md`

## Aturan sebelum commit
- **Catat log perubahan** di `README.md` → section "Log Perubahan": tambah 1 baris tabel (`tanggal | task | ringkasan perubahan`) sebelum commit. Baris terbaru paling atas.
- Update status task di `.agents/TASKS.md` (centang sub-task & AC) dan ringkas progres di `.agents/PROGRESS.md`.
- Pastikan lint/typecheck/build hijau untuk yang tersentuh (web: `bun lint`, Flutter: `flutter analyze` + `flutter test`).

## Larangan perintah
- **JANGAN jalankan** `bun run lint`, `bun tsc --noEmit`, `bun prisma generate`, `bun run build` tanpa diminta user.
- Jika verifikasi itu memang diperlukan untuk menyelesaikan tugas, jangan dijalankan sendiri — tanyakan/beri tahu user dulu dan tunggu persetujuan.