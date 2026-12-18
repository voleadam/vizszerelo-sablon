import { ArrowRight, type LucideIcon } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"
import { company } from "@/app/content"

export function Logo() {
  return <a className="logo" href="/" aria-label={company.name + " főoldal"}>
    <span className="logo-image"><Image src="/vizfix-logo-1.png" alt="" width={1154} height={342} loading="eager" /></span>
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
