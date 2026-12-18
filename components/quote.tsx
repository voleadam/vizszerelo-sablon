"use client"

import {ClientButton, useHydrated} from "./client-button"

import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react"
import { ArrowRight, MapPin, ArrowUpRight, ChevronDown, Copy } from "lucide-react"
import { validEmail, validPhone } from "@/app/project-request"
import { choices } from "@/app/content"
import { ButtonContent } from "./ui"
import { Call } from "./call"

const initial = { name: "", service: "", town: "", contact: "", message: "" }
type Fields = typeof initial
type Key = keyof Fields
type Errors = Partial<Fields>
type QuoteState = {
  fields: Fields
  change: (key: Key, value: string) => void
  errors: Errors
  validate: (keys: Key[], phoneOnly?: boolean) => boolean
  setNotice: (text: string) => void
  notice: string
}

const QuoteContext = createContext<QuoteState | null>(null)

function useQuote() {
  const value = useContext(QuoteContext)
  if (!value) throw new Error("QuoteProvider missing")
  return value
}

function errorFor(key: Key, value: string) {
  switch (key) {
    case "name": return !/\p{L}/u.test(value) && "Adja meg a nevét."
    case "service": return !choices.includes(value) && "Válassza ki a munkát."
    case "town": return !/\p{L}/u.test(value) && "Adja meg a települést."
    case "contact": return !validPhone(value) && !validEmail(value)
      && "Adjon meg egy telefonszámot vagy e-mail-címet."
    case "message": return !value && "Írja le röviden, milyen munkáról van szó."
  }
}

function useQuoteState(service = "") {
  const [fields, setFields] = useState({...initial, service})
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState("")
  function change(key: Key, value: string) {
    setFields(prev => ({ ...prev, [key]: value }))
    setErrors(prev => ({ ...prev, [key]: undefined }))
    setNotice("")
  }
  function validate(keys: Key[], phoneOnly = false) {
    const next: Errors = {}
    for (const key of keys) {
      const error = errorFor(key, fields[key].trim())
      if (error) next[key] = error
    }
    if (phoneOnly && !validPhone(fields.contact.trim())) next.contact = "Adjon meg érvényes telefonszámot."
    setErrors(next)
    return !Object.keys(next).length
  }
  return {fields, errors, change, validate, notice, setNotice}
}

export function QuoteProvider({children, service}: {children: ReactNode; service?: string}) {
  const state = useQuoteState(service)
  return <QuoteContext.Provider value={state}>{children}</QuoteContext.Provider>
}

function Field({name, label, placeholder, short = false, readOnly = false, singleLine = false}: {name: Key; label: string; placeholder?: string; short?: boolean; readOnly?: boolean; singleLine?: boolean}) {
  const { fields, change, errors } = useQuote()
  const id = (short ? "short-" : "quote-") + name
  const error = errors[name]
  const props = {
    id, value: fields[name], placeholder, required: name !== "name" || short,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => change(name, event.target.value),
    "aria-invalid": !!error, "aria-describedby": error ? id + "-error" : undefined,
  }
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    {name === "service" ? <div className="relative">
      <select {...props}>
        <option value="">Válasszon munkát</option>
        {choices.map(title => <option key={title}>{title}</option>)}
      </select>
      <ChevronDown className="chevron" size={18}/>
    </div> : name === "message" && !singleLine
      ? <textarea {...props} rows={4} maxLength={2000} />
      : <input {...props} readOnly={readOnly} type={short && name === "contact" ? "tel" : "text"}
        maxLength={name === "message" ? (short ? 1000 : 2000) : name === "name" && short ? 120 : name === "town" && short ? 100 : name === "contact" && short ? 32 : 160}
        autoComplete={name === "town" ? "address-level2" : name === "name" ? "name" : name === "contact" && short ? "tel" : "off"} />}
    {error && <span id={id + "-error"} className="error">{error}</span>}
  </div>
}

function JobFields() {
  return <>
    <Field name="service" label="Szolgáltatás" />
    <Field name="town" label="Település" placeholder="Hol lenne a munka?" />
  </>
}

function focusError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
}

export function QuickQuote() {
  const quick = useQuoteState()
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "accepted">("idle")
  const pending = useRef(false)
  const locked = status === "sending" || status === "accepted"
  async function proceed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current || status === "accepted") return
    if (!quick.validate(["name", "contact", "town", "message"], true)) return focusError(event.currentTarget)
    pending.current = true
    setStatus("sending")
    try {
      const {name, contact: phone, town, message} = quick.fields
      const response = await fetch("/api/gyors-ajanlat", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name, phone, town, message})})
      if (!response.ok || (await response.json()).accepted !== true) throw new Error()
      setStatus("accepted")
    } catch { setStatus("failed") } finally { pending.current = false }
  }
  return <QuoteContext.Provider value={quick}>
    <form className="sos-form" aria-label="Gyors hibabejelentés" noValidate onSubmit={proceed}>
      <Field name="name" label="Név" placeholder="Teljes név" short readOnly={locked} />
      <Field name="contact" label="Telefonszám" placeholder="+36" short readOnly={locked} />
      <Field name="town" label="Helyszín" placeholder="Település, kerület" short readOnly={locked} />
      <Field name="message" label="Probléma" placeholder="Mi történt?" short readOnly={locked} singleLine />
      <div className="sos-actions">
        <ClientButton className="button" disabled={locked}><ButtonContent icon={<ArrowRight />}>{status === "sending" ? "Küldés..." : "Küldés"}</ButtonContent></ClientButton>
        <Call navy label="Hívj minket" />
      </div>
      <p role="status" aria-live="polite" className="quick-status">{status === "accepted" ? "Köszönjük, megkaptuk a hibabejelentést." : status === "failed" ? "A küldés nem sikerült. Kérjük, próbálja újra, vagy hívjon minket." : ""}</p>
    </form>
  </QuoteContext.Provider>
}

