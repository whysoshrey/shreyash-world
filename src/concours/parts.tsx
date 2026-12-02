import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, animate } from "framer-motion";
import { asset, TIMELINE, PAIRS, HOTSPOTS, ROOMS, SIGNAGE, ROLLOUT, BUDGET, WATCHES, MARGINS, FAQ, SHEETS, FILM_ID } from "./data";

const EASE = [0.2, 0.7, 0.1, 1] as const;

/* ---------------- primitives ---------------- */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.1, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}
export function Chapter({ n, label, title, children, dark = false }: { n: string; label: string; title: React.ReactNode; children?: React.ReactNode; dark?: boolean }) {
  return (
    <Reveal className="mb-12 md:mb-16 grid md:grid-cols-12 gap-6 items-end">
      <div className="md:col-span-2">
        <div className="serif text-5xl md:text-6xl" style={{ color: dark ? "var(--gold)" : "var(--red)" }}>{n}</div>
        <div className="label mt-2" style={dark ? { color: "var(--gold)" } : undefined}>{label}</div>
      </div>
      <div className="md:col-span-10">
        <h2 className="serif text-[34px] leading-[1.08] md:text-[54px] max-w-4xl">{title}</h2>
        {children ? <div className="lede mt-5 max-w-3xl">{children}</div> : null}
      </div>
    </Reveal>
  );
}
export function Figure({ src, alt, caption, className = "", ratio }: { src: string; alt: string; caption?: string; className?: string; ratio?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden bg-[var(--paper2)]" style={ratio ? { aspectRatio: ratio } : undefined}>
        <motion.img loading="lazy" src={asset(src)} alt={alt} className="w-full h-full object-cover" initial={{ scale: 1.04 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: EASE }} />
      </div>
      {caption ? <figcaption className="cap mt-3">{caption}</figcaption> : null}
    </figure>
  );
}
function useCount(target: number, run: boolean, dur = 1.6) {
  const [v, setV] = useState(0);
  useEffect(() => { if (!run) return; const c = animate(0, target, { duration: dur, ease: EASE, onUpdate: (x) => setV(x) }); return () => c.stop(); }, [run, target, dur]);
  return v;
}
export function Counter({ n, suffix = "", className = "" }: { n: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null); const [run, setRun] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.6 }); io.observe(el); return () => io.disconnect(); }, []);
  const v = useCount(n, run);
  return <span ref={ref} className={className}>{Math.round(v)}{suffix}</span>;
}

