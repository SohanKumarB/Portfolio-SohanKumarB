import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PROFILE,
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

test('data integrity matches Sohan Kumar B. brief with zero placeholder copy', () => {
  assert.equal(PROFILE.fullName, 'Sohan Kumar B.')
  assert.equal(PROFILE.brand, 'sohan_kumar.dev')
  assert.equal(PROFILE.location, 'Bengaluru, India')
  assert.equal(PROFILE.education.institution, 'MVJ College of Engineering')
  assert.equal(PROFILE.education.period, '2024–2028')
  assert.equal(PROJECTS.length, 7)
  assert.equal(SKILL_CATEGORIES.length, 4)
  assert.equal(SOCIAL_LINKS.length, 4)

  const requiredGithubUrls = [
    'https://github.com/SohanKumarB/Chest-x-ray-Abnormalities-Detection',
    'https://github.com/SohanKumarB/TCP-Communication-Analyzer',
    'https://github.com/SohanKumarB/VYBE',
    'https://github.com/SohanKumarB/3D-Movie-Booking-System',
    'https://github.com/SohanKumarB/StudentManagementSystem',
    'https://github.com/SohanKumarB/MyTube',
    'https://github.com/SohanKumarB/DATATHON_project-Diabetes_Risk_Intelligence',
  ]
  for (const url of requiredGithubUrls) {
    assert.ok(
      PROJECTS.some((p) => p.github === url),
      `Missing project URL: ${url}`,
    )
  }

  const serialized = JSON.stringify({ PROFILE, PROJECTS, SKILL_CATEGORIES, SOCIAL_LINKS })
  assert.doesNotMatch(serialized, /Tamsin|Brooklyn|Offbeat|Pulp|Bloom/i)
})

test('MyTube does not invent unrequested technology tags', () => {
  const mytube = PROJECTS.find((p) => p.id === 'mytube')
  assert.ok(mytube)
  assert.deepEqual(mytube.technologies, [])
})

test('filterProjects filters accurately across multi-category projects', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 7)
  assert.deepEqual(
    filterProjects(PROJECTS, 'ai').map((p) => p.id),
    ['chest-xray', 'diabetes-risk'],
  )
  assert.deepEqual(
    filterProjects(PROJECTS, 'java').map((p) => p.id),
    ['tcp-analyzer', 'movie-booking', 'student-mgmt'],
  )
  assert.deepEqual(
    filterProjects(PROJECTS, 'web').map((p) => p.id),
    ['vybe', 'movie-booking', 'mytube', 'diabetes-risk'],
  )
  assert.equal(filterProjects(PROJECTS, 'unknown').length, 0)
})

test('validatePhotoFile accepts valid images and rejects bad inputs', () => {
  assert.equal(validatePhotoFile({ type: 'image/png', size: 120000 }).valid, true)
  assert.equal(validatePhotoFile({ type: 'application/pdf', size: 5000 }).valid, false)
  assert.equal(validatePhotoFile({ type: 'image/jpeg', size: 9 * 1024 * 1024 }).valid, false)
  assert.equal(validatePhotoFile(null).valid, false)
})

test('buildMessageDraft validates name and message and builds clean text', () => {
  assert.equal(buildMessageDraft({ sender: '', note: 'Hello there' }).valid, false)
  assert.equal(buildMessageDraft({ sender: 'Asha', note: 'Hi' }).valid, false)
  const draft = buildMessageDraft({
    sender: 'Asha',
    subject: 'Project collaboration',
    note: 'Would love to collaborate on a Java backend project.',
  })
  assert.equal(draft.valid, true)
  assert.match(draft.fullText, /Subject: Project collaboration/)
  assert.match(draft.body, /Hi Sohan,/)
  assert.match(draft.body, /— Asha$/)
})

test('formatIstClock computes IST time and analog hand angles deterministically', () => {
  // 2026-06-01T09:00:00Z === 14:30 IST (2:30 PM)
  const result = formatIstClock(new Date('2026-06-01T09:00:00Z'), 'Asia/Kolkata')
  assert.match(result.timeText, /2:30/)
  assert.equal(result.hourAngle, 75) // 2*30 + 30*0.5
  assert.equal(result.minuteAngle, 180) // 30*6
})

test('escapeHtml, padIndex, and buildMarkDataUrl behave cleanly', () => {
  assert.equal(escapeHtml('<a href="x">\'&</a>'), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&lt;/a&gt;')
  assert.equal(padIndex(3), '03')
  assert.equal(padIndex(12), '12')
  const svgUrl = buildMarkDataUrl('#000000', '#ffffff')
  assert.ok(svgUrl.startsWith('data:image/svg+xml,'))
  assert.ok(decodeURIComponent(svgUrl).includes('#ffffff'))
})

test('buildStretchedWordmarkSvg escapes text and renders wide uppercase SVG', () => {
  const svg = buildStretchedWordmarkSvg('mytube')
  assert.match(svg, /<svg class="case-wordmark-svg"/)
  assert.match(svg, />MYTUBE<\/text>/)
  assert.match(svg, /lengthAdjust="spacingAndGlyphs"/)
  assert.equal(buildStretchedWordmarkSvg('   '), '')
  const escaped = buildStretchedWordmarkSvg('a<b>&c')
  assert.match(escaped, />A&lt;B&gt;&amp;C<\/text>/)

  for (const project of PROJECTS) {
    assert.ok(project.wordmark && project.wordmark.length <= 10, `${project.id} wordmark too long`)
    assert.ok(project.caption && project.caption.length > 5, `${project.id} missing caption`)
    assert.ok(project.statement && project.statement.length > 10, `${project.id} missing statement`)
  }
})

test('computeScrollProgress clamps ratios safely between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 2000, 1000), 0)
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5)
  assert.equal(computeScrollProgress(1000, 2000, 1000), 1)
  assert.equal(computeScrollProgress(1500, 2000, 1000), 1)
  assert.equal(computeScrollProgress(-100, 2000, 1000), 0)
  assert.equal(computeScrollProgress(200, 800, 900), 0)
})


