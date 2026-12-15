import { PrismaLibSql } from "@prisma/adapter-libsql"
import { PrismaClient } from "../.generated/db/client"
import { mkdir, writeFile } from "node:fs/promises"
import { catalog } from "../prisma/catalog"

// Local, reproducible SQLite catalog. Recreate its schema on each build so
// changes to the Prisma model don't require a remote database or migrations.
await mkdir(".generated", { recursive: true })
const adapter = new PrismaLibSql({ url: "file:.generated/portfolio.db" })
const db = new PrismaClient({ adapter })
try {
  await db.$executeRawUnsafe('DROP TABLE IF EXISTS "Project"')
  await db.$executeRawUnsafe(`CREATE TABLE "Project" (
    id TEXT PRIMARY KEY, position INTEGER UNIQUE NOT NULL,
    title TEXT NOT NULL, kind TEXT NOT NULL, summary TEXT NOT NULL,
    story TEXT NOT NULL, detail TEXT NOT NULL, stack TEXT NOT NULL,
    repo TEXT NOT NULL, demo TEXT, published BOOLEAN NOT NULL DEFAULT 0
  )`)
  await db.project.createMany({ data: catalog.map((p, position) => ({ ...p, position })) })
  const rows = await db.project.findMany({
    where: { published: true },
    orderBy: { position: "asc" },
    omit: { position: true, published: true },
  })
  const projects = rows.map((p) => ({
    ...p,
    stack: p.stack.split(", "),
    repo: "https://github.com/Prensu/" + p.repo,
  }))
  if (!projects.length) throw new Error("No published projects")
  await writeFile(".generated/projects.json", JSON.stringify(projects, null, 2))
  console.log("Published", projects.length, "portfolio entries")
} finally {
  await db.$disconnect()
}
