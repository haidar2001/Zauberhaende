"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { CLOSED_DAYS } from "@/lib/business"

// Öffnungszeiten in Minuten ab Mitternacht (0 = Sonntag … 6 = Samstag)
const HOURS: Record<number, [number, number][]> = {
  0: [],
  1: [[600, 780], [840, 1080]],
  2: [[600, 780], [840, 1080]],
  3: [[600, 780]],
  4: [[600, 780], [840, 1080]],
  5: [[600, 780], [840, 1080]],
  6: [[600, 780]],
}
const DAY_NAMES = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"]
const DAY_SHORT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"]

// Datum in Berlin als JJJJ-MM-TT, "offset" Tage ab jetzt
function berlinDate(offset = 0) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(
    new Date(Date.now() + offset * 86_400_000),
  )
}

const isClosed = (offset: number) => berlinDate(offset) in CLOSED_DAYS

// "18" statt "18:00" – kurz genug, damit die Anzeige auch am kleinen Handy einzeilig bleibt
const fmt = (m: number) => (m % 60 === 0 ? String(m / 60) : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`)

function berlinNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ""
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"))
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) }
}

// Nächster regulär geöffneter Tag ab morgen, Feiertage werden übersprungen
function nextOpening(day: number) {
  for (let i = 1; i <= 14; i++) {
    const d = (day + i) % 7
    if (HOURS[d].length && !isClosed(i)) return { i, d, opens: HOURS[d][0][0] }
  }
  return null
}

export function getOpenStatus({ day, minutes } = berlinNow()) {
  const next = nextOpening(day)

  // Heute Feiertag: geschlossen, nächste Öffnung nennen
  if (isClosed(0)) {
    const label = CLOSED_DAYS[berlinDate(0)]
    return {
      open: false,
      text: next
        ? `Heute geschlossen (${label}) · ${next.i === 1 ? "morgen" : DAY_SHORT[next.d]} ab ${fmt(next.opens)} Uhr`
        : `Heute geschlossen (${label})`,
    }
  }

  const today = HOURS[day]
  const idx = today.findIndex(([o, c]) => minutes >= o && minutes < c)

  if (idx !== -1) {
    const closesToday = today[today.length - 1][1]
    const next = today[idx + 1]
    // Vormittags an Tagen mit Nachmittagsöffnung: Mittagspause dazusagen,
    // sonst denkt man, es wäre nur bis 13 Uhr geöffnet.
    if (next) {
      return {
        open: true,
        text: `Geöffnet bis ${fmt(closesToday)} Uhr · Pause ${fmt(today[idx][1])}–${fmt(next[0])} Uhr`,
      }
    }
    return { open: true, text: `Jetzt geöffnet · bis ${fmt(closesToday)} Uhr` }
  }

  const laterToday = today.find(([o]) => minutes < o)
  if (laterToday) {
    const isLunchBreak = today.some(([, c]) => minutes >= c)
    return {
      open: false,
      text: isLunchBreak
        ? `Mittagspause · ab ${fmt(laterToday[0])} Uhr wieder offen`
        : `Öffnet heute um ${fmt(laterToday[0])} Uhr`,
    }
  }

  if (!next) return { open: false, text: "" }

  // Morgen wäre normal geöffnet, ist aber Feiertag: das klar sagen
  if (HOURS[(day + 1) % 7].length && isClosed(1)) {
    return {
      open: false,
      text: `Morgen geschlossen (${CLOSED_DAYS[berlinDate(1)]}) · ${DAY_SHORT[next.d]} ab ${fmt(next.opens)} Uhr`,
    }
  }

  const when = next.i === 1 ? "morgen" : DAY_NAMES[next.d]
  return { open: false, text: `Öffnet ${when} um ${fmt(next.opens)} Uhr` }
}

/** Live-Anzeige "Jetzt geöffnet" – wird erst im Browser berechnet (keine falsche Uhrzeit aus dem Build). */
export function OpenStatus({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" | "plain" }) {
  const [status, setStatus] = useState<ReturnType<typeof getOpenStatus> | null>(null)

  useEffect(() => {
    setStatus(getOpenStatus())
    const id = setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <p
      aria-live="polite"
      className={cn(
        "open-status inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium backdrop-blur",
        tone === "dark"
          ? "bg-black/35 text-white"
          : tone === "plain"
            ? "bg-secondary text-foreground"
            : "bg-primary-foreground/10 text-primary-foreground",
        // Platz reservieren und erst einblenden, wenn der Status feststeht (kein Springen)
        status ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("open-status-dot relative h-2 w-2 rounded-full", status?.open ? "bg-emerald-400" : "bg-amber-400")}
        data-open={status?.open ? "" : undefined}
      />
      {status?.text ?? "Öffnungszeiten"}
    </p>
  )
}
