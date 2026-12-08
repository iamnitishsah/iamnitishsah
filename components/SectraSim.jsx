"use client";

import { useEffect, useRef, useState } from "react";
import { runs } from "@/data/sectra-runs";

// S.E.C.T.R.A's research graph. Pick a question and it travels node by node to an
// answer or a refusal. Node and edge layout matches the LangGraph graph in the repo.

const STEP = 750;
const NODES = {
  router: { x: 180, y: 34, w: 148, label: "Router" },
  sql: { x: 58, y: 148, w: 108, label: "SQL", sub: "MySQL" },
  text: { x: 180, y: 148, w: 108, label: "Filings", sub: "Qdrant" },
  refuse: { x: 302, y: 148, w: 108, label: "Refuse" },
  writer: { x: 119, y: 262, w: 148, label: "Writer" },
};
const EDGES = {
  "router-sql": "M150 58C150 96 58 84 58 122",
  "router-text": "M180 58V122",
  "router-refuse": "M210 58C210 96 302 84 302 122",
  "sql-text": "M112 148H126",
  "sql-writer": "M58 174C58 212 96 200 96 238",
  "text-writer": "M180 174C180 212 142 200 142 238",
};

export default function SectraSim() {
  const [pick, setPick] = useState(null);
  const [at, setAt] = useState(0); // nodes reached so far, minus one
  const [play, setPlay] = useState(0);
  const stage = useRef(null);

  const run = pick === null ? null : runs[pick];
  const end = run ? run.path.length - 1 : 0;
  const done = run !== null && at === end;

  useEffect(() => {
    if (!run || at >= end) return undefined;
    const t = setTimeout(() => setAt((v) => v + 1), STEP);
    return () => clearTimeout(t);
  }, [run, at, end, play]);

  const start = (i) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPick(i);
    setAt(still ? runs[i].path.length - 1 : 0);
    setPlay((n) => n + 1);
    // On a phone the graph is below the questions.
    const box = stage.current.getBoundingClientRect();
    if (box.top > window.innerHeight * 0.55) stage.current.scrollIntoView({ block: "start" });
  };

  const visited = run ? run.path.slice(0, at + 1).map((s) => s.node) : [];
  const lit = visited.slice(1).map((n, i) => `${visited[i]}-${n}`);

  return (
    <section className="panel panel--genai rag" aria-label="S.E.C.T.R.A simulation">
      <div>
        <h4 className="panel__title">Send it a question</h4>
        <ul className="rag__picks">
          {runs.map((r, i) => (
            <li key={r.id}>
              <button type="button" className="card-btn" aria-pressed={i === pick} onClick={() => start(i)}>
                <span>
                  <span className="card-btn__kicker">{r.route}</span>
                  {r.q}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rag__graph" ref={stage}>
        <svg viewBox="0 0 360 296" role="img" aria-label="Graph: a router leads to SQL, filings or refuse. SQL and filings lead to the writer.">
          {Object.entries(EDGES).map(([id, d]) => (
            <path key={id} d={d} className={`g-edge ${lit.includes(id) ? "is-on" : ""}`} />
          ))}
          {Object.entries(NODES).map(([id, n]) => (
            <g key={id} className={`g-node ${visited.includes(id) ? "is-on" : ""} ${visited[at] === id ? "is-now" : ""} ${id === "refuse" ? "g-node--refuse" : ""}`}>
              <rect x={n.x - n.w / 2} y={n.y - 25} width={n.w} height="50" rx="6" />
              <text x={n.x} y={n.sub ? n.y - 2 : n.y + 5.5} textAnchor="middle">
                {n.label}
              </text>
              {n.sub && (
                <text x={n.x} y={n.y + 15} textAnchor="middle" className="g-sub">
                  {n.sub}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      <div className="rag__out" aria-live="polite" aria-busy={run !== null && !done}>
        {!run && <p className="rag__idle">Pick a question. You’ll see which tools it uses, what each one does, and the answer.</p>}
        {run && (
          <>
            <ol className="rag__steps">
              {run.path.slice(0, at + 1).map((s) => (
                <li key={`${run.id}-${s.node}`}>
                  <b>{NODES[s.node].label}</b> {s.did}
                </li>
              ))}
            </ol>
            {done && (
              <div className="rag__answer">
                <p>{run.answer}</p>
                {run.sources.map((s) => (
                  <p key={s} className="rag__src">
                    {s}
                  </p>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <p className="panel__note rag__note">A replay of example runs from the project’s documentation, shortened to fit.</p>
    </section>
  );
}
