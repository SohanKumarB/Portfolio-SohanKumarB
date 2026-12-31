export const MAX_PHOTO_BYTES = 8 * 1024 * 1024

export function filterProjects(projects, category = 'all') {
  if (!Array.isArray(projects)) return []
  const normalized = String(category || 'all').toLowerCase()
  if (normalized === 'all') return [...projects]
  return projects.filter(
    (project) => Array.isArray(project.categories) && project.categories.includes(normalized),
  )
}

export function validatePhotoFile(file) {
  if (!file) {
    return { valid: false, error: 'Please select an image file.' }
  }
  if (!file.type || !file.type.startsWith('image/')) {
    return { valid: false, error: 'Only image files (JPG, PNG, WebP, GIF) are supported.' }
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return { valid: false, error: 'Please choose an image smaller than 8 MB.' }
  }
  return { valid: true, error: '' }
}

export function buildMessageDraft({ sender = '', subject = 'General hello', note = '' } = {}) {
  const cleanName = String(sender).trim()
  const cleanSubject = String(subject).trim() || 'General hello'
  const cleanNote = String(note).trim()

  if (!cleanName) {
    return { valid: false, error: 'Please enter your name.', subject: cleanSubject, body: '' }
  }
  if (cleanNote.length < 5) {
    return {
      valid: false,
      error: 'Please write a short message (at least 5 characters).',
      subject: cleanSubject,
      body: '',
    }
  }

  const body = `Hi Sohan,\n\n${cleanNote}\n\n— ${cleanName}`
  return {
    valid: true,
    error: '',
    subject: cleanSubject,
    body,
    fullText: `Subject: ${cleanSubject}\n\n${body}`,
  }
}

export function formatIstClock(date = new Date(), timeZone = 'Asia/Kolkata') {
  const safeDate = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date()
  const timeText = safeDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone,
  })
  const parts = safeDate
    .toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    })
    .split(':')
    .map(Number)
  const [hours24, minutes] = parts
  const hourAngle = ((hours24 % 12) * 30 + minutes * 0.5)
  const minuteAngle = minutes * 6
  return { timeText, hourAngle, minuteAngle }
}

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function buildMarkDataUrl(bg = '#fff2a9', ink = '#10100f') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="14" fill="${escapeHtml(bg)}"/><path d="M22 18L11 32l11 14" fill="none" stroke="${escapeHtml(ink)}" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="miter"/><path d="M42 18l11 14-11 14" fill="none" stroke="${escapeHtml(ink)}" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="miter"/><path d="M35.5 16l-7 32" fill="none" stroke="${escapeHtml(ink)}" stroke-width="5.5" stroke-linecap="square"/></svg>`
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

export function padIndex(n) {
  return String(n).padStart(2, '0')
}

export function buildStretchedWordmarkSvg(text = '') {
  const clean = String(text || '').trim().toUpperCase()
  if (!clean) return ''
  const safeText = escapeHtml(clean)
  const textLength = 992
  return `<svg class="case-wordmark-svg" viewBox="0 0 1000 184" preserveAspectRatio="xMidYMid meet" role="presentation" aria-hidden="true"><text x="500" y="160" text-anchor="middle" textLength="${textLength}" lengthAdjust="spacingAndGlyphs" fill="currentColor">${safeText}</text></svg>`
}

export function computeScrollProgress(scrollY = 0, scrollHeight = 0, innerHeight = 0) {
  const maxScroll = Math.max(0, Number(scrollHeight) - Number(innerHeight))
  if (maxScroll <= 0) return 0
  const ratio = Number(scrollY) / maxScroll
  return Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0))
}


