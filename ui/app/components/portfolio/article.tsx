"use client";

import { type ReactNode, isValidElement, useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}
function idOf(text: string) { return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-"); }

function CodeBlock({ children }: { children: ReactNode }) {
  const pre = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(pre.current?.textContent || "");
      setCopied(true); setError(false);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch { setError(true); }
  }
  return <div className="pf-code"><button type="button" onClick={copy}>{copied ? "Copied" : "Copy code"}</button><pre ref={pre}>{children}</pre><span role="status" className="sr-only">{error ? "Clipboard unavailable. Select the code to copy it." : copied ? "Code copied" : ""}</span></div>;
}

export function ArticleContent({ content }: { content: string }) {
  // Ignore fenced code while building the section index.
  const headings = content.replace(/```[\s\S]*?```/g, "").split("\n").flatMap(line => {
    const match = /^##\s+(.+)$/.exec(line);
    return match ? [match[1].replace(/[`*]/g, "")] : [];
  });
  return <>
    {headings.length > 2 && <details className="pf-article-toc"><summary>On this page</summary><nav aria-label="Article sections">{headings.map((heading, index) => <a key={index} href={`#${idOf(heading)}`}>{heading}</a>)}</nav></details>}
    <div className="pf-article-body"><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { ignoreMissing: true }]]} components={{
      pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
      h1: ({ children }) => <h2 id={idOf(textOf(children))}>{children}</h2>,
      h2: ({ children }) => <h2 id={idOf(textOf(children))}>{children}</h2>,
      h3: ({ children }) => <h3 id={idOf(textOf(children))}>{children}</h3>,
      a: ({ href, children }) => <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>,
    }}>{content}</Markdown></div>
  </>;
}
