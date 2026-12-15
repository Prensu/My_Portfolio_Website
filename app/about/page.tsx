import Link from "next/link"
import { Download, Mail } from "lucide-react"
import { Socials } from "../../components/Icons"
import { profile } from "../../lib/profile"
export const metadata = { title: "About" }
export default function About() {
  return (
    <section className="wrap inside about">
      <div className="bio">
        <div>
          <h1>
            About me<i>.</i>
          </h1>
          <p className="lead">
            I’m Prensu Dangol, a full-stack developer and AI engineer based in Nepal.
          </p>
          <p>
            I build web apps in React and TypeScript and use Python for machine learning and automation.
            I like projects where I can check whether the software actually solves the problem.
          </p>
          <p>
            For <Link href="/projects/review">AI Code Reviewer</Link>, that meant testing the feedback
            against known issues. For <Link href="/projects/yatriko">Yatriko Gears</Link>, it meant
            getting the price right when a customer rents a tent and buys supplies together.
          </p>
          <p>
            Outside of coding, I enjoy trekking and filming with my GoPro. Cleaning up those recordings
            turned into a project of its own, <Link href="/projects/audio">Audio Noise Cleaner</Link>.
          </p>
          <div className="actions">
            <a href={profile.resume} download className="button primary">
              <Download size={18} />
              Resume
            </a>
            <Link href="/contact" className="button">
              <Mail size={18} />
              Get in touch
            </Link>
          </div>
        </div>
        <figure>
          <img width="460" height="460" src="/prensu.jpg" alt="Prensu Dangol" />
          <figcaption>
            <span>Prensu Dangol</span>
            <Socials />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
