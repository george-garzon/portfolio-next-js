import type { Metadata } from "next";
import { ExperimentList } from "@/app/components/portfolio/portfolio";
import { AIExperience } from "@/app/components/portfolio/ai-experience";
export const metadata: Metadata = { title: "Experiments · George Garzon", description: "Components from my own projects, with working previews and original source examples." };
export default function CraftsPage() {
  return <div className="arrive"><header className="pf-page-heading"><h1>Components in practice</h1><p>Small pieces from my repositories: live previews, the code I used, and implementation notes.</p></header><ExperimentList /><div className="pf-ai-crafts"><AIExperience index={1} /></div></div>;
}
