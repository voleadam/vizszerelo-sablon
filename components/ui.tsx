import { ArrowRight, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { company } from "@/app/content"

export function Logo() {
  return <a className="logo" href="/" aria-label={company.name + " főoldal"}>
    <svg viewBox="0 0 26 40" width="26" height="40" aria-hidden="true">
      <path d="M13 1C11 9 0 21 0 27a13 13 0 0 0 26 0C26 20 15 9 13 1" fill="var(--color-blue)"/>
    </svg>{company.name}
  </a>
}

export function ButtonContent({ children, icon = <ArrowRight /> }: { children: ReactNode; icon?: ReactNode }) {
  return <>{children}<span className="button-icon" aria-hidden="true">{icon}</span></>
}

export function Tag({icon: Icon, children}: {icon: LucideIcon; children: ReactNode}) {
  return <span className="tag">
    <span aria-hidden="true"><Icon size={16} /></span>
    {children}
  </span>
}
