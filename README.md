# Website X PPLG 2 — SMK Pasundan Majalaya

Website statis (HTML + CSS + JS biasa, tanpa framework, tanpa database)
untuk profil kelas X PPLG 2. Empat halaman: Profil, Galeri, Struktur
Organisasi, dan Jadwal Pelajaran.

## Isi folder

```
mading-kelas/
├── README.md
└── public/          ← semua isi folder ini yang di-deploy
    ├── index.html    (Profil Kelas)
    ├── galeri.html   (Galeri Foto)
    ├── struktur.html (Struktur Organisasi)
    ├── jadwal.html   (Jadwal Pelajaran)
    ├── css/style.css
    ├── js/script.js
    └── img/          (logo + foto placeholder)
```

Tidak ada proses build. Tidak ada `npm install`. Tidak ada environment
variable. Tinggal upload folder `public` apa adanya.

## Cara deploy ke Vercel (paling gampang, lewat browser saja)

1. Buka [vercel.com](https://vercel.com) dan daftar/login (bisa pakai akun
   GitHub, Google, atau email).
2. Di dashboard, klik **Add New** → **Project**.
3. Kalau diminta import dari Git dan belum punya repository, pilih opsi
   upload folder secara langsung (drag-and-drop), lalu seret folder
   `mading-kelas` (atau isi folder `public` saja) ke area upload.
4. Saat diminta **Root Directory**, arahkan ke folder `public`.
5. Kosongkan/biarkan default bagian **Build Command** dan
   **Output Directory** — situs ini statis, tidak perlu proses build
   apa-apa.
6. Klik **Deploy**. Tunggu beberapa detik, Vercel akan kasih link
   `https://nama-project.vercel.app` yang bisa langsung dibuka dan
   dibagikan.

### Alternatif: lewat GitHub (kalau nanti mau update rutin)

1. Buat repository baru di GitHub, upload semua isi folder ini
   (termasuk folder `public`).
2. Di Vercel, klik **Add New** → **Project** → **Import Git Repository**,
   pilih repository tadi.
3. Set **Root Directory** ke `public`, biarkan Build Command &amp;
   Output Directory kosong/default.
4. Klik **Deploy**. Setiap kali ada perubahan yang di-push ke GitHub,
   Vercel otomatis deploy ulang.

## Alternatif hosting lain (kalau tidak pakai Vercel)

Karena situs ini murni statis, semua layanan berikut juga bisa dipakai
dengan cara yang sama (upload folder `public`, tanpa build command):

- **Netlify** — drag-and-drop folder `public` di
  [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages** — upload isi folder `public` ke branch `gh-pages`
  atau atur di Settings → Pages pada repository.
- **Cloudflare Pages** — sama seperti Vercel, arahkan Root Directory
  ke `public`.

## Cara edit konten nanti

Semua halaman adalah file `.html` biasa, bisa dibuka pakai text editor
apa saja (Notepad, VS Code, dll):

- **Ganti foto galeri**: simpan foto asli ke `public/img/`, lalu di
  `galeri.html` ganti nilai `src="img/placeholder-XX.svg"` jadi nama
  file foto yang baru.
- **Ganti logo**: ganti file `public/img/logo-sekolah.svg` dengan logo
  resmi (bisa format `.svg` atau `.png`), lalu sesuaikan nama file di
  atribut `src` pada tiap halaman kalau nama filenya beda.
- **Isi jam pelajaran**: buka `jadwal.html`, tambahkan jam di dalam
  `<li>` masing-masing mata pelajaran.
- **Ganti visi &amp; misi resmi**: buka `index.html`, cari bagian
  "Visi & misi kelas" dan timpa teksnya.

Setelah ubah file, upload ulang / push ke GitHub — Vercel akan
otomatis update tampilan yang online.
