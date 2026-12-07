import { ChevronDown } from "lucide-react"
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
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4">{title}</h2>
          <p className="text-muted-foreground text-lg">{subtitle}</p>
        </div>

        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {faqs.map((faq, i) => (
            <details key={faq.question} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 md:p-5 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 md:px-5 md:pb-5 -mt-1 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>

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
