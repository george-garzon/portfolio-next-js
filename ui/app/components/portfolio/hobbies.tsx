/* eslint-disable @next/next/no-img-element -- Small local game icon. */
"use client";
import { useEffect, useId, useRef, useState } from "react";
import { found } from "./eggs";

export function PurplePlayer({ className = "" }: { className?: string }) {
  return <svg className={`pf-purple-player ${className}`} viewBox="0 0 16 16" width="32" height="32" aria-hidden shapeRendering="crispEdges"><path fill="#a78bfa" d="M3 2h2v2h6V2h2v3h1v2h1v5h-2v2h-3v-2H6v2H3v-2H1V7h1V5h1z" /><path fill="#6d28d9" d="M2 9h12v3h-2v2h-2v-2H6v2H4v-2H2z" /><path fill="#fff" d="M4 6h3v3H4zm5 0h3v3H9z" /><path fill="#312e81" d="M5 7h1v2H5zm5 0h1v2h-1z" /></svg>;
}
function Hobby({ kind, label }: { kind: "gaming" | "family" | "food"; label: string }) {
  const [open, setOpen] = useState(false);
  const [food, setFood] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId();
  function activate() { setOpen(true); found(kind); }
  useEffect(() => {
    const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  return <span ref={ref} className="pf-hobby" data-hobby={kind} data-on={open || undefined} onPointerEnter={e => { if (e.pointerType === "mouse") activate(); }} onPointerLeave={e => { if (e.pointerType === "mouse") setOpen(false); }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <button type="button" className="pf-hobby-word" aria-expanded={open} aria-controls={id} onFocus={activate} onClick={() => { found(kind); setOpen(true); }} onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}><span className="sr-only">{label}</span><span aria-hidden>{[...label].map((letter, index) => <span key={index} style={{ animationDelay: `${index * 25}ms` }}>{letter === " " ? "\u00a0" : letter}</span>)}</span></button>
    {open && <span className="pf-hobby-card" id={id}>
      {kind === "gaming" ? <><span className="pf-hobby-scene pf-hobby-game"><PurplePlayer /><span aria-hidden className="pf-pixel-star">✦</span></span><a className="pf-playing" href="https://worldofwarcraft.blizzard.com/en-us/" target="_blank" rel="noreferrer" aria-label="Currently playing World of Warcraft — WoW forever"><img src="/portfolio/marks/wow.png" alt="" width={18} height={18} /><span>Currently playing<strong>WoW forever</strong></span><span aria-hidden>↗</span></a><strong>One more level.</strong><span>A little time to play.</span><button type="button" onClick={() => window.dispatchEvent(new Event("portfolio:arcade"))}>Play a quick game →</button></> : kind === "family" ? <><span aria-hidden className="pf-hobby-scene pf-hobby-family"><span>👶</span><span>♡</span><span>♡</span></span><strong>My favorite people.</strong><span>Making time for the little moments.</span></> : <><button type="button" className="pf-hobby-scene pf-hobby-food" aria-label="Switch between burgers and pizza" onClick={() => setFood(v => !v)}><span aria-hidden>{food ? "🍕" : "🍔"}</span><span aria-hidden>{food ? "🍔" : "🍕"}</span></button><strong>Burgers or pizza?</strong><span>Always room for good food.</span></>}
    </span>}
  </span>;
}
export function Hobbies() {
  return <p>Outside work, I’m reading <em>AI Engineering</em> by Chip Huyen and making time for <Hobby kind="gaming" label="gaming" />, <Hobby kind="family" label="family time" />, and <Hobby kind="food" label="good food" />.</p>;
}

export function Arcade({ onClose }: { onClose: () => void }) {
  const [position, setPosition] = useState({ x: 1, y: 5 });
  const [snack, setSnack] = useState({ x: 7, y: 2 });
  const [score, setScore] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { root.current?.focus(); }, []);
  function move(dx: number, dy: number) {
    const next = { x: Math.max(0, Math.min(9, position.x + dx)), y: Math.max(0, Math.min(6, position.y + dy)) };
    setPosition(next);
    if (next.x === snack.x && next.y === snack.y) { setScore(v => v + 1); setSnack({ x: (snack.x + 3) % 10, y: (snack.y + 2) % 7 }); }
  }
  return <div className="pf-game-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}><div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="pf-game-title" className="pf-game" onKeyDown={e => {
    const step: Record<string, number[]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (e.key === "Escape") { e.stopPropagation(); onClose(); }
    if (step[e.key]) { e.preventDefault(); e.stopPropagation(); move(step[e.key][0], step[e.key][1]); }
    if (e.key === "Tab") { const buttons = root.current?.querySelectorAll<HTMLButtonElement>("button"); if (buttons?.length && ((!e.shiftKey && document.activeElement === buttons[buttons.length - 1]) || (e.shiftKey && (document.activeElement === buttons[0] || document.activeElement === root.current)))) { e.preventDefault(); (e.shiftKey ? buttons[buttons.length - 1] : buttons[0]).focus(); } }
  }}><header><span><span className="pf-game-eyebrow">PLAYER ONE</span><h2 id="pf-game-title">Snack run</h2></span><button type="button" onClick={onClose} aria-label="Close game">×</button></header><p>Move the purple player. Collect the snacks.</p><div className="pf-game-screen" role="img" aria-label={`Player at column ${position.x + 1}, row ${position.y + 1}. Snack at column ${snack.x + 1}, row ${snack.y + 1}.`}><span className="pf-game-player" style={{ left: `${position.x * 10}%`, top: `${position.y / 7 * 100}%` }}><PurplePlayer /></span><span className="pf-game-snack" aria-hidden style={{ left: `${snack.x * 10}%`, top: `${snack.y / 7 * 100}%` }}>{score % 2 ? "🍕" : "🍔"}</span></div><div className="pf-game-status"><span role="status">SNACKS {String(score).padStart(2, "0")}</span><span>ARROWS TO MOVE</span></div><div className="pf-game-controls">{[{ label: "Move left", dx: -1, dy: 0, icon: "←" }, { label: "Move up", dx: 0, dy: -1, icon: "↑" }, { label: "Move down", dx: 0, dy: 1, icon: "↓" }, { label: "Move right", dx: 1, dy: 0, icon: "→" }].map(control => <button key={control.label} type="button" aria-label={control.label} onClick={() => move(control.dx, control.dy)}>{control.icon}</button>)}</div></div></div>;
}
