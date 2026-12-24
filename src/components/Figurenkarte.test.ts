import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Figur, type Props } from "./Figurenkarte.ts";
import { lies } from "./Testdaten.ts";

const figuren = lies<Figur>("figuren-dialog");
const texte = { falschEigenschaft: "{wort}: {grund}", aufgabe: "{name}" } as unknown as Props["texte"];

test("absicht: vier Angebote, jede passende gilt, eine falsche nicht, mit Grund", () => {
  for (const f of figuren) {
    const p: Props = { modus: "absicht", figuren, auswahl: f.id, texte };
    for (let seed = 1; seed <= 200; seed++) {
      const t = generate(seed, p);
      if (t.modus !== "absicht") throw new Error("falscher Modus");
      expect(new Set(t.angebote).size).toBe(4);
      for (const w of t.passend) expect(check(t, w)).toBe(true);
      expect(check(t, solution(t))).toBe(true);
      expect(check(t, wrong(t))).toBe(false);
      expect(reason(t, wrong(t), p)).toContain(": ");
    }
  }
});

test("die richtige Absicht steht nicht immer an derselben Stelle", () => {
  const p: Props = { modus: "absicht", figuren, auswahl: "marinelli", texte };
  const plaetze = new Set<number>();
  for (let seed = 1; seed <= 100; seed++) {
    const t = generate(seed, p);
    if (t.modus === "absicht") plaetze.add(t.angebote.indexOf(t.passend[0] ?? ""));
  }
  expect(plaetze.size).toBe(4);
});
