import type { Artifact, Content, Door, DoorKey, Exhibit } from "./types";
import type { GlyphKey } from "../components/site/Glyphs";

/** Resolve a site-relative asset path against the Vite base (GitHub Pages sub-path). */
export function asset(path: string) {
  if (!path.startsWith("/")) return path;
  return `${import.meta.env.BASE_URL}${path.slice(1)}`;
}

export const WORK_DOORS: DoorKey[] = ["ops", "merch", "brand"];

export const DOOR_SHORT: Record<DoorKey, string> = {
  ops: "Operations",
  merch: "Merchandising",
  brand: "Brand & Product",
  cred: "Credentials",
};

/**
 * Presentation-only metadata. Every figure here is taken verbatim from the
 * proof / impact text in public/content.json — nothing is invented.
 */
export type ProjectMeta = {
  figure?: string;
  figureNote?: string;
  word?: string; // typographic plate word when no metric/image exists
  glyph?: GlyphKey; // custom illustration when there is no photography
  logo?: string; // file stem in /assets/web/logos (logo-<stem>.png)
  logoAlt?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  /** snapshots shown in the case study gallery — all cut from the project's own artwork */
  gallery?: { src: string; caption: string; ratio: string }[];
};

const g = (file: string, caption: string, ratio: string) => ({ src: `/assets/web/${file}.webp`, caption, ratio });

export const PROJECT_META: Record<string, ProjectMeta> = {
  "ops-1": {
    glyph: "agv",
    figure: "22%",
    figureNote: "less material movement in the pilot",
    image: "/assets/web/agv-assembled.webp",
    imageAlt: "3D reconstruction of the autonomous WIP movement robot",
    gallery: [
      g("agv-assembled", "Assembled — rendered from the 3D model", "740 / 540"),
      g("agv-exploded", "Exploded view — drive, plates, electronics, deck and casing", "750 / 720"),
    ],
  },
  "ops-2": { glyph: "needle", logo: "inzex", logoAlt: "INZEX", figure: "25%", figureNote: "output efficiency improvement" },
  "ops-3": { glyph: "loom", logo: "welspun", logoAlt: "Welspun", figure: "300", figureNote: "kg / day reduction potential (proposal)" },
  "inzex-dashboards": { glyph: "dashboard", logo: "inzex", logoAlt: "INZEX", word: "Reporting", figureNote: "Ops analytics & backend" },
  "inzex-line-layout": { glyph: "layout", logo: "inzex", logoAlt: "INZEX", figure: "48%", figureNote: "material-flow index on the redesigned layout" },
  "inzex-ismart": { glyph: "gauge", logo: "inzex", logoAlt: "INZEX", word: "Skill", figureNote: "Operator rating study" },
  "mango-intervention": { glyph: "storefront", word: "Mango", figureNote: "Store audit to systems roadmap" },
  "doen-impact": { glyph: "fibres", figure: "25%", figureNote: "organic cotton share in the fibre audit" },
  "nir-sorting": { glyph: "spectrum", figure: "72", figureNote: "fabric specimens in the ANOVA" },
  "solid-waste-review": { glyph: "cycle", word: "3R", figureNote: "Waste systems review" },
  "wfx-plm": { glyph: "gantt", figure: "43", figureNote: "planning features audited" },
  "auto-packing": { glyph: "conveyor", figure: "20", figureNote: "pieces counted and sealed per box" },
  "tory-burch-digital": { glyph: "phone", figure: "3 + 3", figureNote: "interventions + product concepts", image: "/assets/web/tb-aurora.webp", imageAlt: "Render of the Aurora high-tech sneaker concept for Tory Burch" },
  "merch-1": { glyph: "market", word: "Marketplace", figureNote: "Parsons capstone" },
  "agent-workflows": { glyph: "screens", word: "Odex", figureNote: "Fashion workflows as agent benchmarks · Mercor" },
  "handshake-setra": { glyph: "hanger", figure: "96%", figureNote: "review consistency across 35+ apparel taxonomies" },
  "handshake-candor": { glyph: "dashboard", word: "Candor", figureNote: "AI-made decks, documents and spreadsheets, judged as deliverables" },
  "merch-2": { glyph: "hanger", logo: "bloomingdales", logoAlt: "Bloomingdale's", word: "Clienteling", figureNote: "Bloomingdale’s, 59th Street" },
  "brand-1": { glyph: "ticket", figure: "30s", figureNote: "early-bird sellout · 150+ attendees" },
  "brand-3": { glyph: "screens", figure: "10", figureNote: "UX laws, two platforms" },
  "offwhite-human": { glyph: "human", word: "HUMAN", figureNote: "Off-White campaign concepts" },
  "cartier-gtm-redirection": {
    glyph: "jewel",
    word: "Cartier",
    figureNote: "Concours de Formes and Rogue",
    image: "/cartier/dashboard.webp",
    imageAlt: "Concept render: the steel Cartier Roadster in a gold cradle in a Maybach dashboard",
    imagePosition: "50% 50%",
    gallery: [
      g("art-keyart-mask", "Key art", "800 / 1095"),
      g("art-bracelet-macro", "Hero product — the Palisade bracelet", "1200 / 778"),
      g("art-models", "Casting board", "760 / 1065"),
      g("art-mood-drape", "Setting & mood", "860 / 1045"),
      g("art-times-square", "Out-of-home — Times Square", "1080 / 722"),
      g("art-bus-shelter", "Out-of-home — bus shelter", "1 / 1"),
      g("art-airport", "Digital activation — airports", "976 / 657"),
      g("art-website", "Digital flagship — Rogue website", "1166 / 1215"),
      g("art-film-maybach", "Cartier × Maybach — film still", "980 / 920"),
      g("art-maybach-boutique", "Cartier × Maybach — mobile boutique", "1037 / 1215"),
    ],
  },
};

