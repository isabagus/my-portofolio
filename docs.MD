# Personal Portfolio Website
## Product Requirements & Technical Specification

**Project:** Personal Portfolio Website  
**Profile:** Software Engineering Student — Semester 5  
**Institution:** Universitas Pignatelli Triputra  
**Primary Goal:** Internship / Magang  
**Framework:** Next.js + TypeScript

---

# 1. Project Overview

## 1.1 Background

Website ini merupakan portofolio pribadi untuk memperkenalkan profil, kemampuan teknis, pengalaman, serta proyek yang pernah dikerjakan.

Website ditujukan untuk mendukung pencarian kesempatan internship di bidang:
- Software Engineering
- Backend Development
- Web Development
- Full-Stack Development
- IT Development

Portofolio harus merepresentasikan kemampuan mahasiswa secara realistis. Website tidak boleh memberikan kesan bahwa pemilik merupakan senior developer atau ahli di semua teknologi yang dicantumkan.

## 1.2 Objectives

1. Menampilkan identitas profesional.
2. Menjelaskan kemampuan teknis berdasarkan pengalaman nyata.
3. Menampilkan proyek beserta kontribusi pribadi.
4. Menunjukkan pemahaman proses pengembangan software.
5. Menampilkan pengalaman tambahan di bidang server, networking, dan infrastruktur.
6. Memudahkan recruiter mengakses CV, GitHub, LinkedIn, dan kontak.

## 1.3 Professional Positioning

**Software Engineering Student | Web Development | Backend & Systems Exploration**

Narasi profil awal:

> I am a Software Engineering student interested in developing useful software applications and solving practical problems through technology. I have experience working on academic and client-oriented projects, particularly in web application development, backend workflows, and database-driven systems. I also enjoy exploring infrastructure, networking, and application deployment.

Narasi tersebut merupakan draft dan boleh disesuaikan.

---

# 2. Website Structure

Website menggunakan pendekatan portfolio website dengan navigasi sederhana.

## Sitemap

- `/` — Homepage
- `/about` — About Me
- `/projects` — Project Portfolio
- `/projects/[slug]` — Project Detail
- `/contact` — Contact

Navigasi utama:
- Home
- About
- Projects
- Skills
- Experience
- Contact

Tidak perlu membuat halaman yang kosong hanya untuk memperbanyak jumlah halaman.

---

# 3. Homepage

Homepage merupakan halaman paling penting karena recruiter harus dapat memahami profil pemilik dalam waktu singkat.

## 3.1 Hero Section

Konten:
- Nama lengkap.
- Software Engineering Student.
- Universitas Pignatelli Triputra.
- Semester 5.
- Deskripsi singkat.
- Tombol View Projects.
- Tombol Download CV.
- Tautan GitHub dan LinkedIn.

Contoh headline:

**Building useful software, learning how systems work.**

Deskripsi:

> A Software Engineering student exploring software development through real-world projects, academic work, and technical experimentation.

## 3.2 About Preview

Berikan ringkasan mengenai:
- Latar belakang pendidikan.
- Ketertarikan pada pengembangan software.
- Pengalaman mengembangkan aplikasi.
- Ketertarikan tambahan pada server dan networking.

## 3.3 Featured Projects

Tampilkan empat proyek utama:

1. HRISPro-Payroll
2. Singapore Piaget Academy E-Report
3. Pakan Pintar Qurban
4. Supplier Tenongan

## 3.4 Skills Preview

Tampilkan kategori teknologi, bukan persentase kemampuan.

## 3.5 Contact CTA

Ajak recruiter menghubungi pemilik melalui email atau LinkedIn.

---

# 4. About Me

Bagian ini menjelaskan profil pemilik secara lebih lengkap.

Informasi yang dapat ditampilkan:

- Mahasiswa S1 Rekayasa Perangkat Lunak.
- Universitas Pignatelli Triputra.
- Semester 5.
- Latar belakang SMK Teknik Komputer dan Jaringan.
- Ketertarikan pada software development.
- Pengalaman proyek akademik dan proyek klien.
- Eksplorasi server, networking, dan deployment.

Hindari autobiografi panjang. Fokus pada latar belakang dan arah pengembangan kemampuan.

---

# 5. Technical Skills

Skill harus ditampilkan berdasarkan pengalaman yang dapat dipertanggungjawabkan.

## 5.1 Programming Languages

Teknologi yang dapat dipertimbangkan:

- PHP
- JavaScript
- TypeScript
- Dart

Hanya tampilkan teknologi yang masih dapat dijelaskan ketika wawancara.

