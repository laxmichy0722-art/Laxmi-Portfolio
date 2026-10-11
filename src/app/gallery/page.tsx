import type { Metadata } from "next";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Graphic Design Gallery",
  description:
    "Graphic design gallery by Laxmi Chaudhary — posters, social media creatives and visual experiments.",
};

export default function GalleryPage() {
  return <Gallery />;
}