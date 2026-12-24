// Kopie aus lernapps/deutsch-erzaehltexte-deuten (Branch main), unverändert außer den Testdaten.
// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-figuren-und-innere-welt (Commit ac98b45).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { check, describe, generate, reason, solution, wrong, type Props } from "./Sortieren.ts";

const dateien = import.meta.glob("../data/sortieren*.yaml", { query: "?raw", import: "default", eager: true });
const runden = Object.values(dateien).flatMap((raw) => parse(raw as string) as Props["runden"]);
const texte: Props["texte"] = {
  karte: "Wohin?",
  falsch: "„{karte}“ passt nicht zu {gewaehlt}. {hinweis}",
  unbeantwortet: "Wähle.",
  grenzfall: "Grenzfälle",
};

test("Daten: jede Karte kennt ihr Fach, jede Runde hat Grenzfälle, Kennungen sind eindeutig", () => {
  for (const r of runden) {
    const faecher = r.faecher.map((f) => f.id);
    expect(r.karten.every((k) => faecher.includes(k.fach))).toBe(true);
    expect(r.karten.some((k) => k.grenzfall !== undefined)).toBe(true);
    expect(new Set(r.karten.map((k) => k.id)).size).toBe(r.karten.length);
  }
});

test("viele Startwerte: Grenzfall und jedes Fach dabei, Lösung richtig, falsch falsch", () => {
  for (const r of runden) {
    const props: Props = { runden, auswahl: r.id, anzahl: 6, texte };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      const karten = task.karten.map((id) => r.karten.find((k) => k.id === id)!);
      expect(karten.some((k) => k.grenzfall !== undefined)).toBe(true);
      expect(new Set(karten.map((k) => k.fach)).size).toBe(Math.min(r.faecher.length, karten.length));
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toMatch(/passt nicht/);
      expect(describe(task, props).solution).toContain("→");
    }
  }
});
