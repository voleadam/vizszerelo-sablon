import { Contact, InnerPage, Intro } from "@/components/sections"
import { ReviewDraft } from "@/components/reviews"
import { reviews } from "@/app/content"
import { Tag } from "@/components/ui"

export const metadata = {title:"Ügyfélvélemények", description:"Vélemények csaptelep-, radiátor- és gázkészülékcseréről."}

export default function ReviewsPage() {
  return <InnerPage>
    <Intro tag="Ügyfélvélemények" title="Szerelés után"
      text="A sablonban szereplő értékelések kitalált példák. A végleges oldalon itt olvashatja majd az ügyfelek visszajelzéseit."/>
    <section className="wrap frame review-grid" id="velemenyek" aria-label="Mintavélemények">
      {reviews.map(review => <article key={review.author}>
        <p className="score">{review.stars} / 5 <span className="sample">Mintavélemény</span></p>
        <h2>{review.job}</h2><blockquote>{review.text}</blockquote><p>{review.author}</p>
      </article>)}
    </section>
    <section className="wrap feedback" id="ertekeles">
      <div><Tag>Értékelés</Tag><h2>Jártunk már Önnél?</h2><p>Írja meg, hogy a javítás óta hogyan működik a csap, a radiátor vagy a készülék.</p></div>
      <div className="frame"><ReviewDraft /></div>
    </section>
    <Contact />
  </InnerPage>
}
