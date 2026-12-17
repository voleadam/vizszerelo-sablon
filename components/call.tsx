"use client"

import { Phone, X } from "lucide-react"
import { useId, useRef } from "react"
import { company } from "@/app/content"
import { ButtonContent } from "./ui"

export function Call({light = false}: {light?: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const style = light ? "button light" : "button"
  const content = <ButtonContent icon={<Phone />}>Hívom a szerelőt</ButtonContent>
  const phone = company.phone.replace(/[\s()-]/g, "")
  if (/^\+?[0-9]{8,15}$/.test(phone)) {
    return <a className={style} href={"tel:" + phone}>{content}</a>
  }

  return <>
    <button className={style} type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{content}</button>
    <dialog ref={dialog} aria-labelledby={id} onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }}>
      <div>
        <button className="close" aria-label="Bezárás" type="button" onClick={() => dialog.current?.close()}><X /></button>
        <h2 id={id}>Telefonos egyeztetés</h2>
        <p>Ez a főoldal előnézete. Telefonszám még nincs megadva, így hívás nem indul.</p>
        <a className="button" href="#ajanlat" onClick={() => dialog.current?.close()}><ButtonContent>Az ajánlatkérőhöz</ButtonContent></a>
      </div>
    </dialog>
  </>
}
