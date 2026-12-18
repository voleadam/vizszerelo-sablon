import { canonical } from "@/app/seo"
import { company } from "@/app/content"
import { ShieldCheck } from "lucide-react"
import { Tag } from "@/components/ui"

export const metadata = { alternates: canonical("/adatkezeles"), robots: { index: false, follow: false }, title:"Adatkezelési tájékoztató", description:"Az ajánlatkérő és a véleménymező működése az előnézetben. A tájékoztató tervezete."}

const topics = [
  ["Adatkezelő", company.legalName + " · " + company.address + " · " + company.email + " · " + company.phone],
  ["Ajánlatkérés az előnézetben", "A gyors űrlap és a másolható ajánlatkérés adatai a böngészőben maradnak. Az ötlépéses ajánlatkérő elküldéskor a munka adatait, a települést, az időzítést, a nevet, a telefonszámot és az e-mail-címet a szervernek adja át ellenőrzésre. Bekapcsolt levélküldésnél a szerver ezeket e-mailben továbbítja a vállalkozásnak az egyeztetéshez."],
  ["Vélemények és másolás", "Az értékelés piszkozat marad. A másolás gomb a készülék vágólapjára helyezi a megadott szöveget. A vágólapon a szöveg az oldal bezárása után is megmaradhat."],
  ["Telefonos és írásos megkeresések", "[A kezelt adatok köre, az adatkezelés célja, jogalapja és időtartama csatornánként. Az ajánlatkérések és a megrendelések kezelése.]"],
  ["Adatfeldolgozók és címzettek", "[Tárhely, levelezés és űrlapszolgáltató neve, elérhetősége, feladata, adattovábbítás részletei.]"],
  ["Naplózás és sütik", "[A végleges tárhely naplózása és a használt sütik, statisztikai vagy külső szolgáltatások felsorolása, célja és időtartama.]"],
  ["Kérelmek és panaszok", "[Az érintettek jogai, a kérelmek benyújtási módja, a kapcsolattartó, a felügyeleti hatóság elérhetősége és a jogorvoslat részletei.]"],
]

export default function PrivacyPage() {
  return <main className="inner" id="tartalom">
    <article className="wrap privacy">
      <Tag icon={ShieldCheck}>Tervezet · [hatálybalépés dátuma]</Tag>
      <h1>Adatkezelési tájékoztató</h1>
      <p>Ez a sablon előnézete. A szögletes zárójelben szereplő részeket a vállalkozás végleges adatkezelési tájékoztatójával kell kitölteni.</p>
      {topics.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    </article>
  </main>
}
