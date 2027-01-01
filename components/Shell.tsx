"use client"
import { useEffect, useState } from "react"
import { Sun, Moon, Download, Menu, X } from "lucide-react"
import { profile } from "../lib/profile"
import { Chat } from "./Chat"
const navigation = ["Home", "Projects", "About", "Stack", "Contact"]

export function Header() {
  const [active, setActive] = useState("")
  const [dark, setDark] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "night")
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(false)
    }
    window.addEventListener("keydown", escape)
    return () => window.removeEventListener("keydown", escape)
  }, [])
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"))
    if (!sections.length) {
      if (location.pathname.startsWith("/projects/")) setActive("projects")
      return
    }
    const header = document.querySelector("header")!
    function update() {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const line = header.offsetHeight + Math.min(160, window.innerHeight * 0.18)
      const current = sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1)
      setActive(end ? "contact" : (current?.id ?? "home"))
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])
  function theme() {
    document.documentElement.dataset.theme = dark ? "day" : "night"
    try {
      localStorage.setItem("pd-night", String(!dark))
    } catch {}
    setDark(!dark)
  }
  return (
    <header>
      <div className="wrap header">
        <a href="/#home" className="brand" onClick={() => setMenu(false)}>
          <img src="/prensu.jpg" alt="" height="32" width="32" />
          Prensu Dangol
        </a>
        <nav className={menu ? "open-menu" : ""} aria-label="Portfolio" id="nav">
          {navigation.map((title) => {
            const id = title.toLowerCase()
            return (
              <a
                key={id}
                href={"/#" + id}
                onClick={() => setMenu(false)}
                aria-current={active === id ? "location" : undefined}
              >
                {title}
              </a>
            )
          })}
        </nav>
        <div className="utilities">
          <Chat />
          <button
            onClick={theme}
            className="icon"
            aria-label={dark ? "Use light theme" : "Use dark theme"}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <a className="resume" href={profile.resume} download>
            <Download size={16} aria-hidden="true" />
            <span className="resume-label">Résumé</span>
          </a>
          <button
            className="icon mobile"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && <button className="veil" aria-label="Dismiss" onClick={() => setMenu(false)} />}
    </header>
  )
}
export function Clock() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    function update() {
      setTime(format.format(new Date()))
    }
    update()
    const t = window.setInterval(update, 10000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="clock" title="Nepal local time">
      {time || "UTC+5:45"}
    </span>
  )
}
