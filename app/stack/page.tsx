import Link from "next/link"
import { skills } from "../../lib/skills"
import { projects } from "../../lib/profile"
import { SkillIcon } from "../../components/Deck"
export const metadata = { title: "Tech stack" }
export default async function Stack({ searchParams }: { searchParams: Promise<{ skill?: string }> }) {
  const { skill } = await searchParams
  const focus = skills.find((s) => s.code === skill) || skills[0]
  const example = projects.find((p) => p.id === focus.project)
  return (
    <section className="wrap inside">
      <h1>
        Tech stack<i>.</i>
      </h1>
      <p className="lead">Select a tool to see how I use it.</p>
      <div className="stack-area">
        <div className="key-index">
          {skills.map((s) => (
            <Link
              key={s.code}
              href={"/stack?skill=" + s.code + "#skill"}
              aria-current={s.code === focus.code ? "true" : undefined}
            >
              <span className="key-icon">
                <SkillIcon skill={s} size={27} />
              </span>
              {s.name}
              <kbd>{s.code}</kbd>
            </Link>
          ))}
        </div>
        <div className="skill" id="skill" key={focus.code}>
          <span className="key-icon">
            <SkillIcon skill={focus} size={55} />
          </span>
          <div className="kind">{focus.label}</div>
          <h2>{focus.name}</h2>
          <p>{focus.description}</p>
          <Link className="textlink" href={example ? "/projects/" + example.id : "/"}>
            {example?.title || "Try the keyboard"}
          </Link>
        </div>
      </div>
    </section>
  )
}
