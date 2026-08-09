# design-references/

Folder referensi desain GoElf — artefak ekspor dari Google Stitch + prompt regenerasi.

## Isi

| Path | Isi | Gunakan untuk |
|------|-----|---------------|
| `STITCH-PROMPT.txt` | Ekstrak `.agents/DESIGN.md` BAG 5 (PART A-D) | Copy-paste ulang ke Google Stitch |
| `landing/` | Ekspor Stitch: landing page (typography-refined) + logo | Web `/` (Next.js) |
| `app-customer/` | Ekspor app customer: splash/login, home, picker 1-3, rincian paket, pembayaran, live tracking, riwayat, profil + `DESIGN.md` | Flutter app customer |
| `app-driver/` | Ekspor app driver: login, home penjadwalan, task detail, saldo deposit, riwayat + `DESIGN.md` | Flutter app driver |
| `admin/` | Ekspor dashboard: login, fleet radar, dispatcher, driver mgmt, tarif, ledger + `DESIGN.md` | Next.js admin |
| `README.md` | Dokumen ini | - |

Setiap item Stitch berisi `screen.png` (preview) + `code.html` (implementasi HTML).

## Cara pakai / Sinkronisasi

1. Pengembangan visual dimulai dari folder ini — `screen.png` = target visual, `code.html` = implementasi
2. Prompt sumber kebenaran tetap `.agents/DESIGN.md` BAG 5
3. Setelah `DESIGN.md` berubah, regenerasi prompt: `sed -n '316,543p' .agents/DESIGN.md > design-references/STITCH-PROMPT.txt`
4. Nama folder sesuai nama screen di DESIGN.md BAG 3 (perhatikan ada beberapa yang tidak persis — improvisasi Stitch). Kalau mau konsisten 1:1, rename folder dengan ID resmi
5. Ekspor baru dari Stitch → taruh di subfolder platform-nya

## Catatan

- `app-customer/screen.png/` — file hasil ekspor root Stitch (1024px, di luar alur prompt). Hapus bila tak dipakai, atau pindahkan ke `assets/`
- `DESIGN.md` per platform = ringkasan desain dari Stitch (referensi tambahan, bukan canon)