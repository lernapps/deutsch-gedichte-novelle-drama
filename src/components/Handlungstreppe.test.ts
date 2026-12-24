import { expect, test } from "vite-plus/test";
import { check, generate, solution, wrong, type Geschichte, type Props } from "./Handlungstreppe.ts";
import { lies } from "./Testdaten.ts";

const geschichten = lies<Geschichte>("handlungen");
const texte = {} as Props["texte"];

test("jede Geschichte: Lösung gilt, falsch nicht, bei jedem Startwert", () => {
  for (const g of geschichten) {
    const p: Props = { modus: "ordnen", geschichten, auswahl: g.id, texte };
    for (let seed = 1; seed <= 100; seed++) {
      const t = generate(seed, p);
      expect(t.folge).toEqual(g.schritte.map((s) => s.id));
      expect(check(t, solution(t))).toBe(true);
      expect(check(t, wrong(t))).toBe(false);
    }
  }
});
