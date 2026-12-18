import { canonical } from "@/app/seo"
import { company } from "@/app/content"
import { Benefits, Contact, FinalCTA, InnerPage, Intro } from "@/components/sections"
import { Testimonials, WorkGallery } from "@/components/home-sections"
import { History } from "lucide-react"
import { Tag } from "@/components/ui"

export const metadata = { alternates: canonical("/rolunk"), title:"Rólunk", description:"A VízPont története, szakemberei és a szerelés menete."}

const milestones = [
  ["Az első munkák", "[Alapítás éve] óta dolgozunk [település] környékén. [Alapító neve] eleinte egyedül járt csapokat javítani, a nagyobb munkákhoz később társakat keresett."],
  ["Az első közös felújítás", "[Év] nyarán egy régi ház teljes vízhálózatát cseréltük ki. A tulajdonos közben a házban lakott, ezért helyiségenként haladtunk, hogy mindig legyen használható mosdó."],
  ["Akikkel ma találkozhat", "[Szerelő neve] a vízvezetékekkel és a fürdőszobák átalakításával foglalkozik. [Kolléga neve] a fűtési munkákat méri fel. Gázszerelés · " + company.gasLicense + "."],
]

export default function AboutPage() {
  return <InnerPage>
    <Intro tag="Rólunk" title="A VízPont szerelői"
      text="Van, hogy egy szivárgó csaphoz hívnak, máskor már az alaprajzon megmutatják, hol lesz a fürdőszoba. Mindkét esetben azzal kezdjük, hogy átbeszéljük, mi maradhat a helyén."
      image="szerszamok" action="Kapcsolatfelvétel" href="#kapcsolat" />
    <section className="story" id="tortenet">
      <div className="wrap breakdown">
        <div><Tag icon={History}>Történetünk · mintaszöveg</Tag><h2>Az első csapcserétől a közös munkákig</h2></div>
        <ol>{milestones.map(([title, body],i) =>
          <li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{body}</p></li>
        )}</ol>
      </div>
    </section>
    <Benefits />
    <Testimonials />
    <Contact />
    <WorkGallery />
    <FinalCTA />
  </InnerPage>
}
