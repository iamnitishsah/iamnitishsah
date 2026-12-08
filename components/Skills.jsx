"use client";

import { useState } from "react";
import { skills, usedIn } from "@/data/profile";

// Pick a project or company and the skills used there light up in their area colour.
export default function Skills() {
  const [where, setWhere] = useState(null);
  const count = where ? skills.flatMap((g) => g.items).filter((s) => s.in.includes(where)).length : 0;

  return (
    <section id="skills" className="frame works">
      <h2 className="heading">Skills</h2>
      <div className="skills__pick" role="group" aria-label="Show where skills were used">
        {Object.entries(usedIn).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={id === where} onClick={() => setWhere(id === where ? null : id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="skills__hint" aria-live="polite">
        {where ? `${count} skills used ${where === "saptang" ? "at" : "in"} ${usedIn[where]}` : "Pick one to see which skills I used there."}
      </p>
      <div className={`skills ${where ? "is-filtered" : ""}`}>
        {skills.map((g) => (
          <section key={g.title} className={`skillset skillset--${g.area || "base"}`}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.name} className={where && s.in.includes(where) ? "is-on" : undefined}>
                  {s.name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
