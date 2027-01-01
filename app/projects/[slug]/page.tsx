import Link from "next/link"
import { notFound } from "next/navigation"
import { Github, Globe2, List, FileCode2 } from "lucide-react"
import { getProjects } from "../../../server/projects"
import { caseInfo } from "../../../lib/cases"
import { Activity, Example } from "../../../components/Projects"
import { ProjectPreview, ScreenButton } from "../../../components/ProjectPreview"
import { projects } from "../../../lib/profile"
export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }))
}

type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = projects.find((p) => p.id === slug)
  return { title: p?.title || "Project unavailable", description: p?.summary }
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const [p] = await getProjects(slug)
  if (!p || !caseInfo[p.id]) notFound()
  const data = caseInfo[p.id],
    next = projects[(projects.findIndex((item) => item.id === slug) + 1) % projects.length]
  const diagram = data.screens.find((screen) => screen.diagram)
  const diagramIndex = diagram ? data.screens.indexOf(diagram) : -1
  return (
    <article className="wrap inside detail">
      <div className="inline-title">
        <a href="/?work=all#projects" className="textlink">
          <List size={17} />
          All projects
        </a>
        <Activity id={p.id} />
      </div>
      <div className="feature">
        <div>
          <div className="kind">
            {p.kind} <span aria-hidden="true">·</span> {data.year}
          </div>
          <h1>
            {p.title}
            <i>.</i>
          </h1>
          <p>{p.summary}</p>
          <div className="actions">
            <a className="button primary" href={p.repo} target="_blank" rel="noreferrer">
              <Github size={18} />
              Source code
            </a>
            {diagram && <a className="button" href="#architecture">{diagram.label}</a>}
            {p.demo && (
              <a className="button" href={p.demo} target="_blank" rel="noreferrer">
                <Globe2 size={18} />
                Live demo
              </a>
            )}
          </div>
        </div>
        <ProjectPreview id={p.id} title={p.title} variant="case" />
      </div>
      <div className="study">
        <h2>{data.focus}</h2>
        <div>
          <p>{p.story}</p>
          <h3>What I built</h3>
          <p>{p.detail}</p>
          <ol className="pipeline" aria-label="How it works">
            {data.flow.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <h3>{p.id === "lending-policy-assistant" ? "The citation check" : "Behind the code"}</h3>
          <p>{data.proof}</p>
          <Example id={p.id} />
          <a className="textlink" href={p.repo + "/" + data.path} target="_blank" rel="noreferrer">
            <FileCode2 size={19} />
            {data.link}
          </a>
          <h3>Tech stack</h3>
          <p>{p.stack.join(" · ")}</p>
        </div>
      </div>
      {diagram && (
        <section id="architecture" className="study architecture" aria-labelledby="architecture-title">
          <div>
            <h2 id="architecture-title">{diagram.label}</h2>
            {p.id === "lending-policy-assistant" ? (
              <>
                <h3>1. Build the policy database</h3>
                <p>
                  Docling and PyMuPDF extract the policy papers and memos. SQLite stores
                  documents, clauses, changes and memo sections in policy.db. An FTS5 index
                  ranks keyword matches with BM25.
                </p>
                <h3>2. Answer an employee’s question</h3>
                <p>
                  The main agent calls <code>ask_policy</code>. A research agent uses policy tools
                  to find the relevant version, open clauses, read memos and review changes.
                  The citation check compares the answer’s references with the sources returned.
                </p>
              </>
            ) : (
              <p>
                The model chooses a tool and Python validates its inputs. Each result goes back
                into the conversation so the agent can call another tool or explain the quote.
                The loop stops after eight model calls or earlier if a tool keeps failing.
              </p>
            )}
            <a className="textlink" href={`/work/${diagram.file}.webp`} target="_blank" rel="noreferrer">
              Open full-size diagram ↗
            </a>
          </div>
          <ScreenButton
            id={p.id}
            index={diagramIndex}
            className="diagram"
            label={"Open the " + diagram.label + " diagram in the viewer"}
          >
            <img
              src={`/work/${diagram.file}.webp`}
              alt={diagram.alt}
              width={diagram.w}
              height={diagram.h}
              loading="lazy"
              decoding="async"
            />
          </ScreenButton>
        </section>
      )}
      <Link href={"/projects/" + next.id} className="next-case">
        <span>Next project</span>
        <strong>{next.title}</strong>
      </Link>
    </article>
  )
}
