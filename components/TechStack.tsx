"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { SkillIcon } from "./Deck"
import { examples } from "../lib/examples"
import { profile, projects } from "../lib/profile"
import { stackTools } from "../lib/skills"

export function TechStack() {
  const [selected, select] = useState("P")
  const skill = stackTools.find((item) => item.code === selected)!
  const { project, detail } = examples[selected]
  const work = projects.find((item) => item.id === project)
  const link = work ? "/projects/" + project + "/" : profile.github + "/My_Portfolio_Website"

  return (
    <div className="stack-layout">
      <div>
        <p>Choose a tool to see how I’ve used it.</p>
        <div className="tool-grid" role="group" aria-label="Technology examples">
          {stackTools.map((item) => (
            <button
              key={item.code}
              onClick={() => select(item.code)}
              aria-label={item.name}
              aria-pressed={item.code === selected}
              title={item.name}
            >
              <span className="key-icon"><SkillIcon skill={item} size={24} /></span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="example" aria-live="polite" aria-atomic="true">
        <div className={"example-image " + project}>
          <img src={work ? "/work/" + project + ".webp" : "/portfolio.jpg"} alt="" loading="lazy" />
        </div>
        <div key={selected}>
          <h3>
            <a href={link}>
              {skill.name} <span>in</span> {work?.title ?? "this portfolio"} <ArrowUpRight size={20} />
            </a>
          </h3>
          <p>{detail}</p>
        </div>
      </div>
    </div>
  )
}
