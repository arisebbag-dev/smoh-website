import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { conditions } from "@/lib/conditions";
import { articles } from "@/lib/articles";
import { legalPages } from "@/lib/legal";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/nechama-keller-sabel",
    "/approach",
    "/services",
    "/conditions",
    "/new-patients",
    "/new-patients/what-to-expect",
    "/new-patients/fees-insurance-superbills",
    "/faq",
    "/patient-resources",
    "/for-professionals",
    "/contact",
    "/request-consultation",
    "/legal",
  ];
  const dynamic = [
    ...services.map((s) => `/services/${s.slug}`),
    ...conditions.map((c) => `/conditions/${c.slug}`),
    ...articles.map((a) => `/patient-resources/${a.slug}`),
    ...legalPages.map((l) => `/legal/${l.slug}`),
  ];
  return [...staticRoutes, ...dynamic].map((path) => ({
    url: `${site.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/legal") ? 0.3 : 0.7,
  }));
}
