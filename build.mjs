import { copyFile, mkdir, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

const root = process.cwd()
const distDir = join(root, 'dist')

await rm(distDir, { recursive: true, force: true })
await mkdir(distDir, { recursive: true })

const entries = await readdir(root)
const staticFiles = entries.filter((name) => {
  if (/^(?:build|server)\.mjs$|\.test\.mjs$/.test(name)) return false
  return /^(?:index\.html|mark\.svg|[\w-]+\.(?:css|js|mjs))$/.test(name)
})

await Promise.all(staticFiles.map((file) => copyFile(join(root, file), join(distDir, file))))

const imagesSrc = join(root, 'images')
const imagesDist = join(distDir, 'images')
let imageCount = 0
try {
  const imageFiles = (await readdir(imagesSrc)).filter((name) =>
    /^[\w-]+\.(?:jpg|jpeg|png|webp|svg)$/i.test(name),
  )
  await mkdir(imagesDist, { recursive: true })
  await Promise.all(
    imageFiles.map((file) => copyFile(join(imagesSrc, file), join(imagesDist, file))),
  )
  imageCount = imageFiles.length
} catch {
  // No local images folder present
}

console.log(`Built static site to dist/ (${staticFiles.length} root files, ${imageCount} images)`)
