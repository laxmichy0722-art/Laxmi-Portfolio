import type { Metadata } from "next";
import Process from "@/components/Process";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Laxmi Chaudhary turns ideas into reality — a clear six-step creative and development process.",
};

export default function ProcessPage() {
  return <Process />;
}