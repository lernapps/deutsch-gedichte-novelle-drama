// Die Logik von Deutungstreppe.vue. K-09 Deutungstreppe (lernapps/app-templates, Branch konzepte/deutsch,
// docs/konzepte/K-09-deutungstreppe.md), zuerst gebaut in lernapps/deutsch-figuren-und-innere-welt (E21,
// lernapps/apps#1496). Wer kopiert (E30, E31), nennt diese Herkunft, darf Texte, Bausteine, Fehlertypen und Stufen
// ausblenden, aber den Kern nicht umbauen.
//
// Erweitert für lernapps/apps#1506 um den Fehlertyp „Wirkung ohne Beobachtung“ (nur ergänzt, Bestehendes unverändert).
//
// - bauen: Bausteine auf die Stufen Beobachtung (1), Beleg (2), Deutung (3), Hypothese (4) oder „passt nicht“ (0).
//   Antwort: je Baustein die Stufe. Eine Kette hat je Stufe höchstens einen Baustein in der Aufgabe, deshalb prüft
//   check die Stufe je Baustein (offener Punkt 2 der Beschreibung). Für die Deutung gibt es nicht den einen richtigen
//   Satz: Jeder Baustein der Daten, der von einem Beleg seiner Kette gestützt ist, gilt; steht dieser Beleg nicht auf
//   Stufe 2, sagt die Rückmeldung, dass der Beleg fehlt. Bei zwei Ketten wählt das Kind zusätzlich zu jeder Deutung
//   ihren Beleg (Antwort `paar:<Deutung>`: Kennung des Belegs); welche Belege gelten, steht in den Daten (`kette`).
// - pruefen: eine Hypothese, dazu Belege. Antwort: je Beleg ein Urteil und eine Entscheidung. Widerspricht ein Beleg,
//   gilt „ändern“, wenn ein anderer Beleg stützt, sonst „verwerfen“; ohne Widerspruch nur „halten“.
// - bauen mit Stufe 4: Gezogen werden nur Ketten, für die es eine gemeinsame Hypothese gibt, und nur eine solche.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Fehler =
  | "ohne-grundlage"
  | "beleg-anderes"
  | "nacherzaehlung"
  | "hypothese-eng"
  | "wirkung-ohne-beobachtung";
export type Urteil = "stuetzt" | "widerspricht" | "nichts";
export type Entscheidung = "halten" | "aendern" | "verwerfen";

export interface Baustein {
  /** @verbatim */
  id: string;
  /** Der Satz; bei Belegen leer, er entsteht aus zitat und zeilen. */
  text?: string | undefined;
  /** 1 Beobachtung, 2 Beleg, 3 Deutung, 4 Hypothese; fehlt bei Fehlgriffen. */
  stufe?: number | undefined;
  /** Die Kette, zu der der Baustein gehört. @verbatim */
  kette?: string | undefined;
  /** Hypothesen gehören zu mehreren Ketten. @verbatim */
  ketten?: string[] | undefined;
  zitat?: string | undefined;
  zeilen?: number[] | undefined;
  /** Belege anderer Ketten, die diese Deutung auch stützen. @verbatim */
  auchBelege?: string[] | undefined;
  /** false: ein Fehlgriff. */
  passt?: boolean | undefined;
  /** @verbatim */
  fehler?: Fehler | undefined;
}

export interface Hypothese {
  /** @verbatim */
  id: string;
  text: string;
  /** Die Belege mit Urteil; beleg ist die id eines Bausteins der Stufe 2. */
  belege: { beleg: string; urteil: Urteil; grund: string }[];
}

