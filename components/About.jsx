import Image from "next/image";
import { profile, about } from "@/data/profile";

export default function About() {
  const e = about.education;
  return (
    <section id="about" className="frame works">
      <h2 className="heading">About</h2>
      <div className="about">
        <Image {...profile.photo} alt={profile.name} sizes="(min-width: 800px) 36vw, 100vw" className="about__photo" />
        <div>
          <p className="about__text">{about.text}</p>
          <dl className="facts">
            <div>
              <dt>Education</dt>
              <dd>
                <b>{e.degree}</b>
                <span>{e.school}</span>
                <span>{e.period}</span>
              </dd>
            </div>
            <div>
              <dt>Coursework</dt>
              <dd>{e.coursework.join(", ")}</dd>
            </div>
            <div>
              <dt>On campus</dt>
              <dd>
                {about.roles.map((r) => (
                  <span key={r.title}>
                    <b>{r.title}</b>, {[r.org, r.period].filter(Boolean).join(", ")}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
