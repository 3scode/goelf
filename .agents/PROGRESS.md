# PROGRESS.md — GoElf Platform

## Product Status Dashboard

| Fase | Status | Output |
|------|--------|--------|
| Planning / PRD | ✅ Done | `planning.md` (PRD lengkap) |
| **Design (create-design)** | ✅ **Done** | `.agents/DESIGN.md` — 19 screens, design system M3, Stitch prompt |
| Design System | ✅ Done | 12 color light + 12 dark, typography, spacing, komponen |
| Mini PRD | ✅ Done | `.agents/PRD.md` — 8 bagian, 19 user stories, 18 FR, 6 integration |
| Design References | ✅ Done | `design-references/` — STITCH-PROMPT.txt + README (untuk ekspor Google Stitch) |
| Tech Spec | ✅ Done | `.agents/TECH-SPEC.md` — Flutter 3.44 + Next.js 16.3, Supabase, 9 bagian |
| Implementasi | ⏳ In Progress | .agents/TASKS.md — 25 task (Foundation 4, Core 18, Testing 1, Infra 2) |

## Status Implementasi
- **T-01 ✅ Setup Monorepo & Foundation** — commit `c0cacea`
- **T-02 ✅ Database Schema + RLS + Seed** — `supabase/migrations/0001_init.sql` + `seed.sql`; `db reset` green (idempotent); RPC `settle_booking`/`topup_driver` teruji via JWT claims (FORBIDDEN untuk driver lain & customer; unlock via topup)
  - ⚠️ Catatan: port lokal digeser ke 40001-40009 (5432x dipakai proses lain di host). Dev: `bunx supabase start` biasa.
- **T-03 ✅ Design System Flutter M3** — `lib/core/theme/{app_colors,app_theme}.dart` + `lib/core/widgets/gf_widgets.dart` (GfButton, GfTextField, GfChip, GfCard, GfSheet, GfSkeleton, GfBadge) di customer & driver; token light+dark persis DESIGN BAG 1; Inter via google_fonts; dark otomatis; `flutter analyze` clean + 3 test hijau di kedua app
- **T-04 ✅ Design System Web (Tailwind 4)** — `src/app/globals.css` token CSS (light/dark via `.dark` + FOUC-proof script), `src/components/ui/` Button/Input/Textarea/Kit(Card/Badge/Table/Skeleton/Sheet), AdminShell (sidebar+topbar+dark toggle), font Inter; tanpa lib UI baru; lint+build green
- **T-05 ✅ Landing Page [01]** — `src/app/(landing)/page.tsx` + `src/components/landing.tsx`: nav sticky, hero (UVP + mockup tracking via `next/image` priority), 3 fitur, cara pesan 4 langkah + CTA WA, section unduh APK (customer 1.0.4 / driver 1.0.2), FAQ accordion native `details/summary`, footer kontak; SEO meta + OG 1200×630; link APK/WA placeholder di `src/lib/constants.ts`; lint + build green
- **T-06 ✅ Backend API (quote · checkout · admin · response format)** — `src/lib/api/with-api.ts` (`ApiError` + error.code + trace_id + `ok/fail` + `requireAdmin`), `POST /api/quote` (Distance Matrix server-only, cache `quote_cache` 24h, retry 3× backoff, fallback haversine×1.4), `POST /api/bookings` (harga dihitung ulang server dari tarif aktif + booking_points), `POST /api/checkout` (Mayar v2 `payments/create`, DP 30%, `mayar_ref` UNIQUE) + `POST /api/payments/mayar-webhook` (HMAC-SHA256 verify, idempotent — hanya update payment `pending`), admin: `GET /api/admin/bookings` (pagination+filter), `PATCH .../[id]/assign` (unassign, cek bentrok ±3 jam, driver locked ditolak), `POST /api/admin/drivers` (+ topup RPC), `GET/PATCH /api/admin/tariffs` (baru aktif, lama nonaktif), `GET /api/admin/ledger` (KPI + `?format=csv`), `GET /api/health`. Dep: `@supabase/supabase-js@2.112.2`. ⚠️ Mayar base default sandbox `https://api.mayar.club/hl/v2` (env `MAYAR_BASE_URL`)

## Design Output Detail
- **Design System:** Material You (M3) — seed emerald `#1B6A4A`, light+dark, Inter, radius 12-20
- **Screens:** 19 (Landing, Customer 8, Driver 4, Admin 6)
- **UVP:** "Travel rombongan no-ribet & transparan — harga otomatis, cash-friendly, tracking live"
- **Stitch:** Prompt siap pakai di `.agents/DESIGN.md` Bagian 5 → export ke `design-references/`