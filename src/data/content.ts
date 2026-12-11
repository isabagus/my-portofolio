import type { PortfolioContent } from '@/types/portfolio';

/**
 * Satu file data terpusat — edit seluruh konten portofolio di sini tanpa menyentuh komponen UI.
 * Tambahkan gambar project ke `public/images/projects/` dan sertifikat ke `public/images/certificates/`.
 */
export const portfolioContent: PortfolioContent = {
  profile: {
    // TODO: Ganti dengan nama lengkap Anda
    name: 'Isa Bagus Prakoso',
    studentStatus: {
      id: 'Mahasiswa S1 Rekayasa Perangkat Lunak (2024 – sekarang)',
      en: 'Undergraduate Software Engineering Student (2024 – present)',
    },
    specificSentence: {
      id: 'Mahasiswa RPL yang membuat aplikasi web dengan Laravel dan Next.js serta memasang server dan jaringan MikroTik sendiri.',
      en: 'Software Engineering student building web applications with Laravel and Next.js while setting up Linux servers and MikroTik networks.',
    },
    seekingPositions: {
      // TODO: Sesuaikan posisi magang yang sedang Anda prioritaskan
      id: 'Mencari magang Fullstack, Backend, Web Developer, Network & Infrastructure, atau IT Support',
      en: 'Seeking Fullstack, Backend, Web Developer, Network & Infrastructure, or IT Support internship',
    },
    availability: {
      // TODO: Isi bulan mulai, durasi, sistem kerja (onsite/remote), dan lokasi
      // id: 'Tersedia mulai [TODO: bulan mulai, durasi, onsite/remote, lokasi]',
      // en: 'Available from [TODO: start month, duration, onsite/remote, location]',
      id: '',
      en: '',
    },
    aboutParagraphs: {
      id: [
        'Saya mahasiswa S1 Rekayasa Perangkat Lunak di Universitas Pignatelli Triputra sejak 2024 hingga sekarang, memiliki pengalaman dalam pengembangan aplikasi berbasis Web dan pengelolaan database',
        'Saya memiliki ketertarikan dalam mempelajari sistem secara utuh dari kode backend, query basis data, sampai layanan Nginx, Docker, dan server Linux yang menjalankannya secara mandiri.',
        'Saat ini saya sedang memperdalam pengembangan aplikasi fullstack menggunakan Laravel, Next.js, TypeScript, dan pengelolaan layanan di server Proxmox pribadi.',
      ],
      en: [
        'I have been studying Software Engineering at Universitas Pignatelli Triputra since 2024, following vocational training in Computer and Network Engineering at SMK Negeri 2 Surakarta.',
        'My networking background and MTCNA certification help me trace systems end-to-end—from backend code and SQL queries down to Nginx, Docker, and the Linux host running them.',
        'Right now I am deepening my full-stack development practice with Laravel, Next.js, and TypeScript alongside managing services on my Proxmox home server.',
      ],
    },
    // TODO: Isi email, GitHub, LinkedIn, dan path file CV PDF Anda (contoh: '/documents/cv.pdf')
    email: null,
    githubUrl: null,
    linkedinUrl: null,
    cvUrl: null,
    closingNote: {
      id: 'Saya siap mengikuti wawancara teknis atau membahas detail proyek kapan saja. Silakan hubungi lewat email atau kirim pesan.',
      en: 'I am available for technical interviews or project walkthroughs. Feel free to reach out by email or message.',
    },
  },

  projects: [
    {
      slug: 'e-report',
      title: 'E-Report',
      year: '2025',
      stackSummary: 'Web App / Responsive UI',
      problem: {
        id: 'Pelaporan nilai akademik Year 3–12 membutuhkan satu sistem web yang mengelola tiga jenis dokumen laporan sekaligus dan nyaman diakses dari desktop maupun HP.',
        en: 'Academic reporting across Year 3–12 needed one web system handling three distinct report formats cleanly across desktop and mobile.',
      },
      role: {
        id: 'Mengerjakan pengembangan secara mandiri dari pembangunan fitur, penyesuaian tampilan desktop dan ponsel, hingga rilis produksi serta pemeliharaan.',
        en: 'Built independently from feature implementation and desktop/mobile responsiveness through production release and maintenance.',
      },
      stack: ['Web Application', 'Responsive UI'],
      result: {
        id: 'Digunakan di produksi untuk mengelola tiga format file rapor akademik across desktop dan ponsel.',
        en: 'Running in production to manage three academic report file formats on desktop and mobile.',
      },
      links: {
        // TODO: Isi jika ada link demo atau repo yang aman dibagikan
        demo: null,
        repo: null,
        docs: null,
      },
      // TODO: Tambahkan tangkapan layar teranonimkan di public/images/projects/e-report.webp
      image: null,
      commandSnippet: null,
      overview: {
        id: 'Aplikasi web e-report untuk pelaporan akademik jenjang Year 3–12 kurikulum Cambridge dengan dukungan tiga jenis dokumen rapor dan tampilan responsif.',
        en: 'Web e-report application for Year 3–12 Cambridge curriculum academic reporting supporting three report document formats on desktop and mobile.',
      },
      implementation: {
        id: [
          'Merancang alur pelaporan per jenjang kelas dengan tiga format dokumen laporan yang terpisah.',
          'Menyesuaikan tata letak antarmuka agar mudah dibaca di layar ponsel maupun komputer meja.',
        ],
        en: [
          'Structured grade-level reporting workflows for three separate report outputs.',
          'Adapted responsive layouts for comfortable reading on both mobile and desktop screens.',
        ],
      },
      challenges: [
        {
          challenge: {
            id: 'Menjaga keterbacaan tiga format laporan akademik di layar ponsel yang sempit.',
            en: 'Keeping three academic report formats readable on narrow mobile screens.',
          },
          solution: {
            id: 'Menyeragamkan struktur tampilan antar jenjang dan menguji tata letak di ukuran layar ponsel sebelum rilis.',
            en: 'Standardized view layouts across grade levels and verified mobile viewports prior to release.',
          },
        },
      ],
      limitations: {
        id: [
          'Data siswa dan tangkapan layar internal tidak ditampilkan secara publik demi menjaga privasi.',
        ],
        en: ['Student data and internal screenshots are withheld publicly to protect privacy.'],
      },
    },
    {
      slug: 'mini-erp',
      title: 'Mini ERP',
      year: '2025',
      stackSummary: 'Laravel 13, PHP, MySQL',
      problem: {
        id: 'Pengelolaan karyawan lintas beberapa unit usaha dengan catatan absensi Excel yang terpisah membuat rekap kehadiran dan pembuatan slip gaji berulang.',
        en: 'Managing shared staff across multiple business units with separate Excel attendance files caused repetitive payroll prep.',
      },
      role: {
        id: 'Mengembangkan modul Laravel 13, skema basis data MySQL, autentikasi Laravel Breeze, impor absensi dari Excel, serta pembuatan slip gaji PDF dengan Dompdf.',
        en: 'Developed Laravel 13 modules, MySQL schema, Laravel Breeze authentication, Excel attendance imports, and Dompdf PDF payslips.',
      },
      stack: ['PHP', 'Laravel', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      result: {
        id: 'Menyatukan data karyawan, impor spreadsheet absensi, pemrosesan payroll, dan ekspor slip gaji PDF dalam satu aplikasi terpusat.',
        en: 'Unified employee records, Excel attendance imports, payroll processing, and PDF payslip exports inside one app.',
      },
      links: {
        // TODO: Isi link repo/demo bila tersedia
        demo: null,
        repo: null,
        docs: null,
      },
      // TODO: Tambahkan tangkapan layar teranonimkan di public/images/projects/mini-erp.webp
      image: null,
      commandSnippet: null,
      overview: {
        id: 'Aplikasi Mini ERP (HRIS dan payroll) untuk bisnis multi-unit dengan pengelolaan karyawan bersama, impor absensi Excel, proses penggajian, dan slip gaji PDF.',
        en: 'Mini ERP (HRIS and payroll) web application supporting shared multi-unit employee management, Excel attendance imports, payroll runs, and PDF payslips.',
      },
      implementation: {
        id: [
          'Membangun arsitektur MVC dengan Laravel 13, PHP, MySQL, dan autentikasi Laravel Breeze.',
          'Mengolah baris Excel absensi ke tabel relasional sebelum perhitungan gaji dan pembuatan slip Dompdf.',
        ],
        en: [
          'Built MVC modules with Laravel 13, PHP, MySQL, and Laravel Breeze auth.',
          'Parsed attendance Excel rows into relational tables prior to payroll runs and Dompdf output.',
        ],
      },
      challenges: [
        {
          challenge: {
            id: 'Menormalisasi format Excel absensi eksternal sebelum masuk ke perhitungan payroll.',
            en: 'Normalizing external Excel attendance logs reliably prior to payroll calculations.',
          },
          solution: {
            id: 'Memvalidasi dan memetakan kolom impor ke struktur database terlebih dahulu sebelum kalkulasi gaji dijalankan.',
            en: 'Validated and mapped imported columns into normalized tables before running payroll logic.',
          },
        },
      ],
      limitations: {
        id: [
          'Informasi gaji dan data karyawan bersifat rahasia sehingga tidak disertakan di halaman publik.',
        ],
        en: [
          'Compensation and employee records remain confidential and are excluded from public pages.',
        ],
      },
    },
    {
      slug: 'pakan-pintar-qurban',
      title: 'Pakan Pintar Qurban',
      year: '2026',
      stackSummary: 'HTML, CSS, JavaScript, PWA',
      problem: {
        id: 'Peternak membutuhkan cara praktis untuk menghitung estimasi ransum pakan acuan nutrisi NASEM/NRC dan margin biaya dari harga bahan lokal.',
        en: 'Farmers needed a practical way to estimate NASEM/NRC-referenced feed rations and cost margins from local feed prices.',
      },
      role: {
        id: 'Merancang dan membangun prototipe web/PWA berisi logika rekomendasi ransum, kalkulator biaya pakan lokal, dan panduan skrining awal gejala PMK.',
        en: 'Designed and built the web/PWA prototype covering ration estimation, local feed cost calculations, and early PMK screening guidance.',
      },
      stack: ['HTML', 'CSS', 'JavaScript'],
      result: {
        id: 'Masuk sebagai Finalis Lomba Prototype Pekan Insinyur Peternakan Fapet UGM 2026.',
        en: 'Selected as a Finalist in the Pekan Insinyur Peternakan Fapet UGM 2026 Prototype Competition.',
      },
      links: {
        // TODO: Isi link demo atau repositori bila tersedia
        demo: null,
        repo: null,
        docs: null,
      },
      // TODO: Tambahkan tangkapan layar prototipe di public/images/projects/pakan-pintar.webp
      image: null,
      commandSnippet: null,
      overview: {
        id: 'Prototipe aplikasi web/PWA untuk penyusunan estimasi ransum pakan ternak qurban berbasis standar NASEM/NRC, estimasi margin lokal, dan skrining awal gejala PMK.',
        en: 'Web/PWA prototype for estimating livestock feed rations using NASEM/NRC references, local margin projections, and early PMK symptom screening.',
      },
      implementation: {
        id: [
          'Menerapkan aturan referensi nutrisi NASEM/NRC dan input harga bahan pakan lokal ke kalkulasi web.',
          'Memberi keterangan batas fungsi bahwa skrining bukan diagnosis medis dokter hewan.',
        ],
        en: [
          'Implemented NASEM/NRC reference logic and local ingredient pricing inputs.',
          'Added clear boundaries stating screening outputs are informational and not clinical diagnoses.',
        ],
      },
      challenges: [
        {
          challenge: {
            id: 'Menyajikan hasil estimasi ransum dan skrining penyakit tanpa memberi klaim kepastian medis.',
            en: 'Presenting ration and symptom outputs without implying medical certainty.',
          },
          solution: {
            id: 'Melabeli setiap hasil secara eksplisit sebagai estimasi berbasis referensi pada tahap prototipe.',
            en: 'Labeled every output clearly as a reference-based prototype estimate.',
          },
        },
      ],
      limitations: {
        id: [
          'Pengujian masih di tahap prototipe mandiri, belum melalui validasi lapangan atau klinis.',
        ],
        en: ['Tested at prototype stage only without clinical or field validation.'],
      },
    },
    {
      slug: 'mini-home-server',
      title: 'Mini Home Server',
      year: '2025 – sekarang',
      stackSummary: 'MikroTik, Proxmox, Docker, Nginx',
      problem: {
        id: 'Membutuhkan lingkungan server dan jaringan nyata untuk mempraktikkan deployment aplikasi web, isolasi layanan, dan routing di luar localhost.',
        en: 'Needed a real server and network setup to practice app deployment, service isolation, and routing beyond localhost.',
      },
      role: {
        id: 'Menyiapkan node Proxmox, menjalankan container Docker, memasang Nginx sebagai reverse proxy, dan mengatur routing serta firewall MikroTik pada jaringan lab.',
        en: 'Set up Proxmox nodes, ran Docker containers, configured Nginx reverse proxies, and managed MikroTik routing and firewall rules in a lab setup.',
      },
      stack: ['MikroTik', 'Proxmox', 'Docker', 'Nginx'],
      result: {
        id: 'Menjalankan layanan aplikasi web uji, database terisolasi, dan reverse proxy Nginx di jaringan lokal untuk latihan deployment sehari-hari.',
        en: 'Runs test web services, isolated databases, and Nginx reverse proxies on the local network for daily deployment practice.',
      },
      links: {
        // TODO: Isi link dokumentasi publik (tanpa kredensial/IP privat) bila tersedia
        demo: null,
        repo: null,
        docs: null,
      },
      // TODO: Tambahkan foto/diagram topologi aman di public/images/projects/homelab.webp
      image: null,
      commandSnippet: {
        label: {
          id: 'Contoh alur pengecekan layanan container di server lab',
          en: 'Container service check used in the lab environment',
        },
        code: 'docker compose up -d\ndocker compose ps',
      },
      overview: {
        id: 'Server belajar pribadi berbasis Proxmox yang menjalankan container Docker, layanan database, web server Nginx sebagai reverse proxy, dan router MikroTik.',
        en: 'Personal Proxmox learning server running Docker containers, database services, Nginx reverse proxies, and a MikroTik router.',
      },
      implementation: {
        id: [
          'Memisahkan VM dan container Docker untuk database dan layanan aplikasi uji.',
          'Mengonfigurasi virtual host reverse proxy di Nginx dan segmentasi jaringan lokal lewat MikroTik.',
        ],
        en: [
          'Separated test application and database workloads into Proxmox VMs and Docker containers.',
          'Configured Nginx reverse proxy blocks and local network segmentation via MikroTik.',
        ],
      },
      challenges: [
        {
          challenge: {
            id: 'Menjaga layanan uji tetap terisolasi antar container namun tetap mudah diakses dari jaringan lokal.',
            en: 'Keeping test services isolated while remaining cleanly reachable across the local lab.',
          },
          solution: {
            id: 'Mengatur bridge jaringan lokal dan blok reverse proxy Nginx per layanan.',
            en: 'Configured dedicated local network bridges and per-service Nginx reverse proxy blocks.',
          },
        },
      ],
      limitations: {
        id: [
          'Lingkungan belajar pribadi (homelab), bukan infrastruktur produksi enterprise. IP privat dan konfigurasi keamanan tidak dipublikasikan.',
        ],
        en: [
          'Personal learning homelab rather than enterprise infrastructure; private IPs and firewall rules are omitted.',
        ],
      },
    },
  ],

  skillMatrix: [
    {
      id: 'jaringan',
      layer: { id: 'Jaringan', en: 'Networking' },
      skills: ['MikroTik'],
      usedInProjects: ['mini-home-server'],
    },
    {
      id: 'server',
      layer: { id: 'Server & infrastruktur', en: 'Server & infrastructure' },
      skills: ['Proxmox', 'Docker', 'Nginx'],
      usedInProjects: ['mini-home-server'],
    },
    {
      id: 'backend',
      layer: { id: 'Backend & basis data', en: 'Backend & databases' },
      skills: ['PHP', 'Laravel', 'CodeIgniter', 'MySQL', 'PostgreSQL'],
      usedInProjects: ['e-report', 'mini-erp'],
      learningNote: {
        id: 'PostgreSQL & CodeIgniter: dipelajari/latihan di luar 4 project utama',
        en: 'PostgreSQL & CodeIgniter: practiced outside the 4 featured projects',
      },
    },
    {
      id: 'tampilan',
      layer: { id: 'Tampilan & web modern', en: 'Frontend & modern web' },
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js'],
      usedInProjects: ['e-report', 'mini-erp', 'pakan-pintar-qurban'],
      learningNote: {
        id: 'TypeScript & Next.js: diterapkan pada portofolio & latihan fullstack',
        en: 'TypeScript & Next.js: applied in this portfolio & full-stack practice',
      },
    },
    {
      id: 'alat',
      layer: { id: 'Alat kerja', en: 'Tools' },
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'HeidiSQL'],
      usedInProjects: ['e-report', 'mini-erp', 'pakan-pintar-qurban', 'mini-home-server'],
    },
  ],

  education: [
    {
      id: 'upitra',
      institution: 'Universitas Pignatelli Triputra',
      program: {
        id: 'S1 Rekayasa Perangkat Lunak',
        en: 'Bachelor of Software Engineering',
      },
      period: {
        id: '2024 – sekarang',
        en: '2024 – present',
      },
      note: {
        id: 'Mendalami rekayasa perangkat lunak, pemrograman web fullstack, perancangan basis data relasional, dan pengembangan sistem.',
        en: 'Studying software engineering, full-stack web development, relational database design, and systems engineering.',
      },
    },
    // {
    //   id: 'smk',
    //   institution: 'SMK Negeri 2 Surakarta',
    //   program: {
    //     id: 'Teknik Komputer dan Jaringan',
    //     en: 'Computer and Network Engineering',
    //   },
    //   period: {
    //     id: 'Lulusan SMK TKJ',
    //     en: 'Vocational High School Graduate',
    //   },
    //   note: {
    //     id: 'Mempelajari dasar jaringan komputer, konfigurasi router MikroTik, administrasi Linux, serta troubleshooting perangkat keras dan jaringan.',
    //     en: 'Learned computer networking fundamentals, MikroTik router setup, Linux administration, and hardware/network troubleshooting.',
    //   },
    // },
  ],

  certificates: [
    // {
    //   id: 'mtcna',
    //   title: 'MTCNA (MikroTik Certified Network Associate)',
    //   issuer: 'MikroTik',
    //   // TODO: Isi tahun terbit sertifikat MTCNA Anda
    //   year: 'TODO: Tahun',
    //   verificationUrl: null,
    //   // TODO: Tambahkan gambar sertifikat di public/images/certificates/mtcna.webp
    //   image: null,
    //   note: {
    //     id: 'Sertifikasi kompetensi dasar routing, firewall, bridging, dan manajemen router MikroTik.',
    //     en: 'Certification covering MikroTik routing, firewalling, bridging, and router administration.',
    //   },
    // },
    // {
    //   id: 'sap',
    //   title: 'SAP',
    //   issuer: 'SAP Program',
    //   // TODO: Isi tahun dan nama modul/sertifikat lengkap SAP
    //   year: 'TODO: Tahun',
    //   verificationUrl: null,
    //   // TODO: Tambahkan gambar sertifikat di public/images/certificates/sap.webp
    //   image: null,
    //   note: {
    //     id: 'Pengenalan sistem ERP dan integrasi proses bisnis perusahaan.',
    //     en: 'Coursework covering ERP system workflows and integrated business processes.',
    //   },
    // },
    {
      id: 'huawei',
      title: 'Huawei Data Communication ICT Academy',
      issuer: 'Huawei ICT Academy',
      // TODO: Isi tahun dan nama track sertifikat Huawei (mis. HCIA)
      year: 'TODO: Tahun',
      verificationUrl: 'https://drive.google.com/file/d/1upK1bBtrPqr7BhSIai199bivjSDs2n6d/view?usp=sharing',
      // TODO: Tambahkan gambar sertifikat di public/images/certificates/huawei.webp
      image: null,
      note: {
        id: 'Pelatihan fundamental jaringan komputer dan infrastruktur ICT.',
        en: 'Training in networking fundamentals and ICT infrastructure.',
      },
    },
    {
      id: 'finalis-prototype',
      title: 'Finalis Lomba Prototype',
      issuer: 'Pekan Insinyur Peternakan Fapet UGM',
      year: '2026',
      verificationUrl: null,
      // TODO: Tambahkan gambar piagam/sertifikat finalis di public/images/certificates/finalis-ugm.webp
      image: null,
      note: {
        id: 'Merancang dan mempresentasikan prototipe aplikasi web Pakan Pintar Qurban hingga tahap finalis.',
        en: 'Designed and presented the Pakan Pintar Qurban web prototype as a competition finalist.',
      },
    },
  ],
};

export function getProjectBySlug(slug: string) {
  return portfolioContent.projects.find((project) => project.slug === slug);
}
