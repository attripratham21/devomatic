import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata, jsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, workspace } from "@/lib/content";
import { SubPageShell, PageHero, CTASection, FeatureRows } from "@/components/SubPage";
const all = [...services, ...workspace];
export function generateStaticParams(){ return all.map(s=>({slug:s.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const item=all.find(s=>s.slug===slug);
 return item ? pageMetadata(`/services/${slug}`, `${item.title} | Devomatic`, item.short) : {};
}
export default async function ServiceDetail({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const item=all.find(s=>s.slug===slug); if(!item) notFound();
 const deliverables = "deliverables" in item ? item.deliverables : [];
 const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://devomatic.in";
 const serviceSchema = { "@context": "https://schema.org", "@type": "Service", name: item.title, description: item.description, provider: { "@type": "Organization", name: "Devomatic", url: siteUrl }, areaServed: ["Canada", "United States", "United Kingdom", "United Arab Emirates", "India"], url: `${siteUrl}/services/${slug}` };
 return <SubPageShell><Breadcrumbs items={[{label:"Services",href:"/services"},{label:item.title}]} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(serviceSchema)}}/>
  <PageHero number="03" eyebrow={item.category} title={item.title} accent="Built around your work." description={item.description}/>
  <section className="detail-overview"><div className="detail-main" data-reveal><span className="section-kicker">THE SERVICE</span><h2>Make the complex<br/><em>feel manageable.</em></h2><p>{item.description}</p><p>We start by understanding your current process, constraints and desired outcome. Then we define a practical scope, build or configure the right solution, test it with your team and provide a clear handover.</p></div>
    <aside className="detail-aside" data-reveal><span>THE DEVOMATIC APPROACH</span><strong>01 / Understand</strong><strong>02 / Scope</strong><strong>03 / Build & configure</strong><strong>04 / Test</strong><strong>05 / Handover & support</strong><Link href="/book-a-call" className="button button-dark">Discuss this service <ArrowUpRight size={16}/></Link></aside></section>
  <section className="deliverables-section"><div className="section-kicker" data-reveal><span>WHAT'S INCLUDED</span><span>DELIVERY SCOPE</span></div><h2 data-reveal>Designed for the<br/><em>details that matter.</em></h2><FeatureRows items={deliverables.map(x=>({title:x,description:"Defined during discovery and included in the project scope according to your requirements."}))}/></section>
  <section className="fit-section"><div data-reveal><span className="section-kicker">WHO IT HELPS</span><h2>When this is<br/><em>the right fit.</em></h2></div><div className="fit-copy" data-reveal><p>{item.who}</p><div className="outcome-box"><span>THE INTENDED OUTCOME</span><strong>{item.outcome}</strong></div><p className="small-note">Scope, integrations, timelines and deliverables are confirmed during discovery. We won't promise a fixed result before understanding the actual requirements.</p></div></section>
  <section className="related-services"><div className="section-kicker"><span>KEEP EXPLORING</span><span>RELATED CAPABILITIES</span></div><div className="related-links"><Link href="/services">All services <ArrowUpRight/></Link><Link href="/services/digital-workspace">Digital Workspace <ArrowUpRight/></Link><Link href="/portfolio">Selected work <ArrowUpRight/></Link></div></section>
  <CTASection title={`Let's talk about ${item.title.toLowerCase()}.`} text="Book a free strategy call. We'll discuss your requirements and give you an honest view of scope and next steps."/>
 </SubPageShell>;
}
