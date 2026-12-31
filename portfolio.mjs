import {
  INTERESTS,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from './data.mjs'
import {
  buildMarkDataUrl,
  buildMessageDraft,
  buildStretchedWordmarkSvg,
  computeScrollProgress,
  escapeHtml,
  filterProjects,
  formatIstClock,
  padIndex,
  validatePhotoFile,
} from './logic.mjs'

const PHOTO_STORAGE_KEY = 'sohan_portfolio_profile_photo_v1'
const main = document.querySelector('main')
const footerSlot = document.getElementById('footer-slot')
const lightbox = document.querySelector('dialog.lightbox')
const mobileMenuBtn = document.getElementById('mobile-menu-btn')
const mobileDrawer = document.getElementById('mobile-drawer')
const progressBar = document.getElementById('scroll-progress')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let revealObserver = null

let activeFilter = 'all'
let currentRoute = { page: 'home', projectId: null }
let lightboxIndex = 0
let savedPhotoDataUrl = loadSavedPhoto()

const ICONS = {
  arrowUpRight:
    '<svg class="arrow-up-right" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12L12 4M6 4h6v6"/></svg>',
  github:
    '<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  linkedin:
    '<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"/></svg>',
  instagram:
    '<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.84a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/></svg>',
  x: '<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24H16.17l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>',
}

function loadSavedPhoto() {
  try {
    const value = localStorage.getItem(PHOTO_STORAGE_KEY)
    return value && value.startsWith('data:image/') ? value : ''
  } catch {
    return ''
  }
}

function savePhoto(dataUrl) {
  try {
    if (dataUrl) {
      localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl)
    } else {
      localStorage.removeItem(PHOTO_STORAGE_KEY)
    }
    return true
  } catch {
    return false
  }
}

function setDocumentTheme(surface = '#f7f5ee', color = '#141311') {
  document.documentElement.style.setProperty('--surface', surface)
  document.documentElement.style.setProperty('--color', color)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = surface
  const logo = document.querySelector('.brand-mark')
  if (logo) {
    logo.src = buildMarkDataUrl(color, surface)
  }
}

function renderPortraitInner() {
  const src = savedPhotoDataUrl || PROFILE.defaultPhoto
  if (src) {
    return `<img class="portrait-img" src="${escapeHtml(src)}" alt="Profile photograph of ${escapeHtml(PROFILE.fullName)}" />`
  }
  return `
    <div class="portrait-placeholder">
      <span class="portrait-monogram" aria-hidden="true">SK</span>
      <span class="portrait-label">${escapeHtml(PROFILE.fullName)}</span>
      <span class="portrait-hint">Upload your photograph to personalize this space.</span>
    </div>
  `
}

