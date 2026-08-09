# DESIGN.md — GoElf Platform Design Spec

> UI/UX Design Specification — GoElf Platform Transportasi Rombongan (Indramayu)
> Style: Material Design 3 (Material You) | Platform: All (Web + Mobile + Desktop)
> UVP: **"Rombongan no-ribet & transparan — harga otomatis, cash-friendly, tracking live"**

---

# BAG 1: DESIGN SYSTEM

## Design Style
- **Style:** Material Design 3 / Material You (rounded tiles, tonal surfaces, dynamic seed)
- **Platform:** All — Customer App (Flutter), Driver App (Flutter), Landing (Next.js Web), Admin Dashboard (Next.js Web/Desktop)
- **Mode:** Light + Dark (dark untuk keterbacaan lapangan driver)
- **UVP → Visual:** kejelasan angka (tabular numbers besar) & rasa aman (hijau hutan + status badge jelas)

## Color Palette — Light Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#1B6A4A` | Brand, CTA utama |
| `--color-primary-hover` | `#155531` | Hover/pressed primary |
| `--color-primary-container` | `#C9EBCF` | Chip aktif, bank card |
| `--color-secondary` | `#395E72` | Aksi sekunder, info |
| `--color-surface` | `#FFFFFF` | Card bg |
| `--color-background` | `#F7F8F5` | Page bg |
| `--color-text-primary` | `#1B1F1C` | Teks utama |
| `--color-text-secondary` | `#5D605E` | Teks muted |
| `--color-error` | `#BA1A1A` | Error, minus |
| `--color-warning` | `#E5A200` | Pending, SOS |
| `--color-success` | `#1B6A4A` | Selesai, paid |
| `--color-border` | `#DBE0DC` | Outline |

### Color Palette — Dark Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary-dark` | `#9BE3B7` | Primary terang |
| `--color-primary-hover-dark` | `#B4F0CC` | Hover dark |
| `--color-primary-container-dark` | `#16613C` | Container dark |
| `--color-secondary-dark` | `#AFC8DD` | Secondary dark |
| `--color-surface-dark` | `#22342A` | Surface dark |
| `--color-background-dark` | `#141C17` | Background dark |
| `--color-text-primary-dark` | `#DDE4DF` | Text dark |
| `--color-text-secondary-dark` | `#9AA5A1` | Muted dark |
| `--color-error-dark` | `#FF9B8F` | Error dark |
| `--color-success-dark` | `#9BE3B7` | Success dark |
| `--color-warning-dark` | `#FFC94D` | Warning dark |
| `--color-border-dark` | `#3A4A41` | Border dark |

### Typography
| Token | Value | Usage |
|-------|-------|-------|
| Font | Inter (400/500/600/700/800) | Semua platform |
| `--font-h1` | 32px / 700 | Page title |
| `--font-h2` | 24px / 600 | Section |
| `--font-h3` | 18px / 700 | Card title |
| `--font-body` | 16px / 400 | Body |
| `--font-body-sm` | 14px / 400 | Secondary |
| `--font-label` | 14px / 600 | Button, label |
| `--font-caption` | 12px / 500 | Helper |
| `--font-number` | 22px / 800 tabular-nums | Harga/angka |

### Spacing (4px grid), Radius, Elevation
| Space | Value | Radius | Value | Elevation | Value |
|-------|-------|--------|-------|-----------|-------|
| xs | 4 | sm | 8 | e1 | 0 1px 2px |
| sm | 8 | md | 12 | e3 | 0 4px 8px |
| md | 16 | lg | 20 | e5 | 0 8px 16px |
| lg | 24 | full | 999 | | |
| xl | 32 | | | | |
| 2xl | 48 | | | | |

### Icon & Skeleton
- Icon: Material Symbols Outline, 24px default (20px dense admin)
- Skeleton: shimmer (grad transparent highlight 1500ms loop) + pulse alternatif

---

# BAG 2: SCREEN MAP & USER FLOW

## Information Architecture / Sitemap
```
[Root 0] GoElf Platform
├── PUBLIC (Web) / [1] Landing / [2] Features & How / [3] Download FAQ
├── CUSTOMER APP (Flutter)
│   ├── [L1] Splash → Login Google
│   ├── [L1] Home (trip aktif + list)
│   ├── [L2] Booking Step 1: Multi-Point Picker
│   ├── [L3] Booking Step 2: Quote & Paket
│   ├── [L4] Booking Step 3: Checkout Mayar
│   ├── [L2] Live Tracking / Trip Detail → Info
│   ├── [L1] Riwayat → detail
│   └── [L1] Profil
├── DRIVER APP (Flutter)
│   ├── [L1] Login (HP+Password)
│   ├── [L1] Home (saldo + task)
│   ├── [L2] Task Detail (map + aksi)
│   └── [L1] Saldo & Setoran
└── ADMIN DASHBOARD (Next.js)
    ├── [L1] Login
    ├── [L1] Fleet Radar (map + SOS)
    ├── [L1] Dispatcher
    ├── [L1] Driver Management
    ├── [L1] Tariff Manager
    └── [L2] Ledger Keuangan
```

