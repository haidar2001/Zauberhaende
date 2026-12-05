import type React from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, ArrowRight, CheckCircle, MapPin, Car, Train, Scissors, Shirt, Leaf, Ruler, Gem, Sparkles, Drama, Navigation as NavigationIcon, Phone } from "lucide-react"
import { RouteLink } from "@/components/route-link"
import Link from "next/link"
import type { Metadata } from "next"
import { ProgressiveHeroMedia } from "@/components/progressive-hero-media"
import { FaqSection } from "@/components/faq-section"
import { ReviewsSection } from "@/components/reviews-section"
import { BeforeAfterMarquee } from "@/components/before-after-marquee"
import { getReviews } from "@/lib/reviews"
import { Reveal } from "@/components/reveal"
import { OpenStatus } from "@/components/open-status"
import { ContactCta } from "@/components/contact-cta"
import { PhotoInquiry } from "@/components/photo-inquiry"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { WHATSAPP_URL } from "@/lib/business"
import { appointmentFaq, expressFaq, priceFaq } from "@/lib/services"

const title = "Änderungsschneiderei in Alfter bei Bonn & Bornheim"
const description =
  "Ihre Änderungsschneiderei in Alfter bei Bonn & Bornheim: Hosen kürzen, Kleider ändern, Reparaturen, Reinigungsannahme – ohne Termin, Express möglich."


const homeFaqs = [
  appointmentFaq,
  priceFaq,
  expressFaq,
  {
    question: "Ändern Sie auch Gardinen und Heimtextilien?",
    answer:
      "Ja, wir bearbeiten nicht nur Kleidung, sondern auch Heimtextilien wie Gardinen, Vorhänge, Tischdecken oder Bettwäsche. Sprechen Sie uns einfach mit Ihrem Anliegen an.",
  },
  {
    question: "Reinigen Sie die Kleidung selbst?",
    answer:
      "Nein, wir sind eine Reinigungsannahme: Wir nehmen Ihre Kleidung an und geben sie an unsere Partner-Fachreinigung weiter. Abgabe und Abholung erfolgen bei uns im Geschäft.",
  },
  {
    question: "Wie weit ist es aus Bonn und Bornheim?",
    answer:
      "Aus Bonn sind Sie mit öffentlichen Verkehrsmitteln in rund 14 Minuten bei uns, aus Bornheim in etwa 10 Minuten. Mit dem Auto parken Sie direkt vor dem Geschäft in der Holzgasse 13a.",
  },
]

export const metadata: Metadata = {
  title: { absolute: title },
  alternates: { canonical: "/" },
  description,
  openGraph: {
    title: `${title} | Zauberhände`,
    description,
    url: "https://zh-alfter.de",
    siteName: "Zauberhände",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: `${title} | Zauberhände`, description, images: ["/og-image.jpg"] },
}

const homeServices = [
  { href: "/leistungen/hosen-kuerzen", title: "Hosen kürzen", text: "Jede Länge nach Ihrem Wunsch", Icon: Ruler },
  { href: "/leistungen/reissverschluss-ersetzen", title: "Reißverschluss ersetzen", text: "Jacken, Hosen & Kleider", Icon: Shirt },
  { href: "/leistungen/leder-aenderungen", title: "Leder & Wildleder", text: "Reparieren & ändern", Icon: Scissors },
  { href: "/leistungen/brautkleid-aendern", title: "Brautkleid ändern", text: "Perfekt für Ihren großen Tag", Icon: Gem },
  { href: "/leistungen/textilreinigung", title: "Textil- & Teppichreinigung", text: "Einfach bei uns abgeben", Icon: Sparkles },
  { href: "/leistungen/karnevalskostueme", title: "Karnevalskostüme", text: "Ändern, reparieren & reinigen", Icon: Drama },
]

const steps = [
  {
    title: "Vorbeikommen",
    text: "Ohne Termin in unser Geschäft in Alfter. Wir beraten Sie, stecken direkt ab und nennen den Preis vorab.",
  },
  {
    title: "Wir ändern & reparieren",
    text: "Sorgfältig und präzise in unserer Werkstatt – auf Wunsch auch als Express.",
  },
  {
    title: "Abholen",
    text: "Zum vereinbarten Termin bei uns im Geschäft – Express oft schon am selben Tag.",
  },
]