export interface Texte {
  bauen: string;
  pruefen: string;
  stufen: { stufe: number; name: string; frage: string }[];
  passtNicht: string;
  vorrat: string;
  ablegen: string;
  textAufklappen: string;
  zeilen: string;
  zeilename: string;
  zeileKurz: string;
  zeilenKurz: string;
  /** Name einer Stufe für Screenreader, mit {stufe}, {name}, {n}. */
  stufe: string;
  gelegt: string;
  zurueck: string;
  unbeantwortet: string;
  /** Rückmeldungen, mit {baustein}, {stufe}, {zeile}. */
  meldungen: {
    deutungAlsBeobachtung: string;
    obenBeobachtung: string;
    belegVerlegt: string;
    keinBeleg: string;
    deutungTief: string;
    hypotheseTief: string;
    zuHoch: string;
    passtDoch: string;
    belegAnderes: string;
    ohneGrundlage: string;
    nacherzaehlung: string;
    hypotheseEng: string;
    /** Behauptete Wirkung, der keine Beobachtung vorangeht. */
    wirkungOhne?: string | undefined;
    fehltBeleg: string;
    /** Falscher Beleg zur Deutung, mit {baustein}. Nötig bei zwei Ketten. */
    paarFalsch?: string | undefined;
  };
  /** Die Auswahl „Welcher Beleg stützt das?“ bei zwei Ketten. */
  paarFrage?: string | undefined;
  paarLeer?: string | undefined;
  hypotheseKopf?: string | undefined;
  urteile?: { id: Urteil; name: string }[] | undefined;
  entscheidungName?: string | undefined;
  entscheidungen?: { id: Entscheidung; name: string }[] | undefined;
  /** Rückmeldung pruefen: {zeile}, {grund}. */
  falschUrteil?: string | undefined;
  /** Rückmeldung pruefen, wenn „ändern“ und „verwerfen“ verwechselt sind. */
  aendernOderVerwerfen?: string | undefined;
  widerspruch?: string | undefined;
  unnoetig?: string | undefined;
}

export interface Props {
  modus: "bauen" | "pruefen";
  /** Wie viele Stufen die Treppe zeigt: 2, 3 oder 4. */
  stufen: number;
  text: string;
  bausteine: Baustein[];
  hypothesen?: Hypothese[] | undefined;
  /** Wie viele Ketten je Aufgabe (1 oder 2). */
  ketten?: number | undefined;
  texte: Texte;
}

export type Task =
  | {
      modus: "bauen";
      /** Die ids der Bausteine, gemischt. */
      bausteine: string[];
      /** Je Baustein die Stufe, 0 = passt nicht. */
      richtig: Record<string, number>;
      /** Nur bei zwei Ketten: je Deutung die Belege, die zu ihr gehören. */
      paare?: Record<string, string[]>;
    }
  | {
      modus: "pruefen";
      hypothese: string;
      belege: string[];
      urteile: Record<string, Urteil>;
    };

export type Answer = Record<string, number | string> | { urteile: Record<string, Urteil>; entscheidung: Entscheidung };

export interface Zeile {
  nr: number;
  absatz: number;
  text: string;
}

/** Die Zeilen wie in K-16: Leerzeilen trennen Absätze und zählen nicht. */
export function zeilen(text: string): Zeile[] {
  const aus: Zeile[] = [];
  let absatz = 1;
  let leer = false;
  for (const roh of text.trim().split("\n")) {
    const t = roh.trim();
    if (t === "") {
      leer = true;
      continue;
    }
    if (leer) absatz += 1;
    leer = false;
    aus.push({ nr: aus.length + 1, absatz, text: t });
  }
  return aus;
}

export const stufenZahl = (props: Props): number => Math.min(4, Math.max(2, Math.round(props.stufen)));

export function bausteinVon(props: Props, id: string): Baustein | undefined {
  return props.bausteine.find((b) => b.id === id);
}

export function zeilenangabe(b: Baustein | undefined, texte: Texte): string {
  const z = b?.zeilen ?? [];
  if (z.length === 0) return "";
  const von = Math.min(...z);
  const bis = Math.max(...z);
  return von === bis ? fuellen(texte.zeileKurz, { zeile: von }) : fuellen(texte.zeilenKurz, { von, bis });
}

/** Der Baustein als Satz; ein Beleg ist Zitat mit Zeile. */
export function satz(props: Props, id: string): string {
  const b = bausteinVon(props, id);
  if (b === undefined) return id;
  if (b.zitat !== undefined) return `„${b.zitat.replace(/\.$/, "")}“ (${zeilenangabe(b, props.texte)})`;
  return b.text ?? id;
}

/** Die Stufe, auf die ein Baustein gehört; 0 bei Fehlgriffen. */
const stufeVon = (b: Baustein) => (b.passt === false ? 0 : (b.stufe ?? 0));

/** Ob ein Fehlgriff zu einer Treppe mit `n` Stufen passt. */
function fehlgriffMoeglich(b: Baustein, n: number): boolean {
  if (b.passt !== false) return false;
  if (b.fehler === "hypothese-eng") return n === 4;
  if (b.fehler === "beleg-anderes") return n >= 2;
  return n >= 3;
}

/** Die Ketten, die auf jeder der Stufen 1 bis min(n, 3) einen Baustein haben. */
export function vollstaendigeKetten(props: Props): string[] {
  const n = Math.min(3, stufenZahl(props));
  const alle = [...new Set(props.bausteine.flatMap((b) => (b.passt === false || !b.kette ? [] : [b.kette])))];
  return alle.filter((k) =>
    Array.from({ length: n }, (_, i) => i + 1).every((s) =>
      props.bausteine.some((b) => b.kette === k && stufeVon(b) === s),
    ),
  );
}

