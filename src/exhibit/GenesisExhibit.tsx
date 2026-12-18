import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { asset, getWork } from "../lib/projects";
import { useContentState } from "../lib/content";
import { DESKS, deskSequence, rememberedDesk } from "../lib/desks";
import { THEME, usePageTheme } from "./theme";
import "@fontsource/anton/400.css";
import "@fontsource/alegreya-sans-sc/400.css";
import "@fontsource/alegreya-sans-sc/500.css";
import "@fontsource/alegreya-sans-sc/700.css";
import "./genesis.css";

/*
 * Genesis 2.2: the launch campaign for NIFT Delhi's freshers' night, told stage by stage
 * in the visual language of its own posts (black, blood red, marble, chrome, glitch).
 * Copy follows the recap deck.
 */

const g = (f: string) => asset(`/genesis/${f}.webp`);
const DECK = "https://drive.google.com/file/d/1bpRSvDW00SDUsLKmv6uJjo7WDp0UYo27/view";

/* ---------------------------------------------------------------- icons: drawn from the posts */

/** The Genesis mark: a notched bar, a bar, a notched bar. */
export function Mark(props: { className?: string }) {
  return (
    <svg className={props.className} viewBox="0 0 120 40" aria-hidden="true">
      <path d="M0 0h22v8l-12 12 12 12v8H0z" fill="currentColor" />
      <rect x="52" y="0" width="16" height="40" fill="currentColor" />
      <path d="M120 0H98v8l12 12-12 12v8h22z" fill="currentColor" />
    </svg>
  );
}
const Sparkle = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 0c1.6 10.6 8.4 18.4 20 20-11.6 1.6-18.4 9.4-20 20-1.6-10.6-8.4-18.4-20-20C11.6 18.4 18.4 10.6 20 0z" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
const Star = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 0c1.2 11.4 7.6 18.6 20 20-12.4 1.4-18.8 8.6-20 20-1.2-11.4-7.6-18.6-20-20C12.4 18.6 18.8 11.4 20 0z" fill="currentColor" />
  </svg>
);
const Cross = (p: { className?: string; x?: boolean }) => (
  <svg className={p.className} viewBox="0 0 40 40" aria-hidden="true" style={p.x ? { transform: "rotate(45deg)" } : undefined}>
    <path d="M16 0h8v16h16v8H24v16h-8V24H0v-8h16z" fill="currentColor" />
  </svg>
);
const Pointer = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 24 34" aria-hidden="true">
    <path d="M1 1v28l7-7 5 11 5-2-5-11h10z" fill="#fff" stroke="#000" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
