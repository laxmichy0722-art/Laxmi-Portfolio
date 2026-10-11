import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services by Laxmi Chaudhary — brand identity, graphic design, UI/UX design, web design and full-stack development.",
};

export default function ServicesPage() {
  return <Services />;
}