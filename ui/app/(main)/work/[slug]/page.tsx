/* eslint-disable @next/next/no-img-element -- Project media includes animated GIFs. */
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/components/portfolio/data";

const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(project => ({ slug: slugOf(project.name) })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => slugOf(item.name) === slug);
  return project ? { title: `${project.name} · George Garzon`, description: project.description } : {};
}
export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => slugOf(item.name) === slug);
  if (!project) notFound();
  return <article className="arrive"><Link href={project.parent ? "/work/megaship" : "/projects"} className="pf-back">← {project.parent || "Projects"}</Link>
    <header className="pf-article-header"><div className="pf-article-meta"><span>{project.kind}</span></div><h1>{project.name}</h1><p>{project.description}</p></header>
    {"image" in project && project.image && <img className="pf-work-image" src={project.image} alt={`${project.name} interface`} width={1280} height={720} />}
    {project.name === "Megaship" && <nav className="pf-related" aria-label="Megaship products">{projects.filter(item => item.parent === "Megaship").map(item => <Link key={item.name} href={`/work/megaship/${({"Megaship Labs":"labs","Megaship Engine":"engine","Scraper Admin Dashboard":"scraper-admin","Megaship Expo App":"expo"} as Record<string,string>)[item.name]}`}>{item.name}<span>{item.kind} →</span></Link>)}</nav>}
    <div className="pf-work-links">{!project.href.startsWith("/work/") && <Link href={project.href === "/projects" ? "https://github.com/george-garzon" : project.href} className="pf-button">{project.href === "/projects" ? "Explore on GitHub ↗" : "Visit project ↗"}</Link>}<Link href="/projects" className="pf-back">All projects →</Link></div>
  </article>;
}
