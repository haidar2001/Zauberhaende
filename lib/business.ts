export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Zauberh%C3%A4nde+%C3%84nderungsschneiderei+Holzgasse+13a+53347+Alfter"

// Tage, an denen der Laden ausnahmsweise geschlossen ist (Datum in Berlin, JJJJ-MM-TT).
// Vergangene Einträge können einfach stehen bleiben oder gelöscht werden.
export const CLOSED_DAYS: Record<string, string> = {
  "2026-10-03": "Feiertag",
}

// WhatsApp Business läuft auf der Festnetznummer 02222 62779; der Text ist im Chat schon vorausgefüllt
export const WHATSAPP_URL = `https://wa.me/49222262779?text=${encodeURIComponent(
  "Hallo Zauberhände, ich habe eine Frage zu einer Änderung/Reparatur. Hier ein Foto:",
)}`
