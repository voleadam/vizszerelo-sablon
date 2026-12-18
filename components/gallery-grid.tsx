"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react"
import { useRef, useState, type KeyboardEvent } from "react"
import { ClientButton } from "./client-button"
import { Choice } from "./quote"
import styles from "./gallery-grid.module.css"

export type GalleryImage = {image: string; alt: string; service: string}
const batchSize = 9

export function GalleryGrid({items, full}: {items: GalleryImage[]; full: boolean}) {
  const [limit, setLimit] = useState(batchSize)
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const expanded = limit >= items.length
  const current = items[index]

  function step(direction: number) {
    setIndex(value => (value + direction + items.length) % items.length)
  }

  function keyboard(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault()
      step(event.key === "ArrowLeft" ? -1 : 1)
    }
  }

  return <>
    <div className={styles.grid}>
      {items.slice(0, limit).map((item, position) => <div className={styles.card} key={item.image}>
        <ClientButton type="button" className={styles.thumbnail} aria-label={"Nagyítás: " + item.alt} onClick={event => {
          opener.current = event.currentTarget
          setIndex(position)
          dialog.current?.showModal()
        }}>
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 48vw, 410px" />
          <span className={styles.expand} aria-hidden="true"><Maximize size={20} /></span>
        </ClientButton>
        <Choice title={item.service} label={item.alt} className={styles.quote} arrow={false}>Ajánlatot kérek</Choice>
      </div>)}
    </div>
    {full && items.length > batchSize && <div className={styles.more}>
      <ClientButton ref={more} type="button" className="button navy" onClick={() => {
        if (expanded) {
          setLimit(batchSize)
          requestAnimationFrame(() => more.current?.scrollIntoView({block:"nearest"}))
        } else setLimit(limit + batchSize)
      }}>{expanded ? "Kevesebb mutatása" : "További mutatása"}</ClientButton>
    </div>}
    {current && <dialog ref={dialog} data-gallery className={styles.dialog} aria-label="Nagyított munkakép"
      onKeyDown={keyboard} onClose={() => opener.current?.focus({preventScroll:true})}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <button type="button" autoFocus className={styles.close} aria-label="Bezárás" onClick={() => dialog.current?.close()}><X /></button>
      {items.length > 1 && <button type="button" className={styles.previous} aria-label="Előző kép" onClick={() => step(-1)}><ChevronLeft /></button>}
      <Image key={current.image} src={current.image} alt={current.alt} width={1440} height={1080} sizes="90vw" className={styles.large} />
      {items.length > 1 && <button type="button" className={styles.next} aria-label="Következő kép" onClick={() => step(1)}><ChevronRight /></button>}
      <p className={styles.counter} role="status">{index + 1}/{items.length}</p>
    </dialog>}
  </>
}
