"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { Volume2, VolumeX, X } from "lucide-react"
import { Deck } from "./Deck"
import { keyLayout, skillHref } from "../lib/skills"
import { projects } from "../lib/profile"

function clack(audio: AudioContext, key: number) {
  if (audio.state === "suspended") void audio.resume()
  const now = audio.currentTime
  // Two damped impulses model the downstroke and the lighter return.
  for (const [delay, volume] of [
    [0, 0.082],
    [0.095, 0.035],
  ]) {
    const t = now + delay
    const src = audio.createOscillator(),
      g = audio.createGain()
    src.type = "triangle"
    src.frequency.setValueAtTime((key === 14 ? 650 : 900 + key * 19) * (delay ? 1.7 : 1), t)
    src.frequency.exponentialRampToValueAtTime(105, t + 0.024)
    g.gain.setValueAtTime(volume, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.049)
    src.connect(g).connect(audio.destination)
    src.start(t)
    src.stop(t + 0.05)
  }
}

export function Keyboard() {
  const router = useRouter()
  const [sound, setSound] = useState(false)
  const [active, setActive] = useState(-1)
  const [selected, select] = useState(-1)
  const [hover, setHover] = useState(-1)
  const audio = useRef<AudioContext | null>(null)
  const timer = useRef(0)
  const [pose, setPose] = useState([-0.38, 0.77])
  const target = useRef([-0.38, 0.77])
  const pressed = useCallback(
    (i: number) => {
      window.clearTimeout(timer.current)
      setActive(i)
      timer.current = window.setTimeout(() => setActive(-1), 170)
      if (sound && typeof AudioContext !== "undefined") {
        try {
          clack((audio.current ??= new AudioContext()), i)
        } catch {}
      }
      if (i === 14) {
        router.push("/stack")
        return
      }
      select(i === 0 ? -1 : i)
      setHover(-1)
    },
    [router, sound],
  )
  useEffect(() => {
    const clean = () => {
      window.clearTimeout(timer.current)
      void audio.current?.close()
      audio.current = null
    }
    try {
      setSound(localStorage.getItem("pd-sound") === "true")
    } catch {}
    return clean
  }, [])
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    let animation = 0
    let x = -0.38,
      y = 0.77
    const frame = () => {
      animation = 0
      if (reduce.matches) return
      const [a, b] = target.current
      x += (a - x) * 0.14
      y += (b - y) * 0.14
      setPose([x, y])
      if (Math.abs(a - x) + Math.abs(b - y) > 0.001) animation = requestAnimationFrame(frame)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce.matches) return
      target.current = [
        -0.38 + 0.15 * (e.clientX / window.innerWidth - 0.5),
        0.77 + 0.17 * (e.clientY / window.innerHeight - 0.5),
      ]
      if (!animation) animation = requestAnimationFrame(frame)
    }
    const listener = (e: KeyboardEvent) => {
      if (
        e.repeat ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.defaultPrevented ||
        !(e.target instanceof HTMLElement || e.target instanceof SVGElement)
      )
        return
      if (
        e.target.closest(
          'input,textarea,select,[contenteditable],.chatting,dialog,[aria-expanded="true"]',
        ) ||
        document.querySelector(".chatting,.open-menu")
      )
        return
      if (e.key === "Enter" && e.target.closest("a,button,[role=button]")) return
      const code = e.key.toUpperCase()
      const index =
        e.key === "Escape" ? 0 : e.key === "Enter" ? 14 : keyLayout.findIndex((k) => k?.code === code)
      if (index !== -1) pressed(index)
    }
    window.addEventListener("keydown", listener)
    window.addEventListener("pointermove", move, { passive: true })
    return () => {
      window.removeEventListener("keydown", listener)
      window.removeEventListener("pointermove", move)
      cancelAnimationFrame(animation)
    }
  }, [pressed])
  const toggle = () => {
    setSound(!sound)
    try {
      localStorage.setItem("pd-sound", String(!sound))
    } catch {}
    if (!sound && typeof AudioContext !== "undefined") {
      try {
        clack((audio.current ??= new AudioContext()), 5)
      } catch {}
    }
  }
  const skill = keyLayout[selected]
  const preview = keyLayout[hover]
  const project = projects.find((p) => p.id === skill?.project)
  return (
    <div className="instrument">
      <Deck
        yaw={pose[0]}
        pitch={pose[1]}
        active={active}
        onKey={pressed}
        onHover={setHover}
        sound={sound}
        toggle={toggle}
      />
      <div className="deck-info">
        {skill ? (
          <div className="readout" key={skill.code} aria-live="polite">
            <Link href={skillHref(skill)}>
              <strong>{skill.name}</strong>
              <span>{project?.title || "My tech stack"}</span>
            </Link>
            <button aria-label="Clear selection" onClick={() => select(-1)}>
              <X size={16} />
            </button>
          </div>
        ) : hover >= 0 ? (
          <div className="inspect">
            <kbd>{preview?.code || (hover === 0 ? "Esc" : "Enter")}</kbd>{" "}
            {preview?.name || (hover === 0 ? "Reset keyboard" : "Open tech stack")}
          </div>
        ) : (
          <div className="try">
            <svg width="56" height="44" viewBox="0 0 60 48" fill="none" aria-hidden="true">
              <path
                d="M54 43 Q12 41 11 6 M3 17L11 5 22 15"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Try the keys!
          </div>
        )}
        <button
          type="button"
          aria-label={sound ? "Mute keyboard" : "Enable keyboard sound"}
          className="sound"
          aria-pressed={sound}
          onClick={toggle}
        >
          {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}Sound {sound ? "on" : "off"}
        </button>
      </div>
    </div>
  )
}