/* ---------------- I · heritage timeline, to scale ---------------- */
export function HeritageTimeline() {
  const [sel, setSel] = useState(3);
  const y0 = 1895, y1 = 2030, pos = (y: number) => ((y - y0) / (y1 - y0)) * 100;
  const e = TIMELINE[sel];
  const lane = (s: string) => (s === "cartier" ? -1 : s === "maybach" ? 1 : 0);
  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-1 mono text-[10px] text-[var(--sub)] mb-4">
        <span>Above the line · Cartier</span><span>Below · Maybach</span><span style={{ color: "var(--red)" }}>On the line · both houses</span>
      </div>
      <div className="relative h-[180px] select-none" role="listbox" aria-label="Heritage timeline, drawn to scale from 1895 to 2030">
        <div className="absolute left-0 right-0 top-1/2 border-t hair" />
        {[1900, 1925, 1950, 1975, 2000, 2025].map((y) => (
          <div key={y} className="absolute top-1/2" style={{ left: `${pos(y)}%` }}>
            <div className="h-3 border-l hair -translate-y-1.5" />
            <div className="mono text-[10px] mt-2 -translate-x-1/2 text-[var(--sub)]">{y}</div>
          </div>
        ))}
        {TIMELINE.map((ev, i) => {
          const l = lane(ev.side), active = i === sel, dy = l * 46 + (l !== 0 && i % 2 ? l * 18 : 0);
          return (
            <button key={ev.y + ev.title} role="option" aria-selected={active} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)}
              className="absolute -translate-x-1/2 group" style={{ left: `${pos(ev.y)}%`, top: `calc(50% + ${dy}px)`, transform: `translate(-50%, -50%)` }} aria-label={`${ev.y}: ${ev.title}`}>
              <span className="block rounded-full transition-all duration-500" style={{ width: active ? 14 : ev.key ? 10 : 7, height: active ? 14 : ev.key ? 10 : 7, background: ev.side === "both" ? "var(--red)" : active ? "var(--ink)" : "transparent", border: `1px solid ${ev.side === "both" ? "var(--red)" : "var(--ink)"}` }} />
              {l !== 0 && <span className="absolute left-1/2 border-l hair" style={{ height: Math.abs(dy) - 6, top: l < 0 ? "100%" : undefined, bottom: l > 0 ? "100%" : undefined }} />}
              <span className={`absolute left-1/2 -translate-x-1/2 mono text-[10px] whitespace-nowrap transition-opacity duration-500 ${active ? "opacity-100" : ev.key ? "opacity-0 md:opacity-100" : "opacity-0 group-hover:opacity-100"}`} style={{ top: l > 0 ? 18 : undefined, bottom: l <= 0 ? 18 : undefined, color: ev.side === "both" ? "var(--red)" : "var(--ink)" }}>{ev.y}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-10 grid md:grid-cols-12 gap-8 min-h-[260px]">
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="md:col-span-7" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.6, ease: EASE }}>
            <div className="flex items-baseline gap-6">
              <div className="serif text-[88px] md:text-[120px] leading-none" style={{ color: e.side === "both" ? "var(--red)" : "var(--ink)" }}>{e.y}</div>
              <div className="label" style={{ color: "var(--sub)" }}>{e.side === "both" ? "Both houses" : e.side === "cartier" ? "Cartier" : "Maybach"}</div>
            </div>
            <h3 className="serif text-3xl mt-2">{e.title}</h3>
            <p className="body mt-3 max-w-xl">{e.text}</p>
            <p className="cap mt-3">Source: {e.src}</p>
          </motion.div>
        </AnimatePresence>
        <div className="md:col-span-5">
          <AnimatePresence mode="wait">
            {e.img ? (
              <motion.figure key={e.img} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                <img src={asset(e.img)} alt={e.title} className="w-full object-cover max-h-[300px]" />
                <figcaption className="cap mt-2">{e.y === 2003 ? "Team Maybach at St. Moritz, 2003. DaimlerChrysler archive." : "Cartier Roadster, steel. Time+Tide."}</figcaption>
              </motion.figure>
            ) : (
              <motion.div key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-end">
                <p className="cap max-w-xs">Drawn to scale. The history falls into two pairs about a century apart: 1907 and 1909, then 2002 and 2003. Select a date.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------------- II · the same curve ---------------- */
const TENSION = { A: 0.22, B: 0.36, C: 0.62 } as const;
export function CurveMorph() {
  const [t, setT] = useState(0);
  const [k, setK] = useState<keyof typeof TENSION>("B");
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const ten = TENSION[k];
  // local curve: from (0,-1) to (0,1), bulging +x by tension
  const local = [[0, -1], [ten * 2.2, -0.5], [ten * 2.2, 0.5], [0, 1]];
  const ox = lerp(268, 788), oy = lerp(210, 232), sc = lerp(118, 132), rot = lerp(0, -Math.PI / 2 + 0.12);
  const P = local.map(([x, y]) => [ox + sc * (x * Math.cos(rot) - y * Math.sin(rot)), oy + sc * (x * Math.sin(rot) + y * Math.cos(rot))]);
  const d = `M${P[0][0]} ${P[0][1]} C${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`;
  const ton = (cx: number, cy: number, a: number, b: number) => `M${cx - a} ${cy - b} Q${cx} ${cy - b * 1.1} ${cx + a} ${cy - b} C${cx + a * 1.36} ${cy - b * .5} ${cx + a * 1.36} ${cy + b * .5} ${cx + a} ${cy + b} Q${cx} ${cy + b * 1.1} ${cx - a} ${cy + b} C${cx - a * 1.36} ${cy + b * .5} ${cx - a * 1.36} ${cy - b * .5} ${cx - a} ${cy - b} Z`;
  return (
    <div>
      <svg viewBox="0 0 1000 400" className="w-full" role="img" aria-label="A curve moving from the flank of a watch case to the rear haunch of a roadster">
        <g opacity={1 - t * 0.6} stroke="var(--ink)" fill="none">
          <path d={ton(190, 210, 78, 118)} strokeWidth="2" />
          <path d={ton(190, 210, 64, 98)} strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={190 + Math.sin(a) * 56} y1={210 - Math.cos(a) * 82} x2={190 + Math.sin(a) * 46} y2={210 - Math.cos(a) * 68} strokeWidth={i % 3 ? 1 : 2} />; })}
          <path d="M162 330 L166 380 M218 330 L214 380 M162 90 L166 40 M218 90 L214 40" strokeWidth="1.4" />
        </g>
        <g opacity={0.4 + t * 0.6} stroke="var(--ink)" fill="none" strokeWidth="2">
          <path d="M440 296 C442 262 470 250 530 246 C650 238 720 236 760 234 L820 176 L842 176 L836 232 C870 230 880 216 900 214 C930 212 950 222 968 238 C990 256 992 278 984 296 Z" />
          <circle cx="560" cy="300" r="36" /><circle cx="888" cy="300" r="36" />
          <line x1="420" y1="338" x2="1000" y2="338" stroke="var(--rule)" strokeWidth="1" />
        </g>
        <path d={d} stroke="var(--red)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <text x="190" y="392" textAnchor="middle" className="mono" fill="var(--sub)" fontSize="11" letterSpacing="2">ON THE WRIST</text>
        <text x="710" y="392" textAnchor="middle" className="mono" fill="var(--sub)" fontSize="11" letterSpacing="2">ON THE ROAD</text>
      </svg>
      <div className="mt-6 grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6">
          <label className="mono text-[var(--sub)]" htmlFor="curve">Move the curve from the case to the car</label>
          <input id="curve" type="range" min={0} max={1} step={0.005} value={t} onChange={(e) => setT(+e.target.value)} className="mt-4" />
          <div className="flex justify-between cap mt-2"><span>Case flank</span><span>Rear haunch, rotated 90°</span></div>
        </div>
        <div className="md:col-span-6">
          <div className="mono text-[var(--sub)]">Flank tension</div>
          <div className="flex gap-6 mt-3" role="tablist">
            {(["A", "B", "C"] as const).map((x) => (
              <button key={x} role="tab" aria-selected={k === x} className="tab" onClick={() => setK(x)}>{x} {x === "A" ? "· tight" : x === "B" ? "· chosen" : "· loose"}</button>
            ))}
          </div>
          <p className="cap mt-3">{k === "A" ? "Too tight: it reads sporty." : k === "B" ? "Chosen: calm and continuous, on the wrist and on the road." : "Too loose: it reads soft."}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- III · four pairs ---------------- */
export function PairViewer() {
  const [i, setI] = useState(0); const p = PAIRS[i];
  return (
    <div className="grid md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-4">
        <div className="flex flex-col gap-1" role="tablist" aria-label="Pairs">
          {PAIRS.map((x, j) => (
            <button key={x.id} role="tab" aria-selected={i === j} onClick={() => setI(j)} className={`text-left py-4 border-b hair transition-colors duration-500 ${i === j ? "" : "text-[var(--sub)] hover:text-[var(--ink)]"}`}>
              <span className="mono mr-4" style={{ color: i === j ? "var(--red)" : undefined }}>2{x.id.toUpperCase()}</span>
              <span className="serif text-2xl">{x.car} <span style={{ color: "var(--red)" }}>×</span> {x.watch}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={i} className="body mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>{p.note}</motion.p>
        </AnimatePresence>
        <p className="cap mt-6">From ideation sheet 02. Each pair is drawn face-on and cut in section. Sheets drawn in code for this case study, with AI assistance.</p>
      </div>
      <div className="md:col-span-8">
        <AnimatePresence mode="wait">
          <motion.img key={p.id} src={asset(`pair-${p.id}.webp`)} alt={`${p.car} and ${p.watch}, sketched in view and section`} className="w-full border hair" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }} />
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- IV · interior hotspots ---------------- */
export function Hotspots() {
  const [a, setA] = useState(0);
  return (
    <div className="grid md:grid-cols-12 gap-8">
      <div className="md:col-span-8 relative">
        <img src={asset("cradle-render.webp")} alt="Concept render of the dashboard with a watch held in a gold cradle" className="w-full" />
        {HOTSPOTS.map((h, i) => (
          <button key={h.t} onClick={() => setA(i)} onMouseEnter={() => setA(i)} aria-label={h.t} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className={`absolute inline-flex h-full w-full rounded-full ${i === a ? "animate-ping" : ""}`} style={{ background: "rgba(246,243,236,.45)" }} />
              <span className="relative inline-flex h-3 w-3 rounded-full border" style={{ background: i === a ? "var(--red)" : "var(--paper)", borderColor: "var(--paper)" }} />
            </span>
          </button>
        ))}
        <p className="cap mt-3">Concept render. Watch and cabin are stylised; the final piece would be a Roadster in the SL 680's interior.</p>
      </div>
      <div className="md:col-span-4">
        {HOTSPOTS.map((h, i) => (
          <button key={h.t} onClick={() => setA(i)} className="block w-full text-left border-b hair py-4">
            <div className="flex items-baseline gap-3"><span className="mono" style={{ color: i === a ? "var(--red)" : "var(--sub)" }}>0{i + 1}</span><span className="serif text-2xl">{h.t}</span></div>
            <AnimatePresence initial={false}>
              {i === a && <motion.p className="body mt-2" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>{h.d}</motion.p>}
            </AnimatePresence>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- V · road to wrist (drag) ---------------- */
function WatchGlyph({ s = 1 }: { s?: number }) {
  const a = 34 * s, b = 50 * s, cx = 60 * s, cy = 70 * s;
  const ton = (A: number, B: number) => `M${cx - A} ${cy - B} Q${cx} ${cy - B * 1.1} ${cx + A} ${cy - B} C${cx + A * 1.36} ${cy - B * .5} ${cx + A * 1.36} ${cy + B * .5} ${cx + A} ${cy + B} Q${cx} ${cy + B * 1.1} ${cx - A} ${cy + B} C${cx - A * 1.36} ${cy + B * .5} ${cx - A * 1.36} ${cy - B * .5} ${cx - A} ${cy - B} Z`;
  return (
    <svg width={120 * s} height={140 * s} viewBox={`0 0 ${120 * s} ${140 * s}`} aria-hidden>
      <path d={`M${cx - 22 * s} ${cy - b - 4} L${cx - 20 * s} 0 M${cx + 22 * s} ${cy - b - 4} L${cx + 20 * s} 0 M${cx - 22 * s} ${cy + b + 4} L${cx - 20 * s} ${140 * s} M${cx + 22 * s} ${cy + b + 4} L${cx + 20 * s} ${140 * s}`} stroke="#d9d1c4" strokeWidth="2" />
      <path d={ton(a, b)} fill="#f2eee6" stroke="#f2eee6" strokeWidth="2" />
      <path d={ton(a * .8, b * .8)} fill="#f6f3ec" stroke="#8e8981" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => { const t = (i / 12) * Math.PI * 2; return <line key={i} x1={cx + Math.sin(t) * a * .72} y1={cy - Math.cos(t) * b * .7} x2={cx + Math.sin(t) * a * .6} y2={cy - Math.cos(t) * b * .58} stroke="#1c1a17" strokeWidth={i % 3 ? 1 : 2} />; })}
      <line x1={cx} y1={cy} x2={cx - 6 * s} y2={cy - 26 * s} stroke="#1c1a17" strokeWidth="2.2" /><line x1={cx} y1={cy} x2={cx + 18 * s} y2={cy + 4 * s} stroke="#1c1a17" strokeWidth="1.6" />
      <path d={`M${cx + a * 1.36} ${cy - 6 * s} h8 l6 6 l-6 6 h-8`} fill="#d9d1c4" />
    </svg>
  );
}
export function RoadToWrist() {
  const box = useRef<HTMLDivElement>(null), wrist = useRef<HTMLDivElement>(null);
  const [worn, setWorn] = useState(false); const [key, setKey] = useState(0);
  const onEnd = (_: any, info: { point: { x: number; y: number } }) => {
    const r = wrist.current?.getBoundingClientRect(); if (!r) return;
    const { x, y } = info.point; const sx = window.scrollX, sy = window.scrollY;
    if (x - sx > r.left - 40 && x - sx < r.right + 40 && y - sy > r.top - 40 && y - sy < r.bottom + 40) setWorn(true); else setKey((k) => k + 1);
  };
  return (
    <div ref={box} className="relative h-[440px] md:h-[480px] select-none overflow-hidden">
      {/* dashboard */}
      <svg className="absolute left-0 top-0 h-full w-[58%]" viewBox="0 0 560 480" preserveAspectRatio="xMinYMid meet" aria-hidden>
        <path d="M0 150 C200 130 380 126 560 130" stroke="#f2eee6" strokeWidth="2" fill="none" />
        <path d="M0 360 C200 350 380 344 560 342" stroke="#f2eee6" strokeWidth="1.6" fill="none" />
        <path d="M14 172 C200 154 380 150 548 152" stroke="#8e8981" strokeWidth="1" strokeDasharray="8 7" fill="none" />
        {[[110, 250], [470, 244]].map(([x, y]) => (<g key={x}><ellipse cx={x} cy={y} rx="62" ry="70" stroke="#f2eee6" strokeWidth="2" fill="none" />{[-3, -2, -1, 0, 1, 2, 3].map((k) => <line key={k} x1={x - 46} y1={y + k * 16} x2={x + 46} y2={y + k * 16} stroke="#8e8981" strokeWidth="1.2" />)}</g>))}
        <g className={worn ? "glow" : ""} style={{ transition: "filter 1.2s" }}>
          <rect x="222" y="158" width="116" height="176" fill="#221e1a" stroke="#f2eee6" strokeWidth="2" />
          <path d="M236 170 C226 210 226 280 236 322 M324 170 C334 210 334 280 324 322" stroke="#b39a6b" strokeWidth="6" fill="none" />
          <rect x="230" y="338" width="100" height="6" fill={worn ? "#c44a5a" : "#5a2028"} style={{ transition: "fill 1.2s" }} />
        </g>
        <text x="280" y="410" textAnchor="middle" className="mono" fill="#8e8981" fontSize="11" letterSpacing="2">THE CRADLE</text>
      </svg>
      {/* wrist */}
      <div ref={wrist} className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[30%] h-[200px]">
        <svg viewBox="0 0 300 200" className="w-full h-full" aria-hidden>
          <path d="M0 40 C90 30 200 26 300 22" stroke="#f2eee6" strokeWidth="2" fill="none" />
          <path d="M0 170 C90 166 200 162 300 160" stroke="#f2eee6" strokeWidth="2" fill="none" />
          <path d="M250 24 C244 70 244 120 252 162" stroke="#8e8981" strokeWidth="1.2" fill="none" />
          {!worn && <ellipse cx="120" cy="98" rx="52" ry="62" stroke="#b39a6b" strokeDasharray="5 6" fill="none" />}
        </svg>
        <div className="mono text-center text-[#8e8981] mt-2">{worn ? "Worn" : "The wrist"}</div>
      </div>
      {/* the watch */}
      {!worn ? (
        <motion.div key={key} drag dragConstraints={box} dragElastic={0.12} dragMomentum={false} onDragEnd={onEnd}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }}
          whileDrag={{ scale: 1.08, cursor: "grabbing" }} className="absolute cursor-grab" style={{ left: "calc(29% - 42px)", top: "calc(50% - 50px)", touchAction: "none" }} aria-label="Watch: drag it from the cradle to the wrist">
          <WatchGlyph s={0.7} />
        </motion.div>
      ) : (
        <motion.div className="absolute" style={{ right: "calc(6% + 30% * .4 - 42px)", top: "calc(50% - 52px)" }} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
          <WatchGlyph s={0.7} />
        </motion.div>
      )}
      <div className="absolute left-0 bottom-0 right-0 flex flex-wrap items-center justify-between gap-4">
        <p className="cap max-w-md">{worn ? "The watch leaves with its owner. The empty cradle stays lit, so passengers know it is being worn." : "Drag the watch out of the dashboard and onto the wrist."}</p>
        <button className="cbtn light" onClick={() => { if (worn) { setWorn(false); setKey((k) => k + 1); } else setWorn(true); }}>{worn ? "Return to the cradle" : "Lift and wear"}</button>
      </div>
    </div>
  );
}

/* ---------------- VI · rotary dial: speedometer to watch dial ---------------- */
export function RotaryDial() {
  const [t, setT] = useState(0);
  const knob = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !knob.current) return;
    const r = knob.current.getBoundingClientRect(); const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
    const ang = ((a + 540) % 360) - 180; setT(Math.min(1, Math.max(0, (ang + 135) / 270)));
  };
  const C = 200, R = 150, N = 120;
  const shape = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= N; i++) {
      const th = (i / N) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
      const n = 4, A = R * 0.8, B = R * 1.04;
      const rt = 1 / Math.pow(Math.pow(Math.abs(c) / A, n) + Math.pow(Math.abs(s) / B, n), 1 / n);
      const bulge = 1 + 0.06 * Math.pow(Math.abs(c), 2);
      const r = R + (rt * bulge - R) * t;
      pts.push(`${(C + r * c).toFixed(1)},${(C + r * s).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [t]);
  const roman = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  const needle = -135 + 0.62 * 270;
  return (
    <div className="grid md:grid-cols-12 gap-8 items-center">
      <div className="md:col-span-7 flex justify-center">
        <svg viewBox="0 0 400 400" className="w-full max-w-[460px]" role="img" aria-label="A gauge that morphs into a watch dial as the knob turns">
          <polygon points={shape} fill="#1a1714" stroke="#f2eee6" strokeWidth="2" />
          <polygon points={shape} fill="none" stroke="#b39a6b" strokeWidth="1" transform={`translate(${C} ${C}) scale(.9) translate(${-C} ${-C})`} opacity={0.6} />
          {Array.from({ length: 33 }).map((_, k) => { const a = (-135 + (270 * k) / 32 - 90) * Math.PI / 180, big = k % 4 === 0; return <line key={k} x1={C + Math.cos(a) * 128} y1={C + Math.sin(a) * 128} x2={C + Math.cos(a) * (big ? 108 : 118)} y2={C + Math.sin(a) * (big ? 108 : 118)} stroke="#f2eee6" strokeWidth={big ? 2.2 : 1} opacity={1 - t} />; })}
          {Array.from({ length: 9 }).map((_, k) => { const a = (-135 + (270 * k) / 8 - 90) * Math.PI / 180; return <text key={k} x={C + Math.cos(a) * 88} y={C + Math.sin(a) * 88 + 4} textAnchor="middle" fontSize="12" fill="#f2eee6" opacity={1 - t} style={{ fontFamily: "DM Mono" }}>{k * 20}</text>; })}
          {Array.from({ length: 60 }).map((_, k) => { const a = (k / 60) * Math.PI * 2; return <line key={k} x1={C + Math.sin(a) * 118 * .86} y1={C - Math.cos(a) * 150 * .86} x2={C + Math.sin(a) * 118 * (k % 5 ? .82 : .78)} y2={C - Math.cos(a) * 150 * (k % 5 ? .82 : .78)} stroke="#f2eee6" strokeWidth={k % 5 ? .7 : 1.4} opacity={t} />; })}
          {roman.map((r, k) => { const a = (k / 12) * Math.PI * 2; return <text key={r} x={C + Math.sin(a) * 118 * .64} y={C - Math.cos(a) * 150 * .64 + 6} textAnchor="middle" fontSize={k % 3 ? 15 : 19} fill="#f2eee6" opacity={t} style={{ fontFamily: "Cormorant Garamond" }}>{r}</text>; })}
          <g transform={`rotate(${needle + (300 - needle) * t} ${C} ${C})`}><line x1={C} y1={C + 14} x2={C} y2={C - 112 + 40 * t} stroke={t > 0.5 ? "#f2eee6" : "#c44a5a"} strokeWidth={3 - t} /></g>
          <g transform={`rotate(${needle * (1 - t) + 62 * t} ${C} ${C})`} opacity={t}><line x1={C} y1={C + 10} x2={C} y2={C - 100} stroke="#f2eee6" strokeWidth="1.6" /></g>
          <circle cx={C} cy={C} r="6" fill="#b39a6b" />
          <text x={C} y={C + 60} textAnchor="middle" fontSize="10" letterSpacing="3" fill="#8e8981" style={{ fontFamily: "DM Mono" }}>{t < 0.5 ? "KM/H" : "AUTOMATIQUE"}</text>
        </svg>
      </div>
      <div className="md:col-span-5">
        <div className="flex items-center gap-8">
          <div ref={knob} role="slider" tabIndex={0} aria-label="Rotary knob" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(t * 100)}
            onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture(e.pointerId); }} onPointerUp={() => (drag.current = false)} onPointerMove={onMove}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowUp") setT((v) => Math.min(1, v + 0.05)); if (e.key === "ArrowLeft" || e.key === "ArrowDown") setT((v) => Math.max(0, v - 0.05)); }}
            className="relative h-28 w-28 rounded-full cursor-grab shrink-0" style={{ background: "radial-gradient(circle at 35% 30%, #e9dcc0, #b39a6b 45%, #6d5a39)", boxShadow: "inset 0 0 0 1px rgba(0,0,0,.25), 0 12px 30px rgba(0,0,0,.45)", touchAction: "none" }}>
            {Array.from({ length: 36 }).map((_, k) => <span key={k} className="absolute left-1/2 top-0 h-full" style={{ transform: `translateX(-50%) rotate(${k * 10}deg)` }}><span className="block w-px h-2.5 bg-black/30" /></span>)}
            <span className="absolute left-1/2 top-1/2 h-1/2 origin-top" style={{ transform: `translate(-50%, 0) rotate(${180 + (-135 + 270 * t)}deg)` }}><span className="block w-[3px] h-8 bg-[#1c1a17] rounded" /></span>
          </div>
          <div>
            <div className="mono text-[#8e8981]">Room III · the rotary console</div>
            <div className="serif text-3xl mt-2">{t < 0.5 ? "A gauge on the road" : "A dial on the wrist"}</div>
          </div>
        </div>
        <input aria-label="Turn the dial" type="range" min={0} max={1} step={0.005} value={t} onChange={(e) => setT(+e.target.value)} className="mt-10" />
        <p className="body mt-6">Turn the brass knob. The speedometer's arc becomes the Roadster's dial track, and its numerals become Roman hours. The exhibit has the same control in room III, wired to a screen.</p>
      </div>
    </div>
  );
}

/* ---------------- VII · convoy map, scroll-driven ---------------- */
export function ConvoyMap() {
  const ref = useRef<HTMLDivElement>(null), path = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const [p, setP] = useState(0); const [pt, setPt] = useState<{ x: number; y: number }[]>([]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(Math.min(1, Math.max(0, v))));
  useEffect(() => {
    const el = path.current; if (!el) return; const L = el.getTotalLength();
    setPt([0, 0.025, 0.05, 0.075].map((o) => { const q = el.getPointAtLength(Math.max(0, p - o) * L); return { x: q.x, y: q.y }; }));
  }, [p]);
  const avs = [70, 190, 310, 430, 550, 670, 800], names = ["11th", "10th", "9th", "8th", "7th", "6th", "5th"];
  const stage = p < 0.08 ? 0 : p < 0.62 ? 1 : p < 0.96 ? 2 : 3;
  const copy = [
    ["Fifth Avenue, dusk", "Press and invited clients arrive in chauffeured S 680s outside the Cartier Mansion at 653 Fifth Avenue."],
    ["Crosstown", "A short procession of Maybachs heads west, filmed from proposed camera positions along the way."],
    ["Mercedes-Benz Manhattan", "At 770 11th Avenue, between 53rd and 54th Streets, the Concours Car joins the convoy and takes the last place."],
    ["The exhibit door", "The convoy ends at the exhibit on the West Side. The Concours Car is unveiled at the door."],
  ];
  return (
    <div ref={ref} className="grid md:grid-cols-12 gap-8 min-h-[120vh] md:min-h-[150vh]">
      <div className="md:col-span-7 md:sticky md:top-24 h-fit">
        <svg viewBox="0 0 860 420" className="w-full" role="img" aria-label="Schematic map of the convoy route across Midtown Manhattan">
          <rect x="0" y="0" width="34" height="420" fill="url(#river)" />
          <defs><pattern id="river" width="8" height="8" patternUnits="userSpaceOnUse"><line x1="0" y1="4" x2="8" y2="4" stroke="var(--rule)" strokeWidth="1" /></pattern></defs>
          {avs.map((x, i) => <g key={x}><line x1={x} y1="20" x2={x} y2="380" stroke="var(--rule)" /><text x={x} y="404" textAnchor="middle" fontSize="10" fill="var(--sub)" style={{ fontFamily: "DM Mono", letterSpacing: 2 }}>{names[i].toUpperCase()} AV</text></g>)}
          {[70, 130, 190, 250, 310].map((y) => <line key={y} x1="40" y1={y} x2="840" y2={y} stroke="var(--rule)" strokeOpacity=".55" />)}
          <text x="840" y="214" textAnchor="end" fontSize="10" fill="var(--sub)" style={{ fontFamily: "DM Mono", letterSpacing: 2 }}>W 52 ST</text>
          <text x="18" y="230" fontSize="9" fill="var(--sub)" style={{ fontFamily: "DM Mono" }} transform="rotate(-90 18 230)">HUDSON</text>
          <path d="M800 190 L560 190 C430 190 300 130 70 130 C40 130 40 250 70 300" stroke="var(--rule)" strokeWidth="3" fill="none" />
          <path ref={path} d="M800 190 L560 190 C430 190 300 130 70 130 C40 130 40 250 70 300" stroke="var(--red)" strokeWidth="3" fill="none" strokeDasharray="1600" strokeDashoffset={1600 - 1600 * p} />
          {[[800, 190, 0.02, "Cartier Mansion"], [70, 130, 0.64, "Mercedes-Benz Manhattan"], [70, 300, 0.97, "The exhibit, site to be chosen"]].map(([x, y, th, n], i) => (
            <g key={i}><circle cx={x as number} cy={y as number} r="9" fill={p >= (th as number) ? (i === 2 ? "var(--red)" : "var(--ink)") : "var(--paper)"} stroke={i === 2 ? "var(--red)" : "var(--ink)"} strokeWidth="1.5" style={{ transition: "fill .6s" }} />
              <text x={(x as number) + (i === 0 ? -14 : 18)} y={(y as number) - 16} textAnchor={i === 0 ? "end" : "start"} fontSize="18" fill={i === 2 ? "var(--red)" : "var(--ink)"} style={{ fontFamily: "Cormorant Garamond" }}>{n}</text></g>
          ))}
          {pt.map((q, i) => <rect key={i} x={q.x - 9} y={q.y - 4} width="18" height="8" rx="3" fill={i === 3 ? "var(--red)" : "var(--ink)"} opacity={p > 0.01 ? 1 : 0} />)}
        </svg>
        <p className="cap mt-3">Schematic, not to scale. Scroll to drive the convoy. Cartier: Fifth Avenue at 52nd Street; Mercedes-Benz Manhattan: 11th Avenue between 53rd and 54th Streets (Mercedes-Benz Group).</p>
      </div>
      <div className="md:col-span-5 flex flex-col justify-center">
        {copy.map(([h, b], i) => (
          <div key={h} className="py-8 border-b hair transition-opacity duration-700 md:[opacity:var(--o)]" style={{ ["--o" as string]: stage === i ? 1 : 0.28 }}>
            <div className="mono" style={{ color: stage === i ? "var(--red)" : "var(--sub)" }}>0{i + 1}</div>
            <h3 className="serif text-3xl mt-2">{h}</h3>
            <p className="body mt-2">{b}</p>
          </div>
        ))}
        <p className="cap mt-6">Permits: an NYPD parade permit for the procession, applied for at least 10 days ahead; a free NYC film permit, which includes police assistance.</p>
      </div>
    </div>
  );
}

/* ---------------- VIII · floor plan ---------------- */
export function FloorPlan() {
  const [r, setR] = useState(0); const [walking, setWalking] = useState(false); const [mins, setMins] = useState(0);
  useEffect(() => {
    if (!walking) return; let m = 0, room = 0; setR(0); setMins(0);
    const id = setInterval(() => { m += 1; setMins(m); let acc = 0; for (let i = 0; i < ROOMS.length; i++) { acc += ROOMS[i].min; if (m < acc) { room = i; break; } room = i; } setR(room); if (m >= 20) { clearInterval(id); setWalking(false); } }, 420);
    return () => clearInterval(id);
  }, [walking]);
  const W = 1000, rw = W / 5, room = ROOMS[r];
  return (
    <div>
      <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0"><svg viewBox={`0 0 ${W} 260`} className="w-full min-w-[720px]" role="tablist" aria-label="Exhibit plan">
        <rect x="2" y="2" width={W - 4} height="40" fill="url(#boh)" stroke="var(--ink)" strokeWidth="3" />
        <defs><pattern id="boh" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--rule)" /></pattern></defs>
        <text x={W / 2} y="27" textAnchor="middle" fontSize="10" fill="var(--sub)" style={{ fontFamily: "DM Mono", letterSpacing: 3 }}>BACK OF HOUSE</text>
        <rect x="2" y="42" width={W - 4} height="196" fill="none" stroke="var(--ink)" strokeWidth="3" />
        {ROOMS.map((x, i) => (
          <g key={x.n} role="tab" aria-selected={i === r} tabIndex={0} onClick={() => setR(i)} onKeyDown={(e) => e.key === "Enter" && setR(i)} style={{ cursor: "pointer" }}>
            <rect x={i * rw + 4} y="44" width={rw - 8} height="192" fill={i === r ? (i === 3 ? "rgba(122,31,43,.10)" : "rgba(28,26,23,.05)") : "transparent"} style={{ transition: "fill .5s" }} />
            {i > 0 && <line x1={i * rw} y1="42" x2={i * rw} y2="170" stroke="var(--ink)" strokeWidth="5" />}
            <text x={i * rw + 18} y="72" fontSize="22" fill={i === 3 ? "var(--red)" : "var(--ink)"} style={{ fontFamily: "Cormorant Garamond" }}>{x.n}</text>
            <text x={i * rw + 18} y="96" fontSize="10" fill="var(--sub)" style={{ fontFamily: "DM Mono", letterSpacing: 1.5 }}>{x.name.toUpperCase()}</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={rw + 24 + k * 31} y="130" width="18" height="18" fill="none" stroke="var(--ink)" />)}
        <rect x={2 * rw + 24} y="130" width={rw - 48} height="20" fill="none" stroke="var(--ink)" />
        <rect x={3 * rw + 20} y="110" width={rw - 40} height="60" fill="none" stroke="var(--red)" />
        <ellipse cx={3.5 * rw} cy="140" rx="62" ry="20" fill="none" stroke="var(--ink)" />
        <path d={`M${4 * rw + 20} 112 C${4 * rw + 150} 112 ${4 * rw + 170} 190 ${4 * rw + 80} 205`} stroke="var(--ink)" strokeWidth="5" fill="none" />
        <path d="M40 220 C200 200 300 205 400 200 S600 190 700 205 S880 210 960 206" stroke="var(--red)" strokeWidth="2" strokeDasharray="6 6" fill="none" />
        <motion.circle r="8" fill="var(--red)" animate={{ cx: 60 + r * rw + rw * 0.35, cy: 210 }} transition={{ duration: 0.4, ease: "linear" }} />
        <text x="12" y="254" fontSize="10" fill="var(--sub)" style={{ fontFamily: "DM Mono", letterSpacing: 2 }}>STREET FRONTAGE, GLAZED · NOT TO SCALE</text>
      </svg></div>
      <div className="mt-8 grid md:grid-cols-12 gap-8 items-start">
        <AnimatePresence mode="wait">
          <motion.div key={r} className="md:col-span-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <img src={asset(room.img)} alt={`Concept render, room ${room.n}: ${room.name}`} className="w-full aspect-[16/9] object-cover" />
            <p className="cap mt-2">Concept render. Room {room.n}.</p>
          </motion.div>
        </AnimatePresence>
        <div className="md:col-span-5">
          <div className="mono text-[var(--sub)]">Room {room.n} · {room.min} minutes, planned</div>
          <h3 className="serif text-4xl mt-2">{room.name}</h3>
          <p className="serif italic text-2xl mt-3" style={{ color: "var(--red)" }}>{room.line}</p>
          <p className="body mt-3">{room.text}</p>
          <div className="mt-8 flex items-center gap-6">
            <button className="cbtn" onClick={() => setWalking(true)} disabled={walking}>{walking ? "Walking" : "Walk the visit"}</button>
            <div className="serif text-4xl tabular-nums">{String(mins).padStart(2, "0")}<span className="mono ml-2 text-[var(--sub)]">/ 20 min</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- IX · signage distance ---------------- */
export function SignageDistance() {
  const [i, setI] = useState(0); const s = SIGNAGE[i];
  const sizes = ["clamp(20px,3vw,34px)", "clamp(18px,2.2vw,26px)", "17px", "15px"];
  return (
    <div className="grid md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-7 relative">
        <img src={asset("facade.webp")} alt="Concept render of the shopfront with a burgundy fascia" className="w-full" />
        <div className="absolute flex items-center justify-center" style={{ left: "7%", right: "7%", top: "8.6%", height: "10.4%", background: "#6e1a26" }}>
          <span className="mono text-[clamp(7px,1vw,12px)]" style={{ color: "#e9d9b8", letterSpacing: "0.32em" }}>CARTIER × MERCEDES-MAYBACH · CONCOURS DE FORMES</span>
        </div>
        <p className="cap mt-3">Concept render, with the lockup set on the fascia.</p>
      </div>
      <div className="md:col-span-5">
        <div className="mono text-[var(--sub)]">Distance from the shopfront</div>
        <div className="flex justify-between mt-4">{SIGNAGE.map((x, j) => <button key={x.d} className="tab" aria-selected={i === j} onClick={() => setI(j)}>{x.d}</button>)}</div>
        <input aria-label="Distance from the shopfront" type="range" min={0} max={3} step={1} value={i} onChange={(e) => setI(+e.target.value)} className="mt-4" />
        <AnimatePresence mode="wait">
          <motion.div key={i} className="mt-8 min-h-[170px] border hair p-6" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <div className="mono" style={{ color: "var(--red)" }}>{s.label}</div>
            <p className={i === 0 ? "mono mt-4" : "serif mt-4"} style={{ fontSize: sizes[i], lineHeight: 1.25, letterSpacing: i === 0 ? "0.2em" : undefined }}>{s.msg}</p>
          </motion.div>
        </AnimatePresence>
        <p className="cap mt-4">Copy is written for four distances. The farther away, the fewer words and the larger they are.</p>
      </div>
    </div>
  );
}

/* ---------------- X · film ---------------- */
export function Film() {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video bg-black overflow-hidden">
      {play ? (
        <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${FILM_ID}?autoplay=1&rel=0&modestbranding=1`} title="Cartier X Maybach: A Conceptual Pop-up Collaboration" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setPlay(true)} className="group absolute inset-0 w-full h-full" aria-label="Play the film">
          <img src={`https://i.ytimg.com/vi/${FILM_ID}/maxresdefault.jpg`} alt="" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-[2000ms] group-hover:scale-[1.03]" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center h-24 w-24 rounded-full border border-[var(--ivory)]/80 backdrop-blur-sm transition-all duration-700 group-hover:scale-110 group-hover:bg-[var(--ivory)]/10">
              <span className="ml-1.5 w-0 h-0 border-y-[11px] border-y-transparent border-l-[18px] border-l-[var(--ivory)]" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

/* ---------------- XI · ideation sheets with zoom ---------------- */
export function SheetGallery() {
  const [open, setOpen] = useState<number | null>(null); const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (open === null) return; if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") { setZoom(null); setOpen((o) => ((o ?? 0) + 1) % SHEETS.length); } if (e.key === "ArrowLeft") { setZoom(null); setOpen((o) => ((o ?? 0) + SHEETS.length - 1) % SHEETS.length); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {SHEETS.map((s, i) => (
          <button key={s.f} onClick={() => { setOpen(i); setZoom(null); }} className={`group text-left ${i === 0 ? "col-span-2 md:col-span-3 md:row-span-2" : i === 2 ? "col-span-2 md:col-span-3" : "md:col-span-1"} ${i > 2 ? "md:col-span-3" : ""}`}>
            <div className="overflow-hidden border hair bg-[var(--paper2)]"><img loading="lazy" src={asset(s.f)} alt={s.t} className="w-full transition-transform duration-[1400ms] group-hover:scale-[1.04]" /></div>
            <div className="mono mt-3">{s.t}</div>
          </button>
        ))}
      </div>
      <p className="cap mt-6 max-w-2xl">Ideation sheets drawn for this case study in code, with AI assistance; they are not from the original class sketchbook. Select a sheet to open it, then click to zoom.</p>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[80] flex flex-col" style={{ background: "rgba(20,18,16,.96)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal aria-label={SHEETS[open].t}>
            <div className="flex items-center justify-between px-6 py-4 text-[var(--ivory)]">
              <div className="mono">{SHEETS[open].t}</div>
              <div className="flex gap-6 mono">
                <button onClick={() => { setZoom(null); setOpen((open + SHEETS.length - 1) % SHEETS.length); }}>Prev</button>
                <button onClick={() => { setZoom(null); setOpen((open + 1) % SHEETS.length); }}>Next</button>
                <button onClick={() => setOpen(null)}>Close</button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden flex items-center justify-center px-6 cursor-zoom-in" onClick={(e) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); setZoom(zoom ? null : { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}>
              <img src={asset(SHEETS[open].f)} alt={SHEETS[open].t} className="max-h-full max-w-full transition-transform duration-700" style={{ transform: zoom ? "scale(2.4)" : "scale(1)", transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "50% 50%", cursor: zoom ? "zoom-out" : "zoom-in" }} />
            </div>
            <p className="cap px-6 py-4" style={{ color: "#b8b0a3" }}>{SHEETS[open].d}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- XII · rollout ---------------- */
export function Rollout() {
  const [a, setA] = useState(2); const months = 18;
  const label = ["Dec 2026", "", "Feb", "", "Apr", "", "Jun", "", "Aug", "", "Oct", "", "Dec", "", "Feb 2028", "", "Apr", "", "Jun"];
  return (
    <div>
      <div className="relative h-44 hidden md:block">
        <div className="absolute left-0 right-0 top-1/2 border-t" style={{ borderColor: "var(--ink)" }} />
        {label.map((l, i) => <div key={i} className="absolute top-1/2" style={{ left: `${(i / months) * 100}%` }}><div className="h-2 border-l hair -translate-y-1" /><div className="mono text-[10px] text-[var(--sub)] mt-12 -translate-x-1/2 whitespace-nowrap">{l}</div></div>)}
        {ROLLOUT.map((r, i) => (
          <button key={r.t} onMouseEnter={() => setA(i)} onClick={() => setA(i)} className="absolute -translate-x-1/2 -translate-y-1/2 top-1/2 group" style={{ left: `${(r.m / months) * 100}%` }} aria-label={`${r.t}, ${r.date}`}>
            <span className="block rounded-full transition-all duration-500" style={{ width: a === i ? 16 : 11, height: a === i ? 16 : 11, background: r.gate ? "var(--paper)" : "var(--red)", border: `1.5px solid ${r.gate ? "var(--ink)" : "var(--red)"}` }} />
            <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap serif text-lg" style={{ bottom: r.gate ? undefined : 22, top: r.gate ? 20 : undefined, color: r.gate ? "var(--ink)" : "var(--red)" }}>{r.gate ? <span className="mono text-[10px] tracking-[.2em] uppercase">{r.t}</span> : r.t}</span>
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-12 gap-8 mt-8">
        <div className="md:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div key={a} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <div className="mono" style={{ color: ROLLOUT[a].gate ? "var(--sub)" : "var(--red)" }}>{ROLLOUT[a].gate ? "Decision point" : "City"} · {ROLLOUT[a].date}</div>
              <h3 className="serif text-4xl mt-2">{ROLLOUT[a].t}</h3>
              <p className="body mt-3">{ROLLOUT[a].d}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="md:col-span-7 md:hidden">
          {ROLLOUT.map((r, i) => <button key={r.t} onClick={() => setA(i)} className="block w-full text-left border-b hair py-3"><span className="mono mr-3 text-[var(--sub)]">{r.date}</span><span className="serif text-xl">{r.t}</span></button>)}
        </div>
        <div className="md:col-span-7 hidden md:block">
          <img src={asset("paris.webp")} alt="Concept render of a Parisian façade at dusk" className="w-full aspect-[16/7] object-cover" />
          <p className="cap mt-2">Concept render, mood only: a Paris edition. Dates from Frieze, Art Basel and Salone del Mobile.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- XIII · budget range chart ---------------- */
export function BudgetChart() {
  const [mode, setMode] = useState<"range" | "lo" | "hi">("range"); const [open, setOpen] = useState<number | null>(null);
  const max = 1200, lo = BUDGET.reduce((a, b) => a + b.lo, 0), hi = BUDGET.reduce((a, b) => a + b.hi, 0);
  const total = mode === "lo" ? lo : mode === "hi" ? hi : null;
  const fmt = (k: number) => (k >= 1000 ? `$${(k / 1000).toFixed(k % 1000 ? 2 : 1)}M` : `$${k}k`);
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex gap-6" role="tablist">{(["range", "lo", "hi"] as const).map((m) => <button key={m} role="tab" aria-selected={mode === m} className="tab" onClick={() => setMode(m)}>{m === "range" ? "Range" : m === "lo" ? "Low case" : "High case"}</button>)}</div>
        <div className="text-right">
          <div className="mono text-[var(--sub)]">Cash total</div>
          <div className="serif text-5xl md:text-6xl mt-1">{total === null ? <>≈$1.3M <span className="text-[var(--sub)]">–</span> $2.4M</> : <>≈{fmt(total)}</>}</div>
        </div>
      </div>
      <div className="mt-8">
        {BUDGET.map((b, i) => {
          const l = (b.lo / max) * 100, h = (b.hi / max) * 100;
          return (
            <button key={b.line} onClick={() => setOpen(open === i ? null : i)} className="block w-full text-left py-3 border-b hair group">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-12 md:col-span-4 text-[15px]">{b.line}</div>
                <div className="col-span-9 md:col-span-6 relative h-6">
                  <div className="absolute inset-y-1/2 left-0 right-0 border-t hair" />
                  <motion.div className="absolute top-1/2 -translate-y-1/2 h-[6px]" style={{ background: "var(--ink)" }} initial={false}
                    animate={{ left: mode === "hi" ? 0 : mode === "lo" ? 0 : `${l}%`, width: mode === "lo" ? `${l}%` : mode === "hi" ? `${h}%` : `${Math.max(0.6, h - l)}%`, opacity: 1 }} transition={{ duration: 0.8, ease: EASE }} />
                  {mode === "range" && <><span className="absolute top-1/2 -translate-y-1/2 h-3 w-px bg-[var(--ink)]" style={{ left: `${l}%` }} /><span className="absolute top-1/2 -translate-y-1/2 h-3 w-px bg-[var(--ink)]" style={{ left: `${h}%` }} /></>}
                </div>
                <div className="col-span-3 md:col-span-2 text-right mono tabular-nums">{mode === "range" ? `${fmt(b.lo)}–${fmt(b.hi)}` : fmt(mode === "lo" ? b.lo : b.hi)}</div>
              </div>
              <AnimatePresence initial={false}>
                {open === i && <motion.div className="cap mt-2" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{b.basis} · <span style={{ color: b.type === "Assumption" ? "var(--sub)" : "var(--red)" }}>{b.type}</span></motion.div>}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
      <p className="cap mt-4">A planning range, not a quote. Select a line for its basis. In kind and unpriced: Maybach supplies the cars; Cartier supplies watch stock, specialists and the edition design. Default split 50/50, to be agreed.</p>
    </div>
  );
}

/* ---------------- XIV · payback calculator ---------------- */
export function Payback() {
  const [w, setW] = useState(0), [m, setM] = useState(1), [cost, setCost] = useState(1.3);
  const n = (cost * 1e6) / (WATCHES[w].price * MARGINS[m].v);
  return (
    <div className="grid md:grid-cols-12 gap-10 items-end">
      <div className="md:col-span-6 space-y-8">
        <div>
          <div className="mono text-[var(--sub)]">Watch sold</div>
          <select className="mt-3 w-full bg-transparent border-b hair py-2 serif text-2xl outline-none" value={w} onChange={(e) => setW(+e.target.value)}>{WATCHES.map((x, i) => <option key={x.name} value={i}>{x.name}, ${x.price.toLocaleString()}</option>)}</select>
        </div>
        <div>
          <div className="mono text-[var(--sub)]">Margin proxy</div>
          <div className="flex flex-wrap gap-6 mt-3" role="tablist">{MARGINS.map((x, i) => <button key={x.name} role="tab" aria-selected={m === i} className="tab" onClick={() => setM(i)}>{x.name}, {(x.v * 100).toFixed(1)}%</button>)}</div>
        </div>
        <div>
          <div className="flex justify-between"><span className="mono text-[var(--sub)]">Pilot cash cost</span><span className="mono">${cost.toFixed(2)}M</span></div>
          <input aria-label="Pilot cash cost" type="range" min={1.3} max={2.4} step={0.05} value={cost} onChange={(e) => setCost(+e.target.value)} className="mt-4" />
        </div>
      </div>
      <div className="md:col-span-6">
        <div className="mono text-[var(--sub)]">First purchases needed to recover the cash cost</div>
        <motion.div key={Math.round(n)} className="serif text-[96px] md:text-[132px] leading-none mt-2 tabular-nums" initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}>{Math.round(n).toLocaleString()}</motion.div>
        <p className="body mt-4">Watches needed = cost ÷ (US price × margin). Even the kindest case needs dozens of first purchases, so the pilot cannot rest on first sales. The case rests on client lifetime value and on the edition of 25 cars.</p>
        <p className="cap mt-3">Prices: Watch Advice and Maxim, 2026 US prices. Margins: Richemont FY26 results. Cartier publishes no Roadster margin; an extra sale sits somewhere between the two proxies.</p>
      </div>
    </div>
  );
}

/* ---------------- XV · FAQs ---------------- */
export function Faqs() {
  const [o, setO] = useState<number | null>(0);
  return (
    <div>
      {FAQ.map((f, i) => (
        <div key={f.q} className="border-b hair">
          <button className="w-full text-left py-6 flex items-baseline justify-between gap-6" onClick={() => setO(o === i ? null : i)} aria-expanded={o === i}>
            <span className="serif text-2xl md:text-3xl">{f.q}</span>
            <span className="mono shrink-0" style={{ color: f.s.startsWith("Verified") ? "var(--sub)" : "var(--red)" }}>{f.s} <span className="inline-block transition-transform duration-500" style={{ transform: o === i ? "rotate(45deg)" : "none" }}>+</span></span>
          </button>
          <AnimatePresence initial={false}>
            {o === i && <motion.p className="body pb-6 max-w-3xl" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>{f.a}</motion.p>}
          </AnimatePresence>
        </div>
      ))}
      <p className="cap mt-4">Not a legal, insurance or fire-code assessment. Requirements must be confirmed for the chosen venue.</p>
    </div>
  );
}
