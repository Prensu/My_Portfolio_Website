"use client"
import { useEffect } from "react"

// Old page bookmarks still land on the corresponding section.
export function SectionLink({ section, title }: { section: string; title: string }) {
  const href = "/#" + section
  useEffect(() => {
    window.location.replace(href)
  }, [href])
  return (
    <div className="wrap inside">
      <a href={href} className="textlink">
        {title}
      </a>
    </div>
  )
}
