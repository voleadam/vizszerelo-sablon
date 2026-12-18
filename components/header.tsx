"use client"

import {ClientButton} from "./client-button"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, Phone, X } from "lucide-react"
import { company, links } from "@/app/content"
import { ButtonContent, Logo } from "./ui"

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, {passive: true})
    return () => window.removeEventListener("scroll", update)
  }, [])
  const toggle = useRef<HTMLButtonElement>(null)
  return <header data-home={path === "/"} data-scrolled={scrolled} className={open ? "expanded" : ""}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}
    onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}
    onClick={event => {
      if ((event.target as Element).closest("a")) setOpen(false)
    }}>
    <div className="wrap flex items-center justify-between">
      <Logo />
      <ClientButton ref={toggle} type="button" className="menu" aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
        aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </ClientButton>
      <nav id="nav" aria-label="Főmenü">
        <div>{links.map(([label, href]) => <a key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</a>)}</div>
        <a className="button" href={"tel:" + company.phone.replace(/\s/g, "")}><ButtonContent icon={<Phone />}>{company.phone}</ButtonContent></a>
      </nav>
    </div>
  </header>
}
