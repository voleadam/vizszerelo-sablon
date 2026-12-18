import { canonical } from "@/app/seo"
import { Benefits, Contact, FinalCTA, InnerPage, Intro, ServiceCards } from "@/components/sections"
import { Pricing, Testimonials, WorkGallery } from "@/components/home-sections"

export const metadata = { alternates: canonical("/szolgaltatasok"), title: "Szolgáltatások", description: "Vízszerelés, gázkészülékcsere és fűtésjavítás. Tudnivalók a felméréshez és az ajánlatkéréshez." }

export default function Services() {
  return <InnerPage extraTop>
    <Intro tag="Szolgáltatások" title="Milyen munkához keres szerelőt?"
      text="A csaptelep cseréjétől a padlófűtés kialakításáig itt találja a munkák leírását és a várható költségek tételeit."/>
    <ServiceCards />
    <Benefits />
    <Pricing hideTag />
    <Testimonials />
    <Contact />
    <WorkGallery />
    <FinalCTA />
  </InnerPage>
}
