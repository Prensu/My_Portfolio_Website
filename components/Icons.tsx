import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "../lib/profile"

export function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github size={23} />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin size={23} />
      </a>
      <a href={"mailto:" + profile.email} aria-label="Email Prensu">
        <Mail size={24} />
      </a>
    </div>
  )
}

export function Bubbles() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" fill="none">
      <path
        d="M27 16.5a11.4 11.4 0 0 1-11.6 11.2c-2 0-4-.46-5.6-1.3l-6 1.53 1.7-5.65a10.9 10.9 0 0 1-1.64-5.78A11.4 11.4 0 0 1 15.4 5.3"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.6 1.25c.9 4.7 1.95 5.67 6.32 6.56-4.37.9-5.42 1.83-6.32 6.56-.91-4.73-1.94-5.66-6.32-6.56 4.38-.89 5.41-1.86 6.32-6.56Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
      />
      {[10, 15.3, 20.6].map((x) => (
        <circle key={x} cx={x} cy="17.4" r="1.45" fill="currentColor" />
      ))}
    </svg>
  )
}
