
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Layers3,
  Globe2,
  Sparkles,
  Code2,
  Workflow,
  Building2,
  ShoppingBag,
  HeartPulse,
  Menu,
  X,
} from "lucide-react";

const projects = [
  {
    title: "Chintan Chikitsa",
    category: "Websites",
    type: "LIVE WEBSITE",
    sector: "Wellness & Healing",
    description:
      "A refined digital experience for a holistic wellness practice, connecting its services, practitioner information and visitor booking journey.",
    focus: [
      "Service presentation",
      "Brand experience",
      "Enquiry and booking journey",
      "Responsive development",
    ],
    image: "/images/showcase/work-chintan.webp",
    url: "https://www.chintanchikitsa.com/",
    number: "01",
    icon: HeartPulse,
  },
  {
    title: "Light Space Well Being",
    category: "Websites",
    type: "LIVE WEBSITE",
    sector: "Wellbeing & Personal Growth",
    description:
      "A calm, nature-inspired website experience presenting practitioner-led wellbeing, hypnotherapy and holistic services.",
    focus: [
      "Service-led website structure",
      "Visual storytelling",
      "Information architecture",
      "Responsive experience",
    ],
    image: "/images/showcase/work-lightspace.webp",
    url: "https://www.lightspacewellbeing.com/",
    number: "02",
    icon: Sparkles,
  },
  {
    title: "CareAxis",
    category: "Concepts",
    type: "CONCEPT SHOWCASE",
    sector: "Healthcare Technology",
    description:
      "A healthcare operations concept exploring connected patient administration, appointment coordination and hospital workflows.",
    focus: [
      "Patient administration",
      "Appointment workflows",
      "Clinical operations",
      "Management dashboards",
    ],
    image: "/images/showcase/work-hms.webp",
    url: "/contact",
    number: "03",
    icon: Building2,
  },
  {
    title: "EstateFlow",
    category: "Concepts",
    type: "CONCEPT SHOWCASE",
    sector: "Real Estate Technology",
    description:
      "A property operations concept designed around organised listings, customer enquiries and portfolio visibility.",
    focus: [
      "Property listings",
      "Enquiry management",
      "Portfolio overview",
      "Operations dashboards",
    ],
    image: "/images/showcase/work-property-portal.webp",
    url: "/contact",
    number: "04",
    icon: Layers3,
  },
  {
    title: "Nexa Intelligence",
    category: "Concepts",
    type: "CONCEPT SHOWCASE",
    sector: "AI & Automation",
    description:
      "An AI-assisted workspace concept exploring customer conversations, support workflows and operational insights.",
    focus: [
      "AI-assisted support",
      "Conversation management",
      "Operational insights",
      "Workflow automation",
    ],
    image: "/images/showcase/work-ai-automation.webp",
    url: "/contact",
    number: "05",
    icon: Workflow,
  },
  {
    title: "Commerce Atelier",
    category: "Concepts",
    type: "CONCEPT SHOWCASE",
    sector: "Digital Commerce",
    description:
      "A digital commerce experience concept focused on product discovery, catalogue presentation and customer journeys.",
    focus: [
      "Product catalogue",
      "Product discovery",
      "Storefront experience",
      "Customer journey",
    ],
    image: "/images/showcase/work-commerce.webp",
    url: "/contact",
    number: "06",
    icon: ShoppingBag,
  },
  {
    title: "Finora",
    category: "Software",
    type: "SOFTWARE PROJECT",
    sector: "Financial Technology",
    description:
      "A financial partner workspace project focused on presenting investment information and organising partner-facing business activities.",
    focus: [
      "Partner workspace",
      "Financial information",
      "Application interface",
      "Business workflows",
    ],
    image: "/images/showcase/product-flow.webp",
    url: "/contact",
    number: "07",
    icon: Layers3,
  },
  {
    title: "SocialVerse",
    category: "Software",
    type: "PLATFORM PROJECT",
    sector: "Social Technology",
    description:
      "A social technology project exploring digital interactions, content experiences and connected community engagement.",
    focus: [
      "Social interface",
      "User interaction",
      "Content experience",
      "Platform development",
    ],
    image: "/images/showcase/product-learn.webp",
    url: "/contact",
    number: "08",
    icon: Globe2,
  },
  {
    title: "LedgerWorks",
    category: "Software",
    type: "APPLICATION PROJECT",
    sector: "Business Productivity",
    description:
      "A business productivity application project focused on structured billing information and streamlined document workflows.",
    focus: [
      "Billing workflows",
      "Document generation",
      "Application interface",
      "Business productivity",
    ],
    image: "/images/showcase/work-commerce.webp",
    url: "/contact",
    number: "09",
    icon: Code2,
  },
  {
    title: "Desktop Nexus",
    category: "Software",
    type: "FRONTEND PROJECT",
    sector: "Interface Engineering",
    description:
      "A desktop-inspired interface development project exploring interactive components, application layouts and frontend engineering.",
    focus: [
      "Desktop interface",
      "Interactive components",
      "Visual consistency",
      "Frontend engineering",
    ],
    image: "/images/showcase/work-property-portal.webp",
    url: "/contact",
    number: "10",
    icon: Code2,
  },
  {
    title: "Vision Intelligence",
    category: "AI",
    type: "AI / ML PROJECT",
    sector: "Computer Vision",
    description:
      "Technical computer vision work exploring motion detection, face recognition and image-processing applications.",
    focus: [
      "Motion detection",
      "Face recognition",
      "Image processing",
      "Computer vision",
    ],
    image: "/images/showcase/work-ai-automation.webp",
    url: "/contact",
    number: "11",
    icon: Workflow,
  },
  {
    title: "Predictive Analytics",
    category: "AI",
    type: "MACHINE LEARNING PROJECT",
    sector: "Healthcare Analytics",
    description:
      "A machine-learning project exploring predictive modelling, dataset preparation and model evaluation using diabetes-related data.",
    focus: [
      "Data preparation",
      "Predictive modelling",
      "Model evaluation",
      "Machine learning",
    ],
    image: "/images/showcase/work-hms.webp",
    url: "/contact",
    number: "12",
    icon: HeartPulse,
  },
];

