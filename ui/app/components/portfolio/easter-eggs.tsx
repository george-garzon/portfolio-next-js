"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { discoveries, found, FOUND_EVENT, OPEN_EVENT, type EggId } from "./eggs";
import { onTv } from "./embedded";
import { Arcade } from "./hobbies";

declare global { interface Window { portfolioEgg?: () => void } }
export function EasterEggs() {
  const pathname = usePathname();
  const [toast, setToast] = useState<EggId | null>(null);
  const [game, setGame] = useState(false);
  const [lights, setLights] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  useEffect(() => { if (pathname === "/txt") found("txt"); }, [pathname]);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-arcade", game);
    return () => document.documentElement.removeAttribute("data-arcade");
  }, [game]);
  useEffect(() => {
    if (onTv()) return;
    let buffer = "";
    let sequence = 0;
    let toastTimer: ReturnType<typeof setTimeout>;
    let helloTimer: ReturnType<typeof setTimeout>;
    let spinTimer: ReturnType<typeof setTimeout>;
    const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    const shell = document.querySelector<HTMLElement>(".portfolio-shell");
    const showGame = () => { lastFocus.current = document.activeElement as HTMLElement; found("konami"); setGame(true); };
    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input,textarea,select,[contenteditable=true],.pf-game") || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") { setLights(false); shell?.removeAttribute("data-blueprint"); return; }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      sequence = key === konami[sequence] ? sequence + 1 : key === konami[0] ? 1 : 0;
      if (sequence === konami.length) { sequence = 0; event.preventDefault(); showGame(); }
      if (sequence > 0 && key.startsWith("Arrow")) event.preventDefault();
      if (key.length !== 1) { buffer = ""; return; }
      buffer = (buffer + key).slice(-16);
      if (buffer.endsWith("hello")) { found("hello"); window.dispatchEvent(new Event("portfolio:hello")); shell?.setAttribute("data-hello", ""); clearTimeout(helloTimer); helloTimer = setTimeout(() => shell?.removeAttribute("data-hello"), 800); buffer = ""; }
      if (buffer.endsWith("eggs")) { window.dispatchEvent(new Event(OPEN_EVENT)); buffer = ""; }
      if (buffer.endsWith("goodnight")) { found("lights"); setLights(v => !v); buffer = ""; }
      if (buffer.endsWith("grid")) { found("grid"); shell?.toggleAttribute("data-blueprint"); buffer = ""; }
    };
    const onFound = (event: Event) => { const id = (event as CustomEvent<EggId>).detail; if (!Object.hasOwn(discoveries, id)) return; setToast(id); clearTimeout(toastTimer); toastTimer = setTimeout(() => setToast(null), 2600); };
    const onCopy = () => { if (getSelection()?.toString().trim()) found("copy"); };
    const onPrint = () => found("print");
    const onOffline = () => { shell?.setAttribute("data-offline", ""); found("offline"); };
    const onOnline = () => shell?.removeAttribute("data-offline");
    let title = ""; let away = 0;
    const onVisibility = () => { if (document.hidden) { title = document.title; away = performance.now(); document.title = "Come back soon!"; } else { if (document.title === "Come back soon!") document.title = title; if (away && performance.now() - away > 1500) found("away"); } };
    const onSelection = () => { const selection = getSelection(); document.querySelectorAll<HTMLElement>(".pf-identity h1,.pf-header-name > span").forEach(name => { const selected = !!selection && !selection.isCollapsed && selection.containsNode(name, true); name.toggleAttribute("data-scribble", selected); if (selected) found("scribble"); }); };
    let x = 0, direction = 0, reversals = 0, at = 0;
    const onMove = (event: PointerEvent) => {
      const light = document.querySelector<HTMLElement>(".pf-night-layer"); light?.style.setProperty("--x", `${event.clientX}px`); light?.style.setProperty("--y", `${event.clientY}px`);
      const dx = event.clientX - x; x = event.clientX;
      if (Math.abs(dx) < 12) return;
      const next = Math.sign(dx), now = performance.now();
      if (now - at > 400) reversals = 0;
      if (next !== direction) { reversals++; at = now; }
      direction = next;
      if (reversals >= 7) { found("spin"); shell?.setAttribute("data-spin", ""); clearTimeout(spinTimer); spinTimer = setTimeout(() => shell?.removeAttribute("data-spin"), 800); reversals = 0; }
    };
    const previous = window.portfolioEgg;
    window.portfolioEgg = () => found("console");
    console.info("%cA little purple secret: try window.portfolioEgg()", "color:#a78bfa");
    document.addEventListener("keydown", onKey); document.addEventListener("copy", onCopy); document.addEventListener("selectionchange", onSelection);
    window.addEventListener(FOUND_EVENT, onFound); window.addEventListener("portfolio:arcade", showGame); window.addEventListener("beforeprint", onPrint); window.addEventListener("offline", onOffline); window.addEventListener("online", onOnline); document.addEventListener("visibilitychange", onVisibility); window.addEventListener("pointermove", onMove, { passive: true });
    return () => { clearTimeout(toastTimer); clearTimeout(helloTimer); clearTimeout(spinTimer); window.portfolioEgg = previous; if (document.title === "Come back soon!") document.title = title; document.removeEventListener("keydown", onKey); document.removeEventListener("copy", onCopy); document.removeEventListener("selectionchange", onSelection); window.removeEventListener(FOUND_EVENT, onFound); window.removeEventListener("portfolio:arcade", showGame); window.removeEventListener("beforeprint", onPrint); window.removeEventListener("offline", onOffline); window.removeEventListener("online", onOnline); document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("pointermove", onMove); shell?.removeAttribute("data-blueprint"); shell?.removeAttribute("data-offline"); };
  }, []);
  return <>{toast && <div className="pf-egg-toast" role="status"><span className="egg-shape" style={{ background: "var(--primary-4)" }} aria-hidden /><span>Found: {discoveries[toast].name}</span></div>}{lights && <><div className="pf-night-layer" aria-hidden /><button type="button" className="pf-wake-button" onClick={() => setLights(false)}>Turn the lights on · Esc</button></>}{game && <Arcade onClose={() => { setGame(false); (lastFocus.current?.isConnected ? lastFocus.current : document.querySelector<HTMLElement>(".pf-hobby-word"))?.focus({ preventScroll: true }); }} />}</>;
}
