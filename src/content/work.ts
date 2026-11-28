/**
 * Everything Bill runs, for /work. Hand-kept, unlike the book list (which
 * syncs from books-shared). Bill's direction, 28 Nov 2026: billrice.com is
 * the complete picture of his work, projects and interests.
 *
 * Rules that apply to every line here:
 *  - Kaleidico: acquisition + retained stake + CRO role; never name the buyer.
 *  - BRSG: never name current clients or their tactics.
 *  - A site goes on this list only after Bill has described it or named it as
 *    current. Ask before adding one found only in Vercel or GitHub.
 *  - NEVER LIST (Bill, 28 Nov 2026: client or client-related work):
 *    getagedleads.com (Aged Lead Store), getdropprivacy.com, zoomcasa.com,
 *    zoomcasaleadtrace.com. Internal dashboards (mysparkfile.com,
 *    myagencyco.com) are not public work either.
 *  - FLY Aviation: never an N-number, the hangar location, a street address,
 *    or the names, ages or photos of the two sons (that site's own CLAUDE.md).
 */

export type WorkItem = {
  name: string
  url: string
  description: string
}

export type WorkGroup = {
  slug: string
  name: string
  intro?: string
  items: WorkItem[]
}

export const COMPANIES: WorkItem[] = [
  {
    name: 'Kaleidico',
    url: 'https://kaleidico.com/',
    description:
      'The digital marketing agency I founded more than two decades ago: lead generation for mortgage lenders, law firms and senior living. After its acquisition I kept a stake and stayed on as Chief Revenue Officer.',
  },
  {
    name: 'Bill Rice Strategy Group',
    url: 'https://billricestrategy.com/',
    description:
      'My fintech go-to-market agency. It also publishes my books and runs the portfolio of lead-generation and finance sites below.',
  },
  {
    name: 'Verified Vector',
    url: 'https://verifiedvector.com/',
    description:
      'An AI-first marketing company with no employees, where every deliverable is built in code.',
  },
]

/** The sites BRSG runs, grouped by vertical. */
export const BRSG_SITES: WorkGroup[] = [
  {
    slug: 'aged-leads',
    name: 'Leads and aged leads',
    items: [
      {
        name: 'The Lead Brief',
        url: 'https://theleadbrief.com/',
        description: 'My weekly newsletter on buying, generating and converting leads.',
      },
      {
        name: 'Work Aged Leads',
        url: 'https://workagedleads.com/',
        description: 'Free tools for agents who work aged leads, and the reader site for Nobody Answers.',
      },
      {
        name: 'Aged Lead Sales',
        url: 'https://agedleadsales.com/',
        description:
          'Playbooks, calculators and strategies for working aged leads in insurance, mortgage, legal and solar.',
      },
      {
        name: 'How to Work Leads',
        url: 'https://howtoworkleads.com/',
        description: 'Practical techniques for turning leads into customers, from first contact to close.',
      },
      {
        name: 'Lead Compliance Hub',
        url: 'https://leadcompliancehub.com/',
        description:
          'A field guide to the legal side of lead generation: TCPA, FTC, Do Not Call, consent and data-broker privacy. From an operator, not a law firm.',
      },
    ],
  },
  {
    slug: 'lending',
    name: 'Lending',
    items: [
      {
        name: 'Self-Employed Lending Hub',
        url: 'https://selfemployedlendinghub.com/',
        description:
          'Guides, calculators and lender comparisons for self-employed and 1099 borrowers: bank statement loans, asset depletion and non-QM mortgages.',
      },
      {
        name: 'CryptoLendingHub',
        url: 'https://cryptolendinghub.com/',
        description: 'Crypto lending platform reviews, rate comparisons and risk assessments. Data, not hype.',
      },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real estate investing',
    items: [
      {
        name: 'ProInvestorHub',
        url: 'https://proinvestorhub.com/',
        description: 'Real estate investing guides, calculators and market data, with a weekly investor newsletter.',
      },
      {
        name: 'REinvestorWatch',
        url: 'https://reinvestorwatch.com/',
        description: 'Investment property analysis and market insights for real estate investors.',
      },
      {
        name: 'REinvestorguide',
        url: 'https://reinvestorguide.com/',
        description: 'Financing for real estate investors: DSCR loans, fix and flip, bridge loans and HELOCs.',
      },
    ],
  },
  {
    slug: 'data',
    name: 'Data',
    items: [
      {
        name: 'Data Broker Now',
        url: 'https://databrokernow.com/',
        description:
          'A storefront platform for data brokers: their buyers filter, see live counts and check out under the broker\'s own brand, on the broker\'s own domain.',
      },
    ],
  },
  {
    slug: 'family-finance',
    name: 'Family finance',
    items: [
      {
        name: 'The Estate Gap',
        url: 'https://theestategap.com/',
        description:
          'Estate and legacy planning in plain English for families with something to protect: wills, trusts, life insurance, and the gap between what you have and what your family would need.',
      },
    ],
  },
]

export const FLYING = {
  name: 'FLY Aviation',
  url: 'https://flyaviationmi.com/',
  guidesUrl: 'https://flyaviationmi.com/guides',
  // Owners' wording (flyaviationmi.com home page). Do not add detail beyond it.
  business:
    'FLY Aviation, LLC is a Michigan company owned by two families who share a Piper Cherokee and a love of flying, based at KONZ.',
  pilot: "I'm a pilot.",
  passion: 'We are helping our two sons pursue their dream of flying as a profession.',
  guides:
    'The site also carries the free study guides our pilots use, from the knowledge test to the traffic pattern at our home field. Free to read and print.',
}

/** Aviation projects of Bill's own, shown with FLY Aviation. */
export const AVIATION: WorkItem[] = [
  {
    name: 'TailComps',
    url: 'https://tailcomps.com/',
    description:
      'What a used airplane is worth, and when to walk away. It follows each airplane by tail number across listings, price cuts and the FAA registry, then gives a bid range and a walk-away price.',
  },
]
