# PRD — GoElf Platform

Product Requirement Document v1.0 — bersumber dari `.agents/DESIGN.md` (19 screens, Material You)
UVP: **"Travel rombongan no-ribet & transparan — harga otomatis, cash-friendly, tracking live"**

---

## BAGIAN 1: Visi & Tujuan

### Visi Produk
Menjadi standar baru layanan travel & sewa Elf rombongan di daerah (mulai Indramayu): pemesanan mandiri via aplikasi dengan harga otomatis & transparan (base rate + per KM), pembayaran fleksibel (DP/Lunas online via Mayar atau cash di lapangan ke driver), pelacakan armada real-time, dan mekanisme saldo deposit driver yang menjaga hak fee platform tanpa ribet.

### Tujuan Utama
1. **Booking mandiri < 5 menit** — indikator: waktu rata-rata selesaikan alur booking
2. **Transparansi harga** — indikator: 100% booking menampilkan rincian (base rate, KM, fee) sebelum bayar
3. **Pelunasan cash aman** — indikator: 0% fee hilang; akun driver otomatis terkunci bila saldo ≤ -Rp 100.000
4. **Tracking real-time** — indikator: update posisi GPS < 2 detik
5. **Adopsi lokal** — indikator: 25+ driver aktif, 200 booking/bulan di bulan ke-6

### Value Proposition
- **Harga langsung kelihatan:** kalkulasi otomatis base + per-KM + estimasi BBM/tol + fee %, tanpa tawar-menawar
- **Cash-friendly:** pelunasan bisa cash ke driver dengan sistem deposit (setor via transfer/QRIS atau titip langsung ke admin)
- **Rasa aman:** tracking armada live + tombol SOS yang langsung muncul di radar admin

### Analisis Kompetitor
| Kompetitor | Fitur Utama | Kelebihan | Kekurangan | Peluang |
|------------|-------------|-----------|------------|---------|
| TRACtoGo (Astra) | Rental mobil/bus nasional | Brand besar, armada luas, 24/7 CS | Proses berat, UI korporat, harga tertutup | Fokus lokal + harga terbuka + cash |
| Matic | Travel marketplace door-to-door | Simpel, berbasis WhatsApp, payment terverifikasi | Fokus kursi travel bukan sewa rombongan | Paket rombongan (Elf) layanan penuh |
| SEVA/SEVENRENT | Fleet Mgmt B2B | Dashboard armada + GPS | Tanpa sisi customer/driver app | Marketplace langsung ke end-user |

### Success Metrics
| Tujuan | KPI | Target | Cara Ukur |
|--------|-----|--------|-----------|
| Booking efisien | Waktu selesaikan booking | < 5 menit | Analytics alur booking |
| Transparansi | % booking dengan rincian dilihat | 100% | Log event quote view |
| Cash aman | Driver minus ≤ -100rb terkunci | 100% | Cek `drivers.deposit_balance` |
| Tracking live | Latensi posisi GPS | < 2 detik | Supabase realtime metrics |
| Adopsi | Driver aktif / booking bulanan | 25 driver / 200 booking | Dashboard admin |

---

## BAGIAN 2: User Persona

### Persona 1: Mbak Sari (Panitia Rombongan)
- **Usia/Pekerjaan:** 32, sekretaris koperasi / panitia acara keluarga
- **Level Teknis:** Menengah (WhatsApp & Google)
- **Tujuan:** Pesan 1-2 Elf untuk rombongan (nikahan/wisata) tanpa ribet nelepon admin, dengan kepastian biaya dan patungan.
- **Pain Points:** Tawar-menawar harga, titip penjemputan harus telepon, takut biaya tersembunyi.
- **Motivasi:** Kepastian harga + pembagian biaya per orang + tahu posisi kendaraan.

**User Journey: Sari**
| Stage | Action | Touchpoints | Emotions | Pain Points |
|-------|--------|-------------|----------|-------------|
| 1. Discover | Download APK dari web | Landing (01) | 😐 | Bingung install APK |
| 2. Login | Google Sign-In | Splash (02) | 😊 | - |
| 3. Booking | Titik + tanggal, pilih paket | Picker (04), Quote (05) | 🙌 Harga langsung kelihatan | Bingung All-In vs Non-All-In |
| 4. Bayar | DP 30% QRIS | Checkout (06) | 😊 | - |
| 5. Tracking | Pantau Elf tiba tujuan | Tracking (07) | 😊 | Sinyal sempat putus |

