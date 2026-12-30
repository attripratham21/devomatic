
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Headset,
  Wrench,
  Layers3,
  ShieldCheck,
  ChartNoAxesCombined,
  Users,
  Workflow,
  Sparkles,
} from "lucide-react";
import HeroScene from "./HeroScene";
import ContactForm from "./ContactForm";

const workspace = [
  {
    n: "01",
    title: "Service Desk",
    desc: "Responsive technical support, ticket handling and incident coordination that keep teams moving.",
    icon: Headset,
    href: "/services/service-desk",
  },
  {
    n: "02",
    title: "Software Maintenance",
    desc: "Ongoing fixes, updates, security care and performance improvements for business-critical software.",
    icon: Wrench,
    href: "/services/software-maintenance",
  },
  {
    n: "03",
    title: "White Label Development",
    desc: "Extend your agency's delivery capacity with discreet development support under your brand.",
    icon: Layers3,
    href: "/services/white-label-development",
  },
  {
    n: "04",
    title: "QA & Testing",
    desc: "Manual, functional, regression and API testing that helps teams release with confidence.",
    icon: ShieldCheck,
    href: "/services/qa-testing",
  },
  {
    n: "05",
    title: "Sales Support",
    desc: "Lead research, qualification, CRM updates and appointment coordination for your sales pipeline.",
    icon: ChartNoAxesCombined,
    href: "/services/sales-support",
  },
  {
    n: "06",
    title: "HR & Interview Support",
    desc: "Candidate sourcing, resume screening and interview coordination to support your hiring workflow.",
    icon: Users,
    href: "/services/hr-interview-support",
  },
];

