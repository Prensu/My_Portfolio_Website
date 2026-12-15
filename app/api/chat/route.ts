import { chat } from "../../../server/chat"
export const dynamic = "force-dynamic"
export async function POST(req: Request) {
  const client =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "local"
  return chat(
    req,
    { GEMINI_API_KEY: process.env.GEMINI_API_KEY, GEMINI_MODEL: process.env.GEMINI_MODEL },
    client,
  )
}
