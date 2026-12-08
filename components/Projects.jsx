import SectraSim from "./SectraSim";
import NorthStarSim from "./NorthStarSim";
import { projects } from "@/data/profile";

export const AREA = { genai: "GenAI", ml: "Machine learning", backend: "Backend" };

function Links({ items }) {
  return (
    <div className="work__links">
      {items.map((l, i) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={i === 0 ? "button" : undefined}>
          {l.label}
        </a>
      ))}
    </div>
  );
}

export function Nums({ items }) {
  return (
    <dl className="nums">
      {items.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Points({ items }) {
  return (
    <ul className="points">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

// Horizontal bars from zero. `strong` marks the one that shipped, `hollow` one that was dropped.
function Bars({ rows, max, unit }) {
  return (
    <ul className="bars">
      {rows.map((r) => (
        <li key={r.name} className={r.hollow ? "is-hollow" : r.strong ? "is-strong" : undefined}>
          <span>
            {r.name}
            {r.tag && <em>{r.tag}</em>}
          </span>
          <b>
            {r.value}
            {unit}
          </b>
          <i style={{ width: `${(r.value / max) * 100}%` }} />
        </li>
      ))}
    </ul>
  );
}

function Head({ p, children }) {
  return (
    <header className="work__head">
      <div>
        <p className={`area area--${p.area}`}>{AREA[p.area]}</p>
        <h3 className="work__title">{p.title}</h3>
        <p className="work__kind">{p.kind}</p>
      </div>
      <div className="work__intro">
        <p className="work__blurb">{p.blurb}</p>
        {children}
        <Links items={p.links} />
      </div>
    </header>
  );
}

export const Stack = ({ items }) => <p className="work__stack">{items.join(", ")}</p>;

function Sectra({ p }) {
  const x = p.experiments;
  return (
    <article id={p.id} className="work">
      <Head p={p}>
        <p className="work__aside">{p.scope}</p>
      </Head>
      <Nums items={p.metrics} />
      <SectraSim />
      <div className="work__cols">
        <section>
          <h4>{x.title}</h4>
          <p className="work__aside">{x.note}</p>
          <Bars
            max={100}
            unit="%"
            rows={x.rows.map((r) => ({
              name: r.step,
              value: r.value.toFixed(1),
              tag: r.result === "removed" ? "Removed" : null,
              hollow: r.result === "removed",
              strong: r.result === "kept",
            }))}
          />
          <p>{x.lesson}</p>
        </section>
        <section>
          <h4>How it’s built</h4>
          <Points items={p.points} />
          <p className="work__aside">{p.limit}</p>
          <Stack items={p.stack} />
        </section>
      </div>
    </article>
  );
}

function MlProject({ p }) {
  const b = p.benchmark;
  return (
    <article id={p.id} className="model">
      <h4 className="model__title">{p.title}</h4>
      <p className="work__kind">{p.kind}</p>
      <p className="model__blurb">{p.blurb}</p>
      <Nums items={p.metrics} />
      <h5>{b.title}</h5>
      <Bars
        unit={b.unit}
        max={Math.max(...b.rows.map((r) => r.value))}
        rows={b.rows.map((r) => ({ name: r.model, value: r.value.toFixed(2), strong: r.deployed, tag: r.deployed ? "Deployed" : null }))}
      />
      <Points items={p.points} />
      <p className="work__aside">{p.limit}</p>
      <Stack items={p.stack} />
      <Links items={p.links} />
    </article>
  );
}

function FoodOps({ p }) {
  return (
    <section id={p.id} className="work">
      <Head p={p}>
        <p className="work__aside">{p.shared}</p>
      </Head>
      <div className="models">
        {p.children.map((c) => (
          <MlProject key={c.id} p={c} />
        ))}
      </div>
    </section>
  );
}

function NorthStar({ p }) {
  return (
    <article id={p.id} className="work">
      <Head p={p} />
      <NorthStarSim />
      <div className="work__cols">
        <Nums items={p.metrics} />
        <div>
          <Points items={p.points} />
          <Stack items={p.stack} />
        </div>
      </div>
    </article>
  );
}

const VIEW = { sectra: Sectra, foodops: FoodOps, northstar: NorthStar };

export default function Projects() {
  return (
    <section id="projects" className="frame works">
      <h2 className="heading">Projects</h2>
      {projects.map((p) => {
        const View = VIEW[p.id];
        return <View key={p.id} p={p} />;
      })}
    </section>
  );
}
