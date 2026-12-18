import { canonical } from "@/app/seo"
import { Benefits, Contact, InnerPage, Intro } from "@/components/sections"
import { Testimonials, WorkGallery } from "@/components/home-sections"

export const metadata = { alternates: canonical("/munkaink"), title:"Munkáink", description:"Képes példák fürdőszobai és konyhai vízszerelésre, kazáncserére és fűtési munkákra."}

export default function WorkPage() {
  return <InnerPage extraTop>
    <Intro tag="Munkáink" title="Szerelési munkák képekben"
      text="A fotók munkatípusokat szemléltetnek, nem saját referenciák. Kattintson a nagyításhoz." />
    <WorkGallery all />
    <Benefits />
    <Testimonials />
    <Contact />
  </InnerPage>
}
