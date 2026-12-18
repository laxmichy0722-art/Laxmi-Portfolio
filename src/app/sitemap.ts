import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/skills",
  "/portfolio",
  "/gallery",
  "/experience",
  "/process",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
