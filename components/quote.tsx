"use client"

import { createContext, useContext, useState, type FormEvent, type ReactNode } from "react"
import { ArrowDown, ArrowUpRight, Bath, CookingPot, House, Pipette, ChevronDown, Copy } from "lucide-react"
import { choices, projects } from "@/app/content"
import { ButtonContent } from "./ui"

const initial = { service: "", town: "", contact: "", message: "" }
type Fields = typeof initial
type Key = keyof Fields
type Errors = Partial<Fields>
type QuoteState = {
  fields: Fields
  change: (key: Key, value: string) => void
  errors: Errors
  validate: (keys: Key[]) => boolean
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
    case "service": return !choices.includes(value) && "Válassza ki a munkát."
    case "town": return !/\p{L}/u.test(value) && "Adja meg a települést."
    case "contact": {
      const phone = value.replace(/[\s()-]/g, "")
      return !/^\+?\d{8,15}$/.test(phone) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        && "Adjon meg egy telefonszámot vagy e-mail-címet."
    }
    case "message": return !value && "Írja le röviden, milyen munkáról van szó."
  }
}

export function QuoteProvider({children}: {children: ReactNode}) {
  const [fields, setFields] = useState(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState("")
  function change(key: Key, value: string) {
    setFields(prev => ({ ...prev, [key]: value }))
    setErrors(prev => ({ ...prev, [key]: undefined }))
    setNotice("")
  }
  function validate(keys: Key[]) {
    const next: Errors = {}
    for (const key of keys) {
      const error = errorFor(key, fields[key].trim())
      if (error) next[key] = error
    }
    setErrors(next)
    return !Object.keys(next).length
  }
  return <QuoteContext.Provider value={{fields, errors, change, validate, notice, setNotice}}>{children}</QuoteContext.Provider>
}

function Field({name, label, placeholder, short = false}: {name: Key; label: string; placeholder?: string; short?: boolean}) {
  const { fields, change, errors } = useQuote()
  const id = (short ? "short-" : "quote-") + name
  const error = errors[name]
  const props = {
    id, value: fields[name], placeholder, required: true,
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
    </div> : name === "message"
      ? <textarea {...props} rows={4} maxLength={2000} />
      : <input {...props} maxLength={160} autoComplete={name === "town" ? "address-level2" : "off"} />}
    {error && <span id={id + "-error"} className="error">{error}</span>}
  </div>
}

function JobFields({short = false}: {short?: boolean}) {
  return <>
    <Field name="service" label="Szolgáltatás" short={short} />
    <Field name="town" label="Település" placeholder="Hol lenne a munka?" short={short} />
  </>
}

function focusError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
}

export function QuickQuote() {
  const [open, setOpen] = useState(false)
  const { validate } = useQuote()
  function proceed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate(["service", "town"])) return focusError(event.currentTarget)
    location.hash = "ajanlat"
    document.getElementById("quote-contact")?.focus({preventScroll: true})
  }
  return <>
    <button className="button navy" aria-expanded={open} aria-controls="rovid-ajanlat" onClick={() => setOpen(!open)}>
      <ButtonContent icon={<ArrowDown />}>Ajánlatot kérek</ButtonContent>
    </button>
    <form id="rovid-ajanlat" hidden={!open} className="quick" aria-label="Rövid ajánlatkérő" noValidate onSubmit={proceed}>
      <JobFields short />
      <button className="button"><ButtonContent>Tovább</ButtonContent></button>
    </form>
  </>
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
    {towns.length > 0 && <div className="town-list">
      {towns.map(town => <button key={town} type="button" aria-pressed={fields.town === town}
        onClick={() => change("town",town)}>{town}</button>)}
    </div>}
    <label htmlFor="town">Település, kerület</label>
    <div className="town-row">
      <input id="town" required maxLength={160} autoComplete="address-level2" value={fields.town}
        aria-invalid={!!errors.town} aria-describedby={errors.town ? "town-error" : undefined}
        onChange={event => change("town",event.target.value)} />
      <button className="button"><ButtonContent>Az ajánlatkérőhöz</ButtonContent></button>
    </div>
    {errors.town && <span className="error" id="town-error">{errors.town}</span>}
  </form>
}

export function Choice({title, children, className}: {title: string; children: ReactNode; className: string}) {
  const { change } = useQuote()
  return <a className={className} href="#ajanlat" aria-label={title + " – ajánlatkérés"}
    onClick={() => change("service", title)}>
    {children}<span className="circle"><ArrowUpRight size={20} /></span>
  </a>
}

const projectIcons = [Bath, CookingPot, House, Pipette]

export function ProjectPicker() {
  return <div className="frame project-grid">
    {projects.map((title, i) => {
      const Icon = projectIcons[i]
      return <Choice key={title} className="project" title={title}>
        <Icon size={28}/><span>{title}</span>
      </Choice>
    })}
  </div>
}

export function QuoteForm() {
  const {fields, validate, notice, setNotice} = useQuote()
  async function copyDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate(["service", "town", "contact", "message"])) return focusError(event.currentTarget)
    const {service, town, contact, message} = fields
    const draft = ["Ajánlatkérés – " + service, town, message, contact].map(value => value.trim()).join("\n\n")
    try {
      await navigator.clipboard.writeText(draft)
      setNotice("Az ajánlatkérés a vágólapra került. Az üzenetet még el kell küldenie.")
    } catch {
      setNotice("A böngésző nem engedte a másolást. Jelölje ki és másolja ki a mezők tartalmát.")
    }
  }

  return <form id="ajanlat" className="quote" aria-label="Ajánlatkérés" noValidate onSubmit={copyDraft}>
    <h3>Ajánlatkérés</h3>
    <div className="pair"><JobFields /></div>
    <Field name="contact" label="Telefonszám vagy e-mail-cím" placeholder="Adja meg az elérhetőségét" />
    <Field name="message" label="A hiba vagy a tervezett munka" placeholder="Például a mosogató alatt csöpög a szifon, amikor leengedem a vizet." />
    <p className="note">Ebben az előnézetben kimásolhatja a kitöltött ajánlatkérést. Az űrlap nem küld adatot a szerelőnek.</p>
    <button className="button"><ButtonContent icon={<Copy />}>Ajánlatkérés másolása</ButtonContent></button>
    <p role="status">{notice}</p>
  </form>
}
