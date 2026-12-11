# Content Needed Before Publishing

Seluruh konten portofolio berada di satu file: [`src/data/content.ts`](src/data/content.ts).
Ganti setiap `TODO:` berikut sebelum dipublikasikan:

## 1. Profil & Kontak (`portfolioContent.profile`)

- [ ] `name` — Nama lengkap Anda
- [ ] `availability` — Bulan mulai magang, durasi, sistem kerja (onsite/remote), dan lokasi
- [ ] `email` — Email aktif
- [ ] `githubUrl` — Tautan GitHub
- [ ] `linkedinUrl` — Tautan LinkedIn
- [ ] `cvUrl` — Simpan file PDF di `public/documents/cv.pdf`, lalu isi `'/documents/cv.pdf'`

## 2. Gambar & Link Project (`portfolioContent.projects`)

Untuk menampilkan gambar di bagian Project, simpan gambar berformat **JPEG/PNG** (bukan WebP) di `public/images/projects/` (atau `assets/images/projects/` pada versi native), lalu isi properti `image` pada project terkait:

```ts
image: {
  src: '/images/projects/e-report.png', // atau .jpg / .jpeg
  alt: {
    id: 'Tampilan aplikasi E-Report pada desktop dan ponsel',
    en: 'E-Report application interface on desktop and mobile',
  },
},
```

- [ ] `e-report`: tambah `image` (teranonimkan) & `links` jika tersedia
- [ ] `mini-erp`: tambah `image` (teranonimkan) & `links` jika tersedia
- [ ] `pakan-pintar-qurban`: tambah `image` & `links.demo` / `links.repo` jika tersedia
- [ ] `mini-home-server`: tambah `image` topologi/server aman & `commandSnippet` nyata jika ingin ditampilkan

## 3. Link Google Drive PDF & Tahun Sertifikat (`portfolioContent.certificates`)

Seluruh sertifikat menggunakan format **PDF yang disimpan di Google Drive** (tidak perlu menaruh file gambar/PDF lokal di repository). Isi `pdfDriveUrl` dengan tautan Google Drive yang sudah diset akses lihatnya (*Anyone with the link - Viewer*):

```ts
pdfDriveUrl: 'https://drive.google.com/file/d/.../view',
```

- [ ] `mtcna`: isi `year`, `verificationUrl`, dan `pdfDriveUrl` (link Google Drive PDF)
- [ ] `sap`: isi `year`, judul lengkap sertifikat, `verificationUrl`, dan `pdfDriveUrl`
- [ ] `huawei`: isi `year`, judul lengkap track sertifikat, `verificationUrl`, dan `pdfDriveUrl`
- [ ] `finalis-prototype`: isi `verificationUrl` dan `pdfDriveUrl` piagam jika ada
