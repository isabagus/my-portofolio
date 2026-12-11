# NATIVE_GUIDE.md — Panduan Konteks Portofolio Native (Ramah Maintenance)

Dokumen ini mengarahkan konteks pengembangan website portofolio agar menggunakan **HTML + CSS + Vanilla JavaScript murni** (tanpa framework, tanpa bundler, tanpa `node_modules`).

> **Prioritas Dokumen:**
> - Aturan visual, warna, tipografi, copywriting, dan checklist kualitas tetap mengacu pada [`DESIGN.md`](DESIGN.md).
> - Daftar informasi pribadi, proyek, dan batasan klaim mengacu pada [`docs.MD`](docs.MD) dan [`CONTENT_NEEDED.md`](CONTENT_NEEDED.md).
> - Dokumen ini mengatur **arsitektur teknis & cara maintenance** agar kode tetap ringkas dan mudah dikelola.

---

## 1. Tujuan Perubahan ke Native

1. **Zero Dependency & Zero Build Step**
   - Tidak memakai Next.js, React, Tailwind CSS, shadcn/ui, Radix UI, Zod, React Hook Form, atau library animasi.
   - Tidak ada folder `components/` yang terpecah menjadi puluhan file kecil.
   - Tidak ada `package.json` yang perlu dirawat atau rentan konflik versi di masa depan.
2. **Mudah Diedit oleh Pemilik**
   - Mengganti teks, menambah proyek, atau melengkapi `TODO:` cukup dilakukan di **satu file data** (`js/data.js`).
   - Mengubah warna/spasi cukup di bagian `:root` pada **satu file CSS** (`css/style.css`).
3. **Siap Deploy di Mana Saja**
   - Cukup salin folder statis ke **Nginx** (termasuk homelab/Proxmox), **GitHub Pages**, **Cloudflare Pages**, atau **Vercel** tanpa perintah build.

---

## 2. Struktur Folder Target

Cukup pertahankan struktur sesederhana ini—jangan menambah folder abstraksi baru:

```text
portfolio/
├── index.html              # Halaman utama semantik (alur vertikal satu kabel)
├── css/
│   └── style.css           # Token warna, tipografi, layout kabel, matriks skill, responsif
├── js/
│   ├── data.js             # SATU sumber konten (ID | EN, profil, project, skill, pendidikan, sertifikat, kontak)
│   └── main.js             # Render konten dinamis, toggle bahasa ID|EN, detail project, animasi kabel awal
├── assets/
│   ├── images/
│   │   └── projects/       # Screenshot proyek teranonimkan (JPEG/PNG)
│   └── documents/
│       └── cv.pdf          # File CV PDF (sertifikat pakai link Google Drive PDF)
├── DESIGN.md               # Aturan desain wajib
├── CONTENT_NEEDED.md       # Checklist data yang belum lengkap
└── NATIVE_GUIDE.md         # Dokumen panduan arsitektur native ini
```

> **Catatan:** Jangan memisahkan tiap section menjadi file JS atau CSS terpisah. Untuk skala portofolio satu halaman, 1 HTML + 1 CSS + 2 JS (`data.js` & `main.js`) jauh lebih cepat dipahami dan dipelihara.

---

## 3. Aturan Implementasi Native

### A. Data Terpusat (`js/data.js`)
- Gunakan format modul ES (`export const portfolioData = { ... }`) atau objek statis agar struktur datanya bersih.
- **Kenapa `js/data.js` dan bukan `fetch('content.json')`?**
  Dengan `js/data.js`, data tidak gagal dimuat oleh CORS ketika file dibuka secara lokal atau dipreview cepat, namun tetap rapi dipisahkan dari HTML/DOM. Jika dijalankan lewat static server (`npx serve`, `python -m http.server`, Live Server, atau Nginx), `<script type="module" src="./js/main.js">` berjalan mulus tanpa bundler.
- Seluruh teks bilingual (`id` dan `en`), daftar proyek, matriks skill, pendidikan, sertifikat, dan link kontak harus ada di file ini—**bukan** tersebar di HTML dan JS.
- Jangan mengarang data yang belum tersedia; pertahankan penanda `TODO:` sesuai [`CONTENT_NEEDED.md`](CONTENT_NEEDED.md).

