import { expect, test } from "vite-plus/test";
import { check, generate, solution, wrong, type Art, type Bild, type Props } from "./Figurenkonstellation.ts";
import { lies } from "./Testdaten.ts";

const bilder = lies<Bild>("konstellation-emilia");
const arten = lies<Art>("konstellation-arten");

test("Schaubild zur Szene: Lösung gilt, falsch nicht, bei jedem Startwert", () => {
  const p: Props = { bilder, arten, auswahl: "emilia-szene", texte: {} as Props["texte"] };
  for (let seed = 1; seed <= 100; seed++) {
    const t = generate(seed, p);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
  }
});
