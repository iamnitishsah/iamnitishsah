import NeuralField from "@/components/NeuralField";
import Spine from "@/components/Spine";
import Reveal from "@/components/Reveal";
import Metric from "@/components/Metric";
import Pipeline from "@/components/viz/Pipeline";
import StateMachine from "@/components/viz/StateMachine";
import Router from "@/components/viz/Router";
import Forecast from "@/components/viz/Forecast";
import Guard from "@/components/viz/Guard";
import Stats, { RepoStrip } from "@/components/Stats";
import CopyEmail from "@/components/CopyEmail";
import { profile, experience, projects, stack, achievements } from "@/data/profile";
import { getStats } from "@/lib/stats";
import { cfTier, ccTier } from "@/lib/ratings";

// Re-generate the page (and its live stats) at most once an hour.
export const revalidate = 3600;

const SECTIONS = [
  { id: "home", label: "home" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "stats", label: "live stats" },
  { id: "stack", label: "stack" },
  { id: "achievements", label: "achievements" },
  { id: "contact", label: "contact" },
];

const VIZ = { router: Router, statemachine: StateMachine, forecast: Forecast, guard: Guard };

const USED_IN = {
  saptang: "Saptang Labs",
  sectra: "S.E.C.T.R.A",
  northstar: "NorthStar",
  foodops: "FoodOps.AI",
  lawbuddy: "LawBuddy",
  cp: "competitive programming",
};

const TAG_LABEL = { backend: "backend", ml: "ml", genai: "genai" };

function SecHead({ idx, name, title, sub }) {
  return (
    <Reveal className="sechead">
      <p className="eyebrow">
        <span className="eyebrow__v">0{idx}</span> {name}
      </p>
      <h2 className="sechead__title">{title}</h2>
      {sub && <p className="sechead__sub">{sub}</p>}
    </Reveal>
  );
}

