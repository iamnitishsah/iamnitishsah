"use client";

import { useRef, useState } from "react";
import { questions, consoleNote } from "@/data/console";

// The hero console. It opens on a set of question cards. Picking one drops it down a
// wire into one of five lanes, then shows a prepared answer with links to its sources.

const LANES = [
  ["genai", "GenAI"],
  ["ml", "ML"],
  ["backend", "Backend"],
  ["profile", "Profile"],
  ["refuse", "Refuse"],
];

// Wires leave from above the first lane and land on the centre of each one.
const wire = (i) => {
  const x = 10 + i * 20;
  return `M10 0 C10 24 ${x} 14 ${x} 40`;
};

function Arrow({ back }) {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d={back ? "M17 10H4M9 4.5 3.5 10 9 15.5" : "M3 10h13M11 4.5 16.5 10 11 15.5"} />
    </svg>
  );
}

function Route({ to }) {
  const on = LANES.findIndex(([id]) => id === to);
  return (
    <div className="route">
      <div className="route__wires" aria-hidden="true">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none">
          {LANES.map(([id], i) => (
            <path key={id} d={wire(i)} />
          ))}
        </svg>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="is-on">
          <path d={wire(on)} />
        </svg>
      </div>
      <ul className="route__lanes" aria-hidden="true">
        {LANES.map(([id, label]) => (
          <li key={id} className={`lane--${id} ${id === to ? "is-on" : ""}`}>
            {label}
          </li>
        ))}
      </ul>
      <p className="sr">Routed to {LANES[on][1]}.</p>
    </div>
  );
}

export default function Ask() {
  const [open, setOpen] = useState(null); // index of the question being answered
  const panel = useRef(null);
  const cards = useRef([]);

  const show = (i) => {
    setOpen(i);
    // The cards run below the fold on a phone, so bring the top of the answer into view.
    if (panel.current.getBoundingClientRect().top < 64) panel.current.scrollIntoView({ block: "start" });
  };
  const back = () => {
    const last = open;
    setOpen(null);
    requestAnimationFrame(() => cards.current[last]?.focus({ preventScroll: true }));
  };

  const item = open === null ? null : questions[open];
  const next = open === null ? null : (open + 1) % questions.length;

  return (
    <section className="ask" ref={panel} aria-label="Ask about my work">
      {/* Both views share one grid cell, so the panel keeps its height on wider screens. */}
      <div className={`ask__pick ${item ? "is-away" : ""}`}>
        <h2 className="ask__q">Ask about my work</h2>
        <p className="ask__lead">Pick a question to see how it’s routed, the answer, and where it came from.</p>
        <ul className="ask__cards">
          {questions.map((q, i) => (
            <li key={q.id}>
              <button type="button" className="card-btn" ref={(el) => void (cards.current[i] = el)} onClick={() => show(i)}>
                {q.q}
                <Arrow />
              </button>
            </li>
          ))}
        </ul>
        <p className="ask__note">{consoleNote}</p>
      </div>

      {item && (
        <div className="ask__answer" key={item.id}>
          <button type="button" className="ask__back" onClick={back}>
            <Arrow back />
            All questions
          </button>
          <h2 className="ask__q" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
            {item.q}
          </h2>
          <Route to={item.route} />
          <div className="ask__a">
            <p>{item.answer}</p>
            <p className="ask__src">
              <span>Sources</span>
              {item.sources.map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label}
                </a>
              ))}
            </p>
          </div>
          <div className="ask__next">
            <button type="button" className="card-btn" onClick={() => show(next)}>
              <span>
                <span className="ask__nextlabel">Next question</span>
                {questions[next].q}
              </span>
              <Arrow />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
