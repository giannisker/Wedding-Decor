// Shared by the site and scripts/images.mjs, so both agree on names.

/** "Mikta Triantafylla.png" -> "mikta-triantafylla", its name in public/images. */
export const webName = (file: string) =>
  file.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-')

export interface TitleLine {
  title: string
  files: string[]
}

/** Reads assets/product-titles.txt: "file, file = title" on each line, # for comments. */
export function parseTitles(text: string): TitleLine[] {
  return text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((line) => line.includes('=') && !line.trimStart().startsWith('#'))
    .map((line) => {
      const at = line.indexOf('=')
      return {
        title: line.slice(at + 1).trim(),
        files: line.slice(0, at).split(',').map((f) => f.trim()).filter(Boolean),
      }
    })
}
