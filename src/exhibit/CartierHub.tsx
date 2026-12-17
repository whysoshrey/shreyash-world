import { useRef } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/projects";
import { MAYBACH_PATH, ROGUE_PATH } from "../lib/nav";
import { THEME, usePageTheme } from "./theme";
import { CONCOURS_DECK, CONCOURS_DECK_PAGES } from "./ConcoursExhibit";
import "./cartier-case.css";

const pic = (f: string) => asset(`/cartier/${f}.webp`);

export function CartierHub() {
  const root = useRef<HTMLElement>(null);
  usePageTheme(THEME.concours, root);

  return (
    <article ref={root} className="cc">
      <header className="cc-sec cc-sec--flush cc-hubhead">
        <p className="cc-hero__kicker">Cartier GTM Redirection</p>
        <h1 className="cc-display cc-hubhead__title">
          From a campaign
          <span className="cc-hero__line">to a fitting.</span>
        </h1>
        <div className="cc-split cc-hubhead__body">
          <p className="cc-lead">
            These are two campaigns for Cartier. The first, a 2025 team project, built a world around a bracelet. The second is my rebuild, and it tests whether a
            car can explain a watch well enough that someone who has never bought a Cartier watch books a fitting.
          </p>
          <div>
            <p className="cc-body">
              Both are independent concepts from Digital Studio and Branding at Parsons School of Design. Neither Cartier nor Mercedes-Benz commissioned them, and
              every commercial figure is a planning assumption.
            </p>
            <div className="cc-actions">
              <a className="cc-btn" href={CONCOURS_DECK} target="_blank" rel="noreferrer">
                Campaign deck <small>PDF, {CONCOURS_DECK_PAGES} pages</small>
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="cc-sec cc-hubdoors" aria-label="The two campaigns">
        <Link to={MAYBACH_PATH} className="cc-door cc-door--lead">
          <span className="cc-door__img">
            <img src={pic("dashboard")} alt="The steel Cartier Roadster in a gold cradle in the dashboard of a Maybach SL 680 at dusk" />
          </span>
          <span className="cc-door__body">
            <span className="cc-label">The launch plan, 2026</span>
            <span className="cc-door__name">Concours de Formes</span>
            <span className="cc-door__line">Two Roadsters. One for the wrist, one for the road.</span>
            <span className="cc-body">
              A Cartier × Mercedes-Maybach launch for the 2026 Roadster: a watch set into a Maybach’s dashboard, lifted out and fitted to your wrist, with a boutique
              booking as the next step.
            </span>
            <span className="cc-door__meta">My role: concept lead, from strategy to art direction</span>
            <span className="cc-next__go">Open the case study</span>
          </span>
        </Link>
        <Link to={ROGUE_PATH} className="cc-door">
          <span className="cc-door__img">
            <img src={pic("earned-moment")} alt="An artist takes down the poster from her first solo show, a gold bracelet on her wrist" />
          </span>
          <span className="cc-door__body">
            <span className="cc-label">Where it started, 2025</span>
            <span className="cc-door__name">Cartier Rogue</span>
            <span className="cc-door__line">Power doesn’t look like it used to, but it still wears Cartier.</span>
            <span className="cc-body">Our team campaign for a Palisade bracelet, as submitted, and how I would run it now.</span>
            <span className="cc-next__go">Open the campaign</span>
          </span>
        </Link>
      </section>
    </article>
  );
}