const capabilities = [
  {
    num: "01",
    title: "Digital product development",
    desc: "Custom websites, software, CRM platforms and applications engineered around the way your business works.",
    icon: Code2,
    tags: ["Custom software", "Web development", "CRM & portals"],
  },
  {
    num: "02",
    title: "AI & business automation",
    desc: "Connect tools, reduce repetitive work and introduce useful intelligence into everyday operations.",
    icon: BrainCircuit,
    tags: ["AI automation", "Chatbots", "Workflow integration"],
  },
  {
    num: "03",
    title: "Digital workspace",
    desc: "A practical extension of your team for technology support, quality, development and business operations.",
    icon: Workflow,
    tags: ["Service desk", "QA & maintenance", "Sales & HR support"],
  },
  {
    num: "04",
    title: "Digital growth",
    desc: "Improve your digital presence and create better paths from discovery to customer enquiry.",
    icon: Sparkles,
    tags: ["SEO", "Digital marketing", "Lead generation"],
  },
];

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.fromTo(
          ".hero-copy .eyebrow",
          { y: 18, opacity: 0, letterSpacing: "0.28em" },
          {
            y: 0,
            opacity: 1,
            letterSpacing: "0.16em",
            duration: 1,
            ease: "power3.out",
            delay: 0.15,
          }
        );

        gsap.fromTo(
          ".hero-copy h1",
          { y: 90, opacity: 0, rotateX: -12, transformOrigin: "50% 100%" },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.25,
            ease: "power4.out",
            delay: 0.25,
          }
        );

        gsap.fromTo(
          ".hero-lede, .hero-actions, .hero-foot",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.13,
            ease: "power3.out",
            delay: 0.65,
          }
        );

        gsap.fromTo(
          ".hero-art",
          { scale: 0.82, opacity: 0, rotate: -5 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 1.5,
            ease: "power3.out",
            delay: 0.25,
          }
        );

        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 52, opacity: 0, clipPath: "inset(0 0 12% 0)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

        gsap.utils
          .toArray<HTMLElement>(
            ".work-image, .workspace-visual, .product-orbit"
          )
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 35, scale: 0.94 },
              {
                y: -25,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>(
            ".capability-row, .partner-model-points > div"
          )
          .forEach((el) => {
            el.addEventListener("mouseenter", () =>
              gsap.to(el, {
                x: 10,
                duration: 0.35,
                ease: "power2.out",
              })
            );

            el.addEventListener("mouseleave", () =>
              gsap.to(el, {
                x: 0,
                duration: 0.45,
                ease: "power2.out",
              })
            );
          });

        gsap.utils
          .toArray<HTMLElement>(".kinetic-heading")
          .forEach((heading) => {
            const words = heading.querySelectorAll(".kinetic-word");

            gsap.fromTo(
              words,
              { yPercent: 115, rotate: 4, opacity: 0 },
              {
                yPercent: 0,
                rotate: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.075,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".immersive-journey",
              start: "top top",
              end: "+=150%",
              scrub: 1,
              pin: true,
            },
          })
          .to(
            ".journey-tunnel",
            { scale: 1.55, rotate: -8, borderRadius: "2rem", ease: "none" },
            0
          )
          .to(
            ".journey-core",
            { z: 420, scale: 1.8, rotate: 28, ease: "none" },
            0
          )
          .to(
            ".journey-copy",
            { y: -90, opacity: 0.18, ease: "none" },
            0
          );

        gsap.utils.toArray<HTMLElement>(".project-visual").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(12% 8% 12% 8% round 28px)", scale: 0.92 },
            {
              clipPath: "inset(0% 0% 0% 0% round 18px)",
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                once: true,
              },
            }
          );
        });

        gsap.to(".marquee-track", {
          xPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: ".marquee-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="nav">
        <Link
          href="/"
          className="brand brand-logo"
          onClick={closeMenu}
          aria-label="Devomatic home"
        >
          <Image
            src="/images/devomatic-logo.webp"
            alt="Devomatic"
            width={225}
            height={36}
            priority
          />
        </Link>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <Link href="/services" onClick={closeMenu}>
            Services
          </Link>
          <Link href="/services/digital-workspace" onClick={closeMenu}>
            Digital Workspace
          </Link>
          <Link href="/products" onClick={closeMenu}>
            Products
          </Link>
          <Link href="/portfolio" onClick={closeMenu}>
            Our Work
          </Link>
          <Link href="/about" onClick={closeMenu}>
            About
          </Link>
          <Link href="/blog" onClick={closeMenu}>
            Journal
          </Link>
          <Link className="mobile-book" href="/book-a-call" onClick={closeMenu}>
            Book a call <ArrowUpRight size={15} />
          </Link>
        </nav>

        <Link className="nav-cta" href="/contact">
          Let&apos;s talk <ArrowUpRight size={15} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}

      <section className="hero" id="top">
        <div className="hero-grid" />

        <div className="hero-copy">
          <p className="eyebrow">
            <span className="live-dot" />
            PRODUCT ENGINEERING • TECHNICAL SUPPORT • OPERATIONS
          </p>

          <h1>
            We build.
            <br />
            We support.
            <br />
            <em>You grow.</em>
          </h1>

          <p className="hero-lede">
            Build new digital products and keep your existing technology
            running with one dependable partner. Devomatic provides website
            and software development, AI automation, technical support,
            maintenance, QA and business operations support — working as an
            extension of your team from India.
          </p>

          <div className="hero-actions">
            <Link className="button button-light" href="/contact">
              Discuss your requirements <ArrowUpRight size={16} />
            </Link>

            <Link className="text-link" href="/services">
              Explore build & support services <ArrowRight size={16} />
            </Link>
          </div>

          <div className="hero-foot">
            <span />
            <span>INDIA → US · UK · UAE · EUROPE</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-art-image" aria-hidden="true" />
          <HeroScene />

          <div className="float-chip chip-product">
            <span className="chip-pulse" /> PRODUCT SYSTEMS <b>↗</b>
          </div>

          <div className="float-chip chip-build">
            <span className="chip-icon">✳</span> BUILD <b>01</b>
          </div>

          <div className="float-chip chip-support">
            <span className="chip-icon">⌘</span> SUPPORT <b>BY AGREEMENT</b>
          </div>

          <div className="float-chip chip-scale">
            <span className="chip-pulse" /> SCALE WITH CONFIDENCE
          </div>

          <div className="hero-art-caption">
            <span />
            <span>SUPPORTED TO SCALE</span>
          </div>
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div />
        </div>
      </section>

      {/* GLOBAL STRIP */}

      <section className="global-strip" aria-label="Markets supported">
        <div className="global-strip-label">
          SUPPORTING AMBITIOUS TEAMS IN
        </div>

        <div className="global-strip-markets">
          <span>UNITED STATES</span>
          <i>✳</i>
          <span>UNITED KINGDOM</span>
          <i>✳</i>
          <span>UNITED ARAB EMIRATES</span>
          <i>✳</i>
          <span>EUROPE</span>
        </div>

        <div className="global-strip-note">
          DELIVERED REMOTELY FROM INDIA
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="intro section-light" id="about">
        <div className="section-kicker reveal">
          <span>01</span>
          <span>YOUR INDIA-BASED DELIVERY PARTNER</span>
        </div>

        <div className="intro-layout">
          <h2 className="reveal">
            Build what&apos;s next.
            <br />
            Keep today&apos;s work <em>running.</em>
          </h2>

          <div className="intro-text reveal">
            <p>
              Whether you need a new website or software product, or reliable
              help managing the technology you already use, you can work with
              one connected team.
            </p>

            <p>
              Devomatic supports businesses with product development,
              technical support, maintenance, QA, automation and day-to-day
              operational services — as a project partner, an ongoing support
              team, or both.
            </p>

            <a className="dark-link" href="#capabilities">
              Explore what we do <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="intro-bottom">
          <span>THOUGHTFUL ENGINEERING</span>
          <span>USEFUL AUTOMATION</span>
          <span>LONG-TERM PARTNERSHIP</span>
        </div>
      </section>

      {/* PARTNER MODEL */}

      <section className="partner-model section-light">
        <div className="partner-model-inner">
          <div className="section-kicker reveal">
            <span>02</span>
            <span>HOW WE FIT INTO YOUR COMPANY</span>
          </div>

          <div className="partner-model-copy">
            <h2 className="reveal">
              Not another vendor.
              <br />
              <em>An extension of your team.</em>
            </h2>

            <p className="reveal">
              Bring us in to build something new, support the systems you
              already depend on, or combine both. We agree on responsibilities,
              reporting, response expectations and delivery cadence before
              work begins.
            </p>
          </div>

          <div className="partner-model-points">
            <div className="reveal">
              <b>01</b>
              <strong>Work alongside your team</strong>
              <span>
                Coordinate with your founders, product managers and in-house
                developers.
              </span>
            </div>

            <div className="reveal">
              <b>02</b>
              <strong>Deliver under your brand</strong>
              <span>
                White-label development and support for agencies and technology
                companies.
              </span>
            </div>

            <div className="reveal">
              <b>03</b>
              <strong>Keep products moving</strong>
              <span>
                Maintenance, QA, improvements and support beyond the initial
                launch.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWREEL */}

      <section className="showreel-section" id="showreel">
        <div className="showreel-top">
          <span className="section-kicker">
            <span>03</span>
            <span>THE DEVOMATIC APPROACH</span>
          </span>

          <p>
            Development when you need to build. Ongoing support when you need
            to keep things moving.
          </p>
        </div>

        <div className="showreel-frame project-visual">
          <Image
            src="/images/hero-floating-sculpture.png"
            alt="Abstract floating chrome and blue glass sculpture representing connected product engineering"
            fill
            sizes="100vw"
            className="cover-image"
          />

          <div className="showreel-overlay">
            <span>PRODUCTS MOVE FORWARD</span>
            <span className="showreel-play">✳</span>
            <span>ENGINEERING · SUPPORT · SCALE</span>
          </div>
        </div>

        <div className="showreel-caption">
          <span>BUILT TO WORK BEHIND YOUR BUSINESS</span>
          <span>INDIA / GLOBAL DELIVERY</span>
        </div>
      </section>

      {/* IMMERSIVE JOURNEY */}

      <section className="immersive-journey">
        <div className="journey-copy">
          <span className="section-kicker">
            <span>04</span>
            <span>FROM FIRST BUILD TO WHAT COMES NEXT</span>
          </span>

          <h2 className="kinetic-heading">
            <span className="kinetic-mask">
              <span className="kinetic-word">Build</span>
            </span>{" "}
            <span className="kinetic-mask">
              <span className="kinetic-word">it.</span>
            </span>
            <br />
            <span className="kinetic-mask">
              <span className="kinetic-word">Improve</span>
            </span>{" "}
            <span className="kinetic-mask">
              <span className="kinetic-word">it.</span>
            </span>
            <br />
            <em>Keep it moving.</em>
          </h2>

          <p>
            Launch is not the end of the relationship. We can help build your
            product, then stay involved with maintenance, QA, technical support
            and continuous improvement as your needs evolve.
          </p>
        </div>

        <div className="journey-tunnel">
          <div className="journey-tunnel-grid" />
          <div className="journey-core">
            <span>DEVOMATIC</span>
            <b>
              PRODUCT
              <br />
              ENGINE
            </b>
            <i>01 — 06</i>
          </div>
          <div className="journey-floater floater-one">BUILD / 01</div>
          <div className="journey-floater floater-two">SUPPORT / 02</div>
          <div className="journey-floater floater-three">SCALE / 03</div>
        </div>

        <span className="journey-scroll">
          SCROLL TO MOVE THROUGH THE PRODUCT JOURNEY ↓
        </span>
      </section>

      {/* CAPABILITIES */}

      <section className="capabilities section-dark" id="capabilities">
        <div className="section-kicker reveal">
          <span>05</span>
          <span>PRODUCT & COMPANY SUPPORT</span>
        </div>

        <div className="section-heading reveal">
          <h2>
            Build it with us.
            <br />
            <em>Keep it supported.</em>
          </h2>

          <p>
            Choose project-based development, ongoing technical and operational
            support, or a combination. Bring in the capabilities you need
            without having to build every role internally.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article className="capability-row reveal" key={item.num}>
                <span className="row-num">{item.num}</span>

                <div className="cap-icon">
                  <Icon size={25} />
                </div>

                <div className="cap-main">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <div className="tag-list">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <Link
                  href={
                    item.num === "03"
                      ? "/services/digital-workspace"
                      : "/services"
                  }
                  aria-label={`Explore ${item.title}`}
                  className="round-arrow"
                >
                  <ArrowUpRight />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* DIGITAL WORKSPACE */}

      <section className="workspace section-dark" id="workspace">
        <div className="workspace-top">
          <div className="section-kicker reveal">
            <span>06</span>
            <span>DIGITAL WORKSPACE</span>
          </div>

          <div className="workspace-title reveal">
            <h2>
              Your team in India.
              <br />
              <em>Working as yours.</em>
            </h2>

            <p>
              From service desk and software maintenance to QA, white-label
              development and business operations support, we provide flexible
              capacity for companies working across time zones.
            </p>
          </div>
        </div>

        <div className="workspace-visual reveal">
          <Image
            src="/images/digital-workspace-network.png"
            alt="Abstract connected digital workspace network"
            fill
            sizes="(max-width: 900px) 100vw, 90vw"
            className="cover-image"
          />

          <div className="visual-overlay">
            <span>YOUR REMOTE PRODUCT SUPPORT HUB</span>
            <span>ONE EXTENDED TEAM / INDIA</span>
          </div>
        </div>

        <div className="service-explorer">
          <div className="service-tabs">
            {workspace.map((service, index) => (
              <button
                key={service.n}
                className={
                  activeService === index
                    ? "service-tab active"
                    : "service-tab"
                }
                onClick={() => setActiveService(index)}
              >
                <span>{service.n}</span>
                {service.title}
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>

          <div className="service-detail" aria-live="polite">
            {(() => {
              const service = workspace[activeService];
              const Icon = service.icon;

              return (
                <>
                  <div className="detail-icon">
                    <Icon size={28} />
                  </div>

                  <span className="detail-number">
                    {service.n} / DIGITAL WORKSPACE
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>

                  <Link className="dark-link" href={service.href}>
                    Explore this service <ArrowUpRight size={16} />
                  </Link>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* STATEMENT */}

      <section className="statement section-light">
        <div className="section-kicker reveal">
          <span>07</span>
          <span>THE WAY FORWARD</span>
        </div>

        <h2 className="statement-line reveal">
          Your company stays in control.
          <br />
          <em>Your delivery gets stronger.</em>
        </h2>

        <p className="statement-note reveal">
          You own the roadmap, customer relationships and product decisions.
          We provide the engineering and operational capacity to help you
          execute consistently.
        </p>
      </section>

      {/* PRODUCTS */}

      <section className="products section-dark" id="products">
        <div className="section-kicker reveal">
          <span>08</span>
          <span>OUR PRODUCTS</span>
        </div>

        <div className="section-heading reveal">
          <h2>
            We support the products
            <br />
            <em>you bring to market.</em>
          </h2>

          <p>
            Whether you already have a live SaaS platform, an internal business
            system or a product ready to launch, we can support the work behind
            it. These are examples of product categories — not a limit on what
            we can support.
          </p>
        </div>

        <div className="product-grid product-image-grid">
          <article className="product-card product-one reveal">
            <span className="product-index">PRODUCT / 01</span>

            <div className="product-image">
              <Image
                src="/images/showcase/product-hms.webp"
                alt="Hospital management software dashboard concept"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="cover-image"
              />
            </div>

            <h3>Devomatic HMS</h3>
            <p>
              Hospital management system concept for appointments, patient
              records and connected clinical operations.
            </p>

            <a href="#contact">
              Discuss the product <ArrowUpRight size={15} />
            </a>
          </article>

          <article className="product-card product-two reveal">
            <span className="product-index">PRODUCT / 02</span>

            <div className="product-image">
              <Image
                src="/images/showcase/product-flow.webp"
                alt="Workflow automation platform concept"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="cover-image"
              />
            </div>

            <h3>Devomatic Flow</h3>
            <p>
              Workflow automation concept to connect approvals, repetitive
              tasks and business systems.
            </p>

            <a href="#contact">
              Discuss the product <ArrowUpRight size={15} />
            </a>
          </article>

          <article className="product-card product-three reveal">
            <span className="product-index">PRODUCT / 03</span>

            <div className="product-image">
              <Image
                src="/images/showcase/product-learn.webp"
                alt="Online learning management platform concept"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="cover-image"
              />
            </div>

            <h3>Devomatic Learn</h3>
            <p>
              Learning platform concept for course libraries, video lessons
              and learner progress.
            </p>

            <a href="#contact">
              Discuss the product <ArrowUpRight size={15} />
            </a>
          </article>
        </div>
      </section>

      {/* SELECTED WORK */}

      <section className="work section-light" id="work">
        <div className="section-kicker reveal">
          <span>09</span>
          <span>SELECTED WORK</span>
        </div>

        <div className="work-head reveal">
          <h2>
            Your product deserves
            <br />
            <em>reliable execution.</em>
          </h2>

          <p>
            We can work behind your brand, alongside your in-house team or as
            an external delivery partner. We will only publish named client
            stories and results when approved and verified.
          </p>
        </div>

        <p className="work-intro reveal">
          A selection of live website examples and illustrative product
          concepts. We label concept work clearly so you can distinguish it
          from live projects.
        </p>

        <div className="work-grid">
          <article className="work-card reveal">
            <a
              className="work-card-image"
              href="https://www.chintanchikitsa.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Open Chintan Chikitsa website"
            >
              <Image
                src="/images/showcase/work-chintan.webp"
                alt="Holistic wellness website visual preview for Chintan Chikitsa"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="cover-image"
              />
              <span className="work-open">LIVE WEBSITE ↗</span>
            </a>

            <div className="work-card-copy">
              <span>WEBSITE / WELLNESS</span>
              <h3>Chintan Chikitsa</h3>
              <p>Holistic healing and wellness website experience.</p>
              <a
                href="https://www.chintanchikitsa.com/"
                target="_blank"
                rel="noreferrer"
              >
                Visit website <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <article className="work-card reveal">
            <a
              className="work-card-image"
              href="https://www.lightspacewellbeing.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Open Light Space Well Being website"
            >
              <Image
                src="/images/showcase/work-lightspace.webp"
                alt="Nature-inspired hypnotherapy and spiritual wellbeing website visual preview"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="cover-image"
              />
              <span className="work-open">LIVE WEBSITE ↗</span>
            </a>

            <div className="work-card-copy">
              <span>WEBSITE / WELLBEING</span>
              <h3>Light Space Well Being</h3>
              <p>Hypnotherapy, spiritual healing and practitioner-led services.</p>
              <a
                href="https://www.lightspacewellbeing.com/"
                target="_blank"
                rel="noreferrer"
              >
                Visit website <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <article className="work-card reveal">
            <div className="work-card-image">
              <Image
                src="/images/showcase/work-hms.webp"
                alt="Hospital management system interface visual concept"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="cover-image"
              />
              <span className="work-open">PRODUCT CONCEPT</span>
            </div>

            <div className="work-card-copy">
              <span>SOFTWARE / HEALTHCARE</span>
              <h3>Hospital Management System</h3>
              <p>
                Illustrative interface for patient administration and clinical
                workflows.
              </p>
              <a href="#contact">
                Discuss a similar system <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <article className="work-card reveal">
            <div className="work-card-image">
              <Image
                src="/images/showcase/work-property-portal.webp"
                alt="Property management and real estate portal interface concept"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="cover-image"
              />
              <span className="work-open">CONCEPT SHOWCASE</span>
            </div>

            <div className="work-card-copy">
              <span>WEB PLATFORM / REAL ESTATE</span>
              <h3>Property Operations Portal</h3>
              <p>
                Concept for property listings, enquiries and portfolio
                operations.
              </p>
              <a href="#contact">
                Discuss a similar platform <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <article className="work-card reveal">
            <div className="work-card-image">
              <Image
                src="/images/showcase/work-ai-automation.webp"
                alt="AI automation and customer support dashboard concept"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="cover-image"
              />
              <span className="work-open">CONCEPT SHOWCASE</span>
            </div>

            <div className="work-card-copy">
              <span>AI / AUTOMATION</span>
              <h3>AI Support Workspace</h3>
              <p>
                Concept dashboard for AI-assisted support conversations and
                operational insights.
              </p>
              <a href="#contact">
                Discuss an automation <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <article className="work-card reveal">
            <div className="work-card-image">
              <Image
                src="/images/showcase/work-commerce.webp"
                alt="Ecommerce product catalogue and operations interface concept"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="cover-image"
              />
              <span className="work-open">CONCEPT SHOWCASE</span>
            </div>

            <div className="work-card-copy">
              <span>WEB PLATFORM / COMMERCE</span>
              <h3>Digital Commerce Experience</h3>
              <p>
                Concept storefront for product discovery, catalogues and online
                enquiries.
              </p>
              <a href="#contact">
                Discuss a commerce build <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        </div>

        <div className="work-bottom-cta reveal">
          <div>
            <span>NEED SOMETHING SIMILAR?</span>
            <h3>
              Tell us what you need to build, improve or support.
            </h3>
          </div>

          <Link className="button button-dark" href="/contact">
            Discuss your requirements <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* TRUST AND LEAD GENERATION */}

      <section className="dev-trust-section" id="why-devomatic">
        <div className="dev-trust-inner">
          <div className="section-kicker reveal">
            <span>10</span>
            <span>WHY DEVOMATIC</span>
          </div>

          <div className="dev-trust-heading reveal">
            <h2>
              More than a vendor.
              <br />
              <em>A technology partner.</em>
            </h2>

            <p>
              Whether we are building a new solution or supporting your
              existing systems, you should know who is responsible, how work
              is handled and what happens next.
            </p>
          </div>

          <div className="dev-trust-grid">
            <article className="dev-trust-card reveal">
              <span className="dev-trust-number">
                01 / COMMUNICATION
              </span>
              <h3>Direct, clear communication</h3>
              <p>
                Discuss requirements, priorities, progress and support needs
                with the people coordinating your work.
              </p>
            </article>

            <article className="dev-trust-card reveal">
              <span className="dev-trust-number">
                02 / TRANSPARENCY
              </span>
              <h3>Agreed scope and expectations</h3>
              <p>
                Define deliverables, responsibilities, timelines and service
                expectations before work starts.
              </p>
            </article>

            <article className="dev-trust-card reveal">
              <span className="dev-trust-number">
                03 / QUALITY
              </span>
              <h3>Careful delivery and follow-through</h3>
              <p>
                Use agreed checks, testing and issue tracking to support
                dependable releases and ongoing improvements.
              </p>
            </article>

            <article className="dev-trust-card reveal">
              <span className="dev-trust-number">
                04 / CONTINUITY
              </span>
              <h3>Support after delivery</h3>
              <p>
                Arrange maintenance, technical assistance and future
                improvements instead of treating launch as the finish line.
              </p>
            </article>
          </div>

          <div className="dev-trust-bottom reveal">
            <div>
              <span className="dev-trust-number">OUR APPROACH</span>
              <h3>
                One partner for new builds and the work that comes after.
              </h3>
            </div>

            <Link className="button button-dark" href="/about">
              Get to know Devomatic <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* PROJECT ENQUIRY */}

          <div className="dev-lead-section" id="project-enquiry">
            <div className="dev-lead-copy">
              <span className="dev-trust-number">
                START A CONVERSATION
              </span>

              <h2>
                Need to build,
                <br />
                <em>support or improve?</em>
              </h2>

              <p>
                Tell us what you are trying to build or what support your
                business needs. We will understand the requirement and discuss
                a practical way to work together — for a project, ongoing
                support or both.
              </p>

              <div className="dev-lead-contact">
                <a href="mailto:contact@devomatic.in">
                  contact@devomatic.in ↗
                </a>

                <a
                  href="https://wa.me/918146683408"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Devomatic ↗
                </a>

                <a
                  href="https://cal.com/devomatic/15min"
                  target="_blank"
                  rel="noreferrer"
                >
                  Schedule a consultation ↗
                </a>
              </div>
            </div>

            <div className="dev-lead-form">
              <div className="dev-lead-form-heading">
                <span>PROJECT ENQUIRY</span>
                <h3>What can we help you with?</h3>
                <p>Share the basics. We&apos;ll take it from there.</p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}

      <section className="process section-dark">
        <div className="section-kicker reveal">
          <span>11</span>
          <span>HOW WE WORK</span>
        </div>

        <h2 className="reveal">
          Clear from day one.
          <br />
          <em>Consistent beyond launch.</em>
        </h2>

        <div className="process-grid">
          {[
            "Understand",
            "Agree scope",
            "Plan",
            "Build or support",
            "Review",
            "Improve",
          ].map((step, index) => (
            <div className="process-step reveal" key={step}>
              <span>0{index + 1}</span>
              <h3>{step}</h3>
              <div className="process-line" />
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="cta section-light" id="contact">
        <div className="cta-glow" />

        <div className="section-kicker reveal">
          <span>12</span>
          <span>START A CONVERSATION</span>
        </div>

        <h2 className="reveal">
          Build with us.
          <br />
          <em>Stay supported.</em>
        </h2>

        <p className="reveal">
          Whether you need a new website or software solution, help with an
          existing product, or a team to support ongoing operations, let&apos;s
          discuss the right way to work together.
        </p>

        <div className="cta-actions reveal">
          <Link className="button button-dark" href="/contact">
            Discuss your requirements <ArrowUpRight size={16} />
          </Link>

          <a
            className="dark-link"
            href="https://wa.me/918146683408?text=Hi%20Devomatic%2C%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp <ArrowUpRight size={16} />
          </a>

          <a
            className="dark-link"
            href="https://cal.com/devomatic/15min"
            target="_blank"
            rel="noreferrer"
          >
            Book a consultation <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-main">
          <div>
            <Link
              href="/"
              className="brand brand-logo footer-brand"
              aria-label="Devomatic home"
            >
              <Image
                src="/images/devomatic-logo.webp"
                alt="Devomatic"
                width={225}
                height={36}
              />
            </Link>

            <p>
              Product engineering & ongoing company support. Based in India.
              Working worldwide.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <span>EXPLORE</span>
              <Link href="/services">Services</Link>
              <Link href="/services/digital-workspace">
                Digital Workspace
              </Link>
              <Link href="/products">Products</Link>
              <Link href="/portfolio">Our Work</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Website terms</Link>
            </div>

            <div>
              <span>CONNECT</span>
              <a href="mailto:contact@devomatic.in">
                contact@devomatic.in
              </a>
              <a href="tel:+918146683408">+91 81466 83408</a>
              <Link href="/book-a-call">Book a call</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} DEVOMATIC. ALL RIGHTS RESERVED.
          </span>
          <span>INDIA · WORKING WORLDWIDE</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
