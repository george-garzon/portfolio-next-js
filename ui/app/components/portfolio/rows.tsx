/* eslint-disable @next/next/no-img-element -- Sized local images preserve the reference crops and animated previews. */
"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode } from "react";
import { Icon } from "./glyph";

import { HoverHighlight as Highlight } from "./hover-highlight";
export { Highlight };

export function Section({ id, title, count, aside, children, index = 0 }: { id: string; title: string; count?: number; aside?: ReactNode; children: ReactNode; index?: number }) {
  return <section id={id} aria-labelledby={`${id}-title`} className="pf-section arrive" style={{ "--arrive-index": index } as CSSProperties}>
    <Highlight>
      <div className="pf-section-heading"><h2 id={`${id}-title`}>{title}</h2>{count !== undefined ? <span className="pf-count"><span aria-hidden>{String(count).padStart(2, "0")}</span><span className="sr-only">{count} {title.toLowerCase()}</span></span> : aside}</div>
      {children}
    </Highlight>
  </section>;
}

export function Mark({ image, symbol }: { name: string; image?: string; symbol?: string }) {
  // Screenshots are used for previews; missing app icons use a themed emoji.
  return <span className="pf-mark mark">{image ? <img src={image} alt="" width={18} height={18} /> : symbol || "🧩"}</span>;
}

export function Leader() { return <span className="leader pf-leader" aria-hidden />; }

export function Row({ href, name, description, meta, image, symbol, dateTime, children }: {
  href: string; name: string; description?: string; meta?: string; image?: string; symbol?: string; dateTime?: string; children?: ReactNode;
}) {
  const external = href.startsWith("http");
  return <li className="pf-row group" data-highlight-item="">
    <div data-preview={name} className={`pf-row-line ${description ? "pf-row-project" : ""}`}>
      {(image || symbol) && <Mark name={name} image={image} symbol={symbol} />}
      <Link href={href} className="pf-row-link" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{name}</Link>
      {description && <span className="pf-row-description">{description}</span>}
      <Leader />
      {meta && <span className="pf-row-meta">{dateTime ? <time dateTime={dateTime}>{meta}</time> : meta}</span>}
      {(!dateTime || external) && <span className="pf-end-slot"><Icon name={external ? "IconArrowUpRight" : "IconArrowRight"} /></span>}
    </div>
    {children}
  </li>;
}

export function formatMonth(date: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