### Persona 2: Pak Erik (Driver Elf)
- **Usia/Pekerjaan:** 40, pengemudi Elf 19 seat
- **Level Teknis:** Menengah
- **Tujuan:** Terima tugas tanpa jurnal manual, tahu saldo, dan setor fee mudah ada bukti.
- **Pain Points:** Setoran manual tanpa bukti, telepon admin bolas posisi, takut salah setor.
- **Motivasi:** Jadwal pasti + penghasilan tercatat.

**User Journey: Erik**
| Stage | Action | Touchpoints | Emotions | Pain Points |
|-------|--------|-------------|----------|-------------|
| 1. Login | HP + password dari admin | Login Driver (10) | 😐 Lupa password |
| 2. Cek task | Lihat jadwal + saldo | Home (11) | 😊 | - |
| 3. Eksekusi | Navigasi per titik | Task Detail (12) | 😐 Sinyal di medan |
| 4. Cash | Terima pelunasan → potong fee | Confirm modal (12) | 😊 | - |
| 5. Setor | Upload bukti/uang ke admin | Saldo (13) | 😐 Menunggu verifikasi admin |

### Persona 3: Pak B (Pemilik Pool)
- **Usia/Pekerjaan:** 54, pemilik pool Elf 10 unit
- **Level Teknis:** Menengah
- **Tujuan:** Lihat semua armada sekilas, setor cepat, kontrol fee tanpa buku besar.
- **Pain Points:** Telepon tiap driver buat cek posisi, setoran manual rawan salah catat, takut driver curang dengan cash.
- **Motivasi:** Kontrol penuh + laporan otomatis.

**User Journey: Pak B** — Login Admin (14) → Radar armada+SOS (15) → Assign (16) → Top-up 1-klik (17) → Rekap ledger (19).

---

## BAGIAN 3: User Stories (14)

### Modul 1: Autentikasi & Profil

#### US-01: Login Google Customer — **High** — Screen [02]
Sebagai customer, saya ingin login dengan Google 1-tap, agar bisa langsung booking tanpa registrasi.

**AC:**
- [ ] OAuth Google berhasil; profil `role=customer` di-`upsert` saat pertama kali
- [ ] Gagal (offline) → snackbar + retry
- [ ] Session persist antar buka aplikasi

#### US-02: Login Driver (HP+Password) — **High** — Screen [10]
Sebagai driver, saya ingin masuk pakai nomor HP + password yang dibuat admin, tanpa OTP.

**AC:**
- [ ] Validasi via Supabase Auth
- [ ] Password salah → pesan "akun tidak ditemukan / salah"
- [ ] Akun nonaktif → "hubungi admin"
- [ ] Sukses → Home Driver

#### US-03: Login Admin — **High** — Screen [14]
Sebagai owner, saya ingin login email+password role admin, agar akses penuh dashboard.

**AC:**
- [ ] Hanya role admin tembus `/admin/*` (guard middleware)
- [ ] Session 24 jam, auto-logout
- [ ] Gagal login → pesan error jelas

#### US-04: Profil Customer — **Mid** — Screen [09]
Sebagai customer, saya ingin melihat & mengatur profil (notifikasi, bahasa, keluar).

**AC:**
- [ ] Avatar/nama dari Google tampil
- [ ] Logout → konfirmasi → splash
- [ ] Bantuan → buka WA admin

### Modul 2: Booking & Pembayaran

#### US-05: Multi-Point Picker — **High** — Screen [04]
Sebagai customer, saya ingin input pickup, waypoint (max 4), dan dropoff dengan autocomplete, agar rute akurat.

**AC:**
- [ ] Autocomplete Google Places untuk semua titik
- [ ] Waypoint reorder + hapus
- [ ] Map preview menggambar polyline saat ≥2 titik valid
- [ ] Total KM tampil live

#### US-06: Rincian Harga Otomatis — **High** — Screen [05]
Sebagai customer, saya ingin melihat breakdown base+KM+BBM/tol+fee %, agar yakin tidak ada biaya sembunyi.

**AC:**
- [ ] Breakdown lengkap per komponen
- [ ] Toggle paket mengubah rincian live
- [ ] Grand Total = subtotal + fee %, tampil besar
- [ ] Gagal hitung jarak → tombol "Hitung Ulang"

