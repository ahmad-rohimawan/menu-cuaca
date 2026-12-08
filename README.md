# menu-cuaca

Aplikasi web statis menu **Kedai Kopi Senja** yang menampilkan **3 rekomendasi menu berdasarkan cuaca**.
Semua menu dan harga adalah **data dummy**.

## Cara kerja

1. Browser meminta izin lokasi.
2. Cuaca terkini diambil dari [Open-Meteo](https://open-meteo.com/) (gratis, tanpa API key).
3. Kode cuaca WMO + suhu diklasifikasikan menjadi salah satu kondisi:
   `panas`, `cerah`, `berawan`, `hujan`, `badai`, `sejuk` (lihat `public/js/cuaca.js`).
   - Hujan/gerimis (kode 51-67, 80-82) → `hujan`; petir (95-99) → `badai`
   - Suhu < 24°C (tanpa hujan) → `sejuk`
   - Cerah (kode 0-2) dan suhu ≥ 30°C → `panas`, selain itu `cerah`
   - Mendung/kabut → `berawan`
4. Setiap item menu punya skor 0-5 per kondisi (`public/js/menu-data.js`).
   Rekomendasi = **2 minuman + 1 makanan** dengan skor tertinggi (`public/js/rekomendasi.js`).
   Jika skor sama, item yang lebih dulu di daftar menu yang dipilih.

Jika izin lokasi ditolak atau layanan cuaca gagal, pengguna bisa memilih kondisi cuaca secara manual.

## Struktur

```
public/index.html          Halaman utama
public/css/style.css       Tampilan (gaya Apple, dominan space gray)
public/js/menu-data.js     Data menu dummy + skor per cuaca
public/js/cuaca.js         Klasifikasi cuaca + ambil data Open-Meteo
public/js/rekomendasi.js   Logika pemilihan 3 rekomendasi
public/js/app.js           Penghubung UI
tests/                     Unit test (node:test, tanpa dependensi)
wrangler.jsonc             Konfigurasi Cloudflare Workers (menyajikan folder public/)
```

## Menjalankan secara lokal

Tidak perlu build atau instalasi paket.

```bash
npm start            # = python3 -m http.server 8000, lalu buka http://localhost:8000
```

Membuka `public/index.html` langsung (file://) juga bisa, tetapi beberapa browser membatasi
izin lokasi di file://; pakai server lokal agar deteksi lokasi berjalan.

## Test

```bash
npm test
```

## Mengganti menu

Edit `public/js/menu-data.js`. Setiap item wajib punya `jenis` (`minuman`/`makanan`) dan skor 0-5
untuk keenam kondisi; test akan gagal jika ada yang kurang.

## Deploy (Cloudflare Workers)

Repo ini terhubung ke Cloudflare Workers Builds. Setiap push ke `main` memicu build otomatis
yang menyajikan folder `public/` (lihat `wrangler.jsonc`).

Pengaturan build di dashboard Cloudflare (Workers & Pages → `menu-cuaca` → Settings → Builds):

- Deploy command branch produksi (`main`): `npx wrangler deploy`
- Deploy command branch non-produksi: `npx wrangler preview` (butuh blok `previews` di `wrangler.jsonc`, sudah ada)

Jika deploy command produksi diisi `npx wrangler preview`, build bisa sukses tetapi
web utama tidak berubah karena yang dibuat hanya versi Preview.
