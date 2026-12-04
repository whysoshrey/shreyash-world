import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/projects";
import { MAYBACH_PATH } from "../lib/nav";
import { THEME, usePageTheme } from "./theme";
import "./rogue-exhibit.css";

/*
 * Cartier Rogue, the first Cartier GTM direction.
 * Every fact comes from the Cartier Rogue deck (public/rogue/Cartier_Rogue_deck.pdf).
 */

const DECK = asset("/rogue/Cartier_Rogue_deck.pdf");
const FILM = "https://www.youtube.com/watch?v=IQGZCsvl9MM";
const web = (f: string) => asset(`/assets/web/${f}`);
const rg = (f: string) => asset(`/rogue/${f}`);

/* ---------- Hero: from / to ---------- */

const SHIFTS = [
  { from: "Castles", to: "Concrete jungles" },
  { from: "Coronation", to: "Self-declaration" },
  { from: "Polished", to: "Powerfully raw" },
];

function Shifts() {
  const [flipped, setFlipped] = useState<boolean[]>([false, false, false]);
  const reduce = useReducedMotion();
  const all = flipped.every(Boolean);
  return (
    <div className="rg-shifts">
      <p className="rg-shifts__intro">Turn each one over.</p>
      <ul>
        {SHIFTS.map((s, i) => (
          <li key={s.from}>
            <button
              type="button"
              className={`rg-shift${flipped[i] ? " is-flipped" : ""}`}
              aria-pressed={flipped[i]}
              aria-label={`From ${s.from} to ${s.to}`}
              onClick={() => setFlipped((f) => f.map((v, j) => (j === i ? !v : v)))}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={flipped[i] ? "to" : "from"}
                  className="rg-shift__face"
                  initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={reduce ? undefined : { rotateX: 90, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="rg-shift__dir">{flipped[i] ? "To" : "From"}</span>
                  {flipped[i] ? s.to : s.from}
                </motion.span>
              </AnimatePresence>
            </button>
          </li>
        ))}
      </ul>
      <p className="rg-shifts__out" aria-live="polite">
        {all ? "That is the new sovereign: royalty that is earned, not inherited." : " "}
      </p>
    </div>
  );
}

/* ---------- The look: art direction boards ---------- */

const BOARDS = [
  {
    key: "mood",
    name: "Setting and mood",
    note: "Faded palace rooms, red drapery, candlelight and gold.",
    pics: [
      { f: web("art-mood-chandelier.webp"), alt: "Mood image: a chandelier in a derelict palace room" },
      { f: web("art-mood-drape.webp"), alt: "Mood image: a woman in a tiara among red drapes" },
      { f: web("art-mood-red.webp"), alt: "Mood image: a figure in motion in red and gold" },
    ],
  },
  {
    key: "models",
    name: "Models",
    note: "Faces for the new sovereign, in bold prints and heirloom jewellery.",
    pics: [
      { f: web("art-models.webp"), alt: "Casting board: models in patterned clothing" },
      { f: web("art-models-pose.webp"), alt: "Casting board: a model posing in a puffed jacket" },
    ],
  },
  {
    key: "street",
    name: "The campaign",
    note: "Crowns, veils and pearls worn on city streets, alongside hoodies and caps.",
    pics: [
      { f: web("rogue-1.webp"), alt: "Campaign still: crowned models in sunglasses on a city street" },
      { f: web("rogue-4.webp"), alt: "Campaign still: a model in a jewelled headdress beside a man in a patterned jacket" },
    ],
  },
  {
    key: "product",
    name: "Hero product",
    note: "The Palisade Jewel Bracelet, carrying Cartier’s artistry alongside strength, empowerment and individuality.",
    pics: [
      { f: web("art-bracelet-macro.webp"), alt: "The Palisade Jewel Bracelet, close up" },
      { f: web("art-bracelet-wrist.webp"), alt: "The Palisade Jewel Bracelet worn on the wrist" },
    ],
  },
  {
    key: "lookbook",
    name: "Lookbook",
    note: "Four spreads: the cover, Concrete Heirloom (jewellery born from city grit), Velvet Rebellion (softness meets strength) and the product.",
    pics: [
      { f: rg("lookbook-1.webp"), alt: "Lookbook cover: Cartier Rogue" },
      { f: rg("lookbook-2.webp"), alt: "Lookbook spread: Concrete Heirloom" },
      { f: rg("lookbook-3.webp"), alt: "Lookbook spread: Velvet Rebellion" },
      { f: rg("lookbook-4.webp"), alt: "Lookbook spread: the product" },
    ],
  },
];

function Boards() {
  const [at, setAt] = useState(0);
  const b = BOARDS[at];
  return (
    <div className="rg-boards">
      <div className="rg-boards__tabs" role="tablist" aria-label="Art direction boards">
        {BOARDS.map((x, i) => (
          <button key={x.key} type="button" role="tab" aria-selected={i === at} className="rg-tab" onClick={() => setAt(i)}>
            {x.name}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={b.key}
          role="tabpanel"
          className={`rg-boards__grid rg-boards__grid--${b.pics.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {b.pics.map((p, i) => (
            <motion.img
              key={p.f}
              src={p.f}
              alt={p.alt}
              loading="lazy"
              initial={{ y: 18, rotate: i % 2 ? 1.5 : -1.5 }}
              animate={{ y: 0, rotate: i % 2 ? 1 : -1 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 220, damping: 22 }}
            />
          ))}
        </motion.div>
      </AnimatePresence>
      <p className="rg-boards__note">{b.note}</p>
    </div>
  );
}

/* ---------- The rollout: tease, reveal, amplify, activate ---------- */

type Drop = { name: string; where?: string; text: string; pic: string; alt: string; link?: { href: string; label: string } };
const PHASES: { key: string; name: string; line: string; drops: Drop[] }[] = [
  {
    key: "tease",
    name: "Tease",
    line: "Key art first: the symbols before the story.",
    drops: [
      { name: "Key art, the mask", text: "A jewelled mask and a raw crystal: the campaign’s first image.", pic: web("art-keyart-mask.webp"), alt: "Key art: a model in a jewelled mask holding a raw crystal" },
      { name: "Key art, the panther", text: "The panther, crowned, beside a raw gemstone.", pic: web("art-keyart-leopard.webp"), alt: "Key art: a crowned leopard beside a red gemstone" },
    ],
  },
  {
    key: "reveal",
    name: "Reveal",
    line: "The film and the campaign ad introduce the new sovereign.",
    drops: [
      { name: "Campaign film", text: "The brand story film: the new sovereign on city streets.", pic: web("art-film-rogue.webp"), alt: "Film still: a young man in a cap and tracksuit on a city street", link: { href: FILM, label: "Watch the film" } },
      { name: "Campaign ad", text: "A crowned model in a red veil, shot as a street portrait.", pic: web("rogue-5.webp"), alt: "Campaign still: a model in a jewelled crown and red veil on a city street" },
    ],
  },
  {
    key: "amplify",
    name: "Amplify",
    line: "Out-of-home in global cities, with the tagline on every placement.",
    drops: [
      { name: "Billboard", where: "Times Square", text: "Power doesn’t look like it used to, but it still wears Cartier.", pic: web("art-times-square.webp"), alt: "Cartier Rogue billboard in Times Square at night" },
      { name: "Billboard", where: "City tower", text: "The same line, run vertically on a tower wrap.", pic: web("art-billboard-tower.webp"), alt: "Cartier Rogue billboard on a city tower" },
      { name: "Bus shelters", where: "Street level", text: "Coming-soon posters at street level.", pic: web("art-bus-shelter.webp"), alt: "Cartier Rogue poster in a bus shelter" },
      { name: "Airports", where: "JFK, Heathrow, Paris Charles de Gaulle, Changi, Kansai", text: "Digital displays introducing the Palisade Jewel Bracelet to international travellers.", pic: web("art-airport.webp"), alt: "Cartier Rogue digital display in an airport" },
      { name: "Website", where: "Online", text: "A campaign site with the product showcase and the Maybach collaboration.", pic: web("art-website.webp"), alt: "Mockup of the Cartier Rogue website" },
    ],
  },
  {
    key: "activate",
    name: "Activate",
    line: "Experiences that pull people from the feed to the street.",
    drops: [
      { name: "Snap AR lens", text: "A Cartier lens built in Lens Studio, so the audience can try the look on themselves.", pic: rg("ar-lens-studio.webp"), alt: "Lens Studio screenshot of the Cartier AR lens in progress" },
      { name: "AR treasure hunt", text: "Hidden AR finds that lead followers to the next activation.", pic: rg("ar-treasure-hunt.webp"), alt: "Phone screen showing the AR treasure hunt" },
      { name: "Maybach × Cartier", where: "Luxury districts, VIP events, art fairs, nightlife", text: "Bespoke Maybachs turned into mobile Cartier galleries, with NFC tags for exclusive content and instant appointment booking, live DJ sets and limited-edition drops.", pic: web("art-maybach-boutique.webp"), alt: "A Maybach with its door open showing a Cartier display inside" },
    ],
  },
];

function Rollout() {
  const [phase, setPhase] = useState(0);
  const [drop, setDrop] = useState(0);
  const p = PHASES[phase];
  const d = p.drops[Math.min(drop, p.drops.length - 1)];
  return (
    <div className="rg-roll">
      <ol className="rg-roll__phases" role="tablist" aria-label="Campaign phases">
        {PHASES.map((x, i) => (
          <li key={x.key}>
            <button
              type="button"
              role="tab"
              aria-selected={i === phase}
              className={`rg-phase${i < phase ? " is-past" : ""}`}
              onClick={() => {
                setPhase(i);
                setDrop(0);
              }}
            >
              <span className="rg-phase__n">{i + 1}</span>
              {x.name}
            </button>
          </li>
        ))}
      </ol>
      <p className="rg-roll__line">{p.line}</p>
      <div className="rg-roll__stage" role="tabpanel">
        <ul className="rg-roll__drops" aria-label={`${p.name} touchpoints`}>
          {p.drops.map((x, i) => (
            <li key={x.name + i}>
              <button type="button" className={`rg-drop${i === drop ? " is-on" : ""}`} aria-pressed={i === drop} onClick={() => setDrop(i)}>
                <span>{x.name}</span>
                {x.where ? <span className="rg-drop__where">{x.where}</span> : null}
              </button>
            </li>
          ))}
        </ul>
        <AnimatePresence mode="wait">
          <motion.figure
            key={p.key + drop}
            className="rg-roll__pic"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <img src={d.pic} alt={d.alt} loading="lazy" />
            <figcaption>
              {d.text}
              {d.link ? (
                <>
                  {" "}
                  <a className="rg-link" href={d.link.href} target="_blank" rel="noreferrer">
                    {d.link.label}
                  </a>
                </>
              ) : null}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export function RogueExhibit() {
  const root = useRef<HTMLElement>(null);
  usePageTheme(THEME.rogue, root);

  return (
    <article className="rg" ref={root}>
      <header className="rg-hero">
        <div className="rg-hero__copy">
          <p className="rg-hero__kicker">A Cartier campaign concept</p>
          <h1 className="rg-hero__title">Cartier Rogue</h1>
          <p className="rg-hero__tag">Power doesn’t look like it used to, but it still wears Cartier.</p>
          <p className="rg-hero__lede">
            A reinterpretation of Cartier’s aristocratic heritage through modern rebellion, counterculture and subversive elegance, built as a
            campaign across editorial, out-of-home, digital and live activations.
          </p>
          <div className="rg-ctas">
            <a className="rg-btn" href={DECK} target="_blank" rel="noreferrer">
              Open the deck <span className="rg-btn__meta">PDF, 26 pages</span>
            </a>
            <a className="rg-btn rg-btn--ghost" href={FILM} target="_blank" rel="noreferrer">
              Watch the film
            </a>
          </div>
        </div>
        <div className="rg-hero__art">
          <img className="rg-hero__a" src={web("art-keyart-mask.webp")} alt="Key art: a model in a jewelled mask holding a raw crystal" />
          <img className="rg-hero__b" src={web("art-keyart-leopard.webp")} alt="Key art: a crowned leopard beside a red gemstone" />
        </div>
        <Shifts />
      </header>

      <section className="rg-band rg-band--cream" aria-labelledby="rg-short">
        <h2 id="rg-short" className="rg-h2">
          The short version
        </h2>
        <dl className="rg-glance">
          <div>
            <dt>What</dt>
            <dd>A sub-brand campaign for Cartier: the house’s heritage, worn by the people who now set culture rather than inherit it.</dd>
          </div>
          <div>
            <dt>Who it speaks to</dt>
            <dd>“The new sovereign”: cultural renegades, creatives and rule-breakers who wear their identity like a crown.</dd>
          </div>
          <div>
            <dt>Hero product</dt>
            <dd>The Palisade Jewel Bracelet, carrying Cartier’s artistry alongside strength, empowerment and individuality.</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>A Parsons School of Design class project, February 2025. A concept, not commissioned by Cartier.</dd>
          </div>
        </dl>
      </section>

      <section className="rg-band rg-band--gold" aria-labelledby="rg-start">
        <h2 id="rg-start" className="rg-h2">
          What it starts from
        </h2>
        <p className="rg-sub">Cartier’s own story is one of royalty. Rogue keeps the craft and hands the crown to someone new.</p>
        <ol className="rg-dna">
          <li>
            <span className="rg-dna__y">1847</span>
            Louis-François Cartier founds the house.
          </li>
          <li>
            <span className="rg-dna__y">1874</span>
            Alfred Cartier takes over; his sons Louis, Pierre and Jacques follow him.
          </li>
          <li>
            <span className="rg-dna__y">1902</span>
            King Edward VII calls Cartier “jeweller of kings, and the king of jewellers”.
          </li>
          <li className="rg-dna__now">
            <span className="rg-dna__y">2025</span>
            Cartier Rogue: from coronation to self-declaration.
          </li>
        </ol>
        <p className="rg-dna__principles">
          The brand DNA it builds on, in Cartier’s four creation principles: purity of line, accuracy of shape, precision of proportion, precious details.
        </p>
      </section>

      <section className="rg-band rg-band--ink" aria-labelledby="rg-look">
        <h2 id="rg-look" className="rg-h2">
          The look
        </h2>
        <p className="rg-sub">Flip through the art direction boards.</p>
        <Boards />
      </section>

      <section className="rg-band rg-band--cream" aria-labelledby="rg-roll">
        <h2 id="rg-roll" className="rg-h2">
          The rollout
        </h2>
        <p className="rg-sub">Four phases, from first image to the street. Pick a phase, then a touchpoint.</p>
        <Rollout />
      </section>

      <section className="rg-band rg-band--rouge" aria-labelledby="rg-next">
        <div className="rg-next">
          <img src={web("art-maybach-boutique.webp")} alt="A Maybach with its door open showing a Cartier display inside" loading="lazy" />
          <div>
            <h2 id="rg-next" className="rg-h2">
              Where it led
            </h2>
            <p>
              The Maybach × Cartier mobile galleries were one activation among many here. In the second direction they became the whole idea: a
              co-created Cartier × Mercedes-Maybach launch built around one car and one watch.
            </p>
            <Link className="rg-btn rg-btn--light" to={MAYBACH_PATH}>
              Open Concours de Formes
            </Link>
          </div>
        </div>
      </section>

      <section className="rg-band rg-band--cream" aria-labelledby="rg-role">
        <h2 id="rg-role" className="rg-h2">
          Who did what
        </h2>
        <div className="rg-roles">
          <div>
            <h3>Shreyash Ojha</h3>
            <ul>
              <li>All campaign video: product clips, brand story films and activation videos</li>
              <li>The campaign website mockup</li>
            </ul>
          </div>
          <div>
            <h3>Together</h3>
            <ul>
              <li>Creative direction, brand narrative and the campaign framework</li>
              <li>Final review and edits</li>
            </ul>
          </div>
          <div>
            <h3>Ms. Jagmehak</h3>
            <ul>
              <li>Moodboards and presentation assembly</li>
              <li>Out-of-home: billboards, bus shelters and editorial placements</li>
              <li>Airport digital mockups</li>
            </ul>
          </div>
        </div>
        <div className="rg-ctas">
          <a className="rg-btn" href={DECK} target="_blank" rel="noreferrer">
            Open the deck <span className="rg-btn__meta">PDF, 26 pages</span>
          </a>
          <a className="rg-btn rg-btn--ghost" href={FILM} target="_blank" rel="noreferrer">
            Watch the film
          </a>
        </div>
      </section>
    </article>
  );
}
