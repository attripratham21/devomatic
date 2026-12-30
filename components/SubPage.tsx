"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import PageMotion from "./PageMotion";

type CTAProps = { calUrl?: string };
export function SubPageShell({ children }: { children: React.ReactNode }) {
  
  return <>
    <PageMotion />
    <header className="nav sub-nav">
      <Link href="/" className="brand brand-logo" aria-label="Devomatic home"><Image src="/images/devomatic-logo.webp" alt="Devomatic" width={225} height={36} priority /></Link>
      <nav className="sub-nav-links">
        <Link href="/services">Services</Link><Link href="/products">Products</Link>
        <Link href="/industries">Industries</Link><Link href="/portfolio">Work</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/blog">Journal</Link><Link href="/contact">Contact</Link>
      </nav>
      <Link className="nav-cta" href="/book-a-call">Let&apos;s talk <ArrowUpRight size={15}/></Link>
    </header>
    {children}
    <footer className="footer sub-footer">
      <div className="footer-main">
        <div><Link href="/" className="brand brand-logo footer-brand" aria-label="Devomatic home"><Image src="/images/devomatic-logo.webp" alt="Devomatic" width={225} height={36} /></Link><p>Build. Automate. Operate. Scale.</p></div>
        <div className="footer-links">
          <div><span>EXPLORE</span><Link href="/services">Services</Link><Link href="/services/digital-workspace">Digital Workspace</Link><Link href="/products">Products</Link><Link href="/portfolio">Portfolio</Link><Link href="/industries">Industries</Link><Link href="/pricing">Pricing</Link><Link href="/resources">Resources</Link><Link href="/faq">FAQ</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Website terms</Link></div>
          <div><span>CONNECT</span><a href="mailto:contact@devomatic.in">contact@devomatic.in</a><a href="tel:+918146683408">+91 81466 83408</a><Link href="/book-a-call">Book a call</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DEVOMATIC. ALL RIGHTS RESERVED.</span><span>INDIA · WORKING WORLDWIDE</span><Link href="/">BACK TO HOME ↑</Link></div>
    </footer>
  </>;
}

export function PageHero({ eyebrow, title, accent, description, number="01" }: {
  eyebrow: string; title: string; accent: string; description: string; number?: string;
}) {
  return <section className="sub-hero">
    <div className="sub-hero-grid"/>
    <div className="sub-hero-inner">
      <div className="section-kicker" data-reveal><span>{number}</span><span>{eyebrow}</span></div>
      <h1 data-reveal>{title}<br/><em>{accent}</em></h1>
      <p data-reveal>{description}</p>
      <div className="sub-hero-bottom"><span>DEVOMATIC / {eyebrow.toUpperCase()}</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
    </div>
  </section>;
}

export function CTASection({ title="Let's build what moves your business forward.", text="Tell us what you are trying to improve, build or automate. We'll help you work out the right next step." }: {title?:string;text?:string}) {
  return <section className="sub-cta">
    <div className="sub-cta-orb"/>
    <div className="section-kicker" data-reveal><span>LET&apos;S BUILD</span><span>YOUR NEXT STEP</span></div>
    <h2 data-reveal>{title}</h2><p data-reveal>{text}</p>
    <div className="hero-actions" data-reveal><a className="button button-light" href="https://cal.com/devomatic/15min" target="_blank" rel="noreferrer">Book a strategy call <ArrowUpRight size={16}/></a><a className="text-link" href="https://wa.me/918146683408?text=Hi%20Devomatic%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowRight size={16}/></a></div>
  </section>;
}

export function FeatureRows({ items }: {items:{title:string;description:string}[]}) {
  return <div className="feature-rows">{items.map((item,i)=><article className="feature-row" data-reveal key={item.title}>
    <span className="row-num">0{i+1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><ArrowUpRight/>
  </article>)}</div>;
}
