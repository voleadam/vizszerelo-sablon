import { detailsFor, projects, scopes, timings, unknownDetail } from "./project-options"

export const blank = {
  project: "", scope: "", details: [] as string[], note: "", town: "", district: "",
  timing: "", name: "", email: "", phone: "",
}
export type RequestData = typeof blank
export type Errors = Partial<Record<keyof RequestData, string>>
export const budapest = (town: string) => town.trim().toLocaleLowerCase("hu") === "budapest"
export const validPhone = (value: string) => /^\+?\d{8,15}$/.test(value.replace(/[ ()-]/g, ""))
export const validEmail = (value: string) => value.length <= 254 &&
  /^[a-z0-9_!#$%&'*+/=?^`{|}~-]+(?:\.[a-z0-9_!#$%&'*+/=?^`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value)

export function validate(data: RequestData): Errors {
  const {project, scope, details, note, town, district, timing, name, email, phone} = data
  const errors: Errors = {}
  if (!projects.includes(project)) errors.project = "Válasszon munkát."
  if (!scopes(project).includes(scope)) errors.scope = "Válassza ki, miben kér segítséget."
  const allowed = detailsFor(project, scope).options
  if (new Set(details).size !== details.length || details.some(item => !allowed.includes(item)) ||
      (details.includes(unknownDetail) && details.length > 1)) errors.details = "Ellenőrizze a kiválasztott részleteket."
  if (note.length > 1000) errors.note = "Legfeljebb 1000 karaktert írhat."
  if (!/\p{L}/u.test(town) || town.length > 100 || /[\r\n]/.test(town)) errors.town = "Adja meg a települést."
  if (district && (!budapest(town) || !districts.includes(district))) errors.district = "Válasszon budapesti kerületet."
  if (timing && !timings.includes(timing)) errors.timing = "Válasszon a megadott időpontok közül."
  if (!/\p{L}/u.test(name) || name.length > 120 || /[\r\n]/.test(name)) errors.name = "Adja meg a nevét."
  if (!validEmail(email.trim())) errors.email = "Adjon meg érvényes e-mail-címet."
  if (phone.length > 32 || !validPhone(phone.trim())) errors.phone = "Adjon meg érvényes telefonszámot."
  return errors
}

export const districts = Array.from({length: 23}, (_, i) => (i + 1) + ". kerület")

export function parseRequest(value: unknown): RequestData | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const raw = value as Record<string, unknown>
  const data = {...blank}
  if (Object.keys(raw).some(key => !Object.hasOwn(blank, key))) return null
  for (const key of Object.keys(blank) as (keyof RequestData)[]) {
    const field = raw[key]
    if (key === "details") {
      if (!Array.isArray(field) || field.some(item => typeof item !== "string")) return null
      data.details = field
    } else {
      if (typeof field !== "string" || (key === "note" && field.length > 1000)) return null
      data[key] = field.trim()
    }
  }
  if (Object.keys(validate(data)).length) return null
  data.details = detailsFor(data.project, data.scope).options.filter(option => data.details.includes(option))
  return data
}
