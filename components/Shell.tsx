"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Sun, Moon, Download, Menu, X } from "lucide-react"
import { profile } from "../lib/profile"
const navigation = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Stack", "/stack"],
  ["Contact", "/contact"],
]

export function Header() {
  const pathname = usePathname()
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
    setMenu(false)
  }, [pathname])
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
        <Link href="/" className="brand" onClick={() => setMenu(false)}>
          <img src="/prensu.jpg" alt="" height="48" width="48" />
          Prensu Dangol
        </Link>
        <nav className={menu ? "open-menu" : ""} aria-label="Portfolio" id="nav">
          {navigation.map(([t, url]) => (
            <Link
              key={url}
              href={url}
              onClick={() => setMenu(false)}
              aria-current={
                pathname === url || (url !== "/" && pathname.startsWith(url + "/")) ? "page" : undefined
              }
            >
              {t}
            </Link>
          ))}
        </nav>
        <div className="utilities">
          <button
            onClick={theme}
            className="icon"
            aria-label={dark ? "Use light theme" : "Use dark theme"}
          >
            {dark ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <a className="resume" href={profile.resume} download>
            <Download size={17} />
            Resume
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
export function Stage({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  return (
    <main id="main" key={path} className={"stage" + (path === "/" ? " landing" : "")}>
      {children}
    </main>
  )
}
