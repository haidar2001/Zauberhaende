import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/reveal"
import type { ServiceFaq } from "@/lib/services"
import { WHATSAPP_URL } from "@/lib/business"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export function FaqSection({
  faqs,
  title = "Häufige Fragen",
  subtitle = "Die wichtigsten Antworten auf einen Blick",
}: {
  faqs: ServiceFaq[]
  title?: string
  subtitle?: string
}) {
  return (
    <section className="py-16 bg-secondary/20 overflow-x-clip">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4">{title}</h2>
          <p className="text-muted-foreground text-lg">{subtitle}</p>
        </div>

        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-6" stagger={60}>
          {faqs.map((faq) => (
            <Card
              key={faq.question}
              data-reveal-item
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </Reveal>

        <div data-track-position="FAQ" className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-lg text-foreground">
            <strong>Ihre Frage ist nicht dabei?</strong>{" "}
            <span className="text-muted-foreground">Schreiben Sie uns einfach.</span>
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-control inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97] sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Per WhatsApp fragen
          </a>
        </div>
      </div>
    </section>
  )
}
