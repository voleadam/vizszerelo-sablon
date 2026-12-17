import { Benefits, Contact, InnerPage, Intro } from "@/components/sections"
import { Testimonials, WorkGallery } from "@/components/home-sections"

export const metadata = {title:"Munkáink", description:"Képes példák fürdőszobai és konyhai vízszerelésre, kazáncserére és fűtési munkákra."}

export default function WorkPage() {
  return <InnerPage>
    <Intro tag="Munkáink" title="Szerelési munkák képekben"
      text="Válasszon a tervezett munkához hasonló példát. A hozzá tartozó szolgáltatást beírjuk az ajánlatkérőbe. A képek illusztrációk." />
    <WorkGallery all />
    <Benefits />
    <Testimonials />
    <Contact />
  </InnerPage>
}
