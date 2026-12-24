// Kopie aus lernapps/deutsch-erzaehltexte-deuten (Branch main), unverändert außer den Testdaten.
// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-figuren-und-innere-welt (Commit ac98b45).
// Kopiert aus lernapps/deutsch-geschichten-verstehen (Branch work, Commit c939533).
// Der Textbaukasten (lernapps/apps#1489, eigenes Modul): baut kurze Textkarten aus Sätzen mit Platzhaltern {a} und {b}.
// Die Lösung (das Fach) steht im Bauplan, der Generator rät nie. Zu jedem Fach gehören die eigenen Wortlisten, damit
// jeder gebaute Satz stimmt. Informierende Sätze baut er nicht: Sie sind feste, geprüfte Aussagen.

import { fuellen, zufall } from "./Zufall.ts";

export interface Baustein {
  /** Die Runde, für die der Bauplan Karten baut. @verbatim */
  runde: string;
  /** @verbatim */
  fach: string;
  /** Sätze mit {a} und {b}. */
  saetze: string[];
  woerter: { a: string[]; b?: string[] | undefined };
  /** Die Frage, die bei falschem Fach hilft. */
  hinweis: string;
}

export interface Karte {
  id: string;
  text: string;
  fach: string;
  hinweis: string;
}

/** Zwei Karten je Bauplan der Runde, zum Startwert. */
export function bauen(bausteine: readonly Baustein[], runde: string, seed: number): Karte[] {
  const next = zufall(seed * 31 + 7);
  const waehle = (l: readonly string[] | undefined) => l?.[Math.floor(next() * l.length)] ?? "";
  const karten: Karte[] = [];
  bausteine
    .filter((b) => b.runde === runde)
    .forEach((b, i) => {
      for (let n = 0; n < 2; n++) {
        const satz = waehle(b.saetze);
        const text = fuellen(satz, { a: waehle(b.woerter.a), b: waehle(b.woerter.b) });
        if (karten.every((k) => k.text !== text))
          karten.push({ id: `g${i}-${n}`, text, fach: b.fach, hinweis: b.hinweis });
      }
    });
  return karten;
}