const filters = [
  "All work",
  "Websites",
  "Software",
  "AI",
  "Concepts",
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All work"
        ? projects
        : projects.filter(
            (project) => project.category === activeFilter
          ),
    [activeFilter]
  );

  return (
    <main className="portfolio-page">
      <header className="nav sub-nav">
  <Link
    href="/"
    className="brand brand-logo"
    aria-label="Devomatic home"
    onClick={closeMenu}
  >
    <Image
      src="/images/devomatic-logo.webp"
      alt="Devomatic"
      width={225}
      height={36}
      priority
    />
  </Link>

  <nav className="sub-nav-links">
    <Link href="/services" onClick={closeMenu}>Services</Link>
    <Link href="/products" onClick={closeMenu}>Products</Link>
    <Link href="/industries" onClick={closeMenu}>Industries</Link>
    <Link href="/portfolio" onClick={closeMenu}>Our Work</Link>
    <Link href="/pricing" onClick={closeMenu}>Pricing</Link>
    <Link href="/about" onClick={closeMenu}>About</Link>
    <Link href="/blog" onClick={closeMenu}>Journal</Link>
    <Link href="/contact" onClick={closeMenu}>Contact</Link>
  </nav>

  <Link className="nav-cta" href="/book-a-call">
    Let's talk <ArrowUpRight size={15} />
  </Link>
</header>

      <section className="portfolio-hero">
        <div className="portfolio-hero-grid" />

        <div className="portfolio-hero-content">
          <div className="portfolio-eyebrow">
            <span className="portfolio-live-dot" />
            DEVOMATIC / SELECTED WORK
          </div>

          <h1>
            Work that moves
            <br />
            ideas <em>forward.</em>
          </h1>

          <p>
            A closer look at selected website experiences, software
            applications and digital product concepts. Thoughtful design,
            engineering and technology built around real business needs.
          </p>

          <div className="portfolio-hero-actions">
            <a
              href="#projects"
              className="portfolio-primary-btn"
            >
              Explore the work <ArrowDown size={16} />
            </a>

            <Link
              href="/contact"
              className="portfolio-text-link"
            >
              Have a project in mind? <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="portfolio-hero-bottom">
          <span>
            DESIGN / ENGINEERING / DIGITAL EXPERIENCES
          </span>
          <span>BASED IN INDIA · WORKING WORLDWIDE</span>
        </div>

        <div className="portfolio-hero-index">
          <span>WORK</span>
          <strong>01—12</strong>
        </div>
      </section>

      <section className="portfolio-intro">
        <div className="portfolio-section-label">
          <span>01</span>
          <span>OUR APPROACH</span>
        </div>

        <div className="portfolio-intro-content">
          <h2>
            Not just how it
            <br />
            <em>looks. How it works.</em>
          </h2>

          <div>
            <p>
              A good digital experience should do more than look
              impressive. It should make information easier to understand,
              help people take action and support the way a business operates.
            </p>

            <p>
              Explore our website showcases, software projects and
              illustrative product concepts. Concept work is labelled
              clearly so visitors can distinguish it from live examples.
            </p>
          </div>
        </div>
      </section>

      <section
        className="portfolio-projects"
        id="projects"
      >
        <div className="portfolio-section-label">
          <span>02</span>
          <span>PROJECT EXPLORER</span>
        </div>

        <div className="portfolio-projects-heading">
          <div>
            <h2>
              Selected work
              <br />
              <em>across disciplines.</em>
            </h2>

            <p>
              Explore website showcases, software projects and digital
              product concepts across different industries.
            </p>
          </div>

          <div
            className="portfolio-filter"
            aria-label="Filter projects"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-project-grid">
          {visibleProjects.map((project) => {
            const isLive = project.type === "LIVE WEBSITE";

            return (
              <article
                className="portfolio-project-card"
                key={project.number}
              >
                <a
                  className="portfolio-project-image"
                  href={project.url}
                  target={isLive ? "_blank" : undefined}
                  rel={isLive ? "noreferrer" : undefined}
                  aria-label={`${
                    isLive ? "Visit" : "Discuss"
                  } ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} project visual`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="portfolio-cover-image"
                  />

                  <span className="portfolio-card-type">
                    {project.type}
                  </span>

                  <span className="portfolio-card-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </a>

                <div className="portfolio-project-card-copy">
                  <div className="portfolio-card-meta">
                    <span>{project.sector}</span>
                    <span>{project.number} / 12</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="portfolio-card-focus">
                    {project.focus.slice(0, 3).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target={isLive ? "_blank" : undefined}
                    rel={isLive ? "noreferrer" : undefined}
                    className="portfolio-card-link"
                  >
                    {isLive
                      ? "Visit website"
                      : "Discuss a similar project"}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="portfolio-capabilities">
        <div className="portfolio-section-label">
          <span>03</span>
          <span>WHAT WE CAN BUILD</span>
        </div>

        <h2>
          From first idea
          <br />
          to <em>working product.</em>
        </h2>

        <div className="portfolio-capability-grid">
          <div>
            <Code2 size={23} />
            <h3>Websites & platforms</h3>
            <p>
              Business websites, portals, customer experiences and web
              applications.
            </p>
          </div>

          <div>
            <Layers3 size={23} />
            <h3>Business software</h3>
            <p>
              Custom systems, CRM platforms and tools built around
              business workflows.
            </p>
          </div>

          <div>
            <Workflow size={23} />
            <h3>AI & automation</h3>
            <p>
              Practical automation solutions connecting tools and
              reducing repetitive work.
            </p>
          </div>

          <div>
            <Globe2 size={23} />
            <h3>Ongoing improvement</h3>
            <p>
              Maintenance, quality checks and improvements as products
              evolve.
            </p>
          </div>
        </div>
      </section>

      <section className="portfolio-cta">
        <span>HAVE SOMETHING IN MIND?</span>

        <h2>
          Your next project
          <br />
          starts <em>here.</em>
        </h2>

        <p>
          Tell us what you are planning to build, improve or automate.
          We can discuss the requirements and work out a practical next step.
        </p>

        <div className="portfolio-cta-actions">
          <Link
            href="/contact"
            className="portfolio-cta-button"
          >
            Discuss your project <ArrowUpRight size={17} />
          </Link>

          <Link
            href="/contact"
            className="portfolio-cta-secondary"
          >
            Book a consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="portfolio-footer">
        <Link
          href="/"
          className="portfolio-footer-brand"
        >
          <Image
            src="/images/devomatic-logo.webp"
            alt="Devomatic"
            width={170}
            height={31}
          />
        </Link>

        <span>
          PRODUCT ENGINEERING · DIGITAL EXPERIENCES · INDIA
        </span>

        <Link href="/">
          BACK TO DEVOMATIC ↗
        </Link>
      </footer>
    </main>
  );
}
