import { createHmac } from "node:crypto"
import { beforeMeter } from "../../project-options"
import { type RequestData, validEmail } from "../../project-request"

export async function sendQuote(data: RequestData, config: NodeJS.ProcessEnv, transport = fetch) {
  const { RESEND_API_KEY: key, QUOTE_FROM: from, QUOTE_TO: to } = config
  if (config.QUOTE_MAIL_MODE !== "live" || !key?.trim() || !from || !to || !validEmail(from) || !validEmail(to)) return false
  const { project, scope, details, note, town, district, timing, name, email, phone } = data
  const body = JSON.stringify({
    from, to: [to], reply_to: email, subject: "Új ajánlatkérés – " + project,
    text: [
      "Projekt: " + project, "Terjedelem: " + scope,
      "Részletek: " + (details.join(", ") || "Nincs megadva"),
      ...(details.includes(beforeMeter) ? ["Egyeztetést igényel – vízóra előtti szakasz"] : []),
      "Megjegyzés: " + (note || "–"), "Helyszín: " + [town, district].filter(Boolean).join(", "),
      "Időzítés: " + (timing || "–"), "Név: " + name, "E-mail: " + email, "Telefon: " + phone,
    ].join("\n"),
  })
  // Azonos levélhez azonos, személyes adatot nem tartalmazó kulcs tartozik minden szerverpéldányon.
  const id = createHmac("sha256", key).update(body).digest("hex")
  try {
    const response = await transport("https://api.resend.com/emails", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json", "Idempotency-Key": id },
      body,
    })
    if (!response.ok) return false
    const receipt = await response.json()
    return !receipt.error && typeof receipt.id === "string" && receipt.id.trim().length > 0
  } catch {
    return false
  }
}

export type QuickRequest = {name: string; phone: string; town: string; message: string}

export async function sendQuickQuote(data: QuickRequest, config: NodeJS.ProcessEnv, transport = fetch) {
  const { RESEND_API_KEY: key, QUOTE_FROM: from, QUOTE_TO: to } = config
  if (config.QUOTE_MAIL_MODE !== "live" || !key?.trim() || !from || !to || !validEmail(from) || !validEmail(to)) return false
  const body = JSON.stringify({from, to: [to], subject: "Új gyors hibabejelentés", text: [
    "Név: " + data.name, "Telefon: " + data.phone, "Helyszín: " + data.town, "Probléma: " + data.message,
  ].join("\n")})
  const id = createHmac("sha256", key).update(body).digest("hex")
  try {
    const response = await transport("https://api.resend.com/emails", {method:"POST", cache:"no-store", redirect:"error", signal:AbortSignal.timeout(10000), headers:{Authorization:"Bearer " + key, "Content-Type":"application/json", "Idempotency-Key":id}, body})
    if (!response.ok) return false
    const receipt = await response.json()
    return !receipt.error && typeof receipt.id === "string" && receipt.id.trim().length > 0
  } catch { return false }
}
