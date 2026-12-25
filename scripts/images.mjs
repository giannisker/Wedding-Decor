// Converts the store's original photos to web-sized WebP files in public/images.
// Usage: npm run images -- "C:/path/to/Wedding Decor"
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Pass the folder that holds "Album 1", "Album 2" and "Products".')
const target = path.resolve('public/images')
await fs.mkdir(target, { recursive: true })

// Album photos are numbered in alphabetical order: gamos-1, gamos-2, …, vaptisi-1, …
const jobs = []
for (const [folder, prefix] of [['Album 1', 'gamos'], ['Album 2', 'vaptisi'], ['Products', '']]) {
  const files = (await fs.readdir(path.join(source, folder))).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort()
  files.forEach((file, i) => {
    const name = prefix ? `${prefix}-${i + 1}` : path.parse(file).name.toLowerCase().replaceAll('_', '-')
    jobs.push({ file: path.join(source, folder, file), name })
  })
}

await Promise.all(jobs.flatMap(({ file, name }) => [
  sharp(file).rotate().resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(target, `${name}.webp`)),
  sharp(file).rotate().resize({ width: 640 }).webp({ quality: 76 }).toFile(path.join(target, `${name}-sm.webp`)),
]))
console.log(`${jobs.length} photos written to ${target}`)