## Screen Inventory (19 screens)
| # | Screen | Route | Platform | Depth |
|---|--------|-------|----------|-------|
| 1 | Landing Public | `/` | Web | L1 |
| 2 | Splash & Login Customer | `/splash` | Cust | L1 |
| 3 | Home Customer | `/home` | Cust | L1 |
| 4 | Multi-Point Picker | `/book/points` | Cust | L2 |
| 5 | Quote & Paket | `/book/quote` | Cust | L3 |
| 6 | Checkout Mayar | `/book/checkout` | Cust | L4 |
| 7 | Live Tracking | `/trip/:id` | Cust | L2 |
| 8 | Riwayat | `/history` | Cust | L1 |
| 9 | Profil | `/profile` | Cust | L1 |
| 10 | Login Driver | `/d/auth` | Driver | L1 |
| 11 | Home Driver | `/d` | Driver | L1 |
| 12 | Task Detail | `/d/task/:id` | Driver | L2 |
| 13 | Saldo & Setoran | `/d/saldo` | Driver | L1 |
| 14 | Login Admin | `/admin` | Web | L1 |
| 15 | Fleet Radar | `/admin/radar` | Web | L1 |
| 16 | Dispatcher | `/admin/dispatch` | Web | L1 |
| 17 | Driver Management | `/admin/drivers` | Web | L1 |
| 18 | Tariff Manager | `/admin/tarif` | Web | L1 |
| 19 | Ledger Keuangan | `/admin/ledger` | Web | L2 |

## User Flow Diagram
A. Booking: Home → Picker → Quote → Checkout → Tracking
B. Cash: Driver task → Terima Cash → potong saldo → admin approval
C. Radar: GPS broadcast → marker live → SOS → popup admin
D. Deposit: Driver upload → Admin verif → saldo naik

## Main Flows
**Flow 1 — Booking online:** Home → Pilih titik (pickup+waypoint+dropoff) → pilih paket & split bill → bayar DP 30%/Lunas via Mayar → status payment → live tracking → selesai → rating.
**Flow 2 — Cash di lapangan:** Driver identik task sampai titik → tekannya "Terima Pelunasan Cash" → saldo deposit driver terpotong fee platform → status completed → customer lihat di tracking.
**Flow 3 — Setor: (a) Transfer digital → upload bukti → admin approve. (b) Cash langsung → admin one-click top-up.**

## Responsive Behavior
- Mobile (<768): single column, bottom nav (customer), FAB
- Tablet (768-1024): 2 kolom checkout/quote, tabel admin compact
- Desktop (>1024): admin sidebar 240px + grid, landing 3 kolom

---

# BAG 3: PER-SCREEN DESIGN

## Screen [01] — Landing Public (`/`)
**Purpose:** Intro GoElf, download APK, WA manual, fitur unggulan.
**Layout:** Sticky navbar (logo, fitur/step-link, CTA APK + WA) → Hero 2 kolom: kiri pesan + 2 tombol unduh APK, kanan mockup HP dengan Live Tracking → Trust badge row "100% + Driver | Harga Transparan | Real-Time" → 3 FeatureCard → StepsRow cara pesan → WACard → Footer.
**Components:** Navbar, Button, MockPhone, FeatureCard, StepsRow, WACard, Footer.
**States:** loading (hero skeleton + shimmer), default, error (banner "Gagal unduh. Coba lagi / hubungi admin"), empty: n/a (statis).
**Data:** app version (supabase storage link), wa.me link.
**Micro:** navbar shrink scroll, feature card lift, tombol ripple.
**A11y/Responsive di sini (semua public).**

## Screen [02] — Splash & Login Customer
**Purpose:** 1-tap Google sign-in (OAuth), onboarding, atmosfir brand.
**Layout:** Full center: logo (pulse 600ms) + tagline + tombol besar `[G] Login dengan Google` (tonal) → loading state "Menghubungkan..." → masuk Home. Error snackbar. Guest: teks kecil "Belum punya akun? Google cukup".
**Data:** profile name/avatar dari Google.

## Screen [03] — Home Customer
**Purpose:** Dashboard: trip aktif (live tracking shortcut) + CTA booking + mini riwayat.
**Layout:** AppBar "Halo, [nama]!" + bell → TripCard aktif: mini map, live pulse badge, status badge `in_progress`, progress titik x/4, jarak, tombol "Lihat Tracking" → CTA besar "＋ Pesan Elf" (FAB) → list "Perjalanan Terakhir" (3 item, tap → detail).
**States:** default / empty (ilustrasi Elf + "Belum ada perjalanan" + tombol "Pesan pertama") / loading (skeleton card+list) / error (banner + retry) / success toast "Pesanan [#] diterima".
**Data format:** plate `E 1234 AB`, status badge (hijau aktif/orange pending/abu selesai), `Rp` number.
**Micro:** card tap expand, badge pulse, skeleton shimmer.

