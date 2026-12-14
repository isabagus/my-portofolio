# Content Needed Before Publishing

Seluruh konten portofolio berada di satu file: [`js/data.js`](js/data.js).
Ganti setiap `TODO:` berikut sebelum dipublikasikan:

## 1. Profil & Kontak (`window.PORTFOLIO_DATA.profile`)

- [x] `name` — Isa Bagus Prakoso
- [ ] `availability` — Bulan mulai magang, durasi, sistem kerja (onsite/remote), dan lokasi
- [ ] `email` — Email aktif
- [ ] `githubUrl` — Tautan GitHub
- [ ] `linkedinUrl` — Tautan LinkedIn
- [ ] `cvUrl` — Simpan file PDF di `assets/documents/cv.pdf`, lalu isi `'./assets/documents/cv.pdf'`

## 2. Screenshot Project (`window.PORTFOLIO_DATA.projects`)

Untuk menampilkan pratinjau di bagian Project, simpan screenshot berformat **JPEG/PNG** (tanpa `.webp`) di `assets/images/projects/`, lalu isi properti `screenshot` pada project terkait:

```js
screenshot: {
  src: './assets/images/projects/e-report.png', // atau .jpg / .jpeg
  alt: {
    id: 'Tampilan aplikasi E-Report pada desktop dan ponsel',
    en: 'E-Report application interface on desktop and mobile',
  },
},
```

- [ ] `e-report`: tambah `screenshot` (teranonimkan) & `links` jika tersedia
- [ ] `mini-erp`: tambah `screenshot` (teranonimkan) & `links` jika tersedia
- [ ] `pakan-pintar-qurban`: tambah `screenshot` & `links.demo` / `links.repo` jika tersedia
- [ ] `mini-home-server`: tambah `screenshot` topologi/server aman jika ingin ditampilkan

## 3. Link Google Drive PDF & Tahun Sertifikat (`window.PORTFOLIO_DATA.certificates`)

Seluruh sertifikat menggunakan format **PDF yang disimpan di Google Drive**. Isi `pdfDriveUrl` dengan tautan Google Drive yang sudah diset akses lihatnya (*Anyone with the link - Viewer*):

```js
pdfDriveUrl: 'https://drive.google.com/file/d/.../view',
```

- [x] `huawei`: `pdfDriveUrl` sudah terisi, tinggal isi `year` aktual
- [ ] `finalis-prototype`: isi `verificationUrl` dan `pdfDriveUrl` piagam jika ada
