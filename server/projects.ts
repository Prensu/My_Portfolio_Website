import { PrismaLibSql } from "@prisma/adapter-libsql"
import { PrismaClient } from "../.generated/db/client"
import type { Project } from "../lib/profile"

const client = new PrismaClient({ adapter: new PrismaLibSql({ url: "file:.generated/portfolio.db" }) })
export async function getProjects(id?: string): Promise<Project[]> {
  const rows = await client.project.findMany({
    where: { published: true, id },
    orderBy: { position: "asc" },
    omit: { published: true, position: true },
  })
  return rows.map((row) => ({
    ...row,
    stack: row.stack.split(", "),
    repo: "https://github.com/Prensu/" + row.repo,
  }))
}
