# PRD.md - Product Requirement Document: GoElf Platform

## 1. Executive Summary & Product Vision

### 1.1 Executive Summary
**GoElf** adalah platform digital terintegrasi yang dirancang khusus untuk memodernisasi operasional bisnis travel dan sewa armada Elf lokal (berbasis di Indramayu, Jawa Barat). Platform ini menghubungkan pemesan rombongan (*Customer*), pengemudi travel (*Driver*), dan pengelola/pemilik armada (*Admin/Owner*) dalam satu ekosistem real-time yang efisien, transparan, dan andal di lapangan.

### 1.2 Problem Statement
* **Ketidakpastian Tarif & Biaya Operasional:** Pemesanan travel Elf konvensional sering mengalami tawar-menawar yang tidak terstandarisasi serta estimasi BBM/Tol yang tidak akurat.
* **Tracking Lokasi Manual:** Pelanggan dan pengelola harus terus-menerus melakukan panggilan telepon/WhatsApp untuk mengecek posisi penjemputan armada.
* **Risiko Pengoperasian Tanpa Driver:** Sewa armada Elf tanpa driver (lepas kunci) memiliki risiko tinggi kerusakan mesin (*wear & tear*), kesalahan pengoperasian, hingga penggelapan armada.
* **Disiplin Setoran & Potongan Fee:** Pengelolaan komisi/fee platform dari transaksi pelunasan *cash* di lapangan sering kali sulit dikontrol dan memicu penunggakan oleh driver.

### 1.3 Product Vision & Core Value Proposition
GoElf hadir dengan visi menjadi standar baru platform transportasi travel Elf daerah yang adil, aman, dan transparan:
1. **100% Wajib + Driver:** Menjamin keselamatan armada dan operasional profesional.
2. **Kalkulasi Jarak & Tarif Otomatis:** Perhitungan *Base Rate* + Jarak KM (Google Maps Distance Matrix API) untuk semua paket.
3. **Fleksibilitas Paket (Non All-In vs All-In):** Memberikan kebebasan bagi pelanggan sesuai anggaran operasional.
4. **Sistem Deposit & Kontrol Driver:** Mekanisme saldo kredit driver yang fleksibel (dapat disetor via Transfer/QRIS maupun Cash Fisik Direct ke Admin/Owner) untuk memastikan hak *Platform Fee* terkelola dengan aman.
5. **Modal Rp 0 & High Efficiency Tech Stack:** Menggunakan Google Sign-In, Supabase Free Tier, Mayar.id, dan Flutter Native APK.

---

## 2. User Roles & Persona Specifications

### 2.1 Customer (Pemesan / Rombongan)
* **Deskripsi:** Masyarakat umum, pengurus rombongan wisata, panitia acara keluarga/nikahan yang membutuhkan moda transportasi Elf.
* **Kebutuhan Utama:** Kemudahan pemesanan multi-titik, transparansi rincian biaya, fitur kalkulator patungan (*Split Bill*), *live tracking* posisi armada, opsi pembayaran fleksibel (DP/Lunas), dan kemudahan unduh file `.apk` langsung via Web Landing Page.
* **Autentikasi:** **Google Sign-In (OAuth 2.0)** - 1-Click Login via Flutter Native.

### 2.2 Driver (Pengemudi Armada Elf)
* **Deskripsi:** Pengemudi armada travel Elf lokal yang bertugas mengeksekusi penjemputan dan pengantaran penumpang di lapangan.
* **Kebutuhan Utama:** Antarmuka aplikasi yang simpel dan kontras, navigasi rute penjemputan, *background GPS tracking* yang stabil tanpa terputus, tombol pelunasan *cash*, tombol *SOS Emergency*, serta visibilitas Saldo Deposit.
* **Autentikasi:** **Nomor HP + Password** - Akun dibuatkan langsung oleh Admin via Dashboard (Tanpa OTP SMS berbayar).

### 2.3 Admin / Platform Owner
* **Deskripsi:** Pemilik bisnis/operasional travel (Bapak & Dev) yang mengelola penugasan armada, pemantauan radar *real-time*, pengaturan tarif, dan verifikasi keuangan.
* **Kebutuhan Utama:** Radar peta armada interaktif, *Quick Account Creation* driver, pengelolaan jadwal/order, penyesuaian *Platform Fee*, serta *One-Click Cash Settlement Approval*.
* **Autentikasi:** **Email + Password** - Terdaftar langsung di Supabase Auth dengan hak akses `role = 'admin'`.

---

## 3. Tech Stack, Architecture & Monorepo Structure

### 3.1 Technology Stack Matrix

