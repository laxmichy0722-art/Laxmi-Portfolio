import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Laxmi Chaudhary for branding, graphic design, UI/UX or web development projects.",
};

export default function ContactPage() {
  return <Contact />;
}