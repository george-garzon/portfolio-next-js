import type { Metadata } from "next";
import { ProjectList } from "@/app/components/portfolio/portfolio";
export const metadata: Metadata = { title: "Projects · George Garzon", description: "Selected web, mobile, and AI projects by George Garzon." };
export default function ProjectsPage() {
  return <div className="arrive"><header className="pf-page-heading"><h1>Selected projects</h1><p>Web platforms, independent apps, and things made out of curiosity.</p></header><ProjectList /></div>;
}
