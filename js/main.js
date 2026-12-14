(() => {
  'use strict';

  const portfolioData = window.PORTFOLIO_DATA;
  if (!portfolioData) return;

  const STORAGE_KEY = 'portfolio-lang';
  let currentLang = getInitialLang();
  let expandedProjectSlug = null;

/**
 * Helper DOM aman (menggunakan textContent untuk teks, tanpa template innerHTML).
 */
function createEl(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'className') {
      node.className = value;
    } else if (key === 'text') {
      node.textContent = value;
    } else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      node.setAttribute(key, value === true ? '' : String(value));
    }
  }

  const childList = Array.isArray(children) ? children : [children];
  for (const child of childList) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }

  return node;
}

function createExternalLink(href, label, className) {
  return createEl('a', {
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
    className,
    text: label,
  });
}

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Abaikan jika storage tidak tersedia
  }
  return 'id';
}

function pick(localized, lang = currentLang) {
  if (!localized) return '';
  if (typeof localized === 'string') return localized;
  return localized[lang] ?? localized.id ?? '';
}

function getDict(lang = currentLang) {
  return portfolioData.ui[lang];
}

function resolveKeyPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

/* ==========================================================================
   1. Terjemahan Statis & Navigasi
   ========================================================================== */
function applyStaticTranslations(lang) {
  const t = getDict(lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = resolveKeyPath(t, el.dataset.i18n);
    if (typeof text === 'string') {
      el.textContent = text;
    }
  });

  const langGroup = document.getElementById('lang-switch');
  if (langGroup) {
    langGroup.setAttribute('aria-label', t.nav.languageLabel);
    langGroup.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-navigation');
  if (menuBtn && mobileNav) {
    const isOpen = !mobileNav.hidden;
    menuBtn.textContent = isOpen ? t.nav.menuButtonClose : t.nav.menuButtonOpen;
    menuBtn.setAttribute('aria-label', isOpen ? t.nav.closeMenu : t.nav.openMenu);
  }

  const imageDialogClose = document.getElementById('image-dialog-close');
  if (imageDialogClose) {
    imageDialogClose.textContent = t.projects.closeModal;
  }
}

/* ==========================================================================
   2. Render Section: Hero, About, Education
   ========================================================================== */
function renderHero(lang) {
  const { profile } = portfolioData;
  const t = getDict(lang);

  document.getElementById('brand-name').textContent = profile.name;
  document.getElementById('hero-name').textContent = profile.name;
  document.getElementById('footer-name').textContent = profile.name;
  document.getElementById('hero-status').textContent = pick(profile.studentStatus, lang);
  document.getElementById('hero-sentence').textContent = pick(profile.specificSentence, lang);
  document.getElementById('hero-seeking').textContent = pick(profile.seekingPositions, lang);
  document.getElementById('hero-focus-title').textContent = t.hero.focusTitle;

  const availabilityEl = document.getElementById('hero-availability');
  const availabilityText = pick(profile.availability, lang).trim();
  availabilityEl.textContent = availabilityText;
  availabilityEl.hidden = !availabilityText;

  const cvBtn = document.getElementById('hero-cv-btn');
  if (profile.cvUrl) {
    cvBtn.setAttribute('href', profile.cvUrl);
    cvBtn.setAttribute('target', '_blank');
    cvBtn.setAttribute('rel', 'noopener noreferrer');
  } else {
    cvBtn.setAttribute('href', '#kontak');
    cvBtn.removeAttribute('target');
    cvBtn.removeAttribute('rel');
  }

  const focusGrid = document.getElementById('hero-focus-grid');
  focusGrid.replaceChildren(
    ...profile.focusAreas.map((area) => createEl('div', { className: 'focus-tile', text: pick(area, lang) }))
  );
}

function renderAboutAndEducation(lang) {
  const { profile, education } = portfolioData;

  const paragraphsEl = document.getElementById('about-paragraphs');
  paragraphsEl.replaceChildren(
    ...pick(profile.aboutParagraphs, lang).map((text) => createEl('p', { text }))
  );

  const eduListEl = document.getElementById('education-list');
  eduListEl.replaceChildren(
    ...education.map((edu) =>
      createEl('article', { className: 'education-item' }, [
        createEl('h4', { className: 'education-institution', text: edu.institution }),
        createEl('p', { className: 'education-program', text: pick(edu.program, lang) }),
        createEl('p', { className: 'education-period', text: pick(edu.period, lang) }),
        createEl('p', { className: 'education-note', text: pick(edu.note, lang) }),
      ])
    )
  );
}

/* ==========================================================================
   3. Render Section: Sertifikat (Link PDF Google Drive)
   ========================================================================== */