#### US-07: Split Bill Share WA — **Mid** — Screen [05]
Sebagai customer, saya ingin menghitung patungan per orang dan share teks ke WA.

**AC:**
- [ ] Input jumlah orang → Rp/org terhitung
- [ ] Share → teks lengkap (rute, tanggal, total, per-org)
- [ ] Teks dapat diedit di WhatsApp

#### US-08: Bayar DP/Lunas via Mayar — **High** — Screen [06]
Sebagai customer, saya ingin bayar DP 30% atau lunas (QRIS/VA/E-Wallet).

**AC:**
- [ ] Pilihan DP & Lunas tersedia
- [ ] Webview Mayar + feedback status
- [ ] Sukses → sheet konfirmasi + ID booking + share
- [ ] Gagal → retry / ubah metode / opsi cash

#### US-09: Opsi Cash di Lapangan — **High** — Screen [06]
Sebagai customer, saya ingin memilih bayar tunai ke driver.

**AC:**
- [ ] Booking `payment_method=cash` tanpa biaya gateway
- [ ] Info "bayar ke driver di awal perjalanan" tampil jelas

### Modul 3: Tracking & Riwayat

#### US-10: Live Tracking — **High** — Screen [07]
Sebagai customer, saya ingin melihat posisi Elf realtime, agar tidak menelpon admin.

**AC:**
- [ ] Marker driver via Realtime < 2 detik
- [ ] Progress titik ter-update
- [ ] ETA tampil
- [ ] Sinyal putus > 5 menit → warning amber

#### US-11: Riwayat Pesanan — **Mid** — Screen [08]
Sebagai customer, saya ingin daftar riwayat + filter status.

**AC:**
- [ ] List + chip filter (semua/aktif/selesai/batal)
- [ ] Detail riwayat = screen tracking readonly
- [ ] Loading skeleton & empty state

### Modul 4: Driver — Operasional

#### US-12: Terima Cash & Potong Saldo — **High** — Screen [12]
Sebagai driver, saya ingin konfirmasi "Terima Pelunasan Cash", agar uang penumpang diterima utuh dan fee tercatat.

**AC:**
- [ ] Modal berisi hitung: terima – fee → saldo baru
- [ ] Catat deduction ke `driver_deposits_log`
- [ ] Booking → status `completed`
- [ ] Saldo ≤ -100rb → lock order baru otomatis

#### US-13: Saldo & Setoran — **High** — Screen [13]
Sebagai driver, saya ingin lihat saldo + upload bukti setor.

**AC:**
- [ ] Saldo besar + status chip (aman/tipis/terkunci)
- [ ] Upload bukti → chip "Menunggu Verifikasi"
- [ ] Riwayat transaksi + filter tipe

#### US-14: SOS Emergency — **High** — Screen [11]/[12]
Sebagai driver, saya ingin satu tombol darurat yang langsung ke admin.

**AC:**
- [ ] FAB SOS selalu tampil (semua layar driver)
- [ ] Event SOS realtime → popup merah di radar admin + tombol WA
- [ ] Cooldown 5 detik anti-dobel-tap

### Modul 5: Admin

#### US-15: Radar Armada — **High** — Screen [15]
Sebagai owner, saya ingin petanya semua unit + status live.

**AC:**
- [ ] Marker unit + filter status + panel list
- [ ] Klik marker → info card + [Lihat]
- [ ] SOS → popup + action WA / lihat task

#### US-16: Dispatcher (Assign) — **High** — Screen [16]
Sebagai admin, saya ingin tugaskan pesanan ke driver tervalidasi.

**AC:**
- [ ] Pilih driver (tampil saldo & status)
- [ ] Bentrok jadwal terdeteksi → alert + saran
- [ ] Sukses → status `assigned`

#### US-17: Quick Create Driver & Top-Up — **High** — Screen [17]
Sebagai admin, saya ingin buat akun driver & top-up saldo one-click.

**AC:**
- [ ] Form create (Nama, No HP, Plat, Password)
- [ ] Top-up direct terdestag log; saldo minus → badge locked + unlock

#### US-18: Tarif Manager — **Mid** — Screen [18]
Sebagai admin, saya ingin ubah base rate, rate/km, fee %, harga solar.

