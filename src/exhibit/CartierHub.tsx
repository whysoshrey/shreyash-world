import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/projects";
import { MAYBACH_PATH, ROGUE_PATH } from "../lib/nav";
import { THEME, usePageTheme } from "./theme";
import "./cartier-hub.css";

type Key = "rogue" | "concours";

const DIRECTIONS: { key: Key; to: string; name: string; line: string; text: string; img: string; alt: string; facts: [string, string][] }[] = [
  {
    key: "rogue",
    to: ROGUE_PATH,
    name: "Cartier Rogue",
    line: "Power doesn’t look like it used to, but it still wears Cartier.",
    text: "A campaign that recasts the jeweller of kings for a new sovereign: royalty that is earned, not inherited.",
    img: "/assets/web/art-keyart-mask.webp",
    alt: "Cartier Rogue key art: a model in a jewelled mask holding a raw crystal",
    facts: [
      ["Speaks to", "Cultural renegades, creatives and rule-breakers"],
      ["Hero product", "The Palisade Jewel Bracelet"],
      ["Goes out through", "Film, lookbook, billboards, airports, AR and a website"],
    ],
  },
  {
    key: "concours",
    to: MAYBACH_PATH,
    name: "Concours de Formes",
    line: "Two roadsters. One for the wrist, one for the road.",
    text: "A Cartier × Mercedes-Maybach pop-up in three acts that puts the clients of each house in front of the other.",
    img: "/concours/hero.webp",
    alt: "Concept render of the Concours de Formes exhibit frontage at dusk",
    facts: [
      ["Speaks to", "Clients of both houses, and Frieze-week New York"],
      ["Hero product", "The Cartier Roadster, paired with a Maybach SL 680"],
      ["Goes out through", "A filmed convoy, a five-room exhibit and an invite-only salon"],
    ],
  },
];

export function CartierHub() {
  const root = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<Key | null>(null);
  usePageTheme(hover ? THEME[hover] : null, root);

  return (
    <article ref={root} className={`gtm${hover ? ` gtm--${hover}` : ""}`}>
      <header className="gtm__head">
        <h1 className="gtm__title">Cartier GTM Redirection</h1>
        <p className="gtm__lede">
          Two go-to-market directions for Cartier from one Parsons School of Design project, both asking how the Maison reaches a new generation of
          luxury clients. One answers with a campaign, the other with a room.
        </p>
      </header>

      <div className="gtm__doors" onMouseLeave={() => setHover(null)}>
        {DIRECTIONS.map((d) => (
          <Link
            key={d.key}
            to={d.to}
            className={`gtmDoor gtmDoor--${d.key}${hover && hover !== d.key ? " is-dim" : ""}`}
            onMouseEnter={() => setHover(d.key)}
            onFocus={() => setHover(d.key)}
            onBlur={() => setHover(null)}
          >
            <span className="gtmDoor__img">
              <img src={asset(d.img)} alt={d.alt} />
            </span>
            <span className="gtmDoor__body">
              <span className="gtmDoor__name">{d.name}</span>
              <span className="gtmDoor__line">{d.line}</span>
              <span className="gtmDoor__text">{d.text}</span>
              <dl className="gtmDoor__facts">
                {d.facts.map(([k, v]) => (
                  <span key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </span>
                ))}
              </dl>
              <span className="gtmDoor__cta">Open {d.name}</span>
            </span>
          </Link>
        ))}
      </div>

      <section className="gtm__link" aria-labelledby="gtm-link">
        <h2 id="gtm-link" className="gtm__h2">
          How the two connect
        </h2>
        <p>
          Cartier Rogue came first, in February 2025. One of its activations sent a fleet of Maybachs out as mobile Cartier galleries. That tie-in
          became the whole of the second direction: Concours de Formes drops the street campaign and builds a co-created launch around one car and one
          watch, with a budget, permits and a number it is judged on.
        </p>
      </section>
    </article>
  );
}