function renderProjectCard(project, index) {
  const fullIndex = PROJECTS.findIndex((p) => p.id === project.id)
  const techLine =
    project.technologies.length > 0
      ? `<p class="project-tech">${project.technologies.map(escapeHtml).join(' · ')}</p>`
      : `<p class="project-tech">Playlist-based learning application</p>`

  return `
    <article class="project-card" data-project-id="${escapeHtml(project.id)}">
      <div class="project-media-wrap">
        <a href="#case/${escapeHtml(project.id)}" class="project-media-btn" aria-label="Read overview for ${escapeHtml(project.title)}">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" />
        </a>
        <button type="button" class="zoom-hint card-zoom-btn" data-open-lightbox="${fullIndex}" aria-label="Preview full image for ${escapeHtml(project.title)}">+</button>
      </div>
      <div class="project-meta-line">
        <span>${padIndex(index + 1)} / ${escapeHtml(project.domain)}</span>
        <span>${escapeHtml(project.wordmark || project.shortTitle)}</span>
      </div>
      <h3 class="project-title">
        <a href="#case/${escapeHtml(project.id)}">${escapeHtml(project.title)}</a>
      </h3>
      <p class="project-desc">${escapeHtml(project.description)}</p>
      ${techLine}
      <div class="project-actions">
        <a href="#case/${escapeHtml(project.id)}" class="btn-link">
          Read overview ${ICONS.arrowUpRight}
        </a>
        <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn-outline-dark">
          ${ICONS.github} View on GitHub
        </a>
      </div>
    </article>
  `
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <strong>${escapeHtml(PROFILE.brand)}</strong>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(PROFILE.fullName)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(PROFILE.location)}</span>
        </div>
        <div class="footer-socials" aria-label="Social profiles">
          ${SOCIAL_LINKS.map(
            (link) => `
              <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(link.label)}">
                ${ICONS[link.id]}
                <span>${escapeHtml(link.label === 'X (Twitter)' ? 'X' : link.label)}</span>
              </a>
            `,
          ).join('')}
        </div>
        <a href="#home" class="footer-top" data-scroll-top>Back to top ↑</a>
      </div>
    </footer>
  `
}

function renderHome() {
  const filtered = filterProjects(PROJECTS, activeFilter)

  return `
    <section id="home" class="hero" aria-label="Introduction">
      <div class="container monograph-container">

        <nav class="case-chapters home-chapters" aria-label="Section index">
          <div class="case-chapter-links">
            <a href="#about" class="case-chapter-link">About</a>
            <a href="#skills" class="case-chapter-link">Skills</a>
            <a href="#projects" class="case-chapter-link">Projects</a>
            <a href="#contact" class="case-chapter-link">Contact</a>
          </div>
          <a href="#home" class="case-top-arrow" data-scroll-top aria-label="Scroll to top">↑</a>
        </nav>

        <div class="case-folio hero-folio" aria-label="Developer metadata">
          <span>${escapeHtml(PROFILE.title)}</span>
          <span>${escapeHtml(PROFILE.location)}</span>
          <span class="hero-clock-wrap">
            <span class="clock-dial" aria-hidden="true"></span>
            <time id="ist-clock" aria-label="Current time in Bengaluru"></time>
          </span>
        </div>

        <div class="hero-statement-block">
          <h1 class="hero-statement">${escapeHtml(PROFILE.heroHeading)}</h1>
          <p class="hero-description">${escapeHtml(PROFILE.heroDescription)}</p>
          <p class="hero-tagline">“${escapeHtml(PROFILE.tagline)}”</p>
          <div class="hero-actions">
            <a href="#projects" class="btn-primary-dark">Explore My Projects</a>
            <a href="#contact" class="btn-link">Get In Touch ${ICONS.arrowUpRight}</a>
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="section about-section" aria-labelledby="about-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">01 · Profile</span>
            <h2 id="about-heading" class="section-title">About Me</h2>
          </div>
          <p class="section-lead">${escapeHtml(PROFILE.tagline)}</p>
        </div>

        <div class="about-grid">
          <div class="photo-panel">
            <div class="portrait-frame" id="portrait-container">
              ${renderPortraitInner()}
            </div>
            <div class="photo-actions">
              <input type="file" id="photo-upload-input" accept="image/*" hidden aria-hidden="true" tabindex="-1" />
              <button type="button" class="btn-outline" id="photo-upload-btn">
                ${savedPhotoDataUrl || PROFILE.defaultPhoto ? 'Replace photo' : 'Upload photo'}
              </button>
              <button
                type="button"
                class="btn-outline"
                id="photo-remove-btn"
                ${savedPhotoDataUrl ? '' : 'hidden'}
              >
                Reset photo
              </button>
            </div>
            <p class="photo-status" id="photo-status" role="status" aria-live="polite"></p>
          </div>

          <div class="about-content">
            <h3 class="about-headline">${escapeHtml(PROFILE.fullName)} — ${escapeHtml(PROFILE.education.academicYear)} CSE Student in Bengaluru.</h3>
            <div class="about-paragraphs">
              ${PROFILE.aboutParagraphs.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
            </div>
            <div class="goal-block">
              <h3>Career Goal</h3>
              <p>${escapeHtml(PROFILE.careerGoal)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="education" class="section education-section" aria-labelledby="education-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">02 · Academic Background</span>
            <h2 id="education-heading" class="section-title">Education</h2>
          </div>
        </div>

        <div class="edu-row">
          <div class="edu-period-col">
            <div class="edu-period">${escapeHtml(PROFILE.education.period)}</div>
            <span class="edu-year-note">Current Academic Year: ${escapeHtml(PROFILE.education.academicYear)}</span>
          </div>
          <div>
            <h3 class="edu-college">${escapeHtml(PROFILE.education.institution)}</h3>
          </div>
          <div>
            <p class="edu-degree">${escapeHtml(PROFILE.education.degree)}</p>
            <p class="edu-location">${escapeHtml(PROFILE.education.location)}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="skills" class="section skills-section" aria-labelledby="skills-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">03 · Learning Stack</span>
            <h2 id="skills-heading" class="section-title">Technologies I'm Exploring</h2>
          </div>
          <p class="section-lead">
            Languages, tools, and computer science areas I have explored or am currently learning through coursework and personal projects.
          </p>
        </div>

        <div class="skills-grid">
          ${SKILL_CATEGORIES.map(
            (cat) => `
              <div class="skill-group">
                <div class="skill-group-head">
                  <span class="skill-index">${escapeHtml(cat.index)}.</span>
                  <h3>${escapeHtml(cat.title)}</h3>
                </div>
                <p class="skill-note">${escapeHtml(cat.note)}</p>
                <p class="skill-items">
                  ${cat.items.map(escapeHtml).join('<span class="skill-sep" aria-hidden="true">·</span>')}
                </p>
              </div>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    <section id="projects" class="section projects-section" aria-labelledby="projects-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">04 · Selected Work</span>
            <h2 id="projects-heading" class="section-title">Featured Projects</h2>
          </div>
          <p class="section-lead">
            Academic experiments and personal builds across Java networking, deep learning, full-stack web apps, and frontend interfaces.
          </p>
        </div>

        <div class="filter-bar" role="group" aria-label="Filter projects by category">
          ${PROJECT_FILTERS.map((filter) => {
            const count = filterProjects(PROJECTS, filter.id).length
            return `
              <button
                type="button"
                class="filter-btn"
                data-filter="${escapeHtml(filter.id)}"
                aria-pressed="${filter.id === activeFilter}"
              >
                ${escapeHtml(filter.label)}
                <span class="filter-count">(${count})</span>
              </button>
            `
          }).join('')}
        </div>

        <div class="projects-grid" id="projects-grid" aria-live="polite">
          ${
            filtered.length
              ? filtered.map((p, i) => renderProjectCard(p, i)).join('')
              : `<div class="empty-filter"><p>No projects match this filter yet.</p></div>`
          }
        </div>
      </div>
    </section>

    <section id="interests" class="section interests-section" aria-labelledby="interests-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">05 · Curiosity</span>
            <h2 id="interests-heading" class="section-title">What I'm Exploring</h2>
          </div>
          <p class="section-lead">
            Topics that keep me reading documentation, experimenting with small builds, and sharpening fundamentals.
          </p>
        </div>

        <div class="interests-grid">
          ${INTERESTS.map(
            (item) => `
              <div class="interest-item">
                <span class="interest-index">${escapeHtml(item.index)}.</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </div>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    <section id="contact" class="section contact-section" aria-labelledby="contact-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">06 · Connect</span>
            <h2 id="contact-heading" class="section-title">Contact Me</h2>
          </div>
          <p class="section-lead">
            Always glad to connect about Java development, software engineering projects, or learning ideas.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-info">
            <h3 class="contact-headline">Let's build something thoughtful.</h3>
            <p class="contact-copy">
              Reach out on GitHub, LinkedIn, Instagram, or X—or draft a quick message with the postcard form to copy and send wherever you prefer.
            </p>
            <ul class="social-list" aria-label="Social and professional links">
              ${SOCIAL_LINKS.map(
                (link) => `
                  <li class="social-item">
                    <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                      <span class="social-left">
                        ${ICONS[link.id]}
                        <span>
                          <span class="social-name">${escapeHtml(link.label)}</span>
                          <span class="social-handle">${escapeHtml(link.handle)}</span>
                        </span>
                      </span>
                      ${ICONS.arrowUpRight}
                    </a>
                  </li>
                `,
              ).join('')}
            </ul>
          </div>

          <form class="postcard" id="contact-form" novalidate>
            <div class="postcard-head">
              <h3>Send a note</h3>
              <span class="postcard-meta">${escapeHtml(PROFILE.location)}</span>
            </div>

            <div class="field">
              <label for="sender-name">Your name</label>
              <input id="sender-name" name="sender" type="text" maxlength="80" autocomplete="name" placeholder="Enter your name" required />
            </div>

            <div class="field">
              <label for="msg-subject">Topic</label>
              <select id="msg-subject" name="subject">
                <option value="Project collaboration">Project collaboration</option>
                <option value="Java & software engineering">Java &amp; software engineering</option>
                <option value="Connecting & networking">Connecting &amp; networking</option>
                <option value="General hello">General hello</option>
              </select>
            </div>

            <div class="field">
              <label for="msg-body">Message</label>
              <textarea id="msg-body" name="note" rows="4" maxlength="900" placeholder="Share a quick note about what you're working on..." required></textarea>
            </div>

            <div class="postcard-actions">
              <button type="submit" class="btn-primary-dark">Copy message</button>
              <button type="reset" class="btn-link">Clear form</button>
            </div>

            <p class="form-status" id="contact-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>
  `
}

function renderCaseStudy(project) {
  const index = PROJECTS.findIndex((p) => p.id === project.id)
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const wordmark = project.wordmark || project.shortTitle
  const stackLine = project.technologies.length
    ? project.technologies.map(escapeHtml).join('<span class="case-sep" aria-hidden="true">·</span>')
    : 'Playlist-based learning application'

  return `
    <article class="case-page" aria-labelledby="case-heading">
      <div class="container case-container">
        <div class="case-top">
          <a href="#projects" class="btn-link" data-return-projects>← Return to projects</a>
          <span class="case-counter">${padIndex(index + 1)} / ${padIndex(PROJECTS.length)}</span>
        </div>

        <header class="case-masthead">
          <h1 id="case-heading" class="sr-only">${escapeHtml(project.title)}</h1>
          <div class="case-wordmark" aria-hidden="true">
            ${buildStretchedWordmarkSvg(wordmark)}
          </div>
        </header>

        <figure class="case-hero-figure">
          <button type="button" class="case-zoom-btn" data-open-lightbox="${index}" aria-label="View full artwork for ${escapeHtml(project.title)}">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" />
            <span class="zoom-hint" aria-hidden="true">+</span>
          </button>
          <figcaption class="case-caption">${escapeHtml(project.caption || project.domain)}</figcaption>
        </figure>

        <nav class="case-chapters" aria-label="Case study sections">
          <div class="case-chapter-links">
            <button type="button" class="case-chapter-btn" data-case-jump="case-overview" aria-current="true">Overview</button>
            <button type="button" class="case-chapter-btn" data-case-jump="case-details">Details</button>
            <button type="button" class="case-chapter-btn" data-case-jump="case-stack">Stack</button>
            <button type="button" class="case-chapter-btn" data-case-jump="case-links">Links</button>
          </div>
          <button type="button" class="case-top-arrow" data-case-top aria-label="Scroll to top of case study">↑</button>
        </nav>

        <div class="case-folio" aria-label="Project metadata">
          <span>${escapeHtml(wordmark)}</span>
          <span>${escapeHtml(project.domain)}</span>
          <span>${escapeHtml(PROFILE.location)}</span>
        </div>

        <p class="case-statement">${escapeHtml(project.statement || project.description)}</p>

        <section id="case-overview" class="case-chapter-section">
          <div class="case-section-label">01 · Overview</div>
          <div class="case-section-body">
            <h2 class="case-full-title">${escapeHtml(project.title)}</h2>
            <p class="case-lead">${escapeHtml(project.description)}</p>
            <p class="case-overview">${escapeHtml(project.overview)}</p>
          </div>
        </section>

        <section id="case-details" class="case-chapter-section">
          <div class="case-section-label">02 · Highlights</div>
          <div class="case-section-body">
            <ul class="case-highlights">
              ${project.highlights
                .map((h, i) => `<li><span class="case-hl-index">${padIndex(i + 1)}.</span><span>${escapeHtml(h)}</span></li>`)
                .join('')}
            </ul>
          </div>
        </section>

        <section id="case-stack" class="case-chapter-section">
          <div class="case-section-label">${project.technologies.length ? '03 · Technologies' : '03 · Format'}</div>
          <div class="case-section-body">
            <p class="case-stack-list">${stackLine}</p>
          </div>
        </section>

        <section id="case-links" class="case-chapter-section">
          <div class="case-section-label">04 · Links</div>
          <div class="case-section-body case-links-body">
            <dl class="case-dl-row">
              <div>
                <dt>Focus Area</dt>
                <dd>${escapeHtml(project.domain)}</dd>
              </div>
              <div>
                <dt>Author</dt>
                <dd>${escapeHtml(PROFILE.fullName)}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>${escapeHtml(PROFILE.location)}</dd>
              </div>
            </dl>
            <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="case-cta">
              ${ICONS.github} View on GitHub ${ICONS.arrowUpRight}
            </a>
          </div>
        </section>

        <a href="#case/${escapeHtml(next.id)}" class="case-next">
          <span class="case-next-label">Up next →</span>
          <span class="case-next-title">${escapeHtml(next.wordmark || next.title)}</span>
        </a>
      </div>
    </article>
  `
}

function updateClock() {
  const el = document.getElementById('ist-clock')
  const dial = document.querySelector('.clock-dial')
  if (!el || !dial) return
  const { timeText, hourAngle, minuteAngle } = formatIstClock(new Date(), PROFILE.timeZone)
  el.textContent = `${timeText} IST`
  dial.style.setProperty('--h', `${hourAngle}deg`)
  dial.style.setProperty('--m', `${minuteAngle}deg`)
}

function attachImageFallbacks() {
  document.querySelectorAll('img').forEach((img) => {
    if (img.dataset.fallbackBound) return
    img.dataset.fallbackBound = '1'
    img.addEventListener('error', () => {
      const parent = img.parentElement
      if (!parent || img.classList.contains('brand-mark') || img.classList.contains('portrait-img')) return
      img.style.display = 'none'
      if (!parent.querySelector('.media-fallback')) {
        const div = document.createElement('div')
        div.className = 'media-fallback'
        div.textContent = img.alt ? img.alt.slice(0, 28) : PROFILE.brand
        parent.appendChild(div)
      }
    })
  })
}

function openLightbox(index) {
  lightboxIndex = (index + PROJECTS.length) % PROJECTS.length
  const p = PROJECTS[lightboxIndex]
  const imgEl = lightbox.querySelector('img')
  lightbox.querySelector('.lightbox-title').textContent = p.shortTitle
  lightbox.querySelector('.lightbox-caption').textContent =
    `${padIndex(lightboxIndex + 1)} / ${padIndex(PROJECTS.length)} — ${p.title}`
  imgEl.src = p.image
  imgEl.alt = p.imageAlt
  if (!lightbox.open) lightbox.showModal()
}

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the selected image.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('The selected file is not a valid image.'))
      img.onload = () => {
        const maxSide = 800
        let { width, height } = img
        if (width > maxSide || height > maxSide) {
          const scale = maxSide / Math.max(width, height)
          width = Math.round(width * scale)
          height = Math.round(height * scale)
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.86))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

async function handlePhotoUpload(input) {
  const statusEl = document.getElementById('photo-status')
  const file = input.files?.[0]
  const check = validatePhotoFile(file)
  if (!check.valid) {
    if (statusEl) statusEl.textContent = check.error
    input.value = ''
    return
  }

  try {
    if (statusEl) statusEl.textContent = 'Saving photo...'
    const dataUrl = await compressImageToDataUrl(file)
    const ok = savePhoto(dataUrl)
    savedPhotoDataUrl = dataUrl
    const container = document.getElementById('portrait-container')
    if (container) container.innerHTML = renderPortraitInner()
    const removeBtn = document.getElementById('photo-remove-btn')
    if (removeBtn) removeBtn.hidden = false
    const uploadBtn = document.getElementById('photo-upload-btn')
    if (uploadBtn) uploadBtn.textContent = 'Replace photo'
    if (statusEl) {
      statusEl.textContent = ok
        ? 'Photo updated and saved locally in your browser.'
        : 'Photo updated for this session (browser storage is full).'
    }
  } catch (err) {
    if (statusEl) statusEl.textContent = err.message || 'Could not load image.'
  } finally {
    input.value = ''
  }
}

function handlePhotoRemove() {
  savedPhotoDataUrl = ''
  savePhoto('')
  const container = document.getElementById('portrait-container')
  if (container) container.innerHTML = renderPortraitInner()
  const removeBtn = document.getElementById('photo-remove-btn')
  if (removeBtn) removeBtn.hidden = true
  const uploadBtn = document.getElementById('photo-upload-btn')
  if (uploadBtn) uploadBtn.textContent = PROFILE.defaultPhoto ? 'Replace photo' : 'Upload photo'
  const statusEl = document.getElementById('photo-status')
  if (statusEl) {
    statusEl.textContent = PROFILE.defaultPhoto
      ? 'Restored your default photograph.'
      : 'Photo removed. Default monogram restored.'
  }
}

function parseRoute(hash) {
  const raw = String(hash || '').replace(/^#/, '')
  if (raw.startsWith('case/')) {
    const id = raw.slice(5)
    if (PROJECTS.some((p) => p.id === id)) {
      return { page: 'case', projectId: id }
    }
  }
  return { page: 'home', section: raw || 'home' }
}

function highlightNav(activeSection) {
  document.querySelectorAll('.main-nav a').forEach((a) => {
    const match = a.getAttribute('href') === `#${activeSection}`
    if (match) a.setAttribute('aria-current', 'true')
    else a.removeAttribute('aria-current')
  })
}

function closeMobileDrawer() {
  if (!mobileDrawer || !mobileMenuBtn) return
  mobileDrawer.hidden = true
  mobileMenuBtn.setAttribute('aria-expanded', 'false')
  mobileMenuBtn.textContent = 'Menu'
}

function renderRoute(scrollToSection = true) {
  closeMobileDrawer()
  const nextRoute = parseRoute(location.hash)
  const wasCase = currentRoute.page === 'case'
  currentRoute = nextRoute

  if (nextRoute.page === 'case') {
    const project = PROJECTS.find((p) => p.id === nextRoute.projectId)
    document.body.dataset.page = 'case'
    setDocumentTheme(project.surface, project.color)
    document.title = `${project.title} — ${PROFILE.brand}`
    main.innerHTML = renderCaseStudy(project)
    if (footerSlot) footerSlot.innerHTML = renderFooter()
    highlightNav('projects')
    attachImageFallbacks()
    window.scrollTo({ top: 0, behavior: 'instant' })
    setupScrollFlow()
    updateScrollEffects()
    main.focus({ preventScroll: true })
    return
  }

  document.body.dataset.page = 'home'
  setDocumentTheme('#f7f5ee', '#141311')
  document.title = `${PROFILE.brand} — ${PROFILE.fullName}`

  if (wasCase || !main.querySelector('#home')) {
    main.innerHTML = renderHome()
    if (footerSlot) footerSlot.innerHTML = renderFooter()
    updateClock()
    attachImageFallbacks()
    setupScrollFlow()
    updateScrollEffects()
  }

  if (scrollToSection && nextRoute.section) {
    const target = document.getElementById(nextRoute.section)
    if (target) {
      target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' })
      highlightNav(nextRoute.section)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      highlightNav('home')
    }
  }
}

function updateScrollEffects() {
  const ratio = computeScrollProgress(
    window.scrollY,
    document.documentElement.scrollHeight,
    window.innerHeight,
  )
  if (progressBar) {
    progressBar.style.transform = `scaleX(${ratio})`
  }
  if (!reduced.matches) {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.classList.add('is-visible')
        revealObserver?.unobserve(el)
      }
    })
  }
  if (!reduced.matches && currentRoute.page === 'case') {
    const heroImg = document.querySelector('.case-zoom-btn img')
    const heroPlate = document.querySelector('.case-zoom-btn')
    if (heroImg && heroPlate) {
      const rect = heroPlate.getBoundingClientRect()
      const maxShift = 28
      const travel = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)))
      heroImg.style.transform = `translate3d(0, ${(travel * maxShift).toFixed(1)}px, 0) scale(1.06)`
    }
  }
}

