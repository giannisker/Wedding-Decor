// Reads assets/titles-and-credits.txt. Shared by the site and scripts/images.mjs.

/** "Mikta Triantafylla.png" -> "mikta-triantafylla", its name in public/images. */
export const webName = (file: string) =>
  file.replace(/\.(jpe?g|png|webp)$/i, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-')

export interface ProductTitle {
  title: string
  files: string[]
}

export interface Credit {
  /** Folder in assets/Albums. */
  album: string
  name: string
  /** Missing when the file has no valid https link. */
  url?: string
}

export function parseSiteText(text: string): { products: ProductTitle[]; credits: Credit[] } {
  const products: ProductTitle[] = []
  const credits: Credit[] = []
  let section = ''
  for (const raw of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const line = raw.trim()
    const at = line.indexOf('=')
    if (line.startsWith('#')) continue
    if (line.startsWith('[')) {
      section = line.toLowerCase()
      continue
    }
    if (at < 0) continue
    const key = line.slice(0, at).trim()
    const value = line.slice(at + 1).trim()
    if (section === '[products]') {
      products.push({ title: value, files: key.split(',').map((f) => f.trim()).filter(Boolean) })
    } else if (section === '[photographers]') {
      const [name, url] = value.split('|').map((part) => part.trim())
      credits.push({ album: key, name, url: url?.startsWith('https://') ? url : undefined })
    }
  }
  return { products, credits }
}
