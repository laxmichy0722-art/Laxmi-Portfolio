"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import { SiFigma, SiJavascript, SiReact, SiNodedotjs } from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";
import Image from "next/image";

function AdobeMark({ label }: { label: "Ps" | "Ai" }) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden focusable="false">
      <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <text
        x="12"
        y="16.4"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Inter, Arial, sans-serif"
        fill="currentColor"
      >
        {label}
      </text>
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: 0.12 * index, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

type Badge = {
  label: string;
  icon: React.ReactNode;
  pos: string;
  delay: string;
};

const BADGES: Badge[] = [
  { label: "Figma", icon: <SiFigma size={17} />, pos: "top-[3%] left-[-4%] md:left-[-7%]", delay: "0s" },
  { label: "Photoshop", icon: <AdobeMark label="Ps" />, pos: "top-[16%] right-[-8%] md:right-[-12%]", delay: "0.7s" },
  { label: "Illustrator", icon: <AdobeMark label="Ai" />, pos: "top-[46%] right-[-11%] md:right-[-15%]", delay: "1.4s" },
  { label: "HTML5", icon: <FaHtml5 size={17} />, pos: "bottom-[30%] right-[-4%] md:right-[-7%]", delay: "0.4s" },
  { label: "CSS3", icon: <FaCss3Alt size={17} />, pos: "bottom-[4%] right-[6%] md:right-[2%]", delay: "1.1s" },
  { label: "JavaScript", icon: <SiJavascript size={17} />, pos: "bottom-[1%] left-[10%] md:left-[4%]", delay: "1.8s" },
  { label: "React", icon: <SiReact size={17} />, pos: "bottom-[24%] left-[-9%] md:left-[-14%]", delay: "0.9s" },
  { label: "Node.js", icon: <SiNodedotjs size={17} />, pos: "top-[40%] left-[-8%] md:left-[-13%]", delay: "1.5s" },
  { label: "UI/UX", icon: <HiOutlineSquare3Stack3D size={17} />, pos: "top-[14%] left-[4%] md:left-[-1%]", delay: "0.2s" },
];

