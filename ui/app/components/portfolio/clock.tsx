/* eslint-disable @next/next/no-img-element -- Sized local images preserve the reference crops and animated previews. */
"use client";

import { useEffect, useId, useState } from "react";
import { found } from "./eggs";

export function Clock() {
  const [time, setTime] = useState("");
  const [local, setLocal] = useState("");
  const [open, setOpen] = useState(false);
  const id = useId();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      if (!document.hidden) {
        const now = new Date();
        const hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" }).format(now));
        if (hour >= 23 || hour < 6) found("asleep");
        setTime(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZoneName: "short" }).format(now));
        setLocal(new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(now));
      }
      timer = setTimeout(tick, 1000 - Date.now() % 1000 + 15);
    }
    tick();
    const refresh = () => { clearTimeout(timer); tick(); };
    document.addEventListener("visibilitychange", refresh);
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", refresh); window.removeEventListener("scroll", close); };
  }, []);
  function show() { setOpen(true); found("clock"); }
  return <div className="pf-clock-wrap" onMouseEnter={show} onMouseLeave={() => setOpen(false)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <button type="button" className="pf-clock" onClick={() => setOpen(v => !v)} onFocus={show} aria-expanded={open} aria-controls={id} onKeyDown={e => { if (e.key === "Escape") { setOpen(false); e.stopPropagation(); } }}>
      <span>Eastern time</span><span className="pf-clock-digits" aria-label={time || "Loading time"}>{(time || "00:00:00 EST").split("").map((digit, i) => <span key={i}><span key={digit} className={time ? "pf-clock-digit" : "pf-clock-placeholder"}>{digit}</span></span>)}</span>
    </button>
    {open && <div id={id} className="pf-clock-card" role="region" aria-label="Time zones">
      <div className="pf-world-map"><img src="/portfolio/map/land.png" alt="World map" width={512} height={256} /><span className="pf-map-pin" /></div>
      <div><span>My time · New York</span><strong>{time}</strong></div>
      <div><span>Your local time</span><strong>{local}</strong></div>
    </div>}
  </div>;
}
