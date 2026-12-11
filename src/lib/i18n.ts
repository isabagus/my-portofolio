import type { Locale, Localized } from '@/types/portfolio';

export const DEFAULT_LOCALE: Locale = 'id';

export function pickLocalized<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

export interface UiDictionary {
  nav: {
    info: string;
    certificates: string;
    projects: string;
    skills: string;
    contact: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    viewProjects: string;
    downloadCv: string;
    cvNote: string;
  };
  projects: {
    heading: string;
    subheading: string;
    problemLabel: string;
    roleLabel: string;
    stackLabel: string;
    resultLabel: string;
    linksLabel: string;
    detailButton: string;
    closeDetails: string;
    fullDetailButton: string;
    demoLink: string;
    repoLink: string;
    docsLink: string;
    backHome: string;
    allTitle: string;
    overviewLabel: string;
    implementationLabel: string;
    challengesLabel: string;
    challengeItem: string;
    solutionItem: string;
    limitationsLabel: string;
    viewImage: string;
    previewUnavailable: string;
  };
  skills: {
    heading: string;
    subheading: string;
    layerCol: string;
    skillsCol: string;
    usedInLabel: string;
    dotMeaning: string;
  };
  about: {
    heading: string;
    educationHeading: string;
  };
  certificates: {
    heading: string;
    subheading: string;
    verifyLink: string;
    viewImage: string;
    closeImage: string;
    previewUnavailable: string;
  };
  contact: {
    heading: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    githubLabel: string;
    linkedinLabel: string;
    cvLabel: string;
    downloadCv: string;
    sendForm: string;
    todoContactNote: string;
    formTitle: string;
    formSubtitle: string;
    formNotConfiguredNotice: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sendingButton: string;
    successMessage: string;
    errorFallback: string;
  };
  footer: {
    backToTop: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}

export const UI_DICTIONARY: Record<Locale, UiDictionary> = {
  id: {
    nav: {
      info: 'Info',
      certificates: 'Sertifikat',
      projects: 'Projek',
      skills: 'Skill',
      contact: 'Kontak',
      skipToContent: 'Lewati ke konten utama',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      languageLabel: 'Pilih bahasa',
    },
    hero: {
      viewProjects: 'Lihat project',
      downloadCv: 'Unduh CV',
      cvNote: 'File CV belum ditautkan — menuju kontak',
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
      demoLink: 'Demo',
      repoLink: 'Repositori',
      docsLink: 'Dokumentasi',
      backHome: 'Kembali ke beranda',
      allTitle: 'Semua project pilihan',
      overviewLabel: 'Ringkasan',
      implementationLabel: 'Implementasi',
      challengesLabel: 'Tantangan dan solusi',
      challengeItem: 'Tantangan',
      solutionItem: 'Solusi',
      limitationsLabel: 'Batasan',
      viewImage: 'Lihat gambar',
      previewUnavailable: 'Pratinjau belum tersedia',
    },
    skills: {
      heading: 'Skill',
      subheading:
        'Matriks lapisan sistem dari jaringan hingga tampilan, dipetakan ke project nyata.',
      layerCol: 'Lapisan',
      skillsCol: 'Teknologi',
      usedInLabel: 'Dipakai di project',
      dotMeaning: 'Titik oranye menandakan lapisan ini digunakan pada project tersebut.',
    },
    about: {
      heading: 'Tentang saya',
      educationHeading: 'Pendidikan',
    },
    certificates: {
      heading: 'Sertifikat dan prestasi',
      subheading: 'Sertifikasi jaringan, program sistem, dan pencapaian kompetisi.',
      verifyLink: 'Verifikasi',
      viewImage: 'Lihat sertifikat',
      closeImage: 'Tutup pratinjau',
      previewUnavailable: 'Pratinjau belum tersedia',
    },
    contact: {
      heading: 'Kontak',
      emailLabel: 'Email',
      copyEmail: 'Salin email',
      copiedEmail: 'Tersalin',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cvLabel: 'CV',
      downloadCv: 'Unduh CV',
      sendForm: 'Kirim pesan',
      todoContactNote:
        'TODO: Isi email, GitHub, LinkedIn, dan path file CV di src/data/content.ts.',
      formTitle: 'Kirim pesan',
      formSubtitle: 'Validasi input di sisi server menggunakan Zod.',
      formNotConfiguredNotice:
        'Layanan email server belum dikonfigurasi. Hubungi langsung lewat email bila sudah tersedia.',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama Anda',
      emailInputLabel: 'Email',
      emailPlaceholder: 'hr@perusahaan.com',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Peluang magang',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tuliskan pesan atau jadwal wawancara...',
      sendButton: 'Kirim pesan',
      sendingButton: 'Mengirim...',
      successMessage: 'Pesan berhasil dikirim.',
      errorFallback: 'Pesan belum dapat dikirim saat ini.',
    },
    footer: {
      backToTop: 'Kembali ke atas',
    },
    notFound: {
      title: 'Halaman tidak ditemukan',
      description: 'Halaman atau detail project yang diminta tidak tersedia.',
      backHome: 'Kembali ke beranda',
    },
  },
  en: {
    nav: {
      info: 'Info',
      certificates: 'Certificates',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      skipToContent: 'Skip to main content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Select language',
    },
    hero: {
      viewProjects: 'View projects',
      downloadCv: 'Download CV',
      cvNote: 'CV file not linked yet — jump to contact',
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
      fullDetailButton: 'Full project page',
      demoLink: 'Live demo',
      repoLink: 'Repository',
      docsLink: 'Documentation',
      backHome: 'Back to home',
      allTitle: 'All selected projects',
      overviewLabel: 'Overview',
      implementationLabel: 'Implementation',
      challengesLabel: 'Challenges and solutions',
      challengeItem: 'Challenge',
      solutionItem: 'Solution',
      limitationsLabel: 'Limitations',
      viewImage: 'View image',
      previewUnavailable: 'Preview not available yet',
    },
    skills: {
      heading: 'Skills',
      subheading: 'Layer matrix from networking to frontend mapped directly to real projects.',
      layerCol: 'Layer',
      skillsCol: 'Technologies',
      usedInLabel: 'Used in projects',
      dotMeaning: 'An orange mark indicates this layer is used in that project.',
    },
    about: {
      heading: 'About me',
      educationHeading: 'Education',
    },
    certificates: {
      heading: 'Certificates and achievements',
      subheading: 'Technical certifications and competition recognition.',
      verifyLink: 'Verify',
      viewImage: 'View image',
      closeImage: 'Close preview',
      previewUnavailable: 'Preview not available yet',
    },
    contact: {
      heading: 'Contact',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cvLabel: 'Resume / CV',
      downloadCv: 'Download CV',
      sendForm: 'Send message',
      todoContactNote:
        'TODO: Add email, GitHub, LinkedIn, and CV file path in src/data/content.ts.',
      formTitle: 'Send message',
      formSubtitle: 'Validated server-side with Zod.',
      formNotConfiguredNotice:
        'Server email delivery is not configured yet. Reach out via email once configured.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailInputLabel: 'Email',
      emailPlaceholder: 'hr@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Internship opportunity',
      messageLabel: 'Message',
      messagePlaceholder: 'Write a message or interview schedule...',
      sendButton: 'Send message',
      sendingButton: 'Sending...',
      successMessage: 'Message sent successfully.',
      errorFallback: 'Unable to send message right now.',
    },
    footer: {
      backToTop: 'Back to top',
    },
    notFound: {
      title: 'Page not found',
      description: 'The requested page or project detail could not be found.',
      backHome: 'Back to home',
    },
  },
};
