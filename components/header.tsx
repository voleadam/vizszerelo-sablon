"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { links } from "@/app/content"
import { ButtonContent, Logo } from "./ui"

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, {passive: true})
    return () => window.removeEventListener("scroll", update)
  }, [])
  const toggle = useRef<HTMLButtonElement>(null)
  return <header data-scrolled={scrolled} className={open ? "expanded" : ""}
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
      <button ref={toggle} type="button" className="menu" aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
        aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" aria-label="Főmenü">
        <div>{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
        <a className="button" href="#ajanlat"><ButtonContent>Ajánlatkérés</ButtonContent></a>
      </nav>
    </div>
  </header>
}
