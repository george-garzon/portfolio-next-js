import fs from "node:fs";
import path from "node:path";
import { experiments } from "@/app/components/portfolio/experiments";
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