function renderCertificates(lang) {
  const t = getDict(lang);
  const grid = document.getElementById('certificates-grid');

  const cards = portfolioData.certificates.map((cert) => {
    const topPreview = cert.preview
      ? createEl('button', {
          type: 'button', className: 'cert-preview-trigger',
          'aria-label': `${t.projects.viewImage}: ${pick(cert.title, lang)}`,
          onClick: () => openImageLightbox(cert.preview, pick(cert.title, lang)),
        }, [createEl('img', { src: cert.preview, alt: pick(cert.title, lang), loading: 'lazy' })])
      : createEl('div', { className: 'preview-placeholder', text: t.certificates.pdfUnavailable });
    const action = cert.pdfDriveUrl
      ? createExternalLink(cert.pdfDriveUrl, t.certificates.openPdf, 'inline-link')
      : createEl('p', { className: 'muted-status', text: t.certificates.pdfUnavailable });

    return createEl('article', { className: 'cert-card' }, [
      topPreview,
      createEl('div', { className: 'cert-body' }, [
        createEl('div', {}, [
          createEl('h3', { className: 'cert-title', text: pick(cert.title, lang) }),
          createEl('p', { className: 'cert-meta', text: cert.year ? `${pick(cert.issuer, lang)} (${cert.year})` : pick(cert.issuer, lang) }),
        ]),
        createEl('p', { className: 'cert-note', text: pick(cert.note, lang) }),
        createEl('div', { className: 'cert-actions' }, [action]),
      ]),
    ]);
  });

  grid.replaceChildren(...cards);
}

/* ==========================================================================
   4. Render Section: Project (Preview SS JPEG/PNG + Inline & Modal Detail)
   ========================================================================== */
function buildProjectPreview(project, lang) {
  const t = getDict(lang);
  const src = typeof project.screenshot === 'string' ? project.screenshot : project.screenshot?.src;

  if (!src) {
    return createEl('div', {
      className: 'preview-placeholder preview-placeholder-dark',
      role: 'img',
      'aria-label': `${t.projects.previewUnavailable}: ${pick(project.title, lang)}`,
      text: t.projects.previewUnavailable,
    });
  }

  const alt = pick(project.screenshot?.alt, lang) || pick(project.title, lang);
  return createEl(
    'button',
    {
      type: 'button',
      className: 'preview-trigger',
      'aria-label': `${t.projects.viewImage}: ${alt}`,
      onClick: () => openImageLightbox(src, alt),
    },
    [
      createEl('div', { className: 'preview-frame' }, [
        createEl('img', { src, alt, loading: 'lazy' }),
      ]),
      createEl('span', { className: 'preview-trigger-label', text: t.projects.viewImage }),
    ]
  );
}

function buildProjectLinks(links, lang, className) {
  const t = getDict(lang);
  const items = [];

  if (links.demo) items.push(createExternalLink(links.demo, t.projects.demoLink, className));
  if (links.repo) items.push(createExternalLink(links.repo, t.projects.repoLink, className));
  if (links.docs) items.push(createExternalLink(links.docs, t.projects.docsLink, className));

  return items;
}

function buildInlineDetails(project, lang) {
  const t = getDict(lang);
  const pairs = [
    [t.projects.problemLabel, pick(project.problem, lang)],
    [t.projects.roleLabel, pick(project.role, lang)],
    [t.projects.stackLabel, project.stack.join(', ')],
    [t.projects.resultLabel, pick(project.result, lang)],
  ];

  const dl = createEl(
    'dl',
    { className: 'detail-dl' },
    pairs.map(([label, value]) =>
      createEl('div', {}, [
        createEl('dt', { className: 'detail-dt', text: label }),
        createEl('dd', { className: 'detail-dd', text: value }),
      ])
    )
  );

  const linkNodes = buildProjectLinks(project.links, lang, 'project-action-btn');
  const linkBlock =
    linkNodes.length > 0
      ? createEl('div', {}, [
          createEl('p', { className: 'detail-dt', text: t.projects.linksLabel }),
          createEl('div', { className: 'project-inline-links' }, linkNodes),
        ])
      : null;

  return createEl('div', { className: 'project-inline-details' }, [dl, linkBlock]);
}

