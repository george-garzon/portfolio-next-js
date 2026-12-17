import Link from "next/link";
import { jobs, projects } from "@/app/components/portfolio/data";
import { skillGroups } from "@/app/components/portfolio/skills-list";

export const metadata = { title: "Just the words · George Garzon" };
export default function TextPage() {
  return <article className="pf-text-page"><Link href="/" className="pf-back">← Home</Link><h1>George Garzon</h1><p>Full-stack engineer & builder. Web, mobile, and AI products.</p><h2>Experience</h2>{jobs.map(job => <p key={job.name + job.role}><strong>{job.name}</strong> · {job.role} · {job.dates}<br />{job.description}</p>)}<h2>Projects</h2>{projects.map(project => <p key={project.name}><Link href={project.href === "/projects" ? "/projects" : project.href}>{project.name}</Link><br />{project.description}</p>)}{skillGroups.map(group => <section key={group.title}><h2>{group.title}</h2><p>{group.items.join(" · ")}</p></section>)}</article>;
}
