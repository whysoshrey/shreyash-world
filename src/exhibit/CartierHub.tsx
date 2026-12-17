import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/projects";
import { MAYBACH_PATH, ROGUE_PATH } from "../lib/nav";
import { THEME, usePageTheme } from "./theme";
import "./cartier-hub.css";

type Key = "rogue" | "concours";

export function CartierHub() {
  const root = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<Key | null>(null);
  usePageTheme(hover ? THEME[hover] : null, root);

  const door = (key: Key) => ({
    onMouseEnter: () => setHover(key),
    onFocus: () => setHover(key),
    onBlur: () => setHover(null),
  });

  return (
    <article ref={root} className={`gtm${hover ? ` gtm--${hover}` : ""}`}>
      <header className="gtm__head">
        <h1 className="gtm__title">From a campaign to a fitting</h1>
        <p className="gtm__lede">
          I rebuilt a Parsons School of Design team campaign for Cartier around one question: would showing how a Cartier watch borrows from a car
          bring more people who have never bought a Cartier watch into a boutique to try one on?
        </p>
        <p className="gtm__status">
          Independent concept, not commissioned by Cartier or Mercedes-Maybach. Parsons team project, February 2025; personal rebuild, 2026. Every
          commercial figure is a planning assumption.
        </p>
      </header>

      <div className="gtm__doors" onMouseLeave={() => setHover(null)}>
        <Link to={MAYBACH_PATH} className={`gtmDoor gtmDoor--concours gtmDoor--lead${hover === "rogue" ? " is-dim" : ""}`} {...door("concours")}>
          <span className="gtmDoor__img">
            <img src={asset("/concours/cradle-render.webp")} alt="Concept render: a Cartier Roadster set into the dashboard of a Maybach SL 680, ready to be lifted out" />
          </span>
          <span className="gtmDoor__body">
            <span className="gtmDoor__tag">The current proposal · 2026</span>
            <span className="gtmDoor__name">Concours de Formes</span>
            <span className="gtmDoor__line">Two Roadsters. One for the wrist, one for the road.</span>
            <span className="gtmDoor__text">
              A Cartier Roadster sits in the dashboard of a Maybach SL 680. A specialist lifts it out and fits it to a visitor’s wrist, and the visit
              ends at a boutique booking.
            </span>
            <dl className="gtmDoor__facts">
              <span>
                <dt>Primary customer</dt>
                <dd>Maybach-invited prospects who have never bought a Cartier watch</dd>
              </span>
              <span>
                <dt>Hero product</dt>
                <dd>The Cartier Roadster, returned in 2026</dd>
              </span>
              <span>
                <dt>My role</dt>
                <dd>Concept lead: research, experience design, art direction, feasibility and film</dd>
              </span>
            </dl>
            <span className="gtmDoor__cta">Open Concours de Formes</span>
          </span>
        </Link>

        <Link to={ROGUE_PATH} className={`gtmDoor gtmDoor--rogue gtmDoor--side${hover === "concours" ? " is-dim" : ""}`} {...door("rogue")}>
          <span className="gtmDoor__img">
            <img src={asset("/assets/web/art-bracelet-wrist.webp")} alt="The Palisade Jewel Bracelet worn on the wrist" />
          </span>
          <span className="gtmDoor__body">
            <span className="gtmDoor__tag">Where it started · team campaign, 2025</span>
            <span className="gtmDoor__name">Cartier Rogue</span>
            <span className="gtmDoor__line">Power doesn’t look like it used to, but it still wears Cartier.</span>
            <span className="gtmDoor__text">
              Our class campaign for a proposed Palisade bracelet, with Ms. Jagmehak. Shown as we submitted it, with what I kept, what I cut and why.
            </span>
            <span className="gtmDoor__cta">Open Cartier Rogue</span>
          </span>
        </Link>
      </div>

      <section className="gtm__link" aria-labelledby="gtm-link">
        <h2 id="gtm-link" className="gtm__h2">
          How one led to the other
        </h2>
        <p>
          In our original campaign, we proposed using Maybachs as mobile jewellery galleries, one activation among many. In the rebuild I wanted the
          car to explain the watch. I kept the filmed arrival for press, moved the design comparison indoors and made a fitting the next step. That
          changed the business question from who might notice Cartier to who would actually visit a boutique.
        </p>
        <p className="gtm__bridge">I use product and retail data to decide what a campaign should ask a shopper to do. This project is where I learned to start from that ask.</p>
      </section>
    </article>
  );
}
