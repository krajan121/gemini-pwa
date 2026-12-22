# Gemini — PWA Launcher

PWA (Progressive Web App) sederhana yang bisa di-install di HP/komputer sebagai
pintasan untuk membuka [Gemini](https://gemini.google.com/?hl=id) dalam Bahasa
Indonesia. Layar pembukanya menampilkan tombol **Buka Gemini** yang menavigasi
ke `https://gemini.google.com/?hl=id` secara full-screen.

## Batasan — baca dulu

- **Ini bukan aplikasi resmi Google** dan bukan kloning Gemini. Isinya hanya
  layar pembuka (shell) + manifest + ikon + service worker.
- Gemini **tidak bisa ditanam (iframe)** di dalam halaman lain — situs Google
  memblokir embedding, dan Gemini mewajibkan **login akun Google**. Karena itu
  tombol "Buka Gemini" membuka situs aslinya; kamu login di sana seperti biasa.
- **Chat Gemini tidak bisa offline.** Service worker hanya meng-cache layar
  pembuka lokal supaya pintasannya tetap terbuka tanpa internet; untuk
  mengobrol dengan Gemini tetap butuh koneksi.
- Ikon bintang di sini gambar generik buatan sendiri, bukan logo resmi Google.

## Isi folder

```
gemini-pwa/
├── index.html                  # layar pembuka (terang/gelap ikut sistem)
├── manifest.webmanifest        # metadata PWA (standalone, ikon, warna tema)
├── sw.js                       # service worker: cache app shell saja
├── icons/
│   └── icons.b64.json          # ikon PNG sebagai teks base64 (repo ini
│                               # hanya berisi file teks)
├── scripts/build-icons.py      # decode base64 -> icons/*.png
└── .github/workflows/pages.yml # deploy otomatis ke GitHub Pages
```

Ikon PNG (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`) tidak
disimpan sebagai file biner di repo; workflow Pages men-decode-nya dari
`icons/icons.b64.json` sebelum deploy. Untuk menjalankan PWA secara lokal,
hasilkan dulu ikonnya:

```bash
python3 scripts/build-icons.py
```

Selain itu tidak ada build step — semua berkas statis, bisa langsung
di-hosting di mana saja yang mendukung HTTPS (syarat PWA).

## Deploy ke GitHub Pages

1. Buat repo baru di GitHub (mis. `gemini-pwa`), lalu push isi folder ini ke
   branch `main`:

   ```bash
   cd gemini-pwa
   git init -b main
   git add .
   git commit -m "PWA launcher Gemini"
   git remote add origin https://github.com/<username>/gemini-pwa.git
   git push -u origin main
   ```

2. Di repo GitHub, buka **Settings → Pages**, pada **Build and deployment →
   Source** pilih **GitHub Actions**.
3. Workflow `.github/workflows/pages.yml` akan berjalan otomatis setiap push ke
   `main` (atau jalankan manual dari tab **Actions → Deploy PWA ke GitHub
   Pages → Run workflow**).
4. Setelah selesai, PWA tersedia di
   `https://<username>.github.io/gemini-pwa/`.

> Catatan: GitHub Pages untuk repo **privat** membutuhkan paket berbayar
> (GitHub Pro/Team). Repo publik bisa memakai Pages gratis.

## Install PWA di perangkat

- **Android (Chrome):** buka URL Pages-nya → menu ⋮ → **Install app** /
  **Tambahkan ke layar utama**. Ikon Gemini muncul di home screen dan membuka
  layar pembuka full-screen tanpa bilah alamat.
- **Komputer (Chrome/Edge):** buka URL-nya → ikon install di ujung kanan bilah
  alamat → **Install**.
- **iPhone/iPad (Safari):** buka URL-nya → tombol Share → **Add to Home
  Screen**. (iOS tidak menampilkan prompt install otomatis.)

Setelah ter-install, ketuk ikonnya lalu tekan **Buka Gemini** — kamu diarahkan
ke gemini.google.com dan login dengan akun Google-mu bila belum masuk.
