/* eslint-disable @next/next/no-img-element -- Sized local images preserve the reference crops and animated previews. */
"use client";
/* Adapted from chroxify/website, commit 4901fdd. */
import { lazy, type ReactNode, type RefObject, Suspense, useCallback, useSyncExternalStore, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { useHydrated } from "./hydrated";
import { cx } from "./cx";
import { useDark } from "./dark";
import { whenLoadedAndIdle } from "./idle";
import { isScroll, LONG_PRESS_MS, type Point, peekPlacement, TOUCH_QUERY } from "./touch";
import { holdSlowFinger } from "./slow";

/* The dissolve's shader loads on the first hover, so the home page's first
   load carries no WebGL code. If its chunk fails, the stack crossfades. */
const PointerPreviewShader = lazy(() =>
  import("./pointer-preview-shader").catch(() => ({ default: () => null })),
);

/* `darkSrc`: the same still taken in dark, drawn when the page is dark. */
export type PreviewItem = { key: string; src?: string; darkSrc?: string; caption?: ReactNode };

/* A card that follows the pointer over a list (Experiments, Projects). A
   row opts in with `data-preview="<key>"` on any element inside its <li>.
   The card fades and grows in from 96% when the pointer enters, crossfades
   to the hovered row's still through a grain dissolve (a shader over the
   image stack, which crossfades itself without WebGL), trails the pointer by a short ease (each
   frame closes a fifth of the gap), and fades out when the pointer leaves
   or the page scrolls. Only on a device that hovers; under reduced motion
   it sits beside the pointer without trailing. A row without a still
   (a project whose site is gone) hides the card.

   A finger has no hover, so on a touch screen the same card is a peek:
   hold a row still for LONG_PRESS_MS and its still rises above the
   finger; slide the finger along the list and it follows from row to row
   (the page holds still while it does); lift and it goes, and the tap
   that lift would make does not open the row. A plain tap still opens
   the row, and a finger that moves first is a scroll. The stills start
   loading at the first press, so a phone that never holds one never
   downloads them. */
export function PointerPreview({
  list,
  items,
  variant,
}: {
  list: RefObject<HTMLElement | null>;
  items: readonly PreviewItem[];
  /* `still`: a craft's demo as it stands on its page, in the page's theme.
     `site`: a page screenshot, cropped from the top, with a caption. */
  variant: "still" | "site";
}) {
  // A portal can replace its DOM node during client navigation. Track the
  // mounted node so positioning listeners never keep moving a detached card.
  const [card, setCard] = useState<HTMLDivElement | null>(null);
  const [active, setActiveState] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const [displayed, setDisplayed] = useState<string | null>(items[0]?.key ?? null);
  const reducedMotion = useReducedMotion();
  const setActive = useCallback((key: string | null) => {
    setActiveState(key);
    if (key !== null) { setArmed(true); setDisplayed(key); }
  }, []);
  /* The card lives in a portal on <body>, which a prerender has no body
     for: it mounts once the page has hydrated. */
  const hydrated = useHydrated();
  /* A device that hovers shows the card under the pointer ("hover"); a
     touch screen shows it as a peek ("touch"). Neither mounts it until it
     knows which, and neither loads a still before it is wanted. */
  const mode = useSyncExternalStore(subscribeMode, readMode, () => null);
  const canHover = mode === "hover";
  /* The stills load once the page has loaded and gone idle, at low
     priority, or at the first pointer over the list, whichever is first:
     they never compete with the first paint. */
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    if (!hydrated) return;
    if (mode !== "hover") return;
    const root = list.current;
    const onEnter = () => setWarm(true);
    root?.addEventListener("pointerenter", onEnter, { once: true });
    const cancel = whenLoadedAndIdle(() => setWarm(true), { timeout: 4000 });
    return () => {
      root?.removeEventListener("pointerenter", onEnter);
      cancel();
    };
  }, [hydrated, list, mode]);
  /* Set on the first hover, and kept: only then does the shader load. */
  const dark = useDark();
  const shownItems = useMemo(
    () => items.map((item) => ({ ...item, src: dark && item.darkSrc ? item.darkSrc : item.src })),
    [items, dark],
  );
  const sources = useMemo(() => new Map(shownItems.flatMap(item => item.src ? [[item.key, item.src] as const] : [])), [shownItems]);

  useEffect(() => {
    const root = list.current;
    const el = card;
    if (!hydrated || !root || !el || !canHover) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let shown = false;
    const target = { x: 0, y: 0 };
    const point = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };

    const draw = () => {
      frame = 0;
      const ease = reduced.matches ? 1 : 0.2;
      at.x += (target.x - at.x) * ease;
      at.y += (target.y - at.y) * ease;
      el.style.translate = `${at.x}px ${at.y}px`;
      if (Math.abs(target.x - at.x) + Math.abs(target.y - at.y) > 0.5) frame = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      const row =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("li")?.querySelector<HTMLElement>("[data-preview]")
          : null;
      // Beside the pointer, never off the right edge: past it, it flips to the left.
      const width = el.offsetWidth;
      const right = event.clientX + 24 + width < window.innerWidth - 16;
      point.x = event.clientX; point.y = event.clientY;
      target.x = Math.max(16, Math.min(window.innerWidth - width - 16, right ? event.clientX + 24 : event.clientX - 24 - width));
      target.y = Math.max(16, Math.min(window.innerHeight - el.offsetHeight - 88, event.clientY - el.offsetHeight / 2));
      if (!shown) {
        at.x = target.x;
        at.y = target.y;
        // Position the current card before React makes it visible.
        el.style.translate = `${at.x}px ${at.y}px`;
        shown = true;
      }
      setActive(row?.dataset.preview ?? null);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      shown = false;
      setActive(null);
    };
    /* A click on a row of this site while its still floats here lets the
       card grow into the page it opens (global.css, Page transitions):
       only for the craft stills, the one card that has a page to fly to. */
    const onClick = (event: MouseEvent) => {
      if (variant !== "still" || !shown || event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href^='/']") : null;
      if (link && el.hasAttribute("data-open")) document.documentElement.dataset.hero = "";
    };
    const onFocus = (event: FocusEvent) => {
      const row = event.target instanceof Element ? event.target.closest("li") : null;
      if (!row) return;
      setWarm(true);
      const bounds = row.getBoundingClientRect();
      onMove({ target: event.target, clientX: bounds.right, clientY: bounds.top + bounds.height / 2 } as unknown as PointerEvent);
    };
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onLeave(); };
    const resize = new ResizeObserver(() => {
      if (!shown) return;
      target.y = Math.max(16, Math.min(window.innerHeight - el.offsetHeight - 88, point.y - el.offsetHeight / 2));
      if (!frame) frame = requestAnimationFrame(draw);
    });
    resize.observe(el);
    root.addEventListener("focusin", onFocus);
    root.addEventListener("focusout", onLeave);
    root.addEventListener("keydown", onEscape);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("click", onClick, true);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      root.removeEventListener("focusin", onFocus);
      root.removeEventListener("focusout", onLeave);
      root.removeEventListener("keydown", onEscape);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onLeave);
    };
  }, [hydrated, list, card, canHover, variant, setActive]);

  useEffect(() => {
    const root = list.current;
    const el = card;
    if (!hydrated || !root || !el || mode !== "touch") return;
    root.setAttribute("data-peek", "");
    let press: { id: number; from: Point; timer: number } | null = null;
    let peeking = false;
    let swallow = 0;
    /* A second finger resting on the glass while a still peeks: the
       touch Shift for the Slow motion egg (lib/slow.ts). */
    let second: number | null = null;

    const rowAt = (x: number, y: number) => {
      const under = document.elementFromPoint(x, y);
      if (!under || !root.contains(under)) return null;
      return under.closest("li")?.querySelector<HTMLElement>("[data-preview]") ?? null;
    };
    const place = (finger: Point) => {
      const header = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
      const at = peekPlacement(
        finger,
        { width: el.offsetWidth, height: el.offsetHeight },
        { width: window.innerWidth, height: window.innerHeight },
        { top: header },
      );
      el.style.translate = `${at.x}px ${at.y}px`;
      el.style.transformOrigin = at.below ? "center top" : "center bottom";
    };
    const stop = () => {
      if (press) window.clearTimeout(press.timer);
      press = null;
      second = null;
      holdSlowFinger(false);
      if (peeking) {
        peeking = false;
        hold(false);
        setActive(null);
        // The lift that ends a hold makes a click on the row: not this one.
        window.clearTimeout(swallow);
        swallow = window.setTimeout(() => {
          swallow = 0;
        }, 600);
      }
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !event.isPrimary) return;
      const row = rowAt(event.clientX, event.clientY);
      if (!row) return;
      setWarm(true);
      const from = { x: event.clientX, y: event.clientY };
      press = {
        id: event.pointerId,
        from,
        timer: window.setTimeout(() => {
          peeking = true;
          hold(true);
          setActive(row.dataset.preview ?? null);
          place(from);
          navigator.vibrate?.(8);
        }, LONG_PRESS_MS),
      };
    };
    const onMove = (event: PointerEvent) => {
      if (!press || event.pointerId !== press.id) return;
      const finger = { x: event.clientX, y: event.clientY };
      if (!peeking) {
        if (isScroll(press.from, finger)) stop();
        return;
      }
      place(finger);
      const row = rowAt(finger.x, finger.y);
      if (row) setActive(row.dataset.preview ?? null);
    };
    const onEnd = (event: PointerEvent) => {
      if (event.pointerId === second) {
        second = null;
        holdSlowFinger(false);
        return;
      }
      if (press && event.pointerId === press.id) stop();
    };
    const hold = (on: boolean) => {
      if (on) document.addEventListener("touchmove", onTouchMove, { passive: false });
      else document.removeEventListener("touchmove", onTouchMove);
    };
    const onSecond = (event: PointerEvent) => {
      if (!peeking || event.pointerType !== "touch" || event.isPrimary || second !== null) return;
      second = event.pointerId;
      holdSlowFinger(true);
    };
    /* While a still peeks, the fingers drive it, not the page: the first
       slides the still, a second must not pinch-zoom the page. */
    const onTouchMove = (event: TouchEvent) => {
      if (peeking && event.cancelable) event.preventDefault();
    };
    const onClick = (event: MouseEvent) => {
      if (!swallow) return;
      event.preventDefault();
      event.stopPropagation();
      window.clearTimeout(swallow);
      swallow = 0;
    };
    /* The system's own long-press menu would cover the peek. */
    const onMenu = (event: Event) => {
      if (press || peeking) event.preventDefault();
    };
    root.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerdown", onSecond, true);
    /* The list holds the finger that started on it; the rest of the page
       is only held while a still peeks (`hold`), so ordinary scrolling
       never waits on a blocking listener. */
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("pointermove", onMove, true);
    document.addEventListener("pointerup", onEnd, true);
    document.addEventListener("pointercancel", onEnd, true);
    root.addEventListener("click", onClick, true);
    root.addEventListener("contextmenu", onMenu);
    return () => {
      stop();
      window.clearTimeout(swallow);
      root.removeAttribute("data-peek");
      root.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerdown", onSecond, true);
      root.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("pointermove", onMove, true);
      document.removeEventListener("pointerup", onEnd, true);
      document.removeEventListener("pointercancel", onEnd, true);
      root.removeEventListener("click", onClick, true);
      root.removeEventListener("contextmenu", onMenu);
    };
  }, [hydrated, list, card, mode, setActive]);

  const open = active !== null && items.some((item) => item.key === active);
  const displayItem = shownItems.find(item => item.key === displayed);

  /* In a portal on <body>: the section's entrance leaves a `translate` on
     it, which would make `position: fixed` relative to the section. */
  if (!hydrated || mode === null) return null;
  return createPortal(
    <div
      ref={setCard}
      aria-hidden
      data-open={open ? "" : undefined}
      data-text-only={variant === "site" && !displayItem?.src ? "" : undefined}
      data-peek={mode === "touch" ? "" : undefined}
      className={cx("pointer-preview", variant === "site" && "pointer-preview-site")}
    >
      <div className="pointer-preview-frame">
        {(warm ? shownItems.filter(item => item.src) : []).map((item) => (
          <img
            key={item.key}
            src={item.src}
            alt=""
            decoding="async"
            fetchPriority="low"
            draggable={false}
            data-shown={item.key === active ? "" : undefined}
          />
        ))}
        {armed ? (
          <Suspense fallback={null}>
            <PointerPreviewShader
              active={open && sources.has(active ?? "") ? active : null}
              sources={sources}
              fit={variant === "site" ? "cover-top" : "contain"}
            />
          </Suspense>
        ) : null}
      </div>
      {variant === "site" ? (
        <div className="pointer-preview-caption">
          <AnimatePresence initial={false} mode="popLayout">
            {displayItem && <motion.div key={displayItem.key} data-shown="" initial={reducedMotion ? false : { opacity: 0, filter: "blur(2px)", y: 3 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} exit={{ opacity: 0, filter: reducedMotion ? "blur(0px)" : "blur(2px)" }} transition={{ duration: reducedMotion ? 0 : .18, ease: [.23, 1, .32, 1] }}>{displayItem.caption}</motion.div>}
          </AnimatePresence>
        </div>
      ) : null}
    </div>,
    (document.querySelector(".portfolio-shell") ?? document.body),
  );
}

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";
function readMode(): "hover" | "touch" | null {
  return matchMedia(HOVER_QUERY).matches ? "hover" : matchMedia(TOUCH_QUERY).matches ? "touch" : null;
}
function subscribeMode(listener: () => void) {
  const queries = [matchMedia(HOVER_QUERY), matchMedia(TOUCH_QUERY)];
  queries.forEach(q => q.addEventListener("change", listener));
  return () => queries.forEach(q => q.removeEventListener("change", listener));
}
