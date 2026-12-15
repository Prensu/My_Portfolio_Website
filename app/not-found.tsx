export default function NotFound() {
  return (
    <section className="wrap inside">
      <h1>
        Page not found<i>.</i>
      </h1>
      <div className="actions">
        <a className="button primary" href="/#home">
          Home
        </a>
        <a href="/#projects" className="button">
          All projects
        </a>
      </div>
    </section>
  )
}
