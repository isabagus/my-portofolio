# DESIGN.md — Portofolio Magang (Mahasiswa RPL, jago koding + jaringan)

Dokumen ini adalah aturan yang WAJIB diikuti agent sebelum dan selama membuat website. Kalau ada konflik antara dokumen ini dan kebiasaan bawaanmu, dokumen ini menang.

---

## 0. Konteks

- **Subjek:** portofolio personal seorang mahasiswa S1 Rekayasa Perangkat Lunak (2024–sekarang, IPK 3,7), lulusan SMK TKJ, yang mencari magang.
- **Pembaca:** recruiter, HR, dan mentor teknis. Mereka scan cepat, sering dari HP, dan hanya punya 1–2 menit.
- **Tugas utama halaman:** dalam waktu kurang dari 1 menit, pembaca paham (1) dia siapa dan cari magang apa, (2) dia sudah membangun apa, (3) bagaimana cara menghubunginya.
- **Pembeda orang ini:** bisa membuat aplikasi web (Laravel, Next.js) dan juga paham jaringan serta server (MikroTik, Proxmox, Docker, Nginx). Desain harus lahir dari kombinasi ini, bukan dari template portofolio.

## 1. Aturan emas

1. **Jangan mengarang.** Semua angka, nama perusahaan, klaim hasil, testimoni, dan link harus dari data yang diberikan. Kalau data belum ada, tulis `TODO:` yang kelihatan di kode dan minta ke pemilik. Dilarang menulis "meningkatkan efisiensi 40%" kalau tidak ada sumbernya.
2. **Konten dulu, hiasan belakangan.** Setiap elemen visual harus membawa informasi. Kalau dihapus tidak ada yang hilang, hapus.
3. **Satu momen berani.** Pilih SATU hal yang dibuat memorable (lihat bagian 5). Sisanya tenang dan disiplin.
4. **Jujur sebagai mahasiswa.** Nada: antusias belajar dan sudah pernah membangun sesuatu. Bukan "expert", bukan merendah berlebihan.

## 2. Daftar "tanda AI" yang DILARANG

Sebelum menulis kode, cek rencana desainmu terhadap daftar ini. Kalau ada yang cocok dan tidak ada alasan kuat dari konten, ganti.

**Visual**
- Gradient ungu/biru, gradient sebagai dekorasi, orb/blob blur
- Glassmorphism, blur kartu, border transparan berkilau
- Konten dipotong jadi kartu seragam (terutama grid 3 kolom) dengan radius dan shadow yang sama di semua elemen
- Shadow abu lembut di mana-mana
- Emoji atau ikon Lucide/Heroicons berderet sebagai "dekorasi fitur"
- Palet krem + serif tinggi kontras + aksen terracotta
- Latar hampir-hitam + satu aksen hijau neon / oranye menyala
- Layout koran dengan garis tipis dan kolom padat tanpa alasan konten
- Grid titik atau garis latar belakang, efek spotlight mengikuti kursor, noise overlay

**Tipografi**
- Font Inter, Roboto, Arial, Poppins, Space Grotesk, atau system-ui
- Satu kata di headline diberi warna/miring berbeda ("Membangun **sistem** yang…")
- Label KAPITAL dengan letter-spacing lebar di atas setiap heading (eyebrow)
- Font monospace dipakai untuk semua label kecil. Monospace hanya untuk kode/perintah sungguhan
- Penomoran 01 / 02 / 03 pada hal yang bukan urutan
- Tanda panah `→` di setiap tombol dan link
- Teks meta disambung titik tengah (`A · B · C`) dan label `KATA — fragmen`

**Interaksi**
- Setiap section fade-in + slide-up saat scroll
- Hover naik + shadow di setiap kartu
- Parallax, tilt 3D, cursor kustom, partikel
- Typewriter di hero

**Copywriting**
- "Passionate developer", "crafting digital experiences", "building the future", "turning ideas into reality", "innovative solutions", "clean and scalable code" tanpa bukti
- Hero "Hai, aku X 👋"
- Bar persentase skill (HTML 90%, Laravel 80%)
- Badge/chip berderet untuk seluruh skill

## 3. Sistem desain

### Warna (maksimal 4 warna + turunannya)

