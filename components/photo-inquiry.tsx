import { Mail } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/business"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

/** Foto-Anfrage: Kunden schicken ein Bild und bekommen eine Einschätzung, ob und wie es geht */
export function PhotoInquiry({
  title = "Unsicher, ob sich das ändern oder reparieren lässt?",
  text = "Schicken Sie uns einfach ein Foto per WhatsApp und schreiben Sie kurz dazu, was gemacht werden soll. Wir melden uns mit einer ersten Einschätzung – und Sie wissen, woran Sie sind, bevor Sie vorbeikommen.",
}: {
  title?: string
  text?: string
}) {
  return (
    <section data-track-position="Foto-Anfrage" className="py-14 bg-card">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-background p-8 text-center shadow-sm md:flex-row md:p-10 md:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1da851]">
            <WhatsAppIcon className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <h2 className="mb-2 text-2xl font-light text-foreground text-balance md:text-3xl">{title}</h2>
            <p className="text-muted-foreground">{text}</p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-2 md:w-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-control inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 font-semibold text-[#073b1d] transition-[scale,background-color] duration-100 ease-out hover:bg-[#20bd5a] active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Foto per WhatsApp senden
            </a>
            <a
              href="mailto:zauberhaende.alfter@gmail.com?subject=Foto-Anfrage%20%C3%BCber%20die%20Website"
              className="inline-flex items-center justify-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
              <Mail className="h-4 w-4" />
              oder per E-Mail
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