| Komponen | Teknologi / Library | Alasan Pemilihan & Catatan Integrasi |
| :--- | :--- | :--- |
| **Mobile Apps** | **Flutter (Dart)** | Native Build Android (`.apk`). Mendukung *Persistent Background Location Service* tanpa terpengaruh pembekuan browser PWA. |
| **Web & Dashboard** | **Next.js (TypeScript)** + Tailwind CSS | Public Landing Page (Download APK) & Admin Dashboard interaktif (Peta Radar, Ledger, Form Modal). |
| **Backend & DB** | **Supabase** (PostgreSQL + PostGIS) | Mengelola Auth, Database Relasional, PostGIS (kueri geospasial/jarak), Realtime Channels, dan File Storage (APK Hosting). |
| **Payment Gateway** | **Mayar.id** | Integrasi QRIS, Virtual Account, E-Wallet dengan dukungan pembayaran DP dan Pelunasan. |
| **Maps & Routing** | Google Maps API / Mapbox SDK | Autocomplete lokasi (*Places*), kalkulasi rute (*Distance Matrix*), dan render peta interaktif. |
| **Testing & Automation**| **Maestro UI** via ADB (MuMuPlayer) | E2E Testing otomatis untuk Flutter App di emulator Android. |

### 3.2 Monorepo Directory Architecture
```text
goelf-platform/                 <-- Root Monorepo
├── .maestro/                   <-- E2E Testing Flow Scripts (.yaml)
├── docs/
│   ├── PLANNING.md             <-- Planning Specifications
│   └── PRD.md                  <-- Product Requirement Document
├── supabase/
│   ├── migrations/             <-- PostGIS & DB Schema Migrations
│   └── seed.sql                <-- Initial Seed Data
├── apps/
│   ├── admin-dashboard/        <-- Next.js (TypeScript) Project (Landing Page '/' & Admin '/admin')
│   ├── customer-app/           <-- Flutter (Dart) Customer Application
│   └── driver-app/             <-- Flutter (Dart) Driver Application
└── README.md
```

---

## 4. Service Packages & Dynamic Pricing Engine

Seluruh pemesanan armada GoElf **WAJIB MENGGUNAKAN DRIVER** (Tidak melayani Lepas Kunci).

### 4.1 Paket Non All-In (Mobil + Driver)
Customer menyewa armada beserta driver. Seluruh komponen operasional lapangan (BBM, Tol, Parkir, Uang Makan Driver) ditanggung dan dibayar sendiri oleh customer secara langsung di jalan.
* **Formula Perhitungan Aplikasi:**
  $$\text{Subtotal Sewa} = \text{Base Rate Armada} + (\text{Total Jarak KM PP} \times \text{Rate per KM})$$
* **Beban di Aplikasi:** Subtotal Sewa + Biaya Layanan Aplikasi.
* **Beban di Jalan (Mandiri/Cash):** BBM (Solar), Biaya Tol, Parkir & Retribusi, Uang Makan Driver.

### 4.2 Paket All-In / Terima Beres (Mobil + Driver + BBM + Tol)
Customer membayar seluruh estimasi biaya perjalanan sekaligus melalui aplikasi.
* **Formula Perhitungan Aplikasi:**
  $$\text{Subtotal Sewa} = \text{Base Rate} + (\text{Total Jarak KM PP} \times \text{Rate per KM}) + \text{Estimasi BBM} + \text{Estimasi Tol}$$
* **Rumus Estimasi BBM:**
  $$\text{Estimasi BBM} = \left( \frac{\text{Total Jarak KM PP}}{\text{Rasio KM/Liter Elf}} \right) \times \text{Harga Solar per Liter}$$
* **Toggle Biaya Tol:** Option switch (*ON/OFF*) pada antarmuka pemesanan untuk menambahkan estimasi biaya gerbang tol yang dilalui rute.
* **Beban di Jalan:** **Rp 0** *(Kecuali biaya tiket masuk lokasi wisata lokal atau parkir khusus)*.

---

## 5. Financial Business Model & Platform Fee Engine

### 5.1 Platform Fee Model
* **Skema:** **Persentase (%) dari Subtotal Sewa** dibebankan langsung kepada **Customer** di halaman *checkout* sebagai **Biaya Layanan Aplikasi**.
* **Formula Total Pembayaran Customer:**
  $$\text{Grand Total} = \text{Subtotal Sewa Operasional} + \text{Biaya Layanan Aplikasi (\% Platform Fee)}$$
* **Hak Driver:** Driver menerima **100% Subtotal Sewa Operasional** tanpa dipotong komisi oleh platform.

### 5.2 Financial Flow & Settlement Scenarios

