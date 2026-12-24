import { expect, test } from "vite-plus/test";
import { check, generate, kurvenPunkte, reason, solution, wrong, type Geschichte, type Props } from "./Erzaehlkurve.ts";
import { lies } from "./Testdaten.ts";

const texte = {
  aufgabe: "{titel}",
  zonen: [],
  falschZone: "Z {abschnitt}",
  falschFolge: "F {abschnitt}",
  falschRetard: "R {abschnitt}",
  unbeantwortet: "leer",
} as unknown as Props["texte"];
const vier: Geschichte[] = lies<Geschichte>("erzaehlkurve-keller");
const fuenf: Geschichte[] = lies<Geschichte>("erzaehlkurve-drama");

test("vierteilig wie bisher: ohne retardierendes Moment, Lösung gilt, falsch nicht", () => {
  const p: Props = { modus: "legen", geschichten: vier, texte };
  for (let seed = 1; seed <= 100; seed++) {
    const t = generate(seed, p);
    expect(t.retardierend).toBeUndefined();
    expect(solution(t)).not.toHaveProperty("retardierend");
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
  }
});

test("fünfteilig: das retardierende Moment gehört zur Antwort", () => {
  const p: Props = { modus: "legen", geschichten: fuenf, texte };
  for (let seed = 1; seed <= 100; seed++) {
    const t = generate(seed, p);
    expect(t.retardierend).toBeDefined();
    const richtig = solution(t) as { zonen: Record<string, string>; folge: string[]; retardierend: string };
    expect(richtig.zonen[richtig.retardierend]).toBe("fallend");
    expect(check(t, richtig)).toBe(true);
    expect(check(t, { ...richtig, retardierend: "" })).toBe(false);
    expect(reason(t, { ...richtig, retardierend: "" }, p)).toBe("leer");
    expect(reason(t, { ...richtig, retardierend: richtig.folge[0] ?? "" }, p)).toMatch(/^R /);
    expect(check(t, wrong(t))).toBe(false);
  }
});

test("die Kurve zeigt auch die fallende Handlung", () => {
  const punkte = kurvenPunkte({ a: "einleitung", b: "hoehepunkt", c: "fallend", d: "schluss" });
  expect(punkte).toHaveLength(4);
});
