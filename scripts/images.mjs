// Converts the original photos in assets/ to web-sized WebP files in public/images,
// and checks that assets/product-titles.txt matches the product photos.
// Usage: npm run images
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { parseTitles, webName } from '../src/photoNames.ts'

const target = path.resolve('public/images')
await fs.mkdir(target, { recursive: true })

const FOLDERS = [
  // Album photos are numbered in alphabetical order: gamos-1, gamos-2, …, vaptisi-1, …
  { folder: 'Album 1', prefix: 'gamos' },
  { folder: 'Album 2', prefix: 'vaptisi' },
  { folder: 'Products' },
  // Bouquets are cut-outs of different shapes, so they are centred on a white square.
  { folder: 'Flowers', square: true },
]

const jobs = []
const productFiles = []
for (const { folder, prefix, square } of FOLDERS) {
  const files = (await fs.readdir(path.join('assets', folder))).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
  if (!prefix) productFiles.push(...files)
  files.forEach((file, i) => {
    jobs.push({ file: path.join('assets', folder, file), square, name: prefix ? `${prefix}-${i + 1}` : webName(file) })
  })
}

const listed = parseTitles(await fs.readFile('assets/product-titles.txt', 'utf8')).flatMap((line) => line.files)
for (const file of productFiles.filter((f) => !listed.includes(f))) console.warn(`No title in product-titles.txt: ${file}`)
const missing = listed.filter((f) => !productFiles.includes(f))
if (missing.length) throw new Error(`Listed in product-titles.txt but not found in assets: ${missing.join(', ')}`)

async function convert({ file, name, square }) {
  let photo = sharp(file).rotate()
  if (square) {
    const { width, height } = await photo.metadata()
    const side = Math.max(width, height)
    photo = sharp(await photo.resize({ width: side, height: side, fit: 'contain', background: '#fff' }).flatten({ background: '#fff' }).png().toBuffer())
  }
  const save = (width, quality, suffix) =>
    photo.clone().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(path.join(target, `${name}${suffix}.webp`))
  await Promise.all([save(1440, 80, ''), save(640, 76, '-sm')])
}

await Promise.all(jobs.map(convert))
console.log(`${jobs.length} photos written to ${target}`)
