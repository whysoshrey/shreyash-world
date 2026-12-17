import type { DoorKey } from "./types";
import type { WorkItem } from "./projects";

/**
 * Desks: the work, read by the job a reviewer is hiring for.
 * Every project has one home desk (where it sits in the full index) and may also be listed on other desks.
 * The order of `primary` is the reading order: the first id is the "start here" project.
 */
export type DeskKey = "marketing" | "merchandising" | "operations" | "ai";

export type Desk = {
  key: DeskKey;
  label: string;
  /** the jobs this desk is for, in the reviewer's own words */
  roles: string[];
  pitch: string;
  /** colour family, reused from the discipline tones; "ai" has its own ink tone */
  tone: DoorKey | "ai";
  primary: string[];
  also: string[];
  extra?: { label: string; to: string };
};

export const DESKS: Desk[] = [
  {
    key: "marketing",
    label: "Marketing & brand",
    roles: ["Brand marketing", "Campaigns and go-to-market", "Digital and e-commerce experience"],
    pitch: "Two Cartier campaigns, a campaign and media plan for Off-White, and an event whose early-bird release sold out in 30 seconds.",
    tone: "brand",
    primary: ["cartier-gtm-redirection", "offwhite-human", "brand-1", "tory-burch-digital", "brand-3"],
    also: ["merch-1"],
  },
  {
    key: "merchandising",
    label: "Merchandising & retail",
    roles: ["Merchandising and planning", "Retail strategy and consumer insight", "Clienteling and the sales floor"],
    pitch: "Sales and inventory dashboards for three Myntra brands, a season of clienteling at Bloomingdale’s, and retail strategy work for Mango and DÔEN.",
    tone: "merch",
    primary: ["inzex-dashboards", "merch-2", "merch-1", "mango-intervention", "doen-impact"],
    also: ["wfx-plm", "tory-burch-digital", "brand-3"],
  },
  {
    key: "operations",
    label: "Operations & production",
    roles: ["Apparel production and industrial engineering", "Automation, IoT and PLM", "Sustainability and circularity"],
    pitch: "A factory robot pilot that cut material movement by 22%, a ₹400 IoT tracker that was part of a 25% output gain, and a re-sequenced 21-operation denim line.",
    tone: "ops",
    primary: ["ops-1", "ops-2", "inzex-line-layout", "inzex-ismart", "wfx-plm", "auto-packing", "ops-3", "nir-sorting", "solid-waste-review"],
    also: ["inzex-dashboards", "doen-impact"],
  },
  {
    key: "ai",
    label: "AI & data",
    roles: ["AI evaluation and training data", "Agent workflows", "Dashboards and analytics"],
    pitch: "Fashion-retail model evaluation at Handshake AI, with review consistency raised to 96%, and real fashion processes turned into benchmarks for AI agents.",
    tone: "ai",
    primary: ["handshake-setra", "handshake-candor", "agent-workflows"],
    also: ["inzex-dashboards", "ops-2", "nir-sorting"],
    extra: { label: "The full AI evaluation record", to: "/about#ai-evaluation" },
  },
];

/** Old ?d= discipline links keep working. */
export const DOOR_TO_DESK: Partial<Record<DoorKey, DeskKey>> = { brand: "marketing", merch: "merchandising", ops: "operations" };

export function deskByKey(k: string | null | undefined): Desk | undefined {
  return DESKS.find((d) => d.key === k);
}

export function pick(work: WorkItem[], ids: string[]): WorkItem[] {
  return ids.map((id) => work.find((w) => w.exhibit.id === id)).filter(Boolean) as WorkItem[];
}

/** The desk's full reading order: start-here project, the rest of its own work, then what it borrows from other desks. */
export function deskSequence(work: WorkItem[], desk: Desk): WorkItem[] {
  return pick(work, [...desk.primary, ...desk.also]);
}

export function deskSize(desk: Desk) {
  return desk.primary.length + desk.also.length;
}

/* the desk a visitor chose, remembered for this tab so case studies can keep the reading order */
const KEY = "so-desk";
export function rememberDesk(k: DeskKey | null) {
  try {
    if (k) sessionStorage.setItem(KEY, k);
    else sessionStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: the trail is a nicety */
  }
}
export function rememberedDesk(): Desk | undefined {
  try {
    return deskByKey(sessionStorage.getItem(KEY));
  } catch {
    return undefined;
  }
}
