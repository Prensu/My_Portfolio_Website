import { createHash } from "node:crypto"
import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { answer, questions } from "../lib/answers"
import { profile, projects } from "../lib/profile"
import { chat } from "../server/chat"

test("catalog and contact actions", () => {
  assert.equal(projects.length, 9)
  assert.deepEqual(
    questions.map((q) => answer(q).topic),
    ["work", "stack", "contact"],
  )
  for (const p of projects) {
    assert.equal(answer(p.title).topic, p.id)
    assert.ok(answer(p.title).links?.some((l) => l.url === p.repo))
    assert.equal(
      Boolean(answer("Is there a live demo?", p.id).links?.some((l) => l.label === "Live demo")),
      Boolean(p.demo),
    )
  }
  assert.equal(answer("How can I reach Prensu?").links?.[0].url, "mailto:" + profile.email)
  assert.equal(answer("Resume").links?.[0].url, profile.resume)
  assert.equal(readFileSync("public" + profile.resume, "utf8").slice(0, 4), "%PDF")
})
test("project context survives follow-up questions and switches on a new topic", () => {
  const first = answer("Tell me about Yatriko Gears")
  assert.match(answer("What stack does it use?", first.topic).text, /MongoDB/)
  assert.match(answer("What about the code reviewer?", first.topic).text, /Python/)
  assert.match(answer("How does it work?", "audio").text, /FFmpeg/)
  assert.match(answer("Show his AI projects").text, /Digit/)
  assert.match(answer("who is Prensu?").text, /Nepal/)
})
function post(message: string) {
  return new Request("https://example.com/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ message }),
  })
}
test("chat accepts valid questions and rejects invalid input", async () => {
  const ok = await chat(post("How can I contact him?"), {}, "test")
  assert.equal(ok.status, 200)
  assert.equal((await ok.json()).mode, "catalog")
  assert.equal((await chat(post(" "), {}, "test")).status, 400)
  assert.equal((await chat(post("a".repeat(1001)), {}, "test")).status, 400)
  assert.equal((await chat(new Request("https://example.com/api/chat"), {}, "test")).status, 405)
  for (let i = 0; i < 60; i++) assert.equal((await chat(post("hello"), {}, "visitor")).status, 200)
  assert.equal((await chat(post("hello"), {}, "visitor")).status, 429)
})
test("Gemini response and outage fallback with mocked network", async (t) => {
  const env = { GEMINI_API_KEY: "test-only" }
  const mocked = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ candidates: [{ content: { parts: [{ text: "Hello from a mock" }] } }] }),
  )
  const value = await (await chat(post("Hello"), env, "mock")).json()
  assert.equal(value.mode, "gemini")
  assert.equal(value.text, "Hello from a mock")
  mocked.mock.mockImplementation(async () => new Response("unavailable", { status: 503 }))
  const fallback = await (await chat(post("Yatriko"), env, "mock")).json()
  assert.equal(fallback.mode, "catalog")
  assert.equal(fallback.topic, "yatriko")
})

import { caseInfo, filters } from "../lib/cases"
import { keyLayout, skills, stackTools } from "../lib/skills"
import { examples } from "../lib/examples"
import { projectDeck } from "../lib/geometry"
import { GET as activity } from "../app/api/activity/route"
import { getProjects } from "../server/projects"

test("keys have unique shortcuts and no project destinations", () => {
  assert.equal(keyLayout.length, 15)
  assert.equal(keyLayout[0], null)
  assert.equal(keyLayout.at(-1), null)
  assert.equal(new Set(skills.map((s) => s.code)).size, 13)
  for (const s of skills) {
    assert.ok(s.name)
    assert.ok(!("project" in s))
  }
  assert.doesNotMatch(
    readFileSync("components/Keyboard.tsx", "utf8"),
    /href=|router\.|window\.location|projects\./,
  )
})
test("the original two-page CV is served unchanged", () => {
  const cv = readFileSync("public" + profile.resume)
  assert.equal(
    createHash("sha256").update(cv).digest("hex"),
    "899194d7e456058fb62611775649fade3a94b62f2bf0f590e0febbf2fd2d85fe",
  )
  assert.match(answer("CV").text, /two-page/)
})
test("the camera preserves vertical switch travel at both ends of the tilt range", () => {
  for (const yaw of [-0.455, -0.38, -0.305])
    for (const pitch of [0.685, 0.77, 0.855]) {
      const p = projectDeck(yaw, pitch)
      const [x, y] = p.point(-20, 40, 0)
      const [a, b] = p.point(-20, 40, 36)
      assert.equal(a, x)
      assert.ok(b < y)
      const [dx, dy] = p.vector(36)
      const screen = p.point(-20 + dx, 40 + dy, 0)
      assert.ok(Math.hypot(a - screen[0], b - screen[1]) < 0.0001)
    }
})
test("Prisma list and individual project queries match the case studies and chat links", async () => {
  const rows = await getProjects()
  assert.deepEqual(rows, projects)
  assert.deepEqual(await getProjects("unknown"), [])
  for (const project of rows) {
    assert.deepEqual(await getProjects(project.id), [project])
    assert.ok(caseInfo[project.id].flow.length >= 3)
    assert.ok(answer(project.title).links?.some((l) => l.url === "/projects/" + project.id))
  }
})
test("activity accepts catalog IDs only, caches timestamps, and tolerates GitHub outages", async (t) => {
  const date = "2026-05-14T10:30:00Z"
  const request = (id: string) => activity(new Request("https://example.com/api/activity?id=" + id))
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({ pushed_at: date }))
  assert.equal((await request("other")).status, 404)
  assert.equal(mock.mock.callCount(), 0)
  for (let i = 0; i < 2; i++) assert.deepEqual(await (await request("yatriko")).json(), { date })
  assert.equal(mock.mock.callCount(), 1)
  mock.mock.mockImplementation(async () => {
    throw new Error("offline")
  })
  assert.deepEqual(await (await request("audio")).json(), { date: null })
})

