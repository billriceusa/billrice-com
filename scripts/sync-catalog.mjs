/**
 * Pull the canonical book list into the site.
 *
 *   npm run sync:catalog                                  # both repos' main, via gh
 *   npm run sync:catalog -- --ref <ref>                   # books-shared at a branch or tag
 *   npm run sync:catalog -- --local ../books-shared --fiction ../william-jeffries   # local clones, via git
 *
 * The books are canonical; this site follows them. billriceusa/books-shared
 * series/catalog.json is THE list of Bill Rice books (the same file each book's
 * "Also by Bill Rice" page is generated from). billriceusa/william-jeffries catalog.json
 * is the William Jeffries list. This writes both to src/content/ and copies
 * each named cover to public/books/<slug>.jpg at 600x960. Never hand-edit
 * those files; change the catalog in its repo and run this again.
 *
 * Both source repos are private, so this runs on a signed-in machine or cloud
 * session and the output is committed. The Vercel build never reaches them.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const arg = (name) => {
  const i = process.argv.indexOf(name)
  return i > -1 ? process.argv[i + 1] : undefined
}
const REF = arg('--ref') ?? 'main'

const SOURCES = {
  books: { repo: 'billriceusa/books-shared', path: 'series/catalog.json', local: arg('--local'), ref: REF },
  // --penwell is the pre-rename spelling of --fiction, kept so old notes still work.
  fiction: { repo: 'billriceusa/william-jeffries', path: 'catalog.json', local: arg('--fiction') ?? arg('--penwell'), ref: 'main' },
}

function fetchRaw(src, path) {
  if (src.local) {
    const ref = src.local && arg('--ref') && src === SOURCES.books ? REF : 'HEAD'
    return execFileSync('git', ['-C', src.local, 'show', `${ref}:${path}`], { maxBuffer: 64 * 1024 * 1024 })
  }
  return execFileSync(
    'gh',
    ['api', '-H', 'Accept: application/vnd.github.raw', `repos/${src.repo}/contents/${path}?ref=${src.ref}`],
    { maxBuffer: 64 * 1024 * 1024 },
  )
}

mkdirSync(join(ROOT, 'src/content'), { recursive: true })
mkdirSync(join(ROOT, 'public/books'), { recursive: true })

function writeIfChanged(file, text) {
  const before = existsSync(file) ? readFileSync(file, 'utf8') : ''
  if (before !== text) writeFileSync(file, text)
  return before === text ? 'unchanged' : 'updated'
}

for (const [name, src] of Object.entries(SOURCES)) {
  const catalog = JSON.parse(fetchRaw(src, src.path).toString('utf8'))
  const status = writeIfChanged(join(ROOT, `src/content/${name}-catalog.json`), JSON.stringify(catalog, null, 2) + '\n')
  console.log(`${name}: ${status} (${src.local ?? src.repo}, ${catalog.books.length} books)`)

  for (const book of catalog.books) {
    if (!book.cover) continue
    const dest = join(ROOT, 'public/books', `${book.slug}.jpg`)
    const bytes = await sharp(fetchRaw(src, book.cover))
      .resize(600, 960, { fit: 'cover' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer()
    const same = existsSync(dest) && Buffer.compare(readFileSync(dest), bytes) === 0
    if (!same) writeFileSync(dest, bytes)
    console.log(`  cover ${book.slug}: ${same ? 'unchanged' : 'updated'}`)
  }
}
