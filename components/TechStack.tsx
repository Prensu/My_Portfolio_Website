"use client"

import { useState, type CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"
import { SkillIcon } from "./Deck"
import { examples } from "../lib/examples"
import { caseInfo } from "../lib/cases"
import { profile, projects } from "../lib/profile"
import { stackTools } from "../lib/skills"

// On narrow screens the example sits in the row after the selected tool.
// Buttons take even order values, so the example can slot in after any row.
const rowEnd = (index: number, columns: number) =>
  Math.min(Math.ceil((index + 1) / columns) * columns, stackTools.length) * 2 - 1

export function TechStack() {
  const [selected, select] = useState("P")
  const index = stackTools.findIndex((item) => item.code === selected)
  const skill = stackTools[index]
  const { project, detail } = examples[selected]
  const work = projects.find((item) => item.id === project)
  const link = work ? "/projects/" + project + "/" : profile.github + "/My_Portfolio_Website"
  const cover = work && caseInfo[project].screens[0]

  return (
    <div className="stack-layout">
      <p>Choose a tool to see where I’ve used it.</p>
      <div
        className="tool-grid"
        role="group"
        aria-label="Technology examples"
        style={{ "--after-2": rowEnd(index, 2), "--after-3": rowEnd(index, 3) } as CSSProperties}
      >
        {stackTools.map((item, i) => (
          <button
            key={item.code}
            onClick={() => select(item.code)}
            aria-pressed={item.code === selected}
            style={{ order: i * 2 }}
          >
            <span className="key-icon">
              <SkillIcon skill={item} size={22} />
            </span>
            <span>{item.name}</span>
          </button>
        ))}
        <div className="example" aria-live="polite" aria-atomic="true">
          <div className="example-image">
            <img
              src={cover ? `/work/${cover.file}.webp` : "/portfolio.jpg"}
              width={cover?.w ?? 1200}
              height={cover?.h ?? 630}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
          <div key={selected}>
            <h3>
              <a href={link}>
                {skill.name} <span>in</span> {work?.title ?? "this portfolio"}{" "}
                <ArrowUpRight size={18} />
              </a>
            </h3>
            <p>{detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
