import { validPhone } from "../../project-request"
import { sendQuickQuote } from "../ajanlat/mail"

const result = (status: number) => Response.json({accepted: status === 200}, {status, headers:{"Cache-Control":"no-store"}})
export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return result(403)
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return result(415)
  const reader = request.body?.getReader()
  if (!reader) return result(400)
  try {
    const chunks: Uint8Array[] = []
    let size = 0
    while (true) {
      const {done, value} = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16384) { await reader.cancel(); return result(413) }
      chunks.push(value)
    }
    const raw: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"))
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return result(400)
    const item = raw as Record<string, unknown>
    const keys = ["name", "phone", "town", "message"]
    if (Object.keys(item).length !== keys.length || keys.some(k => typeof item[k] !== "string")) return result(400)
    const name = (item.name as string).trim(), phone = (item.phone as string).trim(), town = (item.town as string).trim(), message = (item.message as string).trim()
    if (!/\p{L}/u.test(name) || name.length > 120 || /[\r\n]/.test(name) || phone.length > 32 || !validPhone(phone) || !/\p{L}/u.test(town) || town.length > 100 || /[\r\n]/.test(town) || !message || message.length > 1000) return result(400)
    return result(await sendQuickQuote({name, phone, town, message}, process.env) ? 200 : 503)
  } catch { return result(400) }
}