## 5.2 Backend Development

- Laravel
- Next.js
- REST API
- Backend application development

## 5.3 Frontend Development

- HTML
- CSS
- JavaScript
- TypeScript
- Next.js

## 5.4 Mobile Development

- Flutter
- Dart

## 5.5 Database

- MySQL
- PostgreSQL
- Database design
- SQL

## 5.6 Development Tools

- Git
- GitHub
- VS Code
- Cursor AI
- Postman
- DBeaver
- HeidiSQL

## 5.7 Systems & Infrastructure Exploration

Bagian ini merupakan kemampuan pendukung:

- Linux
- Proxmox
- Docker
- Nginx
- pfSense
- Basic networking
- Virtualization
- Application deployment

## 5.8 Skill Level Representation

Jangan menggunakan progress bar, persentase, atau rating bintang.

Gunakan tiga klasifikasi:

**Used in Projects**

Teknologi yang sudah digunakan dalam pengerjaan proyek.

**Familiar With**

Teknologi yang pernah dipelajari atau dicoba, tetapi belum banyak digunakan dalam proyek.

**Currently Learning**

Teknologi yang sedang dipelajari.

Jangan memaksakan semua kategori harus terisi.

---

# 6. Project Portfolio

Bagian ini merupakan inti dari website.

Setiap proyek harus memiliki halaman detail dengan struktur yang konsisten:

1. Project Overview
2. Problem Background
3. Objectives
4. My Role & Contribution
5. Technology Stack
6. Features
7. Implementation
8. Challenges & Solutions
9. Results
10. Limitations & Future Improvements

Jangan hanya menampilkan screenshot dan daftar fitur. Jelaskan kontribusi pribadi secara spesifik.

## 6.1 HRISPro-Payroll

**Category:** Client Project

**Technology:**
- Laravel 13
- PHP
- MySQL
- Laravel Breeze
- Excel Import
- Dompdf

### Overview

Aplikasi HRIS dan payroll untuk membantu pengelolaan data karyawan, absensi, dan proses penggajian.

Sistem dikembangkan untuk kebutuhan bisnis yang memiliki beberapa brand dengan pengelolaan karyawan bersama.

### Features

- Employee Management
- Attendance Data Import
- Payroll Processing
- PDF Payslip Generation

### Technical Highlights

- Implementasi aplikasi menggunakan Laravel.
- Pengelolaan data menggunakan MySQL.
- Pengolahan data absensi dari Excel.
- Pembuatan slip gaji PDF menggunakan Dompdf.

### Content to Complete

- Kontribusi pribadi secara detail.
- Modul yang benar-benar dikerjakan.
- Tantangan implementasi.
- Status proyek terkini.
- Screenshot aplikasi yang sudah dianonimkan.

Jangan mempublikasikan data karyawan, informasi gaji, atau data internal klien.

## 6.2 Singapore Piaget Academy E-Report

**Category:** Client Project

**Technology:** Perlu dikonfirmasi berdasarkan implementasi aktual.

### Overview

Aplikasi web e-report untuk kebutuhan pelaporan akademik sekolah dengan cakupan Year 3–12 berdasarkan kurikulum Cambridge.

Sistem memperhatikan penggunaan desktop dan mobile serta memiliki tiga jenis file laporan.

### Scope

- Pengembangan sistem e-report.
- Pengelolaan kebutuhan laporan akademik.
- Dukungan tampilan desktop dan mobile.
- Pengembangan dan pemeliharaan aplikasi.

### My Contribution

Berdasarkan informasi awal, proyek dikerjakan secara mandiri dari pengembangan hingga tahap produksi dan pemeliharaan.

Detail kontribusi harus dijabarkan berdasarkan pekerjaan yang benar-benar dilakukan.

### Content to Complete

- Technology stack.
- Detail tiga jenis laporan.
- Status proyek terkini.
- Screenshot yang tidak menampilkan identitas atau data siswa.

## 6.3 Pakan Pintar Qurban

**Category:** Competition Prototype

**Context:** Lomba Prototype Pekan Insinyur Peternakan Fapet UGM 2026.

### Overview

Prototipe aplikasi web/PWA yang mengeksplorasi pemanfaatan teknologi untuk membantu peternak dalam penyusunan ransum pakan dan memperoleh informasi awal terkait kondisi ternak.

### Features & Concepts

- Rekomendasi ransum dengan acuan standar nutrisi NASEM/NRC.
- Eksplorasi optimasi ransum menggunakan bahan pakan lokal.
- Skrining awal gejala PMK berdasarkan referensi penelitian.
- Estimasi margin dan potensi keuntungan berdasarkan harga pasar lokal.

