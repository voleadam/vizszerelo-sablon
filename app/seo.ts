import type { Metadata } from "next"
import { services } from "./content"

function siteOrigin(value?: string): string | undefined {
  if (!value || !/^https:\/\/[a-z0-9.-]+\/?$/i.test(value) || !URL.canParse(value)) return
  const url = new URL(value)
  const labels = url.hostname.split(".")
  if (url.hostname.length > 253 || labels.length < 2 ||
      !labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
      /^(?:localhost|local|internal|\d+)$/.test(labels.at(-1)!)) return
  return url.origin
}

export const origin = siteOrigin(process.env.SEO_ORIGIN)
export const indexable = !!origin && process.env.SEO_INDEXING === "true" &&
  process.env.CONTEXT === "production"

export const paths = [
  "/", "/arak", "/kapcsolat", "/munkaink", "/rolunk", "/szolgaltatasok",
  ...services.map(({slug}) => `/szolgaltatasok/${slug}` as const),
] as const

export function canonical(path: typeof paths[number] | "/adatkezeles"): Metadata["alternates"] {
  return origin ? { canonical: origin + path } : undefined
}
