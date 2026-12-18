import { canonical } from "@/app/seo"
import { Droplets, Flame, Heater, PhoneCall } from "lucide-react"
import { notFound } from "next/navigation"
import { company, services } from "@/app/content"
import { details } from "@/app/service-details"
import { Benefits, Contact, FinalCTA, InnerPage, Intro, Questions } from "@/components/sections"
import { Pricing, Testimonials, WorkGallery } from "@/components/home-sections"
import { ServiceForm } from "@/components/quote"
import { Call } from "@/components/call"
import { ButtonContent, Tag } from "@/components/ui"

const icons = {vizszereles: Droplets, gazszereles: Flame, futesszereles: Heater}

type Props = {params: Promise<{slug:string}>}

export function generateStaticParams() {
  return services.map(({slug}) => ({slug}))
}

function getService(slug:string) {
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()
  return {...service, ...details[slug]}
}

export async function generateMetadata({params}: Props) {
  const service = getService((await params).slug)
  return {alternates: canonical(`/szolgaltatasok/${service.slug}`), title: service.title, description: service.lead}
}

export default async function ServicePage({params}: Props) {
  const service = getService((await params).slug)
  const gas = service.slug === "gazszereles"
  const emergency = (
    <aside className="urgent dark" id="sos">
      <Tag icon={PhoneCall}>SOS · {service.title}</Tag>
      <h2>{service.urgent}</h2>
      <p>{service.hint}</p>
      {gas ? <a className="button light" href="https://www.mvmnext.hu/foldgaz/Egyetemes-Szolgaltatas/Ugyintezes/ugyfelkapcsolat/gazszivargas-bejelentes">
        <ButtonContent>Hibabejelentők az MVM-nél</ButtonContent>
      </a> : <Call light />}
    </aside>
  )
  return <InnerPage service={service.title}>
    <Intro tag="Szolgáltatások" title={service.title} text={service.lead} image={service.photo} action="Ajánlatot kérek" />
    <section className="wrap service-details" id="leiras" aria-labelledby="service-heading">
      <div className="service-copy">
        {gas && emergency}
        <Tag icon={icons[service.slug]}>{service.title}</Tag>
        <h2 id="service-heading">{service.heading}</h2>
        {gas && <p>Gázszerelői adatok · {company.gasLicense}</p>}
        {service.body.map(([heading, paragraph, id]) =>
          <article key={heading} id={id}><h3>{heading}</h3><p>{paragraph}</p></article>
        )}
        {!gas && emergency}
      </div>
      <ServiceForm gas={gas} />
    </section>
    <Benefits />
    <Pricing service={service.title} hideTag />
    <Questions items={service.faq} title={service.title + " előtt"} />
    <Testimonials service={service.title} />
    <Contact />
    <WorkGallery examples={service.examples} />
    <FinalCTA />
  </InnerPage>
}
