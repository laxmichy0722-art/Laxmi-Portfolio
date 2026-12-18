"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

const IMAGES = [
  { src: "/gallery/gallery-01.png", alt: "Graphic design poster with layered typography" },
  { src: "/gallery/gallery-02.png", alt: "Brand campaign social creative" },
  { src: "/gallery/gallery-03.png", alt: "Editorial poster design study" },
  { src: "/gallery/gallery-04.png", alt: "Colour-focused graphic design composition" },
  { src: "/gallery/gallery-05.png", alt: "Event promotion visual design" },
  { src: "/gallery/gallery-06.png", alt: "Minimal brand identity graphic" },
  { src: "/gallery/gallery-07.png", alt: "Social media creative layout" },
  { src: "/gallery/gallery-08.png", alt: "Typography-led poster design" },
  { src: "/gallery/gallery-09.png", alt: "Concept visual for a creative campaign" },
  { src: "/gallery/gallery-10.png", alt: "Graphic design portfolio piece" },
];

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const open = (nextIndex: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setIndex(nextIndex);
  };

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight")
        setIndex((current) => (current === null ? current : (current + 1) % IMAGES.length));
      if (event.key === "ArrowLeft")
        setIndex((current) =>
          current === null ? current : (current - 1 + IMAGES.length) % IMAGES.length,
        );
    };
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close]);

  const prev = () =>
    setIndex((current) => (current === null ? current : (current - 1 + IMAGES.length) % IMAGES.length));
  const next = () =>
    setIndex((current) => (current === null ? current : (current + 1) % IMAGES.length));

  return (
    <section id="gallery" className="relative">
      <div className="section-shell">
        <SectionHeading
          label="GRAPHIC DESIGN GALLERY"
          title={
            <>
              Visual work with <span className="accent">personality.</span>
            </>
          }
          copy="A collection of posters, social media creatives and visual experiments — each one built with intent."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {IMAGES.map((image, imageIndex) => (
            <motion.button
              key={image.src}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (imageIndex % 4) * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => open(imageIndex, event.currentTarget)}
              aria-label={`Open design ${imageIndex + 1}: ${image.alt}`}
              className="panel group relative aspect-[4/5] overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,11,30,0.78)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent-2 bg-[rgba(7,11,30,0.75)] text-accent-2 backdrop-blur-md">
                  <Maximize2 size={18} />
                </span>
              </span>
            </motion.button>
          ))}
        </div>

        <p className="mt-8 text-center text-[13.5px] text-muted">
          {IMAGES.length} design works — click any piece to view it full size.
        </p>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(7,11,30,0.92)] p-4 backdrop-blur-xl md:p-8"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-full w-full max-w-4xl overflow-hidden rounded-2xl border border-[rgba(167,139,250,0.22)] bg-[#0b1129] shadow-[0_40px_120px_rgba(0,0,0,0.75)]"
              role="dialog"
              aria-modal="true"
              aria-label={IMAGES[index].alt}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Close design"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(167,139,250,0.3)] bg-[rgba(7,11,30,0.78)] text-white backdrop-blur-md transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-[4/5] w-full bg-ink sm:aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={IMAGES[index].src}
                      alt={IMAGES[index].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 900px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous design"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(167,139,250,0.3)] bg-[rgba(7,11,30,0.78)] text-white backdrop-blur-md transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next design"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(167,139,250,0.3)] bg-[rgba(7,11,30,0.78)] text-white backdrop-blur-md transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  <ChevronRight size={20} />
                </button>

                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(167,139,250,0.24)] bg-[rgba(7,11,30,0.8)] px-4 py-1.5 text-[12.5px] font-semibold tracking-[0.14em] text-white/90 backdrop-blur-md">
                  {index + 1} / {IMAGES.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