**AC:**
- [ ] Live preview kalkulasi contoh
- [ ] Publish → tarif baru berlaku booking baru
- [ ] Validasi input > 0

#### US-19: Ledger Keuangan — **Mid** — Screen [19]
Sebagai admin, saya ingin rekap omset/fee/payout + export.

**AC:**
- [ ] KPI cards + tabel filter rentang
- [ ] Export CSV bekerja
- [ ] Empty state ada

*(Total 19 stories)*

---

## BAGIAN 4: Functional Requirements (18 FR)

### Modul Autentikasi
**FR-01: Google Sign-In** — **Must Have** — **M**
- Input: OAuth Google token
- Proses: verif token, upsert `profiles`
- Output: session JWT
- Aturan: role default `customer`

**FR-02: Login HP+Password (Driver)** — **Must Have** — **M**
- Input: HP + password
- Proses: verifikasi cred, role driver
- Output: session JWT
- Aturan: lock bila nonaktif

**FR-03: Login Admin (Email+Pass)** — **Must Have** — **S**
- Input: email + password
- Proses: cek role `admin`
- Output: session + redirect radar
- Aturan: guard middleware `/admin/*`

### Modul Booking
**FR-04: Multi-Point Picker** — **Must Have** — **L**
- Input: pickup, waypoints (max 4), dropoff (Google Places)
- Proses: autocomplete + simpan JSONB
- Output: rute + total KM
- Aturan: wajib pickup & dropoff valid

**FR-05: Kalkulasi Jarak Otomatis** — **Must Have** — **L**
- Input: koordinat titik
- Proses: Google Distance Matrix per segmen, sum
- Output: `total_distance_km`
- Aturan: max 25 titik (1 pickup + 4 way + drop) ; cache 24 jam

**FR-06: Dynamic Price Engine** — **Must Have** — **L**
- Input: km, paket, tarif config
- Proses: base + (km × rate) + estimasi BBM/tol + fee %
- Output: subtotal, fee, grand total
- Aturan: fee % dari config, BBM hanya All-In

**FR-07: Save Booking** — **Must Have** — **M**
- Input: seluruh payload booking
- Proses: insert `bookings` status pending
- Output: booking ID
- Aturan: RLS customer-own

**FR-08: Checkout Mayar DP/Lunas** — **Must Have** — **L**
- Input: booking ID + jumlah
- Proses: create transaction Mayar, webview
- Output: status payment paid / dp_paid
- At urean: DP min 30%

**FR-09: Opsi Cash** — **Must Have** — **M**
- Input: booking `payment_method=cash`
- Output: DP 0, menunggu lunas di jalan

**FR-10: Split Bill & Share WA** — **Could Have** — **S**
- Input: jumlah orang
- Output: per-org + teks WA
- Aturan: rounding pembulatan, sisanya di orang ke-1

### Modul Tracking & Real-time
**FR-11: Broadcast Lokasi GPS** — **Must Have** — **XL**
- Input: koordinat GPS foreground service
- Proses: kirim ke `drivers.current_lat/lng` realtime
- Output: update < 2 detik
- Aturan: Android foreground service + minimal interval 5s

**FR-12: Live Tracking Customer** — **Must Have** — **L**
- Input: booking aktif
- Output: map marker + progress stepper
- Aturan: subscribe hanya booking owner

**FR-13: SOS Event** — **Must Have** — **M**
- Input: tombol SOS (cooldown 5s)
- Output: event realtime `sos=true` + popup radar
- Aturan: auto-reset setelah admin ack/alarm 30 menit

### Driver Ops
**FR-14: Task Assignment & Status Stepper** — **Must Have** — **L**
- Input: admin assign → driver
- Output: task diklik dengan status step per titik
- Aturan: validasi bentrok

**FR-15: Confirm Cash Settlement** — **Must Have** — **L**
- Input: booking id + confirm
- Proses: deduction fee → `driver_deposits_log`, booking completed
- Output: saldo update
- Aturan: lock bila ≤ -100rb; transaksi atomic (RPC)

**FR-16: Deposit & Notify top-up** — **Must Have** — **L**
- Input: upload bukti / topup admin
- Output: log + saldo count-up
- Aturan: topup hanya oleh admin (RLS deny driver)

### Admin Tools
**FR-17: Fleet Radar + Dispatcher** — **Must Have** — **L**
- Input: list armada + assign task
- Output: map live + assignment validated
- Aturan: SRP by admin role

