/* eslint-disable @next/next/no-img-element -- Sized local images preserve the reference crops and animated previews. */
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type MouseEvent, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { email } from "./data";
import { Icon } from "./glyph";
import { Highlight } from "./rows";
import { Clock } from "./clock";
import { Screensaver } from "./screensaver";
import { found } from "./eggs";
import { DiscoveryCounter } from "./discovery-counter";
import FloatingNav from "@/app/components/ui/floating-nav";
import { EasterEggs } from "./easter-eggs";

function Contacts() {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 2200);
    } catch { window.location.href = `mailto:${email}`; }
  }
  return <Highlight className="pf-contacts">
    <button type="button" data-highlight-item="" onClick={copy} aria-label={copied ? "Email copied" : `Copy ${email}`} title={copied ? "Copied!" : email}><Icon name={copied ? "IconCheckmark1" : "IconEmail1"} size="md" /></button>
    <a data-highlight-item="" href="https://github.com/george-garzon" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="IconGithub" size="md" /></a>
    <a data-highlight-item="" href="https://linkedin.com/in/georgegarzon" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="IconLinkedin" size="md" /></a>
    <span className="sr-only" role="status">{copied ? "Email copied to clipboard" : ""}</span>
  </Highlight>;
}

export function Identity() {
  const root = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const [waves, setWaves] = useState(0);
  useEffect(() => { const hello = () => setWaves(n => n + 1); window.addEventListener("portfolio:hello", hello); return () => window.removeEventListener("portfolio:hello", hello); }, []);
  useEffect(() => {
    const el = root.current;
    const sentinel = marker.current;
    if (!el || !sentinel) return;
    let frame = 0;
    let distance = 1;
    const paint = () => {
      frame = 0;
      const p = Math.max(0, Math.min(1, window.scrollY / distance));
      el.style.setProperty("--dock", String(p));
      el.style.setProperty("--subtitle-opacity", String(Math.max(0, 1 - p / 0.4)));
      el.toggleAttribute("data-docked", p > 0.4);
    };
    const measure = () => {
      distance = sentinel.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).top);
      distance = Math.max(1, distance);
      paint();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); };
  }, []);
  return <><div ref={marker} aria-hidden /><div ref={root} className="identity pf-identity arrive">
    <Link href="/" className="pf-identity-link" aria-label="George Garzon, back to top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}>
      <span key={waves} className={`pf-avatar-wrap ${waves ? "pf-wave" : ""}`} onClick={() => { setWaves(n => n + 1); found("photo"); }}><img className="pf-avatar" src="/headshot.jpg" alt="" width={38} height={38} fetchPriority="high" /></span>
      <span className="pf-identity-words"><h1>George Garzon</h1><span className="pf-subtitle">Full-stack engineer & builder</span></span>
    </Link>
    <Contacts />
  </div></>;
}

export default function PortfolioShell({ children, className }: { children: ReactNode; className: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const pending = useRef<(() => void) | null>(null);
  useLayoutEffect(() => { pending.current?.(); pending.current = null; }, [pathname]);
  useEffect(() => () => { pending.current?.(); }, []);
  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (matchMedia("(hover: none) and (pointer: coarse)").matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anchor = event.target instanceof Element ? event.target.closest("a") : null;
    if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin || url.pathname === pathname || url.hash || url.pathname.startsWith("/apps/")) return;
    event.preventDefault();
    pending.current?.();
    document.startViewTransition(() => new Promise<void>(resolve => {
      const timer = setTimeout(resolve, 4000);
      pending.current = () => { clearTimeout(timer); resolve(); };
      router.push(url.pathname + url.search);
    }));
  }
  return <div className={`portfolio-shell site-root ${className}`} onClickCapture={navigate}>
    <a href="#main" className="skip-link pf-button">Skip to content</a>
    <header className="site-header pf-header">
      <div className="header-blur" aria-hidden>{Array.from({ length: 9 }, (_, i) => <div key={i} />)}</div>
      <div className="pf-column pf-header-inner">
        {pathname !== "/" && <><Link href="/" className="pf-header-name"><img src="/headshot.jpg" alt="" width={22} height={22} /><span>George Garzon</span></Link><Contacts /></>}
      </div>
    </header>
    <main id="main" tabIndex={-1} className={`pf-column pf-main ${pathname === "/" ? "pf-main-home" : ""}`}>{children}</main>
    <footer className="pf-footer pf-column"><div className="pf-footer-meta"><Clock /><a className="pf-playing" href="https://worldofwarcraft.blizzard.com/en-us/" target="_blank" rel="noreferrer" aria-label="Currently playing World of Warcraft — WoW forever"><img src="/portfolio/marks/wow.png" alt="" width={18} height={18}/><span>Currently playing <strong>WoW forever</strong></span><span aria-hidden>↗</span></a></div><div className="pf-footer-links"><Link href="/" className="pf-footer-home">Home</Link><DiscoveryCounter /></div></footer>
    <FloatingNav />
    <EasterEggs />
    <Screensaver />
  </div>;
}
