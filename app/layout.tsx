import { indexable } from "./seo"
import "@fontsource-variable/manrope"
import "./globals.css"
import "./pages.css"
import type { ReactNode } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/sections"
import { company } from "./content"

export const metadata = {
  title: { default: company.name, template: "%s | " + company.name },
  robots: { index: indexable, follow: indexable },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="hu"><body>
    <Header />
    {children}
    <Footer />
  </body></html>
}