**FR-18: Tarif Config & Ledger** — **Should Have** — **L**
- Input: config tarif / transaksi filter
- Output: publish to config / KPI + CSV
- Aturan: tarif baru hanya untuk booking setelah publish

---

## BAGIAN 5: Non-Functional Requirements

### Performa
- Cold start Flutter < 3 detik (mid-range Android)
- Update posisi GPS < 2 detik (SLA realtime)
- API response < 500ms (p95)
- Landing page LCP < 2,5s

### Keamanan
- RLS aktif di semua tabel (customer own, driver only assigned, admin full)
- Google Maps API key: restriction referrer + SHA-1
- Supabase JWT expiry 24 jam
- Upload bukti: validate MIME + size limit (5MB), virus-light (scan optional)

### Skalabilitas
- Target awal 50 armada / 500 booking bulan pertama → 10.000 booking/bulan
- PostGIS untuk kueri geospasial; indeks `bookings(status,created_at)`
- Realtime broadcast dibatasi per-channel (filter) untuk hemat ressource

### Usability
- Bahasa Indonesia, tone hangat
- Driver: UI kontras tinggi, tombol min 56px, ideal untuk outdoor & tangan besar
- Dark mode (mobile) otomatis malam
- Skeleton loading di semua state loading

---

## BAGIAN 6: Integration Points

| Service | Purpose | Auth | Data Flow | SLA / Limit |
|---------|---------|------|-----------|-------------|
| Supabase | Auth, DB (Postgres+PostGIS), Realtime, Storage | Service role key (server) + anon key | Client → Supabase → client (realtime channel) | 99.9% ; Free tier 2 project |
| Google Places + Distance Matrix | Autocomplete lintang & jarak | API key (restricted web/SHA-1) | Client Places → server Distance Matrix → total KM | 40.000 hit/bulan free, cache 24h |
| Google Sign-In | OAuth customer | OAuth 2.0 client (Web/Android) | Flutter → Google → session | - |
| Mayar.id | Payment QRIS/VA/E-Wallet | API token secret | Webhook → server → booking status | SLA gateway + webhook retry 3× |
| WhatsApp (link) | Bantuan / share / dispatch | wa.me link (tanpa API) | Link build → buka WA | N/A |

### Dependencies / Fallback
- **Sync:** Realtime channel (GPS, booking status, SOS); webhook async untuk Mayar
- **Fallback Maps:** bila Distance Matrix gagal → hitung manual gLatLng harversine + estimasi 1,4× jarak
- **Fallback Mayar:** tombol "bayar cash" tersedia (no gateway)
- **Caching:** quote 24 jam cache per rute (key hash koordinat)

---

## BAGIAN 7: Compliance & Data Privacy

### Regulasi
- UU PDP Nomor 27 Tahun 2022 (Indonesia)
- Perlindungan Data Pribadi anak: tidak ada target di bawah 16 (tanpa syarat khusus, minimal umur validasi opsional)

### Klasifikasi Data
| Data | Kategori | Storage | Retention |
|------|----------|---------|-----------|
| Nama, email, HP, avatar | PII | DB encrypted at rest | Selama akun aktif; 30 hari setelah hapus |
| Lokasi GPS driver | Sensitif lokasi | `drivers.current_lat/lng` | 30 hari (log), history lokasi dihapus |
| Data pembayaran | PII finansial | Hanya status + nominal; tidak simpan nomor kartu/VA | 5 tahun (perpajakan) |
| Password | Sensitive | Hashed (bcrypt/generated) | Tidak pernah plaintext |
| Log aksi | Non-PII | Log server | 90 hari |

### Alur Hapus Data
1. User minta hapus (Profil → Hapus Akun) → konfirmasi → soft delete (anonimisasi PII)
2. Hard delete setelah 30 hari
3. Admin dapat hapus data driver nonaktif (setelah payout selesai)

### Consent
- Terms + Privacy Notice ditampilkan di splash login pertama
- Consent lokasi: izin sistem (Android) + penjelasan di Driver App
- Opt-out: user dapat logout & hapus akun kapan pun; driver bisa berhenti broadcast GPS dalam app (pause tracking)

---

## BAGIAN 8: Out of Scope & Dependensi

