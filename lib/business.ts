export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Zauberh%C3%A4nde+%C3%84nderungsschneiderei+Holzgasse+13a+53347+Alfter"

// Tage, an denen der Laden ausnahmsweise geschlossen ist (Datum in Berlin, JJJJ-MM-TT).
// Vergangene Einträge können einfach stehen bleiben oder gelöscht werden.
export const CLOSED_DAYS: Record<string, string> = {
  "2026-10-03": "Feiertag",
}

// WhatsApp Business (Festnetznummer 02222 62779); der Kurzlink öffnet den Chat mit der in der App hinterlegten Nachricht
export const WHATSAPP_URL = "https://wa.me/message/Y35C45HH3IBZI1"
