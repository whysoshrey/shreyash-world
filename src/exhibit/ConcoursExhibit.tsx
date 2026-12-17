import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { asset } from "../lib/projects";
import { ROGUE_PATH } from "../lib/nav";
import "./cartier-exhibit.css";
import { THEME, usePageTheme } from "./theme";

/*
 * Cartier GTM, rebuilt as one exhibit page.
 * Every fact here comes from the Concours de Formes deck (public/concours/Concours_de_Formes_deck.pdf).
 */

const DECK = asset("/concours/Concours_de_Formes_deck.pdf");
const FILM = "https://www.youtube.com/watch?v=6uw1hpW63Cg";
const ROGUE_FILM = "https://www.youtube.com/watch?v=IQGZCsvl9MM";
const img = (f: string) => asset(`/concours/${f}`);
const web = (f: string) => asset(`/assets/web/${f}`);

/* ---------- 1. Hero: two roadsters, drag between them ---------- */

function TwoRoadsters() {
  const [split, setSplit] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = useCallback((clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setSplit(Math.min(94, Math.max(6, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    moveTo(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => dragging.current && moveTo(e.clientX);
  const onUp = () => (dragging.current = false);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") setSplit((s) => Math.max(6, s - 6));
    if (e.key === "ArrowRight") setSplit((s) => Math.min(94, s + 6));
  };

  return (
    <div
      ref={frame}
      className="cx-compare"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <figure className="cx-compare__side cx-compare__side--road">
        <img src={img("sl680.webp")} alt="Mercedes-Maybach SL 680 in red, the first two-seater to carry the Maybach name" draggable={false} />
        <figcaption>For the road</figcaption>
      </figure>
      <figure className="cx-compare__side cx-compare__side--wrist" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
        <img src={img("roadster-front.webp")} alt="Cartier Roadster watch in steel" draggable={false} />
        <figcaption>For the wrist</figcaption>
      </figure>
      <div
        className="cx-compare__handle"
        style={{ left: `${split}%` }}
        role="slider"
        tabIndex={0}
        aria-label="Compare the Cartier Roadster and the Maybach SL 680"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        onKeyDown={onKey}
      >
        <span aria-hidden="true">‹ ›</span>
      </div>
    </div>
  );
}

/* ---------- 2. How it got here: drive the convoy between stops ---------- */

const ROUTE = [
  {
    when: "February 2025",
    name: "The brief",
    line: "Design an experience for one brand, with a partner that completes it.",
    text:
      "Digital Studio and Branding at Parsons School of Design. Prof. Hitha Prabhakar asked for an experiential campaign or pop-up for a chosen brand, with a complementary collaboration. I chose Cartier, the self-described watchmaker of shapes, and Mercedes-Maybach.",
    pic: img("roadster-close.webp"),
    alt: "Close-up of the Cartier Roadster dial",
  },
  {
    when: "February 2025",
    name: "Cartier Rogue",
    line: "The class project: a campaign with a Maybach tie-in.",
    text:
      "Our team campaign for a proposed Palisade bracelet, across editorial, out-of-home and digital. One activation proposed Maybachs as mobile jewellery galleries; that is the idea this rebuild grew from.",
    pic: web("art-keyart-mask.webp"),
    alt: "Cartier Rogue key art: a model in a jewelled mask holding a raw crystal",
    link: { href: ROGUE_FILM, label: "Watch the Rogue film (2025)" },
  },
  {
    when: "November 2026",
    name: "First rebuild",
    line: "A Roadster fitting pilot for Frieze week.",
    text:
      "The first portfolio rebuild narrowed the idea to a Roadster fitting pilot. Rigorous, but it lost the collaboration and the spectacle.",
    pic: img("fitting.webp"),
    alt: "Concept render of a Roadster fitting at the bar",
  },
  {
    when: "2026",
    name: "Concours de Formes",
    line: "The car comes back, this time to explain the watch.",
    text:
      "The collaboration returns as a three-act concept, but the pitch now rests on the fitting. After an outside review in December 2026 I cut it back to a pilot that has to beat a standard Cartier invitation before anything bigger is built.",
    pic: img("hero.webp"),
    alt: "Concept render of the Concours de Formes exhibit frontage at dusk",
  },
];

function Route() {
  const [at, setAt] = useState(0);
  const reduce = useReducedMotion();
  const stop = ROUTE[at];
  const pct = (i: number) => (i / (ROUTE.length - 1)) * 100;

  return (
    <div className="cx-route">
      <div className="cx-route__road" role="tablist" aria-label="How the project evolved">
        <span className="cx-route__line" aria-hidden="true" />
        <motion.span
          className="cx-route__trail"
          aria-hidden="true"
          animate={{ width: `${pct(at)}%` }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
        />
        <motion.span
          className="cx-route__car"
          aria-hidden="true"
          animate={{ left: `${pct(at)}%` }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }}
        >
          <svg viewBox="0 0 64 24" width="84" height="32">
            <path d="M4 17c0-4 3-6 8-7l9-5c4-2 9-2 13 0l7 4 11 2c5 1 8 3 8 6v1H4z" fill="currentColor" />
            <circle cx="16" cy="19" r="4.2" fill="#000" stroke="#fff" strokeWidth="1.6" />
            <circle cx="48" cy="19" r="4.2" fill="#000" stroke="#fff" strokeWidth="1.6" />
          </svg>
        </motion.span>
        {ROUTE.map((r, i) => (
          <button
            key={r.name}
            role="tab"
            type="button"
            aria-selected={i === at}
            className={`cx-route__stop${i <= at ? " is-passed" : ""}`}
            style={{ left: `${pct(i)}%` }}
            onClick={() => setAt(i)}
          >
            <span className="cx-route__dot" aria-hidden="true" />
            <span className="cx-route__name">{r.name}</span>
            <span className="cx-route__when">{r.when}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={at}
          className="cx-route__panel"
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -24 }}
          transition={{ duration: 0.28 }}
        >
          <img src={stop.pic} alt={stop.alt} loading="lazy" />
          <div>
            <p className="cx-route__line-big">{stop.line}</p>
            <p>{stop.text}</p>
            {stop.link ? (
              <a className="cx-link" href={stop.link.href} target="_blank" rel="noreferrer">
                {stop.link.label}
              </a>
            ) : null}
            <div className="cx-route__nav">
              <button type="button" className="cx-btn cx-btn--ghost" disabled={at === 0} onClick={() => setAt(at - 1)}>
                Back a stop
              </button>
              <button type="button" className="cx-btn" disabled={at === ROUTE.length - 1} onClick={() => setAt(at + 1)}>
                Drive on
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- 3. The idea, as a game: match the car part to the watch part ---------- */

const PAIRS = [
  { id: "a", car: "Headlamp", watch: "Date lens", note: "Domed glass on both: one lights the road, one enlarges the date." },
  { id: "b", car: "Speedometer", watch: "Dial track", note: "The railway track follows the case, as the gauge follows its bezel." },
  { id: "c", car: "Wheel hub", watch: "Crown", note: "Both are gripped and turned: a knurled grip and a tapered nose." },
  { id: "d", car: "Body rivet", watch: "Bezel rivet", note: "Fixings left visible on purpose. The 2026 Roadster swapped its old lug screws for four rivets on the bezel." },
];
const WATCH_ORDER = ["c", "a", "d", "b"];

function PairGame() {
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>(["a"]);
  const [miss, setMiss] = useState<string | null>(null);
  const [last, setLast] = useState<string | null>("a");
  const byId = useMemo(() => Object.fromEntries(PAIRS.map((p) => [p.id, p])), []);

  const tryWatch = (id: string) => {
    if (!picked || done.includes(id)) return;
    if (picked === id) {
      setDone((d) => [...d, id]);
      setLast(id);
      setPicked(null);
    } else {
      setMiss(id);
      window.setTimeout(() => setMiss(null), 450);
    }
  };
  const shown = last ? byId[last] : null;
  const all = done.length === PAIRS.length;

  return (
    <div className="cx-game">
      <div className="cx-game__board">
        <div className="cx-game__col" aria-label="Car parts">
          <p className="cx-game__head">The car</p>
          {PAIRS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`cx-chip cx-chip--car${picked === p.id ? " is-picked" : ""}${done.includes(p.id) ? " is-done" : ""}`}
              aria-pressed={picked === p.id}
              disabled={done.includes(p.id)}
              onClick={() => setPicked(p.id)}
            >
              {p.car}
            </button>
          ))}
        </div>
        <div className="cx-game__col" aria-label="Watch parts">
          <p className="cx-game__head">The watch</p>
          {WATCH_ORDER.map((id) => (
            <motion.button
              key={id}
              type="button"
              className={`cx-chip cx-chip--watch${done.includes(id) ? " is-done" : ""}`}
              disabled={done.includes(id) || !picked}
              animate={miss === id ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => tryWatch(id)}
            >
              {byId[id].watch}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="cx-game__reveal" aria-live="polite">
        <AnimatePresence mode="wait">
          {shown ? (
            <motion.figure key={shown.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <img src={img(`pair-${shown.id}.webp`)} alt={`Drawing: ${shown.car} beside ${shown.watch}`} />
              <figcaption>
                <strong>
                  {shown.car} × {shown.watch}.
                </strong>{" "}
                {shown.note}
              </figcaption>
            </motion.figure>
          ) : (
            <motion.p key="empty" className="cx-game__prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {picked ? `Now find the watch part that echoes the ${byId[picked].car.toLowerCase()}.` : "Pick a car part to start."}
            </motion.p>
          )}
        </AnimatePresence>
        <p className="cx-game__score">
          {all ? "All four matched. That shared language is what Room II puts on the wall." : done.length === 1 ? "The first pair is shown. Match the other three." : `${done.length} of 4 matched`}
          {done.length > 1 ? (
            <button type="button" className="cx-link cx-link--btn" onClick={() => { setDone(["a"]); setLast("a"); setPicked(null); }}>
              Reset
            </button>
          ) : null}
        </p>
      </div>
      <details className="cx-static">
        <summary>See all four pairs without playing</summary>
        <ul>
          {PAIRS.map((p) => (
            <li key={p.id}>
              <strong>
                {p.car} × {p.watch}.
              </strong>{" "}
              {p.note}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/* ---------- 4. The pop-up: three acts, with the exhibit's five rooms ---------- */

const ACTS = [
  {
    key: "convoy",
    name: "The Convoy",
    tone: "cobalt",
    line: "A filmed arrival for press, not the main event.",
    text: "A short procession of Maybachs brings press and invited clients from Fifth Avenue to the West Side at dusk. The route is provisional: the filming permit, the procession permit and approval to display a car indoors all still have to be confirmed. The pilot runs without it.",
    pic: web("art-film-maybach.webp"),
    alt: "Film still of a Maybach at night",
  },
  {
    key: "exhibit",
    name: "The Exhibit",
    tone: "rouge",
    line: "Compare, turn, try on.",
    text: "Free, timed entry over the five days of Frieze week, 12–16 May 2027. Walk-ins get a short supervised demonstration and can book a boutique visit; the 45-minute fitting is for booked guests, so the room never promises more fittings than it can staff.",
  },
  {
    key: "salon",
    name: "The Salon",
    tone: "lemon",
    line: "Where the clients of one house meet the other.",
    text: "Three invite-only evenings for clients of both houses: dinner, the proposed Concours Edition, private fittings and test-drive bookings. Guests meet the other house only if they opt in. Not part of the pilot.",
    pic: img("salon.webp"),
    alt: "Concept render of the salon evening",
  },
];

const ROOMS = [
  { n: "0", name: "Façade and arrival", line: "Two houses, one door.", pic: "window.webp" },
  { n: "I", name: "Parallel Lives", line: "Two histories side by side: a 1907 Cartier dashboard clock, Cartier’s New York opening and Maybach’s founding in the same year, 1909, and St. Moritz 2003. Shared moments, not a shared clientele.", pic: "vitrine.webp" },
  { n: "II", name: "The Comparison Spine", line: "They share one language: car parts beside watch parts, at hand height.", pic: "spine-visitor.webp" },
  { n: "III", name: "The Concours Car", line: "A proposed one-off SL 680 with a Roadster set into the dashboard, and a gauge you turn into a dial. A static mockup until Mercedes-Benz engineering signs off.", pic: "rotary.webp" },
  { n: "IV", name: "The Fitting Bar", line: "Now make it yours: try on a Roadster, book a consultation or a Maybach drive.", pic: "fitting.webp" },
];

function Acts() {
  const [act, setAct] = useState(1);
  const [room, setRoom] = useState(2);
  const a = ACTS[act];

  return (
    <div className={`cx-acts cx-acts--${a.tone}`}>
      <div className="cx-acts__tabs" role="tablist" aria-label="The three acts">
        {ACTS.map((x, i) => (
          <button key={x.key} type="button" role="tab" aria-selected={i === act} className="cx-acts__tab" onClick={() => setAct(i)}>
            <span className="cx-acts__act">Act {["I", "II", "III"][i]}</span>
            {x.name}
          </button>
        ))}
      </div>

      <div className="cx-acts__stage" role="tabpanel">
        <div className="cx-acts__copy">
          <p className="cx-acts__line">{a.line}</p>
          <p>{a.text}</p>
          {a.key === "exhibit" ? (
            <ol className="cx-rooms" aria-label="Rooms">
              {ROOMS.map((r, i) => (
                <li key={r.n}>
                  <button type="button" className={`cx-rooms__btn${i === room ? " is-on" : ""}`} aria-pressed={i === room} onClick={() => setRoom(i)}>
                    <span className="cx-rooms__n">{r.n}</span>
                    <span>{r.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
        <AnimatePresence mode="wait">
          <motion.figure
            key={a.key === "exhibit" ? `room-${room}` : a.key}
            className="cx-acts__pic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {a.key === "exhibit" ? (
              <>
                <img src={img(ROOMS[room].pic)} alt={`Concept render, room ${ROOMS[room].n}: ${ROOMS[room].name}`} loading="lazy" />
                <figcaption>
                  <strong>Room {ROOMS[room].n}.</strong> {ROOMS[room].line}
                </figcaption>
              </>
            ) : (
              <img src={a.pic} alt={a.alt} loading="lazy" />
            )}
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- 5. The sequence a visitor can describe ---------- */

const SEQUENCE = [
  { pic: "cradle-render.webp", step: "On the dashboard", text: "The Roadster sits in a gold cradle in the SL 680’s dashboard.", alt: "Concept render: a Cartier Roadster set into the dashboard of a Maybach SL 680" },
  { pic: "rotary.webp", step: "Turned by hand", text: "A visitor turns the car’s gauge and watches it become the watch’s dial.", alt: "Concept render: a hand turning a brass dial that morphs a speedometer into a watch dial" },
  { pic: "wrist.webp", step: "On the wrist", text: "A specialist lifts the watch out and closes the clasp. The empty cradle stays lit.", alt: "Concept render: a steel Cartier Roadster on a wrist beside the car’s red leather" },
];

function Sequence() {
  return (
    <div className="cx-seq">
      <ol className="cx-seq__frames">
        {SEQUENCE.map((f, i) => (
          <li key={f.pic}>
            <img src={img(f.pic)} alt={f.alt} />
            <p>
              <span className="cx-seq__n">{i + 1}</span>
              <strong>{f.step}.</strong> {f.text}
            </p>
          </li>
        ))}
      </ol>
      <figure className="cx-seq__ref">
        <img src={img("roadster-front.webp")} alt="Product photograph of the Cartier Roadster in steel" />
        <figcaption>
          Product reference: the Cartier Roadster in steel. The three frames are generated concept renders for atmosphere, so strap and case
          proportions drift between them; product claims rest on the real watch.
        </figcaption>
      </figure>
    </div>
  );
}

/* ---------- Page ---------- */

const CAPACITY: [string, string, string][] = [
  ["Every slot shows up and books", "7 stations", "8 slots a day, so 40 per station over 5 days; 250 ÷ 40 = 6.25"],
  ["80% attend, then half of those book", "16 stations", "250 ÷ (0.8 × 0.5) = 625 fittings to schedule, with no buffer"],
  ["Four stations at the same rates", "64 bookings", "160 slots × 40%; about 38 of them new to Cartier watches"],
];

const COSTS: [string, string, string][] = [
  ["Shared cash, full concept", "$1.3M–$2.4M", "Seven cost lines plus 15% contingency. Cars, watch stock, specialists and edition work are in kind and unpriced."],
  ["Per scheduled consultation", "$5,200–$9,600", "Shared cash ÷ 250 bookings, before no-shows. Not an acquisition cost: some of these people would have bought anyway."],
  ["Pilot", "To be quoted", "One staffed comparison table, one specialist demonstration and a bookable next step in an existing space."],
];

const TESTS = [
  {
    name: "Does the page land?",
    text: "Five people who have never seen it get ten seconds with the first screen, then say what was marketed, what I did, whether it happened and what a visitor should do next. Fewer than four of five right means the opening gets rewritten.",
  },
  {
    name: "Does the dashboard story help?",
    text: "A tabletop mockup with printed watch and car details and a paper dial, against a product-only presentation, in rotating order. Can people describe the watch from memory, name the brand and find the next step? This exposes confusion; it cannot prove demand.",
  },
  {
    name: "Does it bring people in?",
    text: "Only with a partner: comparable invitees randomly split between a regular watch invitation and the experience, with the same timing and appointment supply. The pilot scales only if the lift clears a bar set before launch.",
  },
];

const CORRECTIONS: [string, string][] = [
  ["“Made for each other since 1909”", "Cartier opened in New York in 1909, the year a Maybach predecessor was founded. Same year, different events; the line is retired."],
  ["Breitling and Bentley as a live comparison", "That partnership ended in 2021, so it no longer argues for anything about partners today."],
  ["The closest precedent", "I had compared the idea with fixed dashboard clocks and missed Rolls-Royce’s Boat Tail, whose BOVET timepieces move between dashboard and wrist. It now leads the case."],
  ["A “free” NYC film permit", "Where a permit is required, NYC charges $500 per 14-day period. Police assistance and the permit are separate questions."],
  ["A six-day exhibit", "Frieze week, 12–16 May 2027, is five days."],
  ["“150 of 250” as a headline", "It read like a result. It is a planning target with no baseline yet, and it now sits beside its cost and capacity."],
];

export function ConcoursExhibit() {
  const root = useRef<HTMLElement>(null);
  usePageTheme(THEME.concours, root);
  const { hash } = useLocation();
  useEffect(() => {
    const h = hash.slice(1);
    if (!h) return;
    const t = window.setTimeout(() => document.getElementById(h)?.scrollIntoView(), 400);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <article className="cx" ref={root}>
      <header className="cx-hero cx-hero--seq">
        <div className="cx-hero__copy">
          <p className="cx-hero__kicker">Cartier × Mercedes-Maybach · Concours de Formes</p>
          <h1 className="cx-hero__title">
            Two Roadsters.
            <span>One for the wrist, one for the road.</span>
          </h1>
          <p className="cx-hero__lede">
            Would showing how a Cartier watch borrows from a car make more people come to a boutique to try it on? In my proposed exhibit, a specialist
            lifts a Roadster out of a Maybach’s dashboard and fits it to a visitor’s wrist.
          </p>
          <p className="cx-hero__status">
            <strong>Independent concept.</strong> Parsons School of Design team project, 2025; personal rebuild, 2026. I led the research, experience
            design, art direction and feasibility planning for the rebuild. Neither brand commissioned it, and every commercial figure is a planning
            assumption.
          </p>
          <div className="cx-hero__ctas">
            <a className="cx-btn" href="#decision">
              Skip to the decision
            </a>
            <a className="cx-btn cx-btn--ghost" href={DECK} target="_blank" rel="noreferrer">
              Full deck <span className="cx-btn__meta">PDF, 25 pages</span>
            </a>
          </div>
        </div>
        <Sequence />
      </header>

      <section className="cx-band cx-band--paper" aria-labelledby="cx-glance">
        <h2 id="cx-glance" className="cx-h2">
          The short version
        </h2>
        <dl className="cx-glance">
          <div>
            <dt>The test</dt>
            <dd>
              Does a hands-on comparison between two Roadsters bring more first-time Cartier watch prospects to an attended boutique appointment than a
              standard product invitation?
            </dd>
          </div>
          <div>
            <dt>Who it is for</dt>
            <dd>
              Prospects invited by Maybach who are eligible for a watch fitting and have never bought a Cartier watch. Existing Cartier jewellery clients
              count. Maybach tracks its own results separately.
            </dd>
          </div>
          <div>
            <dt>Why a room, not an ad</dt>
            <dd>
              In Deloitte’s Swiss Watch Industry Study 2025, over 60% of buyers purchase in store and 51% cite trying a watch on. That supports a fitting.
              It says nothing yet about a Maybach tie-in, which is what the pilot has to show.
            </dd>
          </div>
          <div>
            <dt>Why now</dt>
            <dd>The Roadster, drawn from 1950s sports cars, returned in April 2026. The SL 680 is the first two-seater to carry the Maybach name.</dd>
          </div>
          <div>
            <dt>The closest precedent</dt>
            <dd>
              Rolls-Royce’s Boat Tail has two BOVET timepieces that sit in the dashboard and come out to be worn, three years in development. That was a
              private commission. This is a public demonstration that ends in a fitting anyone invited can book.
            </dd>
          </div>
          <div>
            <dt>Why Maybach would join</dt>
            <dd>
              The shared roadster form, and access to qualified Cartier clients through an opt-in salon. Before anything is signed it should be scored
              against an invitation from Cartier alone, a design gallery and another car partner.
            </dd>
          </div>
        </dl>
      </section>

      <section className="cx-band cx-band--lemon" aria-labelledby="cx-pairs">
        <h2 id="cx-pairs" className="cx-h2">
          The idea in one game
        </h2>
        <p className="cx-sub">The Roadster was drawn from 1950s sports cars. The first pair is shown; match each remaining car part to the watch part it echoes.</p>
        <PairGame />
        <div className="cx-side">
          <p className="cx-side__label">Or compare them side by side. Drag the handle.</p>
          <TwoRoadsters />
        </div>
      </section>

      <section id="concours" className="cx-band cx-band--paper" aria-labelledby="cx-acts">
        <h2 id="cx-acts" className="cx-h2">
          The full concept, in three acts
        </h2>
        <p className="cx-sub">The rooms that do the selling come first: compare in Room II, turn the dial in Room III, try it on in Room IV.</p>
        <Acts />
      </section>

      <section id="decision" className="cx-band cx-band--cobalt" aria-labelledby="cx-decision">
        <h2 id="cx-decision" className="cx-h2">
          The decision
        </h2>
        <p className="cx-sub">
          The full concept is what the idea could become. What I would actually ask a brand to fund first is the pilot, and it has to beat the cheaper
          option.
        </p>

        <div className="cx-dec">
          <div className="cx-dec__card">
            <h3>Pilot first</h3>
            <p>
              One staffed comparison table, one specialist demonstration and a bookable boutique visit, in an existing space. No street convoy, no
              modified car, no bespoke edition, no dinners.
            </p>
            <p className="cx-dec__meta">Beats: a standard Cartier product invitation to the same kind of guest.</p>
          </div>
          <div className="cx-dec__card">
            <h3>Then the full concept</h3>
            <p>
              Convoy, five-room exhibit and three salon evenings in New York during Frieze week, May 2027. Only if the pilot clears its bar and both
              houses’ own criteria hold.
            </p>
            <p className="cx-dec__meta">Paris and Milan are separate later decisions, not a schedule.</p>
          </div>
          <div className="cx-dec__card cx-dec__card--stop">
            <h3>What stops it</h3>
            <p>
              No measurable lift over the standard invitation; a boutique that cannot release the appointments; no written partner commitment by 31
              January 2027; no engineering sign-off, in which case the car stays a static mockup.
            </p>
          </div>
        </div>

        <h3 className="cx-h3">What is measured</h3>
        <div className="cx-proof">
          <p className="cx-proof__big">
            <span>150</span> of 250
            <small>Planning target, not a result</small>
          </p>
          <p>
            250 unique boutique bookings, 150 of them from people with no previous Cartier watch purchase. The number that decides the pilot is
            different: the share of eligible invitees who attend a first Cartier watch consultation within 30 days, against a group sent the standard
            invitation. Press, recall and Maybach’s own drives and deposits are reported separately, not folded into one score.
          </p>
        </div>

        <h3 className="cx-h3">Can the room deliver it?</h3>
        <p className="cx-dec__intro">Five days, eight staffed hours a day, 45-minute fittings with a 15-minute reset. Illustrations, not staffing.</p>
        <div className="cx-table" role="table" aria-label="Capacity check">
          {CAPACITY.map(([a, b, c]) => (
            <div role="row" key={a}>
              <span role="cell">{a}</span>
              <strong role="cell">{b}</strong>
              <span role="cell">{c}</span>
            </div>
          ))}
        </div>
        <p className="cx-dec__intro">
          That is why walk-ins get a short demonstration and a direct route to a boutique booking, and the long fitting is kept for booked guests. The
          boutique has to hold its appointments before invitations go out: if the 250 visits fall within 25 boutique days, that is ten extra slots a day on top of normal business.
        </p>

        <h3 className="cx-h3">What it costs</h3>
        <div className="cx-table" role="table" aria-label="Cost">
          {COSTS.map(([a, b, c]) => (
            <div role="row" key={a}>
              <span role="cell">{a}</span>
              <strong role="cell">{b}</strong>
              <span role="cell">{c}</span>
            </div>
          ))}
        </div>
        <p className="cx-dec__intro">
          Fit-out alone is about half the cash, priced from a permanent-store benchmark; a temporary build needs its own quotes. The proposed 50/50
          split covers cash only.
        </p>
        <a className="cx-btn cx-btn--light" href={DECK} target="_blank" rel="noreferrer">
          Budget lines, gates and risks in the deck
        </a>
      </section>

      <section className="cx-band cx-band--paper" aria-labelledby="cx-test">
        <h2 id="cx-test" className="cx-h2">
          How I would test it next
        </h2>
        <p className="cx-sub">Not done yet. The first two I can run on my own; the third needs a brand.</p>
        <ol className="cx-tests">
          {TESTS.map((t, i) => (
            <li key={t.name}>
              <span className="cx-tests__n">{i + 1}</span>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ol>
        <p className="cx-note">
          The interview question I expect: “With a fraction of this budget, what is the last thing you would cut?” The comparison, the fitting and a
          measured handoff to the boutique. Everything else has to earn its place.
        </p>
      </section>

      <section id="rogue" className="cx-band cx-band--rouge" aria-labelledby="cx-route">
        <h2 id="cx-route" className="cx-h2">
          How it got here
        </h2>
        <p className="cx-sub">Four stops, from a class brief to this proposal. Click a stop or drive on.</p>
        <Route />
      </section>

      <section className="cx-band cx-band--paper" aria-labelledby="cx-fixed">
        <h2 id="cx-fixed" className="cx-h2">
          What I corrected
        </h2>
        <p className="cx-sub">
          An outside review of the case in December 2026 caught these. The page above is corrected; the deck still carries the earlier wording.
        </p>
        <dl className="cx-fixes">
          {CORRECTIONS.map(([a, b]) => (
            <div key={a}>
              <dt>{a}</dt>
              <dd>{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cx-band cx-band--paper cx-band--rule" aria-labelledby="cx-role">
        <h2 id="cx-role" className="cx-h2">
          My part
        </h2>
        <dl className="cx-glance cx-glance--role">
          <div>
            <dt>Research</dt>
            <dd>The feasibility study, and the design language and history Cartier and Maybach share.</dd>
          </div>
          <div>
            <dt>Concept</dt>
            <dd>The three acts, the five rooms, the fitting and the experience principles.</dd>
          </div>
          <div>
            <dt>Visuals</dt>
            <dd>Moodboards, visual assets and the design principles behind them.</dd>
          </div>
          <div>
            <dt>Film</dt>
            <dd>
              The 2025 film: my own storyboard, each scene generated one by one, then edited and graded in DaVinci Resolve. It belongs to the original
              class project.
            </dd>
          </div>
        </dl>
        <div className="cx-story">
          <h3>A 15-second storyboard for the rebuild</h3>
          <ol>
            <li>
              <span>0–3s</span> A headlamp cuts to the magnified date.
            </li>
            <li>
              <span>3–7s</span> A hand turns the gauge into a dial.
            </li>
            <li>
              <span>7–11s</span> The specialist lifts the watch and closes the clasp.
            </li>
            <li>
              <span>11–15s</span> The empty cradle stays lit. “Two Roadsters. Book a fitting.”
            </li>
          </ol>
        </div>
        <p className="cx-note">
          Team: Ms. Jagmehak, presentation assembly and out-of-home and airport mockups, on the 2025 class project (16 February 2025). Rebuilt in 2026
          with research and drafting support from an AI assistant (Claude). Renders were generated in Midjourney from my prompts and art direction and
          are labelled as concept renders.
        </p>
        <div className="cx-hero__ctas">
          <a className="cx-btn" href={DECK} target="_blank" rel="noreferrer">
            Full deck <span className="cx-btn__meta">PDF, 25 pages</span>
          </a>
          <a className="cx-btn cx-btn--ghost" href={FILM} target="_blank" rel="noreferrer">
            Watch the original film (2025)
          </a>
          <Link className="cx-link" to={ROGUE_PATH}>
            See where it started, Cartier Rogue
          </Link>
        </div>
      </section>
    </article>
  );
}
