// GitHub Pages can serve the exported site, but cannot run API handlers.
// Stage only the web application so the standard Next.js server stays intact.
import { cp, mkdir, rm, writeFile, readFile } from "node:fs/promises"
import { execFileSync } from "node:child_process"
import { resolve } from "node:path"
import assert from "node:assert/strict"

const dir = resolve(".pages-build")
await rm(dir, { recursive: true, force: true })
await mkdir(dir)
for (const path of [
  "app",
  "components",
  "lib",
  "public",
  "server",
  ".generated",
  "tsconfig.json",
  "package.json",
]) {
  await cp(path, resolve(dir, path), {
    recursive: true,
    filter: (source) => resolve(source) !== resolve("app/api"),
  })
}
await writeFile(
  resolve(dir, "next.config.mjs"),
  `export default {
  output: "export", trailingSlash: true, images: { unoptimized: true },
  experimental: { cpus: 3 }
}`,
)
execFileSync(process.execPath, [resolve("node_modules/next/dist/bin/next"), "build", "--webpack"], {
  cwd: dir,
  stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_PAGES: "1" },
})
const out = resolve(dir, "out")
await writeFile(resolve(out, ".nojekyll"), "")
const html = await readFile(resolve(out, "index.html"), "utf8")
for (const id of ["home", "projects", "about", "stack", "contact"]) {
  assert.ok(html.includes('href="/#' + id + '"'), "Missing link to " + id)
  assert.equal(html.split('id="' + id + '"').length, 2, "Expected one " + id + " section")
}
const cv = "Prensu_dangol_cv.pdf"
assert.deepEqual(await readFile(resolve(out, cv)), await readFile("public/" + cv))
const projects = JSON.parse(await readFile(".generated/projects.json", "utf8"))
for (const { id, title } of projects) {
  const detail = await readFile(resolve(out, "projects", id, "index.html"), "utf8")
  assert.ok(detail.includes(title) && detail.includes('href="/#projects"'), "Incomplete page for " + id)
}
console.log("Checked all five section links, original CV and " + projects.length + " project pages.")
