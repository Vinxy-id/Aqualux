# AQUALUX Swimming Course

![Banner AQUALUX Swimming Course: halaman utama situs di browser dan di HP dengan judul "Dari Takut Air Menjadi Percaya Diri Berenang"](docs/readme/banner.png)

Landing page untuk AQUALUX Swimming Course, kursus renang privat (1-on-1) dan reguler (3–4 anak) di Kota Malang. Calon peserta bisa melihat program, harga, dan lokasi kolam, lalu melanjutkan ke admin lewat WhatsApp. Alamat situs: [aqualux.my.id](https://aqualux.my.id/).

## Tampilan

### Program dan paket harga

![Dua jendela browser: bagian program latihan menurut usia dan persiapan tes TNI/Polri, serta daftar empat paket harga reguler dan privat](docs/readme/program-dan-harga.png)

### Di layar HP

![Empat layar HP: program kursus, paket harga, lokasi kolam Hotel Ubud Malang, dan halaman bio link](docs/readme/tampilan-hp.png)

## Isi situs

- **Program**: latihan menurut usia (anak mulai 5 tahun, pelajar, dewasa) dan persiapan tes TNI/Polri serta kedinasan.
- **Paket harga**: kelas reguler dan privat, masing-masing 4x atau 8x pertemuan.
- **Lokasi**: tiga kolam hotel di Malang lengkap dengan harga tiket masuk, jam sesi, dan peta Google Maps yang baru dimuat saat bagiannya hampir terlihat.
- **Kontak WhatsApp**: tombol membuka pilihan dua admin, lalu WhatsApp dengan pesan yang sudah terisi.
- **Keunggulan, testimoni, dan FAQ**.
- **Halaman bio link** di `/links` (juga `/link`, `/bio`, atau `#links`) untuk tautan profil media sosial.

## Teknologi

| Bagian | Yang dipakai |
| :--- | :--- |
| Antarmuka | React 19, TypeScript |
| Build | Vite 6 |
| Gaya | Tailwind CSS 4 |
| Animasi dan ikon | Framer Motion, Lucide, Heroicons |
| Tes dan audit | Playwright, Lighthouse |
| Hosting | Konfigurasi Vercel (`vercel.json`) dan Vercel Speed Insights |

Situs ini tidak memakai backend. Harga, lokasi, program, testimoni, dan FAQ tersimpan di `src/data/aqualuxData.ts`.

## Menjalankan

Butuh Node.js dan npm.

```bash
npm install
npm run dev
```

Buka <http://localhost:5173>.

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Cek tipe lalu build ke `dist/` |
| `npm run preview` | Melihat hasil build |
| `npm run test:e2e` | Tes Playwright di folder `tests/` |

## Struktur

```
src/components/   bagian halaman dan modal
src/context/      data dan status yang dipakai bersama
src/data/         isi situs: harga, lokasi, program, FAQ
src/utils/        tautan WhatsApp, animasi, pemeriksaan URL
public/           logo, foto, brosur, video, dan berkas SEO
docs/             PRD dan spesifikasi teknis
scripts/readme/   pembuat gambar README
tests/            tes Playwright
```

## Memperbarui gambar README

```bash
node scripts/readme/render.mjs
```

Skrip ini menyalakan situs di port 4104, mengambil screenshot asli, lalu menulis ulang PNG di `docs/readme/`. Google Chrome harus terpasang, dan koneksi internet diperlukan untuk memuat Google Fonts. Tata letak gambar ada di `scripts/readme/templates.mjs`.

## Dokumen

- [PRD landing page](docs/PRD_AQUALUX_Landing_Page.md)
- [Arsitektur dan tech stack](TECH_STACK_ARCHITECTURE_AQUALUX.md)
- [Spesifikasi migrasi Netlify dan SEO](docs/Technical_Spec_Migrasi_Netlify_dan_SEO.md)
