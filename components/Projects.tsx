"use client"
import { useEffect, useState } from "react"
import { Github } from "lucide-react"
import { Artwork } from "./Artwork"
import { caseInfo } from "../lib/cases"
import type { Project } from "../lib/profile"

export function Projects({ list }: { list: Project[] }) {
  const [group, setGroup] = useState("All")
  const shown = list.filter((p) => group === "All" || caseInfo[p.id].group === group)
  return (
    <>
      <div className="filters" aria-label="Filter projects">
        {["All", "Web", "AI", "Tools"].map((name) => (
          <button key={name} aria-pressed={group === name} onClick={() => setGroup(name)}>
            {name}
          </button>
        ))}
        <span aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="gallery" key={group}>
        {shown.map((p, i) => (
          <a
            href={"/projects/" + p.id}
            className="project"
            key={p.id}
            style={{ animationDelay: i * 55 + "ms" }}
          >
            <Artwork id={p.id} />
            <div className="kind">
              {p.kind} <span>/</span> {caseInfo[p.id].year}
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </a>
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
