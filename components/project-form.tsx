"use client"

import { useRef, useState, type FormEvent } from "react"
import { ArrowLeft, ArrowUpRight, Bath, Check, CookingPot, House, Pencil, Pipette } from "lucide-react"
import { detailsFor, projects, scopes, timings, unknownDetail } from "@/app/project-options"
import { blank, budapest, districts, validate, type Errors, type RequestData } from "@/app/project-request"
import { ClientButton } from "./client-button"
import { ButtonContent } from "./ui"
import s from "./project-form.module.css"

const icons = [Bath, CookingPot, House, Pipette]
const fields: (keyof RequestData)[][] = [
  ["project"], ["scope"], ["details", "note"], ["town", "district", "timing"], ["name", "email", "phone"],
]

export function ProjectForm() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "accepted">("idle")
  const busy = useRef(false)
  const form = useRef<HTMLFormElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const details = detailsFor(data.project, data.scope)
  const heading = ["Válasszon munkát", "Miben kér segítséget?", details.question,
    "Hol és mikor lenne a munka?", "Hol érjük el az ajánlat egyeztetéséhez?"][step - 1]

  function go(next: number) {
    setStep(next)
    setErrors({})
    setStatus("idle")
    requestAnimationFrame(() => title.current?.focus())
  }
  function change(patch: Partial<RequestData>) {
    setData(prev => ({ ...prev, ...patch }))
    setStatus("idle")
    setErrors(prev => Object.fromEntries(Object.entries(prev).filter(([key]) => !(key in patch))))
  }
  function project(value: string) {
    if (value !== data.project) change({ project: value, scope: "", details: [], note: "" })
    go(2)
  }
  function toggle(value: string) {
    const next = data.details.includes(value) ? data.details.filter(item => item !== value)
      : value === unknownDetail ? [value] : [...data.details.filter(item => item !== unknownDetail), value]
    change({ details: next })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current || step === 1) return
    const problems = validate(data)
    const current = fields[step - 1].filter(key => problems[key])
    if (current.length) {
      setErrors(Object.fromEntries(current.map(key => [key, problems[key]])))
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus())
      return
    }
    if (step < 5) return go(step + 1)
    busy.current = true
    setStatus("sending")
    try {
      const response = await fetch("/api/ajanlat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), signal: AbortSignal.timeout(15000), redirect: "error",
      })
      if (!response.ok || (await response.json()).accepted !== true) throw new Error()
      setStatus("accepted")
      setData(blank)
      requestAnimationFrame(() => title.current?.focus())
    } catch {
      setStatus("failed")
    } finally {
      busy.current = false
    }
  }

  function error(key: keyof Errors) {
    return errors[key] && <span className="error" id={"plan-error-" + key}>{errors[key]}</span>
  }
  function validation(key: keyof Errors) {
    return { "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? "plan-error-" + key : undefined }
  }
  function input(key: "town" | "name" | "email" | "phone", label: string, type: string, autoComplete: string, limit: number) {
    return <div className="field">
      <label htmlFor={"plan-" + key}>{label}</label>
      <input id={"plan-" + key} required type={type} autoComplete={autoComplete} maxLength={limit}
        {...validation(key)} value={data[key]} onChange={event => {
          const value = event.target.value
          change(key === "town" && !budapest(value) ? {town: value, district: ""} : {[key]: value})
        }} />
      {error(key)}
    </div>
  }
  function summary(label: string, value: string, target: number) {
    return <div>
      <dt>{label}</dt>
      <dd>{value || "Nincs megadva"}</dd>
      <ClientButton type="button" onClick={() => go(target)} aria-label={label + " szerkesztése"}><Pencil size={16} /></ClientButton>
    </div>
  }

  if (status === "accepted") return <div className={s.panel} role="status">
    <span className="tile"><Check /></span>
    <h3 ref={title} tabIndex={-1}>Megkaptuk az ajánlatkérését.</h3>
    <p>A megadott elérhetőségein keressük a részletek egyeztetéséhez.</p>
    <ClientButton type="button" className="text-link" onClick={() => go(1)}>Új ajánlatkérés</ClientButton>
  </div>

  return <form className={s.panel} aria-label="Tervezett munka" ref={form} onSubmit={submit} method="post" noValidate>
    <div className={s.progress}>
      <span aria-live="polite">{step}. lépés az 5-ből</span>
      <div aria-hidden="true">{fields.map((_, i) => <span key={i} data-done={i < step}/>)}</div>
    </div>
    <fieldset disabled={status === "sending"} key={step}>
      {step > 1 && <p className={s.context}>{data.project}</p>}
      <h3 id="plan-heading" tabIndex={-1} ref={title}>{heading}</h3>
      {step === 1 && <div className={s.cards}>
        {projects.map((name, i) => {
          const Icon = icons[i]
          return <ClientButton key={name} type="button" onClick={() => project(name)}
            aria-pressed={name === data.project} className={s.card}>
            <Icon size={28}/><span>{name}</span><ArrowUpRight size={20} />
          </ClientButton>
        })}
      </div>}
      {step === 2 && <div role="radiogroup" aria-labelledby="plan-heading">
        {scopes(data.project).map(option => <label className={s.option} key={option}>
          <input type="radio" name="scope" checked={data.scope === option} required {...validation("scope")}
            onChange={() => change({scope: option, details: [], note: ""})} />{option}
        </label>)}
        {error("scope")}
      </div>}
      {step === 3 && <>
        {!!details.options.length && <div role="group" aria-labelledby="plan-heading">
          <p className="note">Több választ is megjelölhet.</p>
          {details.options.map(option => <label className={s.option} key={option}>
            <input type="checkbox" checked={data.details.includes(option)}
              onChange={() => toggle(option)} {...validation("details")} />{option}
          </label>)}
          {error("details")}
        </div>}
        <div className="field">
          <label htmlFor="plan-note">Megjegyzés (opcionális, legfeljebb 1000 karakter)</label>
          <textarea id="plan-note" rows={3} maxLength={1000} value={data.note}
            {...validation("note")} onChange={event => change({note: event.target.value})} />
          {error("note")}
        </div>
      </>}
      {step === 4 && <>
        {input("town", "Település", "text", "address-level2", 100)}
        {budapest(data.town) && <div className="field">
          <label htmlFor="plan-district">Kerület (opcionális)</label>
          <select id="plan-district" value={data.district} {...validation("district")}
            onChange={event => change({district: event.target.value})}>
            <option value="">Nincs megadva</option>
            {districts.map(label => <option key={label}>{label}</option>)}
          </select>
          {error("district")}
        </div>}
        <div className="field">
          <label htmlFor="plan-time">Időzítés (opcionális)</label>
          <select id="plan-time" value={data.timing} {...validation("timing")} onChange={event => change({timing: event.target.value})}>
            <option value="">Nincs megadva</option>
            {timings.map(label => <option key={label}>{label}</option>)}
          </select>
          {error("timing")}
        </div>
        <p className="note">A pontos címet elég később, az egyeztetéskor megadnia.</p>
      </>}
      {step === 5 && <>
        {input("name", "Név", "text", "name", 120)}
        <div className={s.pair}>
          {input("email", "E-mail-cím", "email", "email", 254)}
          {input("phone", "Telefonszám", "tel", "tel", 32)}
        </div>
        <h4>Összegzés</h4>
        <dl className={s.summary}>
          {summary("Munka", data.project, 1)}
          {summary("Terjedelem", data.scope, 2)}
          {summary("Részletek", [data.details.join(", "), data.note].filter(Boolean).join("\n"), 3)}
          {summary("Helyszín", [data.town, data.district].filter(Boolean).join(", "), 4)}
          {summary("Időzítés", data.timing, 4)}
        </dl>
        <a className="text-link note" href="/adatkezeles" target="_blank" rel="noopener">Adatkezelési tájékoztató ↗</a>
      </>}
      {step > 1 && <div className={s.actions}>
        <ClientButton type="button" onClick={() => go(step - 1)}><ArrowLeft size={17}/>Vissza</ClientButton>
        {step === 3 && !data.details.length && !data.note.trim() &&
          <ClientButton type="button" onClick={() => go(4)}>Kihagyom</ClientButton>}
        <ClientButton className="button" type="submit"><ButtonContent>
          {step < 5 ? "Tovább" : status === "sending" ? "Küldés folyamatban…" : "Ajánlatot kérek"}
        </ButtonContent></ClientButton>
      </div>}
      {step === 5 && <p className="note">Az elérhetőségein a munka részleteinek egyeztetése miatt keressük.</p>}
    </fieldset>
    {status === "failed" && <p className="error" role="alert">Az ajánlatkérést most nem sikerült elküldeni. A válaszai megmaradtak. Próbálja újra.</p>}
  </form>
}
