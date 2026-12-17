import { useRef } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/projects";
import { MAYBACH_PATH } from "../lib/nav";
import { THEME, usePageTheme } from "./theme";
import "./cartier-case.css";

/*
 * Cartier Rogue: the 2025 team campaign, shown as submitted, then how I would run it now.
 */

const DECK = asset("/rogue/Cartier_Rogue_deck.pdf");
const FILM = "https://www.youtube.com/watch?v=IQGZCsvl9MM";
const web = (f: string) => asset(`/assets/web/${f}`);
const rg = (f: string) => asset(`/rogue/${f}`);
const pic = (f: string) => asset(`/cartier/${f}.webp`);

const SHIFTS = [
  { from: "Castles", to: "Concrete jungles" },
  { from: "Coronation", to: "Self-declaration" },
  { from: "Polished", to: "Powerfully raw" },
];

const PHASES = [
  { k: "Tease", t: "Key art comes first: a jewelled mask, a raw crystal and a crowned panther, shown before the story is told.", f: web("art-keyart-mask.webp"), alt: "Key art: a model in a jewelled mask holding a raw crystal" },
  { k: "Reveal", t: "The brand film and the campaign ad introduce the new sovereign on city streets.", f: web("art-film-rogue.webp"), alt: "Film still: a young man in a cap and tracksuit on a city street" },
  { k: "Amplify", t: "Out-of-home in global cities: Times Square, tower wraps, bus shelters and airport screens.", f: web("art-times-square.webp"), alt: "The Cartier Rogue billboard in Times Square" },
  { k: "Activate", t: "A Snap AR lens, an AR treasure hunt and Maybachs parked as mobile Cartier galleries in luxury districts.", f: web("art-maybach-boutique.webp"), alt: "A Maybach with its door open, a Cartier display inside" },
];

