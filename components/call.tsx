"use client"

import {ClientButton} from "./client-button"

import { Phone, X } from "lucide-react"
import { useId, useRef } from "react"
import { company } from "@/app/content"
import { ButtonContent } from "./ui"

export function Call({light = false, showNumber = false, navy = false, label}: {light?: boolean; showNumber?: boolean; navy?: boolean; label?: string}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const style = light ? "button light" : navy ? "button navy" : "button"
  const content = <ButtonContent icon={<Phone />}>{label ?? (showNumber ? company.phone : "Hívom a szerelőt")}</ButtonContent>
  const phone = company.phone.replace(/[\s()-]/g, "")
  if (/^\+?[0-9]{8,15}$/.test(phone)) {
    return <a className={style} href={"tel:" + phone}>{content}</a>
  }

  return <>
    <ClientButton className={style} type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{content}</ClientButton>
    <dialog ref={dialog} aria-labelledby={id} onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }}>
      <div>
        <ClientButton className="close" aria-label="Bezárás" type="button" onClick={() => dialog.current?.close()}><X /></ClientButton>
        <h2 id={id}>Telefonos egyeztetés</h2>
        <p>Ez a weboldal előnézete. Telefonszám még nincs megadva, így hívás nem indul.</p>
        <a className="button" href="#ajanlat" onClick={() => dialog.current?.close()}><ButtonContent>Az ajánlatkérőhöz</ButtonContent></a>
      </div>
    </dialog>
  </>
}