#### A. Skenario Pembayaran Online via Mayar.id (DP / Full Cashless)
1. Customer membayar DP (misal 30%) atau Lunas via Mayar.id. Uang masuk ke akun/rekening platform GoElf.
2. Sisa pelunasan (jika DP) dilunasi via Mayar.id sebelum/saat perjalanan dimulai.
3. Setelah perjalanan selesai (*Status: Completed*), Admin melakukan **Manual Payout** mentransfer Subtotal Sewa murni ke rekening Driver.
4. *Platform Fee* mengendap otomatis di rekening platform sebagai profit bersih Admin/Dev.

#### B. Skenario Pelunasan CASH ke Driver & Sistem Deposit
1. Customer memilih pelunasan secara CASH kepada Driver di lapangan saat penjemputan/pengantaran.
2. Driver menerima uang CASH utuh (Subtotal Sewa + Platform Fee).
3. Driver menekan tombol **"Terima Pelunasan Cash"** pada Driver App.
4. System Supabase secara otomatis memotong **Saldo Deposit / Kredit Driver** sebesar nominal *Platform Fee*.
5. **Mekanisme Kontrol & Blokir Otomatis:**
   * Jika Saldo Deposit Driver bernilai positif, sisa saldo berkurang.
   * Jika Saldo Deposit Driver minus melebihi batas toleransi (misal: `-Rp 100.000`), akun driver **otomatis terkunci** dari penerimaan pesanan baru hingga dilakukan setoran *fee*.

#### C. Alur Setor Fee Driver (2 Jalur Fleksibel)
1. **Jalur Digital / Transfer:** Driver melakukan transfer bank/QRIS ke platform $\rightarrow$ *Upload* bukti transfer via Driver App $\rightarrow$ Admin melakukan verifikasi & *approval* di Admin Dashboard.
2. **Jalur Cash Fisik / Titip Direct (Kearifan Lokal):** Driver menyerahkan uang cash fisik secara langsung kepada Bapak/Admin di pool/garasi $\rightarrow$ Admin melakukan **One-Click Reset / Top-Up Balance** pada menu *Driver Management* di Admin Dashboard.

---

## 6. Functional Requirements & Feature Specifications

### 6.1 Customer App (Flutter)
* **F01.1 - Autentikasi Google Sign-In:** Login 1-click menggunakan Google OAuth 2.0 tanpa pengiriman OTP.
* **F01.2 - Multi-Point Picker:** Pemilihan titik penjemputan (*Pickup*), titik perhentian (*Waypoints*), dan titik tujuan (*Dropoff*) menggunakan Google Places Autocomplete.
* **F01.3 - Dynamic Price Engine:** Kalkulasi estimasi jarak dan biaya paket (Non All-In vs All-In) secara *real-time*.
* **F01.4 - Kalkulator Patungan (Split Bill):** Menghitung porsi pembayaran per orang berdasarkan jumlah anggota rombongan dan tombol *Share Text Format* ke WhatsApp Group.
* **F01.5 - Payment Integration (Mayar.id):** Webview / SDK Checkout untuk DP dan Pelunasan via QRIS, Virtual Account, & E-Wallet.
* **F01.6 - Realtime Driver Tracking:** Menampilkan posisi kendaraan Elf di atas peta interaktif menggunakan koneksi Supabase Realtime Channel.

### 6.2 Driver App (Flutter)
* **F02.1 - Simple Credentials Auth:** Login menggunakan Nomor HP & Password (dibuatkan oleh Admin).
* **F02.2 - Order Management & Navigation:** Menerima penugasan order, melihat rute multi-titik, dan integrasi navigasi Google Maps / Waze.
* **F02.3 - Persistent Background Location Broadcaster:** Pengiriman koordinat GPS berkala ke Supabase Realtime Channel yang tetap berjalan meskipun layar HP mati atau aplikasi berada di *background*.
* **F02.4 - Cash Settlement Button:** Tombol konfirmasi penerimaan pelunasan *cash* dari penumpang yang memicu pemotongan Saldo Deposit.
* **F02.5 - Saldo Deposit & Settlement History:** Display status saldo kredit driver, riwayat pemotongan, dan opsi setor fee (Digital Upload / Status Setor Direct).
* **F02.6 - Emergency SOS Button:** Tombol darurat yang mengirimkan notifikasi prioritas tinggi dan penanda khusus langsung ke peta radar Admin Dashboard.

### 6.3 Next.js Web Platform (Landing Page & Admin Dashboard)
* **F03.0 - Public Landing Page & APK Download Center (`/` Route):**
  * Halaman beranda publik modern dan responsif untuk pengenalan layanan GoElf.
  * Tombol unduh file `.apk` langsung (*Direct Download*) untuk Customer App dan Driver App dari Supabase Storage (`app-releases` public bucket).
  * Tombol pintas konsultasi/pemesanan manual via WhatsApp Admin.
