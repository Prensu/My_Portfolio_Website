import projects from "../.generated/projects.json"

export { projects }
export type Project = (typeof projects)[number]
export const profile = {
  name: "Prensu Dangol",
  role: "Full-stack Developer & AI Engineer",
  country: "Nepal",
  email: "dangolprensu17newar@gmail.com",
  github: "https://github.com/Prensu",
  linkedin: "https://www.linkedin.com/in/prensu-dangol-37ab56273/",
  resume: "/Prensu-Dangol-Resume.pdf",
}
