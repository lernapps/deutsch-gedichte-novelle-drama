// Die Laufzeit mischt die Optionen nicht zuverlässig: Die richtige steht in den Daten an wechselnder Stelle und ist
// nicht auffällig oft die längste.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";

interface Option {
  text: string;
  correct: boolean;
}

const dateien = import.meta.glob("../*/*.yaml", { query: "?raw", import: "default", eager: true });

function auswahlen(x: unknown, out: Option[][] = []): Option[][] {
  if (typeof x !== "object" || x === null) return out;
  const block = x as { type?: string; options?: Option[] };
  if (block.type === "single-choice" && block.options !== undefined) out.push(block.options);
  for (const v of Object.values(x)) auswahlen(v, out);
  return out;
}

const alle = Object.values(dateien).flatMap((raw) => auswahlen(parse(raw as string, { merge: true })));

test("die richtige Option steht an wechselnder Stelle", () => {
  const stellen = alle.map((o) => o.findIndex((a) => a.correct));
  for (const s of [0, 1, 2]) {
    const anteil = stellen.filter((x) => x === s).length / alle.length;
    expect(anteil).toBeGreaterThan(0.15);
    expect(anteil).toBeLessThan(0.4);
  }
});

test("die richtige Option ist selten die längste", () => {
  const laengste = alle.filter((o) =>
    o.every((a) => a.correct || a.text.length < o.find((r) => r.correct)!.text.length),
  );
  expect(laengste.length / alle.length).toBeLessThan(0.34);
});
