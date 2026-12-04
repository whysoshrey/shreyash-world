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
        <img src={img("sl680.webp")} alt="Mercedes-Maybach SL 680 in red, the first two-seat roadster in Maybach's history" draggable={false} />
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
      "A Cartier campaign platform across editorial, out-of-home and digital, with a Maybach tie-in, a travelling convoy, a film and a website.",
    pic: web("art-keyart-mask.webp"),
    alt: "Cartier Rogue key art: a model in a jewelled mask holding a raw crystal",
    link: { href: ROGUE_FILM, label: "Watch the Rogue film" },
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
    line: "The convoy and the collaboration come back, with the rigour kept.",
    text:
      "A co-created Cartier × Mercedes-Maybach pop-up in three acts, with a budget range, permits checked, a gated rollout and one number that decides whether it travels.",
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
  { id: "d", car: "Body rivet", watch: "Case screw", note: "Fixings left visible on purpose, so the build shows on the surface." },
];
const WATCH_ORDER = ["c", "a", "d", "b"];

function PairGame() {
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const [last, setLast] = useState<string | null>(null);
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
          {all ? "All four matched. That shared language is what Room II puts on the wall." : `${done.length} of 4 matched`}
          {done.length ? (
            <button type="button" className="cx-link cx-link--btn" onClick={() => { setDone([]); setLast(null); setPicked(null); }}>
              Reset
            </button>
          ) : null}
        </p>
      </div>
    </div>
  );
}

/* ---------- 4. The pop-up: three acts, with the exhibit's five rooms ---------- */

const ACTS = [
  {
    key: "convoy",
    name: "The Convoy",
    tone: "cobalt",
    line: "From Fifth Avenue to the West Side, at dusk, on camera.",
    text: "A short procession of Maybachs brings press and invited clients. The Concours Car arrives last and is unveiled at the exhibit door, filmed for the hero film.",
    pic: web("art-film-maybach.webp"),
    alt: "Film still of a Maybach at night",
  },
  {
    key: "exhibit",
    name: "The Exhibit",
    tone: "rouge",
    line: "Five rooms, twenty minutes, every room a pair.",
    text: "Free, timed entry for six days. The visit is built to end at a fitting.",
  },
  {
    key: "salon",
    name: "The Salon",
    tone: "lemon",
    line: "Where the clients of one house meet the other.",
    text: "Three invite-only evenings for the top clients of both houses: dinner, the Concours Edition, private fittings and test-drive bookings. Guests meet the other house only if they opt in.",
    pic: img("salon.webp"),
    alt: "Concept render of the salon evening",
  },
];

const ROOMS = [
  { n: "0", name: "Façade and arrival", line: "Two houses, one door.", pic: "window.webp" },
  { n: "I", name: "Parallel Lives", line: "They grew up together: the 1907 dashboard clock, 1909 in New York, St. Moritz 2003.", pic: "vitrine.webp" },
  { n: "II", name: "The Comparison Spine", line: "They share one language: car parts beside watch parts, at hand height.", pic: "spine-visitor.webp" },
  { n: "III", name: "The Concours Car", line: "They made one together: a one-off SL 680 with a Roadster set into the dashboard, and a dial you can turn.", pic: "rotary.webp" },
  { n: "IV", name: "The Fitting Bar", line: "Now make it yours: try on a Roadster, book a consultation or a Maybach drive.", pic: "fitting.webp" },
];