| Nama | Hex | Peran |
|---|---|---|
| Faceplate | `#E6E9EC` | Latar utama. Abu-abu dingin seperti panel rack, BUKAN krem dan BUKAN putih murni |
| Tinta | `#12161C` | Teks dan garis utama. Dipakai penuh, tidak diturunkan opacity-nya untuk teks penting |
| Kabel Oranye | `#E8590C` | Aksen tunggal: garis kabel, tautan aktif, tombol utama. Dipakai hemat, kurang dari 5% permukaan |
| Abu Sekunder | `#5B6672` | Teks pendukung. Harus lolos kontras WCAG AA di atas Faceplate |

Aturan:
- Boleh satu blok latar gelap (`#12161C`) untuk satu section saja agar ada ritme. Bukan seluruh halaman.
- Tidak ada gradient. Tidak ada shadow, kecuali fokus keyboard.
- Warna oranye mewakili kabel UTP (standar T568B). Kalau warna ini muncul, artinya "ini koneksi / ini jalur". Jangan dipakai untuk dekorasi acak.

### Tipografi

- **Display:** `Familjen Grotesk` (600–700). Dipakai besar dan rapat untuk nama dan heading. Tracking sedikit negatif pada ukuran besar.
- **Body:** `Atkinson Hyperlegible Next` (400/600). Karakter jelas dan nyaman dibaca di HP.
- **Monospace:** `JetBrains Mono`, HANYA untuk potongan kode/perintah nyata (misalnya contoh konfigurasi MikroTik atau `docker compose up`) di dalam studi kasus project.
- Skala (rasio ±1.25): 14 / 16 / 20 / 25 / 39 / 61 / 96 px, fluid dengan `clamp()`. Hero nama boleh sangat besar.
- Panjang baris body maksimal 70 karakter. Line-height body 1.6.
- Heading memakai sentence case. Tidak ada teks kapital kecuali singkatan (RPL, SMK, IPK).
- Muat font lewat `font-display: swap` dan subset Latin. Tentukan fallback yang nyata.

### Bentuk dan garis

- Radius: 0 pada panel dan blok. Radius kecil (4px) hanya pada tombol dan input. Tidak ada elemen "pil" bulat.
- Garis tebal (2px, Tinta) dipakai untuk struktur yang memang memisahkan bagian konten. Bukan garis tipis dekoratif di setiap section.
- Spasi memakai skala 4px: 4, 8, 16, 24, 40, 64, 104. Jarak antar section besar dan tidak seragam. Ritme yang bervariasi lebih baik daripada padding sama rata.

## 4. Layout

### Perataan
Rata kiri untuk semua teks. Tidak ada heading dan paragraf yang rata tengah.

### Konsep: "satu kabel, dari port sampai browser"
Halaman dibaca dari atas ke bawah mengikuti satu garis kabel oranye di sisi kiri (desktop) atau di tepi kiri tipis (mobile). Kabel ini menghubungkan bagian-bagian halaman yang memang berurutan dalam cerita orang ini: **jaringan, server, backend, tampilan**.

```
DESKTOP
┌──────────────────────────────────────────────────────────┐
│ Nama (sangat besar)                       [Lihat project]│
│ ┃ Mahasiswa RPL cari magang <posisi>      [Unduh CV]     │
│ ┃ Bisa nulis Laravel, juga nyetting MikroTik.            │
│ ┃ Tersedia: <bulan>, <durasi>, <lokasi>                  │
│ ┃                                                        │
│ ┣━ Project (kartu dengan pratinjau)                      │
│ ┃    [Pratinjau] E-Report · Laravel · MySQL   [Detail]   │
│ ┃    [Pratinjau] Mini ERP                                 │
│ ┃                                                        │
│ ┣━ Skill = matriks "project × lapisan"                   │
│ ┣━ Tentang + pendidikan                                  │
│ ┣━ Sertifikat                                            │
│ ┗━ Kontak                                                │
└──────────────────────────────────────────────────────────┘
```

### Hero
- Isi: nama, satu kalimat yang spesifik, posisi yang dicari, ketersediaan (kalimat biasa, bukan lencana berkedip), dua tombol: **Lihat project** dan **Unduh CV**.
- Contoh kalimat spesifik (sesuaikan dengan fakta): "Mahasiswa RPL yang bisa membuat aplikasi Laravel dan juga memasang server-nya sendiri."
- Dilarang: foto bulat di tengah, statistik "3+ project / 10+ teknologi", animasi ketik.

