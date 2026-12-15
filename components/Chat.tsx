"use client"

import { useEffect, useRef, useState } from "react"
import { RotateCcw, Send, X } from "lucide-react"
import { answer, questions, type Answer } from "../lib/answers"
import Link from "next/link"
import { projects } from "../lib/profile"
import { Bubbles } from "./Icons"

type Message = { role: "user" | "model"; text: string; links?: Answer["links"] }
const storage = "pd-portfolio-conversation-v3"
const ttl = 7200000

export function Chat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [topic, setTopic] = useState("profile")
  const [mode, setMode] = useState("catalog")
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const pane = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const current = useRef(0)
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storage) || "null")
      if (saved?.until > Date.now() && Array.isArray(saved.messages)) {
        setMessages(saved.messages)
        setTopic(saved.topic)
        setMode(saved.mode)
      } else sessionStorage.removeItem(storage)
    } catch {}
  }, [])
  function close() {
    setOpen(false)
    toggle.current?.focus()
  }
  useEffect(() => {
    if (!open) return
    field.current?.focus({ preventScroll: true })
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    window.addEventListener("keydown", escape)
    return () => window.removeEventListener("keydown", escape)
  }, [open])
  useEffect(() => {
    if (open && pane.current) pane.current.scrollTop = pane.current.scrollHeight
  }, [open, messages, busy])
  function clear() {
    current.current++
    setTopic("profile")
    setMessages([])
    setInput("")
    setBusy(false)
    setMode("catalog")
    try {
      sessionStorage.removeItem(storage)
    } catch {}
    field.current?.focus()
  }
  async function send(question: string) {
    const message = question.trim()
    if (busy || !message) return
    const seq = ++current.current
    const list: Message[] = [...messages, { role: "user", text: message }]
    setMessages(list)
    setBusy(true)
    setInput("")
    field.current?.focus()
    let response: Answer & { mode?: string } = answer(message, topic)
    if (process.env.NEXT_PUBLIC_PAGES !== "1")
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            message,
            topic,
            history: messages.slice(-8).map(({ role, text }) => ({ role, text })),
          }),
          signal: AbortSignal.timeout(11000),
        })
        if (res.ok) {
          const value = await res.json()
          if (value?.text && value?.topic) response = value
        }
      } catch {
        /* The catalog also works if the visitor loses their connection. */
      }
    if (current.current !== seq) return
    const next: Message[] = [
      ...list.slice(-39),
      { role: "model", text: response.text, links: response.links },
    ]
    setTopic(response.topic)
    setMessages(next)
    setMode(response.mode || "catalog")
    setBusy(false)
    try {
      sessionStorage.setItem(
        storage,
        JSON.stringify({
          until: Date.now() + ttl,
          topic: response.topic,
          messages: next,
          mode: response.mode || "catalog",
        }),
      )
    } catch {}
  }
  return (
    <aside className={"chat" + (open ? " chatting" : "")} aria-label="Portfolio assistant">
      <button
        ref={toggle}
        className="chat-toggle"
        aria-label={open ? "Close assistant" : "Ask about Prensu"}
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? (
          <X size={26} />
        ) : (
          <>
            <span className="chat-hint">Ask me</span>
            <Bubbles />
          </>
        )}
      </button>
      {open && (
        <div id="chat-panel" role="dialog" aria-label="Ask about Prensu">
          <div className="chat-top">
            <div className="bubble-icon">
              <Bubbles />
            </div>
            <div>
              <strong>Prensu’s assistant</strong>
              <small>{mode === "gemini" ? "Gemini · Portfolio guide" : "Portfolio guide"}</small>
            </div>
            <button className="icon" aria-label="Clear conversation" onClick={clear}>
              <RotateCcw size={18} />
            </button>
            <button className="icon" aria-label="Close chat" onClick={close}>
              <X size={20} />
            </button>
          </div>
          <div ref={pane} className="messages" role="log" aria-live="polite">
            <p className="model">
              Namaste! I can help you explore Prensu’s projects, skills and contact details.
            </p>
            {messages.map(({ role, text, links }, i) => (
              <div key={i} className={role}>
                {text}
                {links?.map(({ label, url }) => {
                  const local = url.startsWith("#") || url.startsWith("/#")
                  if (/^\/(projects|about)(\/|$)/.test(url))
                    return (
                      <Link key={url} href={url} onClick={close}>
                        {label}
                      </Link>
                    )
                  return /^(https:\/\/|mailto:|#|\/(?!\/))/.test(url) ? (
                    <a
                      key={url}
                      href={url}
                      onClick={() => {
                        if (local) setOpen(false)
                      }}
                      target={local ? undefined : "_blank"}
                      rel="noreferrer"
                    >
                      {label}
                    </a>
                  ) : null
                })}
              </div>
            ))}
            {busy ? (
              <div className="model">Thinking…</div>
            ) : (
              <div className="suggestions">
                {(messages.length === 0
                  ? questions
                  : topic === "work"
                    ? projects.map((p) => p.title)
                    : ["Show projects", "Get resume", "Contact"]
                ).map((q) => (
                  <button onClick={() => send(q)} key={q}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <input
              ref={field}
              value={input}
              required
              maxLength={1000}
              aria-label="Your question"
              placeholder="Ask about Prensu…"
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="icon" disabled={busy || !input.trim()} aria-label="Send question">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </aside>
  )
}
