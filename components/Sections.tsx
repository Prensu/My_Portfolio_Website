import { Download, Github, ArrowUp } from "lucide-react"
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
            Selected work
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
              About me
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
            <dl className="background">
              <div>
                <dt>May – Aug 2026</dt>
                <dd>
                  <h3>AI/ML Intern, Alpinist Studios</h3>
                  <p>
                    I tuned document search for chatbots and built a code review assistant
                    that uses a knowledge graph.
                  </p>
                </dd>
              </div>
              <div>
                <dt>2026</dt>
                <dd>
                  <h3>BSc in Computer Science and Information Technology</h3>
                  <p>Tribhuvan University</p>
                </dd>
              </div>
            </dl>
            <a href={profile.resume} download className="textlink">
              <Download size={18} />
              Download my résumé (PDF)
            </a>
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
          Tech stack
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
