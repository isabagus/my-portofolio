/**
 * SATU SUMBER DATA PORTOFOLIO (ID | EN)
 * -------------------------------------------------------------------------
 * Edit seluruh teks, project, skill, pendidikan, sertifikat, dan kontak di sini
 * tanpa perlu menyentuh index.html atau js/main.js.
 *
 * Aturan aset media:
 * - Preview project: simpan screenshot berformat .jpg / .jpeg / .png (TANPA .webp)
 *   di folder assets/images/projects/, lalu isi properti screenshot.src.
 * - Sertifikat: gunakan tautan Google Drive menuju file PDF pada pdfDriveUrl.
 * - CV: simpan file PDF di assets/documents/cv.pdf, lalu isi profile.cvUrl.
 */
window.PORTFOLIO_DATA = {
  ui: {
    id: {
      nav: {
        info: 'Info',
        certificates: 'Sertifikat',
        projects: 'Projek',
        skills: 'Skill Teknis',
        contact: 'Kontak',
        skipToContent: 'Lewati ke konten utama',
        openMenu: 'Buka menu',
        closeMenu: 'Tutup menu',
        menuButtonOpen: 'Menu',
        menuButtonClose: 'Tutup',
        languageLabel: 'Pilih bahasa',
      },
      hero: {
        focusTitle: 'Fokus keahlian',
        viewProjects: 'Lihat project',
        downloadCv: 'Lihat CV',
      },
      about: {
        heading: 'Tentang saya',
        educationHeading: 'Pendidikan',
      },
      certificates: {
        heading: 'Sertifikat dan Pencapaian',
        subheading: 'Sertifikasi dan pencapaian kompetisi.',
        pdfReadyBadge: 'PDF · Google Drive',
        pdfUnavailable: 'Tautan PDF belum tersedia',
        openPdf: 'Buka di Google Drive',
        verifyLink: 'Verifikasi',
      },
      projects: {
        heading: 'Project pilihan',
        subheading: 'Aplikasi web, prototipe, dan server lab yang pernah saya bangun dan kelola.',
        problemLabel: 'Masalahnya apa',
        roleLabel: 'Peran saya',
        stackLabel: 'Stack',
        resultLabel: 'Hasil',
        linksLabel: 'Link',
        detailButton: 'Detail',
        closeDetails: 'Tutup detail',
        fullDetailButton: 'Halaman detail',
        closeModal: 'Tutup',
        demoLink: 'Demo',
        repoLink: 'Repositori',
        docsLink: 'Dokumentasi',
        implementationLabel: 'Implementasi',
        challengesLabel: 'Tantangan dan solusi',
        challengeItem: 'Tantangan',
        solutionItem: 'Solusi',
        limitationsLabel: 'Batasan',
        viewImage: 'Lihat gambar',
        previewUnavailable: 'Pratinjau belum tersedia',
      },
      skills: {
        heading: 'Skill Teknis',
        subheading:
          'Keahlian dikelompokkan menurut konteksnya: perkuliahan dan proyek, eksplorasi server mandiri, serta jaringan.',
        layerCol: 'Lapisan',
        skillsCol: 'Teknologi',
        usedInLabel: 'Dipakai di project',
        dotMeaning: 'Titik oranye menandakan lapisan ini digunakan pada project tersebut.',
      },
      contact: {
        heading: 'Kontak',
        copyEmail: 'Salin email',
        copiedEmail: 'Tersalin',
        githubLabel: 'GitHub',
        linkedinLabel: 'LinkedIn',
        downloadCv: 'Lihat CV',
        todoContactNote:
          'TODO: Isi email, GitHub, LinkedIn, dan path file CV di js/data.js.',
      },
      footer: {
        backToTop: 'Kembali ke atas',
      },
    },

    en: {
      nav: {
        info: 'Info',
        certificates: 'Certificates',
        projects: 'Projects',
        skills: 'Technical Skills',
        contact: 'Contact',
        skipToContent: 'Skip to main content',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        menuButtonOpen: 'Menu',
        menuButtonClose: 'Close',
        languageLabel: 'Select language',
      },
      hero: {
        focusTitle: 'Portfolio focus',
        viewProjects: 'View projects',
        downloadCv: 'View CV',
      },
      about: {
        heading: 'About me',
        educationHeading: 'Education',
      },
      certificates: {
        heading: 'Certificates and achievements',
        subheading: 'Certifications and competition achievements.',
        pdfReadyBadge: 'PDF · Google Drive',
        pdfUnavailable: 'PDF link not available yet',
        openPdf: 'Open in Google Drive',
        verifyLink: 'Verify',
      },
      projects: {
        heading: 'Selected projects',
        subheading: 'Web applications, a competition prototype, and a personal server lab I built.',
        problemLabel: 'Problem',
        roleLabel: 'My role',
        stackLabel: 'Stack',
        resultLabel: 'Outcome',
        linksLabel: 'Links',
        detailButton: 'Details',
        closeDetails: 'Close details',
        fullDetailButton: 'Full project details',
        closeModal: 'Close',
        demoLink: 'Live demo',
        repoLink: 'Repository',
        docsLink: 'Documentation',
        implementationLabel: 'Implementation',
        challengesLabel: 'Challenges and solutions',
        challengeItem: 'Challenge',
        solutionItem: 'Solution',
        limitationsLabel: 'Limitations',
        viewImage: 'View screenshot',
        previewUnavailable: 'Preview not available yet',
      },
      skills: {
        heading: 'Technical Skills',
        subheading: 'Skills grouped by context: coursework and projects, independent server exploration, and networking.',
        layerCol: 'Layer',
        skillsCol: 'Technologies',
        usedInLabel: 'Used in projects',
        dotMeaning: 'An orange mark indicates this layer is used in that project.',
      },
      contact: {
        heading: 'Contact',
        copyEmail: 'Copy email',
        copiedEmail: 'Copied',
        githubLabel: 'GitHub',
        linkedinLabel: 'LinkedIn',
        downloadCv: 'View CV',
        todoContactNote:
          'TODO: Add email, GitHub, LinkedIn, and CV file path in js/data.js.',
      },
      footer: {
        backToTop: 'Back to top',
      },
    },
  },

  profile: {
    name: 'Isa Bagus Prakoso',
    studentStatus: {
      id: 'Mahasiswa S1 Rekayasa Perangkat Lunak (2024 – sekarang)',
      en: 'Undergraduate Software Engineering Student (2024 – present)',
    },
    specificSentence: {
      id: 'Mahasiswa RPL yang mengembangkan Aplikasi Web lewat, mengeksplorasi server secara mandiri, serta memiliki kemampuan dasar jaringan dan mikrotik.',
      en: 'A Software Engineering student who develops web applications, explores servers independently, and has foundational networking and MikroTik skills.',
    },
    seekingPositions: {
      id: 'Fokus: Pengembangan Aplikasi Web, Backend, Server dan Jaringan',
      en: 'Focus: Web Application Development, Backend, Servers, and Networking',
    },
    availability: {
      // TODO: Isi bulan mulai, durasi, sistem kerja (onsite/remote), dan lokasi
      id: '',
      en: '',
    },
    focusAreas: [
      { id: 'Pengembangan web', en: 'Web development' },
      { id: 'Jaringan', en: 'Networking' },
      { id: 'Backend', en: 'Backend' },
      { id: 'Infrastruktur', en: 'Infrastructure' },
    ],
    aboutParagraphs: {
      id: [
        'Saya merupakan mahasiswa S1 Rekayasa Perangkat Lunak di Universitas Pignatelli Triputra sejak 2024. Memiliki ketertarikan pada pengembangan aplikasi berbasis web, pengelolaan basis data, serta infrastruktur dan jaringan komputer.',
        'Selain pembelajaran akademik, saya juga memperoleh pengalaman melalui eksplorasi mandiri dan praktik langsung, mulai dari pengembangan backend, pengelolaan database, hingga mempelajari layanan server seperti Nginx, Docker, dan Linux. Ketertarikan tersebut juga saya kembangkan melalui proyek pribadi, termasuk membangun lingkungan server menggunakan Proxmox.',
        'Saya senang mempelajari teknologi baru, memahami bagaimana berbagai komponen sistem saling terhubung, serta mengembangkan solusi teknologi berdasarkan kebutuhan dan permasalahan yang ada.',
      ],
      en: [
        'I have been studying Software Engineering at Universitas Pignatelli Triputra since 2024. I am interested in web application development, database management, IT infrastructure, and computer networking.',
        'Alongside my academic studies, I gain experience through independent exploration and hands-on practice, from backend development and database management to learning server services such as Nginx, Docker, and Linux. I also pursue this interest through personal projects, including building a server environment with Proxmox.',
        'I enjoy learning new technologies, understanding how system components work together, and developing technology solutions based on real needs and problems.',
      ],
    },
    // TODO: Isi email, GitHub, LinkedIn, dan path CV PDF (contoh: './assets/documents/cv.pdf')
    email: 'isabagusprakoso@gmail.com',
    githubUrl: 'https://github.com/isabagus',
    linkedinUrl: 'https://www.linkedin.com/in/isa-bagus-67a399300/',
    cvUrl: 'https://drive.google.com/file/d/1Exg6wPVPsu9iEO3DQFoFg2BtYs-ogNda/view?usp=drive_link',
    closingNote: {
      id: 'Saya siap mengikuti wawancara teknis atau membahas detail proyek kapan saja. Silakan hubungi lewat email.',
      en: 'I am available for a technical interview or to discuss my projects. Feel free to contact me by email.',
    },
  },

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
  ],

  certificates: [
    { id: 'sap01-overview', title: 'SAP01 - SAP Overview', issuer: 'SAP University Partnership Program', year: '2025', preview: './assets/images/certificates/sap.png', pdfDriveUrl: 'https://drive.google.com/file/d/1tSiX7kq3iqrGlR1ZXoATQuqESBsmGCfw/view?usp=drive_link', note: { id: 'Menyelesaikan kursus SAP01 - SAP Overview melalui SAP University Partnership Program, bekerja sama dengan Universitas Kristen Duta Wacana.', en: 'Completed the SAP01 - SAP Overview course through the SAP University Partnership Program, in collaboration with Universitas Kristen Duta Wacana.' } },
    { id: 'huawei', title: 'Data Communication and Network Technology', issuer: 'Huawei ICT Academy', year: '2026', preview: './assets/images/certificates/huawei-data-communication-and-network-technology.png', pdfDriveUrl: 'https://drive.google.com/file/d/1upK1bBtrPqr7BhSIai199bivjSDs2n6d/view?usp=sharing', note: { id: 'Menyelesaikan pelatihan dan ujian dasar komunikasi data serta teknologi jaringan.', en: 'Completed foundational data communication and network technology training and assessment.' } },
    { id: 'finalis-prototype', title: { id: 'Finalis Lomba Prototype', en: 'Prototype Competition Finalist' }, issuer: { id: 'Pekan Insinyur Peternakan Fapet UGM', en: 'Faculty of Animal Science Engineering Week, UGM' }, year: '2026', preview: './assets/images/certificates/ugm-prototype-competition-finalist-2026.png', pdfDriveUrl: 'https://drive.google.com/file/d/1ZOgRl4nfdK9drIqc5XiBGyyAKx2jUZRH/view?usp=drive_link', note: { id: 'Finalis kategori D4/Sarjana/Profesi Insinyur dengan prototipe Pakan Pintar Qurban.', en: 'Finalist in the D4/Bachelor/Professional Engineer category with the Pakan Pintar Qurban prototype.' } },
    { id: 'ai-ready-asean', title: 'AI Ready ASEAN: AI Learning Modules (12 Hours)', issuer: 'ASEAN Foundation', year: '2026', preview: './assets/images/certificates/ai-ready-asean-12-hour-learning-modules.png', pdfDriveUrl: 'https://drive.google.com/file/d/1OemS2yauzazAVypcA60aIFw5gq-F9c6E/view?usp=drive_link', note: { id: 'Menyelesaikan 12 jam modul pembelajaran AI dari program AI Ready ASEAN.', en: 'Completed 12 hours of AI learning modules through the AI Ready ASEAN program.' } },
    { id: 'mtcna', title: 'MikroTik Certified Network Associate (MTCNA)', issuer: 'MikroTik', year: '2023', preview: './assets/images/certificates/mikrotik-mtcna-certified-network-associate.png', pdfDriveUrl: 'https://drive.google.com/file/d/1K-v5UEpTs25dbEDYLEFaOAvIY4IAO7ms/view?usp=drive_link', note: { id: 'Sertifikasi dasar administrasi jaringan MikroTik; berlaku tiga tahun sejak diterbitkan.', en: 'Foundational MikroTik network administration certification, valid for three years from issue.' } },
    { id: 'id-networkers', title: { id: 'Jaringan Komputer Dasar', en: 'Basic Computer Networking' }, issuer: 'ID-Networkers', year: '', preview: './assets/images/certificates/id-networkers-jaringan-komputer-dasar.png', pdfDriveUrl: 'https://drive.google.com/file/d/13hzpEzAfNsnD6RmcY9f4d1-rC3DQ49xl/view?usp=drive_link', note: { id: 'Menyelesaikan pelatihan dasar jaringan komputer. Sertifikat mencantumkan masa berlaku hingga 1 April 2029.', en: 'Completed foundational computer networking training. The certificate is valid through April 1, 2029.' } },
    { id: 'hour-of-code-ai-oceans', title: 'Hour of Code: AI for Oceans', issuer: 'Code.org', year: '', preview: './assets/images/certificates/code-org-hour-of-code-ai-for-oceans.png', pdfDriveUrl: 'https://drive.google.com/file/d/1g8Wt5_aHvXaMh4DE2pw0w6Tr0eAUEDg4/view?usp=drive_link', note: { id: 'Menyelesaikan aktivitas pengantar konsep AI dan pemrograman melalui tema AI for Oceans.', en: 'Completed an introductory activity on AI and programming concepts through AI for Oceans.' } },
  ],
  projects: [
    {
      slug: 'e-report',
      title: 'E-Report',
      year: '2026',
      stackSummary: 'Next.js, Laravel, MySQL, HTML, CSS, JavaScript',
      // TODO: Tambahkan screenshot teranonimkan (.jpg/.jpeg/.png) di assets/images/projects/e-report.png
      screenshot: '/assets/images/projects/frontend_e-report.png',
      overview: {
        id: 'Aplikasi web e-report untuk pelaporan akademik jenjang Year 3–12 kurikulum Cambridge dengan dukungan tiga jenis dokumen rapor dan tampilan responsif.',
        en: 'Web e-report application for Year 3–12 Cambridge curriculum academic reporting supporting three report document formats on desktop and mobile.',
      },
      problem: {
        id: 'Pelaporan nilai akademik Year 3–12 membutuhkan satu sistem web yang mengelola tiga jenis dokumen laporan sekaligus dan nyaman diakses dari desktop maupun HP.',
        en: 'Academic reporting across Year 3–12 needed one web system handling three distinct report formats cleanly across desktop and mobile.',
      },
      role: {
        id: 'Mengerjakan pengembangan secara mandiri dari pembangunan fitur, penyesuaian tampilan desktop dan ponsel, hingga rilis produksi serta pemeliharaan.',
        en: 'Built independently from feature implementation and desktop/mobile responsiveness through production release and maintenance.',
      },
      stack: ['Next.js', 'Laravel', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      result: {
        id: 'Digunakan di produksi untuk mengelola tiga format file rapor akademik di desktop dan ponsel.',
        en: 'Running in production to manage three academic report file formats on desktop and mobile.',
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
      commandSnippet: null,
      links: { demo: null, repo: null, docs: null },
    },
    {
      slug: 'hrispro-payroll',
      title: 'HRISPro-Payroll',
      year: '2026',
      stackSummary: 'Laravel 13, PHP, MySQL',
      screenshot: '/assets/images/projects/hris-payroll.png',
      overview: {
        id: 'Aplikasi HRIS dan payroll untuk bisnis multi-unit dengan pengelolaan karyawan bersama, impor absensi Excel, proses penggajian, dan slip gaji PDF.',
        en: 'HRIS and payroll application for a multi-unit business, supporting shared employee management, Excel attendance imports, payroll runs, and PDF payslips.',
      },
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
      commandSnippet: null,
      links: { demo: null, repo: null, docs: null },
    },
    {
      slug: 'mini-erp',
      title: { id: 'Mini ERP Percetakan', en: 'Mini ERP for Printing' },
      year: '2026',
      stackSummary: 'Laravel, Next.js, PHP, TypeScript, PostgreSQL',
      screenshot: '/assets/images/projects/mini-erp.png',
      overview: {
        id: 'Aplikasi ERP untuk operasional bisnis percetakan multi-brand dengan pengelolaan multi-gudang dan alur kerja yang menghubungkan front office dengan staf gudang.',
        en: 'ERP application for a multi-brand printing business, with multi-warehouse management and workflows connecting the front office with warehouse staff.',
      },
      problem: {
        id: 'Operasional beberapa brand dan gudang membutuhkan koordinasi yang jelas antara front office dan staf gudang.',
        en: 'Operations across brands and warehouses need clear coordination between the front office and warehouse staff.',
      },
      role: {
        id: 'Mengembangkan aplikasi ERP yang mendukung pengelolaan multi-gudang dan integrasi alur front office dengan staf gudang untuk beberapa brand.',
        en: 'Developed an ERP application supporting multi-warehouse management and front-office-to-warehouse workflows across multiple brands.',
      },
      stack: ['Laravel','Next.js','PHP','TypeScript', 'PostgreSQL'],
      result: {
        id: 'Menyediakan dashboard operasional untuk memantau aktivitas bisnis lintas brand, gudang, dan alur pesanan.',
        en: 'Provides an operational dashboard for activity across brands, warehouses, and order workflows.',
      },
      implementation: {
        id: [
          'Menyusun alur operasional yang menghubungkan front office dengan staf gudang.',
          'Mendukung pemisahan dan pengelolaan data untuk beberapa brand serta gudang.',
        ],
        en: [
          'Structured operational workflows connecting the front office with warehouse staff.',
          'Organized data and workflows across multiple brands and warehouses.',
        ],
      },
      challenges: [
        {
          challenge: {
            id: 'Menjaga koordinasi data operasional antara front office, staf gudang, dan beberapa brand.',
            en: 'Coordinating operational data between the front office, warehouse staff, and multiple brands.',
          },
          solution: {
            id: 'Menghubungkan alur kerja front office dan gudang dalam satu aplikasi ERP multi-brand.',
            en: 'Connected front-office and warehouse workflows in one multi-brand ERP application.',
          },
        },
      ],
      limitations: {
        id: ['Data internal bisnis dan informasi operasional sensitif tidak ditampilkan pada portofolio publik.'],
        en: ['Sensitive business and operational data are not shown in the public portfolio.'],
      },
      commandSnippet: null,
      links: { demo: null, repo: null, docs: null },
    },
    {
      slug: 'pakan-pintar-qurban',
      title: 'Pakan Pintar Qurban',
      year: '2026',
      stackSummary: 'Next.js, TypeScript, HTML, CSS, JavaScript',
      // TODO: Tambahkan screenshot prototipe (.jpg/.jpeg/.png) di assets/images/projects/pakan-pintar.png
      screenshot: '/assets/images/projects/pakan-pintar.png',
      overview: {
        id: 'Prototipe aplikasi web/PWA untuk penyusunan estimasi ransum pakan ternak qurban berbasis standar NASEM/NRC, estimasi margin lokal, dan skrining awal gejala PMK.',
        en: 'Web/PWA prototype for estimating livestock feed rations using NASEM/NRC references, local margin projections, and early PMK symptom screening.',
      },
      problem: {
        id: 'Peternak membutuhkan cara praktis untuk menghitung estimasi ransum pakan acuan nutrisi NASEM/NRC dan margin biaya dari harga bahan lokal.',
        en: 'Farmers needed a practical way to estimate NASEM/NRC-referenced feed rations and cost margins from local feed prices.',
      },
      role: {
        id: 'Merancang dan membangun prototipe web/PWA berisi logika rekomendasi ransum, kalkulator biaya pakan lokal, dan panduan skrining awal gejala PMK.',
        en: 'Designed and built the web/PWA prototype with ration recommendations, local feed cost calculations, and initial foot-and-mouth disease (FMD) symptom screening guidance.',
      },
      stack: ['Next.js', 'TypeScript', 'HTML', 'CSS', 'JavaScript'],
      result: {
        id: 'Masuk sebagai Finalis Lomba Prototype Pekan Insinyur Peternakan Fapet UGM 2026.',
        en: 'Selected as a Finalist in the Pekan Insinyur Peternakan Fapet UGM 2026 Prototype Competition.',
      },
      implementation: {
        id: [
          'Menerapkan aturan referensi nutrisi NASEM/NRC dan input harga bahan pakan lokal ke kalkulasi web.',
          'Memberi keterangan batas fungsi bahwa skrining bukan diagnosis medis dokter hewan.',
        ],
        en: [
          'Applied NASEM/NRC nutritional references and local feed ingredient prices in the web calculations.',
          'Clarified that the initial foot-and-mouth disease screening is informational and not a veterinary diagnosis.',
        ],
      },
      challenges: [
        {
          challenge: {
            id: 'Menyajikan hasil estimasi ransum dan skrining penyakit tanpa memberi klaim kepastian medis.',
            en: 'Presenting ration estimates and disease screening without implying diagnostic certainty.',
          },
          solution: {
            id: 'Melabeli setiap hasil secara eksplisit sebagai estimasi berbasis referensi pada tahap prototipe.',
            en: 'Clearly labeled each output as a reference-based estimate from a prototype.',
          },
        },
      ],
      limitations: {
        id: [
          'Pengujian masih di tahap prototipe mandiri, belum melalui validasi lapangan atau klinis.',
        ],
        en: ['Tested at prototype stage only without clinical or field validation.'],
      },
      commandSnippet: null,
      links: { demo: null, repo: null, docs: null },
    },
    {
      slug: 'mini-home-server',
      title: 'Mini Home Server',
      year: { id: '2026', en: '2026' },
      stackSummary: 'Proxmox, Docker, Nginx, Tailscale',
      // TODO: Tambahkan screenshot aman (.jpg/.jpeg/.png) di assets/images/projects/homelab.png
      screenshot: '/assets/images/projects/proxmox.png',
      overview: {
        id: 'Server belajar pribadi berbasis Proxmox yang menjalankan container Docker, layanan database, web server Nginx sebagai reverse proxy, dan Tailscale sebagai alat koneksi jaringan.',
        en: 'Personal Proxmox-based learning server running Docker containers, database services, Nginx as a reverse proxy, and Tailscale for network connectivity.',
      },
      problem: {
        id: 'Membutuhkan lingkungan server dan jaringan nyata untuk mempraktikkan deployment aplikasi web, isolasi layanan, dan routing di luar localhost.',
        en: 'Needed a real server and network setup to practice app deployment, service isolation, and routing beyond localhost.',
      },
      role: {
        id: 'Merancang dan merakit server pribadi dari laptop bekas dengan Proxmox, menjalankan container Docker, memasang Nginx sebagai reverse proxy, dan Tailscale sebagai alat koneksi jaringan.',
        en: 'Built a personal server from a used laptop with Proxmox, ran Docker containers, configured Nginx as a reverse proxy, and used Tailscale for network connectivity.',
      },
      stack: ['Proxmox', 'Docker', 'Nginx', 'Tailscale'],
      result: {
        id: 'Menjalankan layanan aplikasi web uji, database terisolasi, dan reverse proxy Nginx di jaringan lokal untuk latihan deployment sehari-hari.',
        en: 'Runs test web services, isolated databases, and Nginx reverse proxies on the local network for daily deployment practice.',
      },
      implementation: {
        id: [
          'Memisahkan VM dan container Docker untuk database dan layanan aplikasi uji.',
          'Mengonfigurasi virtual host reverse proxy di Nginx dan segmentasi jaringan lokal lewat MikroTik.',
        ],
        en: [
          'Separated test application and database workloads into Proxmox VMs and Docker containers.',
          'Configured Nginx virtual hosts as reverse proxies and segmented the local network using MikroTik.',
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
          'A personal learning homelab rather than enterprise infrastructure; private IP addresses and security settings are not published.',
        ],
      },
      commandSnippet: {
        label: {
          id: 'Contoh alur pengecekan layanan container di server lab',
          en: 'Container service check used in the lab environment',
        },
        code: 'docker compose up -d\ndocker compose ps',
      },
      links: { demo: null, repo: null, docs: null },
    },
  ],

  skillMatrix: [
    { id: 'software', layer: { id: 'Pengembangan perangkat lunak', en: 'Software development' }, description: { id: 'Fokus utama dari perkuliahan dan proyek aplikasi; beberapa teknologi juga dipelajari lewat latihan.', en: 'The main focus of my coursework and application projects; I also practice some technologies independently.' }, skills: ['PHP', 'Laravel', 'MySQL', 'PostgreSQL', 'CodeIgniter', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js'], examples: { id: 'E-Report, HRISPro-Payroll, Mini ERP Percetakan, Pakan Pintar Qurban', en: 'E-Report, HRISPro-Payroll, Mini ERP for Printing, Pakan Pintar Qurban' } },
    { id: 'server', layer: { id: 'Server & infrastruktur', en: 'Server & infrastructure' }, description: { id: 'Dieksplorasi secara mandiri melalui homelab.', en: 'Explored independently through a homelab.' }, skills: ['Proxmox', 'Docker', 'Nginx', 'Linux'], examples: { id: 'Mini Home Server', en: 'Mini Home Server' } },
    { id: 'networking', layer: { id: 'Jaringan', en: 'Networking' }, description: { id: 'Memiliki kemampuan menggunakan MikroTik dan memahami dasar jaringan.', en: 'Comfortable using MikroTik and familiar with networking fundamentals.' }, skills: ['MikroTik', 'Computer networking'], examples: { id: 'Konfigurasi jaringan MikroTik', en: 'MikroTik network configuration' } },
    { id: 'tools', layer: { id: 'Alat kerja', en: 'Tools' }, description: { id: 'Digunakan dalam pengerjaan dan dokumentasi proyek.', en: 'Tools used for project work and documentation.' }, skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'HeidiSQL'], examples: { id: 'Digunakan di seluruh proyek', en: 'Used throughout the projects' } },
  ],
};
