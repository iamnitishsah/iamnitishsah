import Ask from "@/components/Ask";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import { profile } from "@/data/profile";

// Rebuild the page, and its contest numbers, at most once an hour.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <header className="site">
        <div className="frame site__in">
          <a href="#home" className="site__name">
            Nitish Sah
          </a>
          <nav className="site__nav" aria-label="Sections">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills" className="wide">
              Skills
            </a>
            <a href="#about" className="wide">
              About
            </a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="intro frame">
          <h1 className="intro__name">{profile.name}</h1>
          <div className="intro__grid">
            <div className="intro__who">
              <p className="intro__role">{profile.role}</p>
              <p className="intro__tag">{profile.tagline}</p>
              <p className="intro__now">{profile.now}</p>
              <p className="intro__study">{profile.study}</p>
              <div className="intro__cta">
                <a href="#projects" className="button">
                  See projects
                </a>
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
            <Ask />
          </div>
        </section>

        <Projects />

        <Experience />

        <Skills />

        <About />

        <Achievements />

        <Contact />
      </main>

      <footer className="foot">
        <div className="frame">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  );
}
