
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowUpRight,
  Monitor,
  Smartphone,
  Code2,
  Search,
  BriefcaseBusiness,
  Palette,
} from "lucide-react";

import { services, workspace } from "@/lib/content";
import {
  SubPageShell,
  PageHero,
  CTASection,
} from "@/components/SubPage";

const groups = [...new Set(services.map((s) => s.category))];

export const metadata = pageMetadata(
  "/services",
  "Software Development & AI Automation Services | Devomatic",
  "Explore Devomatic custom software, website development, AI automation, CRM, healthcare software, portfolio websites and product support services."
);

const portfolioFeatures = [
  {
    icon: Monitor,
    title: "Personal Portfolios",
    description:
      "Professional websites for individuals who want to showcase their identity, skills and achievements.",
  },
  {
    icon: Code2,
    title: "Developer Portfolios",
    description:
      "Present your technical skills, projects, GitHub repositories and live applications.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Portfolios",
    description:
      "Build a professional online presence for agencies, consultants and growing businesses.",
  },
  {
    icon: Palette,
    title: "Creative Portfolios",
    description:
      "Showcase design work, photography, creative projects and visual experiences.",
  },
  {
    icon: Smartphone,
    title: "Responsive Experiences",
    description:
      "Deliver a consistent experience across desktops, tablets and mobile devices.",
  },
  {
    icon: Search,
    title: "SEO & Lead Generation",
    description:
      "Make your portfolio easier to discover and give visitors a clear way to contact you.",
  },
];

export default function ServicesPage() {
  return (
    <SubPageShell>
      <PageHero
        number="01"
        eyebrow="OUR CAPABILITIES"
        title="The right tools."
        accent="The right team."
        description="From custom software and AI automation to the operational support behind your systems, bring the capabilities you need together with one engineering partner."
      />

      {/* MAIN SERVICES CATALOGUE */}
      <section className="catalog-section">
        <div className="catalog-intro" data-reveal>
          <span className="section-kicker">
            BUILT AROUND YOUR BUSINESS
          </span>

          <h2>
            Fourteen capabilities.
            <br />
            <em>One engineering team.</em>
          </h2>

          <p>
            Start with the problem, not a product list. Explore the
            services below to see where Devomatic can help.
          </p>
        </div>

        {groups.map((group, gi) => (
          <div className="catalog-group" key={group}>
            <div className="catalog-group-head" data-reveal>
              <span>
                {String(gi + 1).padStart(2, "0")} / SERVICE AREA
              </span>
              <h3>{group}</h3>
            </div>

            <div className="catalog-grid">
              {services
                .filter((s) => s.category === group)
                .map((s) => (
                  <Link
                    href={`/services/${s.slug}`}
                    className="catalog-card"
                    key={s.slug}
                    data-reveal
                  >
                    <div className="catalog-card-top">
                      <span>{s.icon}</span>
                      <small>{s.category}</small>
                      <ArrowUpRight size={17} />
                    </div>

                    <h4>{s.title}</h4>
                    <p>{s.short}</p>

                    <span className="card-link">
                      Explore service
                      <ArrowUpRight size={14} />
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* PORTFOLIO WEBSITE DEVELOPMENT */}
      <section className="portfolio-service-section">
        <div className="portfolio-service-inner">
          <div className="portfolio-service-copy" data-reveal>
            <span className="portfolio-service-eyebrow">
              WEBSITE DEVELOPMENT / PERSONAL BRANDING
            </span>

            <h2>
              Your work deserves
              <br />
              a better <em>digital presence.</em>
            </h2>

            <p>
              Your portfolio should do more than display your work.
              It should communicate your expertise, establish
              credibility and help you create new opportunities.
              Devomatic builds professional portfolio websites for
              developers, designers, freelancers, professionals and
              businesses.
            </p>

            <div className="portfolio-service-tags">
              <span>Personal Portfolios</span>
              <span>Developer Portfolios</span>
              <span>Business Portfolios</span>
              <span>Creative Portfolios</span>
              <span>Interactive Websites</span>
            </div>

            <Link
              href="/services/portfolio-website"
              className="button button-light"
            >
              Explore Portfolio Development
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="portfolio-service-visual" data-reveal>
            <div className="portfolio-browser">
              <div className="portfolio-browser-bar">
                <span />
                <span />
                <span />
                <small>YOUR DIGITAL IDENTITY</small>
              </div>

              <div className="portfolio-browser-content">
                <span>PORTFOLIO / YOUR NEXT CHAPTER</span>

                <h3>
                  Designed to
                  <br />
                  make an
                  <br />
                  <em>impression.</em>
                </h3>

                <div className="portfolio-browser-bottom">
                  <span>WORK · ABOUT · CONTACT</span>
                  <span>↗</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="portfolio-features-grid">
          {portfolioFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                className="portfolio-feature-card"
                key={feature.title}
                data-reveal
              >
                <div className="portfolio-feature-icon">
                  <Icon size={21} />
                </div>

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* DIGITAL WORKSPACE */}
      <section className="workspace-teaser">
        <div className="section-kicker" data-reveal>
          <span>NEW SERVICE LINE</span>
          <span>DIGITAL WORKSPACE</span>
        </div>

        <h2 data-reveal>
          Your extended
          <br />
          <em>operations team.</em>
        </h2>

        <p data-reveal>
          Six practical services to help your business support,
          maintain, test and extend the systems and teams it depends on.
        </p>

        <div className="workspace-mini-grid">
          {workspace.map((s, i) => (
            <Link
              href={`/services/${s.slug}`}
              key={s.slug}
              data-reveal
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{s.title}</strong>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>

        <Link
          className="button button-light"
          href="/services/digital-workspace"
        >
          Explore Digital Workspace
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* FINAL CTA */}
      <CTASection title="Tell us what's slow, manual or missing." />
    </SubPageShell>
  );
}