### Project
- Tampilkan sebagai **kartu pratinjau** yang responsif. Setiap kartu berisi gambar proyek berformat JPEG/PNG bila tersedia, judul, stack, tahun, ringkasan, serta akses ke detail. Bila gambar belum ada, tampilkan placeholder yang jelas, bukan gambar rekaan.
- Detail setiap project berisi, dengan label biasa dalam sentence case:
  - **Masalahnya apa** (1–2 kalimat, konkret)
  - **Peran saya** (apa yang benar-benar saya kerjakan; jujur kalau tim)
  - **Stack**
  - **Hasil** (hanya jika ada bukti: dipakai siapa, berapa lama, apa yang berubah)
  - **Link** (demo, repo, dokumentasi). Link yang mati dilarang.
  - Opsional: satu tangkapan layar atau diagram arsitektur nyata, dan satu potongan kode/perintah dalam monospace.
- Project yang ditampilkan: E-Report, Mini ERP, Pakan Pintar Qurban, Mini Home Server. Mini Home Server dijelaskan lewat apa yang dijalankan (layanan, versi Proxmox, jaringan), bukan sekadar "home lab".

### Skill: matriks lapisan
Jangan membuat chip, badge, atau progress bar. Gunakan **tabel/matriks**:
- Baris = lapisan: Jaringan (MikroTik) → Server (Proxmox, Docker, Nginx) → Backend (PHP, Laravel, CodeIgniter, MySQL, PostgreSQL) → Tampilan (HTML, CSS, JavaScript, TypeScript, Next.js) → Alat (Git, GitHub, Postman, VS Code, HeidiSQL).
- Kolom = project. Titik oranye menandai "project ini memakai lapisan ini".
- Ini menjawab pertanyaan recruiter: "skill ini dipakai di mana?" Setiap skill yang tidak muncul di project mana pun ditandai jujur sebagai "sedang dipelajari", atau dihapus.
- Di HP, matriks berubah menjadi daftar per lapisan dengan keterangan project di bawahnya. Tidak boleh scroll horizontal pada body halaman.

### Tentang + pendidikan
- Dua kolom asimetris di desktop (teks panjang di kiri, fakta pendidikan di kanan), satu kolom di HP.
- Paragraf tentang: maksimal 4 kalimat, pakai "saya" atau "aku" secara konsisten, sebut apa yang sedang dipelajari sekarang.
- Pendidikan ditulis sebagai fakta: institusi, program, tahun, IPK. Tidak perlu ikon topi wisuda.

### Sertifikat dan prestasi
- Tampilkan sebagai **kartu pratinjau**. Setiap item memuat nama, penerbit, tahun, catatan, tautan ke file PDF sertifikat bila tersedia, dan link verifikasi kalau ada (MTCNA, SAP, Huawei, Finalis Lomba Prototype). Bila file PDF belum ada, tampilkan placeholder/status yang jelas.

### Kontak
- Email sebagai link yang besar dan jelas. Lalu GitHub, LinkedIn, CV. Kalimat penutup yang jujur dan singkat, misalnya apa yang sedang dicari dan kapan bisa mulai.

## 5. Satu momen berani

Pilih salah satu dan lakukan dengan matang:

**Pilihan A (disarankan):** garis kabel oranye di sisi kiri **tergambar sekali** saat halaman pertama dimuat, lalu tetap statis. Titik sambungan di tiap section hanya muncul sebagai penanda posisi.

**Pilihan B:** hero berisi satu potongan terminal nyata (misalnya output `ping` atau status layanan Docker dari home server sendiri) dengan data asli, bukan tiruan.

Selain momen ini, tidak ada animasi yang berjalan sendiri. Animasi yang boleh: respons terhadap aksi pengguna (membuka detail project, menu, tombol ditekan), durasi 150–250ms, easing sederhana. Hormati `prefers-reduced-motion` (kabel langsung tampil penuh tanpa animasi).

## 6. Copywriting

