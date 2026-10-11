"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";

const SKILL_CHIPS = [
  "Graphic Design",
  "Brand Identity",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Creative Direction",
];

const STATS = [
  { value: 50, suffix: "+", label: "Projects" },
  { value: 20, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "+", label: "Technologies" },
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 46;
    const tick = () => {
      frame += 1;
      const progress = Math.min(frame / total, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-shell">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              label="ABOUT ME"
              title={
                <>
                  More Than Just <span className="accent">Design.</span>
                </>
              }
            />

            <p className="section-copy mt-7 leading-[1.9]">
              I&apos;m a multidisciplinary creative professional combining graphic design, UI/UX
              design, branding, and full-stack development to build meaningful brands and digital
              products.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {SKILL_CHIPS.map((chip, i) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-card px-4 py-2.5 text-[13.5px] font-medium text-white/90"
                >
                  <Check size={14} className="text-accent" aria-hidden />
                  {chip}
                </motion.span>
              ))}
            </div>

            <div className="mt-9">
              <a href="/services" className="btn btn-ghost">
                Learn More <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 pt-4 lg:pt-10">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="panel relative overflow-hidden p-6 text-center sm:p-8"
              >
                <span
                  className="absolute inset-x-0 top-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,101,0,0.7), transparent)",
                  }}
                  aria-hidden
                />
                <p className="text-[clamp(2.2rem,4vw,3.1rem)] font-extrabold leading-none text-accent">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-[13px] font-medium tracking-[0.14em] text-[#A0A0A0] uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}