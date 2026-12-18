import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUp, BadgeCheck, CalendarDays, ClipboardList, CircleHelp, Clock, Images, Mail, MapPin, MessageSquareText, Phone, Plus, ReceiptText, Users, Wrench } from "lucide-react"
import { company, links, questions, services } from "@/app/content"
import { ButtonContent, Logo, Tag } from "./ui"
import { Call } from "./call"
import { QuoteProvider, QuoteForm } from "./quote"
import { RatingLink } from "./home-sections"

export { ServiceCards } from "./service-cards"

export function InnerPage({children, service, extraTop = false}: {children: ReactNode; service?: string; extraTop?: boolean}) {
  return <main className={extraTop ? "inner inner-extra-top" : "inner"} id="tartalom">
    <QuoteProvider service={service}>{children}</QuoteProvider>
  </main>
}

const introIcons = {
  "Szolgáltatások": Wrench, "Munkáink": Images, "Rólunk": Users,
  "Árak": ReceiptText, "Kapcsolat": Phone, "Ügyfélvélemények": MessageSquareText,
}

type IntroProps = {
  tag: keyof typeof introIcons
  title: string
  text: string
  image?: string
  rating?: boolean
  staticRating?: boolean
  action?: string
  href?: string
}

export function Intro({tag, title, text, image, rating, staticRating, action, href = "#ajanlat"}: IntroProps) {
  return <section className={"wrap page-intro " + (image ? "illustrated" : "compact")} id="nyito">
    <div>
      <Tag icon={introIcons[tag]}>{tag}</Tag>
      <h1>{title}</h1>
      <p>{text}</p>
      {action && <div className="intro-actions">
        <a className="button" href={href}><ButtonContent>{action}</ButtonContent></a>
        {image && <a className="button navy" href={tag === "Rólunk" ? "/szolgaltatasok" : "#sos"}>
          <ButtonContent>{tag === "Rólunk" ? "Szolgáltatások" : "Hibabejelentés"}</ButtonContent>
        </a>}
      </div>}
    </div>
    {rating && <RatingLink staticRating={staticRating} />}
    {image && <div className="intro-img">
      <Image src={"/kepek/" + image + ".webp"} alt="" width={1280} height={960} preload sizes="(max-width:760px) 94vw, 600px"/>
    </div>}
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

export function Contact({full = false, includeName = false}: {full?: boolean; includeName?: boolean}) {
  const contacts = [
    {icon: Phone, label:"Telefon", value:company.phone},
    {icon: Mail, label:"E-mail", value:company.email},
    {icon: Clock, label:"Elérhetőség", value:company.hours},
    {icon: MapPin, label:"Kiszállás", value:company.towns.join(", ")},
  ]
  return <section id="kapcsolat" className="wrap contact frame">
    <div className="dark">
      <Tag icon={Phone}>Kapcsolat · mintaadatok</Tag>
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
    <QuoteForm includeName={includeName} />
  </section>
}

export function Questions({items = questions, title = "Hibabejelentés és ajánlatkérés"}: {items?: string[][]; title?: string}) {
  return <section className="wrap faq" id="gyik">
    <div><Tag icon={CircleHelp}>Gyakori kérdések</Tag><h2>{title}</h2></div>
    <div className="frame">
      {items.map(([question, answer]) => <details key={question} name="faq">
        <summary>{question}<span className="circle"><Plus size={19}/></span></summary>
        <p>{answer}</p>
      </details>)}
    </div>
  </section>
}

export function FinalCTA({home = false}: {home?: boolean}) {
  return <section className="wrap final" id="felujitas">
    <Image src="/kepek/hero.webp" alt="" fill sizes="(max-width: 1200px) 96vw, 1200px" />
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
      <a href="/#velemenyek">Ügyfélvélemények</a>
      <a href="/#egyeztetes">Egyeztetés</a>
      <a href="/#gyik">Gyakori kérdések</a>
      <a href="/adatkezeles">Adatkezelési tájékoztató</a>
      <a className="text-link" href="/kapcsolat#ajanlat">Ajánlatkérés <ArrowRight size={16}/></a>
    </nav>
    <div className="footer-line">
      <p>Bemutatóoldal · A cégadatok, árak és vélemények minták, a képek illusztrációk.</p>
    </div>
    <details className="photo-credits">
      <summary>Fotók és licencek</summary>
      <p>A Wikimedia Commons fotóit megvágtuk, átméreteztük és WebP-re alakítottuk. A változatokra az eredeti licencek vonatkoznak.</p>
      <ul>
          <li><a href="https://commons.wikimedia.org/wiki/File:Kitchen_Faucet_in_Sunlight.jpg">Kitchen Faucet in Sunlight.jpg</a> · Adam S. Keck · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Underfloor_heating_pipes.jpg">Underfloor heating pipes.jpg</a> · H. Raab (Vesta) · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Wall_mounted_boiler_in_kitchen.jpg">Wall mounted boiler in kitchen.jpg</a> · Turbojet · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Kitchen_water_tap_20190408.jpg">Kitchen water tap 20190408.jpg</a> · Santeri Viinamäki · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
      </ul>
    </details>
  </footer>
}