### Technical Highlights

- Penerapan logika rekomendasi ransum.
- Penggunaan referensi nutrisi.
- Pengolahan harga bahan pakan.
- Penyajian estimasi biaya dan margin.

### Limitations

- Rekomendasi merupakan estimasi, bukan jaminan hasil pertambahan bobot.
- Skrining PMK bukan diagnosis medis.
- Pengujian yang pernah dilakukan masih berupa pengujian mandiri/prototipe.
- Belum boleh mengklaim validasi lapangan atau klinis tanpa bukti.

Jangan mencantumkan klaim juara atau penghargaan karena proyek ini tidak memenangkan kompetisi.

### Content to Complete

- Tech stack aktual.
- Screenshot prototype.
- Tautan demo jika tersedia.
- Kontribusi pribadi secara detail.

## 6.4 Supplier Tenongan

**Category:** Academic / Research Project

**Technology:** Perlu dikonfirmasi.

### Overview

Sistem web PWA untuk membantu supplier makanan mengelola informasi outlet, jadwal operasional, distribusi produk, barang retur, dan setoran.

### Features

- Outlet Management
- Operating Schedule
- Holiday Management
- Product Distribution
- Return Management
- Deposit Recapitulation

### Business Logic

Setoran outlet dihitung berdasarkan produk terjual dikurangi barang yang dikembalikan.

### Research Context

Penelitian membahas permasalahan pencatatan operasional yang masih manual atau tersebar.

Indikator evaluasi yang dibahas meliputi:
- Waktu pencatatan.
- Waktu rekapitulasi.
- Waktu pencarian data.
- Kesalahan pencatatan.

### Limitations

Jangan mengklaim peningkatan efisiensi atau penurunan kesalahan sebelum data pengukuran tersedia.

Jika proyek masih dalam tahap penelitian, tampilkan statusnya sebagai proyek akademik yang sedang dikembangkan.

---

# 7. Technical Exploration — Homelab

Homelab bukan proyek unggulan utama, tetapi dapat menjadi bagian pendukung untuk memperlihatkan eksplorasi teknis di luar pengembangan aplikasi.

### Overview

> Personal homelab built as a learning environment to explore virtualization, Linux services, networking, and application deployment.

### Topics

- Proxmox virtualization.
- VM and container management.
- Database services.
- Web server exploration.
- Docker.
- Monitoring.
- Networking with pfSense.

### Presentation

Cukup satu section atau satu project card.

Jangan memberikan kesan bahwa homelab merupakan infrastruktur enterprise.

Jangan menampilkan:
- Kredensial.
- IP publik.
- Konfigurasi firewall sensitif.
- Data internal.
- Informasi keamanan server.

---

# 8. Experience

## PKL — Internet Service Provider

Informasi yang perlu dilengkapi:

- Nama ISP.
- Periode PKL.
- Posisi atau divisi.
- Tugas yang dilakukan.
- Teknologi yang digunakan.
- Pengalaman atau hasil pekerjaan.

Jangan mengarang aktivitas PKL sebelum informasi aktual tersedia.

---

# 9. Education

**Bachelor of Software Engineering**

Universitas Pignatelli Triputra.

Semester 5.

Previous Education:

SMK Teknik Komputer dan Jaringan, jika ingin ditampilkan.

IPK bersifat opsional.

---

# 10. Certifications & Achievements

Saat ini belum ada sertifikasi programming yang dikonfirmasi.

Karena itu, jangan membuat bagian sertifikasi dengan informasi kosong atau mengarang sertifikat.

Bagian ini dapat disembunyikan sampai ada sertifikat yang relevan.

Pengalaman mengikuti kompetisi boleh dicantumkan secara jujur sebagai pengalaman kompetisi/prototipe.

---

# 11. Contact

Informasi yang perlu disediakan:

- Email profesional.
- GitHub.
- LinkedIn.
- CV PDF.
- Demo proyek jika tersedia.

Jangan membuat tautan palsu atau menggunakan data placeholder sebagai tautan aktif.

---

# 12. Technology Stack

Website menggunakan Next.js secara penuh untuk menghindari kompleksitas backend terpisah.

| Area | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| UI Library | React |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Accessibility primitives | Radix UI |
| Icons | Lucide React |
| Validation | Zod |
| Forms | React Hook Form |
| Animation | CSS transitions / Motion (optional) |
| Testing | Playwright, Vitest (when justified) |
| Linting | ESLint |
| Formatting | Prettier |
| Deployment | Vercel |

