import "@fontsource-variable/manrope"
import "./globals.css"
import "./pages.css"
import type { ReactNode } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/sections"
import { company } from "./content"

export const metadata = {
  title: { default: company.name, template: "%s | " + company.name },
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="hu"><body id="kezdolap">
    <a className="skip" href="#tartalom">Ugrás a tartalomra</a>
    <Header />
    {children}
    <Footer />
  </body></html>
}
