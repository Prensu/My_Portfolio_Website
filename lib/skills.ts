import {
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siPython,
  siNodedotjs,
  siTailwindcss,
  siMongodb,
  siGit,
  siGithub,
  siFastapi,
  siPrisma,
  siTensorflow,
  siLangchain,
  siStreamlit,
} from "simple-icons"
export type Skill = {
  name: string
  icon: string
  color: string
  code: string
  label: string
}
function key(icon: { title: string; path: string }, color: string, code: string, label: string): Skill {
  return { name: icon.title, icon: icon.path, color, code, label }
}
// Physical layout and shortcuts share one map with the Stack section.
export const skills = [
  key(siReact, "#00acd2", "R", "Interfaces"),
  key(siNextdotjs, "#161617", "N", "Routing"),
  key(siTypescript, "#2775c9", "T", "Type safety"),
  key(siPython, "#29649c", "P", "AI tools"),
  key(siJavascript, "#f9d20c", "J", "Interaction"),
  key(siNodedotjs, "#4b9839", "O", "Server applications"),
  key(siMongodb, "#339843", "M", "Data storage"),
  key(siTailwindcss, "#0bb3d2", "W", "Responsive design"),
  key(siGit, "#ed4e32", "G", "Version control"),
  key(siGithub, "#202021", "H", "Collaboration"),
  key(siFastapi, "#009988", "F", "APIs"),
  key(siPrisma, "#233853", "S", "Data access"),
  key(siTensorflow, "#f58413", "K", "Machine learning"),
]
export const keyLayout = [null, ...skills, null]

// The stack also shows tools outside the physical keyboard layout.
export const stackTools = [
  ...skills,
  key(siLangchain, "#236054", "L", "Document retrieval"),
  key(siStreamlit, "#ff4141", "U", "Interactive apps"),
]
