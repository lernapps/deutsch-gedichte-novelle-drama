// Kopie aus lernapps/deutsch-figuren-und-innere-welt für lernapps/apps#1506, unverändert.
// Die Logik von Figurenkonstellation.vue: eigene Komponente dieser App (lernapps/apps#1496, Kapitel
// Figurenkonstellation), nach K-05 Figurenkarte und Handlungstreppe, Erweiterung „konstellation“ (lernapps/app-templates,
// Branch konzepte/deutsch, docs/konzepte/K-05-figurenkarte.md). Zuerst hier gebaut; E31 (lernapps/apps#1506) kopiert sie.
// Texte, Beziehungsarten und Schaubilder sind Props.
//
// Eine Aufgabe zeigt ein Schaubild (oder zwei: vorher und nachher) mit 3 bis 6 Figuren. Antwort: je Schaubild die
// gesetzten Pfeile {von, zu, art}. Eine Richtung zählt nur bei „verliebt“ und „abhängig“. Jede Art aus `arten` eines
// Paares gilt. Bei zwei Schaubildern muss sich ein mit `wandel` markiertes Paar wirklich ändern.

import { anders, fuellen, zufall } from "./Zufall.ts";

export type ArtId = "befreundet" | "verwandt" | "verfeindet" | "verliebt" | "abhaengig" | "rivalen";

/** Nur diese Arten haben eine Richtung. */
export const gerichtet = (art: string): boolean => art === "verliebt" || art === "abhaengig";

export interface Art {
  /** @verbatim */
  id: ArtId;
  name: string;
  /** Satz für die Liste, mit {a} und {b} (oder {vonb} für „von …“); gerichtet: {a} → {b}. */
  satz: string;
}

export interface Figur {
  /** @verbatim */
  id: string;
  name: string;
  /** „von …“ mit dem Namen im Dativ („von Herrn Brandt“, „vom Sohn“); leer: „von“ und der Name. */
  vonName?: string | undefined;
}

export interface Pfeil {
  /** Bei gerichteten Arten geht die Richtung von `von` nach `zu`. @verbatim */
  von: string;
  /** @verbatim */
  zu: string;
  /** Alle vertretbaren Arten; die erste steht in der Lösung. @verbatim */
  arten: ArtId[];
  /** Die Zeile, die die Beziehung zeigt. */
  zeile: number;
  /** Darf fehlen. */
  freiwillig?: boolean | undefined;
  /** Die Richtung ist egal. */
  egal?: boolean | undefined;
  /** Nur im zweiten Schaubild: Die Art muss eine andere sein als im ersten. */
  wandel?: boolean | undefined;
}

export interface Bild {
  /** @verbatim */
  id: string;
  titel: string;
  auftrag: string;
  /** Die angebotenen Arten; leer: alle. @verbatim */
  arten?: ArtId[] | undefined;
  figuren: Figur[];
  pfeile: Pfeil[];
}

export interface Texte {
  figurA: string;
  figurB: string;
  art: string;
  richtung: string;
  waehlen: string;
  setzen: string;
  entfernen: string;
  liste: string;
  leer: string;
  gesetzt: string;
  entfernt: string;
  /** Beschreibung des Bildes, mit {titel}. */
  schaubild: string;
  textZeigen: string;
  zeilename: string;
  /** Rückmeldungen mit {a}, {b}, {zeile}, {bild}. */
  falschArt: string;
  falschRichtung: string;
  zuviel: string;
  fehlt: string;
  gleich: string;
  unbeantwortet: string;
}

export interface Props {
  bilder: Bild[];
  /** Die Schaubilder dieser Aufgabe, durch Komma getrennt, in dieser Reihenfolge. @verbatim */
  auswahl: string;
  arten: Art[];
  texte: Texte;
}

export interface Task {
  /** Je Schaubild: die Figuren in gemischter Reihenfolge und die Soll-Pfeile (check bekommt keine Props). */
  bilder: { id: string; figuren: string[]; pfeile: Pfeil[] }[];
}

