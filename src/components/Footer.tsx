"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaBehance } from "react-icons/fa";

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/skills", label: "Skills" },
];

const WORK_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Graphic Gallery" },
  { href: "/experience", label: "Experience" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: FaBehance, label: "Behance", href: "https://behance.net" },
];

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-[rgba(167,139,250,0.16)] bg-[rgba(7,11,30,0.86)] backdrop-blur-xl">
      <div className="mx-auto max-w-[1400px] px-[5%] py-16 lg:px-[6%]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3" aria-label="LAXMI — home">
              <img src="/logo.png" alt="LAXMI logo" className="h-10 w-auto object-contain" />
              <span className="flex flex-col leading-none">
                <span className="text-[22px] font-extrabold tracking-wide text-white">LAXMI</span>
                <span className="mt-1 text-[9px] font-medium tracking-[0.34em] text-muted">
                  DESIGNER • DEVELOPER
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-md text-[14.5px] leading-[1.85] text-muted">
              Designing brands and building digital experiences from Imadol, Lalitpur, Nepal — for
              clients worldwide.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-[14px] text-muted">
              <a
                href="mailto:laxmichy0722@gmail.com"
                className="flex w-fit items-center gap-2.5 transition-colors hover:text-accent"
              >
                <Mail size={15} className="text-accent" aria-hidden /> laxmichy0722@gmail.com
              </a>
              <span className="flex w-fit items-center gap-2.5">
                <MapPin size={15} className="text-accent" aria-hidden /> Imadol, Lalitpur
              </span>
            </div>
          </div>

          <nav aria-label="Footer explore navigation">
            <h3 className="text-[13px] font-bold tracking-[0.24em] text-white">EXPLORE</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14.5px] text-muted transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer work navigation">
            <h3 className="text-[13px] font-bold tracking-[0.24em] text-white">WORK</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {WORK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14.5px] text-muted transition-colors duration-300 hover:text-accent-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-[13px] font-bold tracking-[0.24em] text-white">SOCIAL</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(167,139,250,0.2)] bg-[rgba(17,24,52,0.6)] text-[#A0A0A0] transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[rgba(167,139,250,0.14)] pt-7 sm:flex-row">
          <p className="text-[13.5px] text-[#8b92b2]">© 2026 LAXMI. All Rights Reserved.</p>

          <motion.button
            type="button"
            onClick={toTop}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(167,139,250,0.5)] bg-[rgba(124,58,237,0.14)] text-accent transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(167,139,250,0.45)]"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
