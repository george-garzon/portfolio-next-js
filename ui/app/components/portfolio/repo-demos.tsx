"use client";
import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DemoFrame } from "./demo-frame";
import { CruiseTicket } from "./studies/cruise-ticket";
import { DocsCopyButton } from "./studies/docs-copy-button";
import { dailyBars } from "./studies/health-geometry.mjs";

function BlurReveal() {
  const [run, setRun] = useState(0);
  const reduced = useReducedMotion();
  return <DemoFrame caption="A browser adaptation of Wedding Services’ GSAP word reveal." controls={<button className="pf-button" onClick={() => setRun(v => v + 1)}>Replay reveal</button>}><h2 key={run} className="study-blur">{"Extraordinary moments. Effortlessly yours.".split(" ").map((word, i) => <motion.span key={i} initial={reduced ? false : { opacity: 0, filter: "blur(14px)", y: "18%" }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : i * .09, ease: [.22,1,.36,1] }}>{word} </motion.span>)}</h2></DemoFrame>;
}
function smooth(pts: { x: number; y: number }[]) {
  const t = .16; let d = `M${pts[0].x},${pts[0].y}`;
  for (let i=0;i<pts.length-1;i++) { const p0=pts[i-1]??pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]??p2; d+=` C${p1.x+(p2.x-p0.x)*t},${p1.y+(p2.y-p0.y)*t} ${p2.x-(p3.x-p1.x)*t},${p2.y-(p3.y-p1.y)*t} ${p2.x},${p2.y}`; }
  return d;
}
function PriceHistory() {
  const [drop,setDrop]=useState(true); const id=useId().replace(/:/g,"");
  const values=drop?[2216,2210,2180,2190,2050,2010,1920,1833]:[2216,2190,2230,2240,2210,2250,2290,2310];
  const min=Math.min(...values),max=Math.max(...values); const pts=values.map((v,i)=>({x:8+i/7*484,y:8+(1-(v-min)/(max-min))*144}));const line=smooth(pts),last=pts[7];
  return <DemoFrame caption="Illustrative prices. The preview ports the Expo SVG geometry to browser SVG." controls={<button className="pf-button" onClick={()=>setDrop(v=>!v)}>Switch price scenario</button>}><div className="study-chart"><div><strong>Price history</strong><span>8 checks</span></div><svg viewBox="0 0 500 170" role="img" aria-label={`Sample price history ending at $${values[7]}`}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2196f3" stopOpacity=".28"/><stop offset="1" stopColor="#2196f3" stopOpacity="0"/></linearGradient></defs><path d={`${line} L492,170 L8,170 Z`} fill={`url(#${id})`}/><line x1="0" x2="500" y1={8+(1-(2216-min)/(max-min))*144} y2={8+(1-(2216-min)/(max-min))*144} stroke="currentColor" opacity=".25" strokeDasharray="4 4"/><path d={line} fill="none" stroke="#2196f3" strokeWidth="3"/><circle cx={last.x} cy={last.y} r="9" fill="#2196f3" opacity=".18"/><circle cx={last.x} cy={last.y} r="4.5" fill="#2196f3" stroke="white" strokeWidth="2"/></svg><p>Booked price $2,216 · Latest ${values[7].toLocaleString("en-US")}</p></div></DemoFrame>;
}
function CrawlHealth() {
  const [degraded,setDegraded]=useState(false);
  const days=Array.from({length:7},(_,i)=>({day:`Day ${i+1}`,success:degraded&&i>3?7+i:28+i*3,failed:degraded&&i>3?12+i:i%3}));
  const plot=dailyBars(days,["success","failed"],120);
  return <DemoFrame caption="Synthetic crawl counts; no connection to the operational dashboard." controls={<button className="pf-button" onClick={()=>setDegraded(v=>!v)}>Toggle degraded service</button>}><div className="study-health"><div><strong>Crawl health</strong><span className={`study-status ${degraded?"warn":"ok"}`}>{degraded?"! At risk":"✓ Healthy"}</span></div><svg viewBox="0 0 400 150" role="img" aria-label={`Seven sample days; chart maximum ${plot.max}`}><text x="0" y="14">{plot.max}</text>{plot.bars.map((bar:{day:string;segments:{key:string;y:number;height:number}[]},i:number)=><g key={bar.day}>{bar.segments.map(segment=><rect key={segment.key} x={35+i*51} y={segment.y+8} width="32" height={segment.height} rx="3" fill={segment.key==="success"?"#35a77b":"#d98345"}/>)}<text x={42+i*51} y="145">{i+1}</text></g>)}</svg><p><span>● Successful</span> <span>● Failed</span></p></div></DemoFrame>;
}
function SlidingTabs() {
  const labels=["Overview","Itinerary","Cabins","Details"];const [active,setActive]=useState(0);const root=useRef<HTMLDivElement>(null);const id=useId();
  return <DemoFrame caption="A standalone adaptation of Homeport’s measured sliding tab indicator."><div className="study-tabs" ref={root}><div role="tablist" aria-label="Cruise sections">{labels.map((label,i)=><button key={label} role="tab" aria-selected={active===i} aria-controls={`${id}-panel`} id={`${id}-tab-${i}`} tabIndex={active===i?0:-1} onClick={()=>setActive(i)} onKeyDown={e=>{if(["ArrowRight","ArrowLeft","Home","End"].includes(e.key)){e.preventDefault();const next=e.key==="Home"?0:e.key==="End"?3:(active+(e.key==="ArrowRight"?1:3))%4;setActive(next);root.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();}}}>{label}{active===i&&<motion.span layoutId={`tabs-${id}`} transition={{type:"spring",stiffness:400,damping:30}}/>}</button>)}</div><p role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>{["A single view of the trip, from dates to destinations.","Every stop, arrival, and day at sea.","A place to compare cabin options.","The details that make the trip yours."][active]}</p></div></DemoFrame>;
}
export default function RepoDemo({ slug }: { slug: string }) {
  return <div className="pf-study">{slug==="cruise-boarding-pass"?<DemoFrame fill caption="The actual Megaship ticket component, with its local SVG artwork."><div className="study-ticket"><CruiseTicket/></div></DemoFrame>:slug==="blurred-text-reveal"?<BlurReveal/>:slug==="price-history-chart"?<PriceHistory/>:slug==="crawl-health-bars"?<CrawlHealth/>:slug==="copy-for-ai"?<DemoFrame caption="The actual Labs copy component; this example uses static sample text."><div className="study-copy"><code>GET /labs/v1/sailings</code><p>A small, contextual block of documentation to carry into a coding conversation.</p><DocsCopyButton text={'GET /labs/v1/sailings\nReturns cruise sailings. This is sample documentation, not a live API request.'}/></div></DemoFrame>:<SlidingTabs/>}</div>;
}