export interface Gesetzt {
  von: string;
  zu: string;
  art: string;
}

export type Answer = Record<string, Gesetzt[]>;

export function bildVon(props: Props, id: string): Bild | undefined {
  return props.bilder.find((b) => b.id === id);
}

/** Die in einem Schaubild wählbaren Arten. */
export function artenVon(props: Props, bild: Bild): Art[] {
  const nur = bild.arten ?? [];
  return nur.length === 0 ? props.arten : props.arten.filter((a) => nur.includes(a.id));
}

export const paar = (a: string, b: string) => [a, b].sort().join("|");

export function generate(seed: number, props: Props): Task {
  const bilder = props.auswahl
    .split(",")
    .map((s) => bildVon(props, s.trim()))
    .filter((b): b is Bild => b !== undefined);
  // Dieselbe Reihenfolge der Figuren (und damit dieselben Plätze) in beiden Schaubildern, aber nie die der Daten.
  const folge = anders(bilder[0]?.figuren.map((f) => f.id) ?? [], zufall(seed));
  return {
    bilder: bilder.map((bild) => {
      const eigene = bild.figuren.map((f) => f.id);
      return {
        id: bild.id,
        figuren: [...folge.filter((f) => eigene.includes(f)), ...eigene.filter((f) => !folge.includes(f))],
        pfeile: bild.pfeile,
      };
    }),
  };
}

export interface Fehler {
  typ: "art" | "richtung" | "zuviel" | "fehlt" | "gleich";
  bild: string;
  a: string;
  b: string;
  zeile: number;
}

/** Alle Fehler einer Antwort, in der Reihenfolge, in der die Rückmeldung sie nennt. */
export function fehler(task: Task, answer: Answer): Fehler[] {
  const falsch: Fehler[] = [];
  const fehlend: Fehler[] = [];
  const gleich: Fehler[] = [];
  const erstes = answer[task.bilder[0]?.id ?? ""] ?? [];
  task.bilder.forEach(({ id, pfeile }, i) => {
    const gesetzt = answer[id] ?? [];
    const belegt = new Set<string>();
    for (const g of gesetzt) {
      const soll = pfeile.find((p) => paar(p.von, p.zu) === paar(g.von, g.zu));
      const basis = { bild: id, a: g.von, b: g.zu };
      // Ein zweiter Pfeil für dasselbe Paar zählt wie ein Pfeil zu viel.
      if (soll === undefined || belegt.has(paar(g.von, g.zu))) falsch.push({ ...basis, typ: "zuviel", zeile: 0 });
      else if (!(soll.arten as string[]).includes(g.art)) falsch.push({ ...basis, typ: "art", zeile: soll.zeile });
      else if (gerichtet(g.art) && soll.egal !== true && g.von !== soll.von)
        falsch.push({ ...basis, typ: "richtung", zeile: soll.zeile });
      belegt.add(paar(g.von, g.zu));
    }
    for (const soll of pfeile) {
      const g = gesetzt.find((x) => paar(x.von, x.zu) === paar(soll.von, soll.zu));
      const basis = { bild: id, a: soll.von, b: soll.zu, zeile: soll.zeile };
      if (g === undefined) {
        if (soll.freiwillig !== true) fehlend.push({ ...basis, typ: "fehlt" });
      } else if (soll.wandel === true && i > 0) {
        const vorher = erstes.find((x) => paar(x.von, x.zu) === paar(g.von, g.zu));
        if (vorher?.art === g.art) gleich.push({ ...basis, typ: "gleich" });
      }
    }
  });
  return [...falsch, ...fehlend, ...gleich];
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || typeof answer !== "object") return false;
  return fehler(task, answer).length === 0;
}