/** The pixel hand from the 'Saturday //' post. */
const HAND = [
  ".....kk.........",
  "....kwwk........",
  "....kwwk........",
  "....kwwk........",
  "....kwwkkk......",
  "....kwwkwwkkk...",
  "..kkkwwkwwkwwkk.",
  ".kwwkwwwwwwwwkwk",
  ".kwwwwwwwwwwwwwk",
  "..kwwwwwwwwwwwwk",
  "...kwwwwwwwwwwwk",
  "...kwwwwwwwwwwk.",
  "....kwwwwwwwwwk.",
  ".....kwwwwwwwk..",
  ".....kwwwwwwwk..",
  ".....kkkkkkkkk..",
];
const Hand = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    {HAND.flatMap((row, y) =>
      [...row].map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c === "k" ? "#000" : "#fff"} />)),
    )}
  </svg>
);
const Reel = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M2 8h20M8 2l3 6M14 2l3 6" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M10 11v7l6-3.5z" fill="currentColor" />
  </svg>
);
const Heart = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 48 52" aria-hidden="true">
    <defs>
      <linearGradient id="gn-chrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fbfbfb" />
        <stop offset=".45" stopColor="#9a9a9a" />
        <stop offset=".55" stopColor="#3a3a3a" />
        <stop offset="1" stopColor="#d8d8d8" />
      </linearGradient>
    </defs>
    <path d="M6 2h36a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H30l-6 10-6-10H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" fill="#1b1b1c" stroke="url(#gn-chrome)" strokeWidth="2.5" />
    <path d="M24 32s-11-6.6-11-13.6A5.8 5.8 0 0 1 24 15a5.8 5.8 0 0 1 11 3.4C35 25.4 24 32 24 32z" fill="url(#gn-chrome)" />
  </svg>
);
const Wave = (p: { className?: string; bars?: number }) => {
  const n = p.bars ?? 9;
  return (
    <svg className={p.className} viewBox={`0 0 ${n * 6} 40`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const h = [10, 22, 34, 18, 40, 26, 14, 30, 8, 24, 36, 12][i % 12];
        return <rect key={i} className="gn-wave__bar" style={{ animationDelay: `${i * 0.09}s` }} x={i * 6 + 1} y={(40 - h) / 2} width="2.4" height={h} fill="currentColor" />;
      })}
    </svg>
  );
};
/** Baroque frame corner, after the filigree on the awareness posts. */
const Filigree = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 120 120" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 116V40C4 18 18 4 40 4h76" />
      <path d="M12 116V46c0-20 14-34 34-34h70" opacity=".5" />
      <path d="M40 4c-6 10-2 22 10 22s14-14 4-18c-8-3-12 6-6 9" />
      <path d="M4 40c10-6 22-2 22 10S12 64 8 54c-3-8 6-12 9-6" />
      <path d="M50 26c10 6 22 4 30-6M26 50c6 10 4 22-6 30" />
      <path d="M80 20c6-2 10 2 8 6M20 80c-2 6 2 10 6 8" />
      <circle cx="28" cy="28" r="3" fill="currentColor" />
      <path d="M96 4c-4 6-10 8-16 6M4 96c6-4 8-10 6-16" />
    </g>
  </svg>
);
const Orbit = (p: { className?: string }) => (
  <svg className={p.className} viewBox="0 0 400 120" aria-hidden="true">
    <ellipse cx="200" cy="60" rx="194" ry="46" transform="rotate(-6 200 60)" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path d="M352 14c.8 5.4 4.2 9.4 10 10.2-5.8.8-9.2 4.8-10 10.2-.8-5.4-4.2-9.4-10-10.2 5.8-.8 9.2-4.8 10-10.2z" fill="currentColor" />
    <path d="M48 92c.6 4 3.2 7 7.6 7.6-4.4.6-7 3.6-7.6 7.6-.6-4-3.2-7-7.6-7.6 4.4-.6 7-3.6 7.6-7.6z" fill="currentColor" />
  </svg>
);

/** Text with an RGB-split glitch layered on it. */
function Glitch(props: { text: string; as?: "h1" | "h2" | "span"; className?: string }) {
  const Tag = props.as ?? "span";
  return (
    <Tag className={`gn-glitch ${props.className ?? ""}`} data-text={props.text}>
      {props.text}
    </Tag>
  );
}

/* ---------------------------------------------------------------- content */

type Stage = { id: string; n: string; phase: string; title: string; body: ReactNode; media: ReactNode; tone?: "red" | "coal" };

function Post(props: { src: string; alt: string; ratio: string; reel?: boolean; tag?: string; className?: string; corners?: boolean; caption?: string }) {
  return (
    <figure className={`gn-post ${props.className ?? ""}`}>
      <div className="gn-post__frame" style={{ aspectRatio: props.ratio }}>
        <img src={props.src} alt={props.alt} loading="lazy" decoding="async" />
        <span className="gn-post__ghost" style={{ backgroundImage: `url(${props.src})` }} aria-hidden="true" />
        {props.reel ? <Reel className="gn-post__reel" /> : null}
        {props.tag ? <span className="gn-post__tag">{props.tag}</span> : null}
        {props.corners ? (
          <>
            <Filigree className="gn-fil gn-fil--tl" />
            <Filigree className="gn-fil gn-fil--br" />
          </>
        ) : null}
      </div>
      {props.caption ? <figcaption>{props.caption}</figcaption> : null}
    </figure>
  );
}