function renderProjects(lang) {
  const t = getDict(lang);
  const grid = document.getElementById('projects-grid');

  const cards = portfolioData.projects.map((project) => {
    const isOpen = expandedProjectSlug === project.slug;
    const toggleExpand = () => {
      expandedProjectSlug = isOpen ? null : project.slug;
      renderProjects(currentLang);
    };

    return createEl('article', {
      className: project.slug === 'mini-home-server' ? 'project-card project-card-centered' : 'project-card',
    }, [
      buildProjectPreview(project, lang),
      createEl('div', { className: 'project-body' }, [
        createEl('div', { className: 'project-meta' }, [
          createEl('span', { text: project.stackSummary }),
          createEl('span', { text: pick(project.year, lang) }),
        ]),
        createEl('div', {}, [
          createEl('button', {
            type: 'button',
            className: 'project-title-btn',
            'aria-expanded': String(isOpen),
            text: pick(project.title, lang),
            onClick: toggleExpand,
          }),
          createEl('p', { className: 'project-overview', text: pick(project.overview, lang) }),
        ]),
        createEl('div', { className: 'project-actions' }, [
          createEl('button', {
            type: 'button',
            className: 'project-action-btn',
            'aria-expanded': String(isOpen),
            text: isOpen ? t.projects.closeDetails : t.projects.detailButton,
            onClick: toggleExpand,
          }),
        ]),
        isOpen ? buildInlineDetails(project, lang) : null,
      ]),
    ]);
  });

  grid.replaceChildren(...cards);
}

/* ==========================================================================
   5. Modal Detail Project & Lightbox Gambar (Native <dialog>)
   ========================================================================== */
function openProjectDialog(project, lang) {
  const dialog = document.getElementById('project-dialog');
  const body = document.getElementById('project-dialog-body');
  const t = getDict(lang);

  const linkNodes = buildProjectLinks(project.links, lang, 'dialog-link-pill');

  const screenshotSrc = typeof project.screenshot === 'string' ? project.screenshot : project.screenshot?.src;
  const screenshotNode = screenshotSrc
    ? createEl('div', { className: 'dialog-screenshot' }, [
        createEl('img', {
          src: screenshotSrc,
          alt: pick(project.screenshot?.alt, lang) || pick(project.title, lang),
        }),
      ])
    : null;

  const dlNode = createEl(
    'dl',
    { className: 'dialog-dl' },
    [
      [t.projects.problemLabel, pick(project.problem, lang)],
      [t.projects.roleLabel, pick(project.role, lang)],
      [t.projects.stackLabel, project.stack.join(', ')],
      [t.projects.resultLabel, pick(project.result, lang)],
    ].map(([label, value]) =>
      createEl('div', {}, [createEl('dt', { text: label }), createEl('dd', { text: value })])
    )
  );

  const commandNode = project.commandSnippet
    ? createEl('section', { className: 'dialog-section' }, [
        createEl('h3', {
          className: 'dialog-section-title',
          text: pick(project.commandSnippet.label, lang),
        }),
        createEl('pre', { className: 'dialog-code' }, [
          createEl('code', { text: project.commandSnippet.code }),
        ]),
      ])
    : null;

  const implementationNode = createEl('section', { className: 'dialog-section' }, [
    createEl('h3', { className: 'dialog-section-title', text: t.projects.implementationLabel }),
    createEl(
      'ul',
      { className: 'dialog-list' },
      pick(project.implementation, lang).map((item) => createEl('li', { text: item }))
    ),
  ]);

  const challengesNode = createEl('section', { className: 'dialog-section' }, [
    createEl('h3', { className: 'dialog-section-title', text: t.projects.challengesLabel }),
    ...project.challenges.map((item) =>
      createEl('div', { className: 'challenge-box' }, [
        createEl('p', { className: 'challenge-label', text: t.projects.challengeItem }),
        createEl('p', { className: 'challenge-text', text: pick(item.challenge, lang) }),
        createEl('p', {
          className: 'challenge-label challenge-label-solution',
          text: t.projects.solutionItem,
        }),
        createEl('p', { className: 'challenge-text', text: pick(item.solution, lang) }),
      ])
    ),
  ]);

  const limitationsNode = createEl('section', { className: 'dialog-section dialog-limitations' }, [
    createEl('h3', { className: 'dialog-section-title', text: t.projects.limitationsLabel }),
    createEl(
      'ul',
      { className: 'dialog-list' },
      pick(project.limitations, lang).map((item) => createEl('li', { text: item }))
    ),
  ]);

  body.replaceChildren(
    createEl('header', { className: 'dialog-header' }, [
      createEl('div', {}, [
        createEl('p', { className: 'dialog-year', text: pick(project.year, lang) }),
        createEl('h2', { id: 'project-dialog-title', className: 'dialog-title', text: pick(project.title, lang) }),
      ]),
      createEl('button', {
        type: 'button',
        className: 'dialog-close-btn',
        text: t.projects.closeModal,
        onClick: () => dialog.close(),
      }),
    ]),
    createEl('p', { className: 'dialog-overview', text: pick(project.overview, lang) }),
    linkNodes.length > 0 ? createEl('div', { className: 'dialog-links' }, linkNodes) : null,
    screenshotNode,
    dlNode,
    commandNode,
    implementationNode,
    challengesNode,
    limitationsNode
  );

  dialog.showModal();
}