/** Ob der Baustein eine Hypothese ist, die alle diese Ketten erklärt. */
const deckt = (b: Baustein, ketten: string[]) => stufeVon(b) === 4 && ketten.every((k) => b.ketten?.includes(k));

/** Alle Auswahlen von `anzahl` Einträgen, ohne Reihenfolge. */
const auswahlen = (liste: string[], anzahl: number): string[][] =>
  anzahl === 0
    ? [[]]
    : liste.flatMap((erste, i) => auswahlen(liste.slice(i + 1), anzahl - 1).map((rest) => [erste, ...rest]));

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  if (props.modus === "pruefen") {
    const liste = props.hypothesen ?? [];
    const h = liste[(Math.max(seed, 1) - 1) % Math.max(liste.length, 1)] as Hypothese;
    const belege = mischen(h.belege, next).slice(0, 5);
    return {
      modus: "pruefen",
      hypothese: h.id,
      belege: belege.map((b) => b.beleg),
      urteile: Object.fromEntries(belege.map((b) => [b.beleg, b.urteil])),
    };
  }
  const n = stufenZahl(props);
  const anzahl = Math.min(2, Math.max(1, Math.round(props.ketten ?? 1)));
  let ketten = mischen(vollstaendigeKetten(props), next).slice(0, anzahl);
  if (n === 4) {
    // nur Ketten ziehen, die eine Hypothese gemeinsam deckt
    const gedeckt = auswahlen(vollstaendigeKetten(props), anzahl).filter((ks) =>
      props.bausteine.some((b) => deckt(b, ks)),
    );
    ketten = mischen(gedeckt, next)[0] ?? ketten;
  }
  const gewaehlt: Baustein[] = [];
  const eines = (liste: Baustein[]) => liste[Math.floor(next() * liste.length)];
  for (const kette of ketten) {
    for (let stufe = 1; stufe <= Math.min(3, n); stufe++) {
      const b = eines(props.bausteine.filter((x) => x.kette === kette && stufeVon(x) === stufe));
      if (b !== undefined) gewaehlt.push(b);
    }
  }
  if (n === 4) {
    const h = eines(props.bausteine.filter((b) => deckt(b, ketten)));
    if (h !== undefined) gewaehlt.push(h);
  }
  const fehl = mischen(
    props.bausteine.filter((b) => fehlgriffMoeglich(b, n)),
    next,
  ).slice(0, 1 + Math.floor(next() * 2));
  const bausteine = mischen([...gewaehlt, ...fehl], next);
  const paare =
    ketten.length < 2
      ? undefined
      : Object.fromEntries(
          gewaehlt
            .filter((b) => stufeVon(b) === 3)
            .map((d) => [
              d.id,
              gewaehlt
                .filter((x) => stufeVon(x) === 2 && (x.kette === d.kette || d.auchBelege?.includes(x.id)))
                .sort((x) => (x.kette === d.kette ? -1 : 1))
                .map((x) => x.id),
            ]),
        );
  return {
    modus: "bauen",
    bausteine: bausteine.map((b) => b.id),
    richtig: Object.fromEntries(bausteine.map((b) => [b.id, stufeVon(b)])),
    ...(paare && { paare }),
  };
}

type Bauen = Extract<Task, { modus: "bauen" }>;
type Pruefen = Extract<Task, { modus: "pruefen" }>;

export const paarSchluessel = (deutung: string) => `paar:${deutung}`;

/** Die erste Deutung, der das Kind einen Beleg einer anderen Kette zugeordnet hat. */
const falschesPaar = (task: Bauen, a: Record<string, number | string>) =>
  Object.entries(task.paare ?? {}).find(([d, belege]) => !belege.includes(String(a[paarSchluessel(d)])))?.[0];

const widerspricht = (task: Pruefen) => task.belege.some((b) => task.urteile[b] === "widerspricht");

/** Die richtige Entscheidung: Ohne Widerspruch halten, mit Stütze ändern, ohne Stütze verwerfen. */
const sollEntscheidung = (task: Pruefen): Entscheidung =>
  !widerspricht(task) ? "halten" : task.belege.some((b) => task.urteile[b] === "stuetzt") ? "aendern" : "verwerfen";

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || typeof answer !== "object") return false;
  if (task.modus === "bauen") {
    const a = answer as Record<string, number | string>;
    return task.bausteine.every((id) => a[id] === task.richtig[id]) && falschesPaar(task, a) === undefined;
  }
  const a = answer as { urteile?: Record<string, Urteil>; entscheidung?: Entscheidung };
  if (!task.belege.every((b) => a.urteile?.[b] === task.urteile[b])) return false;
  return a.entscheidung === sollEntscheidung(task);
}

