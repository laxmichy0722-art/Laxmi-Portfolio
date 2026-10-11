/**
 * Professional journey / timeline — rendered on /journey and previewed on /about.
 *
 * IMPORTANT: the entries below describe LEARNING and DESIGN DEVELOPMENT, which
 * is a factual account of skill areas. They deliberately carry phase labels
 * rather than invented dates, employers, institutions, clients or awards.
 *
 * Add a `period` string (e.g. '2025 — Present'), `org` or `location` to any entry
 * once those details are confirmed and true. The section renders them
 * automatically; every field is optional apart from a unique key.
 *
 * Entry shape:
 * {
 *   id:         'unique-id',
 *   period:     'Phase label or date range',
 *   title:      'Milestone or focus',
 *   body:       'One or two sentences about what this stage involved.',
 *   highlights: ['Bullet one', 'Bullet two'],
 *   current:    true,   // renders an "Active" marker
 *   future:     true,   // renders a "Goal" marker
 * }
 */
export const journey = [
  {
    id: 'foundation',
    period: 'Foundation',
    title: 'Visual design fundamentals',
    body: 'Started with the rules everything else builds on — typography, colour relationships, spacing and layout — by studying strong editorial and brand work and rebuilding the structure behind it.',
    highlights: ['Typography & hierarchy', 'Colour theory', 'Grid & layout'],
  },
  {
    id: 'identity',
    period: 'Brand',
    title: 'Identity and print systems',
    body: 'Moved from single pieces into complete systems: logo construction, colour and type pairing, and the collateral that proves an identity works outside a screen.',
    highlights: ['Logo construction', 'Brand guidelines', 'Print artwork'],
  },
  {
    id: 'social',
    period: 'Social',
    title: 'Content for social platforms',
    body: 'Learned to design content as a set rather than isolated posts — grid planning, template systems and campaign pieces designed to be recognised at thumbnail size.',
    highlights: ['Grid planning', 'Template systems', 'Campaign creative'],
  },
  {
    id: 'interface',
    period: 'Interface',
    title: 'UI/UX and design systems',
    body: 'Shifted from visual design to interface design: user flows, wireframes, high-fidelity screens and component libraries that keep a product consistent as it grows.',
    highlights: ['User flows', 'Wireframing', 'Component systems'],
  },
  {
    id: 'web',
    period: 'Web',
    title: 'Responsive web design and build',
    body: 'Combined design with implementation — responsive layouts, modern CSS and enough JavaScript and React to build the interactions a static comp cannot show.',
    highlights: ['Responsive layout', 'HTML / CSS', 'React components'],
  },
  {
    id: 'practice',
    period: 'Now',
    title: 'Building a documented portfolio',
    body: 'Treating concept work as a discipline: every project documented with a goal, a process, decisions and finished screens — the same structure a real case study needs.',
    highlights: ['Concept case studies', 'Process documentation', 'Visual polish'],
    current: true,
  },
  {
    id: 'next',
    period: 'Next',
    title: 'Future goals',
    body: 'Deepening motion and interaction design, strengthening design-system thinking across disciplines, and building a body of real client work to replace the concept studies on this site.',
    highlights: ['Motion & interaction', 'Design systems', 'Client projects'],
    future: true,
  },
]

export default journey