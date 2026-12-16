import fs from "node:fs";
import path from "node:path";
import { experiments } from "@/app/components/portfolio/experiments";
import { designConcepts } from "@/app/components/portfolio/design-concepts";
export function conceptSources(slug: string) {
  const concept = designConcepts.find(item => item.slug === slug);
  if (!concept) throw new Error("Unknown repository study");
  return `## Original source\n\nInspected in the local \`${concept.repository}\` repository. Project-relative imports retain their original context.\n\n` + concept.files.map(file => {
    const source = fs.readFileSync(path.join(process.cwd(), "content", "experiments", `${file.snapshot}.txt`), "utf8");
    return `### ${file.path}\n\n\`\`\`${file.language}\n${source}\n\`\`\`\n`;
  }).join("\n");
}
export function experimentSource(slug: string) {
  const experiment = experiments.find(item => item.slug === slug);
  if (!experiment) throw new Error("Unknown experiment");
  return fs.readFileSync(path.join(process.cwd(), "content", "experiments", `${experiment.slug}.txt`), "utf8");
}

export function experimentStyling(slug: string) {
  if (slug !== "cruise-boarding-pass") return "";
  const css = fs.readFileSync(path.join(process.cwd(), "content", "experiments", "cruise-boarding-pass.css.txt"), "utf8");
  return "## Styling and artwork\n\nThe ticket uses this CSS module and [the SVG artwork](/portfolio/studies/ticket.svg). The browser preview serves the same artwork from a local portfolio path.\n\n```css\n" + css + "\n```\n";
}
