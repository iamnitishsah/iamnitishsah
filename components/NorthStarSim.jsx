"use client";

import { useState } from "react";

// NorthStar's goal workflow (the GoalStatus enum). The visitor plays all three roles;
// a button works only when that role is allowed to act on the goal's current state.

const STATES = {
  DRAFT: { x: 56, y: 40, label: "Draft" },
  SUBMITTED: { x: 180, y: 40, label: "Submitted" },
  LOCKED: { x: 304, y: 40, label: "Locked" },
  RETURNED: { x: 180, y: 168, label: "Returned" },
  ADMIN_UNLOCKED: { x: 304, y: 168, label: "Unlocked" },
};
const EDGES = {
  "DRAFT-SUBMITTED": "M106 40H130",
  "SUBMITTED-LOCKED": "M230 40H254",
  "SUBMITTED-RETURNED": "M164 64V144",
  "RETURNED-SUBMITTED": "M196 144V64",
  "LOCKED-ADMIN_UNLOCKED": "M304 64V144",
  "ADMIN_UNLOCKED-SUBMITTED": "M272 144L218 64",
};
const ROLES = [
  { role: "Employee", moves: [{ name: "Submit goal", from: ["DRAFT", "RETURNED", "ADMIN_UNLOCKED"], to: "SUBMITTED", log: "submitted the goal" }] },
  {
    role: "Manager",
    moves: [
      { name: "Approve", from: ["SUBMITTED"], to: "LOCKED", log: "approved it, so it’s locked" },
      { name: "Return", from: ["SUBMITTED"], to: "RETURNED", log: "sent it back for changes" },
    ],
  },
  { role: "Admin", moves: [{ name: "Unlock", from: ["LOCKED"], to: "ADMIN_UNLOCKED", log: "unlocked it for editing" }] },
];
const WAITING = {
  DRAFT: "The goal is a draft. Only the employee can submit it.",
  SUBMITTED: "The goal is submitted. Only the manager can approve or return it.",
  LOCKED: "The goal is locked. Only an admin can unlock it.",
  RETURNED: "The goal was returned. The employee can edit it and submit again.",
  ADMIN_UNLOCKED: "The goal is unlocked. The employee can edit it and submit again.",
};

export default function NorthStarSim() {
  const [state, setState] = useState("DRAFT");
  const [log, setLog] = useState([]);
  const last = log[log.length - 1];

  const move = (role, m) => {
    if (!m.from.includes(state)) return;
    setLog((l) => [...l, { n: l.length + 1, role, text: m.log, edge: `${state}-${m.to}` }]);
    setState(m.to);
  };
  const reset = () => {
    setState("DRAFT");
    setLog([]);
  };

  return (
    <section className="panel panel--backend flow" aria-label="NorthStar simulation">
      <div>
        <h4 className="panel__title">Move a goal through approval</h4>
        <p className="flow__now" aria-live="polite">
          {WAITING[state]}
        </p>
        <div className="flow__roles">
          {ROLES.map(({ role, moves }) => (
            <div key={role} role="group" aria-label={role}>
              <p>{role}</p>
              {moves.map((m) => (
                <button key={m.name} type="button" className="card-btn" aria-disabled={!m.from.includes(state)} onClick={() => move(role, m)}>
                  {m.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flow__graph">
        <svg viewBox="0 0 360 208" role="img" aria-label={`Workflow states. The goal is now ${STATES[state].label}.`}>
          <defs>
            {["", "-on"].map((k) => (
              <marker key={k} id={`ns-tip${k}`} className={`g-tip${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
                <path d="M0 0L10 5L0 10Z" />
              </marker>
            ))}
          </defs>
          {Object.entries(EDGES).map(([id, d]) => {
            const on = last?.edge === id;
            return <path key={id} d={d} className={`g-edge ${on ? "is-on" : ""}`} markerEnd={`url(#ns-tip${on ? "-on" : ""})`} />;
          })}
          {Object.entries(STATES).map(([id, s]) => (
            <g key={id} className={`g-node ${id === state ? "is-on is-now" : ""}`}>
              <rect x={s.x - 50} y={s.y - 24} width="100" height="48" rx="6" />
              <text x={s.x} y={s.y + 5.5} textAnchor="middle">
                {s.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flow__log">
        <div className="flow__loghead">
          <p>Audit log</p>
          {log.length > 0 && (
            <button type="button" onClick={reset}>
              Start over
            </button>
          )}
        </div>
        {log.length === 0 ? (
          <p className="flow__empty">Every move is recorded here.</p>
        ) : (
          <ol>
            {log
              .slice(-5)
              .reverse()
              .map((e) => (
                <li key={e.n}>
                  <b>{e.role}</b> {e.text}
                </li>
              ))}
          </ol>
        )}
      </div>
    </section>
  );
}
