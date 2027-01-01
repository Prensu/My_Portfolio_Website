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
          Get in touch
        </h2>
        <p className="lead">Email me about a role, a project or a question about my work.</p>
        <div className="email">
          <span className="email-label">Email</span>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <button type="button" className="copy" onClick={() => copy(profile.email)}>
            {feedback === "Email copied" ? <Check size={16} /> : <Copy size={16} />}
            {feedback === "Email copied" ? "Copied" : "Copy email"}
          </button>
        </div>
        <div className="addresses">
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
          Lalitpur, Nepal <span aria-hidden="true">·</span> <Clock />
        </div>
        <div className="confirmation" role="status">
          {feedback}
        </div>
      </div>
      <form
        className="compose"
        aria-labelledby="draft-title"
        aria-describedby="draft-note"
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
        <h3 id="draft-title">Draft an email</h3>
        <p className="draft-note" id="draft-note">
          This form doesn’t send anything. It opens a draft addressed to me in your email app, and
          you send it from there.
        </p>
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
            Open draft in email app
          </button>
          {ready && (
            <button type="button" className="textlink" onClick={() => copy(body)}>
              Copy message
            </button>
          )}
        </div>
        {ready && (
          <small>If your email app didn’t open, copy your message and email me directly.</small>
        )}
      </form>
    </div>
  )
}
