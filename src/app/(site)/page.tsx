import Link from 'next/link'
import Image from 'next/image'
import {
  siteEntityGraph,
} from '@/lib/structured-data'
import { sanityFetch } from '@/sanity/lib/live'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import { BOOK_GROUPS, FICTION, STATUS_LABEL, coverSrc } from '@/lib/catalog'
import { BRSG_SITES, COMPANIES, FLYING } from '@/content/work'
import { PortableText } from '@/components/portable-text'
import { JsonLd } from '@/components/json-ld'

type SiteSettings = {
  heroTitle: string | null
  heroTagline: string | null
  heroSubtext: string | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  aboutBio: any
  socialLinks: {
    linkedin?: string | null
    twitter?: string | null
    youtube?: string | null
  } | null
}

const FALLBACK_HERO_TITLE = 'Bill Rice'
const FALLBACK_HERO_TAGLINE = "I've stood on all four sides of the consumer-direct lead."
const FALLBACK_HERO_SUBTEXT =
  'I built the software that managed it, generated it as an agency, bought it as a lender with my own P&L, and wrote the book on how to buy it. 30+ years in mortgage and fintech.'

// Canonical book destinations — never link the singular or a *.vercel.app preview.
const LEAD_BUYERS_PLAYBOOK_URL = 'https://leadbuyersplaybook.com'
const LEAD_BRIEF_URL = 'https://theleadbrief.com/'

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
)

