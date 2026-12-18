import { canonical } from "@/app/seo"
import { Contact, FinalCTA, InnerPage, Intro } from "@/components/sections"
import { Testimonials, WorkGallery } from "@/components/home-sections"

export const metadata = { alternates: canonical("/kapcsolat"), title:"Kapcsolat és ajánlatkérés", description:"Telefonos elérhetőség, kiszállási terület és ajánlatkérés tervezett szereléshez."}

export default function ContactPage() {
  return <InnerPage extraTop>
    <Intro tag="Kapcsolat" title="Hívjon vagy kérjen ajánlatot" rating staticRating
      text="Ha most folyik a víz, telefonon keressen minket. Tervezett munkához írja meg, mit szeretne kicserélni, és mikorra tervezi a szerelést."/>
    <Contact full />
    <Testimonials />
    <WorkGallery />
    <FinalCTA />
  </InnerPage>
}
