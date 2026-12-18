"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X, ChevronLeft, ChevronRight, Code2, Monitor, Palette } from "lucide-react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "branding", label: "Branding" },
  { key: "graphic-design", label: "Graphic Design" },
  { key: "ui-ux", label: "UI/UX" },
  { key: "web-design", label: "Web Design" },
  { key: "development", label: "Development" },
] as const;

type Discipline = "graphic" | "web" | "development";
type Project = {
  num: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  tags: string[];
  sections: Discipline[];
};

const GROUPS = [
  {
    key: "graphic",
    id: "graphic-design",
    label: "Graphic Design & Branding",
    copy: "Identities, campaigns and editorial pieces with a distinct visual voice.",
    icon: Palette,
  },
  {
    key: "web",
    id: "web-design",
    label: "Web & UI Design",
    copy: "Conversion-minded interfaces, design systems and responsive web experiences.",
    icon: Monitor,
  },
  {
    key: "development",
    id: "full-stack",
    label: "Full-Stack Development",
    copy: "Production-ready applications with thoughtful architecture and clean code.",
    icon: Code2,
  },
] as const;

const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Himalayan Kitchen",
    category: "Branding",
    description: "Brand identity system for a restaurant concept.",
    images: [
      "/work/himalayan-kitchen/1.svg",
      "/work/himalayan-kitchen/2.svg",
      "/work/himalayan-kitchen/3.svg",
      "/work/himalayan-kitchen/4.svg",
    ],
    tags: ["branding", "graphic-design"],
    sections: ["graphic"],
  },
  {
    num: "02",
    title: "Seasonal Social Kit",
    category: "Branding",
    description: "Repeatable content system for social media.",
    images: [
      "/work/seasonal-social/1.svg",
      "/work/seasonal-social/2.svg",
      "/work/seasonal-social/3.svg",
      "/work/seasonal-social/4.svg",
    ],
    tags: ["branding", "graphic-design"],
    sections: ["graphic"],
  },
  {
    num: "03",
    title: "Festival Poster Series",
    category: "Graphic Design",
    description: "Large-format graphic design studies.",
    images: [
      "/work/poster-series/1.svg",
      "/work/poster-series/2.svg",
      "/work/poster-series/3.svg",
      "/work/poster-series/4.svg",
    ],
    tags: ["graphic-design"],
    sections: ["graphic"],
  },
  {
    num: "04",
    title: "Wallet App UI",
    category: "UI/UX",
    description: "Mobile payments interface design.",
    images: [
      "/work/wallet-app/1.svg",
      "/work/wallet-app/2.svg",
      "/work/wallet-app/3.svg",
      "/work/wallet-app/4.svg",
    ],
    tags: ["ui-ux"],
    sections: ["web"],
  },
  {
    num: "05",
    title: "Storefront UI System",
    category: "UI/UX • Development",
    description: "E-commerce interface design concept.",
    images: [
      "/work/storefront-ui/1.svg",
      "/work/storefront-ui/2.svg",
      "/work/storefront-ui/3.svg",
      "/work/storefront-ui/4.svg",
    ],
    tags: ["ui-ux", "development"],
    sections: ["web", "development"],
  },
  {
    num: "06",
    title: "Himalayan Kitchen Website",
    category: "Web Design",
    description: "Responsive restaurant website design.",
    images: [
      "/work/restaurant-web/1.svg",
      "/work/restaurant-web/2.svg",
      "/work/restaurant-web/3.svg",
      "/work/restaurant-web/4.svg",
    ],
    tags: ["web-design", "development"],
    sections: ["web", "development"],
  },
  {
    num: "07",
    title: "Product Landing Page",
    category: "Web Design",
    description: "SaaS marketing landing page concept.",
    images: [
      "/work/landing-page/1.svg",
      "/work/landing-page/2.svg",
      "/work/landing-page/3.svg",
      "/work/landing-page/4.svg",
    ],
    tags: ["web-design", "ui-ux"],
    sections: ["web"],
  },
  {
    num: "08",
    title: "Terra Agriculture",
    category: "Web Design • Development",
    description: "Business website for an agriculture venture.",
    images: [
      "/work/terra-agriculture/1.svg",
      "/work/terra-agriculture/2.svg",
      "/work/terra-agriculture/3.svg",
      "/work/terra-agriculture/4.svg",
    ],
    tags: ["web-design", "development"],
    sections: ["web", "development"],
  },
  {
    num: "09",
    title: "Portfolio Template",
    category: "Graphic Design",
    description: "Editorial portfolio template designed in Adobe InDesign.",
    images: ["/work/portfolio-template/1.webp"],
    tags: ["graphic-design"],
    sections: ["graphic"],
  },
];

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onOpen(project)}
      aria-label={`Open ${project.title} project gallery`}
      className="panel group flex w-full cursor-pointer flex-col overflow-hidden text-left"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.images[0]}
          alt={`${project.title} — ${project.description}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,11,30,0.9)] via-[rgba(7,11,30,0.22)] to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95" />

        <span className="absolute left-4 top-4 rounded-full border border-[rgba(167,139,250,0.5)] bg-[rgba(7,11,30,0.78)] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#c4b5fd] uppercase backdrop-blur-md">
          {project.category}
        </span>

        <span className="absolute right-4 top-4 font-serif text-[24px] font-bold italic text-white/25 transition-colors duration-500 group-hover:text-accent-2">
          {project.num}
        </span>

        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
          <span className="btn btn-primary !px-6 !py-3 text-[14px] translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
            View Project <ArrowRight size={16} />
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-accent uppercase">
          PROJECT {project.num}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-[2.4rem] text-[22px] font-extrabold leading-snug text-white transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-[2.9rem] text-[14.5px] leading-relaxed text-muted">
          {project.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13.5px] font-semibold text-[#8b92b2] transition-colors duration-300 group-hover:text-accent-2">
          View Project
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </motion.button>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visible =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(activeFilter));

  const closeProject = useCallback(() => {
    setSelected(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const openProject = (project: Project) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelected(project);
    setSlide(0);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeProject();
      if (event.key === "ArrowRight") setSlide((current) => (current + 1) % selected.images.length);
      if (event.key === "ArrowLeft")
        setSlide((current) => (current - 1 + selected.images.length) % selected.images.length);
    };
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, closeProject]);

  const next = () => selected && setSlide((current) => (current + 1) % selected.images.length);
  const prev = () =>
    selected && setSlide((current) => (current - 1 + selected.images.length) % selected.images.length);

  return (
    <section id="portfolio" className="relative">
      <div className="section-shell">
        <SectionHeading
          label="PORTFOLIO"
          title={
            <>
              Selected <span className="accent">Work</span>
            </>
          }
          copy="A selection of brands, interfaces and digital products crafted for real clients."
        />

        <div className="mt-10 flex flex-wrap gap-3" role="tablist" aria-label="Portfolio filters">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
                activeFilter === filter.key
                  ? "border-transparent bg-gradient-to-r from-accent-3 to-accent-2 text-white shadow-[0_8px_26px_rgba(124,58,237,0.35)]"
                  : "border-[rgba(167,139,250,0.18)] bg-[rgba(17,24,52,0.5)] text-[#a8b0cc] hover:border-[rgba(167,139,250,0.5)] hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {activeFilter === "all" ? (
          <div className="mt-16 space-y-20">
            {GROUPS.map((group) => {
              const projects = PROJECTS.filter((project) => project.sections.includes(group.key));
              const Icon = group.icon;
              return (
                <div key={group.key} id={group.id} className="scroll-mt-28">
                  <div className="flex flex-wrap items-end justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(167,139,250,0.35)] bg-[rgba(124,58,237,0.12)] text-accent">
                          <Icon size={20} />
                        </span>
                        <h3 className="text-[25px] font-extrabold tracking-tight text-white sm:text-[28px]">
                          {group.label}
                        </h3>
                      </div>
                      <p className="mt-4 max-w-xl text-[14.5px] leading-[1.8] text-muted">{group.copy}</p>
                    </div>
                    <span className="rounded-full border border-[rgba(251,146,60,0.3)] bg-[rgba(249,115,22,0.08)] px-4 py-1.5 text-[12px] font-bold tracking-[0.16em] text-accent-2 uppercase">
                      {projects.length} projects
                    </span>
                  </div>

                  <motion.div layout className="mt-8 grid gap-7 md:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                      {projects.map((project) => (
                        <ProjectCard key={`${group.key}-${project.num}`} project={project} onOpen={openProject} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              );
            })}
          </div>
        ) : (
          <motion.div layout className="mt-12 grid gap-7 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <ProjectCard key={project.num} project={project} onOpen={openProject} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {visible.length === 0 && (
          <p className="mt-14 text-center text-muted">No projects in this category yet.</p>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(7,11,30,0.9)] p-4 backdrop-blur-xl md:p-8"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeProject();
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[rgba(167,139,250,0.22)] bg-[#0b1129] shadow-[0_40px_120px_rgba(0,0,0,0.75)]"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} gallery`}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProject}
                aria-label="Close project"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(167,139,250,0.3)] bg-[rgba(7,11,30,0.78)] text-white backdrop-blur-md transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-[16/10] bg-ink">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={selected.images[slide]}
                      alt={`${selected.title} — design ${slide + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {selected.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous image"
                      className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(167,139,250,0.3)] bg-[rgba(7,11,30,0.78)] text-white backdrop-blur-md transition-all duration-300 hover:border-accent hover:text-accent"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next image"
                      className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(167,139,250,0.3)] bg-[rgba(7,11,30,0.78)] text-white backdrop-blur-md transition-all duration-300 hover:border-accent hover:text-accent"
                    >
                      <ChevronRight size={20} />
                    </button>

                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(167,139,250,0.24)] bg-[rgba(7,11,30,0.8)] px-4 py-1.5 text-[12.5px] font-semibold tracking-[0.14em] text-white/90 backdrop-blur-md">
                      {slide + 1} / {selected.images.length}
                    </span>
                  </>
                )}
              </div>

              <div className="p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12px] font-semibold tracking-[0.2em] text-accent uppercase">
                    PROJECT {selected.num}
                  </p>
                  <span className="rounded-full border border-[rgba(251,146,60,0.4)] bg-[rgba(249,115,22,0.1)] px-3.5 py-1 text-[11.5px] font-bold tracking-[0.12em] text-accent-2 uppercase">
                    {selected.category}
                  </span>
                </div>
                <h3 className="mt-3 text-[26px] font-extrabold text-white">{selected.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{selected.description}</p>

                {selected.images.length > 1 && (
                  <div className="mt-6 grid grid-cols-4 gap-3">
                    {selected.images.map((src, index) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setSlide(index)}
                        aria-label={`Show image ${index + 1}`}
                        className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                          index === slide
                            ? "border-accent shadow-[0_0_18px_rgba(167,139,250,0.4)]"
                            : "border-[rgba(167,139,250,0.14)] opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image src={src} alt="" fill sizes="170px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
