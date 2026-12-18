import { Benefits, Contact, InnerPage, Intro } from "@/components/sections"
import { Testimonials, WorkGallery } from "@/components/home-sections"

export const metadata = {title:"Munkáink", description:"Képes példák fürdőszobai és konyhai vízszerelésre, kazáncserére és fűtési munkákra."}

export default function WorkPage() {
  return <InnerPage>
    <Intro tag="Munkáink" title="Szerelési munkák képekben"
      text="Kattintson a képre a nagyításhoz. Az „Ajánlatot kérek” művelet a kapcsolódó szolgáltatást választja ki az űrlapon." />
    <WorkGallery all />
    <Benefits />
    <Testimonials />
    <Contact />
  </InnerPage>
}
