// GitHub Pages serves `/projects` from `projects.html`, but `/projects/` only
// from `projects/index.html`, which `next build` (output: 'export') does not
// write. Copy each page to `<name>/index.html` so both URLs work. The pages
// keep their canonical URL without the slash.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SKIP = new Set(['index.html', '404.html', '_not-found.html'])

export function addTrailingSlashPages(outDir) {
  const written = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        if (entry.name !== '_next') walk(full)
        continue
      }
      if (!entry.name.endsWith('.html') || SKIP.has(entry.name)) continue
      const target = path.join(dir, entry.name.slice(0, -'.html'.length), 'index.html')
      if (fs.existsSync(target)) continue
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.copyFileSync(full, target)
      written.push(path.relative(outDir, target))
    }
  }
  walk(outDir)
  return written
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = path.resolve(process.argv[2] || 'out')
  const written = addTrailingSlashPages(outDir)
  console.log(`add-trailing-slash-pages: wrote ${written.length} index.html files`)
}