export function solution(task: Task): Answer {
  return Object.fromEntries(
    task.bilder.map((b) => [
      b.id,
      b.pfeile.filter((p) => p.freiwillig !== true).map((p) => ({ von: p.von, zu: p.zu, art: p.arten[0] as string })),
    ]),
  );
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  const bild = task.bilder[0];
  const erster = antwort[bild?.id ?? ""]?.[0];
  const soll = bild?.pfeile.find((p) => p.freiwillig !== true);
  if (erster !== undefined && soll !== undefined) {
    const alle: ArtId[] = ["befreundet", "verwandt", "verfeindet", "verliebt", "abhaengig", "rivalen"];
    erster.art = alle.find((a) => !soll.arten.includes(a)) ?? "";
  }
  return antwort;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const f = fehler(task, answer)[0];
  if (f === undefined) return undefined;
  const bild = bildVon(props, f.bild);
  const name = (id: string) => bild?.figuren.find((x) => x.id === id)?.name ?? id;
  const vorlage = {
    art: props.texte.falschArt,
    richtung: props.texte.falschRichtung,
    zuviel: props.texte.zuviel,
    fehlt: props.texte.fehlt,
    gleich: props.texte.gleich,
  }[f.typ];
  return fuellen(vorlage, { a: name(f.a), b: name(f.b), zeile: f.zeile, bild: bild?.titel ?? "" });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

/** Ein Pfeil als Satz, wie er in der Liste unter dem Schaubild steht. */
export function satz(props: Props, bild: Bild, pfeil: Gesetzt): string {
  const name = (id: string) => bild.figuren.find((x) => x.id === id)?.name ?? id;
  const art = props.arten.find((a) => a.id === pfeil.art);
  const vonb = bild.figuren.find((x) => x.id === pfeil.zu)?.vonName ?? `von ${name(pfeil.zu)}`;
  return fuellen(art?.satz ?? "{a} – {b}", { a: name(pfeil.von), b: name(pfeil.zu), vonb });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const aufgabe: string[] = [];
  const loesung: string[] = [];
  const richtig = solution(task);
  for (const { id, figuren, pfeile } of task.bilder) {
    const bild = bildVon(props, id);
    if (bild === undefined) continue;
    const name = (f: string) => bild.figuren.find((x) => x.id === f)?.name ?? f;
    aufgabe.push(
      `**${bild.titel}.** ${bild.auftrag}`,
      "",
      `${figuren.map(name).join(" · ")}`,
      "",
      `${artenVon(props, bild)
        .map((a) => a.name)
        .join(", ")}`,
      "",
    );
    loesung.push(`**${bild.titel}**`, "");
    for (const p of richtig[id] ?? []) {
      const zeile = pfeile.find((x) => paar(x.von, x.zu) === paar(p.von, p.zu))?.zeile ?? 0;
      loesung.push(`- ${satz(props, bild, p)} (${fuellen(props.texte.zeilename, { zeile })})`);
    }
    loesung.push("");
  }
  return { task: aufgabe.join("\n").trim(), solution: loesung.join("\n").trim() };
}

export const about = {
  task: "Figurenkonstellation: Das Kind wählt Figur A, Figur B, eine Beziehungsart und bei „verliebt“ oder „abhängig“ die Richtung und setzt so Pfeile in ein Schaubild, die auch als Liste darunter stehen. Manchmal sind es zwei Schaubilder, vorher und nachher. Dann drückt es „Prüfen“.",
  answer: "Je Schaubild die Pfeile: zwei Figuren, eine Art, bei gerichteten Arten die Richtung.",
  correct:
    "Richtig, wenn jedes Paar, das im Text zusammenhängt, einen Pfeil mit einer passenden Art (und Richtung) hat und kein anderes Paar. Bei vorher und nachher muss sich die Beziehung sichtbar ändern.",
  mistakes: ["Eine Art gewählt, die die Textstelle nicht zeigt: Was tun oder sagen die beiden zueinander?"],
};
