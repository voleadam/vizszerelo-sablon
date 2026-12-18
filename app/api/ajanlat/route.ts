import { parseRequest } from "../../project-request"
import { sendQuote } from "./mail"

function result(status: number) {
  return Response.json({ accepted: status === 200 }, {status, headers: {"Cache-Control": "no-store"}})
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return result(403)
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return result(415)
  const reader = request.body?.getReader()
  if (!reader) return result(400)
  try {
    let size = 0
    const chunks: Uint8Array[] = []
    while (true) {
      const {done, value} = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16384) {
        await reader.cancel()
        return result(413)
      }
      chunks.push(value)
    }
    const data = parseRequest(JSON.parse(Buffer.concat(chunks).toString("utf8")))
    if (!data) return result(400)
    return result(await sendQuote(data, process.env) ? 200 : 503)
  } catch {
    return result(400)
  }
}
