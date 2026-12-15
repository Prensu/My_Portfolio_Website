import { Projects } from "../../components/Projects"
import { getProjects } from "../../server/projects"
import { profile } from "../../lib/profile"
import { Github } from "lucide-react"
export const metadata = { title: "Projects" }
export default async function ProjectsPage() {
  const list = await getProjects()
  return (
    <section className="wrap inside">
      <div className="inline-title">
        <h1>
          Selected work<i>.</i>
        </h1>
        <a
          className="textlink"
          href={profile.github + "?tab=repositories"}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={19} />
          All on GitHub
        </a>
      </div>
      <Projects list={list} />
    </section>
  )
}