// Reads the canvas size from a WebP header so each screen can reserve its space before loading.
function webpSize(image: Buffer) {
  const chunk = image.toString("ascii", 12, 16)
  if (chunk === "VP8X") return [image.readUIntLE(24, 3) + 1, image.readUIntLE(27, 3) + 1]
  if (chunk === "VP8L") {
    const bits = image.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  return [image.readUInt16LE(26) & 0x3fff, image.readUInt16LE(28) & 0x3fff]
}
test("each case study has a desktop cover and valid WebP screenshots with recorded sizes", () => {
  for (const { id } of projects) {
    const { screens, crop } = caseInfo[id]
    assert.ok(!screens[0].diagram && !screens[0].file.endsWith("-mobile"), id + " needs a desktop cover")
    assert.equal(new Set(screens.map((s) => s.file)).size, screens.length)
    for (const { file, alt, label, w, h } of screens) {
      assert.ok(alt && label)
      const image = readFileSync(`public/work/${file}.webp`)
      assert.equal(image.toString("ascii", 8, 12), "WEBP")
      assert.deepEqual(webpSize(image), [w, h], file + " size")
    }
    for (const [x, y, w, h] of crop ? [crop.wide, crop.narrow] : [])
      assert.ok(x >= 0 && y >= 0 && x + w <= screens[0].w && y + h <= screens[0].h, id + " crop")
  }
  assert.equal(caseInfo["lending-policy-assistant"].screens[0].file, "lending-employee")
  assert.equal(caseInfo["shikali-threads"].screens[0].file, "shikali-collection")
})
test("the loan comparison matches the payment formula and is labelled fictional", () => {
  const emi = (p: number, rate: number, n: number) => {
    const r = rate / 12, f = (1 + r) ** n
    return ((p * r * f) / (f - 1)).toFixed(2)
  }
  const { example, proof } = caseInfo["loan-quote-assistant"]
  assert.match(example!.caption, /^Fictional example/)
  for (const [months, value] of [[36, "20,506.58"], [48, "16,395.89"]] as const) {
    assert.equal(Number(value.replace(",", "")).toFixed(2), emi(600000, 0.14, months))
    assert.ok(example!.rows.some(([term, v]) => term === months + " months" && v.startsWith(value)))
    assert.ok(proof.includes(value))
  }
})

test("chat follows the gallery order and links the AI filter results", () => {
  assert.equal(answer("Tell me about the second one").topic, projects[1].id)
  assert.deepEqual(
    answer("Show me AI projects").links?.map((link) => link.url),
    projects.filter((p) => caseInfo[p.id].group === "AI").map((p) => p.repo),
  )
})

test("every stack example has a matching destination and preview", () => {
  assert.deepEqual(stackTools.map((s) => s.code).sort(), Object.keys(examples).sort())
  for (const tool of stackTools) {
    const { project, detail } = examples[tool.code]
    assert.ok(detail)
    assert.ok(project === "portfolio" || projects.some((p) => p.id === project))
    const path = project === "portfolio" ? "public/portfolio.jpg" : `public/work/${project}.webp`
    assert.ok(readFileSync(path).length > 0)
  }
})

test("the assistant can link to the background and interactive stack", () => {
  assert.match(answer("Where did Prensu intern?").text, /Alpinist Studios/)
  assert.match(answer("What is his degree?").text, /Tribhuvan University/)
  assert.equal(answer("What’s his tech stack?").links?.[0].url, "/#stack")
})

test("AI opens first and Web dev accounts for every other project", () => {
  assert.deepEqual(filters, ["AI", "Web dev", "All"])
  const group = (name: string) => projects.filter((p) => caseInfo[p.id].group === name)
  assert.deepEqual(group("AI").map((p) => p.id), [
    "lending-policy-assistant", "loan-quote-assistant", "review", "docchat", "digits",
  ])
  assert.deepEqual(group("Web dev").map((p) => p.id), ["shikali-threads", "yatriko", "blazibyte", "audio"])
  assert.deepEqual(answer("Show me Web dev projects").links?.map((l) => l.url), group("Web dev").map((p) => p.repo))
  assert.equal(answer("How does lending policy RAG work?").topic, "lending-policy-assistant")
  assert.equal(answer("Explain loan quotes").topic, "loan-quote-assistant")
  assert.equal(answer("Shikali Threads").topic, "shikali-threads")
  assert.ok(caseInfo["lending-policy-assistant"].screens.some((s) => s.diagram && s.file === "lending-pipeline"))
})
