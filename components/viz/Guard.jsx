"use client";

import { useInView, useReducedMotion, useLoop } from "../useInView";

// LawBuddy's guard: every sentence of a drafted answer is checked against the
// sources it was given and a registry of real laws. Untraceable sentences are removed.
// The answer below is a made-up illustration of the mechanism.

const LINES = [
  { text: "You can ask the landlord in writing to return your deposit after you vacate.", cite: "[1]", ok: true, why: "supported by source [1]" },
  { text: "You may claim compensation for breach under Contract Act sections 73–74.", cite: "[2]", ok: true, why: "in the law registry, cited from [2]" },
  { text: "The landlord can also be prosecuted under Section 420 IPC.", cite: "", ok: false, why: "repealed law (IPC), not in any source" },
  { text: "Next step: send a written notice with a 15-day deadline.", cite: "[3]", ok: true, why: "supported by source [3]" },
];

const SCRIPT = [
  { n: 0, ms: 900 },
  { n: 1, ms: 900 },
  { n: 2, ms: 900 },
  { n: 3, ms: 1400 },
  { n: 4, ms: 900 },
  { n: 5, ms: 2600 },
];

export default function Guard() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const reduced = useReducedMotion();
  const [, step] = useLoop(SCRIPT, inView, reduced);
  const n = step.n; // number of lines checked so far (0..4); 5 = summary
  const checked = Math.min(n, 4);

  return (
    <div className="viz guard" ref={ref}>
      <p className="guard__head">
        <span className="dim">draft answer · checked line by line</span>
      </p>
      <ol className="guard__list">
        {LINES.map((l, i) => {
          const done = i < checked;
          const scanning = i === checked && n < 4;
          const removed = done && !l.ok && n >= 4;
          return (
            <li key={l.text} className={`guard__line ${done ? (l.ok ? "ok" : "bad") : ""} ${scanning ? "scan" : ""} ${removed ? "gone" : ""}`}>
              <span className="guard__mark" aria-hidden="true">{done ? (l.ok ? "✓" : "✕") : "·"}</span>
              <span className="guard__body">
                <span className="guard__text">
                  {l.text} <span className="guard__cite">{l.cite}</span>
                </span>
                <span className="guard__why">{done ? l.why : scanning ? "checking…" : ""}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <p className={`guard__sum ${n >= 5 ? "on" : ""}`}>
        <span className="guard__shield" aria-hidden="true">◈</span> 3 verified · 1 sentence removed · references checked
      </p>
      <p className="viz__cap dim">illustrative example</p>
    </div>
  );
}
