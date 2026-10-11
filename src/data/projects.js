/**
 * Selected work — drives /work and every /work/:slug case study.
 *
 * IMPORTANT — these are SELF-INITIATED CONCEPT PROJECTS. Every entry is layout,
 * typography and colour exploration built as a portfolio study. No client work,
 * no real brand and no fabricated results are implied. Replace an entry with real
 * work when it is available; the field shape stays the same and set
 * `concept: false`.
 *
 * Fields
 * ------
 * id           unique key
 * slug         URL segment → /work/<slug>
 * number       display index, e.g. "01"
 * title        project name
 * subtitle     one-line supporting label
 * categories   one or more ids from `projectCategories`
 * year         display year
 * role         your contribution
 * tools        software / disciplines used
 * overview     long-form summary (case study intro)
 * goal         the design goal that drove the work
 * description  short card description
 * deliverables scope bullets
 * process      [{ step, title, body }] — design process narrative
 * gallery      images shown on the case study page (cover first)
 * cover        large visual card image
 * featured     appears in the Home page preview
 * size         grid span hint: 'wide' | 'tall' | 'standard'
 * concept      true → renders a visible "Concept" label
 * url          live link — keep null until a real public URL exists
 */

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'branding', label: 'Branding' },
  { id: 'social-media', label: 'Social Media' },
  { id: 'ui-ux', label: 'UI/UX' },
  { id: 'web-design', label: 'Web Design' },
  { id: 'web-development', label: 'Web Development' },
]