### Out of Scope (v2)
- Pilih armada banyak tipe (HiAce, bus besar) — v1 hanya Elf
- Multi-kota/marketplace (v2+)
- Ulasan & rating dengan media foto
- Asuransi perjalanan terintegrasi
- In-app Chat (tetap WA)
- Notifikasi push terkelola penuh (FCM) — v1 pakai realtime + snackbar
- PWA landing penuh (admin login wajib server-side)

### Dependensi
- Flutter (SDK) untuk 2 app; Next.js 14+ untuk web
- Supabase (free tier) dengan PostGIS, Realtime, Storage
- Google Maps SDK/API (Places, Distance Matrix), gated API key
- Mayar.id sandbox dulu — produksi butuh approval
- Android: foreground service permission, notification channel

### Asumsi
- Driver punya HP Android dengan koneksi data aktif
- Call: customer dominan Android download APK direct
- Harga solar & toll estimasi bisa di-update admin; toleransi perbedaan ±10%
- Transaksi Mayar: jumlah final dari webhook dipakai sebagai acuan (byPIO)
- Admin (Bapak/Dev) tersedia untuk verifikasi setoran harian (jam pool)

## Referensi Desain (design-references/)

Artefak ekspor Google Stitch — screen PNG + HTML implementasi untuk acuan implementasi.

| Screen (DESIGN.md BAG 3) | Folder ekspor | Catatan |
|--------------------------|---------------|---------|
| 01 Landing | `design-references/landing/goelf_landing_page_typography_refined/` | + logo `goelf_transportation_logo/` |
| 02 Splash/Login | `design-references/app-customer/splash_login/` | |
| 03 Home | `design-references/app-customer/home_customer/` | |
| 04 Picker | `design-references/app-customer/pilih_titik_1_3/` | |
| 05 Quote | `design-references/app-customer/rincian_paket_2_3/` | |
| 06 Checkout Mayar | `design-references/app-customer/pembayaran_3_3/` | |
| 07 Live Tracking | `design-references/app-customer/live_tracking/` | + mockup live tracking di `landing/` |
| 08 Riwayat | `design-references/app-customer/riwayat_perjalanan/` | |
| 09 Profil | `design-references/app-customer/profil_saya/` | |
| 10 Login Driver | `design-references/app-driver/c1._login_driver_light_mode/` | duplikat ekspor juga ada di `app-customer/` (misal-letak) |
| 11 Home Driver | `design-references/app-driver/c2._home_penjadwalan/` | duplikat di `app-customer/` |
| 12 Task Detail | `design-references/app-driver/c3._task_detail_active/` | duplikat di `app-customer/` |
| 13 Saldo | `design-references/app-driver/c4._saldo_deposit_setoran/` | duplikat di `app-customer/` |
| (Ekstra) Riwayat tugas driver | `design-references/app-driver/riwayat_tugas_driver/` | |
| 14 Login Admin | `design-references/admin/goelf_admin_login_with_logo/` | |
| 15 Fleet Radar | `design-references/admin/goelf_admin_fleet_radar/` | |
| 16 Dispatcher | `design-references/admin/goelf_admin_dispatcher/` | |
| 17 Driver Mgmt | `design-references/admin/goelf_admin_driver_management/` | |
| 18 Tarif Manager | `design-references/admin/goelf_admin_tarif_manager/` | |
| 19 Ledger | `design-references/admin/goelf_admin_ledger/` | |
| Ringkasan per platform | `design-references/{landing,app-customer,app-driver,admin}/goelf_logistics/` & `goelf_travel_system/DESIGN.md` | Non-canon, acuan tambahan |

Setiap folder ekspor berisi `screen.png` (preview) + `code.html` (prototype HTML).

---

## Validasi Row — Dokumen
| Ceklist | Status |
|---------|--------|
| Visi & metrics terukur | ✅ |
| 3 persona + journey | ✅ |
| 14 user stories, priority + AC + screen ref | ✅ |
| 18 FR MoSCoW + effort (S/M/L/XL) | ✅ |
| NFR target angka | ✅ |
| 5 integrations + fallback | ✅ |
| Compliance UU PDP + retention | ✅ |
| Out of scope & dependensi | ✅ |
| Cross-ref DESIGN.md (19 screen) | ✅ |
| Referensi ekspor design-references/ | ✅ 19+ layar terpetakan |

---