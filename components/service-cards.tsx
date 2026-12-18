import { ArrowUpRight, Bath, CookingPot, Droplets, Flame, Heater, Plus, WavesArrowUp, Wrench, X } from "lucide-react"
import { services } from "@/app/content"
import { ServiceCard } from "./service-card"
import { Tag } from "./ui"
import styles from "./service-cards.module.css"

const categories = {
  vizszereles: {
    icon: Droplets,
    text: "Csöpög a csap, folyik a WC-tartály, vagy víz áll a mosdó alatt?",
    jobs: ["Szivárgás helyének felderítése", "Csaptelep cseréje", "WC-tartály javítása", "Szifon és tömítés cseréje", "Elzárócsap javítása", "Bekötőcső cseréje"],
  },
  gazszereles: {
    icon: Flame,
    text: "Új kazánt szeretne, vagy máshová kerül a gáztűzhely a konyhában?",
    jobs: ["Kazáncsere felmérése", "Gáztűzhely bekötése", "Csatlakozások ellenőrzése", "Gázvezeték áthelyezése", "Készülékcsere", "Beüzemelés egyeztetése"],
  },
  futesszereles: {
    icon: Heater,
    text: "Hideg marad az egyik szoba, vagy szivárog a radiátorszelep?",
    jobs: ["Fűtési hiba felderítése", "Radiátor cseréje", "Szelep javítása", "Termosztátfej cseréje", "Fűtéscsövek áthelyezése", "Új fűtési kör kialakítása"],
  },
}

const cards = [
  ...services.map(({slug, title}) => ({title, path: slug, ...categories[slug]})),
  {
    title: "Fürdőszoba-felújítás", path: "vizszereles#furdoszoba", icon: Bath,
    text: "Zuhanyzóra cserélné a kádat, vagy új helyet keres a mosdónak?",
    jobs: ["Vízkiállások áthelyezése", "Zuhanylefolyó kialakítása", "Zuhanycsap felszerelése", "Mosdó bekötése", "WC-tartály cseréje"],
  },
  {
    title: "Konyhai vízszerelés", path: "vizszereles#konyha", icon: CookingPot,
    text: "Új konyhabútort tervez? A csöveknek és a szifonnak is el kell férniük a fiókok mögött.",
    jobs: ["Vízvezeték áthelyezése", "Lefolyó átalakítása", "Mosogató bekötése", "Konyhai csaptelep felszerelése", "Szifon cseréje"],
  },
  {
    title: "Padlófűtés", path: "futesszereles#padlofutes", icon: WavesArrowUp,
    text: "Építkezik vagy felújít? A fűtéscsövek helyét még a betonozás előtt egyeztessük.",
    jobs: ["Fűtendő felületek kijelölése", "Padlórétegek egyeztetése", "Osztó-gyűjtő helyének kijelölése", "Fűtéscsövek lefektetése", "Fűtési körök bekötése"],
  },
] as const

export function ServiceCards() {
  return <section className="wrap listing" id="szolgaltatasok">
    <div className="center">
      <Tag icon={Wrench}>Szolgáltatások</Tag>
      <h2>Szerelési munkák</h2>
    </div>
    <div className={styles.grid}>
      {cards.map(({title, path, icon: Icon, text, jobs}) =>
        <ServiceCard key={path} title={title} front={<>
          <span className={styles.symbol}><Icon size={30} aria-hidden="true" /></span>
          <h3>{title}</h3>
          <p>{text}</p>
          <span className={styles.action}>Mit vállalunk? <Plus size={18}/></span>
        </>}>
          <X className={styles.close} size={20} />
          <h3>{title}</h3>
          <ul>{jobs.map(job => <li key={job}>{job}</li>)}</ul>
          <a className={styles.action} href={"/szolgaltatasok/" + path} aria-label={title + " részletei"}>
            Részletek <ArrowUpRight size={18}/>
          </a>
        </ServiceCard>
      )}
    </div>
  </section>
}
