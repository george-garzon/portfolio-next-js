"use client";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { discoveries, OPEN_EVENT, useFoundEggs } from "./eggs";

export function DiscoveryCounter({ placement = "footer" }: { placement?: "footer" | "heading" }) {
  const list = useFoundEggs();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<CSSProperties>({});
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinned = useRef(false);
  const id = useId();
  const total = Object.keys(discoveries).length;
  function clear() { if (timer.current) clearTimeout(timer.current); }
  function show(pin = false) {
    clear(); pinned.current = pin;
    const r = button.current?.getBoundingClientRect();
    if (r) {
      const height = Math.min(420, innerHeight - 120);
      const below = innerHeight - r.bottom > height + 20;
      setPosition({ position: "fixed", left: Math.max(16, Math.min(innerWidth - 304, r.right - 288)), top: Math.max(16, Math.min(innerHeight - height - 16, below ? r.bottom + 10 : r.top - height - 10)), height, maxHeight: height });
    }
    setOpen(true);
  }
  function close() { clear(); pinned.current = false; setOpen(false); }
  function leave() { clear(); if (!pinned.current) timer.current = setTimeout(close, 180); }
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { pinned.current = false; setOpen(false); } };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { const focused = root.current?.contains(document.activeElement); pinned.current = false; setOpen(false); if (focused) button.current?.focus({ preventScroll: true }); } };
    const scroll = () => { pinned.current = false; setOpen(false); };
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { if (timer.current) clearTimeout(timer.current); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); window.removeEventListener("scroll", scroll); };
  }, []);
  useEffect(() => {
    if (placement !== "footer") return;
    const onOpen = () => button.current?.click();
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [placement]);
  useEffect(() => { if (open && pinned.current) panel.current?.focus({ preventScroll: true }); }, [open]);
  return <div ref={root} className={`pf-discoveries pf-discoveries-${placement}`} onMouseLeave={leave} onMouseEnter={clear}>
    <button ref={button} type="button" className="egg-counter hit-area shrink-0" data-egg-anchor="" data-complete={list.length === total || undefined} title="Easter eggs found" aria-label={`Easter eggs: ${list.length} of ${total} found`} aria-expanded={open} aria-controls={id} onClick={() => open && pinned.current ? close() : show(true)} onPointerEnter={e => { if (e.pointerType === "mouse") { clear(); timer.current = setTimeout(() => show(), 180); } }}>
      <span aria-hidden className="egg-shape" style={{ "--done": list.length / total } as CSSProperties} /><span className="tabular-nums">{list.length}/{total}</span>
    </button>
    {open && <div ref={panel} tabIndex={-1} role="dialog" aria-label="Easter eggs" className="pf-discovery-card" id={id} style={position} onMouseEnter={clear} onMouseLeave={leave}>
      <div className="pf-eggs-heading"><strong>A few things to discover</strong><button type="button" aria-label="Close Easter eggs" onClick={() => { close(); button.current?.focus({ preventScroll: true }); }}>×</button></div>
      <p>{list.length} of {total} found. Progress stays on this device.</p>
      <ul>{Object.entries(discoveries).sort(([a], [b]) => Number(list.includes(a as keyof typeof discoveries)) - Number(list.includes(b as keyof typeof discoveries))).map(([key, egg]) => <li key={key} data-done={list.includes(key as keyof typeof discoveries) || undefined}><span className="eggs-tick" aria-hidden /><div><strong>{list.includes(key as keyof typeof discoveries) ? egg.name : "Something to discover"}</strong><span>{egg.hint}</span></div></li>)}</ul>
    </div>}
  </div>;
}
