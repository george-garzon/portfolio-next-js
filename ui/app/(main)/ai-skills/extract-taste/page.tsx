import type { Metadata } from "next";
import Link from "next/link";
import { DocsCopyButton } from "@/app/components/portfolio/studies/docs-copy-button";
import { extractTastePrompt } from "@/lib/ai-skills";

export const metadata: Metadata = {
  title: "Extract taste · AI Skills · George Garzon",
  description: "Turn visual references into editable design canvases with ibelick’s Extract taste skill. Copy a ready-to-use prompt for your AI coding assistant.",
};

export default function ExtractTastePage() {
  return <article className="arrive">
    <Link href="/#ai-skills" className="pf-back">← AI Skills</Link>
    <header className="pf-article-header">
      <div className="pf-article-meta"><span>AI Skills</span><span>By <a href="https://github.com/ibelick" target="_blank" rel="noreferrer" className="pf-inline-link">ibelick</a></span></div>
      <h1>Extract taste</h1>
      <p>Turn a website, image, or video into an editable design canvas: colors, typography, and key elements rebuilt in code.</p>
    </header>
    <section className="pf-ai-skill" aria-labelledby="skill-prompt-title">
      <div className="pf-ai-skill-heading">
        <h2 id="skill-prompt-title">Use this skill</h2>
        <a href="https://github.com/ibelick/skills/tree/main/skills/extract-taste/canvas" target="_blank" rel="noreferrer" className="pf-inline-link">Source ↗</a>
      </div>
      <p className="pf-ai-skill-hint">Paste into your AI coding assistant, then replace the reference placeholder.</p>
      <DocsCopyButton text={extractTastePrompt} label="Copy prompt" description="Copy Extract taste prompt for AI" />
      <details className="pf-ai-skill-prompt">
        <summary>View prompt</summary>
        <pre>{extractTastePrompt}</pre>
      </details>
    </section>
  </article>;
}
