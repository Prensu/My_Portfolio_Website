"use client"
import { useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight, Github } from "lucide-react"
import { ProjectPreview } from "./ProjectPreview"
import { caseInfo } from "../lib/cases"
import type { Project } from "../lib/profile"

export function Projects({ list }: { list: Project[] }) {
  const [group, setGroup] = useState("All")
  const shown = list.filter((p) =>
    group === "Live" ? Boolean(p.demo) : group === "All" || caseInfo[p.id].group === group,
  )
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", "Live", "Web", "AI", "Tools"].map((name) => (
          <button key={name} aria-pressed={group === name} onClick={() => setGroup(name)}>
            {name === "Live" && <i aria-hidden="true" />}{name}
          </button>
        ))}
        <span aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="gallery" key={group}>
        {shown.map((p, i) => (
          <article className="project" key={p.id} style={{ animationDelay: i * 55 + "ms" }}>
            <ProjectPreview id={p.id} title={p.title} />
            <div className="kind">
              {p.kind} <span>/</span> {caseInfo[p.id].year}
            </div>
            <h3>
              <a href={"/projects/" + p.id}>{p.title}</a>
            </h3>
            <p>{p.summary}</p>
            <div className="project-links">
              <a className="case-link" href={"/projects/" + p.id}>
                Case study <ArrowRight size={16} />
              </a>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer">
                  {p.id === "review" ? "Live demo" : "Visit site"} <ArrowUpRight size={17} />
                </a>
              )}
              <a href={p.repo} aria-label={p.title + " on GitHub"} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export function Activity({ id }: { id: string }) {
  const [date, setDate] = useState<string>()
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PAGES === "1") return
    const c = new AbortController()
    fetch("/api/activity?id=" + encodeURIComponent(id), { signal: c.signal })
      .then((res) => res.json())
      .then((value) => {
        if (value.date && !c.signal.aborted)
          setDate(
            new Date(value.date).toLocaleDateString("en-GB", {
              month: "short",
              year: "numeric",
              day: "numeric",
            }),
          )
      })
      .catch(() => {})
    return () => c.abort()
  }, [id])
  return date ? (
    <span className="activity">
      <Github size={16} />
      Last push {date}
    </span>
  ) : null
}
