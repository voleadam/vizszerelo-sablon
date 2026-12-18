import { ReviewCard } from "@/components/home-sections"
import { Contact, InnerPage, Intro } from "@/components/sections"
import { ReviewDraft } from "@/components/reviews"
import { reviews } from "@/app/content"
import { Star } from "lucide-react"
import { Tag } from "@/components/ui"

export const metadata = {title:"Ügyfélvélemények", description:"Vélemények csaptelep-, radiátor- és gázkészülékcseréről."}

export default function ReviewsPage() {
  return <InnerPage>
    <Intro tag="Ügyfélvélemények" title="Szerelés után"
      text="A sablonban szereplő értékelések kitalált példák. A végleges oldalon itt olvashatja majd az ügyfelek visszajelzéseit."/>
    <section className="wrap review-grid" id="velemenyek" aria-label="Mintavélemények">
      {reviews.map(review => <ReviewCard key={review.author} review={review}/> )}
    </section>
    <section className="wrap feedback" id="ertekeles">
      <div><Tag icon={Star}>Értékelés</Tag><h2>Jártunk már Önnél?</h2><p>Írja meg, hogy a javítás óta hogyan működik a csap, a radiátor vagy a készülék.</p></div>
      <div className="frame"><ReviewDraft /></div>
    </section>
    <Contact />
  </InnerPage>
}