function openImageLightbox(src, alt) {
  const dialog = document.getElementById('image-dialog');
  const img = document.getElementById('image-dialog-img');
  const caption = document.getElementById('image-dialog-caption');

  img.src = src;
  img.alt = alt;
  caption.textContent = alt;
  dialog.showModal();
}

/* ==========================================================================
   6. Render Section: Skill Matriks (Desktop Table + Mobile List)
   ========================================================================== */
function renderSkillMatrix(lang) {
  const container = document.getElementById('skill-groups');
  container.replaceChildren(...portfolioData.skillMatrix.map((group) =>
    createEl('article', { className: 'skill-group' }, [
      createEl('h3', { className: 'skill-group-title', text: pick(group.layer, lang) }),
      createEl('p', { className: 'skill-group-description', text: pick(group.description, lang) }),
      createEl('ul', { className: 'skill-tags', 'aria-label': pick(group.layer, lang) },
        group.skills.map((skill) => createEl('li', { className: 'skill-tag', text: skill }))
      ),
      createEl('div', { className: 'skill-examples' }, [
        createEl('h4', { text: lang === 'id' ? 'Contoh proyek' : 'Example projects' }),
        createEl('p', { text: pick(group.examples, lang) }),
      ]),
    ])
  ));
}
function renderContact(lang) {
  const t = getDict(lang);
  const { profile } = portfolioData;

  const emailArea = document.getElementById('contact-email-area');
  if (profile.email) {
    const copyBtn = createEl('button', {
      type: 'button',
      className: 'copy-email-btn',
      text: t.contact.copyEmail,
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          copyBtn.textContent = t.contact.copiedEmail;
          setTimeout(() => {
            copyBtn.textContent = getDict(currentLang).contact.copyEmail;
          }, 2000);
        } catch {
          // Clipboard tidak tersedia
        }
      },
    });

    emailArea.replaceChildren(
      createEl('div', { className: 'contact-email-group' }, [
        createEl('a', {
          href: `mailto:${profile.email}`,
          className: 'contact-email-link',
          text: profile.email,
        }),
        copyBtn,
      ])
    );
  } else {
    emailArea.replaceChildren(
      createEl('p', { className: 'contact-todo-note', text: t.contact.todoContactNote })
    );
  }

  const linksEl = document.getElementById('contact-links');
  const linkNodes = [];
  if (profile.githubUrl) {
    linkNodes.push(
      createExternalLink(profile.githubUrl, t.contact.githubLabel, 'contact-text-link')
    );
  }
  if (profile.linkedinUrl) {
    linkNodes.push(
      createExternalLink(profile.linkedinUrl, t.contact.linkedinLabel, 'contact-text-link')
    );
  }
  if (profile.cvUrl) {
    linkNodes.push(createExternalLink(profile.cvUrl, t.contact.downloadCv, 'btn btn-primary'));
  }
  linksEl.replaceChildren(...linkNodes);

  document.getElementById('contact-closing').textContent = pick(profile.closingNote, lang);
}

/* ==========================================================================
   8. Inisialisasi & Event Listeners
   ========================================================================== */
function renderAll(lang) {
  currentLang = lang;
  applyStaticTranslations(lang);
  renderHero(lang);
  renderAboutAndEducation(lang);
  renderCertificates(lang);
  renderProjects(lang);
  renderSkillMatrix(lang);
  renderContact(lang);
}

function setupLanguageSwitcher() {
  const langSwitch = document.getElementById('lang-switch');
  if (!langSwitch) return;

  langSwitch.addEventListener('click', (event) => {
    const btn = event.target.closest('.lang-btn');
    if (!btn) return;
    const nextLang = btn.dataset.lang;
    if (nextLang !== 'id' && nextLang !== 'en') return;

    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Abaikan jika storage tidak tersedia
    }
    renderAll(nextLang);
  });
}

function setupMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-navigation');
  if (!toggleBtn || !mobileNav) return;

  const setMenuOpen = (open) => {
    const t = getDict(currentLang);
    mobileNav.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.textContent = open ? t.nav.menuButtonClose : t.nav.menuButtonOpen;
    toggleBtn.setAttribute('aria-label', open ? t.nav.closeMenu : t.nav.openMenu);
  };

  toggleBtn.addEventListener('click', () => setMenuOpen(mobileNav.hidden));
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

function setupDialogs() {
  const projectDialog = document.getElementById('project-dialog');
  const imageDialog = document.getElementById('image-dialog');
  const imageClose = document.getElementById('image-dialog-close');

  [projectDialog, imageDialog].forEach((dialog) => {
    if (!dialog) return;
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  if (imageClose && imageDialog) {
    imageClose.addEventListener('click', () => imageDialog.close());
  }
}

function init() {
  renderAll(currentLang);
  setupLanguageSwitcher();
  setupMobileMenu();
  setupDialogs();
}

  init();
})();