export default async function HomePage() {
  let settings: SiteSettings | null = null
  try {
    const s = await sanityFetch({ query: SITE_SETTINGS_QUERY })
    settings = s.data as SiteSettings | null
  } catch {
    // fall through to fallbacks
  }

  const heroTitle = settings?.heroTitle || FALLBACK_HERO_TITLE
  const heroTagline = settings?.heroTagline || FALLBACK_HERO_TAGLINE
  const heroSubtext = settings?.heroSubtext || FALLBACK_HERO_SUBTEXT
  const linkedin = settings?.socialLinks?.linkedin || 'https://www.linkedin.com/in/billrice/'
  const twitter = settings?.socialLinks?.twitter || 'https://x.com/billrice'
  const youtube = settings?.socialLinks?.youtube || 'https://www.youtube.com/@billricestrategy'

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={siteEntityGraph} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-[#FFD000] text-black p-2 z-50"
      >
        Skip to main content
      </a>

      {/* Hero */}
      <header className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
            {heroTitle}
          </h1>
          {/* The claim links to the essay that argues it. Before this existed the
              hero was a dead end — the only two buttons on the page both leave
              the domain, so a reader thinking "prove it" had nowhere to go. */}
          <p className="mt-6 text-2xl text-gray-600 max-w-3xl mx-auto">
            <Link
              href="/essays/all-four-sides"
              className="underline decoration-[#E6BB00] decoration-2 underline-offset-4 hover:text-gray-900 transition-colors"
            >
              {heroTagline}
            </Link>
          </p>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">{heroSubtext}</p>

          <nav className="mt-10 flex flex-col sm:flex-row justify-center gap-4" aria-label="Primary navigation">
            <a
              href={LEAD_BUYERS_PLAYBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFD000] hover:bg-[#E6BB00] text-black px-8 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFD000] focus:ring-offset-2 text-center"
              aria-label="Read The Lead Buyer's Playbook free online (opens in new tab)"
            >
              Read the Playbook — Free
            </a>
            <a
              href={LEAD_BRIEF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black hover:bg-black hover:text-white text-black px-8 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 text-center"
              aria-label="Subscribe to The Lead Brief newsletter (opens in new tab)"
            >
              Subscribe to The Lead Brief
            </a>
          </nav>
        </div>
      </header>

      {/* Books */}
      <main id="main-content">
        <section id="books" className="py-16 bg-gray-50" aria-labelledby="books-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h2 id="books-heading" className="text-3xl font-bold text-gray-900">
                  Books
                </h2>
                <p className="mt-2 text-lg text-gray-500">
                  For lead buyers and the agents who work the leads, and the Team of One series for solo operators.
                </p>
              </div>

              {/* From the shared catalog, same as /books. Never hand-edit a book here. */}
              <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {BOOK_GROUPS.flatMap((g) => g.books).map((book) => (
                  <li key={book.slug} className="min-w-0">
                    <Link href={`/books#${book.group}`} className="group block rounded focus:outline-none focus:ring-2 focus:ring-[#FFD000] focus:ring-offset-2">
                      {book.cover ? (
                        <Image
                          src={coverSrc(book.slug)}
                          alt={`Cover of ${book.title}`}
                          width={600}
                          height={960}
                          sizes="(min-width: 768px) 220px, 45vw"
                          className="w-full h-auto rounded shadow-md ring-1 ring-black/10"
                        />
                      ) : (
                        <div className="aspect-[5/8] w-full rounded bg-gray-900 p-3 flex items-end shadow-md">
                          <span className="text-sm font-bold leading-tight text-white">{book.title}</span>
                        </div>
                      )}
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        {STATUS_LABEL[book.status]}
                      </p>
                      <p className="mt-1 font-bold text-gray-900 group-hover:underline">{book.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-center text-gray-600">
                <Link
                  href="/books"
                  className="inline-block bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                >
                  All the books
                </Link>
                <span className="block mt-4 text-sm">
                  I also write fiction as{' '}
                  <Link href="/books#fiction" className="text-black underline hover:text-[#E6BB00]">
                    {FICTION.author}
                  </Link>
                  .
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* About teaser */}
        <section id="about" className="py-16 bg-white" aria-labelledby="about-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 id="about-heading" className="text-3xl font-bold text-gray-900">About Bill Rice</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                  {settings?.aboutBio ? (
                    <div className="prose prose-lg max-w-none text-gray-600">
                      <PortableText value={settings.aboutBio} />
                    </div>
                  ) : (
                    <>
                      <p className="text-lg text-gray-600 mb-6">
                        I started as a Special Agent and case officer with the U.S. Air Force Office of Special Investigations (AFOSI), running counterespionage operations, then became Employee #7 at DeepGreen Bank&mdash;one of the first internet-only banks. At Quicken Loans, I built EquityOnline, their first true online lending platform.
                      </p>
                      <p className="text-lg text-gray-600 mb-6">
                        I coined the term &ldquo;lead management&rdquo; to differentiate platforms that work leads from CRMs that manage customers. I authored the original Wikipedia page for the category. The frameworks I built are now industry standard.
                      </p>
                      <p className="text-lg text-gray-600 mb-6">
                        Today I run three companies&mdash;Kaleidico, Bill Rice Strategy Group, and Verified Vector&mdash;and operate a portfolio of authority content sites across lead generation, real estate investing, and fintech.
                      </p>
                    </>
                  )}
                  <p className="mt-4">
                    <Link href="/about" className="text-black font-medium underline hover:text-gray-700">
                      Read the full story &rarr;
                    </Link>
                  </p>
                </div>
                <div className="order-1 md:order-2 text-center">
                  <div className="w-64 h-64 mx-auto">
                    <Image
                      src="/bill-rice-headshot.jpg"
                      alt="Bill Rice - Professional headshot showing a business leader in professional attire"
                      width={256}
                      height={256}
                      className="w-full h-full object-cover rounded-lg shadow-lg"
                      priority
                      sizes="(max-width: 768px) 256px, 256px"
                    />
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/now"
                      className="text-black hover:text-black font-medium inline-flex items-center underline"
                    >
                      See what I&apos;m working on now
                      <span className="ml-1" aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work: same source as /work (src/content/work.ts) */}
        <section className="py-16 bg-gray-50" aria-labelledby="work-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 id="work-heading" className="text-3xl font-bold text-gray-900">My Work</h2>
                <p className="mt-4 text-lg text-gray-600">
                  Three companies, a portfolio of sites, and an airplane
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {COMPANIES.map((company) => (
                  <article
                    key={company.name}
                    className="bg-white text-center p-6 border border-gray-200 border-l-4 border-l-[#FFD000] rounded-lg"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{company.name}</h3>
                    <p className="text-gray-600 mb-4">{company.description}</p>
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-black hover:text-black font-medium underline"
                      aria-label={`Visit ${company.name} website (opens in new tab)`}
                    >
                      Visit {company.name}
                      <ExternalLinkIcon />
                    </a>
                  </article>
                ))}
              </div>

              <div className="mt-12 grid sm:grid-cols-3 lg:grid-cols-5 gap-8">
                {BRSG_SITES.map((group) => (
                  <div key={group.slug}>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">{group.name}</h3>
                    <ul className="mt-3 space-y-2">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-black underline hover:text-[#E6BB00]"
                            aria-label={`${item.name} (opens in new tab)`}
                          >
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-12 rounded-lg bg-[#0F1B2D] text-white p-6 sm:flex sm:items-center sm:justify-between gap-6">
                <div>
                  <p className="font-black tracking-wide">{FLYING.name.toUpperCase()}</p>
                  <p className="mt-2 text-white/90 text-pretty">
                    {FLYING.pilot} {FLYING.business}
                  </p>
                </div>
                <a
                  href={FLYING.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 sm:mt-0 inline-block shrink-0 bg-[#FF6B1A] hover:bg-[#e85f12] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  flyaviationmi.com
                </a>
              </div>

              <p className="mt-10 text-center">
                <Link
                  href="/work"
                  className="inline-block bg-[#FFD000] hover:bg-[#E6BB00] text-black px-6 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFD000] focus:ring-offset-2"
                >
                  See all my work
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 bg-white" aria-labelledby="contact-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 id="contact-heading" className="text-3xl font-bold text-gray-900 mb-8">Stay Connected</h2>
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="p-6 border border-gray-200 border-l-4 border-l-[#FFD000] rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The Lead Brief</h3>
                  <p className="text-gray-600 mb-6">
                    Weekly tactics for buying, generating, and converting more leads. Newsletter and podcast for founders, agency owners, and sales teams.
                  </p>
                  <a
                    href="https://theleadbrief.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#FFD000] hover:bg-[#E6BB00] text-black px-6 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFD000] focus:ring-offset-2"
                  >
                    Subscribe to The Lead Brief
                  </a>
                </div>
                <div className="p-6 border border-gray-200 border-l-4 border-l-[#FFD000] rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Get In Touch</h3>
                  <p className="text-gray-600 mb-6">
                    Interested in strategic consulting or speaking engagements? Let&apos;s discuss how we can work together.
                  </p>
                  <a
                    href="mailto:bill@billrice.com"
                    className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                  >
                    Contact Bill Rice
                  </a>
                </div>
              </div>
              <div className="flex justify-center gap-6 flex-wrap">
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FFD000] transition-colors" aria-label="LinkedIn">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href={twitter} target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FFD000] transition-colors" aria-label="X (Twitter)">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a href={youtube} target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FFD000] transition-colors" aria-label="YouTube">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
