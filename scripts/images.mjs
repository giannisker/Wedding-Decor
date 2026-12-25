// Converts the original photos in assets/ to web-sized WebP files in public/images,
// and checks that assets/titles-and-credits.txt matches the photos.
// Usage: npm run images
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { parseSiteText, webName } from '../src/siteText.ts'

const target = path.resolve('public/images')
await fs.mkdir(target, { recursive: true })

const isPhoto = (file) => /\.(jpe?g|png|webp)$/i.test(file)
const jobs = []

// assets/Albums/Wedding 01 -> wedding-01-1, wedding-01-2, … in file name order
const albums = (await fs.readdir('assets/Albums', { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name)
for (const album of albums) {
  const files = (await fs.readdir(path.join('assets/Albums', album))).filter(isPhoto).sort()
  files.forEach((file, i) => jobs.push({ file: path.join('assets/Albums', album, file), name: `${webName(album)}-${i + 1}` }))
}

// assets/Products and its folders: named after the file, centred on a white square
const products = (await fs.readdir('assets/Products', { recursive: true })).filter(isPhoto)
for (const file of products) {
  jobs.push({ file: path.join('assets/Products', file), name: webName(path.basename(file)), square: true })
}

const names = jobs.map((job) => job.name)
const repeated = names.filter((name, i) => names.indexOf(name) !== i)
if (repeated.length) throw new Error(`Two photos have the same name: ${repeated.join(', ')}`)

const text = parseSiteText(await fs.readFile('assets/titles-and-credits.txt', 'utf8'))
const listed = text.products.flatMap((line) => line.files)
const productFiles = products.map((file) => path.basename(file))
for (const file of productFiles.filter((f) => !listed.includes(f))) console.warn(`No title in titles-and-credits.txt: ${file}`)
for (const album of albums.filter((a) => !text.credits.some((c) => c.album === a))) console.warn(`No photographer in titles-and-credits.txt: ${album}`)
const missing = listed.filter((f) => !productFiles.includes(f))
if (missing.length) throw new Error(`Listed in titles-and-credits.txt but not found in assets/Products: ${missing.join(', ')}`)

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
