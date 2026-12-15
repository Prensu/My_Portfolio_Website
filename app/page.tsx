import { PortfolioSections } from "../components/Sections"
import { getProjects } from "../server/projects"
import { Mail, LayoutGrid, MapPin } from "lucide-react"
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
              </span>
            </h1>
            <p>AI/ML engineer and full-stack developer based in Lalitpur, Nepal.</p>
            <div className="actions">
              <a className="button primary" href="#projects">
                <LayoutGrid size={18} />
                View projects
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
          <div className="timezone">
            <MapPin size={17} />
            Nepal <span className="slash">/</span> <Clock />
          </div>
        </footer>
      </section>
      <PortfolioSections projects={projects} />
    </>
  )
}
