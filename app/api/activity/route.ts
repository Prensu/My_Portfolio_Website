import { projects } from "../../../lib/profile"
export const dynamic = "force-dynamic"
const cache = new Map<string, { date: string; expires: number }>()
export async function GET(req: Request) {
  const project = projects.find((p) => p.id === new URL(req.url).searchParams.get("id"))
  if (!project) return Response.json({ error: "Unknown project" }, { status: 404 })
  const item = cache.get(project.id)
  if (item && item.expires > Date.now()) return Response.json({ date: item.date })
  try {
    const res = await fetch("https://api.github.com/repos/" + project.repo.split("github.com/")[1], {
      headers: { "User-Agent": "Prensu-Portfolio", Accept: "application/vnd.github+json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) {
      const { pushed_at } = await res.json()
      if (typeof pushed_at === "string" && Number.isFinite(Date.parse(pushed_at))) {
        cache.set(project.id, { date: pushed_at, expires: Date.now() + 900000 })
        return Response.json({ date: pushed_at })
      }
    }
  } catch {}
  return Response.json({ date: item?.date ?? null })
}
