import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { AIArticle } from "@/app/components/portfolio/ai-article";

export const metadata: Metadata = {
  title: "AI experience · George Garzon",
  description: "MCP integrations, AI coding agents, grounded LLM applications, and work in progress from my repositories.",
};

export default function AIExperimentsPage() {
  const content = fs.readFileSync(path.join(process.cwd(), "content", "experiments", "ai-experiments.md"), "utf8")
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
    .trimStart().replace(/^# .+\r?\n+/, "");
  return <article className="arrive">
    <Link href="/crafts" className="pf-back">← Experiments & crafts</Link>
    <header className="pf-article-header"><div className="pf-article-meta"><span>Projects, tools & ongoing work</span></div><h1>AI experience</h1></header>
    <nav className="pf-ai-nav" aria-label="AI experience sections"><a href="#ai-projects">Projects</a><a href="#tools-i-like-to-use">Tools</a><a href="#ai-skills-links">Skills & references</a><Link href="/crafts">Component studies →</Link></nav>
    <AIArticle content={content} />
  </article>;
}