### B. HTML Semantik & Ringkas (`index.html`)
- Gunakan struktur semantik sesuai [`DESIGN.md`](DESIGN.md): `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Hanya ada **satu `<h1>`** (nama pemilik di Hero) dengan hierarki `<h2>` dan `<h3>` yang urut.
- Urutan section mengikuti konsep **"satu kabel, dari port sampai browser"**:
  1. **Hero** (Nama, status mahasiswa RPL & posisi magang, ketersediaan, tombol *Lihat project* & *Unduh CV*).
  2. **Project** (Kartu pratinjau + detail studi kasus).
  3. **Skill** (Matriks `lapisan × project`).
  4. **Tentang + Pendidikan** (2 kolom asimetris di desktop, 1 kolom di HP).
  5. **Sertifikat & Prestasi** (Kartu ringkas dengan tautan buka/pratinjau file PDF sertifikat).
  6. **Kontak** (Email besar & jelas, GitHub, LinkedIn, CV).
- **Detail Project Tanpa Routing Rumit:**
  Gunakan elemen bawaan browser `<dialog>` (modal native) atau `<details>` / `<summary>` (expandable panel) yang diisi dari `js/data.js`. Tidak perlu membuat banyak file HTML terpisah atau sistem routing JS.

### C. CSS Murni dengan Token (`css/style.css`)
Definisikan seluruh aturan [`DESIGN.md`](DESIGN.md) di `:root`:

```css
:root {
  --bg-faceplate: #E6E9EC;
  --ink: #12161C;
  --cable-orange: #E8590C;
  --ink-muted: #5B6672;

  --font-display: "Familjen Grotesk", system-ui, sans-serif;
  --font-body: "Atkinson Hyperlegible Next", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-1: 4px;
  --space-2: 8px;
  --space-4: 16px;
  --space-6: 24px;
  --space-10: 40px;
  --space-16: 64px;
  --space-26: 104px;
}
```

Aturan CSS yang wajib dijaga:
- **Tanpa framework utility:** Tulis CSS terstruktur per bagian dengan nama kelas yang jelas dan dangkal (`.hero`, `.project-card`, `.skill-matrix`, `.cable-rail`).
- **Mobile-first:** Uji mulai lebar `360px` tanpa horizontal scroll.
- **Matriks Skill Responsif:**
  - Desktop (`>= 768px`): tampil sebagai `<table>` semantik (baris = lapisan Jaringan → Server → Backend → Tampilan → Alat; kolom = project).
  - Mobile (`< 768px`): ubah tampilan tabel via CSS (atau daftar per lapisan yang rapi) agar tidak menyebabkan scroll horizontal.
- **Fokus Keyboard & Aksesibilitas:**
  `outline: 2px solid var(--cable-orange); outline-offset: 2px;` untuk `:focus-visible`. Target ketuk tombol/link minimal `44px`.
- **Reduced Motion:**
  Hormati `@media (prefers-reduced-motion: reduce)` agar garis kabel oranye langsung tampil penuh tanpa animasi.

### D. Vanilla JS Minimal (`js/main.js`)
Tugas `main.js` dibatasi hanya untuk 4 hal ini:
1. **Inisialisasi & Toggle Bahasa (`ID | EN`)**: Membaca preferensi bahasa (default `id`, simpan di `localStorage` bila diubah), lalu memperbarui teks statis dan merender ulang section berbasis data.
2. **Render Konten Terstruktur**: Mengisi daftar Project, Matriks Skill, Pendidikan, Sertifikat, dan Link Kontak dari `portfolioData` menggunakan DOM API (`document.createElement`, `textContent`) yang aman dan mudah dibaca.
3. **Interaksi Detail Project**: Membuka/menutup `<dialog>` (atau `<details>`) berisi *Masalahnya apa*, *Peran saya*, *Stack*, *Hasil*, *Link*, dan opsional cuplikan perintah nyata (`<code>`).
4. **Satu Momen Berani**: Menjalankan animasi garis kabel oranye satu kali saat halaman pertama dimuat (hanya jika `prefers-reduced-motion` tidak aktif).

Dilarang menambahkan state management kompleks, router kustom, atau komponen berbasis kelas/abstraksi berlebihan di `main.js`.

---

## 4. Aturan Maintenance ke Depan

- **Menambah/mengubah proyek:** Cukup tambah atau edit satu objek di array `projects` pada `js/data.js`, lalu taruh gambarnya (`.jpg`/`.jpeg`/`.png`, tanpa `.webp`) di `assets/images/projects/`.
- **Menambah sertifikat:** Cukup edit array `certificates` pada `js/data.js` dan isi link Google Drive file PDF-nya (`pdfDriveUrl`).
- **Catatan format media:** Website ini **tidak menggunakan `.webp`**. Gambar proyek memakai screenshot berformat **JPEG/PNG** yang sudah dikompres, sedangkan seluruh sertifikat ditautkan ke **file PDF di Google Drive** (ditampilkan sebagai kartu info + tombol/tautan buka PDF).
- **Mengubah copywriting atau status magang:** Cukup edit `profile` dan `about` pada `js/data.js`.
- **Menghindari duplikasi tampilan:** Jika ada bagian berulang (misal kartu proyek dan kartu sertifikat), gunakan 1 fungsi helper kecil di `js/main.js` alih-alih menyalin markup berulang kali di HTML.

---

## 5. Checklist Rencana Migrasi (Saat Siap Dieksekusi)

Jika proyek saat ini masih menggunakan Next.js/framework dan siap diubah ke native, ikuti urutan aman berikut:

1. **Salin Data Aktual:** Ambil konten final yang sudah ada (dari `src/data/content.ts` atau catatan proyek) ke `js/data.js` tanpa mengarang fakta.
2. **Pindahkan Aset:** Pindahkan gambar dan `cv.pdf` ke folder `assets/` (atau tetap gunakan `public/` bila ingin kompatibel sementara, lalu rapikan).
3. **Bangun Ulang Tampilan Native:** Buat `index.html`, `css/style.css`, dan `js/main.js` sesuai [`DESIGN.md`](DESIGN.md) Bagian 3–7.
4. **Verifikasi Checklist [`DESIGN.md`](DESIGN.md) Bagian 9:**
   - Cek tampilan di layar `360px` dan `1280px+`.
   - Cek navigasi keyboard, kontras warna, toggle `ID | EN`, dan kondisi `prefers-reduced-motion`.
   - Cek semua link tidak ada yang mati atau placeholder palsu.
5. **Bersihkan File Framework Lama:** Setelah versi native diverifikasi berjalan baik oleh pemilik, baru hapus file konfigurasi dan komponen framework lama (`src/`, `package.json`, `next.config.*`, `tsconfig.json`, dll.), lalu perbarui `README.md` agar mencerminkan cara menjalankan situs statis.
