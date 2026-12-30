import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl, jsonLd } from "@/lib/seo";

export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const list = [{ label: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
  return <>
    <nav className="seo-breadcrumbs" aria-label="Breadcrumb">{list.map((item, index) => <span key={`${item.label}-${index}`}>{index > 0 && <ChevronRight size={12} aria-hidden="true" />}{item.href && index < list.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</span>)}</nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
  </>;
}
