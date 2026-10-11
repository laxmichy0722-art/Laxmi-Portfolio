import {
  AlertCircle,
  Aperture,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  BookOpen,
  Braces,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CodeXml,
  Database,
  Dribbble,
  Facebook,
  FileCode2,
  Fingerprint,
  Frame,
  Github,
  GitBranch,
  Globe,
  Grid2x2,
  Info,
  Instagram,
  Keyboard,
  Layers,
  Layers3,
  LayoutDashboard,
  Linkedin,
  Loader,
  Lock,
  Mail,
  MapPin,
  Maximize,
  Milestone,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  PenTool,
  Phone,
  Plus,
  Printer,
  Send,
  Server,
  Shapes,
  Smartphone,
  Sparkles,
  Target,
  Terminal,
  Type,
  User,
  Waves,
  Webhook,
  X,
} from 'lucide-react'

/**
 * Behance is not part of the Lucide set (Lucide retired most brand marks), so
 * it is drawn here with the same 24px / 2px-stroke geometry as every other icon
 * to keep the icon system visually consistent.
 */
export function BehanceIcon({ size = 24, strokeWidth = 2, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 5h5.2a3.1 3.1 0 0 1 0 6.2H3z" />
      <path d="M3 11.2h5.8a3.4 3.4 0 0 1 0 6.8H3z" />
      <path d="M14.6 13.6h6.3a3.2 3.2 0 0 0-6.4-.4 3.4 3.4 0 0 0 3.1 4.8" />
      <path d="M15.4 7.6h5.1" />
    </svg>
  )
}

/**
 * Explicit icon registry. Keeping this as a static map (instead of importing the
 * whole library) lets the bundler tree-shake unused icons.
 */
const REGISTRY = {
  AlertCircle,
  Aperture,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  BookOpen,
  Braces,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  Code2: CodeXml,
  Database,
  Dribbble,
  Facebook,
  FileCode2,
  Fingerprint,
  Frame,
  Github,
  GitBranch,
  Globe,
  Grid2x2,
  Info,
  Instagram,
  Keyboard,
  Layers,
  Layers3,
  LayoutDashboard,
  Linkedin,
  Loader,
  Lock,
  Mail,
  MapPin,
  Maximize,
  Milestone,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  PenTool,
  Phone,
  Plus,
  Printer,
  Send,
  Server,
  Shapes,
  Smartphone,
  Sparkles,
  Target,
  Terminal,
  Type,
  User,
  Waves,
  Webhook,
  X,
  behance: BehanceIcon,
}

/**
 * Renders a Lucide icon (or the custom Behance mark) by name.
 *
 * @param {object} props
 * @param {string} props.name key from REGISTRY
 * @param {number} [props.size]
 * @param {number} [props.strokeWidth]
 * @param {string} [props.className]
 */
export default function Icon({ name, size = 20, strokeWidth = 1.75, className = '', ...rest }) {
  const Cmp = REGISTRY[name]
  if (!Cmp) return null

  return (
    <Cmp
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  )
}

export { REGISTRY }