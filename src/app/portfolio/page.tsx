import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work by Laxmi Chaudhary — brand identity, graphic design, UI/UX and web design projects.",
};

export default function PortfolioPage() {
  return (
    <>
      <Portfolio />
      <section className="section-shell pb-24">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-card px-8 py-10 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              Want to <span className="accent">see more</span>?
            </h2>
            <p className="mt-2 text-[14.5px] text-muted">
              Browse the full graphic design gallery — posters, creatives and visual experiments.
            </p>
          </div>
          <a href="/gallery" className="btn btn-primary whitespace-nowrap">
            Open Gallery
          </a>
        </div>
      </section>
    </>
  );
}