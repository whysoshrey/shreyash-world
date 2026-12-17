import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { asset } from "../lib/projects";
import { ROGUE_PATH } from "../lib/nav";
import "./cartier-case.css";
import { THEME, usePageTheme } from "./theme";

/*
 * Concours de Formes: the case study page. The full detail (budget lines, capacity, gates, risks,
 * sources) lives in the downloadable deck; this page tells the story and shows the work.
 */

export const CONCOURS_DECK = asset("/cartier/Concours_de_Formes_Campaign_Deck.pdf");
export const CONCOURS_DECK_PAGES = 26;
const FILM = "https://www.youtube.com/watch?v=6uw1hpW63Cg";
const pic = (f: string) => asset(`/cartier/${f}.webp`);

const BOARD = [
  { f: "dashboard", t: "0–4s", k: "On the dashboard.", d: "The Roadster sits upright in a brushed-gold cradle between the SL 680’s air vents.", alt: "The steel Cartier Roadster seated in a gold cradle in the dashboard of a Maybach SL 680 at dusk" },
  { f: "lift", t: "4–8s", k: "The lift.", d: "A Cartier specialist lifts it out. The bracelet falls open.", alt: "A white-gloved hand lifting the Roadster out of the dashboard cradle" },
  { f: "wrist", t: "8–12s", k: "On the wrist.", d: "The clasp closes beside the car’s red door.", alt: "A specialist closing the Roadster’s bracelet on a guest’s wrist beside the car door" },
  { f: "cradle", t: "12–15s", k: "The empty cradle.", d: "It stays lit, so passengers know the watch is being worn. End line: Two Roadsters.", alt: "The empty gold cradle glowing in the dashboard, the watch’s outline engraved on its back plate" },
];

const YEARS = [
  { y: "1907", t: "Cartier makes a dashboard clock for a car, one of its early timepieces." },
  { y: "1909", t: "Cartier opens in New York. The same year, Wilhelm and Karl Maybach found the company that became Maybach." },
  { y: "2002", t: "Cartier launches the Roadster, drawn from 1950s sports cars." },
  { y: "2003", t: "Maybach fields its own team at the Cartier Polo World Cup on Snow in St. Moritz." },
  { y: "2026", t: "The Roadster returns in April, redesigned with four rivets on its bezel." },
];

const ROOMS = [
  { n: "0", k: "Façade and arrival", d: "The Concours Car seen through one tall window. The convoy ends here." },
  { n: "I", k: "Parallel Lives", d: "Two histories side by side: the 1907 clock, 1909, St. Moritz 2003." },
  { n: "II", k: "The Comparison Spine", d: "Car parts beside watch parts at hand height, so each pair is compared up close." },
  { n: "III", k: "The Concours Car", d: "The one-off SL 680 and a brass dial that turns a speedometer into the Roadster’s face." },
  { n: "IV", k: "The Fitting Bar", d: "A specialist fits the Roadster. The visit is built to end here, with a booking." },
];

const SPEC: [string, string][] = [
  ["Dash cradle", "A brushed-gold mount in the dashboard holds a Cartier Roadster. The owner lifts it out and wears it."],
  ["Paired watch", "A numbered Roadster engraved with the car’s build number."],
  ["Glovebox", "Lined in Cartier red with a gold-tooled border, like the red box."],
  ["Interior codes", "Stitching that traces the tonneau curve; brushed rivets on the console."],
  ["Display", "A Cartier theme for the car’s screen: Roman numerals and sword hands."],
  ["Edition", "One show car, then 25 client cars, each with its paired watch. Commissioned through MANUFAKTUR, Maybach’s personalisation programme."],
];

