"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

type SkillGroup = {
  title: string;
  hint: string;
  skills: { name: string; level: number }[];
};

const GROUPS: SkillGroup[] = [
  {
    title: "DESIGN",
    hint: "Visual & motion craft",
    skills: [
      { name: "Figma", level: 95 },
      { name: "Photoshop", level: 90 },
      { name: "Illustrator", level: 85 },
      { name: "After Effects", level: 75 },
      { name: "Premiere Pro", level: 70 },
      { name: "Lightroom", level: 70 },
    ],
  },
  {
    title: "FRONTEND",
    hint: "Interfaces that scale",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "React", level: 90 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    title: "BACKEND",
    hint: "Robust foundations",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "MySQL", level: 70 },
      { name: "PostgreSQL", level: 70 },
      { name: "REST APIs", level: 75 },
    ],
  },
  {
    title: "TOOLS",
    hint: "Ship with confidence",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 85 },
      { name: "Vercel", level: 80 },
      { name: "VS Code", level: 95 },
      { name: "Firebase", level: 75 },
      { name: "Postman", level: 75 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-shell">
        <SectionHeading
          label="SKILLS"
          title={
            <>
              My Tech <span className="accent">Stack</span>
            </>
          }
          copy="The tools I use every day to design, build and ship products."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: gi * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="panel p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[13px] font-bold tracking-[0.26em] text-white">
                  {group.title}
                </h3>
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#FF6500]" />
              </div>
              <p className="mt-1.5 text-[12px] italic text-[#6b6e72]">{group.hint}</p>

              <ul className="mt-6 flex flex-col gap-5">
                {group.skills.map((skill, si) => (
                  <li key={skill.name}>
                    <div className="flex items-center justify-between text-[13.5px]">
                      <span className="font-medium text-white/90">{skill.name}</span>
                      <span className="font-semibold text-accent">{skill.level}%</span>
                    </div>
                    <div
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)]"
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #FF6500, #FF8C42)",
                          boxShadow: "0 0 10px rgba(255,101,0,0.7)",
                        }}
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: 1.1,
                          delay: si * 0.08 + gi * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}