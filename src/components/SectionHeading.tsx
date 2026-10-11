import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  copy?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ label, title, copy, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "flex flex-col items-center text-center" : ""}>
      <Reveal>
        <span className="section-label">{label}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {copy ? (
        <Reveal delay={0.16}>
          <p className={`section-copy ${align === "center" ? "text-center" : ""}`}>{copy}</p>
        </Reveal>
      ) : null}
    </div>
  );
}