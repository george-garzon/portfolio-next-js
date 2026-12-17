import Link from "next/link";
import { Section, Row } from "./rows";
import { SoonBadge } from "./soon-badge";

const highlights = [
  { name: "MCP tools for ChatGPT", description: "Typed, read-only cruise search through Megaship Labs.", meta: "MCP", anchor: "1-mcp-server-for-chatgpt-megaship-labs" },
  { name: "Agentic development", description: "AI coding workflows for Megaship’s Rust pricing engine.", meta: "Agents", anchor: "2-agentic-development-megaship-engine" },
  { name: "Grounded LLM applications", description: "A resume chatbot, retrieval, and hands-on AI Workshop projects.", meta: "LLM apps", anchor: "5-ask-me-anything-ai-chatbot" },
];
const upcoming = [
  { name: "Toontown AI bots", anchor: "3-multi-agent-game-ai-toontown-ai" },
  { name: "Agent approval loops", anchor: "4-llm-engineering-curriculum-ai-workshop" },
  { name: "XGBoost training", anchor: "6-football-win-probability-game" },
];

export function AIExperience({ index = 6 }: { index?: number }) {
  return <Section id="ai-experience" title="AI experience" index={index} aside={<Link href="/experiments" data-highlight-item="" className="pf-section-link">Explore →</Link>}>
    <p className="pf-ai-intro">Agent integrations, grounded applications, and the experiments I’m building next.</p>
    <ul className="pf-rows">{highlights.map(item => <Row key={item.anchor} href={`/experiments#${item.anchor}`} name={item.name} description={item.description} meta={item.meta} />)}</ul>
    <div className="pf-ai-upcoming"><p>In progress <SoonBadge /></p><ul>{upcoming.map(item => <li key={item.anchor}><Link href={`/experiments#${item.anchor}`}>{item.name}<span aria-hidden="true"> ↗</span></Link></li>)}</ul></div>
  </Section>;
}