function setupScrollFlow(root = main) {
  const selectors = [
    '.section-header',
    '.about-grid .photo-panel',
    '.about-content',
    '.edu-row',
    '.skill-group',
    '.project-card',
    '.interest-item',
    '.contact-info',
    '.postcard',
    '.case-hero-figure',
    '.case-folio',
    '.case-statement',
    '.case-chapter-section',
    '.case-highlights li',
    '.case-next',
  ]
  const targets = [...root.querySelectorAll(selectors.join(','))]
  if (!targets.length) return

  if (reduced.matches || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => {
      el.classList.add('reveal', 'is-visible')
      el.style.removeProperty('--reveal-delay')
    })
    return
  }

  if (root === main && revealObserver) {
    revealObserver.disconnect()
    revealObserver = null
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    )
  }

  const groupCounts = new WeakMap()
  targets.forEach((el) => {
    el.classList.add('reveal')
    const parent = el.parentElement
    const idx = parent ? groupCounts.get(parent) || 0 : 0
    if (parent) groupCounts.set(parent, idx + 1)
    el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 65}ms`)

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible')
    } else {
      el.classList.remove('is-visible')
      revealObserver.observe(el)
    }
  })
}

document.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.close()
    return
  }

  const filterBtn = event.target.closest('[data-filter]')
  if (filterBtn) {
    activeFilter = filterBtn.dataset.filter
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === activeFilter))
    })
    const grid = document.getElementById('projects-grid')
    if (grid) {
      const filtered = filterProjects(PROJECTS, activeFilter)
      grid.innerHTML = filtered.length
        ? filtered.map((p, i) => renderProjectCard(p, i)).join('')
        : `<div class="empty-filter"><p>No projects match this filter yet.</p></div>`
      attachImageFallbacks()
      setupScrollFlow(grid)
      updateScrollEffects()
    }
    return
  }

  const openBtn = event.target.closest('[data-open-lightbox]')
  if (openBtn) {
    openLightbox(Number(openBtn.dataset.openLightbox))
    return
  }

  const photoBtn = event.target.closest('[data-photo]')
  if (photoBtn) {
    openLightbox(lightboxIndex + Number(photoBtn.dataset.photo))
    return
  }

  if (event.target.closest('[data-close]')) {
    lightbox.close()
    return
  }

  if (event.target.closest('#mobile-menu-btn')) {
    const isHidden = mobileDrawer.hidden
    mobileDrawer.hidden = !isHidden
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden))
    mobileMenuBtn.textContent = isHidden ? 'Close' : 'Menu'
    return
  }

  if (event.target.closest('#photo-upload-btn')) {
    document.getElementById('photo-upload-input')?.click()
    return
  }

  if (event.target.closest('#photo-remove-btn')) {
    handlePhotoRemove()
    return
  }

  const caseJumpBtn = event.target.closest('[data-case-jump]')
  if (caseJumpBtn) {
    const targetId = caseJumpBtn.dataset.caseJump
    const targetEl = document.getElementById(targetId)
    if (targetEl) {
      caseSpyLockedUntil = Date.now() + 700
      document.querySelectorAll('.case-chapter-btn').forEach((btn) => {
        if (btn === caseJumpBtn) btn.setAttribute('aria-current', 'true')
        else btn.removeAttribute('aria-current')
      })
      targetEl.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' })
    }
    return
  }

  if (event.target.closest('[data-case-top]')) {
    caseSpyLockedUntil = Date.now() + 700
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' })
    document.querySelectorAll('.case-chapter-btn').forEach((btn) => {
      if (btn.dataset.caseJump === 'case-overview') btn.setAttribute('aria-current', 'true')
      else btn.removeAttribute('aria-current')
    })
    return
  }

  const scrollTopLink = event.target.closest('[data-scroll-top]')
  if (scrollTopLink) {
    event.preventDefault()
    if (currentRoute.page === 'case') {
      location.hash = 'home'
    } else {
      window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' })
    }
    return
  }

  const navLink = event.target.closest('a[href^="#"]')
  if (navLink && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    const targetHash = navLink.getAttribute('href')
    if (!targetHash || targetHash === '#') return
    event.preventDefault()
    if (location.hash !== targetHash) {
      history.pushState(null, '', targetHash)
    }
    renderRoute(true)
  }
})

document.addEventListener('change', (event) => {
  if (event.target && event.target.id === 'photo-upload-input') {
    handlePhotoUpload(event.target)
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
    closeMobileDrawer()
    mobileMenuBtn?.focus()
  }
  if (lightbox.open) {
    if (event.key === 'ArrowRight') openLightbox(lightboxIndex + 1)
    if (event.key === 'ArrowLeft') openLightbox(lightboxIndex - 1)
  }
})

main.addEventListener('submit', async (event) => {
  if (event.target.id !== 'contact-form') return
  event.preventDefault()
  const statusEl = document.getElementById('contact-status')
  const formData = new FormData(event.target)
  const draft = buildMessageDraft({
    sender: formData.get('sender'),
    subject: formData.get('subject'),
    note: formData.get('note'),
  })

  if (!draft.valid) {
    if (statusEl) {
      statusEl.textContent = draft.error
      statusEl.classList.add('is-error')
    }
    return
  }

  if (statusEl) statusEl.classList.remove('is-error')
  try {
    await navigator.clipboard.writeText(draft.fullText)
    if (statusEl) {
      statusEl.textContent = 'Message copied to clipboard! Paste it into LinkedIn, X, or email to send.'
    }
  } catch {
    if (statusEl) {
      statusEl.textContent = `Draft ready to copy:\n\n${draft.fullText}`
    }
  }
})

main.addEventListener('reset', () => {
  const statusEl = document.getElementById('contact-status')
  if (statusEl) {
    statusEl.textContent = ''
    statusEl.classList.remove('is-error')
  }
})

window.addEventListener('hashchange', () => renderRoute(true))
window.addEventListener('popstate', () => renderRoute(true))

const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'interests', 'contact']
const caseSectionIds = ['case-overview', 'case-details', 'case-stack', 'case-links']
let caseSpyLockedUntil = 0
let scrollRaf = 0
window.addEventListener(
  'scroll',
  () => {
    if (scrollRaf) return
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0
      updateScrollEffects()
      if (currentRoute.page === 'case') {
        if (Date.now() < caseSpyLockedUntil) return
        const caseMarker = 180
        let activeCase = 'case-overview'
        for (const id of caseSectionIds) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= caseMarker) activeCase = id
        }
        document.querySelectorAll('.case-chapter-btn').forEach((btn) => {
          if (btn.dataset.caseJump === activeCase) btn.setAttribute('aria-current', 'true')
          else btn.removeAttribute('aria-current')
        })
        return
      }
      const marker = window.innerHeight * 0.35
      let active = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= marker) active = id
      }
      highlightNav(active)
    })
  },
  { passive: true },
)
window.addEventListener('resize', updateScrollEffects, { passive: true })

renderRoute(Boolean(location.hash))
updateClock()
const timer = setInterval(updateClock, 15000)
window.addEventListener('pagehide', () => clearInterval(timer))