export function RogueExhibit() {
  const root = useRef<HTMLElement>(null);
  usePageTheme(THEME.rogue, root);

  return (
    <article className="cc cc--rogue" ref={root}>
      <header className="cc-hero">
        <img className="cc-hero__img" src={pic("palisade")} alt="A gold bracelet of angular chevron links set with diamonds, on black velvet" style={{ objectPosition: "center 55%" }} />
        <p className="cc-hero__credit">Concept render, 2026</p>
        <div className="cc-hero__copy">
          <div>
            <p className="cc-hero__kicker">Cartier Rogue, a team campaign for Cartier</p>
            <h1 className="cc-display cc-hero__title">
              Cartier Rogue
              <span className="cc-hero__line">Power doesn’t look like it used to, but it still wears Cartier.</span>
            </h1>
          </div>
          <div className="cc-hero__aside">
            <p>Our February 2025 class campaign for a proposed Palisade bracelet, shown as we submitted it, followed by how I would run it today.</p>
            <div className="cc-actions">
              <a className="cc-btn" href={DECK} target="_blank" rel="noreferrer">
                Original deck <small>PDF, 26 pages</small>
              </a>
              <a className="cc-btn cc-btn--line" href={FILM} target="_blank" rel="noreferrer">
                Watch the film
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="cc-sec cc-sec--flush" aria-labelledby="rg-overview">
        <div className="cc-split">
          <div>
            <h2 id="rg-overview" className="cc-h2">
              Cartier’s royal heritage, worn by people who make their own status.
            </h2>
            <p className="cc-lead">
              Rogue retold the jeweller of kings for a generation that declares its own status. The campaign ran across editorial, out-of-home, digital and live
              activations, all built around one piece of jewellery.
            </p>
          </div>
          <dl className="cc-facts">
            <div>
              <dt>The brief</dt>
              <dd>Digital Studio and Branding, Parsons School of Design, Prof. Hitha Prabhakar. February 2025.</dd>
            </div>
            <div>
              <dt>Audience</dt>
              <dd>“The new sovereign”: creatives and rule-breakers who wear their identity like a crown.</dd>
            </div>
            <div>
              <dt>Hero product</dt>
              <dd>The Palisade Jewel Bracelet, a proposed piece with angular links.</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>Shreyash Ojha and Ms. Jagmehak. I made all the campaign video and the website mockup; we shared creative direction.</dd>
            </div>
            <div>
              <dt>Channels</dt>
              <dd>Key art, brand film, global out-of-home, a campaign site, AR and live activations.</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Class project. A concept, not commissioned by Cartier.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="cc-sec cc-sec--ivory" aria-labelledby="rg-idea">
        <div className="cc-split">
          <div>
            <span className="cc-label">The idea</span>
            <h2 id="rg-idea" className="cc-h2">
              From coronation to self-declaration.
            </h2>
          </div>
          <p className="cc-body">
            Cartier’s story is one of royalty. Louis-François Cartier founded the house in 1847, and in 1902 King Edward VII called it “jeweller of kings, and the king
            of jewellers”. Rogue keeps the craft, which rests on Cartier’s four creation principles of line, shape, proportion and detail, and gives the crown to a new kind of
            wearer.
          </p>
        </div>
        <div className="cc-aud">
          {SHIFTS.map((s) => (
            <div key={s.from}>
              <p className="cc-shift__from">{s.from}</p>
              <h3 className="cc-h3 cc-shift__to">{s.to}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="cc-sec cc-sec--flush" aria-labelledby="rg-look">
        <span className="cc-label">The look</span>
        <h2 id="rg-look" className="cc-h2">
          Art direction, as we submitted it.
        </h2>
        <div className="cc-gallery">
          <figure className="cc-g-4">
            <img src={web("art-keyart-mask.webp")} alt="Key art: a model in a jewelled mask holding a raw crystal" loading="lazy" />
          </figure>
          <figure className="cc-g-8">
            <img src={web("rogue-1.webp")} alt="Campaign still: crowned models in sunglasses on a city street" loading="lazy" />
          </figure>
          <figure className="cc-g-6">
            <img src={web("rogue-4.webp")} alt="Campaign still: a model in a jewelled headdress beside a man in a patterned jacket" loading="lazy" />
          </figure>
          <figure className="cc-g-6">
            <img src={web("rogue-5.webp")} alt="Campaign still: a model in a jewelled crown and red veil on a city street" loading="lazy" />
          </figure>
          <figure className="cc-g-3">
            <img src={rg("lookbook-1.webp")} alt="Lookbook cover: Cartier Rogue" loading="lazy" />
          </figure>
          <figure className="cc-g-3">
            <img src={rg("lookbook-2.webp")} alt="Lookbook spread: Concrete Heirloom" loading="lazy" />
          </figure>
          <figure className="cc-g-3">
            <img src={rg("lookbook-3.webp")} alt="Lookbook spread: Velvet Rebellion" loading="lazy" />
          </figure>
          <figure className="cc-g-3">
            <img src={web("art-mood-red.webp")} alt="Mood image: a figure in motion in red and gold" loading="lazy" />
          </figure>
        </div>
        <p className="cc-cap">2025 campaign imagery and lookbook, made by the team for the class project.</p>
      </section>

      <section className="cc-sec" aria-labelledby="rg-roll">
        <span className="cc-label">The rollout</span>
        <h2 id="rg-roll" className="cc-h2">
          Four phases, from first image to the street.
        </h2>
        <div className="cc-phases">
          {PHASES.map((p, i) => (
            <div key={p.k}>
              <span className="cc-act__n">{i + 1}</span>
              <h3 className="cc-h3">{p.k}</h3>
              <p>{p.t}</p>
              <img src={p.f} alt={p.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="cc-sec cc-sec--garnet" aria-labelledby="rg-now">
        <div className="cc-split">
          <div>
            <span className="cc-label">How I would run it now</span>
            <h2 id="rg-now" className="cc-h2">
              Today I would follow one bracelet to a booking.
            </h2>
          </div>
          <p className="cc-lead">
            Looking back in 2026, the campaign had a strong mood and too many places to spend money, and it never showed the same bracelet twice. I redrew the
            Palisade as one consistent design and rebuilt the story around a single moment.
          </p>
        </div>
        <div className="cc-gallery">
          <figure className="cc-g-8">
            <img src={pic("earned-moment")} alt="An artist takes down the poster from her first solo show, the gold bracelet on her wrist" loading="lazy" />
          </figure>
          <figure className="cc-g-4">
            <img src={pic("palisade-wrist")} alt="The gold Palisade bracelet on a wrist resting on a paint-flecked table" loading="lazy" />
          </figure>
        </div>
        <p className="cc-cap">Concept renders, 2026, generated with ChatGPT image generation from my prompts and art direction.</p>
        <div className="cc-role cc-role--three">
          <div>
            <h3 className="cc-h3">Mark an achievement</h3>
            <p>
              “Rebellion” is hard to own, because Cartier already plays the classic against the unconventional in Clash de Cartier. The film follows one moment
              instead: an artist takes down the poster from her first solo show and closes the Palisade clasp. The bracelet marks what she has achieved.
            </p>
          </div>
          <div>
            <h3 className="cc-h3">Keep the bracelet in view until the booking</h3>
            <p>
              The tease shows one link in close-up. The reveal shows one wrist and names the product. The invitation asks people to reserve a Palisade fitting, and
              one boutique adviser follows up. Each step has a measure: recall, product naming, bookings by source and attendance.
            </p>
          </div>
          <div>
            <h3 className="cc-h3">Spend in fewer places</h3>
            <p>
              Fund the creator film, one local display and the fitting page first. Airports, the AR treasure hunt and the drops wait until each can show which new
              customers it reaches. The parked Maybach gallery became its own idea.
            </p>
          </div>
        </div>
      </section>

      <section className="cc-sec cc-sec--flush" aria-labelledby="rg-next">
        <Link to={MAYBACH_PATH} className="cc-next">
          <img src={pic("dashboard")} alt="The steel Cartier Roadster in a gold cradle in a Maybach dashboard at dusk" loading="lazy" />
          <span className="cc-next__body">
            <span className="cc-label">Where it led</span>
            <span id="rg-next" className="cc-next__title">
              Concours de Formes
            </span>
            <span className="cc-body">
              In 2025 we proposed Maybachs as mobile jewellery galleries, one activation among many. In my rebuild the car explains the product: a Roadster is
              lifted out of the dashboard and fitted to the wrist.
            </span>
            <span className="cc-next__go">Open Concours de Formes</span>
          </span>
        </Link>
      </section>
    </article>
  );
}
