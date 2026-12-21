import type { Metadata } from 'next'
import Image from 'next/image'
import { JsonLd } from '@/components/json-ld'
import { BILL_RICE_ID } from '@/lib/identity'
import {
  ALL_BOOKS,
  BOOK_GROUPS,
  FICTION,
  FICTION_STATUS,
  STATUS_LABEL,
  coverSrc,
  type CatalogBook,
} from '@/lib/catalog'

// PERMANENT URL. Every book's printed "Also by Bill Rice" page ends with
// "The full, current list is at billrice.com/books". Never move this route.
export const metadata: Metadata = {
  title: 'Books',
  description:
    'Every book by Bill Rice, grouped by who it is for: lead buyers, and the Team of One series of business fables for owners of small financial services teams that run with AI.',
  alternates: { canonical: '/books' },
}

const BASE_URL = 'https://billrice.com'

function StatusBadge({ status }: { status: CatalogBook['status'] }) {
  const tone =
    status === 'published'
      ? 'bg-black text-white'
      : 'bg-[#FFF4BF] text-gray-900 ring-1 ring-inset ring-[#E6BB00]'
  return (
    <span className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${tone}`}>{STATUS_LABEL[status]}</span>
  )
}

function Cover({ book }: { book: { slug: string; title: string; cover?: string | null } }) {
  if (book.cover) {
    return (
      <Image
        src={coverSrc(book.slug)}
        alt={`Cover of ${book.title}`}
        width={600}
        height={960}
        sizes="(min-width: 640px) 160px, 112px"
        className="w-full h-auto rounded shadow-md ring-1 ring-black/10"
      />
    )
  }
  // No cover yet: a plain typographic stand-in, never a made-up design.
  return (
    <div className="aspect-[5/8] w-full rounded bg-gray-900 p-3 flex items-end shadow-md">
      <span className="text-sm font-bold leading-tight text-white">{book.title}</span>
    </div>
  )
}

function BookEntry({ book }: { book: CatalogBook }) {
  const host = new URL(book.url).hostname.replace(/^www\./, '')
  return (
    <article className="flex gap-5 sm:gap-8 py-8 border-t border-gray-200 first:border-t-0">
      <div className="w-28 sm:w-40 shrink-0">
        <a href={book.url} target="_blank" rel="noopener noreferrer" aria-label={`${book.title} (opens in new tab)`}>
          <Cover book={book} />
        </a>
      </div>
      <div className="min-w-0">
        <StatusBadge status={book.status} />
        <h3 className="mt-2 text-2xl font-bold text-gray-900 text-balance">{book.title}</h3>
        <p className="mt-1 text-gray-500 text-pretty">{book.subtitle}</p>
        <p className="mt-4 text-gray-700 text-pretty">{book.pitch}</p>
        <p className="mt-3 text-sm text-gray-600 text-pretty">
          <span className="font-semibold text-gray-900">For: </span>
          {book.for}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FFD000] hover:bg-[#E6BB00] text-black px-5 py-2.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFD000] focus:ring-offset-2"
          >
            {host}
          </a>
          {book.amazon && (
            <a
              href={book.amazon}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black hover:bg-black hover:text-white text-black px-5 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              Amazon
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Books by Bill Rice',
          url: `${BASE_URL}/books`,
          itemListElement: ALL_BOOKS.map((book, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Book',
              name: book.title,
              alternateName: book.subtitle,
              author: { '@id': BILL_RICE_ID },
              url: book.url,
              ...(book.cover ? { image: `${BASE_URL}${coverSrc(book.slug)}` } : {}),
              ...(book.published ? { datePublished: book.published } : {}),
            },
          })),
        }}
      />

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <header>
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">Books</h1>
            <p className="mt-4 text-lg text-gray-600 text-pretty">
              Everything I have published or am writing in public, grouped by who it is for. This page is the full,
              current list.
            </p>
            <nav aria-label="Book groups" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {BOOK_GROUPS.map((g) => (
                <a key={g.slug} href={`#${g.slug}`} className="text-black underline hover:text-[#E6BB00]">
                  {g.name}
                </a>
              ))}
              <a href="#fiction" className="text-black underline hover:text-[#E6BB00]">
                Fiction, as William Jeffries
              </a>
            </nav>
          </header>

          {BOOK_GROUPS.map((group) => (
            <section key={group.slug} id={group.slug} aria-labelledby={`${group.slug}-heading`} className="mt-16 scroll-mt-8">
              <div className="border-l-4 border-[#FFD000] pl-4">
                <h2 id={`${group.slug}-heading`} className="text-3xl font-bold text-gray-900">
                  {group.name}
                  {group.series && <span className="ml-3 align-middle text-sm font-medium text-gray-500">A series</span>}
                </h2>
                <p className="mt-2 text-gray-700 text-pretty">{group.reader}</p>
                {group.description && <p className="mt-2 text-gray-600 text-pretty">{group.description}</p>}
              </div>
              <div className="mt-4">
                {group.books.map((book) => (
                  <BookEntry key={book.slug} book={book} />
                ))}
              </div>
            </section>
          ))}

          <section id="fiction" aria-labelledby="fiction-heading" className="mt-16 scroll-mt-8">
            <div className="border-l-4 border-gray-900 pl-4">
              <h2 id="fiction-heading" className="text-3xl font-bold text-gray-900">
                Fiction, as {FICTION.author}
              </h2>
              <p className="mt-2 text-gray-700 text-pretty">
                I write fiction under the name {FICTION.author}. It is not a secret, just a line between two very
                different shelves: the business books above are for operators, and these are novels. {FICTION.series.name}{' '}
                is a paranormal romance series set at the top of Michigan. {FICTION.series.promise}
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-6">
              {FICTION.books.map((book) => {
                const href = book.kindle?.url ?? `${FICTION.url}/books/${book.slug}`
                return (
                  <li key={book.slug} className="min-w-0">
                    <a href={href} target="_blank" rel="noopener noreferrer" className="group block focus:outline-none focus:ring-2 focus:ring-[#FFD000] focus:ring-offset-2 rounded">
                      <Cover book={book} />
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        {FICTION_STATUS[book.status]}
                      </p>
                      <p className="mt-1 font-bold text-gray-900 group-hover:underline">{book.title}</p>
                      <p className="text-sm text-gray-500">{book.subtitle}</p>
                    </a>
                  </li>
                )
              })}
            </ul>
            <p className="mt-8">
              <a
                href={FICTION.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
              >
                All the {FICTION.series.name} books at {new URL(FICTION.url).hostname}
              </a>
            </p>
          </section>

          <section aria-labelledby="author-heading" className="mt-20 rounded-lg bg-gray-50 p-6 sm:p-8 flex flex-col sm:flex-row gap-6">
            <Image
              src="/bill-rice-headshot.jpg"
              alt="Bill Rice"
              width={120}
              height={120}
              className="rounded-full w-24 h-24 sm:w-28 sm:h-28 object-cover shrink-0 self-start"
            />
            <div>
              <h2 id="author-heading" className="text-xl font-bold text-gray-900">
                About the author
              </h2>
              {/* Same wording as the Sales Team of One back cover. Change it there first. */}
              <p className="mt-3 text-gray-700 text-pretty">
                <strong>Bill Rice</strong> has spent three decades being the person who has to figure out how to sell — in
                a different field each time the ground moved. A U.S. Air Force intelligence officer, then capital
                markets, then marketing and sales. A founding member of <strong>DeepGreen Bank</strong>, one of the first
                internet-only banks, and an early builder of consumer-direct acquisition at{' '}
                <strong>Quicken Loans</strong>. Today he runs <strong>Kaleidico</strong> as its Chief Revenue Officer,
                the digital marketing agency he founded more than two decades ago, and is the founder and owner of{' '}
                <strong>Bill Rice Strategy Group</strong>, a fintech go-to-market agency.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
