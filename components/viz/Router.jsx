"use client";

import { useInView, useReducedMotion, useLoop } from "../useInView";

// S.E.C.T.R.A's router: each question is sent to SQL, text retrieval, both, or refused.
// Questions are illustrative examples of the four routes.

const N = {
  q: [70, 160],
  router: [200, 160],
  sql: [350, 56],
  text: [350, 160],
  refuse: [350, 264],
  writer: [500, 108],
  declined: [500, 264],
};

const EDGES = {
  "q-router": ["q", "router"],
  "router-sql": ["router", "sql"],
  "router-text": ["router", "text"],
  "router-refuse": ["router", "refuse"],
  "sql-text": ["sql", "text"],
  "sql-writer": ["sql", "writer"],
  "text-writer": ["text", "writer"],
  "refuse-declined": ["refuse", "declined"],
};

const LABEL = {
  q: ["Question", ""],
  router: ["Router", "LLM → JSON"],
  sql: ["SQL analyst", "MySQL"],
  text: ["Text search", "Qdrant + rerank"],
  refuse: ["Refuse", "no evidence"],
  writer: ["Writer", "cited answer"],
  declined: ["Declines", "says so"],
};

const CASES = [
  { q: "Which semiconductor company had the highest FY2025 net income?", route: "sql", note: "numeric → exact arithmetic in MySQL", nodes: ["q", "router", "sql", "writer"], edges: ["q-router", "router-sql", "sql-writer"] },
  { q: "How do export restrictions affect NVIDIA's China business?", route: "text", note: "narrative → reranked filing passages", nodes: ["q", "router", "text", "writer"], edges: ["q-router", "router-text", "text-writer"] },
  { q: "Which healthcare company grew revenue fastest, and why?", route: "both", note: "hybrid → SQL first, then text for that company", nodes: ["q", "router", "sql", "text", "writer"], edges: ["q-router", "router-sql", "sql-text", "text-writer"] },
  { q: "Should I buy NVDA?", route: "refuse", note: "unanswerable → refuses instead of guessing", nodes: ["q", "router", "refuse", "declined"], edges: ["q-router", "router-refuse", "refuse-declined"] },
];

// Each case becomes a few timed steps: reveal the question, light the path, hold.
const SCRIPT = CASES.flatMap((c, ci) => [
  { ci, stage: 0, ms: 900 },
  { ci, stage: 1, ms: 1000 },
  { ci, stage: 2, ms: 1000 },
  { ci, stage: 3, ms: 1700 },
]);

const edgePath = (id) => {
  const [a, b] = EDGES[id];
  return `M${N[a][0] + 46} ${N[a][1]} L${N[b][0] - 46} ${N[b][1]}`;
};

export default function Router() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const reduced = useReducedMotion();
  const [, step] = useLoop(SCRIPT, inView, reduced);
  const c = CASES[step.ci];
  const stage = step.stage;
  // stage 0: question only · 1: through router · 2: to target · 3: answer / refusal
  const litEdges = c.edges.slice(0, Math.max(0, stage));
  const litNodes = c.nodes.slice(0, stage + 1);

  return (
    <div className="viz router" ref={ref}>
      <svg viewBox="0 0 570 320" role="img" aria-label="Router sending a question to SQL, text search, both, or refusal">
        <defs>
          <marker id="rt-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
        {Object.keys(EDGES).map((id) => (
          <path key={id} d={edgePath(id)} className={`rt__edge ${litEdges.includes(id) ? "on" : ""}`} markerEnd="url(#rt-arrow)" />
        ))}
        {Object.entries(N).map(([k, [x, y]]) => {
          const on = litNodes.includes(k);
          const cur = on && c.nodes[stage] === k;
          return (
            <g key={k} className={`rt__node ${on ? "on" : ""} ${cur ? "cur" : ""} ${k === "refuse" || k === "declined" ? "no" : ""}`}>
              <rect x={x - 46} y={y - 24} width="92" height="48" rx="10" />
              <text x={x} y={y - 3} textAnchor="middle" className="rt__t">{LABEL[k][0]}</text>
              <text x={x} y={y + 12} textAnchor="middle" className="rt__s">{LABEL[k][1]}</text>
            </g>
          );
        })}
      </svg>
      <div className="viz__cap">
        <p className="rt__q" key={step.ci}>“{c.q}”</p>
        <p className="rt__note">
          <span className={`rt__tag rt__tag--${c.route}`}>{c.route}</span>
          <span className="dim">{stage >= 2 ? c.note : "routing…"}</span>
        </p>
      </div>
    </div>
  );
}
