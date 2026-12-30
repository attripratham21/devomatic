import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://devomatic.in").replace(/\/$/, "");
export const BUSINESS_EMAIL = "contact@devomatic.in";
export const BUSINESS_NAME = "Devomatic";

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const canonical = absoluteUrl(path);
  return {
    title, description, alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: BUSINESS_NAME, type: "website", images: [{ url: "/images/hero-emerald-sculpture.png", width: 1600, height: 900, alt: "Devomatic digital product engineering and automation" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/images/hero-emerald-sculpture.png"] },
    robots: { index: true, follow: true }
  };
}

export function jsonLd(value: Record<string, unknown>) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
