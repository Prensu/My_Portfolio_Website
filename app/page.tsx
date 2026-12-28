import { PortfolioSections } from "../components/Sections"
import { getProjects } from "../server/projects"
import { Mail, ArrowDownRight, MapPin, ArrowDown } from "lucide-react"
import { Keyboard } from "../components/Keyboard"
import { Clock } from "../components/Shell"
import { Socials } from "../components/Icons"

export default async function Home() {
  const projects = await getProjects()
  return (
    <>
      <section id="home" className="home wrap" tabIndex={-1}>
        <div className="hero">
          <div className="intro">
            <div className="greeting">
              <svg aria-hidden="true" width="29" height="29" viewBox="0 0 32 32">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  d="M16 1v30M1 16h30M5.39 5.39l21.22 21.22M26.61 5.39 5.39 26.61"
                />
              </svg>
              Namaste, I’m
            </div>
            <h1>
              <span>Prensu</span>{" "}
              <span>
                Dangol<i>.</i>
                <svg className="flourish" viewBox="0 0 300 25" fill="currentColor" aria-hidden="true">
                  <path d="M2 19Q93 -5 221 4Q248 6 295 14Q303 18 294 18Q139 1 7 24Q-2 25 2 19Z" />
                </svg>
              </span>
            </h1>
            <p>
              <strong>AI/ML engineer &amp; full-stack developer.</strong>
              I build tools for searching documents, reviewing code and running online stores.
            </p>
            <div className="actions">
              <a className="button primary" href="#projects">
                View projects <ArrowDownRight size={19} />
              </a>
              <a className="button" href="#contact">
                <Mail size={18} />
                Get in touch
              </a>
            </div>
          </div>
          <Keyboard />
        </div>
        <footer className="status">
          <Socials />
          <a href="#projects" className="scroll-cue">
            <ArrowDown size={16} /> Scroll to explore
          </a>
          <div className="timezone">
            <MapPin size={17} />
            Lalitpur, Nepal <span className="slash">/</span> <Clock />
          </div>
        </footer>
      </section>
      <PortfolioSections projects={projects} />
    </>
  )
}