Gunakan versi stable dan kompatibel ketika implementasi dilakukan.

Jangan menambahkan dependency tanpa alasan yang jelas.

## 12.1 Backend Architecture

Untuk website portofolio ini tidak diperlukan backend terpisah.

Gunakan:
- Static content menggunakan TypeScript.
- Next.js Server Components.
- Route Handlers hanya jika diperlukan.
- Contact form opsional.

Jika contact form dibuat:
- Validasi input di server menggunakan Zod.
- Integrasi layanan email hanya setelah pemilik menyediakan kredensial.
- Terapkan perlindungan spam sederhana.
- Jangan membuat form palsu yang memberikan notifikasi berhasil tanpa benar-benar mengirim pesan.

Tidak perlu database untuk versi pertama.

---

# 13. Architecture & Folder Structure

Contoh struktur:

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   ├── documents/
│   │   └── cv.pdf
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── sections/
│   │   ├── projects/
│   │   └── ui/
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── education.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── validations/
│   └── types/
│       └── portfolio.ts
├── tests/
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── tsconfig.json
```

Struktur dapat disesuaikan berdasarkan kebutuhan aktual.

Jangan membuat folder yang tidak memiliki fungsi.

## Architecture Rules

1. Gunakan Server Components secara default.
2. Gunakan Client Components hanya ketika membutuhkan interaksi browser.
3. Pisahkan data konten dari komponen UI.
4. Gunakan TypeScript strict mode.
5. Hindari penggunaan `any`.
6. Hindari komponen yang terlalu besar.
7. Hindari duplikasi logic.
8. Jangan membuat abstraksi berlebihan.
9. Gunakan semantic HTML.
10. Jangan menambahkan database atau service layer yang tidak diperlukan.

---

# 14. UI/UX Direction

## Visual Style

Arah desain:

- Minimalis.
- Modern.
- Profesional.
- Bersih.
- Personal.
- Tidak terlalu ramai.

Hindari:
- Gradient berlebihan.
- Glassmorphism berlebihan.
- Animasi yang mengganggu.
- Tampilan seperti dashboard admin.
- Efek visual yang mengorbankan keterbacaan.

## Color Direction

Rekomendasi:
- Background: off-white.
- Primary text: charcoal.
- Accent: deep blue atau indigo.
- Secondary surface: light gray.

Gunakan CSS variables agar warna mudah diubah.

Dark mode bersifat opsional.

## Typography

- Maksimal dua keluarga font.
- Heading mudah dikenali.
- Body text nyaman dibaca.
- Gunakan hierarki ukuran yang konsisten.

## Responsive Design

Website wajib mendukung:
- Mobile 360px.
- Mobile 390–430px.
- Tablet 768px.
- Desktop 1280px ke atas.

Tidak boleh ada horizontal overflow.

---

# 15. SEO, Performance & Security

## SEO

- Metadata per route.
- Open Graph.
- Sitemap.
- Robots.
- Semantic headings.
- Alt text.
- URL yang mudah dibaca.

## Performance

- Gunakan Next.js Image.
- Kompres gambar.
- Gunakan format JPEG/PNG yang terkompresi (tanpa WebP).
- Hindari library yang tidak diperlukan.
- Minimalkan client-side JavaScript.
- Hindari autoplay video.

## Security & Privacy

- Jangan memasukkan API key ke source code.
- Jangan mengunggah `.env`.
- Jangan menampilkan data rahasia.
- Anonimkan screenshot proyek.
- Pastikan memiliki izin untuk menampilkan proyek klien.
- Validasi input di server jika contact form digunakan.

---

# 16. Development Workflow

AI coding agent harus bekerja secara bertahap.

## Phase 1 — Foundation

- Inisialisasi Next.js App Router.
- Setup TypeScript.
- Setup Tailwind CSS.
- Setup ESLint dan Prettier.
- Buat struktur folder.
- Buat layout utama.
- Buat navigation dan footer.

Acceptance Criteria:
- Aplikasi berjalan.
- Struktur kode jelas.
- Layout responsif.
- Lint dan build berhasil.

## Phase 2 — Main Website

Implementasikan:
- Hero.
- About.
- Skills.
- Featured Projects.
- Experience.
- Education.
- Contact.

Acceptance Criteria:
- Konten dipisahkan dari UI.
- Komponen mudah dipelihara.
- Tidak ada informasi yang dikarang.

## Phase 3 — Project Detail

- Dynamic route.
- Project overview.
- Contribution.
- Technology stack.
- Features.
- Challenges.
- Results.
- Limitations.
- Screenshots.

Acceptance Criteria:
- Semua proyek menggunakan struktur konten yang konsisten.
- Tidak ada tautan palsu.
- Status proyek akurat.

## Phase 4 — Polish

- Responsive refinement.
- SEO.
- Accessibility.
- Image optimization.
- Loading state.
- Not found page.

Acceptance Criteria:
- Navigasi berfungsi.
- Tidak ada overflow.
- Website nyaman digunakan di mobile.

## Phase 5 — Testing & Deployment

- Lint.
- Type checking.
- Production build.
- Route testing.
- Link testing.
- Keyboard navigation.
- Deployment.

Acceptance Criteria:
- Build berhasil.
- Semua route utama dapat diakses.
- Tidak ada informasi sensitif yang terpublikasi.

---

# 17. Clean Code Guidelines for AI Agent

AI agent harus:

1. Membaca dokumen sebelum coding.
2. Memeriksa repository sebelum mengubah file.
3. Menyusun rencana implementasi terlebih dahulu.
4. Mengembangkan website secara bertahap.
5. Menggunakan dependency seminimal mungkin.
6. Memisahkan data, logic, dan presentation.
7. Menggunakan nama komponen dan fungsi yang deskriptif.
8. Menghindari duplikasi.
9. Menghindari `any`.
10. Tidak membuat abstraksi berlebihan.
11. Tidak membuat data atau informasi palsu.
12. Tidak melakukan deployment tanpa persetujuan.
13. Menjalankan pemeriksaan sebelum menyatakan pekerjaan selesai.
14. Membuat README.
15. Membuat `CONTENT_NEEDED.md` untuk mencatat informasi yang belum tersedia.

AI agent tidak boleh mengklaim test berhasil jika test belum dijalankan.

---

# 18. Content Checklist

Informasi yang masih perlu dilengkapi sebelum website dipublikasikan.

## Personal

- [ ] Nama lengkap.
- [ ] Foto profil (opsional).
- [ ] Email profesional.
- [ ] GitHub.
- [ ] LinkedIn.
- [ ] CV PDF.
- [ ] Bahasa utama website.

## Education

- [ ] Tahun masuk kuliah.
- [ ] Tahun lulus SMK.
- [ ] Nama SMK.
- [ ] IPK (opsional).

## PKL

- [ ] Nama ISP.
- [ ] Periode PKL.
- [ ] Posisi/divisi.
- [ ] Tugas aktual.
- [ ] Tools yang digunakan.

## HRISPro-Payroll

- [ ] Kontribusi pribadi.
- [ ] Status proyek terkini.
- [ ] Screenshot aman.
- [ ] Izin publikasi.
- [ ] Demo/repository jika tersedia.

## Piaget E-Report

- [ ] Technology stack.
- [ ] Status proyek.
- [ ] Detail fitur.
- [ ] Kontribusi pribadi.
- [ ] Screenshot aman.

## Pakan Pintar Qurban

- [ ] Technology stack aktual.
- [ ] Screenshot.
- [ ] Demo URL.
- [ ] Kontribusi pribadi.

## Supplier Tenongan

- [ ] Technology stack.
- [ ] Status pengembangan.
- [ ] Fitur yang sudah diimplementasikan.
- [ ] Kontribusi pribadi.

## Skills

- [ ] Teknologi yang pernah digunakan dalam proyek.
- [ ] Teknologi yang masih sebatas dipelajari.
- [ ] Teknologi yang sedang dipelajari.

## Certifications

- [ ] Sertifikat yang benar-benar dimiliki.
- [ ] Pelatihan relevan jika ada.

---

# 19. Final Recommendation

Prioritas website versi pertama:

1. Profil yang jujur dan jelas.
2. Dua proyek utama dengan studi kasus yang kuat.
3. Dua proyek pendukung.
4. Technical skills yang dapat dipertanggungjawabkan.
5. Pengalaman PKL.
6. Homelab sebagai eksplorasi tambahan.
7. Kontak dan CV.

Portofolio ini harus menunjukkan bahwa pemilik merupakan mahasiswa semester 5 yang telah memiliki pengalaman mengembangkan sistem, memahami proses pengembangan software, mampu menjelaskan kontribusi teknis, dan terus mengembangkan kemampuan.

**Kualitas penjelasan proyek lebih penting daripada banyaknya animasi, daftar teknologi, atau sertifikat.**