export const projects = [
  {
    id: 'himalayan-kitchen-identity',
    slug: 'brand-identity',
    number: '01',
    title: 'Himalayan Kitchen',
    subtitle: 'Brand identity system for a restaurant concept',
    categories: ['branding', 'graphic-design'],
    year: '2026',
    role: 'Art direction, logo system, identity design, brand guidelines',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign'],
    overview:
      'A complete visual identity for a restaurant concept, built as one consistent brand language — from a single typographic mark through to menus, signage and packaging. The system had to stay recognisable at every size, from a business card to a storefront banner.',
    goal:
      'Design an identity that feels warm and modern without becoming generic, and that survives being scaled down to a small app icon or blown up to a three-metre storefront.',
    description:
      'Logo system, colour, typography, menu layouts, signage and packaging designed as one coherent brand.',
    deliverables: [
      'Primary mark and lockups',
      'Colour and type system',
      'Menu, card and signage layouts',
      'Packaging concepts',
      'Social media templates',
      'Brand guidelines document',
    ],
    process: [
      {
        step: '01',
        title: 'Research & positioning',
        body: 'Mapped the category, sketched a positioning line around warmth and altitude, and collected visual references for high-street dining so the identity could stand apart without losing familiarity.',
      },
      {
        step: '02',
        title: 'Mark exploration',
        body: 'Built the mark from a monogram and a hand-cut bowl silhouette, then tested it at favicon size, on a menu and across packaging. Simplification came first, refinement second.',
      },
      {
        step: '03',
        title: 'Colour & typography',
        body: 'Anchored an orange and rose palette against the food photography, pairing a heavy grotesk display face with a restrained mono for detail work and pricing.',
      },
      {
        step: '04',
        title: 'Applications',
        body: 'Rolled the system outward — menu, signage, packaging, uniforms and a social template set — documenting the rules so the identity stays consistent without a designer in the loop.',
      },
    ],
    gallery: [
      '/images/work/brand-identity-cover.svg',
      '/images/work/brand-identity-system.svg',
      '/images/work/brand-identity-guidelines.svg',
      '/images/work/brand-identity-social.svg',
    ],
    cover: '/images/work/brand-identity-cover.svg',
    featured: true,
    size: 'wide',
    concept: true,
    url: null,
  },
  {
    id: 'seasonal-social-kit',
    slug: 'social-media',
    number: '02',
    title: 'Seasonal Social Kit',
    subtitle: 'Repeatable content system for social media',
    categories: ['social-media', 'graphic-design'],
    year: '2026',
    role: 'Art direction, template system, copy hierarchy',
    tools: ['Adobe Photoshop', 'Figma', 'Adobe Illustrator'],
    overview:
      'A modular social media kit designed to stay consistent across a whole posting calendar. Six tile templates, a fixed type scale and one accent colour let a single designer ship a month of content without every post needing a new idea.',
    goal:
      'Make repetition look intentional — a recognisable grid where the template system is visible but the content still leads.',
    description:
      'Six flexible post templates, story frames and a grid system built for a full month of consistent content.',
    deliverables: [
      'Six post templates',
      'Story and reel covers',
      'Grid planning system',
      'Caption and hook patterns',
      'Export preset guide',
    ],
    process: [
      {
        step: '01',
        title: 'Content audit',
        body: 'Listed everything the brand needed to publish in a month — offers, new arrivals, behind-the-scenes, quotes and announcements — before designing a single layout.',
      },
      {
        step: '02',
        title: 'Grid architecture',
        body: 'Designed the grid as a checkerboard so tiles alternate between type-led and image-led posts, giving the profile rhythm when viewed as a whole.',
      },
      {
        step: '03',
        title: 'Template set',
        body: 'Six templates sharing one type scale, one accent and two layout families. Every template has a clear empty zone so swapping copy never breaks the composition.',
      },
      {
        step: '04',
        title: 'Hand-off',
        body: 'Documented safe areas, export sizes and a naming convention, then produced a month of filled examples to prove the system under real content volume.',
      },
    ],
    gallery: [
      '/images/work/social-media-cover.svg',
      '/images/work/social-media-grid.svg',
      '/images/work/social-media-poster.svg',
      '/images/work/social-media-brand.svg',
    ],
    cover: '/images/work/social-media-cover.svg',
    featured: true,
    size: 'tall',
    concept: true,
    url: null,
  },
  {
    id: 'wallet-app-ui',
    slug: 'ui-design',
    number: '03',
    title: 'Wallet App UI',
    subtitle: 'Mobile payments interface design',
    categories: ['ui-ux'],
    year: '2026',
    role: 'User flows, wireframes, high-fidelity UI, component system',
    tools: ['Figma', 'Adobe XD', 'Prototyping'],
    overview:
      'A mobile wallet interface concept covering the three screens that matter most: the home balance view, the send-money flow and transaction history. Designed for one-handed use, with the primary action reachable at the bottom of the thumb zone.',
    goal:
      'Reduce the send-money flow to three taps while keeping the balance and recent activity visible at a glance.',
    description:
      'User flows, wireframes and high-fidelity mobile screens for a payments app, with a reusable component system.',
    deliverables: [
      'User flows and happy paths',
      'Low-fidelity wireframes',
      'High-fidelity mobile UI',
      'Component and token library',
      'Interactive prototype',
    ],
    process: [
      {
        step: '01',
        title: 'Flow mapping',
        body: 'Started with the transfer flow on paper, then in a flowchart, to find where real send-money journeys break: too many fields, unclear confirmation, no way back.',
      },
      {
        step: '02',
        title: 'Wireframes',
        body: 'Grey-boxed the flow at real device sizes, testing reach and hierarchy before any visual decision was made.',
      },
      {
        step: '03',
        title: 'Visual system',
        body: 'Set a dark surface with a single orange action colour so the one tappable thing on each screen is unmistakable.',
      },
      {
        step: '04',
        title: 'Prototype & review',
        body: 'Connected the screens into a prototype, walked the flow on a small screen, and revised the confirmation step until the destructive action was hard to trigger by accident.',
      },
    ],
    gallery: [
      '/images/work/ui-design-cover.svg',
      '/images/work/ui-design-screens.svg',
      '/images/work/ui-design-wireframes.svg',
      '/images/work/ui-design-system.svg',
    ],
    cover: '/images/work/ui-design-cover.svg',
    featured: true,
    size: 'wide',
    concept: true,
    url: null,
  },
  {
    id: 'himalayan-kitchen-website',
    slug: 'web-design',
    number: '04',
    title: 'Himalayan Kitchen Website',
    subtitle: 'Responsive restaurant website design',
    categories: ['web-design', 'web-development'],
    year: '2026',
    role: 'UI/UX design, responsive design, frontend build',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    overview:
      'A responsive website design for the restaurant concept, built mobile-first around appetite appeal and fast browsing. Clear menu hierarchy, generous food imagery and a short path from landing to reservation.',
    goal:
      'Get a first-time visitor from the hero to the menu in one scroll, on a phone, without losing the atmosphere.',
    description:
      'Mobile-first restaurant website design — menu hierarchy, gallery, reservations and a component-driven build.',
    deliverables: [
      'Wireframes and page structure',
      'Responsive UI for three breakpoints',
      'Menu and gallery sections',
      'Reservation and contact flow',
      'Component-driven frontend build',
    ],
    process: [
      {
        step: '01',
        title: 'Content priority',
        body: 'Grouped everything on the page by intent — what it is, what it tastes like, when it is open, how to book — so each scroll answers one question.',
      },
      {
        step: '02',
        title: 'Mobile-first layout',
        body: 'Designed at 375px first, then expanded to tablet and desktop, locking typography and image ratios into a consistent scale as the layout grew.',
      },
      {
        step: '03',
        title: 'Visual direction',
        body: 'Carried the brand identity into the interface: dark surfaces, orange actions, editorial type and photography treated as the main event.',
      },
      {
        step: '04',
        title: 'Build',
        body: 'Implemented the approved screens as a component-driven responsive build with semantic structure and accessible focus states.',
      },
    ],
    gallery: [
      '/images/work/web-design-cover.svg',
      '/images/work/web-design-landing.svg',
      '/images/work/web-design-storefront.svg',
      '/images/work/web-design-alt.svg',
    ],
    cover: '/images/work/web-design-cover.svg',
    featured: true,
    size: 'standard',
    concept: true,
    url: null,
  },
  {
    id: 'saas-landing-page',
    slug: 'landing-page',
    number: '05',
    title: 'Product Landing Page',
    subtitle: 'SaaS marketing landing page concept',
    categories: ['web-design', 'ui-ux', 'web-development'],
    year: '2026',
    role: 'Layout design, section architecture, design system',
    tools: ['Figma', 'Adobe Illustrator', 'HTML', 'CSS'],
    overview:
      'A landing page concept for a small SaaS product. One page, five sections, one job: explain the product, prove it works and move the visitor to sign up without a tour.',
    goal:
      'Structure a single scrolling page so every section earns the next one, and keep signup reachable without hijacking the scroll.',
    description:
      'A conversion-focused landing page concept with hero, feature grid, trust strip and repeated signup paths.',
    deliverables: [
      'Section architecture',
      'Hero and value proposition design',
      'Feature grid and pricing teaser',
      'Trust strip',
      'Responsive behaviour spec',
    ],
    process: [
      {
        step: '01',
        title: 'Message order',
        body: 'Wrote the value proposition first, then ordered sections by the questions a visitor asks: what is it, who is it for, why trust it, how do I start.',
      },
      {
        step: '02',
        title: 'Hero exploration',
        body: 'Tested headline-led and product-led heroes, choosing the one that explained the product before asking for attention.',
      },
      {
        step: '03',
        title: 'Section design',
        body: 'Built a feature grid, a three-item trust strip and a pricing teaser, all sharing one grid and one type scale so the page feels authored rather than assembled.',
      },
      {
        step: '04',
        title: 'Behaviour',
        body: 'Specified sticky header, scroll-linked reveals and repeated signup paths, keeping motion subtle and reduced-motion safe.',
      },
    ],
    gallery: [
      '/images/work/landing-page-cover.svg',
      '/images/work/landing-page-alt.svg',
      '/images/work/landing-page-system.svg',
      '/images/work/landing-page-detail.svg',
    ],
    cover: '/images/work/landing-page-cover.svg',
    featured: false,
    size: 'wide',
    concept: true,
    url: null,
  },
  {
    id: 'festival-posters',
    slug: 'poster-series',
    number: '06',
    title: 'Festival Poster Series',
    subtitle: 'Large-format graphic design studies',
    categories: ['graphic-design'],
    year: '2026',
    role: 'Concept, layout, typography, print preparation',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop'],
    overview:
      'A series of large-format poster studies exploring how far type and geometry can be pushed while staying legible from a distance. Built as A0/A2/A3 concepts with matched crop versions for social.',
    goal:
      'Make a single geometric idea hold together at billboard scale and at thumbnail scale, in a series that reads as one set.',
    description:
      'A coordinated poster series — large-format concepts with matching social crops, built to read from across the street.',
    deliverables: [
      'Three poster concepts per series',
      'Type hierarchy studies',
      'Print-ready layout setup',
      'Social crop versions',
    ],
    process: [
      {
        step: '01',
        title: 'One idea per series',
        body: 'Committed to a single geometric rule per series — a circle, a triangle, a stacked grid — so every poster in the set shares a logic.',
      },
      {
        step: '02',
        title: 'Hierarchy at distance',
        body: 'Set the headline to read at roughly 25 metres, then tested it again as a 200px social crop; anything that failed the small test was reworked.',
      },
      {
        step: '03',
        title: 'Colour discipline',
        body: 'Restricted each series to two brand-aligned colours so the set stays recognisable when displayed together.',
      },
      {
        step: '04',
        title: 'Print setup',
        body: 'Prepared layouts with bleeds, safe margins and a defined colour profile so the concepts could move to print without a rebuild.',
      },
    ],
    gallery: [
      '/images/work/poster-series-cover.svg',
      '/images/work/poster-series-social.svg',
      '/images/work/poster-series-alt.svg',
      '/images/work/poster-series-brand.svg',
    ],
    cover: '/images/work/poster-series-cover.svg',
    featured: false,
    size: 'tall',
    concept: true,
    url: null,
  },
  {
    id: 'storefront-ui-system',
    slug: 'ecommerce-ui',
    number: '07',
    title: 'Storefront UI System',
    subtitle: 'E-commerce interface design concept',
    categories: ['ui-ux', 'web-design'],
    year: '2026',
    role: 'UX flows, wireframes, high-fidelity UI, responsive spec',
    tools: ['Figma', 'Prototyping', 'HTML', 'CSS'],
    overview:
      'An e-commerce interface concept covering the browse-to-checkout journey: product grid, product detail, cart, checkout and search. Designed so the same components work from a phone to a wide desktop grid.',
    goal:
      'Make product comparison effortless and keep checkout short enough that nothing feels abandoned.',
    description:
      'Full storefront interface concept — browse, detail, cart, checkout and search, built on one reusable component system.',
    deliverables: [
      'Browse and search flows',
      'Product detail layout',
      'Cart and checkout design',
      'Component library',
      'Responsive grid spec',
    ],
    process: [
      {
        step: '01',
        title: 'Journey audit',
        body: 'Traced the browse-to-checkout path and flagged every point where a shopper has to make a decision without enough information.',
      },
      {
        step: '02',
        title: 'Wireframes',
        body: 'Grey-boxed the six key screens, including empty and error states, before styling anything.',
      },
      {
        step: '03',
        title: 'Component system',
        body: 'Built product cards, price rows and filter controls as shared components so every screen inherits the same spacing and states.',
      },
      {
        step: '04',
        title: 'Responsive behaviour',
        body: 'Defined how the grid collapses from four columns to one, and how the cart becomes a persistent summary without competing with the product content.',
      },
    ],
    gallery: [
      '/images/work/ecommerce-ui-cover.svg',
      '/images/work/ecommerce-ui-mobile.svg',
      '/images/work/ecommerce-ui-wireframes.svg',
      '/images/work/ecommerce-ui-alt.svg',
    ],
    cover: '/images/work/ecommerce-ui-cover.svg',
    featured: false,
    size: 'standard',
    concept: true,
    url: null,
  },
  {
    id: 'terra-agriculture-website',
    slug: 'editorial-web',
    number: '08',
    title: 'Terra Agriculture',
    subtitle: 'Business website for an agriculture venture',
    categories: ['web-design', 'web-development'],
    year: '2026',
    role: 'UI/UX design, art direction, frontend build',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    overview:
      'A business website design for an agriculture venture, pairing an organic visual language with clear product presentation and a simple contact path. Content was grouped by intent so visitors get their answer in one or two scrolls.',
    goal:
      'Present a technical, trust-heavy business in a way that feels agricultural rather than corporate, without losing clarity.',
    description:
      'Section-based website design for an agriculture brand — services, products, process and enquiry flow.',
    deliverables: [
      'Brand-aligned colour and type',
      'Section-based page layout',
      'Service and product presentation',
      'Process storytelling section',
      'Responsive production build',
    ],
    process: [
      {
        step: '01',
        title: 'Grouping by intent',
        body: 'Organised the page around what the business offers, how it works and how to reach it — three questions, three blocks.',
      },
      {
        step: '02',
        title: 'Organic visual language',
        body: 'Used warm neutrals, deep contrast and a restrained accent to keep an industrial business approachable.',
      },
      {
        step: '03',
        title: 'Trust section',
        body: 'Turned the process — soil to supply — into a stepped visual story, which communicates reliability faster than a list of claims.',
      },
      {
        step: '04',
        title: 'Build & responsive',
        body: 'Implemented the design responsively with semantic structure, lazy-loaded imagery and a reduced-motion-safe build.',
      },
    ],
    gallery: [
      '/images/work/editorial-web-cover.svg',
      '/images/work/editorial-web-alt.svg',
      '/images/work/editorial-web-detail.svg',
      '/images/work/editorial-web-system.svg',
    ],
    cover: '/images/work/editorial-web-cover.svg',
    featured: false,
    size: 'wide',
    concept: true,
    url: null,
  },
]

/** Helper: all category ids used by a project. */
export const projectCategoryLabels = Object.fromEntries(
  projectCategories.map((c) => [c.id, c.label]),
)

/** Look up a project by its URL slug. */
export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null
}

/** Featured subset used on the Home page preview. */
export function getFeaturedProjects(limit = 3) {
  const featured = projects.filter((project) => project.featured)
  return (featured.length ? featured : projects).slice(0, limit)
}

export default projects