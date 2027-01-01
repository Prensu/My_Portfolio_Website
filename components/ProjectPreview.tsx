"use client"

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react"
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { caseInfo } from "../lib/cases"

const event = "pd-screens"
type Detail = { id: string; index: number }

/** Opens the screenshot viewer of a project at a given screen, from anywhere on the page. */
export function ScreenButton({ id, index, className, children, label }: Detail & {
  className?: string
  children: ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-label={label}
      onClick={() => window.dispatchEvent(new CustomEvent<Detail>(event, { detail: { id, index } }))}
    >
      {children}
    </button>
  )
}

// Maps a source-pixel region of the cover onto a box with the same proportions.
function region(w: number, [x, y, cw, ch]: number[]) {
  return {
    "--ratio": `${cw} / ${ch}`,
    "--zoom": `${(w / cw) * 100}%`,
    "--x": `${(-x / cw) * 100}%`,
    "--y": `${(-y / cw) * 100}%`,
  }
}

export function ProjectPreview({
  id,
  title,
  variant = "thumb",
}: {
  id: string
  title: string
  variant?: "feature" | "thumb" | "case"
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const { screens, crop } = caseInfo[id]
  const cover = screens[0]
  const current = screens[index]
  const step = (delta: number) => setIndex((i) => (i + delta + screens.length) % screens.length)
  const show = (i: number) => {
    setIndex(i)
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  useEffect(() => {
    const listener = (e: Event) => {
      const { detail } = e as CustomEvent<Detail>
      if (detail.id === id) show(detail.index)
    }
    window.addEventListener(event, listener)
    return () => window.removeEventListener(event, listener)
  }, [id])

  const framed = variant === "feature" && crop
  const style = framed
    ? ({
        ...Object.fromEntries(Object.entries(region(cover.w, crop.wide)).map(([k, v]) => [k + "-wide", v])),
        ...Object.fromEntries(Object.entries(region(cover.w, crop.narrow)).map(([k, v]) => [k + "-narrow", v])),
      } as CSSProperties)
    : ({ "--ratio": `${cover.w} / ${cover.h}` } as CSSProperties)

  return (
    <div className={"preview is-" + variant}>
      <button
        type="button"
        className={"shot" + (framed ? " framed" : "")}
        style={style}
        aria-label={`Open ${title} screenshots: ${cover.label}`}
        aria-haspopup="dialog"
        onClick={() => show(0)}
      >
        <img
          src={`/work/${cover.file}.webp`}
          alt={cover.alt}
          width={cover.w}
          height={cover.h}
          loading={variant === "thumb" ? "lazy" : "eager"}
          decoding="async"
        />
        <span className="expand" aria-hidden="true">
          <Maximize2 size={15} />
        </span>
      </button>
      {variant === "case" && screens.length > 1 && (
        <ul className="strip" aria-label={`More ${title} screens`}>
          {screens.map((screen, i) =>
            i === 0 ? null : (
              <li key={screen.file}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => show(i)}
                >
                  <img
                    src={`/work/${screen.file}.webp`}
                    alt=""
                    width={screen.w}
                    height={screen.h}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{screen.label}</span>
                </button>
              </li>
            ),
          )}
        </ul>
      )}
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
          <button aria-label="Close preview" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <img
          key={current.file}
          src={`/work/${current.file}.webp`}
          alt={current.alt}
          width={current.w}
          height={current.h}
          style={{ aspectRatio: `${current.w} / ${current.h}` }}
        />
        <div className="viewer-bar">
          {screens.length > 1 && (
            <button aria-label="Previous screenshot" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
          )}
          <span aria-live="polite">
            {screens.length > 1 && `${index + 1} / ${screens.length} · `}
            {current.diagram ? (
              <a href={`/work/${current.file}.webp`} target="_blank" rel="noreferrer">
                {current.label}, full size ↗
              </a>
            ) : (
              current.label
            )}
          </span>
          {screens.length > 1 && (
            <button aria-label="Next screenshot" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          )}
        </div>
      </dialog>
    </div>
  )
}
