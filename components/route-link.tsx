"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { Check, Copy, MapPin, X } from "lucide-react"
import { ROUTE_LINKS } from "@/lib/business"

const optionClass =
  "flex h-14 w-full items-center gap-3 rounded-xl border border-border bg-background px-4 text-left font-medium text-foreground transition-[scale,background-color] duration-100 ease-out hover:bg-muted active:scale-[0.98]"

/**
 * Route-Knopf mit Kartenauswahl: Google Maps, Apple Karten (auf Apple-Geräten), Waze
 * und unter Android jede andere installierte Karten-App. Der Kunde entscheidet selbst.
 */
export function RouteLink({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [platform, setPlatform] = useState<"apple" | "android" | "other">("other")
  const [copied, setCopied] = useState(false)
  const [position, setPosition] = useState("Inhalt")
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const ua = navigator.userAgent
    if (/iPhone|iPad|iPod|Macintosh/.test(ua)) setPlatform("apple")
    else if (/Android/.test(ua)) setPlatform("android")
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  function openSheet() {
    const marked = buttonRef.current?.closest<HTMLElement>("[data-track-position]")
    setPosition(marked?.dataset.trackPosition ?? (buttonRef.current?.closest("footer") ? "Footer" : "Inhalt"))
    setCopied(false)
    setOpen(true)
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(ROUTE_LINKS.address)
      setCopied(true)
    } catch {
      /* Kopieren nicht erlaubt – Adresse steht ja sichtbar da */
    }
  }

  const external = { target: "_blank", rel: "noopener noreferrer", onClick: () => setOpen(false) }

  return (
    <>
      <button ref={buttonRef} type="button" onClick={openSheet} aria-haspopup="dialog" className={className}>
        {children}
      </button>
      {open &&
        createPortal(
          <div
            data-track-position={position}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center"
            onClick={() => setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Route planen"
              onClick={(e) => e.stopPropagation()}
              className="animate-in slide-in-from-bottom duration-200 ease-out w-full max-w-md rounded-t-2xl bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-2xl"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-foreground">Route planen</p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {ROUTE_LINKS.address}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Schließen"
                  className="-mr-2 -mt-1 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <a href={ROUTE_LINKS.google} {...external} className={optionClass}>
                  Google Maps
                </a>
                {platform === "apple" && (
                  <a href={ROUTE_LINKS.apple} {...external} className={optionClass}>
                    Apple Karten
                  </a>
                )}
                <a href={ROUTE_LINKS.waze} {...external} className={optionClass}>
                  Waze
                </a>
                {platform === "android" && (
                  <a href={ROUTE_LINKS.geo} onClick={() => setOpen(false)} className={optionClass}>
                    Andere Karten-App
                  </a>
                )}
                <button type="button" onClick={copyAddress} className={`${optionClass} text-muted-foreground`}>
                  {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Adresse kopiert" : "Adresse kopieren"}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
