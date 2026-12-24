// Versmass, eigene Komponente dieses Issues (lernapps/apps#1506): die Logik von Versmass.vue.
// - wort: ein Wort in Silben; die betonte Silbe finden.
// - vers: ein gebauter Vers (Versbaukasten); jede Silbe markieren und das Versmaß wählen.
// - gedicht: ein echter Vers aus einem gemeinfreien Gedicht (Daten); ebenso.
// - umbau: vier Fassungen desselben Gedankens; die im verlangten Versmaß finden.
// Die Antwort: marken je Silbe ("x" unbetont, "X" betont, "" offen) und fuss, oder im Modus umbau die Wahl.

import { FAMILIEN, FUESSE, MUSTER, fussVon, silben, vers, type Fuss, type Silbe } from "./Versbaukasten.ts";
import { anders, fuellen, mischen, zufall } from "./Zufall.ts";

export type Modus = "wort" | "vers" | "gedicht" | "umbau";

/** Ein Wort mit Silben in der Schreibweise des Versbaukastens. */
export interface Wort {
  /** @verbatim */
  wort: string;
}

export interface EchtVers {
  /** @verbatim */
  id: string;
  /** @verbatim */
  vers: string;
  /** Dichter und Gedicht. */
  quelle: string;
}

export interface Meldung {
  /** @verbatim */
  id: string;
  text: string;
}

export interface Props {
  modus: Modus;
  woerter?: Wort[] | undefined;
  verse?: EchtVers[] | undefined;
  texte: Meldung[];
}

export interface Task {
  modus: Modus;
  auftrag: string;
  silben: Silbe[];
  fuss?: Fuss | undefined;
  quelle?: string | undefined;
  /** umbau: die vier Fassungen. */
  angebote?: string[] | undefined;
  richtig?: number | undefined;
}

export interface Answer {
  marken?: string[] | undefined;
  fuss?: string | undefined;
  wahl?: number | undefined;
}

export function text(props: { texte: Meldung[] }, id: string): string {
  return props.texte.find((t) => t.id === id)?.text ?? id;
}

const nur = (v: string): string => v.replace(/[*-]/g, "");

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const aus = <T>(l: readonly T[]): T => l[Math.floor(next() * l.length)] as T;
  if (props.modus === "wort") {
    const w = (props.woerter ?? [])[(seed - 1) % (props.woerter ?? []).length] as Wort;
    return { modus: "wort", auftrag: text(props, "wort.auftrag"), silben: silben(w.wort) };
  }
  if (props.modus === "gedicht") {
    const v = (props.verse ?? [])[(seed - 1) % (props.verse ?? []).length] as EchtVers;
    const s = silben(v.vers);
    return {
      modus: "gedicht",
      auftrag: text(props, "vers.auftrag"),
      silben: s,
      fuss: fussVon(s.map((x) => x.betont)),
      quelle: v.quelle,
    };
  }
  if (props.modus === "umbau") {
    const familie = aus(FAMILIEN);
    const fuss = FUESSE[(seed - 1) % FUESSE.length] as Fuss;
    const reihe = anders(FUESSE, next);
    const angebote = reihe.map((f) => nur(familie.verse[f]));
    return {
      modus: "umbau",
      auftrag: fuellen(text(props, "umbau.auftrag"), { thema: familie.thema, fuss: text(props, `fuss.${fuss}`) }),
      silben: silben(familie.verse[fuss]),
      fuss,
      angebote,
      richtig: reihe.indexOf(fuss),
    };
  }
  const fuss = aus(mischen(FUESSE, next));
  return { modus: "vers", auftrag: text(props, "vers.auftrag"), silben: silben(vers(fuss, next)), fuss };
}

const marke = (s: Silbe): string => (s.betont ? "X" : "x");

export function solution(task: Task): Answer {
  if (task.modus === "umbau") return { wahl: task.richtig };
  return { marken: task.silben.map(marke), fuss: task.fuss };
}

export function wrong(task: Task): Answer {
  if (task.modus === "umbau") return { wahl: ((task.richtig ?? 0) + 1) % 4 };
  const marken = task.silben.map((s) => (s.betont ? "x" : "X"));
  return { marken, fuss: task.fuss };
}

export function check(task: Task, answer: Answer): boolean {
  if (task.modus === "umbau") return answer.wahl === task.richtig;
  const marken = answer.marken ?? [];
  const richtig = task.silben.every((s, i) => marken[i] === marke(s));
  return richtig && (task.modus === "wort" || answer.fuss === task.fuss);
}

export function unanswered(props: Props): string {
  return text(props, props.modus === "umbau" ? "umbau.offen" : "offen");
}

/** Die Marken in Gruppen von der Länge des Versfußes: „x X | x X | x X“. */
export function gruppen(marken: readonly string[], fuss: Fuss): string {
  const n = MUSTER[fuss].length;
  const teile: string[] = [];
  for (let i = 0; i < marken.length; i += n) teile.push(marken.slice(i, i + n).join(" "));
  return teile.join(" | ");
}

export function reason(task: Task, answer: Answer, props: Props): string | undefined {
  if (check(task, answer)) return undefined;
  if (task.modus === "umbau") {
    if (answer.wahl === undefined) return text(props, "umbau.offen");
    return fuellen(text(props, "umbau.falsch"), { vers: task.angebote?.[answer.wahl] ?? "" });
  }
  const marken = answer.marken ?? [];
  if (task.silben.some((_, i) => !marken[i])) return text(props, "offen");
  const falsch = task.silben.findIndex((s, i) => marken[i] !== marke(s));
  if (task.modus === "wort" && marken.filter((m) => m === "X").length !== 1) return text(props, "wort.eine");
  const s = task.silben[falsch];
  if (s !== undefined) {
    return fuellen(text(props, s.einsilbig ? "silbe.einsilbig" : "silbe.wort"), { silbe: s.text, wort: s.wort });
  }
  if (!answer.fuss) return text(props, "fuss.offen");
  return fuellen(text(props, "fuss.falsch"), { gruppen: gruppen(marken, task.fuss as Fuss) });
}

export function describe(task: Task, props: Props): { task: string; solution: string } {
  const zeile = task.silben.map((s) => s.text).join("·");
  if (task.modus === "umbau") {
    const liste = (task.angebote ?? []).map((a) => `- ${a}`).join("\n");
    return { task: `${task.auftrag}\n\n${liste}`, solution: task.angebote?.[task.richtig ?? 0] ?? "" };
  }
  const fuss = task.modus === "wort" ? "" : ` Versmaß: ${text(props, `fuss.${task.fuss}`)}.`;
  return { task: `${task.auftrag}\n\n${zeile}`, solution: `${task.silben.map(marke).join(" ")}.${fuss}` };
}

export const about = {
  task: "Die Lernenden markieren betonte und unbetonte Silben, bestimmen das Versmaß oder wählen den Vers im verlangten Versmaß.",
  answer: "Je Silbe x oder X antippen, dann das Versmaß wählen; „Prüfen“.",
  correct: "Alle Silben passen zur natürlichen Betonung und das Versmaß zum Muster.",
  mistakes: ["Silben abwechselnd markiert, ohne die Wörter zu sprechen", "Jambus und Trochäus verwechselt"],
};
