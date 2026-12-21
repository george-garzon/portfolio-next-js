/* eslint-disable @next/next/no-img-element -- Sized local images preserve the reference crops and animated previews. */
"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { jobs, projects, type Project, type Post } from "./data";
import { experiments } from "./experiments";
import { designConcepts } from "./design-concepts";
import { Identity } from "./shell";
import { Mark, Leader, Row, Section, formatMonth } from "./rows";
import { Icon } from "./glyph";
import { PointerPreview } from "./pointer-preview";
import { SkillsList } from "./skills-list";
import { Hobbies } from "./hobbies";
import { DiscoveryCounter } from "./discovery-counter";
import { AIExperience } from "./ai-experience";
import { AISkills } from "./ai-skills";

const selectedProjects = projects.filter(project => !project.parent);
const shots = projects.map(project => ({ key: project.name, src: project.image, caption: <><span className="pf-preview-heading"><Mark name={project.name} image={project.icon} symbol={project.symbol} /><strong>{project.name}</strong></span><span className="pf-preview-domain">{project.href.startsWith("https:") ? new URL(project.href).hostname.replace(/^www\./, "") : project.kind}</span><span className="pf-preview-description">{project.description}</span></> }));
const stills = [...experiments, ...designConcepts].map(experiment => ({ key: experiment.title, src: experiment.image, caption: <><span className="pf-preview-heading"><strong>{experiment.title}</strong></span><span className="pf-preview-description">{experiment.description}</span><span className="pf-preview-domain">{experiment.project}</span></> }));

export function BioLink({ href, name, image, icon, description }: { href: string; name: string; image: string; icon?: string; description: string }) {
  return <span className="preview pf-bio-preview">
    <a className="pf-inline-link" href={href} target="_blank" rel="noreferrer"><Mark name={name} image={icon} symbol="💊" />{name}</a>
    <span className="preview-card" aria-hidden><span className="pf-preview-card">
      <img src={image} alt="" width={640} height={320} loading="lazy" />
      <span className="pf-preview-heading"><strong>{name}</strong><span>{new URL(href).hostname.replace(/^www\./, "")}</span></span>
      <span className="pf-preview-description">{description}</span>
    </span></span>
  </span>;
}

export function ProjectList({ index = 0 }: { index?: number }) {
  const list = useRef<HTMLDivElement>(null);
  return <Section id="projects" title="Projects" count={selectedProjects.length} index={index}>
    <div ref={list}><ul className="pf-rows">{selectedProjects.map(project => <ProjectRows key={project.name} project={project}/>)}</ul></div>
    <PointerPreview list={list} variant="site" items={shots} />
  </Section>;
}

function ProjectRows({ project }: { project: Project }) {
  const children = projects.filter(child => child.parent === project.name);
  const row = (item: Project) => <Row key={item.name} href={item.name === "Megaship" ? "/work/megaship" : item.parent ? `/work/megaship/${({"Megaship Labs":"labs","Megaship Engine":"engine","Scraper Admin Dashboard":"scraper-admin","Megaship Expo App":"expo"} as Record<string,string>)[item.name]}` : item.href === "/projects" ? `/work/${slug(item.name)}` : item.href} name={item.name} description={item.description} meta={item.kind} image={item.icon} symbol={item.symbol || "🧩"}/>;
  if (!children.length) return row(project);
  return <li className="pf-project-group"><ul aria-label={project.name}>{row(project)}<li className="pf-project-children"><ul aria-label={`${project.name} projects`}>{children.map(row)}</ul></li></ul></li>;
}

