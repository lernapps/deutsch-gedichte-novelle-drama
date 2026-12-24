import { expect, test } from "vite-plus/test";
import {
  check,
  generate,
  reason,
  solution,
  wrong,
  type Gattung,
  type Karte,
  type Props,
  kartentext,
} from "./Steckbrief.ts";
import { lies } from "./Testdaten.ts";

const gattungen = lies<Gattung>("steckbriefe");
const karten = lies<Karte>("steckbrief-karten");
const texte = {
  falschMerkmal: "M {karte}",
  falschGattung: "G {karte}",
  aufgabe: "",
  beide: "beide",
} as unknown as Props["texte"];

test("Novelle/Kurzgeschichte: jede Aufgabe hat beide und je eines, Lösung gilt, falsch nicht", () => {
  const p: Props = { modus: "merkmal-gattung", gattungen, karten, gattung: "novelle,kurzgeschichte", anzahl: 6, texte };
  for (let seed = 1; seed <= 200; seed++) {
    const t = generate(seed, p);
    const felder = new Set(Object.values(t.richtig).flat());
    expect(felder.size).toBe(3);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
    expect(reason(t, wrong(t), p)).toMatch(/^G /);
  }
});

test("geschlossenes Drama: Textstellen zu den Merkmalen", () => {
  const p: Props = { modus: "stelle-merkmal", gattungen, karten, gattung: "drama", anzahl: 5, texte };
  for (let seed = 1; seed <= 200; seed++) {
    const t = generate(seed, p);
    expect(t.karten.length).toBe(5);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
  }
});

test("eine selbst formulierte Aussage steht nicht in Anführungszeichen", () => {
  const karte = { id: "x", text: "Satz", zeigt: [] };
  expect(kartentext(karte, "x")).toBe("„Satz“");
  expect(kartentext({ ...karte, eigen: true }, "x")).toBe("Satz");
});
