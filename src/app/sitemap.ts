import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  "",
  "/capabilities",
  "/services",
  "/process",
  "/quality",
  "/industries",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
