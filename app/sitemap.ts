import type { MetadataRoute } from "next"
import { indexable, origin, paths } from "./seo"

export default function sitemap(): MetadataRoute.Sitemap {
  return indexable ? paths.map(path => ({ url: origin + path })) : []
}
