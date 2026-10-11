/**
 * Core personal information — single source of truth for the whole site.
 * Edit the values here and every section updates automatically.
 */
export const personal = {
  name: 'Laxmi Chaudhary',
  firstName: 'Laxmi',
  lastName: 'Chaudhary',
  profession: 'Graphic Designer & Web Designer',
  location: 'Imadol, Lalitpur, Nepal',
  locationShort: 'Imadol — Lalitpur',
  country: 'Nepal',
  email: 'laxmichy0722@gmail.com',
  phone: '+977 9742987676',
  phoneHref: 'tel:+9779742987676',
  emailHref: 'mailto:laxmichy0722@gmail.com',
  tagline: 'Designing Ideas. Building Experiences.',
  portrait: '/images/profile.jpg',
  roles: [
    'Graphic Designer',
    'Web Designer',
    'UI/UX Designer',
    'Creative Developer',
  ],
  availability: {
    open: true,
    label: 'Available for projects',
  },
}

/** Site-wide metadata (SEO + document title handled in index.html). */
export const site = {
  title: 'Laxmi Chaudhary — Graphic Designer & Web Designer',
  description:
    'Laxmi Chaudhary is a Graphic Designer and Web Designer based in Imadol, Lalitpur, specializing in graphic design, branding, UI/UX and modern responsive websites.',
  /**
   * Canonical / production origin. Replace `https://example.com/` with your real
   * domain before deploying, then update index.html + robots.txt + sitemap.xml.
   */
  url: 'https://example.com/',
  locale: 'en_US',
  year: 2026,
}

/**
 * Primary navigation. Order here = order in the navbar.
 * `path` drives real routing; `id` is kept for the active-section indicator and
 * for any in-page anchor that still needs to scroll rather than navigate.
 */
export const navLinks = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'work', label: 'Work', path: '/work' },
  { id: 'skills', label: 'Skills', path: '/skills' },
  { id: 'journey', label: 'Journey', path: '/journey' },
  { id: 'contact', label: 'Contact', path: '/contact' },
]

/** Fullscreen marquee content (Personal Brand Marquee). */
export const marqueeWords = [
  'LAXMI CHAUDHARY',
  'GRAPHIC DESIGNER',
  'WEB DESIGNER',
  'UI/UX DESIGNER',
  'CREATIVE DEVELOPER',
]

export default personal
