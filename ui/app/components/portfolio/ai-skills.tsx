import { Section, Row } from "./rows";

export function AISkills() {
  return <Section id="ai-skills" title="AI Skills" count={1} index={7}>
    <p className="pf-ai-intro">Reusable skills to bring into your next AI conversation.</p>
    <ul className="pf-rows">
      <Row href="/ai-skills/extract-taste" name="Extract taste" description="Turn visual references into editable design canvases." meta="by ibelick" />
    </ul>
  </Section>;
}
