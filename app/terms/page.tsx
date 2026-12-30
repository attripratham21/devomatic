import { pageMetadata } from "@/lib/seo";
import {SubPageShell,PageHero} from "@/components/SubPage";
export const metadata = pageMetadata("/terms", 'Website Terms | Devomatic', 'Read the terms for using the Devomatic website, its published information and linked services.');
const sections=[
["Website information","The information on this website is provided for general information about Devomatic's services, products and capabilities. It is not a binding offer to deliver a particular project."],
["Project engagements","Any project, support arrangement, pricing, timeline, service level, intellectual property ownership, confidentiality, acceptance criteria and payment obligations must be set out in a separate written agreement signed by the relevant parties."],
["Product and concept previews","Product visuals, mockups, demonstrations and concept examples may illustrate possible functionality. They do not guarantee that every depicted feature is currently available or included in a particular engagement."],
["Acceptable use","You agree not to misuse the website, attempt unauthorized access, interfere with its operation, submit malicious content or use the website in violation of applicable law."],
["Third-party links","The website may link to third-party websites or services. Devomatic does not control their content, availability or privacy practices."],
["Liability and updates","Website content is provided on an informational basis and may change without notice. Any limitations or obligations relating to paid services will be governed by the applicable written agreement and law."],
["Contact","Questions about these website terms can be sent to contact@devomatic.in."]
];
export default function Terms(){return <SubPageShell><PageHero eyebrow="LEGAL / WEBSITE TERMS" number="19" title="Clear expectations." accent="Before you engage." description="General terms for browsing this website. Project-specific rights and obligations belong in a signed agreement."/><article className="legal-body">{sections.map(([h,p],i)=><section key={h}><span>0{i+1}</span><div><h2>{h}</h2><p>{p}</p></div></section>)}<p className="legal-disclaimer">Have these terms reviewed by a qualified lawyer for the jurisdictions where Devomatic operates before relying on them as a final legal document.</p></article></SubPageShell>}
