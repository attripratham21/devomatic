import type { MetadataRoute } from "next";
import { services, workspace, products, industries } from "@/lib/content";
import { portfolio } from "@/lib/portfolio";
import { articles } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", "/services/digital-workspace",
    ...services.map(x => `/services/${x.slug}`), ...workspace.map(x => `/services/${x.slug}`),
    "/products", ...products.map(x => `/products/${x.slug}`),
    "/industries", ...industries.map(x => `/industries/${x.slug}`),
    "/portfolio", ...portfolio.map(x => `/portfolio/${x.slug}`),
    "/about", "/contact", "/book-a-call", "/pricing", "/faq", "/resources", "/blog", "/privacy", "/terms",
    ...Object.keys(articles).map(slug => `/blog/${slug}`)
  ];
  return [...new Set(paths)].map(path => ({
    url: `${SITE_URL}${path === "/" ? "/" : path.replace(/\/$/, "")}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : ["/services", "/products", "/contact"].includes(path) ? 0.9 : 0.65
  }));
}
