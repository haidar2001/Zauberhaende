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

        <p data-track-position="FAQ" className="mt-8 text-center text-muted-foreground">
          Ihre Frage ist nicht dabei?{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Fragen Sie uns per WhatsApp
          </a>
        </p>
      </div>
    </section>
  )
}