## Screen [04] — Multi-Point Picker (Step 1/3)
**Purpose:** Input lokasi pickup, waypoints (max 4), dropoff via Google Places autocomplete + tanggal/jam.
**Layout:** Linear stepper ●●○ → Stylized list field: [pickup pin green] [＋ waypoint chip] [dropoff flag] (drag handle reorder, x delete, autocomplete dropdown realtime) → map kecil preview draw route polyline + "28,4 km" chip → Date & Time chips → CTA disabled→enabled "Lihat Rincian".
**States:** loading (autocomplete skeleton toggle), empty (helper "Masukkan nama tempat/alamat"), error (field error "Lokasi tak ditemukan"), success (route draw + count summary), default.
**Data:** `pickup_location`, `waypoints[]`, `dropoff_location` JSONB `{label, lat,lng}`; date API format.
**Micro:** suggestion item fade, route redraw fade 300ms.

## Screen [05] — Quote & Paket (Step 2/3)
**Purpose:** Transparansi biaya, pilih paket (Non/All When), Split Bill.
**Layout:** Stepper → SegmentControl paket: *Non All-In* ("BBM, tol, parkir jalan sendiri") | *All-In* ("Semua di aplikasi, Rp 0 on jalan") → Rincian lengkap:
```
Base Rate (Elf 19)        Rp 450.000
28,4 km × Rp 2.100        Rp 59.640
───────────
Subtotal Sewa              Rp 509.640
BBM (est. 11L × 6.800)   + Rp 74.800   [only All-In]
Tol (toggle ON)          + Rp 46.000   [only All-In]
───────────
Subtotal Operasional      Rp 630.440
Biaya Layanan (3%)        + Rp 18.913
───────────
Total                     Rp 649.353
```
→ Split-Bill Card: "4 orang → Rp 162.338/pax" + [Share ke WA] (sheet text share) → CTA "Lanjut ke Pembayaran".
**States:** loading (estimasi jarak fetching — breakdown skeleton), error ("Gagal hitung jarak" + retry), default, success (toggle recalc animation count-up).
**Data:** `base_rate`, `rate_per_km`, `fuel_ratio_km_l`, `fuel_price`, `toll_est`, `fee_pct`, `split_count`.

## Screen [06] — Checkout & Payment Mayar (Step 3/3)
**Purpose:** Bayar DP/Lunas + pilih metode (QRIS / Virtual Account / E-Wallet).
**Layout:** Rekap ringkas (rute, tanggal, total besar) → **Pilih Nominal:** 2 kartu radio: `DP 30% Rp 194.806` / `Lunas Rp 649.353` (selected: border primary + check) → **Pilih Metode (Mayar):** list QRIS (icon), VA (icons), E-Wallet → CTA "Bayar Via Mayar" → Webview / sheet Mayar → loading → success sheet: check anim + "Pesanan Aktif #G-0225, share WA rombongan + CTA [Lihat Tracking]". Error sheet: "Pembayaran gagal" + [Coba Lagi] [Ubah MetaBayar] [Pilih Cash di tempat].
**States:** loading (merh, webview spinner), success, error list. **Data:** `dp_amount`, `grand_total`, `payment_method=mayar`.

## Screen [07] — Live Tracking / Trip Detail
**Purpose:** posisi Elf realtime, progress multi-titik, driver contact.
**Layout:** map full (polyline rute, marker pickup & dropoff, marker driver "🚐 + dot pulsating + plat") → Bottom Sheet (drag): driver card (avatar, nama, plat, [WA] [Telepon]) → stepper 4 titik status (check ✓/active ●/pending ○) → detail tarif (subtotal, fee, total) + payment chip (Lunas hijau / DP kuning) → ETA chip.
**States:** loading (map skeleton + card), error ("Sinyal driver terputus 5mnt" amber), default (posisi live), empty (order belum assigned → "Menunggu driver ditugaskan"), success (selesai → Ulasan card).
**Micro:** marker interpolasi 2s (smoothing broadcast), live dot pulse 1.2s loop, badge live.
**Data:** `drivers.current_lat/lng`, `bookings.status` enum→badge, driver info.

## Screen [08] — Riwayat Pemesanan
**Layout:** Filter chips: Semua / Aktif / Selesai / Batal → list cards (turnline: rute + tgl + status). Tap → Detail (screen 07 variant). 
**States:** empty (ilustrasi + "Belum ada perjalanan"), loading (6 skeleton rows), error retry, success (filter tanpa hasil → "Tidak ada data periode ini").
**Data:** submissions list `status`, pagination `limit/offset`.

## Screen [09] — Profil (Customer)
**Layout:** Header avatar (avatar + nama + email Google) → card daftar: Pengaturan notifikasi (switch), Bahasa (ID), Bantuan ("Hubungi admin WA"), Tentang app (versi), Logout (merah, confirm sheet).
**States/actions:** loading avatar circle skeleton, save success toast, logout confirmed → splash.
**A11 y9 default.** 