export function ExperimentList({ index = 0 }: { index?: number }) {
  const list = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  return <Section id="experiments" title="Experiments" aside={<div className="pf-section-actions"><button type="button" className="pf-section-link" data-highlight-item="" aria-expanded={expanded} aria-controls="repository-studies" onClick={() => setExpanded(value => !value)}>{expanded ? "Show less" : "Show more"}</button><DiscoveryCounter placement="heading" /></div>} index={index}>
    <div ref={list}>
      <ul className="pf-rows">{experiments.map(experiment => <Row key={experiment.slug} href={`/crafts/${experiment.slug}`} name={experiment.title} description={experiment.description} meta={experiment.project} />)}</ul>
      <div id="repository-studies" hidden={!expanded}><ul className="pf-rows" aria-label="More repository studies">{designConcepts.map(concept => <Row key={concept.slug} href={`/crafts/${concept.slug}`} name={concept.title} description={concept.description} meta={concept.project} />)}</ul></div>
    </div>
    <PointerPreview list={list} variant="site" items={stills} />
  </Section>;
}

export function WritingList({ posts, all = false, index = 0 }: { posts: Post[]; all?: boolean; index?: number }) {
  return <Section id="writing" title="Writing" index={index} aside={!all && posts.length > 4 ? <Link href="/blog" data-highlight-item="" className="pf-section-link">All {posts.length} posts</Link> : undefined}>
    <ul className="pf-rows">{(all ? posts : posts.slice(0, 4)).map(post => <Row key={post.slug} href={`/blog/${post.slug}`} name={post.title} meta={formatMonth(post.date)} dateTime={post.date} />)}</ul>
  </Section>;
}

export function slug(name: string) { return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export default function Portfolio({ posts }: { posts: Post[] }) {
  return <div className="pf-home">
    <Identity />
    <div className="pf-home-sections">
      <section className="pf-intro arrive" aria-label="About George" style={{ animationDelay: "60ms" }}>
        <p>I turn real business problems into thoughtful software.</p>
        <p>These days, I’m building web, mobile, and AI products through <Link className="pf-inline-link" href="/projects"><Mark name="George E. Garzon, LLC" image="/portfolio/marks/george-garzon.png" />George E. Garzon, LLC</Link>. Recent projects include <Link className="pf-inline-link" href="/work/megaship"><Mark name="Megaship" image="/portfolio/marks/megaship.png" />Megaship</Link> and <Link className="pf-inline-link" href="https://www.homeporttravel.com/" target="_blank" rel="noreferrer"><Mark name="Homeport Travel" image="/portfolio/marks/homeport.png" />Homeport Travel</Link>.</p>
        <p>Before that, I helped pharmacy teams work more efficiently at <BioLink href="https://www.olympiapharmacy.com/" name="Olympia Pharmacy" image="/drscript.png" icon="/olympiapharma_logo.jpg" description="Ordering tools and operational workflows for pharmacy teams." />. I’m comfortable with frontend, backend, databases, AWS deployments, code reviews, and managing teams.</p>
        <p>On my own time, I make apps like <Link href="/apps/burn-camp/landing" className="pf-inline-link"><Mark name="Burn Camp" image="/portfolio/marks/burn-camp.png" />Burn Camp</Link> and <Link href="/apps/instadl/landing" className="pf-inline-link">InstaDL</Link>, explore AI-assisted development, and <Link className="pf-inline-link" href="/blog">write about what I learn</Link> along the way.</p>
        <Hobbies />
      </section>
      <Section id="experience" title="Experience" index={2}>
        <ul className="pf-rows pf-experience">{jobs.map(job => <li key={job.name + job.role} className="pf-job" {...(job.href ? { "data-highlight-item": "" } : {})}>
          <div className="pf-job-grid"><Mark name={job.name} image={job.image} /><div className="pf-job-heading">
            {job.href ? <a className="pf-row-link" href={job.href} target="_blank" rel="noreferrer">{job.name}</a> : <span>{job.name}</span>}
            <span className="pf-job-role">{job.role}</span><Leader /><span className="pf-row-meta">{job.dates}</span>{job.href && <span className="pf-end-slot"><Icon name="IconArrowUpRight" /></span>}
          </div><p className="pf-job-description"><span>{job.role}. </span>{job.description}</p></div>
        </li>)}</ul>
      </Section>
      <ProjectList index={3} />
      <WritingList posts={posts} index={4} />
      <ExperimentList index={5} />
      <AIExperience index={6} />
      <AISkills />
      <SkillsList />
    </div>
  </div>;
}
