import { BadgeCheck, CalendarCheck, ClipboardList, PhoneCall, Ruler, Wrench } from "lucide-react"
import { TickerControl } from "./ticker-control"
import styles from "./benefits-ticker.module.css"

const benefits = [
  { icon: ClipboardList, label: "Tételes árajánlat" },
  { icon: BadgeCheck, label: "Előre egyeztetett ár" },
  { icon: CalendarCheck, label: "Időpont-egyeztetés" },
  { icon: Ruler, label: "Helyszíni felmérés" },
  { icon: Wrench, label: "Segítünk alkatrészt választani" },
  { icon: PhoneCall, label: "Telefonos hibabejelentés" },
]

export function BenefitsTicker() {
  return <section id="elonyok" className={`wrap ${styles.strip}`} aria-label="Miért válasszon minket?">
    <p>Mielőtt munkához látunk, elmondjuk, mit kell javítani és mennyibe kerül a szerelés.</p>
    <div className={styles.ticker}>
      <div className={styles.window}>
        <div className={styles.track}>
          {[false, true].map(copy => <ul key={String(copy)} aria-hidden={copy}>
            {benefits.map(({ icon: Icon, label }) => <li key={label}>
              <span><Icon size={20} aria-hidden="true" /></span>
              {label}
            </li>)}
          </ul>)}
        </div>
      </div>
      <TickerControl label="Előnyök" className={styles.control} />
    </div>
  </section>
}