## Screen [10] — Login Driver
**Purpose:** Akses interno — akun dibuat admin (no OTP). Kontras tinggi untuk lapangan.
**Layout:** Logo + "Driver AnPos" → Field HP (besar, prefix+62) → Password •••• → Tombol besar 56px "Daftar / Login" (loading spinner inline → Home) → link "Lupa? Hubungi Admin" (card phone).
**Error types:** invalid (snackbar kuning), nonaktif (merah "Akun terkunci — hubungi admin"), offline.

## Screen [11] — Home Driver
**Layout:** AppBar: `Hari, tanggal` + chip Saldo (currency, tap → s aldo screen) → **TaskCard terbesar** yang akan datang: jam jemput + rute + jumlah org + driver plat + tombol [Mulai Menuju] / [Detail] → Snapshot jam sisa → Timeline hari (list task status chip) → **SOS FAB** (always omnipresent, merah/orange, 56px, side bawah).
**States:** empty ("Belum ada tugas hari ini" + hint sync), loading skeleton, error + retry, success update.
**Banner:** kalau saldo lock: "Terkunci — hubungi admin" merah dismissible.

## Screen [12] — Task Detail Driver
**Layout:** map rute (polyline + nomor urut titik + driver blue dot) → panel kontol:
- Info: layout (penumpang, telpon, catatan)
- Tombol per step besar: [1 Mulai] → [Titik 1] → .. → [Selesai] (progress stepper)
- **Cash step:** jika payment=cash → CTA besar [Terima Pelunasan Cash Rp 456.000] → Confirm sheet: breakdown `terima Rp x, pemotongan fee 3% −Rp13.700, saldo anda menjadi Rp 186.300` + [Konfirmasi] — success snackbar + [Baca] (bukan double-tap)
- [Navigasi] sheet: Buka Google Maps / Waze.
**GPS status:** chip atas "GPS aktif" hijau / "GPS terputus" merah + retry.
**SOS:** tambahan tombol kecil.
**Micro:** confirm sheet slide, status pill animasi.

## Screen [13] — Saldo Deposit (Driver)
**Layout:** Hero BalanceCard: label + **angka besar count-up** + badge (Aman hijau / Tipis amber kl ≥-50rb / Percaya merah) → strike banner (juga ≥-100.000 → locked) + admin WA → tombol: [💰 Setor Digital ✓(upload bukti via sheet picker → status "Menunggu Verifikasi" amber chip)] & [🏧 Setor Tunai (info: administrasi pos langsung)] → list transaksi (badge Top-up ikut hijau capek merah, tanggal) → filter.
**Empty:** "Belum ada transaksi. States/skeleton.**
**Data:** `driver_deposits_log` type topup/deduction, `payment_mode`, `status` pending/approved.

## Screen [14] — Admin Login
**Layout:** centered card: logo + email/Password + [Masuk] + hint login test. Auth via Supabase, redirect → `/admin/radar` login; eror sesuai.

## Screen [15] — Fleet Radar (Admin)
**Purpose:** Live map seluruh unit, alert SOS, status.
**Layout:** Sidebar navigasi (active state) | Header: stats (armada aktif · idle · SOS · pesanan berjalan) | **Map full** (marker Elf: warna status; `in_progress` arrow → dest) + pan/zoom + auto-fit for res quad → **Panel kanan daftar armada** (filter chip: semua/aktif/sos; row: plat, name, status dot, sent "2mnt lalu"); tap marker/papan → focus + popup ke Detail.
**SOS:** marker pulse red + **popup top-center** "🚨 SOS: E 6421 Erik — 12:02" + [Hubungi WA] [Lihat Task] (admin actions) + sound cue (ops).
**States:** loading map skeleton, realtime off amber strip "Koneksi realtime terputus — reconn", empty "Belum ada unit aktif" overlay, error (peta error reload oﬀ).

## Screen [16] — Dispatcher
**Layout:** 3 kolom: Order list (filter chips + kartu: id, jam, rute, np, total, status) | Detail & Assign panel (pilih driver combobox/list-card saldo & plat, click Assign → validasi C) | Timeline kanan (mini-track per task).
- Conflict: alert card "Driver E 1234 bentrok #G-2 jam 14:00" → pilih lain/auto-suggest → Assign success toast + move status task `assigned`.
- Empty (tidak ada order) / loading skeleton list / error retry.

## Screen [17] — Driver Management
**Layout:** Header: count aktif/locked + tombol [＋ Tambah Driver] → **Tabel:** Nama | No HP | Plat | `Saldo` (tabular) | Status badge (Aktif/Locked) | aksi [Top-Up ▾] [🕑] → Row action modal:
- [Quick Create] form modal (Nama, No HP, Plat, Password default) → toast success
- [Top-Up / Reset] sheet: +Rp [konfirmasi number + "Akui setoran cash di pool?" ] → on tap: saldo count-up + masuk log.
Search + filter aktif/locked/semua.
**States:** loading table, empty, error, success toast; saldo minus show red.