const GATES = [
  { d: "31 Jan 2027", k: "Gate 1", t: "Both houses commit in writing; Mercedes-Benz and Richemont clear the IWC question.", gate: true },
  { d: "Feb–Mar 2027", k: "Pilot", t: "One comparison table and a fitting in an existing Cartier space, against a standard invitation." },
  { d: "16 Apr 2027", k: "Gate 2", t: "The pilot beats the standard invitation; venue signed, permits filed.", gate: true },
  { d: "12–16 May 2027", k: "New York", t: "Frieze week: convoy, five-room exhibit, three salon evenings." },
  { d: "30 Jun 2027", k: "Gate 3", t: "Paris only if consultations and edition reservations hit target.", gate: true },
  { d: "October 2027", k: "Paris", t: "Art Basel Paris week." },
  { d: "2028", k: "Milan", t: "Milan Design Week, decided after Paris." },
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
    <article className="cc" ref={root}>
      <header className="cc-hero">
        <img className="cc-hero__img" src={pic("dashboard")} alt="The steel Cartier Roadster seated in a gold cradle in the dashboard of a Maybach SL 680 at dusk" />
        <p className="cc-hero__credit">Concept render</p>
        <div className="cc-hero__copy">
          <div>
            <p className="cc-hero__kicker">Concours de Formes, a Cartier × Mercedes-Maybach launch concept</p>
            <h1 className="cc-display cc-hero__title">
              Two Roadsters.
              <span className="cc-hero__line">One for the wrist, one for the road.</span>
            </h1>
          </div>
          <div className="cc-hero__aside">
            <p>The Cartier Roadster was drawn from 1950s sports cars. This campaign launches it beside one: a watch set into a Maybach’s dashboard, lifted out and fitted to your wrist.</p>
            <div className="cc-actions">
              <a className="cc-btn" href={CONCOURS_DECK} target="_blank" rel="noreferrer">
                Campaign deck <small>PDF, {CONCOURS_DECK_PAGES} pages</small>
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="cc-sec cc-sec--flush" aria-labelledby="cc-overview">
        <div className="cc-split">
          <div>
            <h2 id="cc-overview" className="cc-h2">
              A launch built to end at a fitting.
            </h2>
            <p className="cc-lead">
              Concours de Formes pairs the 2026 Cartier Roadster with the Mercedes-Maybach SL 680: a filmed convoy, a five-room exhibit in New York and an
              invite-only salon, all leading to the same moment, the watch on your wrist and a boutique appointment booked.
            </p>
          </div>
          <dl className="cc-facts">
            <div>
              <dt>The brief</dt>
              <dd>An experiential campaign for one brand, with a partner that completes it. Digital Studio and Branding, Parsons School of Design, Prof. Hitha Prabhakar.</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>Concept lead: research and feasibility, the experience, art direction, the 2025 film and the 2026 rebuild.</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>Ms. Jagmehak, presentation assembly and out-of-home mockups, on the 2025 class project.</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>Class project, 16 February 2025. Rebuilt as a launch plan, 2026.</dd>
            </div>
            <div>
              <dt>Market</dt>
              <dd>New York, Frieze week, May 2027; Paris and Milan only if New York earns them.</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Independent concept. Not commissioned by Cartier or Mercedes-Benz. Every commercial figure is a planning assumption.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="cc-sec cc-sec--ivory" aria-labelledby="cc-insight">
        <div className="cc-split">
          <div>
            <span className="cc-label">The insight</span>
            <h2 id="cc-insight" className="cc-h2">
              Watches are bought on the wrist. The Roadster’s best story is too small to see on a screen.
            </h2>
          </div>
          <div>
            <p className="cc-body">
              The Roadster’s dial borrows a speedometer’s railway track; its date lens is shaped like a headlamp. At 35 to 39 millimetres across, none of that reads in a
              social post. It reads in the hand, next to the car it came from.
            </p>
            <p className="cc-body">
              So the objective is not awareness. It is to bring people who have never bought a Cartier watch to a fitting, and measure how many go on to book a
              boutique consultation.
            </p>
          </div>
        </div>
        <div className="cc-stats">
          <p className="cc-stat">
            <span className="cc-stat__n">60%+</span>
            <span className="cc-stat__t">of watch buyers buy in store.</span>
          </p>
          <p className="cc-stat">
            <span className="cc-stat__n">51%</span>
            <span className="cc-stat__t">say trying a watch on is the main reason to buy in store.</span>
          </p>
          <p className="cc-stat">
            <span className="cc-stat__n">44%</span>
            <span className="cc-stat__t">value the advice and personal attention they get there.</span>
          </p>
        </div>
        <p className="cc-cap">Deloitte Swiss Watch Industry Study 2025 (8 October 2025), consumer survey; shares of all respondents.</p>
      </section>

      <section className="cc-sec cc-sec--flush" aria-labelledby="cc-idea" id="idea">
        <div className="cc-split">
          <div>
            <span className="cc-label">The idea</span>
            <h2 id="cc-idea" className="cc-h2">
              A watch you lift out of a car.
            </h2>
          </div>
          <p className="cc-lead">
            A one-off SL 680 carries a Roadster in its dashboard. A specialist lifts it out and fits it to your wrist. That single gesture is the film, the
            exhibit’s climax and the reason to book.
          </p>
        </div>
        <ol className="cc-board" aria-label="Fifteen-second film storyboard">
          {BOARD.map((b) => (
            <li key={b.f}>
              <img src={pic(b.f)} alt={b.alt} loading="lazy" />
              <div className="cc-board__meta">
                <span className="cc-board__t">{b.t}</span>
                <p className="cc-board__d">
                  <strong>{b.k}</strong> {b.d}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="cc-note">
          The closest precedent is Rolls-Royce’s Boat Tail, whose BOVET timepieces move between dashboard and wrist after three years in development. That was a
          private commission for one owner. Concours de Formes makes the same gesture public, and ends it at a fitting anyone invited can book.
        </p>
      </section>

      <section className="cc-sec" aria-labelledby="cc-why">
        <div className="cc-split">
          <div>
            <span className="cc-label">Why these two</span>
            <h2 id="cc-why" className="cc-h2">
              One design language, at two scales.
            </h2>
          </div>
          <p className="cc-lead">
            Cartier calls itself a watchmaker of shapes; Maybach builds its cars around the same restraint. Every room in the exhibit pairs a Maybach part with the
            Roadster detail it echoes, so visitors reach the conclusion themselves.
          </p>
        </div>
        <div className="cc-pairs">
          <div className="cc-pair">
            <figure className="cc-bleed">
              <img src={pic("headlamp")} alt="Macro of the SL 680’s round chrome-ringed headlamp" loading="lazy" />
              <figcaption className="cc-pair__sub">The car: headlamp</figcaption>
            </figure>
            <figure className="cc-bleed">
              <img src={pic("date-lens")} alt="Macro of the Roadster’s domed date lens over the 18" loading="lazy" />
              <figcaption className="cc-pair__sub">The watch: date lens</figcaption>
            </figure>
            <div className="cc-pair__text">
              <h3 className="cc-h3">Headlamp and date lens</h3>
              <p className="cc-body">Domed glass on both. One lights the road; the other enlarges the date.</p>
            </div>
          </div>
          <div className="cc-pair">
            <figure className="cc-bleed">
              <img src={pic("speedometer")} alt="Macro of a chrome-rimmed analogue speedometer" loading="lazy" />
              <figcaption className="cc-pair__sub">The car: speedometer</figcaption>
            </figure>
            <figure className="cc-bleed">
              <img src={pic("dial")} alt="Macro of the Roadster’s dial: blue Roman numerals over a railway minute track" loading="lazy" />
              <figcaption className="cc-pair__sub">The watch: dial track</figcaption>
            </figure>
            <div className="cc-pair__text">
              <h3 className="cc-h3">Speedometer and dial</h3>
              <p className="cc-body">A railway scale on both, made to be read at a glance.</p>
            </div>
          </div>
        </div>
        <ol className="cc-years" aria-label="Shared history">
          {YEARS.map((y) => (
            <li key={y.y}>
              <b>{y.y}</b>
              {y.t}
            </li>
          ))}
        </ol>
        <p className="cc-cap">Shared moments, not a partnership: they make the pairing credible. Sources in the deck’s appendix.</p>
      </section>

      <section className="cc-sec cc-sec--flush" aria-labelledby="cc-exp" id="concours">
        <figure className="cc-bleed" style={{ margin: "0 calc(-1 * var(--pad))" }}>
          <img src={pic("facade")} alt="An ivory stone gallery on a wet New York street at dusk; the red SL 680 lit behind one tall window" loading="lazy" />
          <figcaption className="cc-cap">Concept render. The exhibit’s frontage on the West Side, read from across the street.</figcaption>
        </figure>
        <div className="cc-split" style={{ marginTop: "clamp(56px, 7vw, 104px)" }}>
          <div>
            <span className="cc-label">The experience</span>
            <h2 id="cc-exp" className="cc-h2">
              Three acts, one week in May.
            </h2>
          </div>
          <p className="cc-lead">
            New York, Frieze week, 12–16 May 2027. The city’s collectors are already out looking at objects; the exhibit gives them one more, and a reason to
            stay twenty minutes.
          </p>
        </div>

        <div className="cc-act">
          <div className="cc-act__text">
            <span className="cc-act__n">Act I</span>
            <h3 className="cc-h3">The Convoy</h3>
            <p className="cc-body">
              Press and invited clients arrive in chauffeured Maybachs. The Concours Car comes last and is unveiled at the door, filmed for the launch film and
              social. The route is set with the NYPD and the city’s film office; a filmed run on a quieter day is the fallback.
            </p>
          </div>
          <figure className="cc-bleed">
            <img src={pic("convoy")} alt="Two black Maybach saloons and the red SL 680 pulling up to the gallery at blue hour" loading="lazy" />
          </figure>
        </div>

        <div className="cc-act cc-act--flip">
          <div className="cc-act__text">
            <span className="cc-act__n">Act II</span>
            <h3 className="cc-h3">The Exhibit</h3>
            <p className="cc-body">Free, timed entry. Five rooms in twenty minutes, every room a pair.</p>
            <ol className="cc-rooms">
              {ROOMS.map((r) => (
                <li key={r.n}>
                  <span>{r.n}</span>
                  <span>
                    <b>{r.k}</b>
                    {r.d}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <figure className="cc-bleed">
              <img src={pic("room-ii")} alt="Room II: a headlamp, the date lens, a speedometer and the dial on a long black shelf; a visitor in a camel coat leans in" loading="lazy" />
              <figcaption className="cc-cap">Room II, the Comparison Spine.</figcaption>
            </figure>
            <div className="cc-trio cc-trio--two">
              <figure>
                <img src={pic("room-iii")} alt="Room III: the SL 680 on a burgundy plinth; a hand turns a brass dial" loading="lazy" />
                <figcaption className="cc-cap">Room III. Turning the dial morphs a speedometer into the Roadster’s face.</figcaption>
              </figure>
              <figure>
                <img src={pic("room-iv")} alt="Room IV: a specialist fits the Roadster on a guest’s wrist at a leather bar" loading="lazy" />
                <figcaption className="cc-cap">Room IV, the Fitting Bar. Forty-five minutes with a specialist, by booking.</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="cc-act">
          <div className="cc-act__text">
            <span className="cc-act__n">Act III</span>
            <h3 className="cc-h3">The Salon</h3>
            <p className="cc-body">
              Three invite-only evenings for clients of both houses: dinner, the Concours Edition, private fittings and test-drive bookings. Guests are introduced
              to the other house only if they opt in.
            </p>
          </div>
          <figure className="cc-bleed">
            <img src={pic("salon")} alt="A candlelit dinner; a guest holds out her wrist to show the Roadster" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="cc-sec cc-sec--garnet" aria-labelledby="cc-object">
        <div className="cc-split">
          <div>
            <span className="cc-label">The hero object</span>
            <h2 id="cc-object" className="cc-h2">
              The Concours Car: a one-off SL 680 with Cartier inside.
            </h2>
            <img className="cc-object__img" src={pic("cradle")} alt="Close-up of the empty gold dashboard cradle" loading="lazy" />
          </div>
          <div>
            <dl className="cc-spec">
              {SPEC.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="cc-cap">
              All Cartier elements and the edition size are proposals. A removable watch in a car cabin needs Mercedes-Benz engineering sign-off; until then it is
              shown as a static design model.
            </p>
          </div>
        </div>
      </section>

      <section className="cc-sec cc-sec--ivory" aria-labelledby="cc-aud">
        <div className="cc-split">
          <div>
            <span className="cc-label">Audience and journey</span>
            <h2 id="cc-aud" className="cc-h2">
              Who it is for, and the one action that counts.
            </h2>
          </div>
          <p className="cc-lead">
            The exhibit is open to anyone, but the campaign is judged on one group: people invited by Maybach who have never bought a Cartier watch. Everyone else is
            reach.
          </p>
        </div>
        <div className="cc-aud">
          <div>
            <h3 className="cc-h3">Primary</h3>
            <p>Maybach prospects and owners, invited by Maybach, who do not yet own a Cartier watch.</p>
          </div>
          <div>
            <h3 className="cc-h3">Secondary</h3>
            <p>Cartier jewellery clients who have never bought a Cartier watch, invited by Cartier.</p>
          </div>
          <div>
            <h3 className="cc-h3">Reach</h3>
            <p>Frieze-week visitors and the press, through the window, the convoy film and geo-targeted social.</p>
          </div>
        </div>

        <div className="cc-pathhead">
          <h3 className="cc-h3">Appointment path</h3>
          <p>Measured end to end, with a number at every step.</p>
        </div>
        <ol className="cc-path">
          <li>
            <h4 className="cc-h3">Invitation</h4>
            <p>A unique booking link from Maybach or Cartier, or a QR code at the window.</p>
            <span className="cc-path__k">Measure: invitations opened, slots booked</span>
          </li>
          <li>
            <h4 className="cc-h3">Fitting</h4>
            <p>Forty-five minutes with a specialist in Room IV.</p>
            <span className="cc-path__k">Measure: attendance</span>
          </li>
          <li>
            <h4 className="cc-h3">Consultation</h4>
            <p>A first Cartier watch consultation at the Fifth Avenue boutique.</p>
            <span className="cc-path__k">Measure: attended within 30 days</span>
          </li>
          <li>
            <h4 className="cc-h3">Follow-up</h4>
            <p>Opt-in introductions: a Maybach test drive, or the Concours Edition.</p>
            <span className="cc-path__k">Measure: drives booked, reservations</span>
          </li>
        </ol>
        <div className="cc-pathhead">
          <h3 className="cc-h3">Public path</h3>
          <p>Free and timed. Walk-ins get a short supervised demonstration and a direct route to book; it counts as reach, not as the result.</p>
        </div>
        <ol className="cc-path cc-path--public">
          <li>
            <h4 className="cc-h3">Street</h4>
            <p>The car through the glass.</p>
          </li>
          <li>
            <h4 className="cc-h3">Exhibit</h4>
            <p>Rooms 0 to III.</p>
          </li>
          <li>
            <h4 className="cc-h3">Demonstration</h4>
            <p>A short try-on at the bar.</p>
          </li>
          <li>
            <h4 className="cc-h3">Interest</h4>
            <p>Joins the list, or books.</p>
          </li>
        </ol>
      </section>

      <section className="cc-sec cc-sec--garnet" aria-labelledby="cc-plan" id="decision">
        <div className="cc-split">
          <div>
            <span className="cc-label">Launch plan</span>
            <h2 id="cc-plan" className="cc-h2">
              Prove it small. Then New York.
            </h2>
          </div>
          <p className="cc-lead">
            Before anything is built, a pilot in an existing Cartier space has to bring more first-time watch clients to a consultation than a standard invitation
            does. Every later step has a gate, and Paris and Milan only happen if New York earns them.
          </p>
        </div>
        <ol className="cc-gates">
          {GATES.map((g) => (
            <li key={g.k} className={g.gate ? "is-gate" : undefined}>
              <time>{g.d}</time>
              <b>{g.k}</b>
              {g.t}
            </li>
          ))}
        </ol>
        <div className="cc-kpis">
          <p className="cc-kpi">
            <span className="cc-kpi__n">
              150 <small>of 250</small>
            </span>
            <span className="cc-kpi__t">Booked boutique consultations from people new to Cartier watches.</span>
            <span className="cc-kpi__k">Planning target until Cartier supplies a baseline</span>
          </p>
          <p className="cc-kpi">
            <span className="cc-kpi__n">
              25 <small>of 25</small>
            </span>
            <span className="cc-kpi__t">Concours Edition cars reserved within 90 days of New York.</span>
            <span className="cc-kpi__k">Maybach’s measure, reported separately</span>
          </p>
          <p className="cc-kpi">
            <span className="cc-kpi__n">
              $1.3–2.4<small>M</small>
            </span>
            <span className="cc-kpi__t">Shared cash for the full New York concept, including 15% contingency. Cars, watches and specialists are in kind.</span>
            <span className="cc-kpi__k">Planning range, not a quote</span>
          </p>
        </div>
        <div className="cc-actions" style={{ marginTop: 48 }}>
          <a className="cc-btn" href={CONCOURS_DECK} target="_blank" rel="noreferrer">
            Budget, capacity, risks and sources <small>in the deck</small>
          </a>
        </div>
      </section>

      <section className="cc-sec cc-sec--flush" aria-labelledby="cc-role">
        <span className="cc-label">My part</span>
        <h2 id="cc-role" className="cc-h2">
          From the research to the final frame.
        </h2>
        <div className="cc-role">
          <div>
            <h3 className="cc-h3">Research</h3>
            <p>The feasibility study: permits, venue and build costs, partner conflicts, and the history and design language the two houses share.</p>
          </div>
          <div>
            <h3 className="cc-h3">Strategy</h3>
            <p>The insight, the audience, the appointment path, the gates and how it is measured.</p>
          </div>
          <div>
            <h3 className="cc-h3">Experience</h3>
            <p>The three acts, the five rooms, the dash cradle and the fitting.</p>
          </div>
          <div>
            <h3 className="cc-h3">Art direction</h3>
            <p>
              The campaign photography, and the 2025 film, which I storyboarded, generated scene by scene and graded in DaVinci Resolve.{" "}
              <a className="cc-textlink" href={FILM} target="_blank" rel="noreferrer">
                Watch the film
              </a>
            </p>
          </div>
        </div>
        <div className="cc-credits">
          <p>
            Team: Ms. Jagmehak, presentation assembly and out-of-home and airport mockups, on the 2025 class project. Digital Studio and Branding, Parsons School of
            Design, Prof. Hitha Prabhakar.
          </p>
          <p>
            All photographs are concept renders, generated with ChatGPT image generation from my prompts and art direction, with the real Cartier Roadster as the
            product reference. Research and drafting support from an AI assistant (Claude). Brand names describe the concept; neither brand is involved.
          </p>
        </div>
      </section>

      <section className="cc-sec" aria-labelledby="cc-origin">
        <Link to={ROGUE_PATH} className="cc-next">
          <img src={pic("palisade-wrist")} alt="The gold Palisade bracelet on a wrist resting on a paint-flecked table" loading="lazy" />
          <span className="cc-next__body">
            <span className="cc-label">Where it started</span>
            <span id="cc-origin" className="cc-next__title">
              Cartier Rogue
            </span>
            <span className="cc-body">
              Our 2025 team campaign for a Palisade bracelet. One of its activations parked Maybachs as mobile Cartier galleries. I kept the car and gave it a job:
              explaining the watch.
            </span>
            <span className="cc-next__go">See the original campaign</span>
          </span>
        </Link>
      </section>
    </article>
  );
}
