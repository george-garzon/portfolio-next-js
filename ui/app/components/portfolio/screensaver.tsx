"use client";
/* Adapted from chroxify/website, commit 4901fdd. */
import { lazy, Suspense, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { found } from "./eggs";
import { blocksScroll, idleFor, isIdle, isSleepKey, showsOnReturn, swallowsClick, swallowsKeyUp, wakes } from "./screensaver-logic";
import { onTv } from "./embedded";
import { nextTvCode, TV_CODE, TV_CHANNEL_EVENT, TV_INTERACT_EVENT, type TvInteraction } from "./tv-input";
import { chooseTvScreen, type TvScreen } from "./tv-screens";

/* `?idle=5` on any page shortens the wait to five seconds, to see it.
   Read at each check, so the wait follows the page the reader is on. */
function idleAfter(): number {
  const seconds = Number(new URLSearchParams(window.location.search).get("idle"));
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : idleFor(window.location.pathname);
}

/* An Easter egg on every page: leave the site alone for half a minute
   (two on a post), press Z, or come back to its tab after a while, and the
   screen turns into an old CRT set on a shuffled channel: a DVD logo,
   an interrogation room with mouse look, a classic login with live fire,
   or a minute at sea. Each visit chooses another channel. On the DVD
   channel the pointer can roam over the logo and slow its drift;
   a click, tap or ordinary key wakes the page, while loot catches and
   the Konami sequence stay on the TV. The page does not scroll while
   it sleeps. Reduced motion leaves it out: it is
   nothing but motion. It costs nothing until it shows: one timer, and
   input listeners that only note the time. */
export function Screensaver() {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [screen, setScreen] = useState<TvScreen>("dvd");

  useEffect(() => {
    if (onTv()) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let lastInput = performance.now();
    let hiddenAt = Number.NaN;
    let timer = 0;
    let on = false;
    let shownAt = 0;
    let wokeAt = Number.NEGATIVE_INFINITY;
    /* The key that woke it, until it is released. */
    let wakeKey: string | null = null;
    let code = 0;
    let codeAt = 0;
    let interactedAt = Number.NEGATIVE_INFINITY;
    let currentScreen: TvScreen = "dvd";
    let chairPress: { id: number; x: number; y: number; moved: boolean } | null = null;
    const pointer = { x: Number.NaN, y: Number.NaN };

    /* Not over the credits or the arcade: those are a show of their own. */
    const busy = () => {
      const root = document.documentElement.dataset;
      return root.credits !== undefined || root.arcade !== undefined;
    };
    const show = (rotate = false) => {
      if ((on && !rotate) || reduced.matches || document.hidden || busy()) return;
      currentScreen = chooseTvScreen();
      setScreen(currentScreen);
      on = true;
      shownAt = performance.now();
      code = 0;
      chairPress = null;
      document.documentElement.dataset.saver = "";
      found("screensaver");
      setLeaving(false);
      setActive(true);
    };
    const wake = () => {
      on = false;
      chairPress = null;
      wokeAt = performance.now();
      lastInput = wokeAt;
      delete document.documentElement.dataset.saver;
      setLeaving(true);
      arm();
    };
    const arm = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(check, Math.max(idleAfter() - (performance.now() - lastInput), 250));
    };
    const check = () => {
      if (on) return;
      if (isIdle(lastInput, performance.now(), idleAfter()) && !busy()) show();
      else arm();
    };

    const onInput = (event: Event) => {
      const now = performance.now();
      const key = event instanceof KeyboardEvent ? event.key : undefined;
      if (swallowsKeyUp(wakeKey, event.type, key)) {
        wakeKey = null;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.type === "keyup") return;
      /* Holding a consumed key neither wakes the TV nor types into the page. */
      if (wakeKey !== null && event instanceof KeyboardEvent && event.repeat && key === wakeKey) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.type === "click") {
        if (on || swallowsClick(now - wokeAt)) {
          event.preventDefault();
          event.stopPropagation();
        }
        return;
      }
      if (on) {
        const consume = () => { event.preventDefault(); event.stopImmediatePropagation(); };
        if (currentScreen === "chair") {
          if (event.type === "pointerdown" && event instanceof PointerEvent && event.pointerType === "touch") {
            chairPress = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
            consume(); return;
          }
          if (event.type === "touchstart") { consume(); return; }
          if (event instanceof PointerEvent && chairPress?.id === event.pointerId) {
            if (event.type === "pointermove" && Math.hypot(event.clientX - chairPress.x, event.clientY - chairPress.y) > 8) chairPress.moved = true;
            if (event.type === "pointerup") { const tap = !chairPress.moved; chairPress = null; if (tap && now - shownAt > 400) wake(); consume(); return; }
            if (event.type === "pointercancel") chairPress = null;
          }
        }
        if (event.type === "keydown" && event instanceof KeyboardEvent && !event.metaKey && !event.ctrlKey && !event.altKey) {
          if (now - codeAt > 4000) code = 0;
          const next = nextTvCode(code, event.key);
          if (next > 0) {
            if (!event.repeat) { code = next; codeAt = now; }
            wakeKey = event.key;
            consume();
            if (code === TV_CODE.length) { code = 0; window.dispatchEvent(new Event(TV_CHANNEL_EVENT)); }
            return;
          }
          code = 0;
          if (event.key === "Enter" || event.key === " ") {
            const interaction: TvInteraction = { collect: true, handled: false };
            window.dispatchEvent(new CustomEvent(TV_INTERACT_EVENT, { detail: interaction }));
            if (interaction.handled) { wakeKey = event.key; consume(); return; }
          }
        }
        if (event.type === "pointerdown" || event.type === "touchstart") {
          if (now - interactedAt < 600) { consume(); return; }
          const point = event instanceof PointerEvent ? event : (event as TouchEvent).touches?.[0];
          if (point) {
            const interaction: TvInteraction = { x: point.clientX, y: point.clientY, handled: false };
            window.dispatchEvent(new CustomEvent(TV_INTERACT_EVENT, { detail: interaction }));
            if (interaction.handled) { interactedAt = now; consume(); return; }
          }
        }
        /* Asleep: the page under it neither scrolls nor takes keys, and
           only a press wakes it (not in its first moment, so the move that
           happened to land as it appeared does not end it at once). */
        if (blocksScroll(event.type, key) || event.type === "keydown") {
          event.preventDefault();
          if (event.type === "keydown") event.stopPropagation();
        }
        if (wakes(event.type, key) && now - shownAt > 400) {
          event.preventDefault();
          event.stopPropagation();
          wakeKey = event.type === "keydown" ? (key ?? null) : null;
          wake();
        }
        return;
      }
      /* Awake, Z puts it to sleep at once. */
      if (event.type === "keydown" && event instanceof KeyboardEvent) {
        const target = event.target;
        const inField =
          target instanceof HTMLElement &&
          (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
        if (!event.repeat && isSleepKey(event.key, event.metaKey || event.ctrlKey || event.altKey, inField)) {
          event.preventDefault();
          show();
          return;
        }
      }
      /* Awake: anything counts as being here. Browsers send a pointermove
         when the page changes under a still pointer; only a real move counts. */
      if (event instanceof PointerEvent && event.type === "pointermove") {
        const moved = Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y);
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        if (!(moved > 3)) return;
      }
      lastInput = now;
      arm();
    };
    /* Back in a tab that sat in the background a while: the screen fell
       asleep while you were away. */
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAt = performance.now();
        return;
      }
      const awayFor = performance.now() - hiddenAt;
      if ((on && awayFor > 1500) || showsOnReturn(awayFor)) show(true);
      else check();
    };

    const types = ["pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "keydown", "keyup", "wheel", "scroll", "click"];
    const secretChannel = () => { if (on) { currentScreen = "player-two"; setScreen("player-two"); } };
    window.addEventListener(TV_CHANNEL_EVENT, secretChannel);
    for (const type of types) window.addEventListener(type, onInput, { passive: false, capture: true });
    document.addEventListener("visibilitychange", onVisibility);
    arm();
    return () => {
      window.clearTimeout(timer);
      for (const type of types) window.removeEventListener(type, onInput, { capture: true });
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(TV_CHANNEL_EVENT, secretChannel);
      delete document.documentElement.dataset.saver;
    };
  }, []);

  if (!active) return null;
  return createPortal(
    <Saver
      screen={screen}
      leaving={leaving}
      onGone={() => {
        setActive(false);
        setLeaving(false);
      }}
    />,
    (document.querySelector(".portfolio-shell") ?? document.body),
  );
}

/* The picture itself loads only when the screen first falls asleep. If its
   chunk fails, the page just dims. */
const Crt = lazy(() => import("./crt").catch(() => ({ default: () => null })));

function Saver({ screen, leaving, onGone }: { screen: TvScreen; leaving: boolean; onGone: () => void }) {
  /* The set switches off by itself and says when it is gone; should its
     picture never have loaded, the page still wakes. */
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(onGone, 900);
    return () => window.clearTimeout(timer);
  }, [leaving, onGone]);
  return (
    <div className="screensaver" data-tv-screen={screen}>
      <div className="tv-picture" aria-hidden>
        <Suspense fallback={null}>
          <Crt key={screen} screen={screen} leaving={leaving} onGone={onGone} onCorner={() => found("corner")} />
        </Suspense>
      </div>
    </div>
  );
}