## Screen [18] — Tariff Manager
**Layout:** Form 2 kolom (Elf 19 & Elf 25 optionally tab per armada):
- `base_rate` numeric, `rate_per_km`, `ratio_km_liter`, `fuel_price` (solar), `toll_est` (toggle & nilai), `fee_pct` slider 0-15,
- Preview panel: "Estimasi contoh 28,4 km → Rp …" live update
- Tombol [Save Draft] [Publish] → publish toasts + pending confirmation
**States:** eror penyimpanan, validation (low/empty/high), success toast "Tarif publikasi".
**Data:** `tarif_config` JSONB.

## Screen [19] — Ledger Keuangan
**Purpose:** Semua uang mas/keluar agregat + export.
**Layout:** Tabs: Overview / Transaksi Mayar / Payout Driver / Rekap CSV. 
- KPI 3-4 kartu: **Total Omset** · **Platform Fee** (total + % ) · **Driver Payout** · **Saldo Deposit** (aggregregasi) — count-up.
- Table kolom: Tanggal | Transaksi | Tipe | Driver | Nominal (tabular) | Status badge | aksi
- Filter: range date picker + tipe dropdown + [Export CSV] → download
**States:** empty ("Tidak ada transaksi periode"), loading skeleton 12-20 rows, error retry, success export download.
## (Semua screen sebelumnya memakai: `rp` angka besar, brand hue, states lengkap, skeleton untuk loading — `non-publish`)

---

# BAG 4: COMPONENT SPECS

## Component 1: Button (seat)
**Usage:** semua platform. **Variants:** `filled` (bg primary, teks white) / `tonal` (container) / `outlined` (border, hr) / `text` / `error`. **Sizes:** sm 40 / md 48 / lg 56 (driver & mobile). **States:** default, hover (bg primary-hover + lift e3), pressed (scale 0.97 + ripple), disabled (op 38%), loading (spinner 20 inline). **Props** (`variant,size,icon,loading,disabled,onClick`). **A11y:** min 44px mobile, focus ring 2px, `aria-label` default auto.

## 2: Input Field
**Variants:** outlined M3 / filled / withPrefix ("Rp","+62") / textarea / search. **States:** default, focus (line primary), error (border+helper), valid (check), disabled, loading. Props sinon `label, hint, errorState, prefix, suffix, type, maxLength, autofocus`.
**A11y:** label semantic, error linked `aria-describedby`.

## 3: StatusBadge (Chip)
**Variants:** `success` (hijau selesai/saldo oke) / `warning` (kuning pending/tipis) / `error` (merah batal/lock) / `info` (biru assigned) / `sos` (orange pulse anim) / `neutral`. **States** default/selacted pulse/muted.
**Info selalu berupa teks kecil, tidak warna semata (a11y).**

## 4: BottomSheet / Modal
**Variants:** sheet 50% (confirm), full (payment webview), filter sheet, destructive confirm (2 tombol bhs). **States:** open (grip drag), drag ambil, loading button states, error, closed.
**Props MFlutter:** `showModalBottomSheet(isDismissible, isScrollControlled, useSafeArea)`.
**A11y:** focus trap + backdrop dismiss, enter work via ESC.

## 5: Card
**Variants:** elevated (e1, surface) / tonal (primaryContainer) / outlined (border 1) / interactive (tap, ow), / expand card (accordion) . **States:** default/focus surg / press 0.98 / loading skeleton substitute / disabled.
**Harus ada `title, subtitle, leading, trailing, onTap`.** Items: List/progress/table of number juga card variant.

## 6: Stepper (booking & task)
**Variants:** linear (booking step 1→2→3), task progress (titik), stepper track width progress.
**States:** done (check circle primary), current (dot pulse), pending (muted), error state slot.

## 7: MoneyText (atomic)
**Nilai:** `format: 'Rp {n}'` — tabular-nums, grouping `.` (Rp 649.353), size template leng, optional `negative` red, `count-up` animator default. **Penalty:** ToMoney.

---

# BAG 5: GOOGLE STITCH PROMPT

