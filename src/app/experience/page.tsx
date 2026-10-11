import type { Metadata } from "next";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional journey of Laxmi Chaudhary — graphic design, UI/UX and web development milestones.",
};

export default function ExperiencePage() {
  return <Experience />;
}