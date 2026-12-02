import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ConvoyCar3D } from "./ConvoyCar3D";
import "./tw.css";
import "./concours.css";
import { asset, GLANCE, STATS, CAR_SPEC, SOURCES, FILM_ID } from "./data";
import { Reveal, Chapter, Figure, Counter, HeritageTimeline, CurveMorph, PairViewer, Hotspots, RoadToWrist, RotaryDial, ConvoyMap, FloorPlan, SignageDistance, Film, SheetGallery, Rollout, BudgetChart, Payback, Faqs } from "./parts";

const CHAPTERS = [
  ["i", "I", "The houses"], ["ii", "II", "The insight"], ["iii", "III", "The idea"], ["iv", "IV", "The object"],
  ["v", "V", "The convoy"], ["vi", "VI", "The exhibit"], ["vii", "VII", "The salon"], ["viii", "VIII", "Identity"],
  ["ix", "IX", "The film"], ["x", "X", "Ideation"], ["xi", "XI", "The business"], ["xii", "XII", "FAQs"], ["xiii", "XIII", "Author"],
] as const;

function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-[1240px] mx-auto px-6 md:px-12 ${className}`}>{children}</div>;
}

function ChapterIndex() {
  const [cur, setCur] = useState("i");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    CHAPTERS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Chapters" className="hidden min-[1680px]:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-2 mix-blend-difference">
      {CHAPTERS.map(([id, n, name]) => (
        <button type="button" key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })} className="group flex items-center gap-3 text-[#f2eee6]">
          <span className="block h-px transition-all duration-500" style={{ width: cur === id ? 28 : 12, background: "#f2eee6", opacity: cur === id ? 1 : 0.5 }} />
          <span className={`mono text-[10px] transition-opacity duration-500 ${cur === id ? "opacity-100" : "opacity-0 group-hover:opacity-80"}`}>{n} · {name}</span>
        </button>
      ))}
    </nav>
  );
}


function Hero() {
  const { scrollY } = useScroll(); const y = useTransform(scrollY, [0, 700], [0, 120]); const o = useTransform(scrollY, [0, 500], [1, 0.2]);
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden dark">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img src={asset("hero.webp")} alt="Concept render of the exhibit frontage at dusk, a red roadster on a plinth in the window" className="w-full h-full object-cover kenburns" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,18,16,.15) 0%, rgba(20,18,16,0) 30%, rgba(20,18,16,.88) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(20,18,16,.55) 0%, rgba(20,18,16,0) 55%)" }} />
      </motion.div>
      <motion.div className="relative" style={{ opacity: o }}>
        <Wrap className="pb-14 md:pb-20 pt-40">
          <motion.div className="label" style={{ color: "#d8c08e" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}>Cartier × Mercedes-Maybach</motion.div>
          <motion.h1 className="serif text-[64px] leading-[0.92] md:text-[148px] mt-5 font-light" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease: [0.2, 0.7, 0.1, 1], delay: 0.3 }}>Concours<br />de Formes</motion.h1>
          <motion.div className="mt-8 grid md:grid-cols-12 gap-6 items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.9 }}>
            <p className="serif italic text-2xl md:text-3xl md:col-span-6">Made for each other since 1909.</p>
            <div className="md:col-span-6 md:text-right">
              <div className="mono text-[#d9d1c4]">An experiential collaboration concept · New York, May 2027</div>
              <div className="mono text-[#b9b1a4] mt-2">Shreyash Ojha · Parsons School of Design · 16 February 2025</div>
            </div>
          </motion.div>
          <div className="mt-12 flex items-center justify-between">
            <span className="cap" style={{ color: "#a8a196" }}>Concept render. The car is stylised, not an exact SL 680.</span>
            <span className="flex items-center gap-8"><a href={asset("Concours_de_Formes_deck.pdf")} target="_blank" rel="noreferrer" className="mono text-[#d9d1c4] link">Deck · PDF</a><motion.span className="mono text-[#d9d1c4]" animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>Scroll ↓</motion.span></span>
          </div>
        </Wrap>
      </motion.div>
    </section>
  );
}

export function ConcoursPage() {
  return (
    <div className="cdf min-h-screen">
      <ChapterIndex />
      <Hero />

      {/* disclaimer + glance */}
      <section className="grain">
        <Wrap className="py-24 md:py-32">
          <Reveal className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="label">At a glance</div>
              <h2 className="serif text-[40px] md:text-[58px] leading-[1.04] mt-4">Two houses, one door, three acts.</h2>
              <div className="mt-10 grid grid-cols-2 gap-y-8 gap-x-6">
                {[[3, "acts"], [5, "rooms"], [20, "minutes, planned"], [25, "client cars"]].map(([n, l]) => (
                  <div key={l as string} className="border-t hair pt-4"><Counter n={n as number} className="serif text-6xl" /><div className="mono mt-1 text-[var(--sub)]">{l}</div></div>
                ))}
              </div>
            </div>
            <div className="md:col-span-7">
              {GLANCE.map((g) => (
                <div key={g.k} className="grid grid-cols-12 gap-4 py-5 border-b hair">
                  <div className="col-span-12 sm:col-span-3 mono pt-1" style={{ color: "var(--red)" }}>{g.k}</div>
                  <p className="col-span-12 sm:col-span-9 body">{g.v}</p>
                </div>
              ))}
              <div className="mt-8 p-6" style={{ background: "var(--paper2)" }}>
                <div className="label">My role</div>
                <p className="body mt-2">Concept lead. Feasibility study; research into the two houses' shared design and clientele; the core experience concept; moodboards, visual assets and design principles; and the film. Team: Ms. Jagmehak, presentation assembly, OOH and airport mockups.</p>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </section>

      {/* I houses */}
      <section id="i" className="border-t hair">
        <Wrap className="py-24 md:py-32">
          <Chapter n="I" label="Why these two" title={<>The pairing already has a history: a dashboard clock, a shared year and a snowfield in St. Moritz.</>}>
            None of this is a partnership. It is the evidence that one would make sense.
          </Chapter>
          <Reveal><HeritageTimeline /></Reveal>
        </Wrap>
      </section>

      {/* brief */}
      <section className="dark grain">
        <Wrap className="py-24 md:py-32 grid md:grid-cols-12 gap-10 items-center">
          <Reveal className="md:col-span-5">
            <div className="label" style={{ color: "var(--gold)" }}>The brief</div>
            <h2 className="serif text-[38px] md:text-[52px] leading-[1.06] mt-4">Design an experience for one brand, with a partner that completes it.</h2>
            <p className="body mt-6">Digital Studio and Branding at Parsons School of Design. Prof. Hitha Prabhakar asked for an experiential campaign or pop-up for a chosen brand, with a complementary collaboration, delivered as a core concept, its material and the supporting evidence.</p>
            <p className="body mt-4">I chose Cartier, the self-described "watchmaker of shapes", and Mercedes-Maybach. Of the ultra-luxury car houses, Maybach shares the most with Cartier: its design principles, its sensuality and its clientele. Bentley already has a watch partner in Breitling.</p>
          </Reveal>
          <Reveal className="md:col-span-7 grid grid-cols-2 gap-4" delay={0.15}>
            <Figure src="roadster-front.webp" alt="Cartier Roadster in steel, front view" caption="Cartier Roadster, steel. Relaunched April 2026. Cartier." ratio="1/1" />
            <Figure src="sl680.webp" alt="Mercedes-Maybach SL 680 in red on a red plinth" caption="Mercedes-Maybach SL 680, the first two-seat roadster in Maybach's history. Mercedes-Benz press image." ratio="1/1" />
            <p className="serif italic text-2xl col-span-2 mt-2">Two roadsters: one for the wrist, one for the road.</p>
          </Reveal>
        </Wrap>
      </section>

      {/* II insight */}
      <section id="ii">
        <Wrap className="py-24 md:py-32">
          <Chapter n="II" label="The insight" title={<>A watch is bought on the wrist, and the Roadster's best story is too small to see on a screen.</>} />
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-6">
              {STATS.map((s) => (
                <Reveal key={s.n} className="grid grid-cols-12 gap-4 items-baseline py-6 border-b hair">
                  <div className="col-span-5 serif text-7xl md:text-8xl leading-none"><Counter n={s.n} suffix={s.suffix} /></div>
                  <p className="col-span-7 body">{s.text}</p>
                </Reveal>
              ))}
              <p className="cap mt-4">Deloitte Swiss Watch Industry Study 2025 (8 October 2025), consumer survey; shares of all respondents.</p>
              <p className="serif italic text-2xl mt-8">So the rooms are built for fittings, not impressions, and the Roadster's codes are shown at a scale the eye can read.</p>
            </div>
            <Reveal className="md:col-span-6" delay={0.1}><Figure src="macro.webp" alt="Concept render of a gallery wall of enlarged watch details" caption="Concept render. Dial track, crown and screws at wall scale. On the wrist, the case is 34.9 to 38.7 mm wide (Cartier; Time+Tide)." ratio="4/3" /></Reveal>
          </div>
        </Wrap>
      </section>

      {/* III idea */}
      <section id="iii" className="border-t hair">
        <Wrap className="py-24 md:py-32">
          <Chapter n="III" label="The idea" title={<>Show the public how alike the two houses are. Then show them the one thing they made together.</>}>
            It began with one curve that both houses draw. Move it from the case to the car.
          </Chapter>
          <Reveal><CurveMorph /></Reveal>
          <div className="mt-28">
            <Reveal className="mb-10"><div className="label">Four pairs</div><h3 className="serif text-[34px] md:text-[44px] leading-tight mt-3 max-w-3xl">Every room pairs a Cartier code with a Maybach code, so visitors reach the conclusion themselves.</h3></Reveal>
            <Reveal><PairViewer /></Reveal>
          </div>
          <Reveal className="mt-24 border-t hair pt-10 grid md:grid-cols-12 gap-6 items-baseline">
            <p className="serif italic text-[40px] md:text-[64px] leading-none md:col-span-7">Made for each other since 1909.</p>
            <p className="body md:col-span-5">The sub-message, said quietly: own one without the other, and something is missing. The campaign line closes the argument rather than opening it.</p>
          </Reveal>
        </Wrap>
      </section>

      {/* IV object */}
      <section id="iv" className="dark">
        <Wrap className="py-24 md:py-32">
          <Chapter dark n="IV" label="The hero object" title={<>The Concours Car: a one-off SL 680 with Cartier inside.</>}>
            Commissioned through MANUFAKTUR, Maybach's personalisation programme. Explore the cabin.
          </Chapter>
          <Reveal><Hotspots /></Reveal>
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {CAR_SPEC.map(([k, v]) => <Reveal key={k} className="border-t hair pt-5"><div className="label" style={{ color: "var(--gold)" }}>{k}</div><p className="body mt-2">{v}</p></Reveal>)}
          </div>
          <p className="cap mt-6">All Cartier elements and the edition size are proposals. Maybach's recent editions ran 150 units (Maybach by Virgil Abloh, 2022; S-Class Haute Voiture, 2022). Precedent: Cartier made a car dashboard clock in 1907 (Sotheby's); Bentley offered a Breitling tourbillon dash clock with a built-in winder in 2015 (CNBC).</p>
          <div className="mt-28">
            <Reveal className="mb-8"><div className="label" style={{ color: "var(--gold)" }}>Road → Wrist</div><h3 className="serif text-[34px] md:text-[48px] leading-tight mt-3">A clock stays in the car. A watch leaves with you.</h3></Reveal>
            <Reveal><RoadToWrist /></Reveal>
          </div>
          <div className="mt-28">
            <Reveal className="mb-8"><div className="label" style={{ color: "var(--gold)" }}>Turn the dial</div><h3 className="serif text-[34px] md:text-[48px] leading-tight mt-3">From the road's gauge to the wrist's dial, in one turn.</h3></Reveal>
            <Reveal><RotaryDial /></Reveal>
          </div>
        </Wrap>
      </section>

      {/* V convoy */}
      <section id="v">
        <Wrap className="py-24 md:py-32">
          <Chapter n="V" label="Act I" title={<>The Convoy: from Fifth Avenue to the West Side, at dusk, on camera.</>} />
          <ConvoyMap />
        </Wrap>
        <div className="dark grain">
          <Wrap className="py-20 md:py-28"><Reveal><ConvoyCar3D /></Reveal></Wrap>
        </div>
      </section>

      {/* VI exhibit */}
      <section id="vi" className="border-t hair grain">
        <Wrap className="py-24 md:py-32">
          <Chapter n="VI" label="Act II" title={<>The Exhibit: five rooms, twenty minutes, every room a pair.</>}>Free entry with timed tickets, for six days. Select a room, or walk the visit.</Chapter>
          <Reveal><FloorPlan /></Reveal>
          <Reveal className="mt-24 grid md:grid-cols-12 gap-6">
            <Figure className="md:col-span-7" src="spine.webp" alt="Concept render of the Comparison Spine corridor" caption="Room II. The Comparison Spine: a fender beside a case, a headlamp beside a date lens." ratio="16/9" />
            <div className="md:col-span-5 grid gap-6">
              <Figure src="booking.webp" alt="Concept render of the booking desk" caption="The booking desk. What counts is consultations booked by people new to Cartier watches." ratio="16/9" />
              <Figure src="wrist.webp" alt="Concept render of a watch on a wrist with a red car behind" caption="Road to wrist. The watch is stylised." ratio="16/9" />
            </div>
          </Reveal>
        </Wrap>
      </section>

      {/* VII salon */}
      <section id="vii" className="dark">
        <div className="grid md:grid-cols-2">
          <div className="order-2 md:order-1">
            <Wrap className="py-24 md:py-32 md:pr-6 md:ml-[max(0px,calc((100vw-1240px)/2))] md:mr-0 md:px-12">
              <Reveal>
                <div className="serif text-6xl" style={{ color: "var(--gold)" }}>VII</div>
                <div className="label mt-2" style={{ color: "var(--gold)" }}>Act III</div>
                <h2 className="serif text-[38px] md:text-[54px] leading-[1.06] mt-6">The Salon: where the clients of one house meet the other.</h2>
                {[["Who", "The top clients of both houses, each invited by their own house."], ["The evening", "Dinner, the presentation of the Concours Edition, private fittings and test-drive bookings."], ["Consent", "Guests are introduced to the other house only if they opt in."]].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-4 py-5 border-b hair"><div className="col-span-4 mono pt-1" style={{ color: "var(--gold)" }}>{k}</div><p className="col-span-8 body">{v}</p></div>
                ))}
                <p className="serif italic text-2xl mt-8">Three evenings during the exhibit week.</p>
              </Reveal>
            </Wrap>
          </div>
          <div className="order-1 md:order-2 relative min-h-[60vh]">
            <img loading="lazy" src={asset("salon.webp")} alt="Concept render of an evening reception with a pianist and the car" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute left-4 bottom-4 cap" style={{ color: "#e5ddd0" }}>Concept render. The salon evening; the car is stylised.</span>
          </div>
        </div>
      </section>

      {/* VIII identity */}
      <section id="viii">
        <Wrap className="py-24 md:py-32">
          <Chapter n="VIII" label="Identity" title={<>Every surface sets two things side by side.</>}>
            The colours and type come from the objects themselves: burgundy from the Cartier red box, ivory from the Roadster's silvered dial, the serif from engraved Roman numerals. Step back from the shopfront.
          </Chapter>
          <Reveal><SignageDistance /></Reveal>
          <Reveal className="mt-16 flex flex-wrap gap-3">
            {[["#7A1F2B", "Rouge · the red box"], ["#B39A6B", "Champagne · the gold rails"], ["#F6F3EC", "Ivory · the silvered dial"], ["#141210", "Noir · obsidian paint"]].map(([c, n]) => (
              <div key={c} className="flex items-center gap-3 pr-6"><span className="h-10 w-10 border hair" style={{ background: c }} /><span className="mono text-[var(--sub)]">{n} · {c}</span></div>
            ))}
          </Reveal>
        </Wrap>
      </section>

      {/* IX film */}
      <section id="ix" className="dark">
        <Wrap className="py-24 md:py-32">
          <Chapter dark n="IX" label="The film" title={<>The concept as a moving image.</>}>
            I storyboarded it, generated each scene one by one, then edited and colour-graded it in DaVinci Resolve.
          </Chapter>
          <Reveal><Film /></Reveal>
          <p className="cap mt-3">Cartier X Maybach: A Conceptual Pop-up Collaboration. <a className="link" href={`https://www.youtube.com/watch?v=${FILM_ID}`} target="_blank" rel="noreferrer">Watch on YouTube</a>.</p>
        </Wrap>
      </section>

      {/* X ideation */}
      <section id="x" className="grain">
        <Wrap className="py-24 md:py-32">
          <Chapter n="X" label="Ideation" title={<>Five sheets: options tried, options dropped, and why.</>} />
          <Reveal><SheetGallery /></Reveal>
        </Wrap>
      </section>

      {/* XI business */}
      <section id="xi" className="border-t hair">
        <Wrap className="py-24 md:py-32">
          <Chapter n="XI" label="Rollout and business case" title={<>New York first. Paris and Milan only if New York earns them.</>} />
          <Reveal><Rollout /></Reveal>
          <div className="mt-28 grid md:grid-cols-12 gap-10">
            <Reveal className="md:col-span-4">
              <div className="label">What each house gets</div>
              {[["Cartier", "Watch clients who already buy at Maybach level."], ["Maybach", "A reason for Cartier clients to drive one."], ["Both", "Press that names the two houses together."]].map(([k, v]) => <div key={k} className="py-4 border-b hair"><div className="serif text-2xl">{k}</div><p className="body">{v}</p></div>)}
              <div className="label mt-10">How it is measured</div>
              {[["150 of 250", "booked consultations from people new to Cartier watches"], ["25 of 25", "Concours Edition cars reserved within 90 days"], ["Test drives", "Maybach drives booked from the exhibit; target set with MBUSA"]].map(([k, v]) => <div key={k} className="py-4 border-b hair"><div className="serif text-2xl">{k}</div><p className="body">{v}</p></div>)}
              <p className="cap mt-3">Targets are planning assumptions until both brands supply baselines.</p>
            </Reveal>
            <Reveal className="md:col-span-8"><div className="label mb-6">What it costs</div><BudgetChart /></Reveal>
          </div>
          <div className="mt-28">
            <Reveal className="mb-8"><div className="label">Does it pay back?</div><h3 className="serif text-[34px] md:text-[48px] leading-tight mt-3 max-w-3xl">Run the numbers yourself.</h3></Reveal>
            <Reveal><Payback /></Reveal>
          </div>
        </Wrap>
      </section>

      {/* XII FAQs */}
      <section id="xii" className="border-t hair">
        <Wrap className="py-24 md:py-32">
          <Chapter n="XII" label="Questions" title={<>FAQs.</>} />
          <Reveal><Faqs /></Reveal>
        </Wrap>
      </section>

      {/* XIII author */}
      <section id="xiii" className="dark grain">
        <Wrap className="py-24 md:py-32">
          <Chapter dark n="XIII" label="The author" title={<>From the research to the final colour grade: the parts of the project that were mine.</>} />
          <div className="grid md:grid-cols-4 gap-8">
            {[["Research", "Feasibility study; the shared design language and clientele of Cartier and Maybach."], ["Concept", "The three acts, the five rooms and the experience principles."], ["Visuals", "Moodboards, visual assets and the design principles behind them."], ["Film", "My own storyboard; each scene generated one by one; edited and graded in DaVinci Resolve."]].map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.08} className="border-t hair pt-5"><div className="serif text-4xl" style={{ color: "var(--gold)" }}>0{i + 1}</div><div className="mono mt-3">{k}</div><p className="body mt-2">{v}</p></Reveal>
            ))}
          </div>
          <div className="mt-20 grid md:grid-cols-3 gap-8">
            {[["Cartier Rogue, February 2025", "The class project: a Cartier campaign with a Maybach tie-in, a travelling convoy, a film and a website."], ["First rebuild, November 2026", "A Roadster fitting pilot for Frieze week. Rigorous, but it lost the collaboration and the spectacle."], ["Concours de Formes", "Restores the convoy and the collaboration, and keeps the rigour on budget, permits and measurement."]].map(([k, v]) => (
              <Reveal key={k}><div className="serif text-2xl">{k}</div><p className="body mt-2">{v}</p></Reveal>
            ))}
          </div>
          <Reveal className="mt-20 grid md:grid-cols-12 gap-8 border-t hair pt-10">
            <div className="md:col-span-5">
              <div className="label" style={{ color: "var(--gold)" }}>Credits</div>
              <p className="body mt-3">Shreyash Ojha, concept lead. Ms. Jagmehak, presentation assembly, OOH and airport mockups. Digital Studio and Branding, Parsons School of Design, New York; Prof. Hitha Prabhakar; 16 February 2025.</p>
              <p className="cap mt-4">Process note: rebuilt in 2026 as a portfolio case study, with research and drafting support from an AI assistant (Claude). Renders were generated in Midjourney from my prompts and art direction; ideation sheets were drawn in code for this case study. Facts are sourced; renders and sheets are labelled.</p>
              <p className="cap mt-4">Concept work. Not commissioned by, affiliated with or endorsed by Cartier or Mercedes-Benz. Brand names describe the concept. Press and product images are credited where shown; images supplied by the author, who handled rights clearance.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a className="cbtn light" href={asset("Concours_de_Formes_deck.pdf")} target="_blank" rel="noreferrer">Download the deck</a>
                <Link className="cbtn light" to="/work">Back to Work</Link>
              </div>
            </div>
            <div className="md:col-span-7">
              <details className="group">
                <summary className="mono cursor-pointer list-none flex justify-between" style={{ color: "var(--gold)" }}>Sources <span className="transition-transform group-open:rotate-45">+</span></summary>
                <div className="mt-6 grid sm:grid-cols-2 gap-8">
                  {SOURCES.map(([h, items]) => (
                    <div key={h}><div className="mono text-[#d9d1c4]">{h}</div><ul className="mt-3 space-y-2">{items.map((x) => <li key={x} className="cap">{x}</li>)}</ul></div>
                  ))}
                </div>
              </details>
            </div>
          </Reveal>
        </Wrap>
        <Wrap className="pb-14"><div className="flex justify-between border-t hair pt-6 mono text-[#8f877a]"><span>© {new Date().getFullYear()} Shreyash Ojha</span><span>Concours de Formes</span></div></Wrap>
      </section>
    </div>
  );
}

export default ConcoursPage;
