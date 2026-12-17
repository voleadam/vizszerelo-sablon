"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import { ClientButton } from "./client-button"
import styles from "./service-cards.module.css"

type Props = {title: string; front: ReactNode; children: ReactNode}

export function ServiceCard({title, front, children}: Props) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const id = useId()

  return <article className={styles.card} data-open={open}
    onPointerEnter={event => {
      if (event.pointerType === "mouse") setOpen(true)
    }}
    onPointerLeave={event => {
      if (event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) setOpen(false)
    }}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}
    onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false)
        toggle.current?.focus({preventScroll: true})
      }
    }}>
    <ClientButton type="button" ref={toggle} className={styles.toggle}
      aria-expanded={open} aria-controls={id}
      aria-label={title + (open ? " – lista bezárása" : " – mit vállalunk?")}
      onClick={() => setOpen(!open)} />
    <div className={styles.flip}>
      <div className={styles.front} inert={open} aria-hidden={open}>{front}</div>
      <div className={`${styles.back} dark`} id={id} inert={!open} aria-hidden={!open}>{children}</div>
    </div>
  </article>
}
