import type { MetadataRoute } from "next";
import { projects } from "./projects";
import { services } from "./services/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL;
  if (!base) return [];
  return ["/", "/work", "/studio", "/services", "/contact", "/privacy", ...projects.map(({ slug }) => `/work/${slug}`),
    ...services.map(({ slug }) => `/services/${slug}`)].map((path) => ({ url: new URL(path, base).href }));
}
