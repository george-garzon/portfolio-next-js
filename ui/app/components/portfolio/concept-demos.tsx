/* eslint-disable @next/next/no-img-element -- Locally copied repository artwork in an isolated study. */
"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { DemoFrame } from "./demo-frame";
import type { DesignConceptSlug } from "./design-concepts";
import { HomeportBooking } from "./studies/homeport-booking";
import { OpeningEnvelope } from "./studies/opening-envelope";
import styles from "./concepts.module.css";
import homeport from "./studies/original/homeport.module.css";
import reveal from "./studies/original/image-reveal.module.css";

function HomeportFavorites() {
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);
  const [fail, setFail] = useState(false);
  const [message, setMessage] = useState("Try saving this sample cruise.");
  const busy = useRef(false);

  async function toggleFavorite() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    const next = !saved;
    const failure = fail;
    setMessage(next ? "Saving cruise…" : "Removing cruise…");
    await new Promise(resolve => setTimeout(resolve, 600));
    if (failure) setMessage(next ? "Unable to add this cruise to favorites." : "Unable to remove this cruise from favorites.");
    else {
      setSaved(next);
      setMessage(next ? "Cruise added to your favorites page." : "Cruise removed from your favorites page.");
    }
    busy.current = false;
    setPending(false);
  }

  return <DemoFrame caption="Homeport adaptation · sample cruise and simulated API response." controls={<label className={styles.checkbox}><input type="checkbox" checked={fail} onChange={event => setFail(event.target.checked)}/> Simulate request failure</label>}>
    <div className={`${homeport.homeport} ${homeport.light}`}><div><span className={styles.eyebrow}>Homeport Travel · sample itinerary</span><h2>Bahamas from Miami</h2><p>3 nights · round trip</p><div className="study-favorite-row"><span>{saved ? "In your favorites" : "Save for later"}</span><div className="ItemPreview-listSocialActions"><button className="ItemPreview-ActionItem" type="button" aria-pressed={saved} aria-label={saved ? "Remove from favorites" : "Add to favorites"} aria-busy={pending} disabled={pending} onClick={toggleFavorite}>
      {saved ? <svg className="svg-icon text-red-600" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"/></svg> : <svg className="svg-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M.707 5.944a4.292 4.292 0 0 1 7.292-3.069 4.292 4.292 0 0 1 7.292 3.069c0 2.073-1.216 3.974-2.64 5.412-1.43 1.444-3.178 2.532-4.455 2.957a.63.63 0 0 1-.394 0c-1.278-.425-3.026-1.513-4.456-2.957C1.922 9.918.707 8.017.707 5.944m4.292-3.042a3.04 3.04 0 0 0-3.042 3.042c0 1.593.952 3.193 2.277 4.532C5.474 11.73 6.95 12.657 8 13.056c1.05-.399 2.524-1.327 3.764-2.58 1.326-1.339 2.277-2.939 2.277-4.532a3.042 3.042 0 0 0-5.53-1.749.625.625 0 0 1-1.022 0 3.04 3.04 0 0 0-2.49-1.293"/></svg>}
    </button></div></div></div><p className="study-status" role="status" aria-live="polite">{message}</p></div>
  </DemoFrame>;
}

function RevealArtwork() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    // Sample the original independent power3.inOut tweens into a polygon animation.
    const ease = (t: number) => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;
    const keyframes = Array.from({ length: 101 }, (_, i) => {
      const t = i / 100;
      const top = (1 - ease(t)) * 100;
      const bottom = (1 - ease(Math.max(0, (t - .14) / .86))) * 100;
      return { clipPath: `polygon(${top}% 0%, 100% 0%, 100% 100%, ${bottom}% 100%)`, offset: t };
    });
    const animation = node.animate(keyframes, { duration: 1400, fill: "both" });
    return () => animation.cancel();
  }, [reduced]);
  return <div ref={ref} className={reveal.mask}><img src="/portfolio/studies/contravest-courtyard.png" alt="Pool courtyard at Addison Gateway from the ContraVest repository" width={960} height={640}/></div>;
}
function ImageReveal() {
  return <DemoFrame replay height={320} caption="ContraVest adaptation · original courtyard artwork and reveal geometry."><div className={styles.imageReveal}><div className={reveal.wrapper}><RevealArtwork/></div></div></DemoFrame>;
}
const demos = { "homeport-favorites": HomeportFavorites, "contravest-image-reveal": ImageReveal, "homeport-booking": HomeportBooking, "wedding-opening-envelope": OpeningEnvelope };
export default function ConceptDemo({ slug }: { slug: DesignConceptSlug }) {
  const Demo = demos[slug];
  return <div className={`pf-study ${styles.demo}`}><Demo /></div>;
}
