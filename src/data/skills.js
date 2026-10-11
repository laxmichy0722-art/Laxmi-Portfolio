/**
 * Skills & tools — grouped, no invented proficiency percentages.
 * `icon` maps to a Lucide icon name (see src/components/Icon.jsx).
 */
export const skillGroups = [
  {
    id: 'design',
    label: 'Design Tools',
    icon: 'Palette',
    items: [
      { name: 'Adobe Photoshop', icon: 'Layers' },
      { name: 'Adobe Illustrator', icon: 'PenTool' },
      { name: 'Figma', icon: 'Frame' },
      { name: 'Canva', icon: 'Shapes' },
      { name: 'Adobe InDesign', icon: 'BookOpen' },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    icon: 'Globe',
    items: [
      { name: 'HTML', icon: 'Code2' },
      { name: 'CSS', icon: 'Braces' },
      { name: 'JavaScript', icon: 'FileCode2' },
      { name: 'React', icon: 'Atom' },
      { name: 'Responsive Design', icon: 'Smartphone' },
    ],
  },
  {
    id: 'development',
    label: 'Development',
    icon: 'Terminal',
    items: [
      { name: 'Node.js', icon: 'Server' },
      { name: 'REST API', icon: 'Webhook' },
      { name: 'Git', icon: 'GitBranch' },
      { name: 'GitHub', icon: 'Github' },
      { name: 'Database Basics', icon: 'Database' },
    ],
  },
]

/** Soft capabilities rendered as a quiet "approach" list. */
export const strengths = [
  {
    title: 'Visual systems',
    body: 'Grid, type scale and colour systems that stay consistent as a brand grows.',
  },
  {
    title: 'Interface clarity',
    body: 'Screens that read at a glance and behave predictably across every screen size.',
  },
  {
    title: 'Design + build',
    body: 'I design and implement, so what is designed is exactly what ships.',
  },
  {
    title: 'Detail discipline',
    body: 'Alignment, rhythm, contrast and the small choices that make work feel finished.',
  },
]

/** Design interests — what the work is drawn towards. Rendered on /about. */
export const interests = [
  {
    id: 'typography',
    icon: 'Type',
    title: 'Typography',
    body: 'Type-led layouts where hierarchy does the explaining before any graphic element does.',
  },
  {
    id: 'identity',
    icon: 'Fingerprint',
    title: 'Identity systems',
    body: 'Marks, colour and rules that stay coherent from a business card to a storefront.',
  },
  {
    id: 'interface',
    icon: 'Smartphone',
    title: 'Interface design',
    body: 'Mobile-first products where every screen has one obvious job to do.',
  },
  {
    id: 'direction',
    icon: 'Aperture',
    title: 'Art direction',
    body: 'Composition, imagery and colour balance that give the work its atmosphere.',
  },
  {
    id: 'motion',
    icon: 'Waves',
    title: 'Motion & interaction',
    body: 'Movement used to explain a change of state, never as decoration on its own.',
  },
  {
    id: 'print',
    icon: 'Printer',
    title: 'Print craft',
    body: 'Large-format artwork with proper setup — bleeds, margins and colour profiles.',
  },
]

/** Disciplines used for the compact Home page highlight row. */
export const disciplineHighlights = [
  { label: 'Graphic Design', icon: 'PenTool' },
  { label: 'Brand Identity', icon: 'Fingerprint' },
  { label: 'Social Media Design', icon: 'Instagram' },
  { label: 'UI/UX Design', icon: 'LayoutDashboard' },
  { label: 'Website Design', icon: 'MonitorSmartphone' },
  { label: 'Landing Pages', icon: 'MousePointerClick' },
]

export default skillGroups