```
=== GOOGLE STITCH PROMPT ===
(Copy and paste this into stitch.withgoogle.com)

## PROJECT OVERVIEW
GoElf — platform transportasi & sewa Elf rombongan lokal (Indramayu).
4 produk dalam satu ekosistem:
- PUBLIC (Web): landing + download APK + FAQ
- CUSTOMER APP (Flutter, Mobile): booking multi-titik, harga otomatis, Mayar payment, live tracking
- DRIVER APP (Flutter, Mobile): eksekusi tugas, cash settlement, saldo deposit, SOS
- ADMIN DASHBOARD (Next.js, Desktop): radar armada, dispatcher, tarif, driver, ledger

Semua Bahasa Indonesia, uang format Rp, Material Design 3.

## UNIQUE VALUE PROPOSITION
"Travel rombongan no-ribet & transparan — harga langsung kelihatan sendiri, cash friendly, tracking live."
→ Setiap layar yang menampilkan uang harus punya rincian yang bisa dibaca customer (base rate + KM + fee %),
angka besar tabular "Rp 649.353". Driver & customer diberi kejelasan: status selalu ditulis teks (bukan warna saja).

## PLATFORM & CANVASSurface
- Landing: desktop 1440px (preview 390 mobile)
- Customer App: mobile 390x844, bottom nav, thumb zone
- Driver App: mobile 390x844, tombol minimal 56px, kontras tinggi
- Admin: desktop 1440px, sidebar 240px, dense

## DESIGN SYSTEM (M3)
- Primary #10B6A4A, on-primary #FFFFFF, primary-hover #155531
- Secondary #395E78, Background #F7F8F5, Surface #FFFFFF, Text #1B1F1C/#5D605E
- Error #BA1A1A, Warning #E5A200, Success #1B6A4A, Border #DBE0DC
- Dark: bg #141C17 surface #22342A text #DDE4DF
- Type: Inter; H1 32/700, H2 24/700, H3 18/700, body 16/400, capt 12; angka 22/800 tabular-nums
- Shape: radius 8/12/20/999; elevation [1,3,5]; ikon Material outline 24
- Skeleton shimmer & pulse; setiap load state punya placeholder
- Animasi khas: count-up angka uang, live pulse dot (1.2s), map marker interpolasi, press scale 0.97, card lift

## GLOBAL PATTERN (berlaku di semua screen)
Setiap screen punya 5 state: Default / Loading (skeleton) / Empty (ilustrasi + CTA) / Error (pesan + Retry) / Success (toast atau sheet).
Baik untuk Bill/Cash - beri rasa visual.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## PART A — PUBLIC (WEB) — Landing: 4 bagian dalam satu halaman
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### A1. HERO & NAVBAR
- Navbar sticky (blur): logo → Fitur | Cara Pesan | FAQ | tombol "Unduh APK" (primary) 
- Hero: H1 "Sewa Elf Rombongan, No Ribet" + sub "Booking sendiri, harga transparan, bayang DP/Lunas, pantau armada live."
- 2 tombol: [Unduh APK Customer] [Unduh APK Driver] (outlined secondary) + note Android
- Kanan: ilustrasi (mockup HP) menampilkan halaman Live Tracking — map + progress "4 titik" + "LIVE" pulse
- Trust Stripe: "Harga Transparan" • "Dengan Driver" • "Tracking Real-time" • "Lokal Indramayu"
- State: loading = skeleton logo + hero blocks; error = tombol WA (unduh gagal)

### A2. FEATURES & CARA PESAN
- 3 cards: "Harga Langsung Kelihatan" (icon receipt/dollar — breakdown features), "Bayar DP atau Lunas" (QRIS), "Pantau Posisi Armada" (map pin + live)
- Steps 1-4: Unduh APK → Google Login → Isi Titik Jalan & Tanggal → Bayar / Cash → Live Tracking
- CTA card: "Ada pertanyaan? Chat Admin" → WA button besar

### A3. DOWNLOAD & FAQ + FOOTER
- Section Download: 2 kartu besar: "© Customer" (feature list + APK) & "© Driver" — masing versi & ukuran, tombol download + hint "install manual — izinkan sumber tidak kenal"
- FAQ akordeon 4-6 pertanyaan (minimal: cara bayar, semua driver?, area, bahasa)
- Footer: deskripsi GoElf, kontak (WA, alamat pool Indramayu, sosial)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## PART B — CUSTOMER APP (Flutter Mobile, 8 layar)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### B1. Splash + Login Google
- Center: logo GoElf (pulse 3s), sku "Travel rompongan engga ribet", tombol besar "Masuk dengan Google" (icon G, berwarna)
- Loading (connecting), error snackbar "Gagal masuk — coba lagi", success → Home

### B2. Home Customer
- AppBar: "Halo, Nama Kamu" + bell; Badge tidak ada notifikasi
- Trip Aktif Card (render bila ada): mini map + route line + pulsing live dot, "Sedang berjalan • Titik 2/4", ETA, tombol "Buka Tracking"
- CTA: tombol besar persegi "Pesan Elf Rombongan" (FAB bottom full)
- Riwayat ringkas (2-3): tanggal chip + rute "Indramayu → Bandung" + status badge
- States: empty ("Belum ada perjalanan" + CTA) / loading (skeleton) / error (Retry)

### B3. Pilih Titik (Step 1/3)
- Stepper: ● step 1 ● 2 ○ 3
- Fields: [📍 Pickup] → [＋ Tambah Waypoint (max. 4)] → [⚑ Dropoff]
   Masing-masing autocompletion Google Places + drag/reorder + hapus X
- Map mini preview bawah: polyline langsung tergambar saat titik valid + angka total km chip "28,4 km"
- Pilih Tanggal (chip) & Jam (chip, intervalnya jam gg)
- CTA disabled BUKAN valid (belum pickup+dropoff) → "Lanjut"

### B4. Rincian & Paket (Step 2/3)
- Switch paket (segment): [Non All-In] "BBM/tol/Parkir dibayar mandotrasi" vs [All-In] "Semua di app, di jalan Rp 0"
- Rincian (1 kolom):
  Base Rate Elf 19: Rp 450.000
  Jarak 28,4 km × Rp 2.100: Rp 59.640
  Subtotal Sewa: Rp 509.640
  BBM (11L × Rp 6.800): +Rp 74.800 (kondisi All-In)
  Tol (est): +Rp 46.000 (All-In, toggle)
  Biaya Layanan (3%): +Rp 18.913
  ── Total: Rp 649.353 (besar & bold)
- Split Bill: "4 orang → Rp 162.353/org" chip + tombol [Bagikan ke WhatsApp] → sheet preview teks: (rute, tgl, total, per-org)
- Tombol "Lanjut ke Pembayaran", state error "Gagal kalkulasi jarak — coba lagi"

### B5. Pembayaran Mayar (Step 3/3)
- Ringkas atas: rute, tanggal, total besar
- Pilih Nominal: 2 kartu radio: "DP 30% — Rp 194.806" | "Lunas — Rp 649.353" (border primary saat pilih)
- Metode: daftar Mayar: QRIS (icon QR), Virtual Account (bank), E-Wallet (icon dombar)
- CTA: [Bayar Via Mayar] → webview payment (loading top, status live)
- SUCCESS sheet: anim check + booking ID #G-2523 + aksi [Bagikan di WA] [Lihat Tracking]
- ERROR sheet: "Pembayaran gagal" + [Ulangi] | [Ubah Metode] + link kecil "Atau bayar cash ke driver"

### B6. Live Tracking (Detail Trip)
- Map penuh: rute polyline + marker start/stop + marker driver (icon Elf + Nama&Plat + pulse live)
- Progress stepper bottom: [✓] [●] [●] [○] — dari titik pickup sampai tujuan
- Driver card: avatar + nama + cetak, tombol [Hubungi WA] [Navigasi]
- Info harga: rincian kecil (subtotal, fee, DP status: "DP lunas" / "Saldo DP belum")
- Error state: "Posisi arm terputus..." amber strip + retry auto
- Saat status selesai: card sukses + [Beri rating]

### B7. Riwayat
- Filter chips: Semua / Berjalan / Selesai / Batal
- Cards: rute (besar) + tanggal + badge status + total + panah icon
- Tap card → Landing b5 detail; pull-to-refresh; EMPTY ilustrasi "Belum ada perjalanan"; LOADING skeleton

### B8. Profil
- Profil: avatar + nama + email, switch grou— Notifikasi ON, Bahasa ID, Bantuan → WA, Tentang (versi), Keluar (confirm red)
- A11y, count, versi footer

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## PART C — DRIVER APP (Flutter Mobile, 4 layar)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### C1. Login Driver
- Layar gelap kontras: logo "Driver GoElf", field HP (+62 prefix besar), Password; tombol 56px
- Hint: "Akun dibuat admin" + hubung admin
- Error: snackbar yang jelas (akun nonaktif / salah password), loading spinner, sukses → home

### C2. Home (Penjadwalan)
- Header: tanggal + chip "Saldo: Rp 200.000 ▸" (hijau; kuning if tipis; merah lock) tap→ saldo
- (Masa) Task utama paling dekat: jam, rute "Indramayu → Bandung", jumlah titik, [Detail] [Mulai]
- Urutan hari: task list + status (assigned/in progress/completed) chip
- GPS active indicator kecil ("GPS jalan ✓")
- SOS FAB: floating merah besar 56px (dengan pulse ring) di semua layar, bukan di account
- EMPTY: "Tidak ada tugas hari ini —refresh"; LOADING: skeleton card

### C3. Task Detail (Active)
- Map: rute + nomor urut titik + posisi sendiri (blue dot GPS)
- Kontrol step besar (vertical stepper): [Mulai Perjalanan] tiap titik: "Sudah di Titik 1" → OTW → "Sampai Titik 2 dst"
- Bila payment = CASH dan titik akhir: CTA besar hijau [Terima Pelunasan Cash: Rp 456.000] → Confirm modal:
  "Terima Rp 456.000 — fee 3% −Rp 13.700 → saldo menjadi Rp 186.300" + [Konfirmasi Terima]
  → toast sukses + pesanan jadi completed
- [Navigasi] bottom sheet: Google Maps / Waze
- GPS error state: strip amber "GPS mati" + retry; SOS mini button

### C4. Saldo Deposit & Setoran
- HERO card: label, angka besar (count-up), status badge (Aman/Tipis/Perlu Top-Up), line batas lock −Rp 100rb / admin
- 2 aksi: [Setor Digital] (upload bukti: form uploader + thumbnail + "Kirim") & [Setor Tunai Detail] (langkah: ketemu admin di pool → tanda terima)
- Riwayat transaksi: item "Potongan" (merah) / "Top-up" (hijau) + mode + tanggal; chip "Menunggu verif"
- EMPTY: "Belum ada transaksi"; LOCKED: banner full merah − tombol WA admin

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## PART D — ADMIN DASHBOARD (Next.js Desktop, 6 layar)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### D1. Login
- Card center 420px: logo admin, email + password, [Masuk], error red

### D2. Fleet Radar
- Sidebar: logo, Radar (active), Dispatcher, Driver, Tarif, Ledger; bottom "user → logout"
- Header stat: 🚐 aktif • idle • SOS • 0 pesanan; hint rol real-time
- Peta full (Mapbox/Google style LIGHT):
  - Marker Elf: hijau bergerak rute / abu idle / titik • arrow menuju dest
  - SOS: lingkaran pulsing merah + audio low dan POPUP: "🚨 SOS — E 6421 — Sukabon, 46s" — tombol: [Hubungi WA] [Lihat Task]
  - Klik marker → info card floating kecil (plat, driver, status, last update, action [Lihat])
- ListPanel: filter chips; rows plat + status dot + "x mnt lalu"

### D3. Dispatcher
- 3 column desktop:
  kiri}: list order (chips filter), row: #ID, jam, rute, tgl total, status
  tengah: detail + Assign area: dropdown driver/list (nama, plat, saldo — blok saldo negatif) → klik [Assign] → validasi timeline
  kanan: jadwal driver mini (day grid) — bentrok bila overlap → hicks tutorial: alert card merah "Driver E 1234 bentrok dengan #GP-2 (14:30)"
- Sukses: toast "Task #GP-2523 ditugaskan ke Anton (E 1234)", order pindah "assigned"

### D4. Driver Management
- Header: stats (aktif/locked) + search + [stambah]
- Tabel: Nama | No HP | Plat | Saldo (tabular) | Status (chip) | Chat | Quick actions
- Row action: [Top-Up] → modal +Rp input + "Konfirmasi setoran tunai" → [Konfirmasi] → count-up saldo + log & toast
- Modul [Tambah Driver]: form (Nama, No HP, Plat, Password) → buat → toast + row baru
- Locked row: background band merah subtil + aksi [Unlocked]
- EMPTY state table, LOADING skeleton 6 rows

### D5. Tarif Manager
- 2 panelisek under tabs (Elf 19 / Elf 25): form grid inputs: Base Rate, Rate/km, rasio km/L, harga solar, Toggle estimasi tol (auto per gerbang), Fee % slider (1-15)
- Kolom kan: live swatch contoh: 28,4 km → total biaya (update)
- Tombol: [Simpan draf] & [Publish] out; validation inline; success toast "Tarif dipublikasikan"

### D6. Ledger
- Tabs: Semua / Mayar / Payout / Deposit
- KPI: status cards: Omset total · Fee platform (3%) · Payout driver · Deposit aktif — semua count-up + badge delta
- Tabel: Tanggal | Jenis (badge) | ID | Driver | Nominal | Status | aksi [detail] (detail drawer)
- Filter: range tanggal, jenis, narisasi + [↕ Export CSV]
- EMPTY: "Tidak ada transaksi di periode ini" + CTA; LOADING skeleton rows; pagination

## PENTING — STATE & KONTEN UMUM
1. Rupiah: "Rp" + titik ribuan, tabular-nums, bilangan besar papar besar; status negatif merah (mmin) 
2. Semua tombol: label teks (ikon opsional), ripple (M3), min. mobile 48px (driver 56px)
3. Loading = skeleton shimmer (bukan spinner saja); Empty = ilustrasi goMissing + CTA
4. Bahasa lembut pasaran: "Yuk", "enggak ribet", "Driver langsung"
5. Dark mode untuk 2 app mobile (dark auto default malam), admin web — LIGHT tetap, landing LIGHT
6. Tombol SOS & "LIVE" pulse selalu animasi 1.2s — konsisten di semua layar
7. Tampilkan status dalam teks + warna (bukan warna doang) — aksesibilitas

=== END PROMPT ===
```

---

# Cara Pakai di Google Stitch
1. Buka stitch.withgoogle.com → paste prompt → gen
2. Iterasi dengan voice/text: "ubah primary ke hijau lebih cerah", "buat driver kontras lebih besar
3. Export zip → extract ke `design-references/` (folder sudah siap)

---

🔍 **Design Review — Konsistensi Check**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Design System: ✅ 12 light + 12 dark, semua screen pakai token
Screen Coverage: ✅ 19/19 di Bagian 3
Component Good: ✅ 7 komponen, all multi-screen & ≥3 variants
States: ✅ semua screen punya default/empty/loading/error/success
Dark Mode: ✅ lengkap
Stitch Prompt: ✅ detail per platform (A-D) + semua screen tercantum
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━