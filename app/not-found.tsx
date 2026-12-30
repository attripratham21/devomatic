import Link from "next/link";
import {ArrowLeft,ArrowUpRight} from "lucide-react";
import {SubPageShell} from "@/components/SubPage";
export default function NotFound(){return <SubPageShell><section className="not-found"><span>404 / PAGE NOT FOUND</span><h1>This page isn't<br/><em>in the system.</em></h1><p>The link may be outdated or the page may have moved. Return to the homepage or contact us if you expected to find something here.</p><div><Link href="/" className="button button-dark"><ArrowLeft size={16}/> Back home</Link><Link href="/contact" className="dark-link">Contact Devomatic <ArrowUpRight size={16}/></Link></div></section></SubPageShell>}
