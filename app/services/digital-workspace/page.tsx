import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workspace } from "@/lib/content";
import { SubPageShell, PageHero, CTASection } from "@/components/SubPage";
export const metadata = pageMetadata("/services/digital-workspace", 'Digital Workspace & Technical Support Services | Devomatic', 'Explore Devomatic service desk, software maintenance, QA testing, white-label development and operational support.');
export default function DigitalWorkspacePage(){
 return <SubPageShell><PageHero number="02" eyebrow="DIGITAL WORKSPACE" title="Your extended" accent="operations team." description="Technology doesn't stop at launch. Bring support, maintenance, quality and operational coordination together with a partner that understands the systems behind your business."/>
 <section className="dw-intro"><div data-reveal><span className="section-kicker">BEYOND THE BUILD</span><h2>Keep the work<br/><em>moving forward.</em></h2></div><p data-reveal>Digital Workspace brings together six service lines designed to support the ongoing work around your software and business operations. Choose the support you need today, then expand as your team grows.</p></section>
 <section className="dw-services">{workspace.map((s,i)=><article className="dw-service" key={s.slug} data-reveal><div className="dw-service-index">0{i+1}<span> / 06</span></div><div><span className="dw-label">DIGITAL WORKSPACE / SERVICE</span><h3>{s.title}</h3><p>{s.description}</p><Link href={`/services/${s.slug}`} className="dark-link">Explore service <ArrowUpRight size={16}/></Link></div><div className="dw-service-art"><div className="dw-orb">{s.title.split(" ").map(x=>x[0]).join("").slice(0,3)}</div></div></article>)}</section>
 <CTASection title="Build a workspace that works for you." text="Tell us where your team needs more support. We'll help define the right combination of services."/>
 </SubPageShell>;
}