const STAGES: Stage[] = [
  {
    id: "inception",
    n: "01",
    phase: "Inception",
    title: "A rumour before a poster",
    body: (
      <>
        <p>
          I started the customer journey with pure word of mouth and a sense of mystery. We picked influencers and ‘leaders’ from each department and batch
          to spread rumours about a trail-blazing event happening soon.
        </p>
        <p>The first reel we posted on the page drew an immediate reaction because of the suspense it created.</p>
      </>
    ),
    media: (
      <div className="gn-media gn-media--inception">
        <Post src={g("teaser-reel")} alt="Frames from the teaser reel: red notched bars over white feathers, a profile in red and black" ratio="1456 / 819" reel tag="// 2.2" className="gn-span-wide" />
        <div className="gn-walls">
          <Post src={g("coming-1")} alt="Teaser post: the II.II mark over a crowd of winged figures, ‘Something’s coming’" ratio="312 / 329" />
          <Post src={g("coming-2")} alt="Teaser post: a winged figure with the II.II mark, ‘Something’s coming’" ratio="312 / 488" />
          <Post src={g("street-walls")} alt="QR-code posters stuck on campus walls and floors" ratio="399 / 517" caption="Posters seeded around campus" />
          <Post src={g("banner")} alt="A black II.II banner hung from the campus building" ratio="460 / 819" caption="The II.II banner on the building" />
        </div>
      </div>
    ),
  },
  {
    id: "awareness",
    n: "02",
    phase: "Awareness",
    title: "The awareness touchpoint",
    body: (
      <>
        <p>
          Then the rumour got a face. The awareness posts set the visual language the whole campaign kept: marble statues, chrome, baroque frames, red
          glitch bars and the date stamp <span className="gn-red">// 2.2</span>.
        </p>
        <ul className="gn-chips" aria-label="The three posts">
          <li>The Sundowner</li>
          <li>Act of God</li>
          <li>Fresher’s who ???</li>
        </ul>
      </>
    ),
    media: (
      <div className="gn-media">
        <Post src={g("posts")} alt="Three awareness posts: a chrome arch with an angel, Genesis II.II over classical statues, a chrome frame with ‘IYKYK’" ratio="1200 / 535" corners />
      </div>
    ),
  },
  {
    id: "consideration",
    n: "03",
    phase: "Consideration",
    title: "Does this look worth it? Should I go?",
    tone: "coal",
    body: (
      <>
        <p>
          The third series of posts saw our <strong>biggest jump in engagement and views</strong>. It was built for the consideration phase of the journey.
        </p>
        <p>
          Its reel was our first not-so-subtle explanation of what the event actually was. It aimed to turn that first visual discovery into desire, and to
          create demand for the event to go ahead. People get especially excited about events that give them an aspirational glimpse of how it might look
          for them.
        </p>
        <p className="gn-beat">
          <Wave className="gn-wave" bars={12} />
          <span>
            It was also my informal debut as a music producer: <span className="gn-red">I made the beat in this reel from scratch.</span>
          </span>
        </p>
      </>
    ),
    media: (
      <div className="gn-media gn-media--split">
        <Post src={g("consideration")} alt="Three posts: ‘Angels and Demons’ with winged figures, a halo and devil horns" ratio="1456 / 635" reel />
        <Post src={g("twilight-reel")} alt="Reel still: ‘The Break of Twilight’, timecode 00:59:59:53" ratio="460 / 819" reel className="gn-post--phone" />
      </div>
    ),
  },
  {
    id: "date",
    n: "04",
    phase: "Purchase",
    title: "Saturday // 1st October // 2022",
    body: (
      <>
        <p>
          The fourth series was built for the purchase phase: a phased reveal of the date, then the details of how to buy through our custom website.
        </p>
        <p>
          We chose not to reveal the date until <strong>two weeks before</strong>. We were marketing to a closely knit community, and college students (18 to
          22) choose many of their events by how excited they feel about them.
        </p>
        <p className="gn-shout">
          People were <Glitch text="waiting!" className="gn-red" />
        </p>
      </>
    ),
    media: (
      <div className="gn-media">
        <Post src={g("date-posts")} alt="Date-reveal posts: ‘Saturday //’, ‘1st October’’, ‘// 2022’ over red-lit statues" ratio="1456 / 609" reel />
        <div className="gn-pair">
          <Post src={g("date-pixel")} alt="Reel still: a statue head with a pixelated band across the eyes" ratio="452 / 819" reel className="gn-post--phone" />
          <Post src={g("date-glitch")} alt="Reel still: a glitched portrait made of numbers, ‘1st October’" ratio="460 / 819" reel className="gn-post--phone" />
        </div>
      </div>
    ),
  },
  {
    id: "passes",
    n: "05",
    phase: "Purchase",
    title: "All access passes out now",
    tone: "red",
    body: (
      <>
        <p>The fifth series announced our passes, the website and the payment gateway.</p>
        <p>Passes were then collected in person, at the Amphi from 4:30 onwards.</p>
      </>
    ),
    media: (
      <div className="gn-media gn-media--split gn-media--rev">
        <Post src={g("passes-posts")} alt="Posts: ‘All access passes out now’ over red engravings, ‘details in caption’" ratio="1456 / 646" />
        <Post src={g("passes")} alt="Post: red hands reaching inward, ‘Collect your passes @ Amphi 4:30 onwards’" ratio="1 / 1" />
      </div>
    ),
  },
  {
    id: "retention",
    n: "06",
    phase: "Retention",
    title: "Feel like making a deal with the devil?",
    body: (
      <>
        <p>
          This series spoke to the retention phase. To keep our attendees, we had to answer a very common worry: <strong>safety</strong>.
        </p>
        <p>
          We introduced the ticketing system and partnered with a local security agency to verify passes, each one signed personally by our team, and to
          handle every other security duty.
        </p>
      </>
    ),
    media: (
      <div className="gn-media">
        <Post src={g("reveal")} alt="Three posts: ‘Details’, ‘Security’ with a hooded skull, ‘Safety’ and ‘New update’" ratio="1200 / 536" corners />
      </div>
    ),
  },
  {
    id: "scarcity",
    n: "07",
    phase: "Scarcity",
    title: "The list is not endless",
    tone: "red",
    body: (
      <>
        <p>
          After a massive response on our ticket site, these posts told people how few tickets were left. The earlier posts had sold out our entire
          early-bird quota within <strong>30 seconds</strong>.
        </p>
        <p>This wasn’t hype for its own sake. It let people know the list was not endless.</p>
      </>
    ),
    media: (
      <div className="gn-media">
        <Post src={g("scarcity")} alt="Posts: a horned skull with wings, ‘Only couple of passes left’, and a tattooed statue framed by an X" ratio="1456 / 641" reel />
      </div>
    ),
  },
  {
    id: "afterglow",
    n: "08",
    phase: "Afterglow",
    title: "Highlights, for the people who were there",
    tone: "coal",
    body: (
      <>
        <p>
          The final series went up after the event. The goal wasn’t only to celebrate our success but to give attendees a fun, informal reel of highlights
          from the party, recorded by our independent videographers.
        </p>
      </>
    ),
    media: (
      <div className="gn-media gn-media--after">
        <Post src={g("afterglow")} alt="The highlights reel cover: Genesis II.II over classical statues, ‘Act of God’" ratio="480 / 605" reel className="gn-post--phone" />
        <div className="gn-after__mark" aria-hidden="true">
          <span>II</span>
          <span className="gn-after__dot">.</span>
          <span className="gn-red">II</span>
          <Heart className="gn-after__heart" />
          <Pointer className="gn-after__ptr" />
        </div>
      </div>
    ),
  },
];

