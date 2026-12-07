import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Navigation as NavigationIcon } from "lucide-react"
import { OpenStatus } from "@/components/open-status"
import type { Metadata } from "next"
import { WHATSAPP_URL } from "@/lib/business"
import { RouteLink } from "@/components/route-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import Link from "next/link"

const title = "Kontakt & Öffnungszeiten – Schneiderei Alfter bei Bonn"
const description =
  "Zauberhände, Holzgasse 13a in Alfter, direkt an der Bonner Stadtgrenze. Tel. 02222 62779. Mo–Sa ab 10 Uhr, Mo/Di/Do/Fr bis 18 Uhr. Ohne Termin vorbeikommen."

export const metadata: Metadata = {
  title: { absolute: title },
  alternates: { canonical: "/kontakt" },
  description,
  openGraph: {
    title,
    description,
    url: "https://zh-alfter.de/kontakt",
    siteName: "Zauberhände",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
}

export default function KontaktPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              "@id": "https://zh-alfter.de/kontakt#webpage",
              url: "https://zh-alfter.de/kontakt",
              name: title,
              inLanguage: "de-DE",
              about: { "@id": "https://zh-alfter.de/#business" },
              mainEntity: { "@id": "https://zh-alfter.de/#business" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://zh-alfter.de" },
                { "@type": "ListItem", position: 2, name: "Kontakt", item: "https://zh-alfter.de/kontakt" },
              ],
            },
            {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Brauche ich einen Termin?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ein Termin ist nicht notwendig - Sie können jederzeit ohne vorherige Vereinbarung vorbeikommen.",
                },
              },
              {
                "@type": "Question",
                name: "Wie lange dauern Änderungen?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Die Bearbeitungszeit variiert je nach Art der Änderung. Gerne informieren wir Sie bei der Annahme über die voraussichtliche Dauer.",
                },
              },
              {
                "@type": "Question",
                name: "Kann ich auch Heimtextilien wie Gardinen oder Tischdecken ändern lassen?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ja, wir bearbeiten nicht nur Kleidung, sondern auch Heimtextilien wie Gardinen, Vorhänge, Tischdecken oder Bettwäsche. Sprechen Sie uns einfach mit Ihrem Anliegen an.",
                },
              },
              {
                "@type": "Question",
                name: "Bieten Sie auch Express-Service an?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ja, für besonders eilige Aufträge bieten wir einen Express-Service an. Je nach Aufwand können Änderungen sogar noch am selben Tag fertiggestellt werden. Sprechen Sie uns einfach darauf an.",
                },
              },
            ],
            },
          ]),
        }}
      />

      <Navigation />

      {/* Kopf: kurz und direkt */}
      <section className="pt-10 pb-6 md:pt-16 md:pb-10 bg-secondary/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl min-[390px]:text-4xl md:text-5xl font-light text-foreground mb-4 text-balance">
            Kontakt & Anfahrt – Änderungsschneiderei in Alfter bei Bonn
          </h1>
          <p className="text-muted-foreground md:text-lg text-pretty">
            WhatsApp, Telefon oder einfach vorbeikommen – ganz ohne Termin. Wählen Sie den Weg, der Ihnen am liebsten ist.
          </p>
        </div>
      </section>

      {/* Kontaktwege: WhatsApp hervorgehoben */}
      <section data-track-position="Kontaktwege" className="py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* WhatsApp */}
            <div className="flex flex-col rounded-2xl border-2 border-[#25D366] bg-card p-6 shadow-md">
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#073b1d]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-[#25D366]/15 px-3 py-1 text-sm font-semibold text-[#128c4a]">Am einfachsten</span>
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">WhatsApp</h2>
              <p className="text-muted-foreground mb-6">
                Foto von Ihrem Kleidungsstück schicken – wir sagen Ihnen, was möglich ist.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-control mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Foto per WhatsApp senden
              </a>
            </div>

            {/* Telefon */}
            <div className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-foreground">
                <Phone className="h-6 w-6" />
              </span>
              <h2 className="text-2xl font-semibold text-foreground mb-2">02222 62779</h2>
              <OpenStatus tone="plain" className="mb-6 self-start" />
              <a
                href="tel:+49222262779"
                className="touch-control mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-background px-5 font-semibold text-foreground transition-[scale,background-color] duration-100 ease-out hover:bg-muted active:scale-[0.97]"
              >
                <Phone className="h-5 w-5" />
                Jetzt anrufen
              </a>
            </div>

            {/* Vorbeikommen */}
            <div className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-foreground">
                <MapPin className="h-6 w-6" />
              </span>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Vorbeikommen</h2>
              <p className="text-muted-foreground mb-6">
                Holzgasse 13a, 53347 Alfter
                <br />
                Ohne Termin · Parkplätze vor der Tür
              </p>
              <RouteLink className="touch-control mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-background px-5 font-semibold text-foreground transition-[scale,background-color] duration-100 ease-out hover:bg-muted active:scale-[0.97]">
                <NavigationIcon className="h-5 w-5" />
                Route planen
              </RouteLink>
            </div>
          </div>

          {/* Öffnungszeiten und E-Mail kompakt */}
          <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                Öffnungszeiten
              </h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-muted-foreground">
                <dt>Mo, Di, Do, Fr</dt>
                <dd>10–13 &amp; 14–18 Uhr</dd>
                <dt>Mi &amp; Sa</dt>
                <dd>10–13 Uhr</dd>
                <dt>So</dt>
                <dd>geschlossen</dd>
              </dl>
              <p className="mt-3 text-sm text-muted-foreground">Ein Termin ist nicht notwendig.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                E-Mail
              </h2>
              <a
                href="mailto:zauberhaende.alfter@gmail.com"
                className="break-all font-medium text-foreground underline-offset-4 hover:underline"
              >
                zauberhaende.alfter@gmail.com
              </a>
              <p className="mt-2 text-sm text-muted-foreground">Für ausführliche Anfragen, gern mit mehreren Fotos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Anfahrt */}
      <section className="pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-center text-2xl">
                  <h2>Anfahrt aus Bonn, Bornheim & Umgebung</h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-8">
                  <p className="text-muted-foreground text-lg mb-4">
                    Unsere Änderungsschneiderei liegt in der Holzgasse 13a in <strong>Alfter</strong> – direkt an der
                    Stadtgrenze zu <strong>Bonn</strong>. Aus Duisdorf, Lengsdorf, Hardtberg oder Endenich sind Sie
                    schnell bei uns, mit öffentlichen Verkehrsmitteln aus Bonn in rund 14 Minuten.
                  </p>
                  <p className="text-muted-foreground">
                    Mit dem Auto parken Sie direkt vor dem Geschäft – ohne Parkplatzsuche in der Bonner Innenstadt. Ihre
                    Route planen Sie am einfachsten{" "}
                    <RouteLink className="text-accent font-medium hover:underline">mit Ihrer Karten-App</RouteLink>.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Link
                    href="/aenderungsschneiderei-bonn"
                    className="block text-center p-4 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors duration-200"
                  >
                    <h3 className="font-semibold text-accent mb-2">Bonn</h3>
                    <p className="text-sm text-muted-foreground">Rund 14 Minuten mit Bus und Bahn</p>
                  </Link>

                  <Link
                    href="/aenderungsschneiderei-alfter"
                    className="block text-center p-4 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors duration-200"
                  >
                    <h3 className="font-semibold text-accent mb-2">Alfter</h3>
                    <p className="text-sm text-muted-foreground">Unser Geschäft – zentral im Ort</p>
                  </Link>

                  <Link
                    href="/aenderungsschneiderei-bornheim"
                    className="block text-center p-4 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors duration-200"
                  >
                    <h3 className="font-semibold text-accent mb-2">Bornheim</h3>
                    <p className="text-sm text-muted-foreground">Etwa 10 Minuten, gute Busverbindung</p>
                  </Link>

                  <Link
                    href="/aenderungsschneiderei-wesseling"
                    className="block text-center p-4 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors duration-200"
                  >
                    <h3 className="font-semibold text-accent mb-2">Wesseling</h3>
                    <p className="text-sm text-muted-foreground">Etwa 20 Minuten mit dem Auto</p>
                  </Link>
                </div>

              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-secondary/20 overflow-x-clip">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4">
              Häufige Fragen
            </h2>
            <p className="text-muted-foreground text-lg">
              Die wichtigsten Antworten auf einen Blick
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Brauche ich einen Termin?</h3>
                <p className="text-sm text-muted-foreground">
                  Ein Termin ist nicht notwendig - Sie können jederzeit ohne vorherige Vereinbarung vorbeikommen.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Wie lange dauern Änderungen?</h3>
                <p className="text-sm text-muted-foreground">
                  Die Bearbeitungszeit variiert je nach Art der Änderung. Gerne informieren wir Sie bei der Annahme über
                  die voraussichtliche Dauer.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Kann ich auch Heimtextilien wie Gardinen oder Tischdecken ändern lassen?</h3>
                <p className="text-sm text-muted-foreground">
                Ja, wir bearbeiten nicht nur Kleidung, sondern auch Heimtextilien wie Gardinen, Vorhänge, Tischdecken oder Bettwäsche. Sprechen Sie uns einfach mit Ihrem Anliegen an.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Bieten Sie auch Express-Service an?</h3>
                <p className="text-sm text-muted-foreground">
Ja, für besonders eilige Aufträge bieten wir einen Express-Service an. Je nach Aufwand können Änderungen sogar noch am selben Tag fertiggestellt werden. Sprechen Sie uns einfach darauf an.                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
