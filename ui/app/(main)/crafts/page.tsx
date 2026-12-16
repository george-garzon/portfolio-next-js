import type { Metadata } from "next";
import { ExperimentList } from "@/app/components/portfolio/portfolio";
import { AIExperience } from "@/app/components/portfolio/ai-experience";
export const metadata: Metadata = { title: "Experiments · George Garzon", description: "Design and interaction studies from my applications, with working previews and original source." };
export default function CraftsPage() {
  return <div className="arrive"><header className="pf-page-heading"><h1>Components in practice</h1><p>Design and interaction studies from my applications: working previews, original source, and implementation notes.</p></header><ExperimentList /><div className="pf-ai-crafts"><AIExperience index={1} /></div></div>;
}