const reasons = [
  { title: "Für jedes Stück eine Lösung", text: "Von der Hose bis zur Lederjacke – wir finden einen Weg.", Icon: Scissors },
  { title: "Schnell & zuverlässig", text: "Kurze Wartezeiten, Express für eilige Aufträge.", Icon: Clock },
  { title: "Nachhaltig reparieren", text: "Lieblingsstücke länger tragen statt neu kaufen.", Icon: Leaf },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      <Navigation />

      <section data-track-position="Startseite oben" className="relative min-h-[calc(100svh-4rem)] w-full overflow-hidden bg-black">
        <ProgressiveHeroMedia />

        {/* Gradient Overlay - Dark on left (desktop) or bottom (mobile), fading to transparent */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent lg:bg-gradient-to-r lg:from-black/85 lg:via-black/40 lg:to-transparent" />

        {/* Text Content - Left side on desktop, bottom on mobile */}
        <div className="relative z-10 min-h-[calc(100svh-4rem)] flex items-end lg:items-center pb-40 lg:pb-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl lg:max-w-2xl">
              <header>
                <div className="hero-in mb-5">
                  <OpenStatus />
                </div>
                <h1 style={{ "--hero-delay": "80ms" } as React.CSSProperties} className="hero-in text-3xl min-[390px]:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 text-balance">
                  <span className="text-[#c89b3c] font-semibold">Zauberhände</span>{" "}
                  <br />
                  Änderungsschneiderei in Alfter bei Bonn & Bornheim
                </h1>
                <ul style={{ "--hero-delay": "150ms" } as React.CSSProperties} className="hero-in flex flex-wrap gap-x-5 gap-y-2 text-white/90 text-sm sm:text-base">
                  {["Ohne Termin", "Parkplätze vor der Tür", "Für jedes Stück eine Lösung"].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-[#c89b3c]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </header>
              <div style={{ "--hero-delay": "220ms" } as React.CSSProperties} className="hero-in flex flex-col sm:flex-row gap-4 mt-8">
                {/* Am Handy übernimmt die feste Kontaktleiste das Anrufen */}
                <Button asChild size="lg" className="hidden md:flex text-base px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <a href="tel:+49222262779" className="items-center">
                    Jetzt anrufen
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" className="text-base px-8 bg-[#25D366] hover:bg-[#20bd5a] text-[#073b1d] font-semibold">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="items-center">
                    <WhatsAppIcon className="mr-1 h-5 w-5" />
                    Foto per WhatsApp senden
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base px-8 border-white text-white hover:bg-white hover:text-primary bg-transparent"
                  asChild
                >
                  <Link href="/leistungen">Unsere Leistungen</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-track-position="Leistungen Startseite" className="py-14 md:py-16 bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-3">
              Unsere Leistungen in <span className="text-accent font-semibold">Alfter</span>
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Für Kunden aus Alfter, Bonn &amp; Bornheim – ohne Termin, für jedes Stück eine Lösung.
            </p>
          </header>

          <Reveal className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5" stagger={60}>
            {homeServices.map(({ href, title, text, Icon }) => (
              <Link
                key={href}
                href={href}
                data-reveal-item
                className="group flex flex-col rounded-xl border border-border bg-background p-4 md:p-6 shadow-sm transition-[box-shadow,scale] duration-150 ease-out hover:shadow-md active:scale-[0.98]"
              >
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent md:h-12 md:w-12">
                  <Icon className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <h3 className="font-semibold leading-snug text-foreground md:text-lg">{title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{text}</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  Mehr
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </Reveal>

          <div className="mt-8 rounded-xl bg-background border border-border p-5 md:p-6 flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p className="flex-1 text-foreground">
              <strong>Ihr Anliegen ist nicht dabei?</strong>{" "}
              <span className="text-muted-foreground">Schicken Sie uns ein Foto – wir sagen Ihnen, was möglich ist.</span>
            </p>
            <div className="flex w-full md:w-auto flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-control inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Foto per WhatsApp
              </a>
              <Link
                href="/leistungen"
                className="inline-flex h-12 items-center justify-center gap-1 rounded-md border border-border px-5 font-medium text-foreground hover:bg-muted"
              >
                Alle Leistungen
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BeforeAfterMarquee />

      <PhotoInquiry />

      <section data-track-position="So einfach geht's" className="py-14 md:py-20 bg-accent/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-3">
              So einfach geht&apos;s bei <span className="text-accent font-semibold">Zauberhände</span>
            </h2>
            <p className="text-muted-foreground md:text-lg">In drei Schritten zur passenden Kleidung – ganz ohne Termin.</p>
          </header>

          <Reveal className="steps-reveal grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8" stagger={140}>
            {steps.map((step, i) => (
              <article
                key={step.title}
                data-reveal-item
                className="relative flex items-start gap-4 rounded-xl bg-background p-4 shadow-sm md:flex-col md:items-center md:p-8 md:text-center"
              >
                <span className="step-number flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-white md:h-16 md:w-16 md:text-3xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground md:mb-2 md:text-xl">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{step.text}</p>
                </div>
                {i < steps.length - 1 && (
                  <div aria-hidden="true" className="step-arrow hidden md:block absolute top-1/2 -right-6 z-10">
                    <ArrowRight className="h-8 w-8 text-accent" />
                  </div>
                )}
              </article>
            ))}
          </Reveal>
          <div className="mt-8 text-center">
            <RouteLink className="touch-control inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-[scale,background-color] duration-100 ease-out hover:bg-primary/90 active:scale-[0.97] sm:w-auto">
              <NavigationIcon className="h-5 w-5" />
              Jetzt vorbeikommen – Route planen
            </RouteLink>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-8 text-center">
            Warum <span className="text-accent font-semibold">Zauberhände</span>?
          </h2>
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6" stagger={80}>
            {reasons.map(({ title, text, Icon }) => (
              <article key={title} data-reveal-item className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 md:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <ReviewsSection reviews={getReviews()} tone="card" />

      <div data-track-position="Nach Bewertungen" className="bg-card pb-14 -mt-4 px-4">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <p className="text-lg text-foreground">
            <strong>Überzeugt?</strong> Rufen Sie an oder schicken Sie uns ein Foto.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="tel:+49222262779"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-6 font-semibold text-accent-foreground transition-[scale] duration-100 ease-out active:scale-[0.97]"
            >
              <Phone className="h-5 w-5" />
              02222 62779
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Foto per WhatsApp
            </a>
          </div>
        </div>
      </div>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4">
              Ihre Schneiderei in Alfter - Gut erreichbar aus Bonn & Bornheim
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Unsere Änderungsschneiderei in <strong className="text-accent">Alfter</strong> ist zentral gelegen und
              damit der ideale Anlaufpunkt für Kund*innen aus <strong className="text-accent">Bonn</strong>,{" "}
              <strong className="text-accent">Bornheim</strong> und der gesamten Region – besonders schnell aus{" "}
              <Link href="/aenderungsschneiderei-bonn" className="text-accent font-semibold hover:underline">
                Bonn-Duisdorf und Hardtberg
              </Link>
              .
            </p>
            <p className="text-muted-foreground text-lg mt-4">
              Ob mit <strong className="text-accent">Bus, Bahn oder Auto</strong> – von Bonn aus erreichen Sie uns in
              nur 14 Minuten, von Bornheim in etwa 10 Minuten. Perfekt für alle, die eine professionelle Schneiderei in
              Bonn- und Bornheim-Nähe suchen.
            </p>
          </div>

          <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            <Card data-reveal-item className="group hover:shadow-lg transition-shadow duration-300 bg-background border-border">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <p className="text-lg font-semibold text-accent mb-2">
                  <Link href="/aenderungsschneiderei-alfter" className="hover:underline">
                    Alfter
                  </Link>
                </p>
                <p className="text-sm text-muted-foreground">
                  Unser Hauptstandort - mitten im
                  <br />
                  Zentrum
                </p>
              </CardContent>
            </Card>

            <Card data-reveal-item className="group hover:shadow-lg transition-shadow duration-300 bg-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                  <Train className="h-6 w-6 text-accent" />
                </div>
                <p className="text-lg font-semibold text-accent mb-2">
                  <Link href="/aenderungsschneiderei-bonn" className="hover:underline">
                    Bonn
                  </Link>
                </p>
                <p className="text-sm text-muted-foreground">
                  Duisdorf &amp; Hardtberg direkt nebenan,
                  <br />
                  Innenstadt ca. 14 Min. mit Bus &amp; Bahn
                </p>
              </CardContent>
            </Card>

            <Card data-reveal-item className="group hover:shadow-lg transition-shadow duration-300 bg-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                  <Car className="h-6 w-6 text-accent" />
                </div>
                <p className="text-lg font-semibold text-accent mb-2">
                  <Link href="/aenderungsschneiderei-bornheim" className="hover:underline">
                    Bornheim
                  </Link>
                </p>
                <p className="text-sm text-muted-foreground">
                  Etwa 10 Minuten Fahrtzeit - gute
                  <br />
                  Busverbindung
                </p>
              </CardContent>
            </Card>

            <Card data-reveal-item className="group hover:shadow-lg transition-shadow duration-300 bg-background border-border">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Car className="h-6 w-6 text-accent" />
                </div>
                <p className="text-lg font-semibold text-accent mb-2">
                  <Link href="/aenderungsschneiderei-wesseling" className="hover:underline">
                    Wesseling
                  </Link>
                </p>
                <p className="text-sm text-muted-foreground">Nur 20 Minuten mit dem Auto</p>
              </CardContent>
            </Card>
          </Reveal>

          <div className="text-center">
            <RouteLink
              className={buttonVariants({
                size: "lg",
                className: "text-base px-8 bg-primary hover:bg-primary/90 text-primary-foreground",
              })}
            >
              <NavigationIcon className="h-4 w-4" />
              Route planen
            </RouteLink>
          </div>
        </div>
      </section>

      <FaqSection faqs={homeFaqs} />

      <ContactCta />

      <Footer />
    </div>
  )
}