const tips: Record<string, string> = {
  Budapest: "A város mellé írja be a kerületet is.",
  Budaörs: "Javításnál írja meg, hol látja a hibát.",
  Érd: "Jelezze, ha a vízóra körül van a gond.",
  Törökbálint: "Felújításnál írja meg, mi kerül új helyre.",
  Diósd: "Írja meg, mikor kezdődött a probléma.",
}

export function TownPicker({towns}: {towns: string[]}) {
  const { fields, change, validate, errors } = useQuote()
  function proceed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate(["town"])) return focusError(event.currentTarget)
    location.hash = "ajanlat"
    document.getElementById(fields.service ? "quote-contact" : "quote-service")?.focus({preventScroll:true})
  }
  return <form className="town-picker" aria-label="Kiszállási helyszín" onSubmit={proceed} noValidate>
    {towns.map(town => <ClientButton key={town} type="button" className="town-card" onClick={() => {
      change("town", town)
      location.hash = "ajanlat"
      document.getElementById(fields.service ? "quote-contact" : "quote-service")?.focus({preventScroll:true})
    }}>
      <span className="tile"><MapPin size={23}/></span>
      <strong>{town}</strong><ArrowUpRight size={18}/>
      <span>{tips[town] ?? "A részleteket az ajánlatkérőben adhatja meg."}</span>
    </ClientButton>)}
    <div className="town-card custom-town">
      <label htmlFor="town">Másik település?</label>
      <p>Kérdezzen rá a kiszállásra.</p>
      <div className="town-row">
        <input id="town" required maxLength={160} placeholder="Település" autoComplete="address-level2" value={fields.town}
          aria-invalid={!!errors.town} aria-describedby={errors.town ? "town-error" : undefined}
          onChange={event => change("town",event.target.value)} />
        <ClientButton className="tile" aria-label="Az ajánlatkérőhöz"><ArrowUpRight size={20}/></ClientButton>
      </div>
      {errors.town && <span className="error" id="town-error">{errors.town}</span>}
    </div>
  </form>
}

export function Choice({title, children, className, label, arrow = true}: {title: string; children: ReactNode; className: string; label?: string; arrow?: boolean}) {
  const { change } = useQuote()
  const active = useHydrated()
  return <a className={className} href={active ? "#ajanlat" : undefined} aria-disabled={!active} aria-label={(label || title) + " – ajánlatkérés"}
    onClick={() => change("service", title)}>
    {children}{arrow && <span className="circle"><ArrowUpRight size={20} /></span>}
  </a>
}

export function QuoteForm({includeName = false}: {includeName?: boolean}) {
  const {fields, validate, notice, setNotice} = useQuote()
  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate(["service", "town", "contact", "message"])) return focusError(event.currentTarget)
    setNotice("Az ajánlatkérés jelenleg még nem küldhető el.")
  }

  return <form id="ajanlat" className="quote" aria-label="Ajánlatkérés" noValidate onSubmit={submitQuote}>
    <h3>Ajánlatkérés</h3>
    <div className="pair"><JobFields /></div>
    {includeName && <Field name="name" label="Név (opcionális)" />}
    <Field name="contact" label="Telefonszám vagy e-mail-cím" placeholder="Adja meg az elérhetőségét" />
    <Field name="message" label="A hiba vagy a tervezett munka" placeholder="Például a mosogató alatt csöpög a szifon, amikor leengedem a vizet." />
    <p className="note">Az ajánlatkérés küldése az előnézetben még nem érhető el.</p>
    <ClientButton type="submit" className="button"><ButtonContent>Ajánlatot kérek</ButtonContent></ClientButton>
    <p role="status">{notice}</p>
    <a className="text-link note" href="/adatkezeles" target="_blank" rel="noopener">Adatkezelési tájékoztató</a>
  </form>
}

export function ServiceForm({gas}: {gas: boolean}) {
  const {fields, validate} = useQuote()
  function proceed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate(fields.contact.trim() ? ["town","contact","message"] : ["town","message"])) return focusError(event.currentTarget)
    location.hash = "ajanlat"
    document.getElementById("quote-contact")?.focus({preventScroll:true})
  }
  return <form className="service-form" aria-label="Munka részletei" noValidate onSubmit={proceed}>
    <h3>{gas ? "Tervezett gázszerelés" : "Időpont-egyeztetés"}</h3>
    <Field name="town" label="Település" placeholder="Hol lenne a munka?" short />
    <Field name="contact" label="Telefonszám vagy e-mail-cím" placeholder="Később is megadhatja" short />
    <Field name="message" label={gas ? "Milyen átalakítást tervez?" : "Mi a probléma?"} short />
    <ClientButton className="button"><ButtonContent>Tovább az ajánlatkéréshez</ButtonContent></ClientButton>
  </form>
}
