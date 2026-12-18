import Link from "next/link";
import Hero from "@/components/Hero";
import DisciplineShowcase from "@/components/DisciplineShowcase";
import SectionHeading from "@/components/SectionHeading";
import {
  ArrowUpRight,
  Palette,
  Code2,
  Layers,
  FolderKanban,
  History,
  MessageCircle,
  Images,
  Workflow,
} from "lucide-react";

const EXPLORE = [
  {
    href: "/about",
    icon: Palette,
    title: "About Me",
    text: "Who I am, what I value, and the journey behind my work.",
  },
  {
    href: "/services",
    icon: Layers,
    title: "Services",
    text: "Brand identity, graphic design, UI/UX and modern web development.",
  },
  {
    href: "/skills",
    icon: Code2,
    title: "Skills",
    text: "The tools and stacks I use to design and build with confidence.",
  },
  {
    href: "/portfolio",
    icon: FolderKanban,
    title: "Portfolio",
    text: "Selected projects across branding, UI/UX and web design.",
  },
  {
    href: "/gallery",
    icon: Images,
    title: "Graphic Gallery",
    text: "Posters, social creatives and visual experiments.",
  },
  {
    href: "/experience",
    icon: History,
    title: "Experience",
    text: "My professional timeline and what I've shipped along the way.",
  },
  {
    href: "/process",
    icon: Workflow,
    title: "Process",
    text: "How an idea moves from first sketch to polished launch.",
  },
  {
    href: "/contact",
    icon: MessageCircle,
    title: "Contact",
    text: "Have an idea? Let's turn it into reality — get in touch.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <DisciplineShowcase />

      <section className="section-shell border-t border-[rgba(167,139,250,0.1)]">
        <SectionHeading
          label="Explore"
          title={
            <>
              Everything you need to know about{" "}
              <span className="accent">my work</span>
            </>
          }
          copy="Browse the pages below to explore my services, skills, portfolio and experience — or jump straight to the contact page to start a project."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="panel group relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1.5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(167,139,250,0.35)] bg-[rgba(124,58,237,0.12)] text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 flex items-center gap-2 text-[18px] font-semibold text-white">
                  {card.title}
                  <ArrowUpRight
                    size={17}
                    className="text-accent-2 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted">{card.text}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