export function solution(task: Task): Answer {
  if (task.modus === "bauen")
    return {
      ...task.richtig,
      ...Object.fromEntries(Object.entries(task.paare ?? {}).map(([d, b]) => [paarSchluessel(d), b[0] as string])),
    };
  return { urteile: { ...task.urteile }, entscheidung: sollEntscheidung(task) };
}

export function wrong(task: Task): Answer {
  if (task.modus === "bauen") {
    const antwort = solution(task) as Record<string, number | string>;
    const erste = task.bausteine[0] as string;
    antwort[erste] = task.richtig[erste] === 1 ? 2 : 1;
    return antwort;
  }
  return { urteile: { ...task.urteile }, entscheidung: widerspricht(task) ? "halten" : "verwerfen" };
}

/** Die erste Zeile des Belegs der Kette: die Stelle, an der man nachsehen kann. */
function zeileDer(task: Bauen, props: Props, b: Baustein): number | undefined {
  if (b.zeilen?.length) return b.zeilen[0];
  const beleg = task.bausteine
    .map((id) => bausteinVon(props, id))
    .find((x) => x !== undefined && x.passt !== false && x.stufe === 2 && x.kette === b.kette);
  return beleg?.zeilen?.[0];
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || check(task, answer)) return undefined;
  if (task.modus === "pruefen") return reasonPruefen(task, answer, props);
  const a = answer as Record<string, number>;
  const paar = falschesPaar(task, a);
  if (paar !== undefined && task.bausteine.every((id) => a[id] === task.richtig[id]))
    return fuellen(props.texte.meldungen.paarFalsch ?? "", { baustein: satz(props, paar).replace(/\.$/, "") });
  const m = props.texte.meldungen;
  const name = (s: number) =>
    s === 0 ? props.texte.passtNicht : (props.texte.stufen.find((x) => x.stufe === s)?.name ?? String(s));
  const meldung = (vorlage: string, id: string, b: Baustein) =>
    fuellen(vorlage, {
      baustein: satz(props, id).replace(/\.$/, ""),
      stufe: name(a[id] ?? 0),
      zeile: zeileDer(task as Bauen, props, b) ?? "",
    });
  const stuetzt = (deutung: Baustein, x: string) => {
    const y = bausteinVon(props, x);
    const ketten = deutung.ketten ?? (deutung.kette ? [deutung.kette] : []);
    return y !== undefined && y.passt !== false && y.stufe === 2 && ketten.includes(y.kette ?? "");
  };
  // Eine Deutung (oder Hypothese), die richtig liegt, deren Beleg aber nicht auf Stufe 2 liegt, trägt noch nicht.
  const haengt = task.bausteine.find((id) => {
    const b = bausteinVon(props, id);
    if (b === undefined || (task.richtig[id] ?? 0) < 3 || a[id] !== task.richtig[id]) return false;
    return !task.bausteine.some((x) => stuetzt(b, x) && a[x] === 2);
  });
  const deutung = haengt === undefined ? undefined : (bausteinVon(props, haengt) as Baustein);
  // dann zuerst der Beleg, der fehlt
  const id =
    (deutung && task.bausteine.find((x) => stuetzt(deutung, x) && a[x] !== 2)) ??
    task.bausteine.find((x) => a[x] !== task.richtig[x]);
  if (id === undefined) return undefined;
  const einzeln = fehlerVon(id);
  return haengt === undefined ? einzeln : `${einzeln} ${meldung(m.fehltBeleg, haengt, deutung as Baustein)}`;

  function fehlerVon(id: string): string {
    const b = bausteinVon(props, id) as Baustein;
    const richtig = (task as Bauen).richtig[id] ?? 0;
    const gelegt = a[id] ?? 0;
    if (richtig === 0) {
      const vorlage = {
        "ohne-grundlage": m.ohneGrundlage,
        "beleg-anderes": m.belegAnderes,
        nacherzaehlung: m.nacherzaehlung,
        "hypothese-eng": m.hypotheseEng,
        "wirkung-ohne-beobachtung": m.wirkungOhne ?? m.ohneGrundlage,
      };
      return meldung(vorlage[b.fehler ?? "ohne-grundlage"], id, b);
    }
    if (gelegt === 0) return meldung(m.passtDoch, id, b);
    if (richtig === 2) return meldung(m.belegVerlegt, id, b);
    if (gelegt === 2) return meldung(richtig === 4 ? m.hypotheseTief : m.keinBeleg, id, b);
    if (gelegt === 1) return meldung(richtig === 4 ? m.hypotheseTief : m.deutungAlsBeobachtung, id, b);
    if (richtig === 1) return meldung(m.obenBeobachtung, id, b);
    return meldung(gelegt < richtig ? m.deutungTief : m.zuHoch, id, b);
  }
}

