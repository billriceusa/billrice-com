import type { Metadata } from 'next'
import Link from 'next/link'
import { AVIATION, BRSG_SITES, COMPANIES, FLYING, type WorkItem } from '@/content/work'
import { FICTION } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Everything Bill Rice runs: Kaleidico, Bill Rice Strategy Group, Verified Vector, the BRSG lead-generation and finance sites, his books, and FLY Aviation.',
  alternates: { canonical: '/work' },
}

function ItemCard({ item }: { item: WorkItem }) {
  const host = new URL(item.url).hostname.replace(/^www\./, '')
  return (
    <li className="p-5 border border-gray-200 border-l-4 border-l-[#FFD000] rounded-lg">
      <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
      <p className="mt-2 text-gray-600 text-pretty">{item.description}</p>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm font-medium text-black underline hover:text-[#E6BB00]"
        aria-label={`${host} (opens in new tab)`}
      >
        {host}
      </a>
    </li>
  )
}

function SectionHeading({ id, children, intro }: { id: string; children: React.ReactNode; intro?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-3xl font-bold text-gray-900">
        {children}
      </h2>
      {intro && <p className="mt-3 text-gray-600 text-pretty">{intro}</p>}
    </div>
  )
}

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">Work</h1>
        <p className="mt-4 text-lg text-gray-600 text-pretty">
          The companies I run, the sites my strategy group publishes, the books, and flying.
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href="#companies" className="underline hover:text-[#E6BB00]">Companies</a>
          <a href="#sites" className="underline hover:text-[#E6BB00]">BRSG sites</a>
          <a href="#books" className="underline hover:text-[#E6BB00]">Books</a>
          <a href="#flying" className="underline hover:text-[#E6BB00]">Flying</a>
        </nav>
      </header>

      <section aria-labelledby="companies" className="mt-16 scroll-mt-8">
        <SectionHeading id="companies">Companies</SectionHeading>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {COMPANIES.map((c) => (
            <ItemCard key={c.name} item={c} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="sites" className="mt-20 scroll-mt-8">
        <SectionHeading
          id="sites"
          intro="Bill Rice Strategy Group publishes and runs a portfolio of independent sites and platforms, each built for one audience in one vertical."
        >
          BRSG sites
        </SectionHeading>
        {BRSG_SITES.map((group) => (
          <div key={group.slug} className="mt-10">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">{group.name}</h3>
            <ul className="mt-4 grid gap-6 md:grid-cols-2">
              {group.items.map((item) => (
                <ItemCard key={item.name} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="books" className="mt-20 scroll-mt-8">
        <SectionHeading
          id="books"
          intro={
            <>
              Business books for lead buyers, agents and solo operators under my own name, and fiction as{' '}
              {FICTION.author}. The full, current list is on the{' '}
              <Link href="/books" className="text-black underline hover:text-[#E6BB00]">
                Books page
              </Link>
              .
            </>
          }
        >
          Books
        </SectionHeading>
      </section>

      <section aria-labelledby="flying" className="mt-20 scroll-mt-8">
        <SectionHeading id="flying">Flying</SectionHeading>
        <div className="mt-6 max-w-2xl rounded-lg bg-[#0F1B2D] text-white p-6 sm:p-8">
          <p className="text-2xl font-black tracking-wide">{FLYING.name.toUpperCase()}</p>
          <p className="mt-4 text-white/90 text-pretty">
            {FLYING.pilot} {FLYING.business}
          </p>
          <p className="mt-3 text-white/90 text-pretty">{FLYING.passion}</p>
          <p className="mt-3 text-white/80 text-pretty">{FLYING.guides}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={FLYING.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FF6B1A] hover:bg-[#e85f12] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              flyaviationmi.com
            </a>
            <a
              href={FLYING.guidesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white/80 hover:bg-white hover:text-[#0F1B2D] px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Study guides
            </a>
          </div>
        </div>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {AVIATION.map((item) => (
            <ItemCard key={item.name} item={item} />
          ))}
        </ul>
      </section>
    </div>
  )
}