export type WorkItem = {
  exhibit: Exhibit;
  door: Door;
  index: number; // 1-based across all work
  meta: ProjectMeta;
};

export function getWork(content: Content): WorkItem[] {
  const items: WorkItem[] = [];
  for (const key of WORK_DOORS) {
    const door = content.doors.find((d) => d.key === key);
    if (!door) continue;
    for (const exhibit of content.exhibits[key] ?? []) {
      items.push({ exhibit, door, index: items.length + 1, meta: PROJECT_META[exhibit.id] ?? {} });
    }
  }
  return items;
}

/** Artifacts that actually go somewhere (drops "#" placeholders). */
export function liveArtifacts(exhibit: Exhibit): Artifact[] {
  return exhibit.artifacts.filter((a) => a.actionId || (a.url && a.url !== "#"));
}

export const ACTION_ROUTES: Record<string, string> = {
  cartier_maybach_route: "/work/cartier-gtm-redirection/maybach",
  cartier_rogue_route: "/work/cartier-gtm-redirection/rogue",
};

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function sentence(s: string) {
  const t = s.trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
}

export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

/** Sub-headings on the Work page: each discipline is split into themed groups, listed in this order. */
export type WorkGroup = { key: string; title: string; ids: string[] };

export const WORK_GROUPS: Partial<Record<DoorKey, WorkGroup[]>> = {
  ops: [
    { key: "circularity", title: "Circularity & Waste", ids: ["nir-sorting", "ops-3", "solid-waste-review"] },
    { key: "automation", title: "Automation & Robotics", ids: ["ops-1", "auto-packing"] },
    { key: "data", title: "IoT, Data & Dashboards", ids: ["ops-2", "inzex-dashboards"] },
    { key: "ie", title: "Industrial Engineering & Planning", ids: ["inzex-line-layout", "inzex-ismart", "wfx-plm"] },
  ],
  merch: [
    { key: "strategy", title: "Strategy & Company Interventions", ids: ["merch-1", "mango-intervention", "doen-impact"] },
    { key: "retail", title: "Retail Floor", ids: ["merch-2"] },
    { key: "ai", title: "AI & Agentic Workflows", ids: ["agent-workflows", "handshake-setra", "handshake-candor"] },
  ],
  brand: [
    { key: "campaigns", title: "Campaigns & Go-to-Market", ids: ["cartier-gtm-redirection", "offwhite-human", "brand-1"] },
    { key: "digital", title: "Digital Experience & UX", ids: ["tory-burch-digital", "brand-3"] },
  ],
};

/** Splits work items into sub-headed groups; anything unassigned lands in a final "More" group so nothing disappears. */
export function groupWork(items: WorkItem[], door: DoorKey, label = "More"): (WorkGroup & { items: WorkItem[] })[] {
  const used = new Set<string>();
  const out = (WORK_GROUPS[door] ?? []).map((g) => {
    const its = g.ids.map((id) => items.find((w) => w.exhibit.id === id)).filter(Boolean) as WorkItem[];
    its.forEach((w) => used.add(w.exhibit.id));
    return { ...g, key: `${door}-${g.key}`, items: its };
  });
  const rest = items.filter((w) => !used.has(w.exhibit.id));
  if (rest.length) out.push({ key: `${door}-more`, title: label, ids: [], items: rest });
  return out.filter((g) => g.items.length);
}
