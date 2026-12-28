import Link from "next/link"
import { notFound } from "next/navigation"
import { Github, Globe2, List, FileCode2 } from "lucide-react"
import { getProjects } from "../../../server/projects"
import { caseInfo } from "../../../lib/cases"
import { Activity } from "../../../components/Projects"
import { ProjectPreview } from "../../../components/ProjectPreview"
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
  return (
    <article className="wrap inside detail">
      <div className="inline-title">
        <a href="/#projects" className="textlink">
          <List size={17} />
          All projects
        </a>
        <Activity id={p.id} />
      </div>
      <div className="feature">
        <div>
          <div className="kind">
            {p.kind} <span>/</span> {data.year}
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
            {p.demo && (
              <a className="button" href={p.demo} target="_blank" rel="noreferrer">
                <Globe2 size={18} />
                Live demo
              </a>
            )}
          </div>
        </div>
        <ProjectPreview id={p.id} title={p.title} />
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
          <h3>Behind the code</h3>
          <p>{data.proof}</p>
          <a className="textlink" href={p.repo + "/" + data.path} target="_blank" rel="noreferrer">
            <FileCode2 size={19} />
            {data.link}
          </a>
          <h3>Tech stack</h3>
          <p>{p.stack.join(" · ")}</p>
        </div>
      </div>
      <Link href={"/projects/" + next.id} className="next-case">
        <span>Next project</span>
        <strong>{next.title}</strong>
      </Link>
    </article>
  )
}
