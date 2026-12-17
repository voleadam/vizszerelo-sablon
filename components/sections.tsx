import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUp, ArrowUpRight, BadgeCheck, CalendarDays, ClipboardList, Clock, Mail, MapPin, Phone, Plus } from "lucide-react"
import { company, links, questions, services } from "@/app/content"
import { ButtonContent, Logo, Tag } from "./ui"
import { Call } from "./call"
import { QuoteProvider, QuoteForm } from "./quote"
import { RatingLink } from "./home-sections"

export function InnerPage({children, service}: {children: ReactNode; service?: string}) {
  return <main className="inner" id="tartalom">
    <QuoteProvider service={service}>{children}</QuoteProvider>
  </main>
}

type IntroProps = {
  tag: string
  title: string
  text: string
  image?: string
  rating?: boolean
  action?: string
  href?: string
}

export function Intro({tag, title, text, image, rating, action, href = "#ajanlat"}: IntroProps) {
  return <section className={"wrap page-intro " + (image ? "illustrated" : "compact")} id="nyito">
    <div>
      <Tag>{tag}</Tag>
      <h1>{title}</h1>
      <p>{text}</p>
      {action && <div className="intro-actions">
        <a className="button" href={href}><ButtonContent>{action}</ButtonContent></a>
        {image && <a className="button navy" href={tag === "Rólunk" ? "/szolgaltatasok" : "#sos"}>
          <ButtonContent>{tag === "Rólunk" ? "Szolgáltatások" : "Hibabejelentés"}</ButtonContent>
        </a>}
      </div>}
    </div>
    {rating && <RatingLink />}
    {image && <div className="intro-img">
      <Image src={"/kepek/" + image + ".webp"} alt="" width={1448} height={1086} preload sizes="(max-width:760px) 94vw, 600px"/>
      <span className="caption">Illusztráció</span>
    </div>}
  </section>
}

export function ServiceCards() {
  return <section className="wrap listing" id="szolgaltatasok">
    <div className="center">
      <Tag>Szolgáltatások</Tag>
      <h2>Szerelési munkák</h2>
      <p>Nézze meg, mikor érdemes szerelőt hívni, és mi szükséges az ajánlatkéréshez.</p>
    </div>
    <div className="frame service-grid">
      {services.map(service => <a key={service.slug} href={"/szolgaltatasok/" + service.slug} className="service">
        <div className="photo"><Image src={`/kepek/${service.image}.webp`} width={1448} height={1086} sizes="(max-width: 760px) 96vw, 390px" alt="" /></div>
        <h3>{service.title}</h3>
        <p>{service.text}</p>
        <span className="circle"><ArrowUpRight size={20}/></span>
      </a>)}
    </div>
  </section>
}

export function Benefits() {
  const benefits = [
    {icon: CalendarDays, title: "Kiszállás", text: company.availability, href: "/#kiszallas"},
    {icon: ClipboardList, title: "Tételes ajánlat", text: "Munkadíj és anyagköltség külön", href: "/arak"},
    {icon: BadgeCheck, title: "Garancia", text: company.warranty, href: "/kapcsolat"},
  ]
  return <section className="highlights wrap" id="elonyok" aria-label="Miért válasszon minket?">
    {benefits.map(({icon: Icon, title, text, href}) => <a key={title} href={href}>
      <span className="tile"><Icon size={21}/></span>
      <span>{title}<small>{text}</small></span>
    </a>)}
  </section>
}

export function Contact({full = false}: {full?: boolean}) {
  const contacts = [
    {icon: Phone, label:"Telefon", value:company.phone},
    {icon: Mail, label:"E-mail", value:company.email},
    {icon: Clock, label:"Elérhetőség", value:company.hours},
    {icon: MapPin, label:"Kiszállás", value:company.towns.join(", ")},
  ]
  return <section id="kapcsolat" className="wrap contact frame">
    <div className="dark">
      <Tag>Kapcsolat · mintaadatok</Tag>
      <h2>{full ? "Elérhetőségeink" : "Javításhoz hívjon minket"}</h2>
      {full ? <dl>{contacts.map(({icon: Icon, label, value}) =>
        <div key={label}>
          <Icon size={22} />
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>)}</dl> : <>
        <p>Nem kell tudnia, melyik alkatrész hibás. Elég, ha elmondja, mit tapasztal és mióta.</p>
        <p className="number">{company.phone}</p>
        <p>{company.hours}</p>
      </>}
      <Call light />
    </div>
    <QuoteForm />
  </section>
}

export function Questions({items = questions, title = "Hibabejelentés és ajánlatkérés"}: {items?: string[][]; title?: string}) {
  return <section className="wrap faq" id="gyik">
    <div><Tag>Gyakori kérdések</Tag><h2>{title}</h2></div>
    <div className="frame">
      {items.map(([question, answer]) => <details key={question} name="faq">
        <summary>{question}<span className="circle"><Plus size={19}/></span></summary>
        <p>{answer}</p>
      </details>)}
    </div>
  </section>
}

export function FinalCTA({home = false}: {home?: boolean}) {
  return <section className="wrap sky final" id="felujitas">
    <h2>{home ? "Fürdőszobát újít fel?" : "Egyeztessünk a szerelésről"}</h2>
    <p>{home ? "Írja meg, mi kerül új helyre, és mikorra tervezi a bontást." : "Írja meg, melyik településen és milyen munkához kér szerelőt."}</p>
    <a className="button navy" href={home ? "#tervezes" : "#ajanlat"}>
      <ButtonContent>{home ? "Munka kiválasztása" : "Ajánlatot kérek"}</ButtonContent>
    </a>
  </section>
}

export function Footer() {
  return <footer className="wrap site-footer">
    <div>
      <Logo />
      <p>Víz-, gáz- és fűtésszerelés</p>
      <p>{company.phone}<br/>{company.email}</p>
    </div>
    <nav aria-label="Oldalak"><strong>Oldalak</strong>
      <a href="/">Főoldal</a>
      {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
    </nav>
    <nav aria-label="Szolgáltatások"><strong>Szolgáltatások</strong>
      {services.map(service => <a key={service.slug} href={"/szolgaltatasok/" + service.slug}>{service.title}</a>)}
      <a href="/#tervezes">Projektválasztó</a>
      <a href="/#kiszallas">Kiszállási terület</a>
    </nav>
    <nav aria-label="Tudnivalók"><strong>Tudnivalók</strong>
      <a href="/velemenyek">Ügyfélvélemények</a>
      <a href="/#egyeztetes">Egyeztetés</a>
      <a href="/#gyik">Gyakori kérdések</a>
      <a href="/adatkezeles">Adatkezelési tájékoztató</a>
      <a className="text-link" href="/kapcsolat#ajanlat">Ajánlatkérés <ArrowRight size={16}/></a>
    </nav>
    <div className="footer-line">
      <p>Bemutatóoldal · A cégadatok, árak és vélemények minták, a képek illusztrációk.</p>
      <a className="back" href="#kezdolap">Az oldal tetejére <ArrowUp size={16}/></a>
    </div>
  </footer>
}