export default async function Home() {
  const stats = await getStats();
  const cf = stats.codeforces;
  const cc = stats.codechef;
  const lc = stats.leetcode;

  const listNodes = achievements.map((a) => {
    if (a.live === "codeforces")
      return {
        title: cfTier(cf.maxRating).name.replace(/^\w/, (c) => c.toUpperCase()),
        event: "Codeforces",
        where: `max rating ${cf.maxRating}`,
        note: `${cf.contests} rated contests`,
        href: profile.links.codeforces,
        color: cfTier(cf.maxRating).color,
      };
    if (a.live === "codechef")
      return {
        title: `${ccTier(cc.maxRating).stars}★`,
        event: "CodeChef",
        where: `max rating ${cc.maxRating}`,
        note: cc.contests ? `${cc.contests} contests` : "",
        href: profile.links.codechef,
        color: ccTier(cc.maxRating).color,
      };
    return a;
  });

  return (
    <>
      <header className="top">
        <a href="#home" className="top__brand">
          <span className="top__node" aria-hidden="true" />
          nitish<span className="dim">.sah</span>
        </a>
        <nav className="top__nav">
          <a href="#projects">projects</a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            github
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            linkedin
          </a>
          <a href="#contact" className="btn btn--sm">
            get in touch
          </a>
        </nav>
      </header>

      <Spine sections={SECTIONS} />

      <main>
        {/* 01 — home */}
        <section id="home" className="hero">
          <div className="hero__text">
            <p className="eyebrow hero__status">
              <span className="dot dot--live" /> {profile.status}
            </p>
            <h1 className="hero__name">
              <span>{profile.first}</span>
              <span>{profile.last}</span>
            </h1>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__tag">{profile.tagline}</p>
            <ul className="hero__meta">
              {profile.meta.map((m) => (
                <li key={m}>{m}</li>
              ))}
              <li>
                CF max <b style={{ color: cfTier(cf.maxRating).color }}>{cf.maxRating}</b>
              </li>
              <li>
                LC <b>{lc.solved}</b> solved
              </li>
            </ul>
            <div className="hero__cta">
              <a href="#projects" className="btn btn--solid">
                See the work
              </a>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </div>
          </div>
          <NeuralField />
        </section>

        {/* 02 — experience */}
        <section id="experience" className="sec">
          <div className="wrap">
            <SecHead idx={2} name="experience" title={experience.company} sub={experience.domain} />
            <Reveal className="exp__role">
              <span>{experience.role}</span>
              <span className="dim">{experience.period}</span>
              <span className="dim">{experience.where}</span>
              <a href={experience.certificate} target="_blank" rel="noreferrer" className="link">
                certificate ↗
              </a>
            </Reveal>
            <Reveal delay={80}>
              <Pipeline />
            </Reveal>
            <div className="exp__grid">
              <Reveal as="dl" className="metrics metrics--lg">
                {experience.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>
                      <Metric value={m.value} />
                    </dd>
                  </div>
                ))}
              </Reveal>
              <Reveal delay={120} className="exp__side">
                <ul className="ticks ticks--tagged">
                  {experience.points.map((p) => (
                    <li key={p.text}>
                      <span className={`tag tag--${p.tag}`}>{TAG_LABEL[p.tag]}</span>
                      {p.text}
                    </li>
                  ))}
                </ul>
                <ul className="chips">
                  {experience.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03 — projects */}
        <section id="projects" className="sec">
          <div className="wrap">
            <SecHead
              idx={3}
              name="projects"
              title="Selected work"
              sub="Four systems I built end to end. Each diagram shows how it actually behaves."
            />
            <div className="projects">
              {projects.map((p, i) => {
                const Viz = VIZ[p.viz];
                return (
                  <article key={p.id} className={`proj ${i % 2 ? "proj--flip" : ""}`}>
                    <Reveal className="proj__viz">{Viz && <Viz />}</Reveal>
                    <Reveal delay={100} className="proj__body">
                      <p className="eyebrow">
                        {p.algo} <span className="dim">· {p.year}</span>
                      </p>
                      <h3 className="proj__title">{p.title}</h3>
                      <p className="proj__blurb">{p.blurb}</p>
                      <dl className="metrics">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <dt>{m.label}</dt>
                            <dd>
                              <Metric value={m.value} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <details className="proj__more">
                        <summary>under the hood</summary>
                        <ul className="ticks">
                          {p.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </details>
                      <ul className="chips">
                        {p.stack.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <div className="proj__links">
                        {p.links.map((l, k) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className={`btn btn--sm ${k === 0 ? "btn--solid" : ""}`}
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    </Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04 — live stats */}
        <section id="stats" className="sec">
          <div className="wrap">
            <SecHead
              idx={4}
              name="live stats"
              title="Problem solving"
              sub="Pulled from each platform every hour — nothing on this part of the page is typed in."
            />
            <Reveal>
              <Stats stats={stats} />
            </Reveal>
            <Reveal delay={80}>
              <RepoStrip github={stats.github} />
            </Reveal>
          </div>
        </section>

        {/* 05 — stack */}
        <section id="stack" className="sec">
          <div className="wrap">
            <SecHead idx={5} name="stack" title="Toolbox" sub="Hover a tool to see where I used it. Faded ones are things I'm still learning or have used lightly." />
            <div className="stack">
              {stack.map((g, gi) => (
                <Reveal key={g.key} delay={gi * 50} className="stack__group">
                  <h3 className="stack__title">{g.key}</h3>
                  <ul className="stack__items">
                    {g.items.map((it) => (
                      <li key={it.name}>
                        <span
                          className={`stack__chip ${it.in.length ? "" : "stack__chip--soft"}`}
                          tabIndex={0}
                          data-in={
                            it.in.length ? `used in · ${it.in.map((x) => USED_IN[x] || x).join(", ")}` : "learning / used lightly"
                          }
                        >
                          {it.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — achievements */}
        <section id="achievements" className="sec">
          <div className="wrap">
            <SecHead idx={6} name="achievements" title="Recognition" sub="Hackathons, contests and certifications." />
            <ol className="wins" aria-label="Achievements">
              {listNodes.map((n, i) => (
                <Reveal as="li" key={`${n.event}-${n.title}`} delay={i * 60} className="wins__item">
                  <a href={n.href} target="_blank" rel="noreferrer" className="wins__card">
                    <span className="wins__title" style={n.color ? { color: n.color } : undefined}>
                      {n.title}
                    </span>
                    <span className="wins__event">{n.event}</span>
                    <span className="wins__where">{n.where}</span>
                    {n.note && <span className="wins__note">{n.note}</span>}
                  </a>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* 07 — contact */}
        <section id="contact" className="sec sec--end">
          <div className="wrap">
            <Reveal className="end">
              <p className="eyebrow">
                <span className="eyebrow__v">07</span> contact
              </p>
              <h2 className="end__title">
                Let’s build something <span className="end__accent">that works.</span>
              </h2>
              <p className="end__sub">{profile.status}. Fastest reply is email.</p>
              <CopyEmail email={profile.email} />
              <ul className="end__links">
                {[
                  ["LinkedIn", profile.links.linkedin],
                  ["GitHub", profile.links.github],
                  ["LeetCode", profile.links.leetcode],
                  ["Codeforces", profile.links.codeforces],
                  ["CodeChef", profile.links.codechef],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <footer className="foot">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span className="dim">Next.js · stats refresh hourly</span>
          </footer>
        </section>
      </main>
    </>
  );
}