* **F03.1 - Interactive Fleet Radar (`/admin` Route):** Peta layar penuh yang menampilkan seluruh posisi armada Elf aktif, status perjalanan, serta *pop-up alert* jika tombol SOS diklik driver.
* **F03.2 - Dispatcher System:** Modul penugasan driver dan unit Elf ke pesanan masuk dengan proteksi validasi bentrok jadwal.
* **F03.3 - Dynamic Tariff Manager:** Panel kontrol untuk mengatur *Base Rate*, *Rate/KM*, Rasio Konsumsi BBM, Estimasi Tol, dan Persentase *Platform Fee*.
* **F03.4 - Driver Management & Quick Account Creation:** Form pendaftaran driver baru (Input Nama, No HP, Plat Nomor, Password) serta kontrol Saldo Deposit.
* **F03.5 - Cash Settlement & Direct Top-Up Approval:** Tombol *One-Click Approval* untuk mereset/menambah saldo deposit driver saat driver menyerahkan uang cash fisik direct ke Admin/Owner.
* **F03.6 - Ledger & Financial Reports:** Rekapitulasi transaksi Mayar.id, komisi platform, dan riwayat payout driver.

---

## 7. Database Schema & Data Models (Supabase / PostgreSQL)

```sql
-- Enable PostGIS Extension for Geospatial Queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. Profiles Table (Handles Users)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) UNIQUE,
    role VARCHAR(20) CHECK (role IN ('admin', 'customer', 'driver')) NOT NULL DEFAULT 'customer',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Drivers Table
CREATE TABLE drivers (
    id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    vehicle_plate VARCHAR(15) NOT NULL,
    vehicle_type VARCHAR(50) DEFAULT 'Elf Long 19 Seat',
    deposit_balance DECIMAL(12, 2) DEFAULT 0.00,
    is_active BOOLEAN DEFAULT TRUE,
    current_lat DOUBLE PRECISION,
    current_lng DOUBLE PRECISION,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Bookings Table
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES profiles(id) ON DELETE RESTRICT,
    driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
    package_type VARCHAR(20) CHECK (package_type IN ('non_all_in', 'all_in')) NOT NULL,
    pickup_location JSONB NOT NULL,
    waypoints JSONB DEFAULT '[]'::jsonb,
    dropoff_location JSONB NOT NULL,
    total_distance_km DECIMAL(8, 2) NOT NULL,
    subtotal_amount DECIMAL(12, 2) NOT NULL,
    app_fee_amount DECIMAL(12, 2) NOT NULL,
    grand_total DECIMAL(12, 2) NOT NULL,
    dp_amount DECIMAL(12, 2) DEFAULT 0.00,
    remaining_balance DECIMAL(12, 2) NOT NULL,
    payment_method VARCHAR(20) CHECK (payment_method IN ('mayar', 'cash')) NOT NULL,
    status VARCHAR(20) CHECK (status IN ('pending', 'assigned', 'in_progress', 'completed', 'cancelled')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Driver Deposits Log Table
CREATE TABLE driver_deposits_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    driver_id UUID REFERENCES drivers(id) ON DELETE CASCADE,
    amount DECIMAL(12, 2) NOT NULL,
    type VARCHAR(20) CHECK (type IN ('deduction', 'topup')) NOT NULL,
    payment_mode VARCHAR(20) CHECK (payment_mode IN ('digital', 'cash_direct')) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## 8. Non-Functional Requirements & Security Guidelines

### 8.1 Performance & Reliability
* **GPS Tracking Latency:** Pembaruan posisi GPS driver ke Supabase Realtime Channel harus memiliki *latency* < 2 detik.
* **App Startup Time:** Application cold-start pada Flutter App < 3 detik di perangkat Android *mid-range*.
* **Background Process Stability:** Background Location Broadcaster pada Driver App wajib mengimplementasikan *Android Foreground Service* dengan notifikasi persisten agar tidak dibekukan oleh OS.
* **Public File Distribution:** APK di-host pada Supabase Public Bucket dengan CDN default untuk kecepatan unduh maksimal di HP customer.

### 8.2 Security & Data Protection
* **Row Level Security (RLS):** Seluruh tabel pada Supabase wajib dilindungi dengan kebijakan RLS.
  * Customer hanya dapat membaca data reservasi miliknya sendiri.
  * Driver hanya dapat memperbarui posisi GPS dan membaca reservasi yang ditugaskan kepadanya.
  * Admin memiliki akses *Read/Write* penuh ke seluruh tabel.
* **Route Protection Next.js:** Route `/admin/*` dilindungi Middleware Next.js yang mengecek token Auth Supabase dan peran `role = 'admin'`. Route publik `/` dapat diakses bebas.
* **API Key Protection:** Google Maps API Key dibatasi menggunakan *HTTP Referrer Restriction* (untuk Next.js) dan *SHA-1 Fingerprint Restriction* (untuk Flutter Android).

---
