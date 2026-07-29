# Website X PPLG 2 — SMK Pasundan Majalaya

Website statis (HTML, CSS, dan JavaScript tanpa framework maupun database)
untuk profil kelas X PPLG 2.

## Struktur Folder

```text
.
├── README.md
├── index.html
├── galeri.html
├── struktur.html
├── jadwal.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    └── ...
```

## Menjalankan Project

Karena ini website statis, tidak perlu:

- `npm install`
- Build
- Database
- Environment Variable

Cukup buka `index.html` di browser, atau upload seluruh isi project ke hosting.

---

## Deploy ke Vercel

1. Buka https://vercel.com lalu login.
2. Klik **Add New** → **Project**.
3. Upload folder project ini atau import dari GitHub.
4. Biarkan **Root Directory** di default (`/`).
5. Biarkan **Build Command** dan **Output Directory** kosong/default.
6. Klik **Deploy**.

Setelah selesai, Vercel akan memberikan URL seperti:

```text
https://nama-project.vercel.app
```

---

## Deploy lewat GitHub

1. Buat repository baru di GitHub.
2. Upload seluruh isi project ini.
3. Import repository tersebut di Vercel.
4. Biarkan semua pengaturan default.
5. Klik **Deploy**.

Setiap perubahan yang di-push ke GitHub akan otomatis di-deploy ulang oleh Vercel.

---

## Hosting Alternatif

Karena website ini sepenuhnya statis, bisa juga di-host di:

- **Netlify**
- **GitHub Pages**
- **Cloudflare Pages**
- Hosting biasa (cPanel, DirectAdmin, dll.)

Cukup upload seluruh isi project ke folder publik (`public_html`, `www`, atau root website sesuai hosting).

---

## Mengedit Konten

Semua halaman berupa file HTML biasa dan dapat diedit menggunakan editor apa pun.

### Mengganti Foto Galeri

1. Simpan foto ke folder `img/`.
2. Buka `galeri.html`.
3. Ubah atribut:

```html
src="img/placeholder-01.svg"
```

menjadi nama file yang diinginkan.

### Mengganti Logo

1. Simpan logo baru ke folder `img/`.
2. Jika nama file berbeda, ubah atribut `src` pada semua halaman.

### Mengubah Jadwal Pelajaran

Buka `jadwal.html`, lalu edit isi daftar mata pelajaran dan jamnya.

### Mengubah Profil, Visi, dan Misi

Buka `index.html`, kemudian ubah isi teks sesuai kebutuhan.

---

## Lisensi

Project ini dibuat untuk kebutuhan Website Kelas X PPLG 2 SMK Pasundan Majalaya.