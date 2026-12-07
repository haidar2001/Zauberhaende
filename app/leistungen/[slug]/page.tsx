import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactCta } from "@/components/contact-cta"
import { OpenStatus } from "@/components/open-status"
import { RouteLink } from "@/components/route-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { ArrowLeft, ArrowRight, CheckCircle, Clock, MapPin, Navigation as NavigationIcon, Phone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { defaultSteps, getService, services } from "@/lib/services"
import { WHATSAPP_URL } from "@/lib/business"
import { FaqSection } from "@/components/faq-section"
import { ReviewsSection } from "@/components/reviews-section"
import { getReviews } from "@/lib/reviews"

const baseUrl = "https://zh-alfter.de"

const whatsappButton =
  "touch-control inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
const callButton =
  "touch-control inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-5 font-semibold text-accent-foreground transition-[scale] duration-100 ease-out active:scale-[0.97]"

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug)
  if (!service) return {}

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/leistungen/${service.slug}` },
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug)
  if (!service) notFound()

  const url = `${baseUrl}/leistungen/${service.slug}`
  const index = services.findIndex((s) => s.slug === service.slug)
  const prev = services[(index - 1 + services.length) % services.length]
  const next = services[(index + 1) % services.length]
  const steps = service.steps ?? defaultSteps

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: service.name,
              description: service.description,
              url,
              provider: { "@id": `${baseUrl}/#business` },
              areaServed: ["Alfter", "Bonn", "Bornheim", "Wesseling"],
              ...(service.images && { image: service.images.map((image) => `${baseUrl}${image.src}`) }),
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: service.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: baseUrl },
                { "@type": "ListItem", position: 2, name: "Leistungen", item: `${baseUrl}/leistungen` },
                { "@type": "ListItem", position: 3, name: service.name, item: url },
              ],
            },
          ]),
        }}
      />

      <Navigation />

      <main>
        {/* 1. Kopf: Überschrift, Kurztext und sofort Kontakt */}
        <section
          data-track-position="Leistung oben"
          className="relative overflow-hidden bg-primary text-primary-foreground py-10 md:py-16"
        >
          {service.photo && (
            <>
              <Image src={service.photo.src} alt={service.photo.alt} fill priority sizes="100vw" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
            </>
          )}
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Brotkrumen" className="text-sm text-primary-foreground/70 mb-5">
              <Link href="/" className="hover:text-primary-foreground">
                Startseite
              </Link>
              {" / "}
              <Link href="/leistungen" className="hover:text-primary-foreground">
                Leistungen
              </Link>
              {" / "}
              <span className="text-primary-foreground">{service.name}</span>
            </nav>
            <div className="mb-4">
              <OpenStatus tone="light" />
            </div>
            <h1 className="text-3xl min-[390px]:text-4xl md:text-5xl font-light mb-4 text-balance">{service.h1}</h1>
            <p className="text-primary-foreground/85 md:text-lg mb-6 text-pretty">{service.intro}</p>
            <div className="grid grid-cols-1 gap-3 sm:flex">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={whatsappButton}>
                <WhatsAppIcon className="h-5 w-5" />
                Foto per WhatsApp senden
              </a>
              <a href="tel:+49222262779" className={callButton}>
                <Phone className="h-5 w-5" />
                02222 62779 anrufen
              </a>
            </div>
          </div>
        </section>

        {/* 2. Das gehört dazu */}
        <section className="py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-light text-foreground mb-5">Das gehört dazu</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {service.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 rounded-lg border border-border bg-card p-3 text-foreground">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  {detail}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              <strong className="text-foreground">Preis:</strong> je nach Aufwand und Material – wir nennen ihn Ihnen vor Ort,
              bevor wir anfangen.
            </p>
          </div>
        </section>

        {/* 3. So gehen wir vor */}
        <section className="py-10 md:py-14 bg-accent/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-light text-foreground mb-5">So gehen wir vor</h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {steps.map((step, i) => (
                <li key={step.heading} className="flex items-start gap-4 rounded-xl bg-background p-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.heading}</h3>
                    <p className="text-sm text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Ratgeber */}
        <section className="py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {service.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl md:text-3xl font-light text-foreground mb-3">{section.heading}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.text}</p>
              </div>
            ))}
            {service.images?.map((image) => (
              <figure key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1920}
                  height={1440}
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="w-full h-auto rounded-lg border border-border"
                />
                <figcaption className="text-sm text-muted-foreground mt-2">{image.caption}</figcaption>
              </figure>
            ))}
            <div data-track-position="Leistung Ratgeber" className="flex flex-col gap-3 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={whatsappButton}>
                <WhatsAppIcon className="h-5 w-5" />
                Foto per WhatsApp senden
              </a>
              <Link
                href="/galerie"
                className="inline-flex h-12 items-center justify-center gap-1 rounded-md border border-border px-5 font-medium text-foreground hover:bg-muted"
              >
                Vorher/Nachher-Bilder ansehen
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Ihr Weg zu uns */}
        <section data-track-position="Leistung Anfahrt" className="py-10 md:py-14 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-light mb-3">Ihr Weg zu uns</h2>
              <p className="text-primary-foreground/85 mb-5">
                Ohne Termin – direkt an der Bonner Stadtgrenze in Alfter, mit Parkplätzen vor der Tür. Aus Bonn-Duisdorf,
                Hardtberg und Bornheim sind Sie schnell bei uns.
              </p>
              <RouteLink className="touch-control inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary-foreground px-6 font-semibold text-primary transition-[scale] duration-100 ease-out active:scale-[0.97] sm:w-auto">
                <NavigationIcon className="h-5 w-5" />
                Route planen
              </RouteLink>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-5 space-y-3 text-sm">
              <p className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#d4a94a]" />
                <span>
                  Zauberhände Änderungsschneiderei
                  <br />
                  Holzgasse 13a, 53347 Alfter
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#d4a94a]" />
                <span>
                  Mo, Di, Do, Fr: 10–13 &amp; 14–18 Uhr
                  <br />
                  Mi &amp; Sa: 10–13 Uhr · So geschlossen
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#d4a94a]" />
                <a href="tel:+49222262779" className="underline-offset-4 hover:underline">
                  02222 62779
                </a>
              </p>
            </div>
          </div>
        </section>

        <ReviewsSection reviews={getReviews(service.slug)} />

        <FaqSection faqs={service.faqs} subtitle={`Die wichtigsten Antworten rund um „${service.name}“`} />

        {/* 6. Vorherige / nächste Leistung */}
        <nav aria-label="Weitere Leistungen" className="py-10 bg-secondary/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-3">
            <Link
              href={`/leistungen/${prev.slug}`}
              className="flex flex-col rounded-xl border border-border bg-card p-4 transition-[scale] duration-150 active:scale-[0.98]"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" />
                Vorherige Leistung
              </span>
              <span className="mt-1 font-semibold text-foreground">{prev.name}</span>
            </Link>
            <Link
              href={`/leistungen/${next.slug}`}
              className="flex flex-col items-end text-right rounded-xl border border-border bg-card p-4 transition-[scale] duration-150 active:scale-[0.98]"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                Nächste Leistung
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 font-semibold text-foreground">{next.name}</span>
            </Link>
          </div>
        </nav>

        <ContactCta title={`Fragen zu „${service.name}“? Wir helfen gern`} />
      </main>

      <Footer />
    </div>
  )
}
