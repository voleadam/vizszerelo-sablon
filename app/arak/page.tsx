import { canonical } from "@/app/seo"
import { Contact, InnerPage, Intro } from "@/components/sections"
import { Pricing, Testimonials, WorkGallery } from "@/components/home-sections"

export const metadata = { alternates: canonical("/arak"), title:"Árak", description:"A kiszállás, a víz-, gáz- és fűtésszerelési munkadíjak és az anyagköltség részletei."}

export default function PricesPage() {
  return <InnerPage extraTop>
    <Intro tag="Árak" title="Mennyibe kerül a szerelés?" rating staticRating
      text="A csere árát befolyásolja, hogy az új alkatrész a régi helyére illik-e. Ha a csöveket is át kell alakítani, azt külön számoljuk. Az árlista egyelőre minta."/>
    <Pricing all hideTag />
    <WorkGallery />
    <Testimonials />
    <Contact />
  </InnerPage>
}
