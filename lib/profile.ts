import projects from "../.generated/projects.json"

export { projects }
export type Project = (typeof projects)[number]
export const profile = {
  name: "Prensu Dangol",
  role: "AI/ML Engineer & Full-stack Developer",
  country: "Nepal",
  email: "dangolprensu17newar@gmail.com",
  github: "https://github.com/Prensu",
  linkedin: "https://www.linkedin.com/in/prensu-dangol-37ab56273/",
  resume: "/Prensu_dangol_cv.pdf",
}
