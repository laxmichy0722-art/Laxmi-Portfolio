import type { Metadata } from "next";
import Skills from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Skills and tech stack of Laxmi Chaudhary — design tools and full-stack development technologies.",
};

export default function SkillsPage() {
  return <Skills />;
}