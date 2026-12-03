import { Navigation, Phone } from "lucide-react"
import { MAPS_URL, WHATSAPP_URL } from "@/lib/business"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

const buttonClass =
  "flex h-12 items-center justify-center gap-2 rounded-xl text-base font-semibold transition-[scale,filter] duration-100 ease-out active:scale-[0.96] active:brightness-95"

/**
 * Schwebende Kontaktleiste am Handy: Anrufen ist die Hauptaktion (Gold),
 * WhatsApp die zweite (Grün, sofort erkennbar), Route als kompakter Symbol-Knopf.
 */
export function MobileContactBar() {
  return (
    <nav
      aria-label="Schnellkontakt"
      data-track-position="Kontaktleiste Handy"
      className="touch-control md:hidden pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md gap-2 rounded-2xl bg-primary/95 p-2 shadow-[0_10px_30px_rgba(0,0,0,0.3)] ring-1 ring-white/10 backdrop-blur-md">
        <a href="tel:+49222262779" className={`${buttonClass} flex-1 bg-accent text-accent-foreground`}>
          <Phone className="h-5 w-5" />
          Anrufen
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonClass} flex-1 bg-[#25D366] text-[#073b1d]`}
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonClass} w-12 shrink-0 bg-primary-foreground/10 text-primary-foreground`}
        >
          <Navigation className="h-5 w-5" />
          <span className="sr-only">Route</span>
        </a>
      </div>
    </nav>
  )
}
