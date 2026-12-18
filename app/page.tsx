import "./home.css"
import Image from "next/image"
import { ArrowDown, ClipboardList, MapPin, MessageCircle, Ruler, Wrench } from "lucide-react"
import { Contact, FinalCTA, Questions, ServiceCards } from "@/components/sections"
import { BenefitsTicker } from "@/components/benefits-ticker"
import { About, Pricing, RatingLink, ServiceArea, Testimonials, WorkGallery } from "@/components/home-sections"
import { Call } from "@/components/call"
import { ButtonContent, Tag } from "@/components/ui"
import { services } from "./content"
import { ProjectForm } from "@/components/project-form"
import { QuickQuote, QuoteProvider } from "@/components/quote"

export const metadata = {
  title: "Víz-, gáz- és fűtésszerelés",
  description: "Egyeztessen telefonon a javításról, vagy készítsen ajánlatkérést víz-, gáz- és fűtésszerelési munkákhoz.",
  robots: { index: false, follow: false },
}

function Hero() {
  return <section className="lead" id="nyito" aria-labelledby="headline">
    <Image src="/kepek/egyeztetes.webp" alt="" fill sizes="100vw" preload />
    <div className="wrap">
      <div className="lead-copy">
        <div>
          <div className="hero-links">
            <a className="location" href="#kiszallas">
              <span><MapPin size={16}/></span>Kiszállási terület<ArrowDown size={15}/>
            </a>
            <RatingLink />
          </div>
          <h1 id="headline">Víz-, gáz- és fűtésszerelés</h1>
        </div>
        <div className="lead-contact">
          <p>Csöpög a csap vagy hideg a radiátor? Sürgős javításnál hívjon, felújításhoz kérjen ajánlatot.</p>
          <div>
            <a className="button" href="#tervezes"><ButtonContent>Ajánlatot kérek</ButtonContent></a>
            <Call light />
          </div>
        </div>
      </div>
      <QuickQuote />
      <div className="lead-services">
        {services.map(service => <a key={service.slug} href={"/szolgaltatasok/" + service.slug}>{service.title}</a>)}
      </div>
    </div>
  </section>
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
          <Tag icon={MessageCircle}>Egyeztetés</Tag>
          <h2>Mit érdemes tisztázni szerelés előtt?</h2>
          <ol>{steps.map(({icon: Icon, label, body}) =>
            <li key={label} className="flex items-start gap-5">
              <span className="tile"><Icon size={21}/></span>
              <div><h3>{label}</h3><p>{body}</p></div>
            </li>
          )}</ol>
        </div>
        <div className="meeting">
          <Image src="/kepek/viz.webp" alt="" fill sizes="(max-width: 760px) 100vw, 640px" className="object-cover" />
        </div>
      </div>
    </section>
    <section className="wrap section" id="tervezes">
      <div className="plan-intro">
        <Tag icon={ClipboardList}>Ajánlatkérés</Tag>
        <h2>Milyen munkát tervez?</h2>
        <p>Válassza ki a munkát, és kérjen ajánlatot néhány rövid kérdés megválaszolásával.</p>
        <p>Elég, ha tudja, melyik helyiséget alakítaná át. Ha még bizonytalan a részletekben, válassza az egyeztetést. A pontos címre most nincs szükség.</p>
        <a className="text-link" href="#nyito">Sürgős javítást kérek ↑</a>
      </div>
      <ProjectForm />
    </section>
  </>
}

export default function Home() {
  return <main id="tartalom">
    <QuoteProvider>
      <Hero />
      <BenefitsTicker />
      <ServiceCards />
      <Testimonials />
      <Planning />
      <WorkGallery />
      <ServiceArea />
      <Pricing />
      <Contact includeName />
    </QuoteProvider>
    <About />
    <Questions />
    <FinalCTA home />
  </main>
}
