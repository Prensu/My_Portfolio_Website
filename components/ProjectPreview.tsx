"use client"

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react"
import { useRef, useState } from "react"
import { caseInfo } from "../lib/cases"

export function ProjectPreview({ id, title }: { id: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const { screens } = caseInfo[id]
  const mobile = screens.find((screen) => screen.file.endsWith("-mobile"))
  const diagram = screens.find((screen) => screen.diagram)
  const current = screens[index]
  const step = (delta: number) => setIndex((i) => (i + delta + screens.length) % screens.length)

  return (
    <div className="preview">
      <button
        type="button"
        className={"showcase " + id + (mobile ? " responsive-site" : "")}
        aria-label={"Preview " + title}
        aria-haspopup="dialog"
        onClick={() => {
          setIndex(mobile && matchMedia("(max-width: 610px)").matches ? screens.indexOf(mobile) : 0)
          dialog.current?.showModal()
        }}
      >
        <span className="desktop-screen">
          <img src={`/work/${screens[0].file}.webp`} alt={screens[0].alt} loading="lazy" />
        </span>
        {mobile && (
          <span className="phone-screen">
            <img src={`/work/${mobile.file}.webp`} alt={mobile.alt} loading="lazy" />
          </span>
        )}
        {diagram && (
          <span className="diagram-screen">
            <img src={`/work/${diagram.file}.webp`} alt="" loading="lazy" />
          </span>
        )}
        <span className="expand">
          <Maximize2 size={16} />
        </span>
      </button>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={title + " screenshots"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1)
          if (e.key === "ArrowRight") step(1)
        }}
      >
        <div className="viewer-bar">
          <strong>{title}</strong>
          <button aria-label="Close preview" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <img key={current.file} src={`/work/${current.file}.webp`} alt={current.alt} loading="lazy" />
        <div className="viewer-bar">
          {screens.length > 1 && (
            <button aria-label="Previous screenshot" onClick={() => step(-1)}><ArrowLeft /></button>
          )}
          <span aria-live="polite">
            {screens.length > 1 && `${index + 1} / ${screens.length} · `}
            {current.diagram ? (
              <a href={`/work/${current.file}.webp`} target="_blank" rel="noreferrer">
                {current.label} ↗
              </a>
            ) : current.label}
          </span>
          {screens.length > 1 && (
            <button aria-label="Next screenshot" onClick={() => step(1)}><ArrowRight /></button>
          )}
        </div>
      </dialog>
    </div>
  )
}
