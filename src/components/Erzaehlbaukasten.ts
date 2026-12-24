// Kopie aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Branch work) für lernapps/apps#1506.
// Kopie in lernapps/deutsch-erzaehler-kurzgeschichte-ballade aus deutsch-eine-erzaehlung-schreiben (work, ddf6a3b), unverändert.
// Der Erzählbaukasten (lernapps/apps#1486, eigenes Modul, kein gemeinsames Konzept): baut kurze Geschichten aus einem
// Bauplan. Ein Thema hat Einleitung, Problem, drei Steigerungen in fester Folge, Höhepunkt und Schluss. Name und Zeit
// wechseln, von den drei Steigerungen kommen die erste und ein oder zwei weitere vor, immer in der Reihenfolge der Daten. So weiß der
// Generator die Lösung, bevor er mischt. Alle Namen eines Themas haben dasselbe grammatische Geschlecht.

import type { Abschnitt, Geschichte, ZoneId } from "./Erzaehlkurve.ts";
import { fuellen, mischen } from "./Zufall.ts";

export interface Thema {
  /** @verbatim */
  id: string;
  titel: string;
  namen: string[];
  zeiten: string[];
  /** Mit {name} und {zeit}. */
  einleitung: string;
  problem: string;
  /** Jede größer als die davor. */
  steigerungen: string[];
  hoehepunkt: string;
  schluss: string;
  /** Zweiter Satz der Einleitung, nur wenn beim Prüfen der Spannungsaufbau fehlt. */
  dazu?: string | undefined;
}

export interface Gruende {
  einleitung: string;
  problem: string;
  steigerung: string;
  hoehepunkt: string;
  schluss: string;
}

/** Eine Geschichte aus einem Thema, mit den Abschnitten in der richtigen Reihenfolge (ids e, p, s1–s3, h, z). */
export function baue(
  themen: readonly Thema[],
  auswahl: readonly string[],
  gruende: Gruende,
  next: () => number,
): Geschichte | undefined {
  const kandidaten = auswahl.length === 0 ? themen : themen.filter((t) => auswahl.includes(t.id));
  const t = kandidaten[Math.floor(next() * kandidaten.length)];
  if (t === undefined) return undefined;
  const waehle = (l: readonly string[]) => l[Math.floor(next() * l.length)] ?? "";
  const werte = { name: waehle(t.namen), zeit: waehle(t.zeiten) };
  const satz = (s: string) => {
    const f = fuellen(s, werte);
    return f.charAt(0).toUpperCase() + f.slice(1);
  };
  const anzahl = next() < 0.5 ? 2 : 3;
  // die erste immer: „Zuerst …“ darf nicht fehlen, wenn „Dann …“ folgt
  const rest = mischen(t.steigerungen.map((_, i) => i).slice(1), next).slice(0, anzahl - 1);
  const stufen = [0, ...rest].sort((a, b) => a - b);
  const teil = (id: string, text: string, zone: ZoneId, rang: number, grund: string): Abschnitt => ({
    id,
    text: satz(text),
    zone,
    rang,
    grund,
  });
  return {
    id: t.id,
    titel: satz(t.titel),
    abschnitte: [
      teil("e", t.einleitung, "einleitung", 1, gruende.einleitung),
      teil("p", t.problem, "spannungsaufbau", 1, gruende.problem),
      ...stufen.map((i, n) => teil(`s${i + 1}`, t.steigerungen[i] ?? "", "spannungsaufbau", n + 2, gruende.steigerung)),
      teil("h", t.hoehepunkt, "hoehepunkt", 1, gruende.hoehepunkt),
      teil("z", t.schluss, "schluss", 1, gruende.schluss),
      ...(t.dazu === undefined ? [] : [teil("e2", t.dazu, "einleitung", 2, gruende.einleitung)]),
    ],
  };
}
