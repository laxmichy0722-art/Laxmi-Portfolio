import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "About LAXMI — graphic designer, UI/UX designer and full-stack developer from Imadol, Lalitpur, Nepal.",
};

export default function AboutPage() {
  return <About />;
}