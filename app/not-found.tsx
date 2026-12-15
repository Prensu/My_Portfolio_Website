import Link from "next/link"
export default function NotFound() {
  return (
    <section className="wrap inside">
      <h1>
        Page not found<i>.</i>
      </h1>
      <div className="actions">
        <Link className="button primary" href="/">
          Home
        </Link>
        <Link href="/projects" className="button">
          All projects
        </Link>
      </div>
    </section>
  )
}
