import { Download, Github, Mail } from "lucide-react"
import { Contact } from "./Contact"
import { Socials } from "./Icons"
import { Projects } from "./Projects"
import { SkillIcon } from "./Deck"
import { skills } from "../lib/skills"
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
              I’m Prensu, an AI/ML engineer and full-stack developer from Lalitpur, Nepal.
            </p>
            <p>
              I build tools that help people find answers in documents and automate repetitive work. I
              work in Python for machine learning and use TypeScript and React for the interfaces people
              interact with.
            </p>
            <p>
              During my AI/ML internship at Alpinist Studios, I worked on retrieval systems that help
              language models find relevant information before they answer a question.
            </p>
            <p>
              Away from my desk, I enjoy trekking and filming with my GoPro. Cleaning up the audio from
              those trips inspired me to build Audio Noise Cleaner.
            </p>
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
        <ul className="tool-grid">
          {skills.map((skill) => (
            <li key={skill.code}>
              <span className="key-icon">
                <SkillIcon skill={skill} size={27} />
              </span>
              <div>
                <strong>{skill.name}</strong>
                <small>{skill.label}</small>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap inside" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
        <Contact />
      </section>
      <footer className="wrap endbar">
        <a className="textlink" href="#home">
          Back to top
        </a>
      </footer>
    </>
  )
}
