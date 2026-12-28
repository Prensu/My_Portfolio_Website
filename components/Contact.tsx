"use client"
import { useState } from "react"
import { Mail, Copy, Check, Github, Linkedin } from "lucide-react"
import { profile } from "../lib/profile"
import { Clock } from "./Shell"
export function Contact() {
  const [feedback, notify] = useState("")
  const [ready, setReady] = useState(false)
  const [topic, setTopic] = useState("Project inquiry")
  const [message, setMessage] = useState("")
  const [name, setName] = useState("")
  const body = message.trim() + "\n\n" + name.trim()
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      notify(text === body ? "Message copied" : "Email copied")
    } catch {
      notify("Select the text to copy it manually.")
    }
    window.setTimeout(() => notify(""), 2400)
  }
  return (
    <div className="contact">
      <div>
        <h2 className="section-title" id="contact-title">
          Let’s talk<i>.</i>
        </h2>
        <p className="lead">Have a project in mind, a role to discuss or a question about my work?</p>
        <div className="addresses">
          <div>
            <a href={"mailto:" + profile.email}>
              <Mail size={19} />
              {profile.email}
            </a>
            <button className="icon" onClick={() => copy(profile.email)} aria-label="Copy email">
              {feedback === "Email copied" ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={19} />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={19} />
            LinkedIn
          </a>
        </div>
        <div className="kind">
          Lalitpur, Nepal <span>/</span> <Clock />
        </div>
        <div className="confirmation" role="status">
          {feedback}
        </div>
      </div>
      <form
        className="compose"
        onChange={() => setReady(false)}
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim() || !message.trim()) return
          setReady(true)
          window.location.href =
            "mailto:" +
            profile.email +
            "?subject=" +
            encodeURIComponent(topic) +
            "&body=" +
            encodeURIComponent(body)
        }}
      >
        <h3>Write an email</h3>
        <div className="draft-fields">
          <label>
            Your name
            <input
              required
              value={name}
              maxLength={90}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              autoComplete="name"
            />
          </label>
          <label>
            Subject
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              {["Project inquiry", "Job opportunity", "Question about your work", "Just saying hello"].map(
                (t) => (
                  <option key={t}>{t}</option>
                ),
              )}
            </select>
          </label>
        </div>
        <label>
          Message
          <textarea
            rows={3}
            maxLength={1200}
            placeholder="What would you like to discuss?"
            value={message}
            required
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <div className="actions">
          <button className="button primary" type="submit" disabled={!name.trim() || !message.trim()}>
            <Mail size={18} />
            Open email app
          </button>
          {ready && (
            <button type="button" className="textlink" onClick={() => copy(body)}>
              Copy message
            </button>
          )}
        </div>
        <small>
          {ready
            ? "If your email app didn’t open, copy your message and email me directly."
            : "You’ll review the draft in your email app before sending."}
        </small>
      </form>
    </div>
  )
}
