export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Zauberh%C3%A4nde+%C3%84nderungsschneiderei+Holzgasse+13a+53347+Alfter"

// Tage, an denen der Laden ausnahmsweise geschlossen ist (Datum in Berlin, JJJJ-MM-TT).
// Vergangene Einträge können einfach stehen bleiben oder gelöscht werden.
export const CLOSED_DAYS: Record<string, string> = {
  "2026-10-03": "Feiertag",
}

// WhatsApp Business (Festnetznummer 02222 62779); der Kurzlink öffnet den Chat mit der in der App hinterlegten Nachricht
export const WHATSAPP_URL = "https://wa.me/message/Y35C45HH3IBZI1"

// Routen-Ziele für die Kartenauswahl: der Kunde entscheidet selbst, welche App sich öffnet
const ADDRESS = "Holzgasse 13a, 53347 Alfter"
export const ROUTE_LINKS = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Zauberhände Änderungsschneiderei, ${ADDRESS}`)}`,
  apple: `https://maps.apple.com/?daddr=${encodeURIComponent(ADDRESS)}&q=${encodeURIComponent("Zauberhände")}`,
  waze: `https://waze.com/ul?q=${encodeURIComponent(ADDRESS)}&navigate=yes`,
  // Android zeigt bei geo:-Links die Auswahl aller installierten Karten-Apps
  geo: `geo:0,0?q=${encodeURIComponent(ADDRESS)}`,
  address: ADDRESS,
}
