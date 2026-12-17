/* eslint-disable @next/next/no-img-element -- Original local cabin artwork from Homeport. */
"use client";
import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DemoFrame } from "../demo-frame";
import original from "./original/homeport.module.css";

const cabins = [
  { id: "interior", name: "Interior", description: "Compact windowless rooms with basic amenities.", price: null },
  { id: "oceanview", name: "Oceanview", description: "Exterior rooms with private ocean views and natural light.", price: 781 },
  { id: "balcony", name: "Balcony", description: "Exterior rooms with private balcony and ocean views.", price: 891 },
  { id: "suite", name: "Suite", description: "Spacious living areas, separate bedrooms, private balconies, and exclusive amenities.", price: null },
];
export function HomeportBooking() {
  const [page, setPage] = useState(0);
  const [guests, setGuests] = useState({ adults: 2, children: 0, infants: 0 });
  const [cabin, setCabin] = useState("oceanview");
  const [residence, setResidence] = useState("Florida");
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const id = useId();
  function navigate(next: number) { setPage(next); requestAnimationFrame(() => heading.current?.focus({ preventScroll: true })); }
  return <DemoFrame fill height={520} caption="Homeport’s original booking CSS and theme · first two steps with demonstration fares and cabin photos.">
    <div className={`${original.homeport} ${original.light}`}>
      <div className="BookFlow">
        <header className="BookFlow__Header"><button className="BookFlow__HeaderBack" type="button" disabled={page === 0} onClick={() => navigate(0)}>← Back</button><div className="BookFlow__Brand">Homeport<span> Travel</span></div><div className="BookFlow__MobileProgress" aria-label={`Step ${page + 1} of 5`}><div><span style={{ width: `${(page + 1) / 5 * 100}%` }}/></div></div></header>
        <div className="BookFlow__Main"><section className="BookFlow__Panel">
          <h1 ref={heading} tabIndex={-1}>{page === 0 ? "Cabin guests" : "Select your cabin style"}</h1>
          <motion.div key={page} initial={reduced ? false : { x: 32, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : .2 }}>
            {page === 0 ? <div className="BookFlow__Wide">
              {(["adults", "children", "infants"] as const).map((key, index) => <div className="BookFlow__CounterRow" key={key}><div><strong>{["Adults", "Children", "Infants"][index]}</strong><span>{["Age 13+", "Ages 12 and under", "Under 1 year old"][index]}</span></div><div><button className="BookFlow__CounterButton Subtract" type="button" aria-label={`Decrease ${key}`} disabled={guests[key] <= (key === "adults" ? 1 : 0)} onClick={() => setGuests(v => ({ ...v, [key]: v[key] - 1 }))}>−</button><strong aria-label={`${key} count`}>{guests[key]}</strong><button className="BookFlow__CounterButton Add" type="button" aria-label={`Increase ${key}`} onClick={() => setGuests(v => ({ ...v, [key]: v[key] + 1 }))}>+</button></div></div>)}
              <div className="BookFlow__Divider"/>
              <label className="BookFlow__Field" htmlFor={`${id}-state`}><span>State of residence</span><select id={`${id}-state`} value={residence} onChange={e => setResidence(e.target.value)}>{["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Illinois", "New York", "Texas"].map(state => <option key={state}>{state}</option>)}</select></label>
            </div> : <div className="BookFlow__CabinList">{cabins.map(option => <article key={option.id} className={`BookFlow__CabinCard ${cabin === option.id ? "BookFlow__CabinCard--selected" : ""} ${!option.price ? "BookFlow__CabinCard--disabled" : ""}`}><div className="BookFlow__CabinImage"><img src={`/portfolio/studies/homeport/rccl_${option.id}.webp`} alt={`${option.name} demonstration cabin`} width={210} height={174}/></div><div className="BookFlow__CabinBody"><div><h2>{option.name}</h2><p>{option.description}</p></div><div className="BookFlow__CabinRate">{option.price ? <><span>from</span><strong>${option.price} / pp</strong><small>+ taxes & port fees</small><button type="button" aria-pressed={cabin === option.id} onClick={() => setCabin(option.id)}>{cabin === option.id ? "Selected" : "Select"}<span className="sr-only"> {option.name}</span></button></> : <span>No cabins available</span>}</div></div></article>)}</div>}
          </motion.div>
          <footer className="BookFlow__Footer">{page === 0 ? <button className="BookFlow__PrimaryBtn" type="button" onClick={() => navigate(1)}>Save</button> : <p className="study-status" role="status">{cabins.find(item => item.id === cabin)?.name} · {guests.adults + guests.children + guests.infants} guests · End of component preview</p>}</footer>
        </section></div>
      </div>
    </div>
  </DemoFrame>;
}