function Acts() {
  const [act, setAct] = useState(1);
  const [room, setRoom] = useState(0);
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

/* ---------- Page ---------- */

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
      <header className="cx-hero">
        <div className="cx-hero__copy">
          <p className="cx-hero__kicker">Cartier × Mercedes-Maybach</p>
          <h1 className="cx-hero__title">
            Two roadsters.
            <span>One for the wrist, one for the road.</span>
          </h1>
          <p className="cx-hero__lede">
            Concours de Formes is a pop-up I designed to put a Cartier Roadster and a Maybach SL 680 in the same room, so the clients of each house
            discover the other. It began as a Parsons School of Design class brief and was rebuilt as this case study.
          </p>
          <div className="cx-hero__ctas">
            <a className="cx-btn" href={DECK} target="_blank" rel="noreferrer">
              Open the deck <span className="cx-btn__meta">PDF, 25 pages</span>
            </a>
            <a className="cx-btn cx-btn--ghost" href={FILM} target="_blank" rel="noreferrer">
              Watch the film
            </a>
          </div>
        </div>
        <TwoRoadsters />
        <p className="cx-hero__hint">Drag the handle to compare.</p>
      </header>

      <section className="cx-band cx-band--paper" aria-labelledby="cx-glance">
        <h2 id="cx-glance" className="cx-h2">
          The short version
        </h2>
        <dl className="cx-glance">
          <div>
            <dt>What</dt>
            <dd>A co-created Cartier × Mercedes-Maybach launch: a filmed convoy, a public exhibit and an invite-only salon, in New York during Frieze week, May 2027.</dd>
          </div>
          <div>
            <dt>Why these two</dt>
            <dd>They share a design language and a clientele, and a history: a Cartier dashboard clock in 1907, the same founding year in 1909, Team Maybach at the Cartier Polo World Cup on Snow in 2003.</dd>
          </div>
          <div>
            <dt>Why a room, not an ad</dt>
            <dd>Over 60% of people buy their watches in store, and 51% say trying them on is the main reason (Deloitte Swiss Watch Industry Study 2025). The Roadster’s best details are too small to see on a screen.</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>A speculative concept, not commissioned by either brand.</dd>
          </div>
        </dl>
      </section>

      <section id="rogue" className="cx-band cx-band--rouge" aria-labelledby="cx-route">
        <h2 id="cx-route" className="cx-h2">
          How it got here
        </h2>
        <p className="cx-sub">Four stops, from a class brief to the final concept. Click a stop or drive on.</p>
        <Route />
      </section>

      <section className="cx-band cx-band--lemon" aria-labelledby="cx-pairs">
        <h2 id="cx-pairs" className="cx-h2">
          The idea in one game
        </h2>
        <p className="cx-sub">The Roadster was drawn from 1950s sports cars. Match each part of the car to the watch part it echoes.</p>
        <PairGame />
      </section>

      <section id="concours" className="cx-band cx-band--paper" aria-labelledby="cx-acts">
        <h2 id="cx-acts" className="cx-h2">
          The pop-up, in three acts
        </h2>
        <Acts />
      </section>

      <section className="cx-band cx-band--cobalt" aria-labelledby="cx-proof">
        <h2 id="cx-proof" className="cx-h2">
          How it would be judged
        </h2>
        <div className="cx-proof">
          <p className="cx-proof__big">
            <span>150</span> of 250
          </p>
          <p>
            Booked consultations from people new to Cartier watches: the one number the pop-up is measured on. Paris (October 2027) and Milan (April 2028)
            follow only if New York hits it. The plan also carries a sourced budget range, checked permits for the convoy and filming, and the open
            questions for Cartier and Mercedes-Benz.
          </p>
          <a className="cx-btn cx-btn--light" href={DECK} target="_blank" rel="noreferrer">
            See the full plan in the deck
          </a>
        </div>
      </section>

      <section className="cx-band cx-band--paper" aria-labelledby="cx-role">
        <h2 id="cx-role" className="cx-h2">
          My part
        </h2>
        <dl className="cx-glance cx-glance--role">
          <div>
            <dt>Research</dt>
            <dd>The feasibility study, and the shared design language and clientele of Cartier and Maybach.</dd>
          </div>
          <div>
            <dt>Concept</dt>
            <dd>The three acts, the five rooms and the experience principles.</dd>
          </div>
          <div>
            <dt>Visuals</dt>
            <dd>Moodboards, visual assets and the design principles behind them.</dd>
          </div>
          <div>
            <dt>Film</dt>
            <dd>My own storyboard, each scene generated one by one, then edited and graded in DaVinci Resolve.</dd>
          </div>
        </dl>
        <p className="cx-note">
          Concept lead. Team: Ms. Jagmehak, presentation assembly and out-of-home and airport mockups. Class project, 16 February 2025, rebuilt in 2026 with
          research and drafting support from an AI assistant (Claude). Renders were generated in Midjourney from my prompts and art direction, and are labelled
          as concept renders in the deck.
        </p>
        <div className="cx-hero__ctas">
          <a className="cx-btn" href={DECK} target="_blank" rel="noreferrer">
            Open the deck <span className="cx-btn__meta">PDF, 25 pages</span>
          </a>
          <a className="cx-btn cx-btn--ghost" href={FILM} target="_blank" rel="noreferrer">
            Watch the film
          </a>
          <Link className="cx-link" to={ROGUE_PATH}>
            See the other direction, Cartier Rogue
          </Link>
        </div>
      </section>
    </article>
  );
}
