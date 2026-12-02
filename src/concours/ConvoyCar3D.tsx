import { Suspense, lazy, useEffect, useRef, useState } from "react";
import "../styles/cartier-maybach.css";

/** The 3D Maybach from the first version of this project, kept as the convoy saloon. */
const MaybachViewer = lazy(() => import("../components/maybach/MaybachViewer").then((m) => ({ default: m.MaybachViewer })));
const GLB = `${import.meta.env.BASE_URL}models/maybach.${import.meta.env.VITE_MODEL_EXT ?? "glb"}`;
const POSTER = `${import.meta.env.BASE_URL}assets/web/maybach-poster.webp`;

const FINISHES = [
  { name: "Obsidian", body: "#0A0A0A" },
  { name: "Rouge", body: "#4A1014" },
  { name: "Ivory", body: "#F4F0E6" },
];

type Conn = { saveData?: boolean; effectiveType?: string };

export function ConvoyCar3D() {
  const stage = useRef<HTMLDivElement | null>(null);
  const [load, setLoad] = useState(false);
  const [auto, setAuto] = useState<boolean | null>(null);
  const [compact, setCompact] = useState(false);
  const [state, setState] = useState<"idle" | "checking" | "ready" | "missing">("idle");
  const [body, setBody] = useState(FINISHES[0].body);
  const [light, setLight] = useState(true);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    const small = window.matchMedia("(max-width: 920px)").matches;
    const c = (navigator as Navigator & { connection?: Conn }).connection;
    const slow = Boolean(c?.saveData) || ["slow-2g", "2g", "3g"].includes(c?.effectiveType ?? "");
    setCompact(coarse || small);
    setAuto(!(coarse || small) && !slow);
  }, []);

  useEffect(() => {
    if (!auto || load || !stage.current) return;
    const io = new IntersectionObserver((es) => { if (es[0]?.isIntersecting) { setLoad(true); io.disconnect(); } }, { rootMargin: "240px 0px" });
    io.observe(stage.current);
    return () => io.disconnect();
  }, [auto, load]);

  useEffect(() => {
    if (!load) return;
    let off = false;
    setState("checking");
    fetch(GLB, { method: "HEAD" }).then((r) => !off && setState(r.ok ? "ready" : "missing")).catch(() => !off && setState("missing"));
    return () => { off = true; };
  }, [load]);

  return (
    <div className="grid md:grid-cols-12 gap-8 items-end">
      <div className="md:col-span-8">
        <div ref={stage} className={`cmModelStage cdfStage${compact ? " is-compact" : ""}${!load ? " is-idle" : ""}`}>
          {load && state === "ready" ? (
            <Suspense fallback={<div className="cmModelFallback">Preparing the saloon…</div>}>
              <MaybachViewer bodyColor={body} accentColor="#C8A35A" heroLightOn={light} compactMode={compact} />
            </Suspense>
          ) : load && state === "missing" ? (
            <img src={POSTER} alt="Render of the Maybach saloon from the 3D model" className="w-full h-full object-cover" />
          ) : load ? (
            <div className="cmModelFallback">Preparing the saloon…</div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-center px-6">
              <img src={POSTER} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
              <button type="button" className="cbtn light relative" onClick={() => setLoad(true)}>Load the 3D saloon</button>
              <p className="cap relative" style={{ color: "#b8b0a3" }}>About 10 MB. Drag to turn it once it loads.</p>
            </div>
          )}
        </div>
      </div>
      <div className="md:col-span-4">
        <div className="label" style={{ color: "var(--gold)" }}>The convoy saloon</div>
        <h3 className="serif text-3xl mt-3">Drag to walk around it.</h3>
        <p className="body mt-3">The 3D model from the first version of this project, kept as one of the chauffeured saloons that carry guests from Fifth Avenue.</p>
        <div className="mt-6 mono" style={{ color: "#b8b0a3" }}>Finish</div>
        <div className="mt-3 flex gap-3" role="radiogroup" aria-label="Body finish">
          {FINISHES.map((f) => (
            <button key={f.name} type="button" role="radio" aria-checked={body === f.body} onClick={() => setBody(f.body)} className="flex items-center gap-2 mono" style={{ color: body === f.body ? "var(--ivory)" : "#8f877a" }}>
              <span className="block w-4 h-4 rounded-full" style={{ background: f.body, outline: body === f.body ? "1px solid var(--gold)" : "1px solid #3a342e", outlineOffset: 3 }} />
              {f.name}
            </button>
          ))}
        </div>
        <button type="button" className="cbtn light mt-6" aria-pressed={!light} onClick={() => setLight((v) => !v)}>{light ? "Dim the lights" : "Lights on"}</button>
      </div>
    </div>
  );
}
