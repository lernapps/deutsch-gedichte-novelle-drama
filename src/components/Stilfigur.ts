// Stilfigur, eigene Komponente dieses Issues (lernapps/apps#1506): die Logik von Stilfigur.vue. Ein gebauter Satz
// (Stilbaukasten), das Kind nennt die rhetorische Figur. Antwort: die Kennung der Figur.

import { FIGUREN, baue, klartext, type Figur } from "./Stilbaukasten.ts";
import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Meldung {
  /** @verbatim */
  id: string;
  text: string;
}

export interface Props {
  texte: Meldung[];
}

export interface Task {
  satz: string;
  figur: Figur;
}

export interface Answer {
  figur?: string | undefined;
}

export function text(props: Props, id: string): string {
  return props.texte.find((t) => t.id === id)?.text ?? id;
}

/** Je fünf Aufgaben hintereinander kommt jede Figur einmal, in gemischter Folge. */
export function figurVon(seed: number): Figur {
  const block = Math.floor((seed - 1) / FIGUREN.length);
  return mischen(FIGUREN, zufall(block * 977 + 5))[(seed - 1) % FIGUREN.length] as Figur;
}

export function generate(seed: number, _props: Props): Task {
  const figur = figurVon(seed);
  return { figur, satz: baue(figur, zufall(seed)) };
}

export function solution(task: Task): Answer {
  return { figur: task.figur };
}

export function wrong(task: Task): Answer {
  return { figur: FIGUREN.find((f) => f !== task.figur) };
}

export function check(task: Task, answer: Answer): boolean {
  return answer.figur === task.figur;
}

export function unanswered(props: Props): string {
  return text(props, "offen");
}

/** Erklärt, woran die gewählte Figur zu erkennen wäre; die richtige nennt sie nicht. */
export function reason(task: Task, answer: Answer, props: Props): string | undefined {
  if (check(task, answer)) return undefined;
  if (!answer.figur) return text(props, "offen");
  return fuellen(text(props, "falsch"), { probe: text(props, `probe.${answer.figur}`) });
}

export function describe(task: Task, props: Props): { task: string; solution: string } {
  const liste = FIGUREN.map((f) => text(props, `name.${f}`)).join(" · ");
  return {
    task: `${text(props, "auftrag")}\n\n„${klartext(task.satz)}“\n\n${liste}`,
    solution: text(props, `name.${task.figur}`),
  };
}

export const about = {
  task: "Die Lernenden lesen einen Satz und nennen die rhetorische Figur.",
  answer: "Eine von fünf Figuren wählen; „Prüfen“.",
  correct: "Die gewählte Figur ist die, deren Bauplan der Satz zeigt.",
  mistakes: ["Anapher und Alliteration verwechselt: gleicher Anfang von Sätzen gegen gleichen Anlaut von Wörtern."],
};
