import Image from "next/image"
import Link from "next/link"
import { getService } from "@/lib/services"
import { ArrowRight, Drama, Gem, Ruler, Scissors, Shirt, Sparkles } from "lucide-react"
import { Reveal } from "@/components/reveal"

export const mainServices = [
  { href: "/leistungen/hosen-kuerzen", title: "Hosen kürzen", text: "Jede Länge nach Ihrem Wunsch", Icon: Ruler },
  { href: "/leistungen/reissverschluss-ersetzen", title: "Reißverschluss ersetzen", text: "Jacken, Hosen & Kleider", Icon: Shirt },
  { href: "/leistungen/leder-aenderungen", title: "Leder & Wildleder", text: "Reparieren & ändern", Icon: Scissors },
  { href: "/leistungen/brautkleid-aendern", title: "Brautkleid ändern", text: "Perfekt für Ihren großen Tag", Icon: Gem },
  { href: "/leistungen/textilreinigung", title: "Textil- & Teppichreinigung", text: "Einfach bei uns abgeben", Icon: Sparkles },
  { href: "/leistungen/karnevalskostueme", title: "Karnevalskostüme", text: "Ändern, reparieren & reinigen", Icon: Drama },
]

/** Die 6 Hauptleistungen als anklickbare Kacheln (Startseite und Leistungsübersicht) */
export function ServiceTiles({ tileBg = "bg-background" }: { tileBg?: string }) {
  return (
    <Reveal className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5" stagger={60}>
      {mainServices.map(({ href, title, text, Icon }) => {
        const photo = getService(href.split("/").pop() ?? "")?.photo
        if (photo) {
          return (
            <Link
              key={href}
              href={href}
              data-reveal-item
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl border border-border shadow-sm transition-[box-shadow,scale] duration-150 ease-out hover:shadow-md active:scale-[0.98]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 320px, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="relative p-4 md:p-5 text-white">
                <span className="block font-semibold leading-snug md:text-lg">{title}</span>
                <span className="mt-0.5 flex items-center justify-between gap-2 text-sm text-white/80">
                  {text}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </span>
              </span>
            </Link>
          )
        }
        return (
          <Link
            key={href}
            href={href}
            data-reveal-item
            className={`group flex flex-col rounded-xl border border-border ${tileBg} p-4 md:p-6 shadow-sm transition-[box-shadow,scale] duration-150 ease-out hover:shadow-md active:scale-[0.98]`}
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
        )
      })}
    </Reveal>
  )
}