const TICKER = ["Genesis II.II", "// 2.2", "Act of God", "IYKYK", "Something’s coming", "All access passes out now", "Hurry", "From the lands beyond"];

/* ---------------------------------------------------------------- page */

export function GenesisExhibit() {
  const root = useRef<HTMLElement>(null);
  usePageTheme(THEME.genesis, root);
  const active = useActiveStage();
  const { content } = useContentState();

  // next project, following the desk the reader came in through (marketing by default)
  const work = content ? getWork(content) : [];
  const desk = rememberedDesk() ?? DESKS[0];
  const seq = work.length ? deskSequence(work, desk) : [];
  const at = seq.findIndex((w) => w.exhibit.id === "brand-1");
  const next = at >= 0 && seq.length > 1 ? seq[(at + 1) % seq.length] : undefined;

  return (
    <article className="gn" ref={root}>
      <div className="gn-grain" aria-hidden="true" />
      <div className="gn-scan" aria-hidden="true" />

      {/* ---------- hero: the deck's cover, rebuilt in type ---------- */}
      <header className="gn-hero">
        <div className="gn-hero__col gn-hero__col--l" aria-hidden="true">
          <span className="w">G</span>
          <span className="r">E</span>
          <span className="r">N</span>
          <span className="w">E</span>
          <span className="w">S</span>
          <span className="r">I</span>
        </div>
        <div className="gn-hero__col gn-hero__col--r" aria-hidden="true">
          <span className="r">S</span>
          <span className="w">I</span>
          <span className="w">I</span>
          <span className="r">.</span>
          <span className="r">I</span>
          <span className="w">I</span>
        </div>

        <div className="gn-hero__mid">
          <p className="gn-hero__kick">NIFT Delhi // 2022 // 2.2</p>
          <div className="gn-hero__lock">
            <Orbit className="gn-hero__orbit" />
            <Glitch as="h1" text="GENESIS 2.2" className="gn-hero__title" />
          </div>
          <Mark className="gn-hero__mark" />
          <p className="gn-hero__line">
            The launch campaign for NIFT Delhi’s freshers’ night. Its early-bird passes sold out in <span className="gn-red">30 seconds</span>.
          </p>
          <p className="gn-hero__role">Head of Marketing and Event Operations / beat producer / website designer</p>
        </div>

        <Sparkle className="gn-float gn-float--a" />
        <Star className="gn-float gn-float--b" />
        <Cross className="gn-float gn-float--c" x />
        <Cross className="gn-float gn-float--d" />
        <Pointer className="gn-float gn-float--e" />
        <Hand className="gn-float gn-float--f" />
        <Heart className="gn-float gn-float--g" />
        <Wave className="gn-float gn-float--h" />
        <span className="gn-hero__loading" aria-hidden="true">
          <i /> LOADING
        </span>
      </header>

      <div className="gn-ticker" aria-hidden="true">
        <div className="gn-ticker__run">
          {[0, 1].map((k) => (
            <span key={k}>
              {TICKER.map((t) => (
                <span key={t + k}>
                  {t} <Star className="gn-ticker__star" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- what it was (deck slide 2) ---------- */}
      <section className="gn-what" aria-labelledby="gn-what">
        <div className="gn-what__bar" />
        <div className="gn-what__qa">
          <h2 id="gn-what" className="gn-sc gn-q">What was Genesis 2.2?</h2>
          <p className="gn-sc gn-paren">(B.F.Tech, 2nd year)</p>
          <p className="gn-sc gn-a">Genesis is the freshers’ event hosted every year by the leading cohort of second-years at NIFT Delhi.</p>
        </div>
        <div className="gn-what__qa">
          <h2 className="gn-sc gn-q">How is it relevant?</h2>
          <p className="gn-sc gn-paren">(guerrilla marketing at its finest)</p>
          <p className="gn-sc gn-a">It’s where my interest in marketing began, and it gave me my first real-world results.</p>
        </div>

        <dl className="gn-facts">
          <div>
            <dt>My role</dt>
            <dd>Head of Marketing and Event Operations; produced the reel soundtrack and designed the event website</dd>
          </div>
          <div>
            <dt>Audience</dt>
            <dd>18 to 22 year olds in a close-knit college community, who pick events by excitement and worry about safety at night</dd>
          </div>
          <div>
            <dt>Channels</dt>
            <dd>Word of mouth, Instagram posts and reels, campus posters, a ticketing website with a payment gateway</dd>
          </div>
          <div>
            <dt>Night</dt>
            <dd>Saturday, 1 October 2022</dd>
          </div>
        </dl>
      </section>

      {/* ---------- the journey ---------- */}
      <div className="gn-journey">
        <nav className="gn-rail" aria-label="Campaign stages">
          <p className="gn-rail__h">The customer journey</p>
          <ol>
            {STAGES.map((s) => (
              <li key={s.id} className={active === s.id ? "is-on" : ""}>
                <a href={`#gn-${s.id}`} onClick={(e) => jump(e, `gn-${s.id}`)}>
                  <span className="gn-rail__n">{s.n}</span>
                  <span>{s.id === "passes" ? "Passes" : s.id === "date" ? "Date reveal" : s.phase}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="gn-stages">
          {STAGES.map((s, i) => (
            <section key={s.id} id={`gn-${s.id}`} data-stage={s.id} className={`gn-stage${s.tone ? ` gn-stage--${s.tone}` : ""}`} aria-labelledby={`gn-h-${s.id}`}>
              <header className="gn-stage__head">
                <span className="gn-stage__n" aria-hidden="true">
                  {s.n}
                </span>
                <span className={`gn-stickers gn-stickers--${i % 4}`} aria-hidden="true">
                  <Sparkle className="gn-st gn-st--a" />
                  <Cross className="gn-st gn-st--b" x />
                  <Star className="gn-st gn-st--c" />
                  <span className="gn-st gn-st--d">// 2.2</span>
                </span>
                <p className="gn-sc gn-stage__phase">
                  <Mark className="gn-stage__mark" /> {s.phase}
                </p>
                <h2 className="gn-stage__title" id={`gn-h-${s.id}`}>
                  {s.title}
                </h2>
              </header>
              <div className="gn-stage__body gn-sc">{s.body}</div>
              {s.media}
            </section>
          ))}
        </div>
      </div>

      {/* ---------- what came of it ---------- */}
      <section className="gn-results" aria-labelledby="gn-results">
        <h2 id="gn-results" className="gn-sc gn-results__h">
          What came of it
        </h2>
        <div className="gn-results__grid">
          <div className="gn-stat gn-stat--hero">
            <Glitch text="30" className="gn-stat__v" />
            <span className="gn-stat__u">seconds</span>
            <p>to sell out the entire early-bird quota</p>
          </div>
          <div className="gn-stat">
            <span className="gn-stat__v">150+</span>
            <p>attendees on the night</p>
          </div>
          <div className="gn-stat">
            <span className="gn-stat__v">2</span>
            <span className="gn-stat__u">weeks</span>
            <p>from date reveal to the night</p>
          </div>
          <div className="gn-stat">
            <span className="gn-stat__v">8</span>
            <p>stages of the journey, each with its own posts</p>
          </div>
        </div>
        <p className="gn-results__note">Student-run event; figures as reported. The size of the early-bird quota wasn’t recorded.</p>
      </section>

      {/* ---------- the website (deck slide 16) ---------- */}
      <section className="gn-site" aria-labelledby="gn-site">
        <div className="gn-site__text gn-sc">
          <p className="gn-red gn-site__k">Event website template</p>
          <h2 id="gn-site" className="gn-stage__title">
            Dark, deep red, and built to feel intense
          </h2>
          <p>A dark-themed interface in deep red, meant to carry intensity and emotion: bold typography, high-contrast visuals and fluid animation.</p>
          <ul className="gn-list">
            <li>
              <b>Type and hierarchy:</b> custom fonts and structured layouts for a modern, edgy feel.
            </li>
            <li>
              <b>Interaction:</b> smooth transitions and hover effects through the journey.
            </li>
            <li>
              <b>Showcase:</b> sections placed for storytelling and product display.
            </li>
          </ul>
          <p>Prototyped in Figma, then built in HTML5, CSS and JavaScript, responsive across devices.</p>
        </div>
        <div className="gn-site__shots">
          <Post src={g("site")} alt="Screens from the event website template: red smoke hero ‘Scars Die Soon’, red forest imagery, product grid" ratio="851 / 558" />
          <Post src={g("site-hero")} alt="The website’s hero: red smoke and the line ‘Scars Die Soon’" ratio="412 / 276" className="gn-site__inset" />
        </div>
      </section>

      {/* ---------- sign-off (deck slide 14) ---------- */}
      <section className="gn-signoff" aria-label="Sign-off">
        <Filigree className="gn-fil gn-fil--tl" />
        <Filigree className="gn-fil gn-fil--br" />
        <blockquote className="gn-sc">
          <p>“It’s been great organising this and witnessing a spectacular night.</p>
          <p>Man, y’all got wild.</p>
          <p>On that note, for the final time,</p>
          <p>From the lands beyond</p>
          <p>Team Genesis</p>
          <p className="gn-red">Signing off.”</p>
        </blockquote>
        <Mark className="gn-signoff__mark" />
      </section>

      <footer className="gn-foot">
        <a className="gn-btn" href={DECK} target="_blank" rel="noreferrer">
          The recap deck <small>PDF, 17 pages</small>
        </a>
        <Link className="gn-btn gn-btn--line" to="/work/cartier-gtm-redirection">
          More of my campaign work: Cartier
        </Link>
        <Link className="gn-btn gn-btn--line" to="/work/offwhite-human">
          Off-White HUMAN
        </Link>
        {next ? (
          <Link className="gn-next" to={`/work/${next.exhibit.id}`}>
            <span className="gn-sc">Next for {desk.label}</span>
            <strong>{next.exhibit.title}</strong>
          </Link>
        ) : null}
      </footer>
    </article>
  );
}

function jump(e: React.MouseEvent, id: string) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Which stage is on screen, for the rail. */
function useActiveStage() {
  const [active, setActive] = useState("inception");
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-stage]")];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((x) => x.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive((vis[0].target as HTMLElement).dataset.stage!);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}
