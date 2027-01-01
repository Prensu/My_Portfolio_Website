import { Download, Github, Mail, BriefcaseBusiness, GraduationCap, ArrowUp } from "lucide-react"
import { Contact } from "./Contact"
import { Socials } from "./Icons"
import { Projects } from "./Projects"
import { TechStack } from "./TechStack"
import { Himalayas } from "./Himalayas"
import { profile, type Project } from "../lib/profile"

export function PortfolioSections({ projects }: { projects: Project[] }) {
  return (
    <>
      <section className="wrap inside" id="projects" aria-labelledby="work-title" tabIndex={-1}>
        <div className="inline-title">
          <h2 className="section-title" id="work-title">
            Selected work<i>.</i>
          </h2>
          <a
            className="textlink"
            href={profile.github + "?tab=repositories"}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={19} /> All on GitHub
          </a>
        </div>
        <Projects list={projects} />
      </section>
      <section className="wrap inside about" id="about" aria-labelledby="bio-title" tabIndex={-1}>
        <div className="bio">
          <div>
            <h2 className="section-title" id="bio-title">
              About me<i>.</i>
            </h2>
            <p className="lead">
              I’m an AI/ML engineer and full-stack developer based in Lalitpur, Nepal.
            </p>
            <p>
              I build AI tools that help people check where an answer came from. My{" "}
              <a href="/projects/lending-policy-assistant/">Lending Policy Assistant</a> traces
              lending rules back to policy documents. I also build storefronts like{" "}
              <a href="/projects/shikali-threads/">Shikali Threads</a>.
            </p>
            <div className="background">
              <div>
                <BriefcaseBusiness aria-hidden="true" />
                <div>
                  <h3>AI/ML Intern</h3>
                  <span>Alpinist Studios</span>
                  <p>
                    I tuned document search for chatbots and built a code review assistant
                    that uses a knowledge graph.
                  </p>
                </div>
                <small>May – Aug 2026</small>
              </div>
              <div>
                <GraduationCap aria-hidden="true" />
                <div>
                  <h3>BSc in Computer Science and Information Technology</h3>
                  <span>Tribhuvan University</span>
                </div>
                <small>2026</small>
              </div>
            </div>
            <div className="actions">
              <a href={profile.resume} download className="button primary">
                <Download size={18} />
                Resume
              </a>
              <a href="#contact" className="button">
                <Mail size={18} />
                Get in touch
              </a>
            </div>
          </div>
          <figure>
            <img width="460" height="460" src="/prensu.jpg" alt="Prensu Dangol" loading="lazy" />
            <figcaption>
              <span>Prensu Dangol</span>
              <Socials />
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap inside" id="stack" aria-labelledby="stack-title" tabIndex={-1}>
        <h2 className="section-title" id="stack-title">
          Tech stack<i>.</i>
        </h2>
        <TechStack />
      </section>
      <section className="wrap inside" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
        <Contact />
      </section>
      <footer className="endbar">
        <Himalayas />
        <div className="credits">
          <div className="wrap">
            <span>© {new Date().getFullYear()} Prensu Dangol</span>
            <a href="#home">Back to top <ArrowUp size={17} /></a>
          </div>
        </div>
      </footer>
    </>
  )
}
