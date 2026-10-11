"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const TIMELINE = [
  {
    period: "2026 — Present",
    title: "Graphic Designer & Full-Stack Developer",
    description:
      "Designing brands and shipping end-to-end digital products — from identity systems to production web applications.",
    current: true,
  },
  {
    period: "2025 — 2026",
    title: "UI/UX & Web Designer",
    description:
      "Crafting user-centered interfaces, design systems and high-converting websites for growing businesses.",
  },
  {
    period: "2024 — 2025",
    title: "Graphic Designer",
    description:
      "Built a strong foundation in visual design — logos, marketing materials, social media creatives and brand guidelines.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="section-shell">
        <SectionHeading
          label="EXPERIENCE"
          title={
            <>
              My <span className="accent">Journey</span>
            </>
          }
          copy="Every project has been a step toward blending design craft with engineering."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <span
            className="absolute left-[10px] top-0 h-full w-px bg-[linear-gradient(180deg,rgba(255,101,0,0.7),rgba(255,255,255,0.12),transparent)]"
            aria-hidden
          />

          <ul className="flex flex-col gap-10">
            {TIMELINE.map((item, i) => (
              <motion.li
                key={item.period}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-10"
              >
                <span
                  className={`absolute left-0 top-1.5 h-[21px] w-[21px] rounded-full border-2 ${
                    item.current
                      ? "border-accent bg-[rgba(255,101,0,0.2)] shadow-[0_0_18px_rgba(255,101,0,0.65)]"
                      : "border-[rgba(255,101,0,0.55)] bg-card"
                  }`}
                  aria-hidden
                >
                  <span className="absolute inset-[5px] rounded-full bg-accent" />
                </span>

                <div className="panel p-6 sm:p-7">
                  <span
                    className={`inline-block rounded-full border px-4 py-1.5 text-[12px] font-bold tracking-[0.14em] ${
                      item.current
                        ? "border-[rgba(255,101,0,0.5)] bg-[rgba(255,101,0,0.12)] text-accent"
                        : "border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] text-[#A0A0A0]"
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.8] text-muted">{item.description}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}