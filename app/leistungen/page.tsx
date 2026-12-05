import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactCta } from "@/components/contact-cta"
import { Phone } from "lucide-react"
import type { Metadata } from "next"
import { ServiceTiles } from "@/components/service-tiles"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { WHATSAPP_URL } from "@/lib/business"

export const metadata: Metadata = {
  title: "Leistungen – Änderungsschneiderei Alfter",
  alternates: { canonical: "/leistungen" },
  description:
    "Alle Leistungen der Zauberhände Änderungsschneiderei in Alfter bei Bonn & Bornheim: Hosen kürzen, Brautkleider ändern, Reparaturen, Leder und Reinigung. Ohne Termin.",
}

const moreServices = [
  {
    title: "Weitere Änderungen & Reparaturen",
    items: [
      "Bundweite ändern",
      "Rocklänge kürzen",
      "Ärmel kürzen",
      "Seitennähte enger machen",
      "Knöpfe annähen",
      "Futter reparieren",
      "Anzüge ändern",
      "Risse & Löcher reparieren",
      "Vintage-Stücke restaurieren",
      "Gardinen & Heimtextilien",
    ],
  },
  {
    title: "Reinigungsannahme",
    items: ["Anzüge", "Kleider", "Hemden & Blusen", "Hosen", "Leder & Wildleder", "Brautkleider", "Pelz", "Teppiche"],
  },
]

export default function LeistungenPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Zauberhände Änderungsschneiderei Services",
            description: "Komplettes Leistungsspektrum der Zauberhände Änderungsschneiderei in Alfter",
            itemListElement: [
              {
                "@type": "Service",
                name: "Hosenkürzen",
                description: "Professionelles Kürzen von Hosen aller Art mit perfekter Passform",
                provider: { "@id": "https://zh-alfter.de/#business" },
                areaServed: ["Alfter", "Bonn", "Bornheim", "Wesseling"],
                serviceType: "Änderungsschneiderei",
              },
              {
                "@type": "Service",
                name: "Textilreinigung",
                description: "Schonende und umweltfreundliche Reinigung aller Textilien",
                provider: { "@id": "https://zh-alfter.de/#business" },
                areaServed: ["Alfter", "Bonn", "Bornheim", "Wesseling"],
                serviceType: "Textilreinigung",
              },
              {
                "@type": "Service",
                name: "Brautkleid Anpassung",
                description: "Spezialisierte Anpassungen für Brautkleider und festliche Kleidung",
                provider: { "@id": "https://zh-alfter.de/#business" },
                areaServed: ["Alfter", "Bonn", "Bornheim", "Wesseling"],
                serviceType: "Spezialanpassung",
              },
              {
                "@type": "Service",
                name: "Express-Service",
                description: "Schnelle Bearbeitung für eilige Aufträge",
                provider: { "@id": "https://zh-alfter.de/#business" },
                areaServed: ["Alfter", "Bonn", "Bornheim", "Wesseling"],
                serviceType: "Express-Service",
              },
            ],
          }),
        }}
      />

      <Navigation />

      {/* Kopf: kurz, mit direktem Kontakt */}
      <section data-track-position="Leistungen oben" className="py-10 md:py-16 bg-secondary/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-light text-foreground mb-4 text-balance">Unsere Leistungen</h1>
          <p className="text-muted-foreground md:text-lg mb-6 text-pretty">
            Änderungen, Reparaturen und Reinigungsannahme in Alfter bei Bonn &amp; Bornheim – ohne Termin, für jedes
            Stück eine Lösung.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:justify-center">
            <a
              href="tel:+49222262779"
              className="touch-control inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-5 font-semibold text-accent-foreground transition-[scale] duration-100 ease-out active:scale-[0.97]"
            >
              <Phone className="h-5 w-5" />
              Anrufen
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-control inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Hauptleistungen als Kacheln */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-6 text-center">Unsere Hauptleistungen</h2>
          <ServiceTiles tileBg="bg-card" />
        </div>
      </section>

      {/* Weitere Leistungen kompakt als Stichworte */}
      <section className="pb-10 md:pb-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {moreServices.map((group) => (
            <div key={group.title}>
              <h2 className="text-xl md:text-2xl font-light text-foreground mb-3">{group.title}</h2>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="rounded-lg bg-secondary/30 p-4 text-sm text-muted-foreground">
            <strong className="text-foreground">Preise:</strong> je nach Aufwand und Material. Wir schauen uns Ihr Stück an
            und nennen Ihnen den Preis, bevor wir anfangen.
          </p>

          <div data-track-position="Leistungen Foto-Anfrage" className="rounded-xl border border-border bg-card p-5 md:p-6 flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p className="flex-1 text-foreground">
              <strong>Ihr Anliegen ist nicht dabei?</strong>{" "}
              <span className="text-muted-foreground">Schicken Sie uns ein Foto – wir sagen Ihnen, was möglich ist.</span>
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-control inline-flex h-12 w-full md:w-auto items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Foto per WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <ContactCta title="Haben Sie Fragen zu unseren Leistungen?" />

      <Footer />
    </div>
  )
}
