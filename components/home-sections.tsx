import Image from "next/image"
import { ArrowDown, MapPin, MessageSquareText, Star } from "lucide-react"
import { company, prices, pricingFactors, references, reviews, workExamples } from "@/app/content"
import { Choice, TownPicker } from "./quote"
import { ReviewPanel } from "./reviews"
import { ButtonContent, Tag } from "./ui"

const average = reviews.length
  ? (reviews.reduce((sum, item) => sum + item.stars, 0) / reviews.length).toLocaleString("hu-HU", {
      maximumFractionDigits: 1, minimumFractionDigits: 1,
    })
  : null

export function RatingLink() {
  return <a className="rating-link" href="#velemenyek">
    {average
      ? <><Star size={16} fill="currentColor" />{average} / 5 · {reviews.length} értékelés</>
      : <><MessageSquareText size={17} />Értékelések</>}
    <ArrowDown size={15}/>
  </a>
}

export function Testimonials() {
  return <section id="velemenyek" className="wrap feedback">
    <div>
      <Tag>Ügyfélvélemények</Tag>
      <h2>{average ? "Szerelés után írták" : "Jártunk már Önnél?"}</h2>
      {average
        ? <p className="score">{average} / 5 · {reviews.length} értékelés</p>
        : <>
          <p>Írja meg, mit javítottunk, és mi az, amin legközelebb változtatna.</p>
          <p className="note">Még nincs közzétett vélemény.</p>
        </>}
    </div>
    <div className="frame"><ReviewPanel items={reviews}/></div>
  </section>
}

export function WorkGallery() {
  const work = references.length ? references : workExamples
  return <section id="munkaink" className="wrap gallery">
    <Tag>Munkáink</Tag>
    <h2>{references.length ? "Elkészült munkák" : "Példák felújításhoz és építkezéshez"}</h2>
    <div className="frame service-grid">
      {work.map(item =>
        <Choice key={item.image} title={item.service} className="service work-card">
          <div className="photo">
            <Image src={item.image} alt={item.alt} width={1448} height={1086} sizes="(max-width: 760px) 96vw, 390px"/>
          </div>
          <span className="caption">{"location" in item ? String(item.location) : "Illusztráció"}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </Choice>
      )}
    </div>
  </section>
}

export function ServiceArea() {
  return <section id="kiszallas" className="wrap area dark">
    <span className="tile"><MapPin /></span>
    <div>
      <Tag>Kiszállási terület</Tag>
      <h2>Hová kér szerelőt?</h2>
      <p>{company.towns.length
        ? "Válasszon települést, vagy írja be a helyszínt."
        : "Az egyeztetéshez elég a település és a kerület. A pontos címet később is megadhatja."}</p>
    </div>
    <TownPicker towns={company.towns} />
  </section>
}

export function Pricing() {
  const rows = prices.length ? prices : pricingFactors
  return <section className="wrap section pricing" id="arak">
    <div>
      <Tag>Árak</Tag>
      <h2>{prices.length ? "Szerelési díjak" : "Mitől függ a szerelés ára?"}</h2>
      <a href="#ajanlat" className="button"><ButtonContent>Ajánlatot kérek</ButtonContent></a>
    </div>
    <dl>{rows.map(row =>
      <div key={row.title}>
        <dt>{row.title}{"amount" in row && <strong>{String(row.amount)}</strong>}</dt>
        <dd>{row.terms}</dd>
      </div>
    )}</dl>
  </section>
}

export function About() {
  return <section id="rolunk" className="wrap section split about">
    <Image src="/kepek/szerszamok.webp" alt="Szerszámtáska és rézidomok egy fürdőszobában"
      width={1448} height={1086} sizes="(max-width: 760px) 96vw, 600px"/>
    <div>
      <Tag>Rólunk</Tag>
      <h2>{company.name} a lakásban és a ház körül</h2>
      <p>Víz-, gáz- és fűtésszereléssel foglalkozunk. Egy csöpögő csap miatt is kereshet minket, és akkor is, ha a felújításkor az egész fürdőszobát átrendezné.</p>
      <p>Az első beszélgetésnél abból indulunk ki, amit Ön lát. Ha például nedves a mosogató alatti szekrény, az is sokat segít, ha tudjuk, hogy csak mosogatás után jelenik-e meg a víz.</p>
      <a className="button navy" href="#egyeztetes"><ButtonContent>Így egyeztetünk</ButtonContent></a>
    </div>
  </section>
}
