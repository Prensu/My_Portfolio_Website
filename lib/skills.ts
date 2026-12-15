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
} from "simple-icons"
export type Skill = {
  name: string
  icon: string
  color: string
  code: string
  project: string
  label: string
  description: string
}
function key(
  icon: { title: string; path: string },
  color: string,
  code: string,
  project: string,
  label: string,
  description: string,
): Skill {
  return { name: icon.title, icon: icon.path, color, code, project, label, description }
}
// Physical layout and shortcuts share one map with the Stack page.
export const skills = [
  key(
    siReact,
    "#00acd2",
    "R",
    "yatriko",
    "Interfaces",
    "I built the storefront and the admin dashboard for Yatriko Gears in React.",
  ),
  key(
    siNextdotjs,
    "#161617",
    "N",
    "portfolio",
    "Routing",
    "This site uses Next.js App Router, with separate pages for each project and server routes for the chat and activity feed.",
  ),
  key(
    siTypescript,
    "#2775c9",
    "T",
    "blazibyte",
    "Type safety",
    "I use strict TypeScript for reusable components, form fields and typed API responses.",
  ),
  key(
    siPython,
    "#29649c",
    "P",
    "review",
    "AI tools",
    "I use Python to build review pipelines, evaluate model output and automate media processing.",
  ),
  key(
    siJavascript,
    "#f9d20c",
    "J",
    "portfolio",
    "Interaction",
    "JavaScript handles the keyboard's input, motion and synthesized switch sounds in this browser.",
  ),
  key(
    siNodedotjs,
    "#4b9839",
    "O",
    "yatriko",
    "Server applications",
    "The Yatriko Gears Express API runs on Node.js and checks rental dates before accepting a booking.",
  ),
  key(
    siMongodb,
    "#339843",
    "M",
    "yatriko",
    "Data storage",
    "I query MongoDB for overlapping bookings so customers can check rental dates.",
  ),
  key(
    siTailwindcss,
    "#0bb3d2",
    "W",
    "blazibyte",
    "Responsive design",
    "I use Tailwind CSS to keep responsive layouts consistent across Blazibyte’s pages.",
  ),
  key(
    siGit,
    "#ed4e32",
    "G",
    "review",
    "Version control",
    "Git diffs give my code reviewer a before-and-after view of the lines that changed.",
  ),
  key(
    siGithub,
    "#202021",
    "H",
    "audio",
    "Collaboration",
    "I used GitHub to review and merge tests for GoPro recordings and FFmpeg.",
  ),
  key(
    siFastapi,
    "#009988",
    "F",
    "audio",
    "APIs",
    "A FastAPI service accepts resumable uploads and sends recordings to an FFmpeg worker.",
  ),
  key(
    siPrisma,
    "#233853",
    "S",
    "portfolio",
    "Data access",
    "Prisma and SQLite organize the project catalog that powers this portfolio and the assistant.",
  ),
  key(
    siTensorflow,
    "#f58413",
    "K",
    "digits",
    "Machine learning",
    "I trained a convolutional network in Keras to recognize digits from grayscale images.",
  ),
]
export const keyLayout = [null, ...skills, null]
export function skillHref(skill: Skill) {
  return skill.project === "portfolio" ? "/stack?skill=" + skill.code : "/projects/" + skill.project
}
