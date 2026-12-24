import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Modus, type Props } from "./Versmass.ts";
import { BAUPLAENE, FAMILIEN, FUESSE, fussVon, passt, silben, baue } from "./Versbaukasten.ts";
import { lies } from "./Testdaten.ts";
import { zufall } from "./Zufall.ts";

const texte = lies<Props["texte"][number]>("versmass-texte");
const woerter = lies<{ wort: string }>("woerter");
const verse = lies<{ id: string; vers: string; quelle: string }>("verse-echt");
const props = (modus: Modus): Props => ({ modus, texte, woerter, verse });
const seeds = Array.from({ length: 500 }, (_, i) => i + 1);
const betonung = (v: string): boolean[] => silben(v).map((s) => s.betont);

test("jeder Bauplan: alle Angebote eines Platzes haben dieselbe Betonung", () => {
  for (const plan of BAUPLAENE) {
    for (const platz of plan.plaetze) {
      const muster = [...platz.normal, ...(platz.quatsch ?? [])].map((s) => betonung(s).join());
      expect(new Set(muster).size, platz.normal.join()).toBe(1);
    }
  }
});

test("jeder gebaute Vers hat das Versmaß seines Bauplans", () => {
  for (const [i, plan] of BAUPLAENE.entries()) {
    for (const seed of seeds) {
      const v = baue(plan, zufall(seed * 31 + i));
      expect(passt(betonung(v), plan.fuss), v).toBe(true);
    }
  }
});

test("jede Familie: vier Verse, jeder in seinem Versmaß", () => {
  for (const f of FAMILIEN)
    for (const fuss of FUESSE) expect(passt(betonung(f.verse[fuss]), fuss), f.verse[fuss]).toBe(true);
});

test("echte Verse: eindeutig ein Versmaß", () => {
  for (const v of verse) {
    expect(fussVon(betonung(v.vers)), v.vers).toBeDefined();
    expect(FUESSE.filter((f) => passt(betonung(v.vers), f)).length).toBe(1);
  }
});

test("Wörter haben genau eine betonte Silbe", () => {
  for (const w of woerter) expect(betonung(w.wort).filter(Boolean).length, w.wort).toBe(1);
});

test("jede Aufgabe: Lösung gilt, falsche Antwort nicht und wird erklärt, ohne die Lösung zu nennen", () => {
  for (const modus of ["wort", "vers", "gedicht", "umbau"] as const) {
    for (const seed of seeds) {
      const p = props(modus);
      const task = generate(seed, p);
      expect(task).toEqual(generate(seed, p));
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toBeTruthy();
      if (task.fuss && modus !== "umbau") {
        const verfehlt = { marken: solution(task).marken, fuss: FUESSE.find((f) => f !== task.fuss) };
        const meldung = reason(task, verfehlt, p) ?? "";
        expect(meldung).not.toContain(texte.find((t) => t.id === `fuss.${task.fuss}`)?.text ?? "?");
      }
    }
  }
});

test("die vier Versmaße kommen ähnlich oft, die richtige Stelle beim Umbau wechselt", () => {
  const zahl = new Map<string, number>();
  const stelle = new Map<number, number>();
  for (const seed of seeds) {
    zahl.set(generate(seed, props("vers")).fuss!, (zahl.get(generate(seed, props("vers")).fuss!) ?? 0) + 1);
    const s = generate(seed, props("umbau")).richtig!;
    stelle.set(s, (stelle.get(s) ?? 0) + 1);
  }
  for (const n of zahl.values()) expect(n).toBeGreaterThan(80);
  expect(stelle.size).toBe(4);
  for (const n of stelle.values()) expect(n).toBeGreaterThan(70);
});