const PARTICLES = [
  { top: "8%", left: "18%", size: 5, delay: "0s" },
  { top: "22%", left: "88%", size: 4, delay: "1.2s" },
  { top: "70%", left: "6%", size: 4, delay: "0.6s" },
  { top: "84%", left: "76%", size: 5, delay: "1.8s" },
  { top: "48%", left: "96%", size: 3, delay: "2.4s" },
  { top: "60%", left: "90%", size: 4, delay: "0.3s" },
  { top: "12%", left: "60%", size: 3, delay: "2.1s" },
  { top: "92%", left: "34%", size: 4, delay: "1.5s" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-accent-3/20 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-56 h-[360px] w-[360px] rounded-full bg-accent-2/10 blur-[120px]" aria-hidden />

      <div className="section-shell flex min-h-screen flex-col justify-center pt-32 pb-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
              <span className="inline-flex items-center gap-3 rounded-full border border-[rgba(167,139,250,0.28)] bg-[rgba(17,24,52,0.7)] px-5 py-2 text-[11px] font-semibold tracking-[0.24em] text-[#c4b5fd] backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  style={{ animation: "pulse-dot 2s ease-out infinite" }}
                  aria-hidden
                />
                AVAILABLE FOR FREELANCE PROJECTS
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-8 font-serif text-[17px] italic tracking-[0.14em] text-white/85"
            >
              HELLO, I&apos;M <span className="gradient-text not-italic font-sans font-bold">LAXMI.</span>
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-4 text-[clamp(2.6rem,6.2vw,5.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
            >
              Designing Brands.
              <br />
              <span className="gradient-text">Building Digital</span>
              <br />
              Experiences.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-7 flex flex-wrap items-center gap-3 text-[17px] font-semibold text-white"
            >
              Graphic Designer &amp; Full-Stack Developer
              <Sparkles size={17} className="text-accent-2" aria-hidden />
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-4 max-w-xl text-[15.5px] leading-[1.85] text-muted"
            >
              I transform ideas into powerful brands, intuitive digital experiences, and scalable web
              applications — from the first sketch to the final deploy.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link href="/contact" className="btn btn-primary">
                Hire Me <ArrowRight size={17} />
              </Link>
              <Link href="/portfolio" className="btn btn-ghost">
                <Eye size={17} /> View Portfolio
              </Link>
              <Link href="/gallery" className="btn btn-ghost">
                <Sparkles size={17} /> Graphic Gallery
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[540px]"
          >
            <div className="relative aspect-square">
              <div
                className="absolute inset-[5%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(124,58,237,0.36) 0%, rgba(249,115,22,0.12) 46%, transparent 72%)",
                  filter: "blur(16px)",
                }}
                aria-hidden
              />

              <div
                className="absolute inset-0 rounded-full border border-dashed border-[rgba(167,139,250,0.22)]"
                style={{ animation: "orbit-spin 46s linear infinite" }}
                aria-hidden
              >
                <span className="absolute left-1/2 top-[-5px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_#a78bfa]" />
                <span className="absolute bottom-[18%] left-[-4px] h-2 w-2 rounded-full bg-accent-2 shadow-[0_0_10px_#fb923c]" />
              </div>

              <div
                className="absolute inset-[7%] rounded-full border border-[rgba(167,139,250,0.28)]"
                style={{ animation: "orbit-spin 34s linear infinite reverse" }}
                aria-hidden
              >
                <span className="absolute right-[10%] top-[6%] h-3 w-3 rounded-full border-2 border-accent-2 bg-ink" />
              </div>

              <div className="absolute inset-[13%] rounded-full border border-[rgba(167,139,250,0.12)]" aria-hidden />

              {PARTICLES.map((particle, index) => (
                <span
                  key={index}
                  className="absolute rounded-full bg-accent"
                  style={{
                    top: particle.top,
                    left: particle.left,
                    width: particle.size,
                    height: particle.size,
                    animation: `twinkle 3.4s ease-in-out ${particle.delay} infinite`,
                  }}
                  aria-hidden
                />
              ))}

              <div className="absolute inset-[16%] rounded-full bg-gradient-to-br from-accent via-accent-3 to-accent-2 p-[3px] shadow-[0_0_60px_rgba(124,58,237,0.34),0_0_120px_rgba(249,115,22,0.14)]">
                <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-ink">
                  <Image
                    src="/profile.jpg"
                    alt="Portrait of LAXMI, graphic designer and full-stack developer"
                    fill
                    sizes="(max-width: 1024px) 70vw, 380px"
                    priority
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(7,11,30,0.42)] via-transparent to-transparent" />
                </div>
              </div>

              <div className="glass absolute bottom-[9%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)] sm:bottom-[6%]">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-3 to-accent-2 text-white">
                  <Sparkles size={17} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[13px] font-bold text-white">Laxmi Chaudhary</span>
                  <span className="text-[10.5px] font-semibold tracking-[0.18em] text-[#c4b5fd] uppercase">
                    Design + Code
                  </span>
                </span>
              </div>

              {BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className={`glass absolute z-10 hidden items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.55)] sm:flex ${badge.pos}`}
                  style={{ animation: `floaty 5.5s ease-in-out ${badge.delay} infinite` }}
                >
                  <span className="text-accent-2">{badge.icon}</span>
                  {badge.label}
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2.5 sm:hidden">
              {BADGES.map((badge) => (
                <span
                  key={badge.label}
                  className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white"
                >
                  <span className="text-accent-2">{badge.icon}</span>
                  {badge.label}
                </span>
              ))}
            </div>

            <p className="hand-note absolute -bottom-4 right-0 hidden text-right sm:block lg:-right-4">
              Turning Ideas into Reality ♡
            </p>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8b92b2]">SCROLL</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
