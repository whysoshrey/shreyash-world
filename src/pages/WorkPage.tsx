import { LayoutGroup, motion } from "framer-motion";
import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageShell } from "../components/site/PageShell";
import { Arrow, Lines, ProjectPlate } from "../components/site/primitives";
import { useViewed, WorkCard } from "../components/system/WorkCard";
import { useContentState } from "../lib/content";
import { DESKS, DOOR_TO_DESK, deskByKey, deskSize, pick, rememberDesk, type Desk } from "../lib/desks";
import { easeOutExpo } from "../lib/motion";
import { DOOR_SHORT, getWork, type WorkItem } from "../lib/projects";
import type { DoorKey } from "../lib/types";

/**
 * Work, read by desk: the reviewer picks the job they are hiring for and the page reorders itself,
 * starting with the strongest project for that job. ?for=<desk> makes each desk a shareable link.
 */
export function WorkPage() {
  const { content } = useContentState();
  const [params, setParams] = useSearchParams();
  const viewed = useViewed();
  const legacy = DOOR_TO_DESK[params.get("d") as DoorKey];
  const desk = deskByKey(params.get("for") ?? legacy);

  useEffect(() => {
    rememberDesk(desk?.key ?? null);
  }, [desk?.key]);

  if (!content) return <PageShell title="Work, Shreyash Ojha">{null}</PageShell>;
  const work = getWork(content);

  const choose = (k: Desk["key"] | null) => {
    setParams(k ? { for: k } : {}, { replace: true });
    window.setTimeout(() => document.getElementById("desk-view")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  return (
    <PageShell title={desk ? `${desk.label} work, Shreyash Ojha` : "Work, Shreyash Ojha"} curtainLabel="Work">
      <section className="pageHead">
        <h1 className="pageHead__title">
          <Lines animateNow delay={0.3} lines={["Selected work"]} />
        </h1>
        <motion.p
          className="pageHead__lede"
          key={desk?.key ?? "all"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo, delay: 0.15 } }}
        >
          {desk
            ? desk.pitch
            : "Choose the job you are hiring for. Each desk opens with its strongest project and keeps the rest in reading order."}
        </motion.p>
      </section>

      <LayoutGroup id="desks">
        <div className="desks" role="group" aria-label="Choose what you are hiring for">
          {DESKS.map((d) => {
            const on = desk?.key === d.key;
            return (
              <button
                key={d.key}
                type="button"
                className={`deskTile${on ? " is-on" : ""}${desk && !on ? " is-off" : ""}`}
                data-tone={d.tone}
                aria-pressed={on}
                onClick={() => choose(on ? null : d.key)}
              >
                {on ? <motion.span layoutId="deskFill" className="deskTile__fill" transition={{ duration: 0.55, ease: easeOutExpo }} /> : null}
                <span className="deskTile__swatch" aria-hidden="true" />
                <span className="deskTile__label">{d.label}</span>
                <span className="deskTile__roles">
                  {d.roles.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </span>
                <span className="deskTile__foot">
                  <span>{deskSize(d)} projects</span>
                  <Arrow dir={on ? "n" : "s"} className="deskTile__arrow" />
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
      <p className="desksAll">
        {desk ? (
          <button type="button" className="uLink" onClick={() => choose(null)}>
            Show all {work.length} projects, sorted by desk
          </button>
        ) : (
          <span>All {work.length} projects are below, sorted by desk. Each one sits on one desk here.</span>
        )}
      </p>

      <div id="desk-view" className="deskView" key={desk?.key ?? "all"}>
        {desk ? <DeskView desk={desk} work={work} viewed={viewed} onChoose={choose} /> : <AllDesks work={work} viewed={viewed} onChoose={choose} />}
      </div>
    </PageShell>
  );
}

function Grid(props: { items: WorkItem[]; viewed: Set<string>; compact?: boolean; desk: Desk }) {
  return (
    <ul className="workGrid workGrid--grouped" onClickCapture={() => rememberDesk(props.desk.key)}>
      {props.items.map((item, i) => (
        <motion.li
          key={item.exhibit.id}
          className="workGrid__item"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo, delay: 0.08 + (i % 3) * 0.06 } }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        >
          <WorkCard item={item} eager={i < 3} compact={props.compact} viewed={props.viewed.has(item.exhibit.id)} />
        </motion.li>
      ))}
    </ul>
  );
}

/** The opening project of a desk, given a full row. */
function StartHere(props: { item: WorkItem; desk: Desk }) {
  const { item, desk } = props;
  const d = item.door.key;
  return (
    <motion.div
      className="startHere"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo, delay: 0.1 } }}
    >
      <Link to={`/work/${item.exhibit.id}`} className="startHere__link" data-d={d} onClick={() => rememberDesk(desk.key)}>
        <ProjectPlate meta={item.meta} door={d} label={DOOR_SHORT[d]} index={item.index} eager large className="startHere__plate" />
        <span className="startHere__body">
          <span className="startHere__kicker">Start here</span>
          <span className="startHere__title">{item.exhibit.title}</span>
          <span className="startHere__ctx">{item.exhibit.context}</span>
          <span className="startHere__proof">{item.exhibit.proof}</span>
          <span className="startHere__go">
            Open the case study <Arrow dir="e" />
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

function DeskView(props: { desk: Desk; work: WorkItem[]; viewed: Set<string>; onChoose: (k: Desk["key"] | null) => void }) {
  const { desk, work, viewed, onChoose } = props;
  const [lead, ...rest] = pick(work, desk.primary);
  const also = pick(work, desk.also);
  return (
    <section className="deskSec" data-tone={desk.tone} aria-labelledby="desk-title">
      <h2 id="desk-title" className="srOnly">
        {desk.label}
      </h2>
      {lead ? <StartHere item={lead} desk={desk} /> : null}

      {rest.length ? (
        <div className="workGroup">
          <h3 className="deskSec__h">The rest of this desk, in reading order</h3>
          <Grid items={rest} viewed={viewed} desk={desk} />
        </div>
      ) : null}

      {also.length ? (
        <div className="workGroup">
          <h3 className="deskSec__h">Also relevant, from other desks</h3>
          <Grid items={also} viewed={viewed} desk={desk} compact />
        </div>
      ) : null}

      {desk.extra ? (
        <p className="deskSec__extra">
          <Link to={desk.extra.to} className="uLink">
            {desk.extra.label} <Arrow dir="e" />
          </Link>
        </p>
      ) : null}

      <nav className="deskElse" aria-label="Other desks">
        <p className="deskElse__title">Hiring for something else?</p>
        <ul>
          {DESKS.filter((d) => d.key !== desk.key).map((d) => (
            <li key={d.key}>
              <button type="button" className="deskElse__btn" data-tone={d.tone} onClick={() => onChoose(d.key)}>
                <span className="deskTile__swatch" aria-hidden="true" />
                {d.label} <Arrow dir="e" />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function AllDesks(props: { work: WorkItem[]; viewed: Set<string>; onChoose: (k: Desk["key"] | null) => void }) {
  const { work, viewed, onChoose } = props;
  return (
    <>
      {DESKS.map((desk) => (
        <section key={desk.key} id={`desk-${desk.key}`} className="workSection deskSec" data-tone={desk.tone} aria-labelledby={`ws-${desk.key}`}>
          <header className="deskHead">
            <h2 className="workSection__title" id={`ws-${desk.key}`}>
              <span className="deskTile__swatch" aria-hidden="true" /> {desk.label}
            </h2>
            <p className="deskHead__roles">{sentenceList(desk.roles)}.</p>
            <button type="button" className="deskHead__open" onClick={() => onChoose(desk.key)}>
              Read this desk in order <Arrow dir="e" />
            </button>
          </header>
          <Grid items={pick(work, desk.primary)} viewed={viewed} desk={desk} />
        </section>
      ))}
    </>
  );
}

/** Roles as one line: "Brand marketing; campaigns and go-to-market; …", keeping acronyms (AI, IoT) intact. */
function sentenceList(xs: string[]) {
  const low = xs.map((x) => (/^[A-Z][a-z]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x));
  const out = low.join("; ");
  return out.charAt(0).toUpperCase() + out.slice(1);
}
