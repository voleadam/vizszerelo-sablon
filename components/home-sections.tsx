import Image from "next/image"
import { ArrowDown, MapPin, MessageSquareText, Star } from "lucide-react"
import { company, prices, pricingFactors, reviews, workExamples } from "@/app/content"
import { Choice, TownPicker } from "./quote"
import { ButtonContent, Tag } from "./ui"

const average = reviews.length
  ? (reviews.reduce((sum, item) => sum + item.stars, 0) / reviews.length).toLocaleString("hu-HU", {
      maximumFractionDigits: 1, minimumFractionDigits: 1,
    })
  : null

export function RatingLink({ staticRating = false }: { staticRating?: boolean }) {
  if (staticRating) return <span className="rating-static">
    {average ? <><Star size={16} fill="currentColor" aria-hidden="true" />{average} / 5 · Minta</> : "Még nincs értékelés"}
  </span>
  return <a className="rating-link" href="#velemenyek">
    {average
      ? <><Star size={16} fill="currentColor" />{average} / 5 · Minta</>
      : <><MessageSquareText size={17} />Értékelések</>}
    <ArrowDown size={15}/>
  </a>
}

export function ReviewCard({review}: {review: typeof reviews[number]}) {
  const position = (review.portrait % 3) * 50 + "% " + Math.floor(review.portrait / 3) * 50 + "%"
  return <figure className="review-card">
    <div role="img" aria-label={review.stars + " csillag az 5-ből"} className="review-stars">
      {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={i <= review.stars ? "currentColor" : "none"} />)}
    </div>
    <blockquote>{review.text}</blockquote>
    <figcaption>
      <span className="review-photo" style={{backgroundPosition:position}} />
      <div><strong>{review.author}</strong><small>Mintavélemény · {review.job}</small></div>
    </figcaption>
  </figure>
}

export function Testimonials({service}: {service?: string}) {
  const ordered = service ? [...reviews].sort((a,b) => Number(b.service === service) - Number(a.service === service)) : reviews
  const split = Math.ceil(ordered.length / 2)
  const animated = ordered.length >= 8
  const rows = animated ? [ordered.slice(0,split), ordered.slice(split)] : [ordered]
  return <section id="velemenyek" className="wrap testimonials" aria-labelledby="review-title">
    <p className="review-label">Ügyfélvélemények</p>
    <h2 id="review-title">Rólunk mondták</h2>
    <p>{ordered.length ? "Tapasztalatok a kisebb javításoktól a teljes fürdőszoba felújításáig." : "Még nincs közzétett vélemény."}</p>
    {rows.map((items,index) => <div key={index} className={animated ? "ticker" : "review-grid"}>
      {animated ? <div className="ticker-track" style={{animationDuration: items.length * 36.6 + "s"}}>
        {[false,true].map(copy => <div className="ticker-group" key={String(copy)} aria-hidden={copy}>
          {items.map(item => <ReviewCard key={item.author} review={item}/>)}
        </div>)}
      </div> : items.map(item => <ReviewCard key={item.author} review={item}/>)}
    </div>)}
    <a className="text-link" href="/kapcsolat#ajanlat">Kérjen ajánlatot →</a>
  </section>
}

export function WorkGallery({all = false, examples}: {all?: boolean; examples?: string[]}) {
  const work = examples ? workExamples.filter(item => examples.includes(item.service)) : all ? workExamples : workExamples.slice(0,3)
  return <section id="munkaink" className="wrap gallery">
    <Tag>Munkáink</Tag>
    <div className="gallery-head">
      <h2>{examples ? "Kapcsolódó munkák" : "Példák javításra és felújításra"}</h2>
      {!all && <a className="text-link" href="/munkaink">Minden munka →</a>}
    </div>
    <div className="frame service-grid" data-count={work.length}>
      {work.map(item =>
        <Choice key={item.image} title={item.service} label={item.title} className="service work-card">
          <div className="photo">
            <Image src={item.image} alt={item.alt} width={1448} height={1086} sizes="(max-width: 760px) 96vw, 390px"/>
          </div>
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
      <Tag>Kiszállási terület · mintatelepülések</Tag>
      <h2>Hová kér szerelőt?</h2>
      <p>{company.towns.length
        ? "Válasszon települést, vagy írja be a helyszínt."
        : "Az egyeztetéshez elég a település és a kerület. A pontos címet később is megadhatja."}</p>
    </div>
    <TownPicker towns={company.towns} />
  </section>
}

export function Pricing({service, all = false}: {service?: string; all?: boolean}) {
  const rows = service ? prices.filter(row => row.service === service) : all ? prices : prices.slice(0,3)
  return <section className="wrap section pricing" id="arak">
    <div>
      <Tag>Árak · minta</Tag>
      <h2>Szerelési díjak</h2>
      <p>Bruttó munkadíjak. A kiszállás díja külön fizetendő, az alkatrészek árát az ajánlatban tüntetjük fel.</p>
      <p className="note">Kiszállás · X XXX Ft<br/>Minimumdíj · XX XXX Ft<br/>Sürgősségi felár · XX%</p>
      <a href="#ajanlat" className="button"><ButtonContent>Ajánlatot kérek</ButtonContent></a>
      {!all && <a className="text-link" href="/arak">Teljes árlista →</a>}
    </div>
    <dl>{rows.map(row =>
      <div key={row.title}>
        <dt>{row.title}<strong>{row.amount}</strong></dt>
        <dd>{row.terms}</dd>
      </div>
    )}</dl>
    {all && <div className="frame price-notes">{pricingFactors.map(factor =>
      <div key={factor.title}><h3>{factor.title}</h3><p>{factor.terms}</p></div>
    )}</div>}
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
      <a className="button navy" href="/rolunk"><ButtonContent>Bemutatkozunk</ButtonContent></a>
    </div>
  </section>
}
