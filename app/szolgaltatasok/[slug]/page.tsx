import { notFound } from "next/navigation"
import { company, services } from "@/app/content"
import { details } from "@/app/service-details"
import { Benefits, Contact, FinalCTA, InnerPage, Intro, Questions } from "@/components/sections"
import { Pricing, Testimonials, WorkGallery } from "@/components/home-sections"
import { ServiceForm } from "@/components/quote"
import { Call } from "@/components/call"
import { ButtonContent, Tag } from "@/components/ui"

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
  return {title: service.title, description: service.lead}
}

export default async function ServicePage({params}: Props) {
  const service = getService((await params).slug)
  const gas = service.slug === "gazszereles"
  return <InnerPage service={service.title}>
    <Intro tag="Szolgáltatások" title={service.title} text={service.lead} image={service.photo} action="Ajánlatot kérek" />
    <section className="wrap urgent dark" id="sos">
      <div>
        <Tag>SOS · {service.title}</Tag>
        <h2>{service.urgent}</h2>
        <p>{service.hint}</p>
        {gas ? <a className="button light" href="https://www.mvmnext.hu/foldgaz/Egyetemes-Szolgaltatas/Ugyintezes/ugyfelkapcsolat/gazszivargas-bejelentes">
          <ButtonContent>Hibabejelentők az MVM-nél</ButtonContent>
        </a> : <Call light />}
      </div>
      <ServiceForm gas={gas} />
    </section>
    <section className="wrap breakdown" id="leiras">
      <div>
        <Tag>{service.title}</Tag>
        <h2>{service.heading}</h2>
        {gas && <p>Gázszerelői adatok · {company.gasLicense}</p>}
      </div>
      <div>
        {service.body.map(([heading, paragraph, id]) =>
          <article key={heading} id={id}><h3>{heading}</h3><p>{paragraph}</p></article>
        )}
      </div>
    </section>
    <Benefits />
    <Pricing service={service.title} />
    <Questions items={service.faq} title={service.title + " előtt"} />
    <Testimonials service={service.title} />
    <Contact />
    <WorkGallery examples={service.examples} />
    <FinalCTA />
  </InnerPage>
}
