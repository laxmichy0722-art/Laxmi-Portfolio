"use client";

import { motion } from "framer-motion";
import {
  Palette,
  PenTool,
  Code2,
  Globe,
  ShoppingCart,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const SERVICES = [
  {
    num: "01",
    icon: Palette,
    title: "Brand & Graphic Design",
    description:
      "Logo design, brand identity, social media graphics, marketing materials and visual systems.",
  },
  {
    num: "02",
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Modern interfaces, prototypes, design systems, user flows and responsive experiences.",
  },
  {
    num: "03",
    icon: Code2,
    title: "Full-Stack Development",
    description: "Modern frontend and backend applications with scalable architecture.",
  },
  {
    num: "04",
    icon: Globe,
    title: "Creative Web Design",
    description:
      "High-end websites, landing pages, portfolios and interactive experiences.",
  },
  {
    num: "05",
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description:
      "Modern online stores, payment integrations, product systems and admin dashboards.",
  },
  {
    num: "06",
    icon: Megaphone,
    title: "Digital Branding",
    description: "Complete digital identity and creative strategy.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative">
      <div className="section-shell">
        <SectionHeading
          label="SERVICES"
          title={
            <>
              What I <span className="accent">Do</span>
            </>
          }
          copy="From the first sketch to the final deploy — design and development under one roof."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.num}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="panel group relative overflow-hidden p-7"
              >
                <span
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(circle, rgba(255,101,0,0.22), transparent 70%)",
                  }}
                  aria-hidden
                />
                <div className="flex items-start justify-between">
                  <span className="flex h-13 w-13 items-center justify-center rounded-xl border border-[rgba(255,101,0,0.35)] bg-[rgba(255,101,0,0.1)] text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-[rgba(255,101,0,0.18)] group-hover:shadow-[0_0_22px_rgba(255,101,0,0.35)]">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <span className="font-serif text-[26px] font-bold italic text-[#1e2124] transition-colors duration-300 group-hover:text-accent">
                    {service.num}
                  </span>
                </div>

                <h3 className="mt-6 text-[19px] font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.75] text-muted">
                  {service.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#5f6165] transition-colors duration-300 group-hover:text-accent">
                  View Service
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}