"use client";

import { useInView, useReducedMotion, useLoop } from "../useInView";

// FoodOps.AI: a weekly demand series, a P50 forecast and a P10-P90 band, then the real
// values arriving. Illustrative shape only, drawn from a seeded generator.

const W = 560;
const H = 260;
const PAD = { l: 14, r: 14, t: 18, b: 26 };
const HIST = 40;
const FUT = 14;
const TOTAL = HIST + FUT;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const r = rng(7);
const base = (i) => 100 + 22 * Math.sin((i / 13) * Math.PI * 2) + i * 0.5;
const actual = Array.from({ length: TOTAL }, (_, i) => base(i) + (r() - 0.5) * 18);
const p50 = Array.from({ length: FUT }, (_, k) => base(HIST + k) + (k % 3 === 0 ? 1 : -1));
const spread = (k) => 9 + k * 1.1;

const lo = 60;
const hi = 175;
const x = (i) => PAD.l + (i / (TOTAL - 1)) * (W - PAD.l - PAD.r);
const y = (v) => PAD.t + (1 - (v - lo) / (hi - lo)) * (H - PAD.t - PAD.b);

const line = (pts) => pts.map(([i, v], k) => `${k ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
const histPath = line(actual.slice(0, HIST).map((v, i) => [i, v]));
const p50Path = line(p50.map((v, k) => [HIST - 1 + k + 1, v]));
const bandPath =
  p50.map((v, k) => `${k ? "L" : "M"}${x(HIST + k).toFixed(1)} ${y(v + spread(k)).toFixed(1)}`).join(" ") +
  " " +
  [...p50].reverse().map((v, k) => `L${x(HIST + FUT - 1 - k).toFixed(1)} ${y(v - spread(FUT - 1 - k)).toFixed(1)}`).join(" ") +
  " Z";

const SCRIPT = [
  { stage: 0, ms: 1700 }, // history draws
  { stage: 1, ms: 1100 }, // band + P50
  { stage: 2, ms: 3600 }, // actuals arrive
  { stage: 3, ms: 1500 }, // hold
];

export default function Forecast() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const reduced = useReducedMotion();
  const [, step] = useLoop(SCRIPT, inView, reduced);
  const stage = step.stage;
  const divX = x(HIST - 0.5);
  const inBand = (k) => Math.abs(actual[HIST + k] - p50[k]) <= spread(k);

  return (
    <div className="viz fc" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Demand forecast with a P10 to P90 band">
        <line x1={divX} x2={divX} y1={PAD.t} y2={H - PAD.b} className="fc__div" />
        <text x={divX - 8} y={PAD.t + 6} textAnchor="end" className="fc__lbl">history</text>
        <text x={divX + 8} y={PAD.t + 6} className="fc__lbl">14-week hold-out</text>

        <path d={histPath} className={`fc__hist ${stage === 0 ? "draw" : ""}`} pathLength="1" />
        <path d={bandPath} className={`fc__band ${stage >= 1 ? "on" : ""}`} />
        <path d={p50Path} className={`fc__p50 ${stage >= 1 ? "on" : ""}`} />

        {actual.slice(HIST).map((v, k) => (
          <circle
            key={k}
            cx={x(HIST + k)}
            cy={y(v)}
            r="3.4"
            className={`fc__pt ${inBand(k) ? "" : "out"} ${stage >= 2 ? "on" : ""}`}
            style={{ transitionDelay: stage >= 2 ? `${k * 190}ms` : "0ms" }}
          />
        ))}
      </svg>
      <div className="viz__cap fc__cap">
        <span><i className="sw sw--h" /> actual demand</span>
        <span><i className="sw sw--p" /> P50 forecast</span>
        <span><i className="sw sw--b" /> P10–P90 band</span>
        <span className="dim">illustrative series</span>
      </div>
    </div>
  );
}
