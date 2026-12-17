import { isValidElement, type ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { SoonBadge } from "./soon-badge";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}
function headingId(children: ReactNode) {
  return textOf(children).replace(/\bSoon\b/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

// Raw HTML is confined to this locally authored document, whose native details
// and status spans are part of its content. Other article renderers stay unchanged.
export function AIArticle({ content }: { content: string }) {
  return <div className="pf-article-body pf-ai-article"><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={{
    h2: ({ children }) => <h2 id={headingId(children)}>{children}</h2>,
    h3: ({ children }) => <h3 id={headingId(children)}>{children}</h3>,
    span: ({ className, children, ...props }) => className === "soon" ? <SoonBadge /> : <span className={className} aria-hidden={props["aria-hidden"]}>{children}</span>,
    a: ({ href, children }) => <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>,
    table: ({ children }) => <div className="pf-ai-table" tabIndex={0} role="region" aria-label="Scrollable reference table"><table>{children}</table></div>,
  }}>{content}</Markdown></div>;
}
