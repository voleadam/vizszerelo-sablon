import Image from "next/image"
import { ArrowDown, CalendarDays, ClipboardList, MapPin, MessageCircle, PhoneCall, Plus, Ruler, Wrench } from "lucide-react"
import { Header } from "@/components/header"
import { Call } from "@/components/call"
import { ButtonContent, Logo, Tag } from "@/components/ui"
import { Choice, ProjectPicker, QuickQuote, QuoteForm, QuoteProvider } from "@/components/quote"
import { company, links, questions, services } from "./content"

export const metadata = {
  title: company.name + " | Víz-, gáz- és fűtésszerelés",
  description: "Egyeztessen telefonon a javításról, vagy készítsen ajánlatkérést víz-, gáz- és fűtésszerelési munkákhoz.",
  robots: { index: false, follow: false },
}

function Hero() {
  return <section className="hero sky" aria-labelledby="headline">
    <div className="intro wrap">
      <a className="location" href="#kiszallas">
        <span><MapPin size={16}/></span>
        {company.towns.length ? company.towns.slice(0, 2).join(", ") : "Kiszállási terület"}
        <ArrowDown size={15}/>
      </a>
      <h1 id="headline">Víz-, gáz- és fűtésszerelés</h1>
      <p>Ha szivárog a víz vagy hideg marad a radiátor, hívjon minket. Felújításhoz töltse ki az ajánlatkérőt.</p>
      <div className="actions"><Call /><QuickQuote /></div>
    </div>
    <div className="landscape">
      <Image src="/kepek/hero.webp" alt="" width={1536} height={1024} unoptimized preload />
    </div>
  </section>
}

const highlights = [
  { icon: PhoneCall, text: "Telefonos hibabejelentés", href: "#kapcsolat" },
  { icon: ClipboardList, text: "Ajánlatkérés felújításhoz", href: "#tervezes" },
  { icon: CalendarDays, text: "Kiszállás egyeztetéssel", href: "#kiszallas" },
]

function Services() {
  return <>
    <div className="highlights wrap">
      {highlights.map(({icon: Icon, text, href}) => <a href={href} key={href}>
        <span className="tile"><Icon size={21}/></span>{text}
      </a>)}
    </div>
    <section className="wrap section" id="szolgaltatasok">
      <div className="center">
        <Tag>Szolgáltatások</Tag>
        <h2>Szerelési munkák</h2>
        <p>Válassza ki, mire kér ajánlatot.</p>
      </div>
      <div className="frame service-grid">
        {services.map(service => <Choice key={service.image} title={service.title} className="service">
          <div className="photo"><Image src={`/kepek/${service.image}.webp`} width={1448} height={1086} sizes="(max-width: 760px) 96vw, 390px" alt="" /></div>
          <h3>{service.title}</h3>
          <p>{service.text}</p>
        </Choice>)}
      </div>
    </section>
  </>
}

const steps = [
  { icon: MessageCircle, label: "A hiba és a helyszín", body: "Mondja el, hol és mióta észleli a hibát. Felújításnál jelezze, ha a mosdó vagy a kád máshová kerül." },
  { icon: Ruler, label: "Helyszíni felmérés", body: "Ha a cső a falban fut, előfordulhat, hogy csak bontás után látjuk, mekkora szakaszt kell cserélni." },
  { icon: Wrench, label: "Ár és időpont", body: "Beszéljük meg, mennyibe kerül a szerelés, és ki veszi meg az alkatrészeket. Társasházban a vízelzárás időpontját is egyeztetni kellhet." },
]

function Planning() {
  return <>
    <section className="dark" id="egyeztetes">
      <div className="wrap split section">
        <div>
          <Tag>Egyeztetés</Tag>
          <h2>Mit érdemes tisztázni szerelés előtt?</h2>
          <ol>{steps.map(({icon: Icon, label, body}) =>
            <li key={label} className="flex items-start gap-5">
              <span className="tile"><Icon size={21}/></span>
              <div><h3>{label}</h3><p>{body}</p></div>
            </li>
          )}</ol>
        </div>
        <div className="meeting">
          <Image src="/kepek/egyeztetes.webp" alt="" fill sizes="(max-width: 760px) 100vw, 640px" className="object-cover" />
        </div>
      </div>
    </section>
    <section className="wrap section" id="tervezes">
      <div className="center">
        <Tag>Ajánlatkérés</Tag>
        <h2>Milyen munkát tervez?</h2>
        <p>A kiválasztott munka bekerül az űrlapba.</p>
      </div>
      <ProjectPicker />
    </section>
  </>
}

function Contact() {
  return <div className="wrap">
    <section id="kiszallas" className="area">
      <span className="tile"><MapPin /></span>
      <div><h2>Kiszállási terület</h2>
        <p>{company.towns.length ? company.towns.join(", ") : "Írja meg, melyik településre kér szerelőt. Ha van kerület, azt is adja meg."}</p>
      </div>
      <a href="#ajanlat" className="button navy"><ButtonContent>Megadom a helyszínt</ButtonContent></a>
    </section>
    <section id="kapcsolat" className="contact frame">
      <div className="dark">
        <Tag>Kapcsolat</Tag>
        <h2>Javításhoz hívjon minket</h2>
        <p>Nem kell tudnia, melyik alkatrész hibás. Elég, ha elmondja, mit tapasztal és mióta.</p>
        {company.phone && <p className="number">{company.phone}</p>}
        <Call light />
      </div>
      <QuoteForm />
    </section>
  </div>
}

function Questions() {
  return <section className="wrap section faq" id="gyik">
    <div><Tag>Gyakori kérdések</Tag><h2>Hibabejelentés és ajánlatkérés</h2></div>
    <div className="frame">
      {questions.map(([question, answer]) => <details key={question} name="faq">
        <summary>{question}<span className="circle"><Plus size={19}/></span></summary>
        <p>{answer}</p>
      </details>)}
    </div>
  </section>
}

function Footer() {
  return <footer className="wrap">
    <div className="sky final">
      <h2>Fürdőszobát újít fel?</h2>
      <p>Írja meg, mi kerül új helyre, és mikorra tervezi a bontást.</p>
      <a className="button navy" href="#tervezes"><ButtonContent>Munka kiválasztása</ButtonContent></a>
    </div>
    <div className="bottom">
      <Logo />
      <nav aria-label="Lábléc" className="flex flex-wrap gap-6">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a href="#kezdolap" className="back">Az oldal tetejére <ArrowDown className="rotate-180" size={16}/></a>
    </div>
  </footer>
}

export default function Home() {
  return <div id="kezdolap">
    <a className="skip" href="#tartalom">Ugrás a tartalomra</a>
    <Header />
    <main id="tartalom">
      <QuoteProvider>
        <Hero />
        <Services />
        <Planning />
        <Contact />
      </QuoteProvider>
      <Questions />
    </main>
    <Footer />
  </div>
}
