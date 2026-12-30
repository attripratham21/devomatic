import type { Metadata } from "next";
import Site from "@/components/Site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/", "Devomatic | Custom Software Development & AI Automation Agency", "Devomatic helps businesses build custom software, websites, CRM and healthcare platforms, and automate business workflows with practical AI solutions.");

export default function Home() {
  return <Site />;
}
