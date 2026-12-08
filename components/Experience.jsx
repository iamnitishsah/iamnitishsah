import { experience } from "@/data/profile";
import { AREA, Nums, Stack } from "./Projects";

export default function Experience() {
  return (
    <section id="experience" className="frame works">
      <h2 className="heading">Experience</h2>
      <div className="jobs">
        {experience.map((e) => (
          <article key={e.id} id={e.id} className="job">
            <header>
              <h3 className="job__company">{e.company}</h3>
              <p className="job__role">{e.role}</p>
              <p className="job__when">{[e.period, e.where].filter(Boolean).join(", ")}</p>
              {e.certificate && (
                <a href={e.certificate} target="_blank" rel="noreferrer" className="job__link">
                  Certificate
                </a>
              )}
            </header>
            <div className="job__body">
              {e.summary && <p className="work__blurb">{e.summary}</p>}
              {e.metrics && <Nums items={e.metrics} />}
              {e.points && (
                <ul className="job__points">
                  {e.points.map((p) => (
                    <li key={p.text}>
                      <span className={`area area--${p.area}`}>{AREA[p.area]}</span>
                      <p>{p.text}</p>
                    </li>
                  ))}
                </ul>
              )}
              {e.stack && <Stack items={e.stack} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
