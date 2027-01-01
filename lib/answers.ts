import { caseInfo } from "./cases"
import { projects, profile } from "./profile"
export type Topic = "profile" | "work" | "stack" | "contact" | "resume" | string
export type Answer = { text: string; topic: Topic; links?: { label: string; url: string }[] }
const subjects: Record<string, RegExp> = {
  "lending-policy-assistant": /lending|policy|policies|ask_policy|bm25|fts5|pymupdf/i,
  "loan-quote-assistant": /loan|monthly payment|\bemi\b/i,
  "shikali-threads": /shikali|threads|clothing|fashion/i,
  yatriko: /yatrik|rental|booking|trekk|camping|gear|mongo|storefront|e-?commerce/i,
  review: /review|static analysis|lint|pydantic|ruff|verdict/i,
  audio: /audio|video|media|ffmpeg|noise|fastapi/i,
  blazibyte: /blazi|agency/i,
  docchat: /docchat|document|retrieval|langgraph|rag\b/i,
  digits: /digit|handwrit|keras|tensorflow|cnn|neural|recogniz/i,
}
export const questions = ["Show me projects", "What’s his tech stack?", "How do I contact him?"]
const projectLinks = projects.map((p) => ({ label: p.title, url: p.repo }))
export function answer(message: string, topic: Topic = "profile"): Answer {
  const s = message.toLowerCase().trim().replace(/[’]/g, "'")
  const named = projects.find((p) => subjects[p.id]?.test(s))
  const order = s.match(/\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|last)\b/)?.[1]
  const previous = projects.find((p) => p.id === topic)
  const project =
    named ??
    (order === "last"
      ? projects.at(-1)
      : order
        ? projects[["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"].indexOf(order)]
        : undefined)
  const followup = project || previous
  if (/\b(resum[eé]|r[eé]sum[eé]|cv)\b/.test(s))
    return {
      topic: "resume",
      text: "Here’s Prensu’s two-page CV with his technical skills, selected work and contact details.",
      links: [{ label: "View resume", url: profile.resume }],
    }
  if (
    /contact|e-?mail|reach|get in touch|collab|hire|hiring|availability|freelanc|work with|phone|job|opportunit/.test(
      s,
    ) ||
    (!project && /available/.test(s) && !/demo/.test(s))
  )
    return {
      topic: "contact",
      text: `To discuss a role, rates or a project, email Prensu at ${profile.email}. He can confirm availability directly.`,
      links: [
        { label: "Email Prensu", url: "mailto:" + profile.email },
        { label: "LinkedIn", url: profile.linkedin },
      ],
    }
  if (/intern(ship)?s?\b|alpinist|work experience|education|university|degree|graduate|studied/.test(s))
    return {
      topic: "profile",
      text: "Prensu completed his BSc in Computer Science and Information Technology at Tribhuvan University in 2026. From May to August 2026, he worked as an AI/ML intern at Alpinist Studios on document retrieval, chatbots and a code review assistant.",
      links: [{ label: "About Prensu", url: "/#about" }, { label: "View resume", url: profile.resume }],
    }
  if (/linkedin|linked in/.test(s))
    return {
      topic: "contact",
      text: "You can connect with Prensu on LinkedIn.",
      links: [{ label: "LinkedIn", url: profile.linkedin }],
    }
  if (/where.*(based|live|from|located)|nepal|location|time zone|timezone/.test(s))
    return { topic: "profile", text: "Prensu is based in Nepal, in the Kathmandu time zone (UTC+5:45)." }
  if (/this (site|portfolio|website)|keyboard|3d|keycap/.test(s))
    return {
      topic: "profile",
      text: "This portfolio uses Next.js and TypeScript. The 3D keyboard shows Prensu’s tools. Press a key to see the technology name or switch on the sound to hear each keystroke. Prisma and SQLite supply the project catalog.",
    }
  const category = /\b(ai|ml|machine learning) (projects?|work|tools?)\b/.test(s)
    ? "AI"
    : /\bweb( dev(elopment)?)? (projects?|work|apps?|sites?)\b/.test(s)
      ? "Web dev"
      : undefined
  if (!project && (category || /\b(projects?|portfolio|what.*built|what.*made|show.*work|best work|recent work|examples)\b/.test(s))) {
    const links = projectLinks.filter((_, i) => !category || caseInfo[projects[i].id].group === category)
    return {
      topic: "work",
      text: `Prensu’s ${category ? category + " " : ""}projects include ${links.map((l) => l.label).join(", ")}. Ask about a project or explore its source below.`,
      links,
    }
  }
  const stack =
    /stack|tech|language|skills|framework|built with|what.*use|tools|python|react|typescript|programming|experience/.test(
      s,
    )
  if (
    followup &&
    (project ||
      /\b(it|its|that|more|details|demo|repository|repo|source|link|how|this|github|why|test|tests)\b/.test(
        s,
      ) ||
      stack)
  ) {
    const p = followup
    const links = [
      { label: "Read the case study", url: "/projects/" + p.id },
      { label: "Source code", url: p.repo },
    ]
    if (p.demo) links.push({ label: "Live demo", url: p.demo })
    const text = stack
      ? `${p.title} uses ${p.stack.join(", ")}. ${p.detail}`
      : /\b(demo|live|try)\b/.test(s)
        ? p.demo
          ? `Here’s the live demo for ${p.title}.`
          : `There isn’t a public demo listed for ${p.title}. You can explore the source on GitHub.`
        : (previous && !named) || /how|test|detail|explain/.test(s)
          ? p.detail
          : p.title + " — " + p.summary + " " + p.story
    return { topic: p.id, text: text.replace(/\bI\b/g, "Prensu").replace(/\bmy\b/g, "his"), links }
  }
  if (/\b(demo|demos|live|try)\b/.test(s))
    return {
      topic: "work",
      text: "You can try these projects online.",
      links: projects.flatMap((p) => (p.demo ? [{ label: p.title, url: p.demo }] : [])),
    }
  if (/github|repo|source code/.test(s))
    return {
      topic: "work",
      text: "Prensu shares his projects and code on GitHub.",
      links: [{ label: "GitHub profile", url: profile.github }],
    }
  if (stack)
    return {
      topic: "stack",
      text: "Prensu uses React, Next.js and TypeScript for the web, Express and FastAPI for APIs, and Python, Keras and TensorFlow for AI work. His projects also use MongoDB, SQLite and FFmpeg.",
      links: [{ label: "Explore the tech stack", url: "/#stack" }],
    }
  if (/\b(hi|hey|hello|namaste|about|prensu|who|yourself|you|him|background|what.*do)\b/.test(s))
    return {
      topic: "profile",
      text: "Namaste! Prensu Dangol is a developer in Nepal. He builds full-stack apps and Python AI tools, from online storefronts to an assistant that finds lending rules and their sources.",
      links: [{ label: "About Prensu", url: "/#about" }],
    }
  if (/thank/.test(s))
    return {
      topic,
      text: "You’re welcome! I can also help you find a demo or get in touch with Prensu.",
    }
  return {
    topic,
    text: "I can answer questions about Prensu’s work, skills, resume and contact details. Try “How does Yatriko Gears work?” or “Show me his AI projects.”",
  }
}
