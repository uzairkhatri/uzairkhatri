"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import styles from "./ArchitectureSculpture.module.css";

const layers = [
  { name: "Infrastructure", detail: "Resilient execution, observability and recovery.", color: "#81939c" },
  { name: "Data", detail: "Trusted records, access boundaries and evidence.", color: "#a9b9b8" },
  { name: "Workflows", detail: "Predictable operations and explicit handoffs.", color: "#d0b58b" },
  { name: "Intelligence", detail: "AI where ambiguity demands it, rules where it does not.", color: "#efc783" },
  { name: "Governance", detail: "Independent authorization, human oversight and cost limits.", color: "#f5dda9" },
] as const;

export default function ArchitectureSculpture() {
  const [active, setActive] = useState(3);
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    e.currentTarget.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + "deg");
    e.currentTarget.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(2) + "deg");
  }
  return (
    <figure className={styles.figure} aria-label="Interactive architecture sculpture">
      <div className={styles.instrument}><span>FIG. 01</span><span>THE SYSTEM / EXPLODED VIEW</span></div>
      <div className={styles.stage} onPointerMove={move} onPointerLeave={e => {
        e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry");
      }}>
        <div className={styles.orbit} aria-hidden="true"/>
        <svg className={styles.art} viewBox="0 0 480 410" role="img" aria-label="Five separated architectural layers forming a single system">
          <defs>
            <linearGradient id="studio-metal" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#303b43"/><stop offset=".45" stopColor="#151b21"/><stop offset="1" stopColor="#665139"/></linearGradient>
            <linearGradient id="studio-glass" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#c9d5d9" stopOpacity=".19"/><stop offset=".5" stopColor="#35434b" stopOpacity=".86"/><stop offset="1" stopColor="#c69c59" stopOpacity=".21"/></linearGradient>
            <linearGradient id="studio-bronze" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#d6af72"/><stop offset=".32" stopColor="#4a3827"/><stop offset="1" stopColor="#171c20"/></linearGradient>
          </defs>
          <g fill="none" stroke="#a8b1b4" opacity=".22" strokeWidth=".8">
            <path d="M58 326 240 407 422 326 240 245Z M100 326 240 388 380 326 240 264Z"/>
            <path strokeDasharray="3 6" d="M100 89V328M380 89V328M240 18V400M64 170H416"/>
            <circle cx="240" cy="326" r="3"/>
          </g>
          {layers.map((layer,i) => (
            <g key={layer.name} transform={"translate(0 "+(263-i*57)+")"}>
              <g className={styles.layer} data-active={active===i} style={{"--layer-shift": (i-2)*7+"px"} as CSSProperties}>
                <path d="M90 30 240 96 390 30V44L240 111 90 44Z" fill="url(#studio-bronze)" stroke={layer.color} strokeOpacity=".65" strokeWidth=".8"/>
                <path d="M90 30 240 -36 390 30 240 96Z" fill={i===1||i===3?"url(#studio-glass)":"url(#studio-metal)"} stroke={layer.color} strokeWidth={active===i?2:1}/>
                <path d="M111 30 240 -26 369 30 240 86Z" fill="none" stroke={layer.color} strokeOpacity=".55" strokeWidth=".9"/>
                {i===0 ? <g stroke={layer.color} fill="none" strokeWidth="1.1"><path d="M140 30 190 8 240 30 190 52Z M240 30 290 8 340 30 290 52Z M190 52 240 30 290 52 240 74Z"/><path d="M190 8 190 52 M290 8 290 52"/></g>
                 : i===1 ? <g stroke={layer.color} fill="none"><path d="M142 30 240 -13 338 30 240 73Z M166 30 240 -2 314 30 240 62Z M194 30 240 10 286 30 240 50Z"/><path d="M240 -13V73 M142 30H338" strokeDasharray="3 3"/></g>
                 : i===2 ? <g stroke={layer.color} fill="none" strokeWidth="1.4"><path d="M144 30 196 7 240 26 285 7 338 30 M196 7 196 50 240 69 285 50 285 7"/>{[[144,30],[196,7],[240,26],[285,7],[338,30],[196,50],[240,69],[285,50]].map(([x,y],j)=><circle key={j} cx={x} cy={y} r="3.5" fill="#151b21"/>)}</g>
                 : i===3 ? <g stroke={layer.color} strokeWidth="1.4" fill="none"><path d="M184 30 240 5 296 30 240 55Z M150 30 240 30 330 30 M240 -10V70 M196 10 284 50 M284 10 196 50"/><path d="M209 30 240 16 271 30 240 44Z" fill="#e1b66e" fillOpacity=".35"/><circle cx="240" cy="30" r="4" fill="#f5dda9"/></g>
                 : <g stroke={layer.color} fill="none" strokeWidth="1.5"><path d="M176 30 240 2 304 30 240 58Z M203 30 240 14 277 30 240 46Z"/><path d="m224 30 13 6 20-15"/></g>}
                <circle cx="390" cy="30" r="2.6" fill={layer.color}/>
                {active===i && <path d="M390 30H425" stroke={layer.color} strokeDasharray="2 3"/>}
              </g>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className={styles.caption}>
        <div className={styles.tabs} role="group" aria-label="Explore system layers">
          {layers.map((layer,i)=><button key={layer.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{layer.name}</button>)}
        </div>
        <div className={styles.detail} aria-live="polite"><span>0{active+1} / {layers[active].name}</span><p>{layers[active].detail}</p></div>
      </figcaption>
    </figure>
  );
}