function reasonPruefen(task: Pruefen, answer: Answer, props: Props): string | undefined {
  const a = answer as { urteile?: Record<string, Urteil>; entscheidung?: Entscheidung };
  const h = props.hypothesen?.find((x) => x.id === task.hypothese);
  const id = task.belege.find((b) => a.urteile?.[b] !== task.urteile[b]);
  if (id !== undefined) {
    const eintrag = h?.belege.find((x) => x.beleg === id);
    return fuellen(props.texte.falschUrteil ?? "", {
      zeile: zeilenangabe(bausteinVon(props, id), props.texte),
      grund: eintrag?.grund ?? "",
    });
  }
  const gegen = task.belege.find((b) => task.urteile[b] === "widerspricht");
  if (gegen !== undefined && a.entscheidung !== undefined && a.entscheidung !== "halten")
    return props.texte.aendernOderVerwerfen;
  if (gegen !== undefined)
    return fuellen(props.texte.widerspruch ?? "", {
      zeile: zeilenangabe(bausteinVon(props, gegen), props.texte),
    });
  return props.texte.unnoetig;
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const text = zeilen(props.text).map((z) => `- ${z.nr}  ${z.text}`);
  if (task.modus === "bauen") {
    const name = (s: number) =>
      s === 0 ? props.texte.passtNicht : (props.texte.stufen.find((x) => x.stufe === s)?.name ?? String(s));
    return {
      task: [props.texte.bauen, "", ...text, "", ...task.bausteine.map((id) => `- ${satz(props, id)}`)].join("\n"),
      solution: [
        ...task.bausteine.map((id) => `- ${satz(props, id)} → ${name(task.richtig[id] ?? 0)}`),
        ...Object.entries(task.paare ?? {}).map(
          ([d, b]) => `- ${satz(props, d)} – ${name(2)}: ${b.map((x) => satz(props, x)).join(" / ")}`,
        ),
      ].join("\n"),
    };
  }
  const h = props.hypothesen?.find((x) => x.id === task.hypothese);
  const urteil = (u: Urteil) => props.texte.urteile?.find((x) => x.id === u)?.name ?? u;
  const soll = solution(task) as { entscheidung: Entscheidung };
  return {
    task: [
      props.texte.pruefen,
      "",
      h?.text ?? "",
      "",
      ...text,
      "",
      ...task.belege.map((id) => `- ${satz(props, id)}`),
    ].join("\n"),
    solution: [
      ...task.belege.map((id) => `- ${satz(props, id)} → ${urteil(task.urteile[id] ?? "nichts")}`),
      `- ${props.texte.entscheidungen?.find((e) => e.id === soll.entscheidung)?.name ?? soll.entscheidung}`,
    ].join("\n"),
  };
}

export const about = {
  task: "Deutungstreppe: Neben einem Text mit Zeilennummern legt das Kind Bausteine auf die Stufen Beobachtung, Beleg und Deutung (und je nach Aufgabe Hypothese) oder auf „passt nicht“. Im Modus „prüfen“ urteilt es je Beleg, ob er eine Hypothese stützt, ihr widerspricht oder nichts dazu sagt, und entscheidet: halten, ändern (wenn ein anderer Beleg stützt) oder verwerfen (wenn keiner stützt). Dann drückt es „Prüfen“.",
  answer: "Je Baustein die Stufe (oder „passt nicht“), oder die Urteile mit Entscheidung.",
  correct:
    "Jeder Baustein auf seiner Stufe, Fehlgriffe auf „passt nicht“. Jede Deutung, die ein Beleg der Treppe stützt, zählt; bei zwei Ketten muss zu jeder Deutung ihr Beleg gewählt sein. Widerspricht ein Beleg, wird die Hypothese geändert, wenn ein anderer sie stützt, sonst verworfen.",
  mistakes: [
    "Eine Deutung als Beobachtung gelegt, obwohl sie so nicht im Text steht.",
    "Eine Deutung ohne Grundlage im Text oder ein Beleg, der etwas anderes zeigt, auf eine Stufe gelegt.",
  ],
};
