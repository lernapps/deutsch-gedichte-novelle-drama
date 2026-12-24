import { expect, test } from "vite-plus/test";
import { ALLITERATIONEN, ALLITERATIONEN_QUATSCH, ANAPHERN, FIGUREN, klartext, segmente } from "./Stilbaukasten.ts";
import { check, generate, reason, solution, wrong, type Props } from "./Stilfigur.ts";
import { lies } from "./Testdaten.ts";

const props: Props = { texte: lies<Props["texte"][number]>("stilfigur-texte") };
const seeds = Array.from({ length: 600 }, (_, i) => i + 1);
const anfang = (s: string): string => (s.trim().split(/\s+/)[0] ?? "").toLowerCase();
const teile = (satz: string): string[] =>
  klartext(satz)
    .split(/[,.?]/)
    .filter((t) => t.trim());

test("Anapher: alle Teile beginnen gleich, die Ergänzungen verschieden", () => {
  for (const seed of seeds) {
    const t = generate(seed, props);
    if (t.figur !== "anapher") continue;
    expect(new Set(teile(t.satz).map(anfang)).size, t.satz).toBe(1);
    const rest = segmente(t.satz)
      .filter((s) => !s.muster)
      .map((s) => s.text.trim()[0]?.toLowerCase());
    expect(new Set(rest).size, t.satz).toBeGreaterThan(1);
  }
  for (const p of ANAPHERN) expect(p.normal.length).toBeGreaterThanOrEqual(3);
});

test("andere Figuren haben keine gleich beginnenden Satzteile", () => {
  for (const seed of seeds) {
    const t = generate(seed, props);
    if (t.figur === "anapher") continue;
    const a = teile(t.satz).map(anfang);
    expect(new Set(a).size, t.satz).toBe(a.length);
  }
});

test("Alliteration: alle markierten Anlaute sind gleich", () => {
  for (const satz of [...ALLITERATIONEN, ...ALLITERATIONEN_QUATSCH]) {
    const laute = segmente(satz)
      .filter((s) => s.muster)
      .map((s) => s.text.toLowerCase());
    expect(new Set(laute).size, satz).toBe(1);
    expect(laute.length).toBeGreaterThanOrEqual(4);
  }
});

test("jede Aufgabe: Lösung gilt, falsche Antwort nicht, die Meldung nennt die Lösung nicht", () => {
  for (const seed of seeds) {
    const task = generate(seed, props);
    expect(task).toEqual(generate(seed, props));
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    const name = props.texte.find((x) => x.id === `name.${task.figur}`)?.text ?? "?";
    for (const f of FIGUREN.filter((f) => f !== task.figur)) {
      const meldung = reason(task, { figur: f }, props) ?? "";
      expect(meldung).toBeTruthy();
      expect(meldung).not.toContain(name);
    }
  }
});

test("jede Figur kommt gleich oft", () => {
  const zahl = new Map<string, number>();
  for (const seed of seeds) zahl.set(generate(seed, props).figur, (zahl.get(generate(seed, props).figur) ?? 0) + 1);
  expect(zahl.size).toBe(5);
  for (const n of zahl.values()) expect(n).toBe(120);
});
