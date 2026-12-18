"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Layers3, PenTool } from "lucide-react";
import SectionHeading from "./SectionHeading";

const DISCIPLINES = [
  {
    title: "Graphic Design & Branding",
    copy: "Identity systems, posters, social campaigns and editorial pieces built to be remembered.",
    image: "/gallery/gallery-03.png",
    href: "/gallery",
    cta: "Open graphic gallery",
    icon: PenTool,
    tags: ["Brand identity", "Posters", "Social creatives"],
  },
  {
    title: "Web Design & Full-Stack",
    copy: "Responsive interfaces and production-ready applications — from UX flows to deployed code.",
    image: "/work/restaurant-web/1.svg",
    href: "/portfolio#web-design",
    cta: "Explore digital work",
    icon: Layers3,
    tags: ["UI/UX", "Web design", "Development"],
  },
];

export default function DisciplineShowcase() {
  return (
    <section className="section-shell border-t border-[rgba(167,139,250,0.1)]">
      <SectionHeading
        label="Two disciplines"
        title={
          <>
            Design and code, <span className="accent">working together.</span>
          </>
        }
        copy="I move between visual storytelling and engineering, so every brand decision is backed by a build that actually works."
      />

      <div className="mt-14 grid gap-7 lg:grid-cols-2">
        {DISCIPLINES.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                className="panel group flex h-full flex-col overflow-hidden focus-visible:outline-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                  <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(167,139,250,0.4)] bg-[rgba(7,11,30,0.72)] text-accent backdrop-blur-md">
                    <Icon size={20} />
                  </span>
                  <span className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-gradient-to-br from-accent-3 to-accent-2 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-[23px] font-extrabold leading-snug text-white transition-colors duration-300 group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.8] text-muted">{item.copy}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[rgba(167,139,250,0.2)] bg-[rgba(124,58,237,0.08)] px-3 py-1 text-[11.5px] font-semibold text-[#c4b5fd]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[13.5px] font-semibold text-accent-2">
                    {item.cta}
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
