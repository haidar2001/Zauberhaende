"use client"

import { useEffect, useState, type ReactNode } from "react"
import { ROUTE_LINKS } from "@/lib/business"

/**
 * Route mit einem Klick: iPhone/iPad/Mac öffnen direkt Apple Karten (immer installiert),
 * alle anderen Geräte Google Maps (auf Android direkt in der App).
 */
export function RouteLink({ className, children }: { className?: string; children: ReactNode }) {
  const [href, setHref] = useState(ROUTE_LINKS.google)

  useEffect(() => {
    if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) setHref(ROUTE_LINKS.apple)
  }, [])

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
