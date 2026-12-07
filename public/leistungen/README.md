# Fotos für die Leistungen

So kommt ein Foto auf die Website (ohne weiteren Umbau):

1. Foto im **Hochformat**, ca. 1200 px breit, als `.webp` oder `.jpg` hier ablegen,
   Dateiname = Leistung, z. B. `hosen-kuerzen.webp`.
2. In `lib/services.ts` bei der Leistung eine Zeile ergänzen:
   `photo: { src: "/leistungen/hosen-kuerzen.webp", alt: "Hosensaum wird in der Schneiderei in Alfter abgesteckt" },`
3. Fertig: Das Foto erscheint automatisch oben auf der Leistungsseite und als Foto-Kachel
   auf der Startseite und in der Leistungsübersicht.

Leistungen: hosen-kuerzen, reissverschluss-ersetzen, leder-aenderungen, brautkleid-aendern,
textilreinigung, karnevalskostueme
