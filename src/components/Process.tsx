"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const STEPS = [
  { num: "01", title: "DISCOVER", description: "Understand the idea, audience and goals." },
  { num: "02", title: "STRATEGY", description: "Create the creative and technical direction." },
  { num: "03", title: "DESIGN", description: "Create the visual system and user experience." },
  { num: "04", title: "DEVELOP", description: "Turn the design into a functional product." },
  { num: "05", title: "LAUNCH", description: "Test, optimize and launch." },
  { num: "06", title: "GROW", description: "Improve performance and scale the product." },
];

export default function Process() {
  return (
    <section id="process" className="relative">
      <div className="section-shell">
        <SectionHeading
          label="PROCESS"
          title={
            <>
              How I Turn Ideas <span className="accent">Into Reality</span>
            </>
          }
          copy="A clear, repeatable process that keeps design and development moving in the same direction."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="panel group relative overflow-hidden p-7"
            >
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(255,101,0,0.4)] bg-[rgba(255,101,0,0.1)] font-serif text-[17px] font-bold italic text-accent transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,101,0,0.4)]">
                  {step.num}
                </span>
                <span className="text-[15px] font-extrabold tracking-[0.2em] text-white">
                  {step.title}
                </span>
              </div>
              <p className="mt-5 text-[14.5px] leading-[1.8] text-muted">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}