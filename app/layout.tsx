import type { Metadata } from "next";
import "./globals.css";
import ContactDock from "@/components/ContactDock";
import AmbientExperience from "@/components/AmbientExperience";
import CustomCursor from "@/components/CustomCursor";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://devomatic.in").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Devomatic — Build. Automate. Operate. Scale.",
    template: "%s"
  },
  description:
    "Devomatic builds custom software, AI automation and digital workspace services that help businesses build, operate and scale.",
  openGraph: {
    title: "Devomatic — Build. Automate. Operate. Scale.",
    description:
      "Custom software, AI automation and business operations services for ambitious businesses.",
    url: siteUrl,
    siteName: "Devomatic",
    type: "website",
    images: ["/images/hero-emerald-sculpture.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Devomatic — Build. Automate. Operate. Scale.",
    description: "Technology that moves businesses forward.",
    images: ["/images/hero-emerald-sculpture.png"]
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Devomatic",
    url: siteUrl,
    logo: `${siteUrl}/images/devomatic-logo.webp`,
    email: "contact@devomatic.in",
    telephone: "+91-81466-83408",
    description:
      "Devomatic provides custom software development, AI automation and digital workspace services."
  };

  const website = { "@context": "https://schema.org", "@type": "WebSite", name: "Devomatic", url: siteUrl, inLanguage: "en", publisher: { "@type": "Organization", name: "Devomatic", url: siteUrl } };

  return (
    <html lang="en">
      <body>
        <AmbientExperience />
        <CustomCursor />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
        <ContactDock />
      </body>
    </html>
  );
}
