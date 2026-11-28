/**
 * The book list, read from the synced catalogs. Never hand-edit the JSON:
 * change billriceusa/books-shared series/catalog.json (or the penwell catalog
 * for William Jeffries) and run `npm run sync:catalog`.
 *
 * billrice.com/books is printed in every book's "Also by Bill Rice" page, so
 * that URL is permanent. Do not move or rename the route.
 */
import booksCatalog from '@/content/books-catalog.json'
import fictionCatalog from '@/content/fiction-catalog.json'

export type BookStatus = 'published' | 'serializing' | 'in-progress'

export type CatalogBook = {
  slug: string
  group: string
  order: number
  title: string
  subtitle: string
  pitch: string
  for: string
  status: BookStatus
  published?: string
  url: string
  amazon: string | null
  cover: string | null
}

export type CatalogGroup = {
  slug: string
  name: string
  reader: string
  series?: boolean
  description?: string
}

type FictionBook = {
  slug: string
  order: number
  title: string
  subtitle: string
  status: string
  premise_public: boolean
  hook?: string
  cover?: string
  kindle?: { url: string | null; on_sale?: string }
}

export const STATUS_LABEL: Record<BookStatus, string> = booksCatalog.statuses as Record<BookStatus, string>

export const BOOK_GROUPS: Array<CatalogGroup & { books: CatalogBook[] }> = (booksCatalog.groups as CatalogGroup[]).map(
  (group) => ({
    ...group,
    books: (booksCatalog.books as CatalogBook[])
      .filter((b) => b.group === group.slug)
      .sort((a, b) => a.order - b.order),
  }),
)

export const ALL_BOOKS = booksCatalog.books as CatalogBook[]

export const coverSrc = (slug: string) => `/books/${slug}.jpg`

const penName = booksCatalog.pen_names[0]

/** William Jeffries: the public books only (published, on pre-order, or drafting with a public premise). */
export const FICTION = {
  author: fictionCatalog.author,
  url: penName.url,
  genre: penName.genre,
  series: fictionCatalog.series[0] as { name: string; promise: string },
  books: (fictionCatalog.books as FictionBook[])
    .filter((b) => b.premise_public && ['published', 'preorder', 'drafting'].includes(b.status))
    .sort((a, b) => a.order - b.order),
}

export const FICTION_STATUS: Record<string, string> = {
  published: 'Published',
  preorder: 'On pre-order',
  drafting: 'In progress',
}