- Bahasa Indonesia, santai tapi rapi. Konsisten memakai "saya" atau "aku" di seluruh halaman, pilih satu.
- Kalimat aktif dan konkret. Sebut teknologi dan hasilnya, bukan perasaan.
- Tombol menyebut apa yang terjadi: "Unduh CV", "Lihat project", "Kirim email". Bukan "Submit" atau "Explore".
- Label dan heading dalam sentence case, tanpa titik dua dan tanpa dekorasi.
- Dilarang: klaim tanpa bukti, superlatif ("terbaik", "ahli", "expert"), jargon kosong, kalimat motivasi.
- Contoh buruk: "Passionate developer yang menciptakan solusi digital inovatif."
- Contoh baik: "Saya membangun aplikasi web dengan Laravel dan memasang server-nya sendiri di Proxmox. Sekarang saya mencari magang untuk belajar bekerja dalam tim."

## 7. Teknis dan aksesibilitas (batas minimum)

- HTML semantik: `header`, `nav`, `main`, `section`, `article`, `footer`. Satu `h1`. Urutan heading benar.
- Mobile-first. Uji di lebar 360px. Target ketuk minimal 44px.
- Fokus keyboard terlihat jelas (outline 2px Kabel Oranye dengan offset), bukan dihapus.
- Kontras teks minimal WCAG AA. Teks oranye di atas Faceplate hanya untuk teks besar/tebal, atau tambahkan garis bawah.
- Semua gambar punya `alt` yang bermakna. Diagram punya deskripsi teks.
- Performa: tanpa library animasi berat, gambar dikompres (JPEG/PNG, tanpa WebP), font disubset. Target Lighthouse 90+ di semua kategori.
- Navigasi: sederhana (Project, Skill, Tentang, Kontak) dan tetap terlihat, ringkas di HP.
- Meta: `title`, `description`, Open Graph (gambar 1200×630 yang dirancang, bukan tangkapan layar acak), favicon.
- Seluruh konten (teks, link, daftar project, skill) ada di satu file data (`content.ts` / `content.json`) agar mudah diedit tanpa menyentuh komponen.
- Stack bebas (Next.js + Tailwind atau HTML/CSS/JS murni). Tetap hindari konfigurasi Tailwind bawaan tanpa token warna dan font sendiri: definisikan token dari bagian 3.

## 8. Proses kerja agent

1. **Rencana singkat dulu** (jangan langsung koding): token warna, font, konsep layout (wireframe ASCII), dan momen berani. Maksimal 15 baris.
2. **Tinjau rencana terhadap bagian 2.** Kalau ada bagian yang akan kamu hasilkan juga untuk portofolio lain mana pun, ganti. Tulis satu baris apa yang diubah.
3. **Cek konten.** Daftar semua `TODO` (nama, deskripsi, detail project, link, ketersediaan, posisi yang dicari) dan tanyakan ke pemilik. Jangan isi dengan karangan.
4. **Bangun.** Perhatikan spesifisitas CSS agar padding antar section tidak saling menimpa.
5. **Kritik diri.** Setelah jadi, lakukan pemeriksaan di bagian 9. Ambil tangkapan layar desktop dan HP kalau lingkungan mendukung.
6. **Hapus satu aksesori.** Buang satu elemen dekoratif yang paling tidak penting.

## 9. Checklist penerimaan

Hasil dianggap selesai hanya jika semua jawabannya "ya":

- [ ] Dalam 5 detik tanpa scroll, terlihat: nama, status mahasiswa, posisi dicari, ketersediaan, tombol Project dan CV.
- [ ] Tidak ada satu pun item dari daftar di bagian 2.
- [ ] Project muncul sebelum cerita tentang diri, dan tiap project punya masalah, peran, stack, dan link yang bisa dibuka.
- [ ] Skill ditampilkan sebagai matriks, bukan chip atau persen.
- [ ] Hanya ada satu momen animasi yang berjalan sendiri, dan hilang saat reduced-motion aktif.
- [ ] Warna yang dipakai hanya dari tabel di bagian 3.
- [ ] Tidak ada klaim, angka, atau link yang tidak berasal dari data pemilik.
- [ ] Nyaman dibaca di layar 360px tanpa scroll horizontal.
- [ ] Kalau logo dan nama ditutup, orang tidak akan bilang "ini template".