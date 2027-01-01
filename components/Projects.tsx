"use client"
import { useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight, Github } from "lucide-react"
import { ProjectPreview } from "./ProjectPreview"
import { caseInfo, filters, type ProjectFilter } from "../lib/cases"
import type { Project } from "../lib/profile"

export function Projects({ list }: { list: Project[] }) {
  const [group, setGroup] = useState<ProjectFilter>("AI")
  useEffect(() => {
    const view = new URLSearchParams(window.location.search).get("work")
    if (view === "web") setGroup("Web dev")
    if (view === "all") setGroup("All")
  }, [])

  function choose(name: ProjectFilter) {
    const url = new URL(window.location.href)
    if (name === "AI") url.searchParams.delete("work")
    else url.searchParams.set("work", name === "All" ? "all" : "web")
    window.history.replaceState(window.history.state, "", url)
    setGroup(name)
  }

  const shown = list.filter((p) => group === "All" || caseInfo[p.id].group === group)
  const [lead, ...rest] = shown
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((name) => (
          <button key={name} aria-pressed={group === name} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
        <span aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="work" key={group}>
        {lead && <Lead p={lead} />}
        {rest.length > 0 && (
          <ol className="results" aria-label={"More " + (group === "All" ? "" : group + " ") + "projects"}>
            {rest.map((p) => (
              <li className="result" key={p.id}>
                <ProjectPreview id={p.id} title={p.title} />
                <div className="result-copy">
                  <Kind p={p} />
                  <h3>
                    <a href={"/projects/" + p.id}>{p.title}</a>
                  </h3>
                  <p>{p.summary}</p>
                  <Example id={p.id} />
                  <Links p={p} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  )
}

function Lead({ p }: { p: Project }) {
  const info = caseInfo[p.id]
  return (
    <article className="spotlight" aria-labelledby={"lead-" + p.id}>
      <ProjectPreview id={p.id} title={p.title} variant="feature" />
      <div className="spotlight-copy">
        <div>
          <Kind p={p} />
          <h3 id={"lead-" + p.id}>
            <a href={"/projects/" + p.id}>{p.title}</a>
          </h3>
        </div>
        <div>
          <p className="question">{info.focus}</p>
          <p>{info.pitch ?? p.story}</p>
          <Example id={p.id} />
          <div className="project-links">
            <a className="button primary" href={"/projects/" + p.id}>
              Read the case study <ArrowRight size={17} />
            </a>
            <External p={p} />
          </div>
        </div>
      </div>
    </article>
  )
}

function Kind({ p }: { p: Project }) {
  return (
    <div className="kind">
      {p.kind} <span aria-hidden="true">·</span> {caseInfo[p.id].year}
    </div>
  )
}

export function Example({ id }: { id: string }) {
  const example = caseInfo[id].example
  if (!example) return null
  return (
    <figure className="worked">
      <figcaption>{example.caption}</figcaption>
      <dl>
        {example.rows.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

function External({ p }: { p: Project }) {
  return (
    <>
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer">
          {p.id === "review" ? "Live demo" : "Visit site"} <ArrowUpRight size={16} />
        </a>
      )}
      <a href={p.repo} aria-label={p.title + " on GitHub"} target="_blank" rel="noreferrer">
        <Github size={16} /> GitHub
      </a>
    </>
  )
}

function Links({ p }: { p: Project }) {
  return (
    <div className="project-links">
      <a className="case-link" href={"/projects/" + p.id}>
        Case study <ArrowRight size={16} />
      </a>
      <External p={p} />
    </div>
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
