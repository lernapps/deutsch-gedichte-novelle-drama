// Kopie aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Branch work).
// Erweitert für lernapps/apps#1506 (Drama): Modus legen mit fünftem Teil „fallend“ (fallende Handlung) und optionaler
// Marke „retardierendes Moment“. Nur wirksam, wenn Texte bzw. Daten es verlangen; alte Daten bleiben gleich.
// Kopie in lernapps/deutsch-erzaehler-kurzgeschichte-ballade aus deutsch-eine-erzaehlung-schreiben (work, ddf6a3b).
// Erweitert in E22 (lernapps/apps#1497): legen mit `zonenFehlen` — das Kind markiert Teile der Kurve als „fehlt“
// (Kurzgeschichte: keine Einleitung, offenes Ende); nach richtiger Antwort steht, warum das ein Merkmal ist.
// Kopie in lernapps/deutsch-eine-erzaehlung-schreiben aus deutsch-maerchen-fabeln-sagen (work, Commit 5ca4f5c).
// Erweitert in E11 (lernapps/apps#1486): Modi pruefen und vergleichen, Geschichten aus dem Erzählbaukasten (themen),
// Reizwörter aus drei Listen (reizlisten), freie Pläne ohne feste Reihenfolge und die Kurve nach der Antwort.
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Erzaehlkurve.ts. Zuerst gebaut nach K-07
// Erzählkurve (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-07-erzaehlkurve.md).
// Wer kopiert, nennt diese Herkunft, darf Geschichten, Beschriftungen, Bauformen und Marken ergänzen; die vier
// Grundzonen und ihre Reihenfolge bleiben.
//
// Die Logik von Erzaehlkurve.vue: reine Funktionen, die der Build über feste Startwerte testet.
// - legen (Kern): drei bis acht Abschnitte einer Geschichte, gemischt. Antwort: je Abschnitt die Zone, dazu die
//   Reihenfolge im Spannungsaufbau ({ zonen, folge }). Richtig, wenn jede Zone stimmt und die Folge eine erlaubte ist.
// - planen (Kern): Stichworte statt Abschnitten. Antwort: je Stichwort die Zone. Richtig, wenn jedes Stichwort liegt
//   und genau eines am Höhepunkt; Einleitung und Schluss müssen belegt sein, wenn es mindestens vier Stichworte sind
//   (offener Punkt 2 der Beschreibung, hier so entschieden). Dazu läuft der Plan nicht rückwärts: Die Stichworte
//   stehen in den Daten in der Reihenfolge der Geschichte, und kein Stichwort liegt in einer früheren Zone oder im
//   Spannungsaufbau vor einem, das in den Daten vor ihm steht (Fable-Prüfung, Fund 12; Erweiterung über K-07 hinaus).
// - pruefen (E11): Eine Geschichte steht in ihrer Reihenfolge da, eine der vier Zonen fehlt. Antwort: die fehlende Zone.
//   Die Sätze liegen nicht schon in Zonen, sonst sähe man die leere Zone sofort.
// - vergleichen (E11): zwei Fassungen mit denselben Sätzen, in einer steht der Höhepunkt zu früh (versatz weit: gleich
//   nach der Einleitung; knapp: ein oder zwei Sätze zu früh). Antwort: "a" oder "b".

import { baue, type Gruende, type Thema } from "./Erzaehlbaukasten.ts";
import { anders, fuellen, mischen, zufall } from "./Zufall.ts";

export const ZONEN = ["einleitung", "spannungsaufbau", "hoehepunkt", "schluss"] as const;
export type ZoneId = (typeof ZONEN)[number] | "fallend";
/** Alle Teile in ihrer Reihenfolge; „fallend“ nur in fünfteiligen Kurven. */
export const REIHE: readonly ZoneId[] = ["einleitung", "spannungsaufbau", "hoehepunkt", "fallend", "schluss"];

export interface Abschnitt {
  /** @verbatim */
  id: string;
  text: string;
  zone: ZoneId;
  /** Ordnet die Abschnitte innerhalb einer Zone, 1 zuerst. */
  rang: number;
  /** Warum der Abschnitt in diese Zone gehört (für die Rückmeldung). */
  grund: string;
  /** Erweiterung #1506: Dieser Abschnitt ist das retardierende Moment. */
  retardierend?: boolean | undefined;
}

export interface Geschichte {
  /** @verbatim */
  id: string;
  titel: string;
  abschnitte: Abschnitt[];
  /** Weitere erlaubte Reihenfolgen im Spannungsaufbau (Listen von Abschnitt-ids). @verbatim */
  folgen?: string[][] | undefined;
  /** Erweiterung E22: warum ein Teil der Kurve hier fehlt. */
  fehltGrund?: { zone: ZoneId; grund: string }[] | undefined;
}

export interface Plan {
  /** @verbatim */
  id: string;
  /** Die Aufgabe, z. B. „Plane eine Lügengeschichte mit diesen Stichworten“. */
  auftrag: string;
  woerter: string[];
  /** Keine feste Reihenfolge: Jeder Plan mit genau einem Höhepunkt gilt (E11). */
  frei?: boolean | undefined;
  /** Eine mögliche Lösung: je Stichwort in der Reihenfolge von woerter die Zone. */
  muster?: string[] | undefined;
}

export interface Reizliste {
  /** @verbatim */
  id: string;
  /** Die Zone der Musterlösung. */
  zone: string;
  woerter: string[];
}

export interface Zone {
  id: ZoneId;
  name: string;
  frage: string;
}

export interface Texte {
  /** Erweiterung E22 (zonenFehlen): Knopf, mit {zone}; die Rückmeldungen mit {zone}, {frage}; Überschrift der Gründe. */
  leerKnopf?: string | undefined;
  leerFalsch?: string | undefined;
  leerOffen?: string | undefined;
  leerGrund?: string | undefined;
  /** Die Aufgabe, mit {titel} (legen) oder dem Auftrag des Plans (planen). */
  aufgabe: string;
  zonen: Zone[];
  vorrat: string;
  /** Name einer Zone für Screenreader, mit {n}, {zone} und {anzahl}. */
  zone: string;
  /** Platz einer gelegten Karte im Spannungsaufbau, mit {platz} und {von}. */
  platz: string;
  hoch: string;
  runter: string;
  leer: string;
  gelegt: string;
  zurueck: string;
  /** legen: falsche Zone, mit {abschnitt} und {grund}. */
  falschZone: string;
  /** legen: falsche Reihenfolge, mit {abschnitt} und {grund}. */
  falschFolge: string;
  /** planen: eine Zone leer, mit {zone} und {frage}. */
  leereZone: string;
  /** planen: kein oder mehr als ein Höhepunkt. */
  einHoehepunkt: string;
  /** planen: ein Stichwort liegt vor einem, das in der Geschichte vorher kommt, mit {wort} und {vorher}. */
  falschPlanFolge?: string | undefined;
  unbeantwortet: string;
  /** Erweiterung #1506: Frage und Rückmeldung zum retardierenden Moment, mit {abschnitt}. */
  retardKnopf?: string | undefined;
  falschRetard?: string | undefined;
  /** Gründe je Teil, für Geschichten aus dem Baukasten. */
  gruende?: Gruende | undefined;
  /** planen frei: Anfang oder Ende liegt falsch, mit {wort}, {gewaehlt} und {frage}. */
  falschAnker?: string | undefined;
  /** planen frei: Frage hinter jeder Rückmeldung. */
  passtHoehepunkt?: string | undefined;
  /** planen frei: Überschrift der Musterlösung. */
  muster?: string | undefined;
  /** pruefen: Aufschrift der vier Knöpfe, mit {zone}. */
  fehlt?: string | undefined;
  /** pruefen: falsche Zone, mit {gewaehlt} und {frage} (Frage der gewählten Zone). */
  falschFehlt?: string | undefined;
  /** vergleichen: Namen der zwei Fassungen und Aufschrift der Knöpfe. */
  fassungA?: string | undefined;
  fassungB?: string | undefined;
  waehle?: string | undefined;
  /** vergleichen: mit {satz} (der Höhepunkt-Satz). */
  falschVergleich?: string | undefined;
  /** Kurve nach dem Prüfen: Überschrift und Beschreibung mit {e}, {s}, {h}, {z}. */
  deineKurve?: string | undefined;
  deineKurveText?: string | undefined;
}

export type Modus = "legen" | "planen" | "pruefen" | "vergleichen";

export interface Props {
  /** Erweiterung E22: Zonen ohne Abschnitt müssen als „fehlt“ markiert werden. */
  zonenFehlen?: boolean | undefined;
  modus: Modus;
  geschichten?: Geschichte[] | undefined;
  plaene?: Plan[] | undefined;
  themen?: Thema[] | undefined;
  reizlisten?: Reizliste[] | undefined;
  /** vergleichen: wie weit der Höhepunkt nach vorn rückt. */
  versatz?: "weit" | "knapp" | undefined;
  /** Nur diese Geschichten oder Pläne, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  modus: Modus;
  /** id der Geschichte oder des Plans. */
  quelle: string;
  /** Abschnitt-ids (legen) oder Stichworte (planen), gemischt. */
  karten: string[];
  /** legen: je Abschnitt die richtige Zone. */
  richtig: Record<string, ZoneId>;
  /** legen: die erlaubten Reihenfolgen im Spannungsaufbau. */
  folgen: string[][];
  /** Die Geschichte aus dem Baukasten. */
  geschichte?: Geschichte;
  /** planen: keine feste Reihenfolge. */
  frei?: boolean;
  /** planen frei mit festen Plänen: Stichworte, die nur an diese Stelle passen (Anfang und Ende). */
  anker?: Record<string, ZoneId>;
  /** planen: die Zonen der Musterlösung je Stichwort. */
  muster?: Record<string, ZoneId>;
  /** legen mit zonenFehlen: die leeren Zonen. */
  leer?: ZoneId[];
  /** Erweiterung #1506: die id des retardierenden Moments. */
  retardierend?: string;
  /** pruefen: die fehlende Zone. */
  fehlt?: ZoneId;
  /** vergleichen: die zwei Fassungen als Abschnitt-ids, und welche zu früh verrät. */
  fassungen?: string[][];
  frueh?: "a" | "b";
}

export interface PlanAnswer {
  zonen: Record<string, string>;
  /** Die Reihenfolge der Karten im Spannungsaufbau. */
  folge: string[];
  /** Erweiterung E22: als „fehlt“ markierte Zonen. */
  fehlt?: string[];
  /** Erweiterung #1506: als retardierendes Moment markierter Abschnitt. */
  retardierend?: string;
}

/** legen und planen: PlanAnswer; pruefen: eine Zone; vergleichen: "a" oder "b". */
export type Answer = PlanAnswer | string;

const alsPlan = (a: Answer | undefined): PlanAnswer | undefined =>
  typeof a === "object" && a !== null && typeof a.zonen === "object" && Array.isArray(a.folge) ? a : undefined;

const liste = (text: string | undefined) =>
  (text ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

function waehle<T extends { id: string }>(
  alle: readonly T[],
  auswahl: string | undefined,
  next: () => number,
): T | undefined {
  const nur = liste(auswahl);
  const kandidaten = nur.length === 0 ? alle : alle.filter((x) => nur.includes(x.id));
  return kandidaten[Math.floor(next() * kandidaten.length)] ?? kandidaten[0];
}

const ordne = (abschnitte: readonly Abschnitt[]) =>
  [...abschnitte].sort((a, b) => REIHE.indexOf(a.zone) - REIHE.indexOf(b.zone) || a.rang - b.rang);

function geschichteVon(props: Props, next: () => number): Geschichte | undefined {
  if (props.themen !== undefined && props.themen.length > 0) {
    const g = props.texte.gruende ?? { einleitung: "", problem: "", steigerung: "", hoehepunkt: "", schluss: "" };
    return baue(props.themen, liste(props.auswahl), g, next);
  }
  return waehle(props.geschichten ?? [], props.auswahl, next);
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  if (props.modus === "planen") {
    if (props.reizlisten !== undefined && props.reizlisten.length > 0) {
      const gezogen = props.reizlisten.map((l) => ({
        wort: l.woerter[Math.floor(next() * l.woerter.length)] ?? "",
        zone: l.zone as ZoneId,
      }));
      return {
        modus: "planen",
        quelle: "reizwoerter",
        karten: mischen(
          gezogen.map((g) => g.wort),
          next,
        ),
        richtig: {},
        folgen: [],
        frei: true,
        muster: Object.fromEntries(gezogen.map((g) => [g.wort, g.zone])),
      };
    }
    const plan = waehle(props.plaene ?? [], props.auswahl, next);
    const muster = plan?.muster;
    return {
      modus: "planen",
      quelle: plan?.id ?? "",
      karten: mischen(plan?.woerter ?? [], next),
      richtig: {},
      // die Reihenfolge der Daten: ein guter Beispielplan für die Lösung
      folgen: [[...(plan?.woerter ?? [])]],
      ...(plan?.frei
        ? {
            frei: true,
            muster: Object.fromEntries((plan.woerter ?? []).map((w, i) => [w, (muster?.[i] ?? "schluss") as ZoneId])),
            anker: Object.fromEntries(
              (plan.woerter ?? []).flatMap((w, i) =>
                muster?.[i] === "einleitung" || muster?.[i] === "schluss" ? [[w, muster[i] as ZoneId]] : [],
              ),
            ),
          }
        : {}),
    };
  }
  const g = geschichteVon(props, next);
  // den zweiten Einleitungssatz braucht nur das Prüfen
  const abschnitte = (g?.abschnitte ?? []).filter((a) => a.id !== "e2");
  const ordnung = ordne(abschnitte);
  const ausBaukasten = props.themen !== undefined && g !== undefined ? { geschichte: g } : {};
  if (props.modus === "pruefen") {
    const fehlt = ZONEN[Math.floor(next() * ZONEN.length)] ?? "schluss";
    return {
      modus: "pruefen",
      quelle: g?.id ?? "",
      // immer vier Sätze, sonst verriete die Zahl den fehlenden Teil: eine Steigerung, ohne Spannungsaufbau zwei Sätze
      // Einleitung
      karten: ordne(g?.abschnitte ?? [])
        .filter((a) => a.zone !== fehlt && (a.id !== "e2" || fehlt === "spannungsaufbau"))
        .filter((a, _i, alle) => !/^s\d$/.test(a.id) || a.id === alle.find((x) => /^s\d$/.test(x.id))?.id)
        .map((a) => a.id),
      richtig: {},
      folgen: [],
      fehlt,
      ...ausBaukasten,
    };
  }
  if (props.modus === "vergleichen") {
    const gut = ordnung.map((a) => a.id);
    const h = gut.indexOf("h") >= 0 ? gut.indexOf("h") : ordnung.findIndex((a) => a.zone === "hoehepunkt");
    const hid = gut[h] ?? "";
    const ohne = gut.filter((id) => id !== hid);
    // weit: gleich nach der Einleitung; knapp: ein oder zwei Sätze vor der richtigen Stelle
    const ziel = props.versatz === "knapp" ? Math.max(2, h - 1 - Math.floor(next() * 2)) : 1;
    const frueher = [...ohne.slice(0, ziel), hid, ...ohne.slice(ziel)];
    const frueh = next() < 0.5 ? "a" : "b";
    return {
      modus: "vergleichen",
      quelle: g?.id ?? "",
      karten: gut,
      richtig: {},
      folgen: [],
      fassungen: frueh === "a" ? [frueher, gut] : [gut, frueher],
      frueh,
      ...ausBaukasten,
    };
  }
  const folge = ordnung.filter((a) => a.zone === "spannungsaufbau").map((a) => a.id);
  return {
    modus: "legen",
    quelle: g?.id ?? "",
    karten: anders(
      ordnung.map((a) => a.id),
      next,
    ),
    richtig: Object.fromEntries(abschnitte.map((a) => [a.id, a.zone])),
    folgen: [folge, ...(g?.folgen ?? [])],
    ...(props.zonenFehlen ? { leer: ZONEN.filter((z) => !abschnitte.some((a) => a.zone === z)) } : {}),
    ...(abschnitte.some((a) => a.retardierend)
      ? { retardierend: abschnitte.find((a) => a.retardierend)?.id ?? "" }
      : {}),
    ...ausBaukasten,
  };
}

const gleich = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** planen: die erste Regel, die die Antwort bricht, oder keine. */
export function planFehler(
  task: Task,
  answer: PlanAnswer,
):
  | { art: "leer"; zone: ZoneId }
  | { art: "hoehepunkt" }
  | { art: "anker"; wort: string }
  | { art: "folge"; wort: string; vorher: string }
  | undefined {
  const belegt = (zone: ZoneId) => task.karten.filter((w) => answer.zonen[w] === zone).length;
  if (task.karten.some((w) => !(ZONEN as readonly string[]).includes(answer.zonen[w] ?? "")))
    return { art: "leer", zone: "einleitung" };
  if (belegt("hoehepunkt") !== 1) return { art: "hoehepunkt" };
  if (task.karten.length >= 4)
    for (const zone of ["einleitung", "schluss"] as const) if (belegt(zone) === 0) return { art: "leer", zone };
  const anker = task.karten.find((w) => task.anker?.[w] !== undefined && answer.zonen[w] !== task.anker[w]);
  if (anker !== undefined) return { art: "anker", wort: anker };
  if (task.frei) return undefined;
  // die Reihenfolge der Geschichte: Zone und Platz im Spannungsaufbau dürfen nicht rückwärts laufen
  const soll = task.folgen[0] ?? [];
  const folge = Array.isArray(answer.folge) ? answer.folge : [];
  const rang = (w: string) => {
    const z = REIHE.indexOf(answer.zonen[w] as ZoneId);
    const p = folge.indexOf(w);
    return z * 100 + (z === 1 && p >= 0 ? p : 0);
  };
  for (let i = 1; i < soll.length; i++)
    for (let j = 0; j < i; j++) {
      const wort = soll[i];
      const vorher = soll[j];
      if (wort !== undefined && vorher !== undefined && rang(wort) < rang(vorher))
        return { art: "folge", wort, vorher };
    }
  return undefined;
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (task.modus === "pruefen") return answer === task.fehlt;
  if (task.modus === "vergleichen") return answer === task.frueh;
  const a = alsPlan(answer);
  if (a === undefined) return false;
  if (task.modus === "planen") return planFehler(task, a) === undefined;
  if (!task.karten.every((id) => a.zonen[id] === task.richtig[id])) return false;
  if (task.leer !== undefined && !gleich([...task.leer].sort(), [...(a.fehlt ?? [])].sort())) return false;
  if (task.retardierend !== undefined && a.retardierend !== task.retardierend) return false;
  return task.folgen.some((f) => gleich(f, a.folge));
}

export function solution(task: Task): Answer {
  if (task.modus === "pruefen") return task.fehlt ?? "";
  if (task.modus === "vergleichen") return task.frueh ?? "";
  if (task.modus === "planen") {
    if (task.muster !== undefined) {
      const zonen: Record<string, string> = { ...task.muster };
      return { zonen, folge: task.karten.filter((w) => zonen[w] === "spannungsaufbau") };
    }
    // das erste Wort in die Einleitung, das letzte in den Schluss, das vorletzte an den Höhepunkt, der Rest dazwischen
    const w = task.folgen[0] ?? task.karten;
    const zonen: Record<string, string> = {};
    w.forEach((wort, i) => {
      zonen[wort] =
        i === 0
          ? "einleitung"
          : i === w.length - 1 && w.length >= 3
            ? "schluss"
            : i === w.length - 2 || w.length === 2
              ? "hoehepunkt"
              : "spannungsaufbau";
    });
    return { zonen, folge: w.filter((x) => zonen[x] === "spannungsaufbau") };
  }
  return {
    zonen: { ...task.richtig },
    folge: [...(task.folgen[0] ?? [])],
    ...(task.leer === undefined ? {} : { fehlt: [...task.leer] }),
    ...(task.retardierend === undefined ? {} : { retardierend: task.retardierend }),
  };
}

export function wrong(task: Task): Answer {
  if (task.modus === "pruefen") return ZONEN.find((z) => z !== task.fehlt) ?? "";
  if (task.modus === "vergleichen") return task.frueh === "a" ? "b" : "a";
  if (task.modus === "planen") {
    const zonen = Object.fromEntries(task.karten.map((w) => [w, "hoehepunkt"]));
    return { zonen, folge: [] };
  }
  const antwort = solution(task) as PlanAnswer;
  const erster = task.karten.find((id) => task.richtig[id] !== "schluss") ?? task.karten[0];
  if (erster !== undefined) antwort.zonen[erster] = "schluss";
  antwort.folge = antwort.folge.filter((id) => id !== erster);
  return antwort;
}

export function abschnitteVon(task: Task, props: Props): Abschnitt[] {
  return (task.geschichte ?? (props.geschichten ?? []).find((x) => x.id === task.quelle))?.abschnitte ?? [];
}

/** Die Punkte der Kurve, wie die Antwort sie ergibt: je Karte ein Punkt, die Höhe nach ihrer Zone (viewBox 400×120). */
export function kurvenPunkte(zonen: Record<string, string>): { x: number; y: number }[] {
  const n = Object.values(zonen);
  const zahl = (z: ZoneId) => n.filter((v) => v === z).length;
  const s = zahl("spannungsaufbau");
  const hoehen = [
    ...Array<number>(zahl("einleitung")).fill(100),
    ...Array.from({ length: s }, (_, i) => Math.round(90 - (i + 1) * (55 / s))),
    ...Array<number>(zahl("hoehepunkt")).fill(15),
    ...Array.from({ length: zahl("fallend") }, (_, i) => Math.min(95, 45 + i * 25)),
    ...Array.from({ length: zahl("schluss") }, (_, i) => Math.min(100, 75 + i * 20)),
  ];
  const schritt = hoehen.length > 1 ? 380 / (hoehen.length - 1) : 0;
  return hoehen.map((y, i) => ({ x: Math.round(10 + i * schritt), y }));
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  if (task.modus === "pruefen") {
    if (answer === task.fehlt) return undefined;
    const z = props.texte.zonen.find((x) => x.id === answer);
    return fuellen(props.texte.falschFehlt ?? "", { gewaehlt: z?.name ?? "", frage: z?.frage ?? "" });
  }
  if (task.modus === "vergleichen") {
    if (answer === task.frueh) return undefined;
    const h = abschnitteVon(task, props).find((a) => a.zone === "hoehepunkt");
    return fuellen(props.texte.falschVergleich ?? "", { satz: h?.text ?? "" });
  }
  const plan = alsPlan(answer);
  if (plan === undefined) return undefined;
  const nachfrage = (m: string) =>
    task.frei && props.texte.passtHoehepunkt ? `${m} ${props.texte.passtHoehepunkt}` : m;
  if (task.modus === "planen") {
    const f = planFehler(task, plan);
    if (f === undefined) return undefined;
    if (f.art === "hoehepunkt") return nachfrage(props.texte.einHoehepunkt);
    if (f.art === "anker") {
      const zone = props.texte.zonen.find((z) => z.id === plan.zonen[f.wort]);
      return fuellen(props.texte.falschAnker ?? "", {
        wort: f.wort,
        gewaehlt: zone?.name ?? "",
        frage: zone?.frage ?? "",
      });
    }
    if (f.art === "folge")
      return fuellen(props.texte.falschPlanFolge ?? props.texte.falschFolge, {
        wort: f.wort,
        vorher: f.vorher,
        abschnitt: f.wort,
        grund: "",
      });
    const zone = props.texte.zonen.find((z) => z.id === f.zone);
    return nachfrage(fuellen(props.texte.leereZone, { zone: zone?.name ?? f.zone, frage: zone?.frage ?? "" }));
  }
  const abschnitte = abschnitteVon(task, props);
  const abschnitt = (id: string) => abschnitte.find((a) => a.id === id);
  const falsch = task.karten.find((id) => plan.zonen[id] !== task.richtig[id]);
  if (falsch !== undefined) {
    const a = abschnitt(falsch);
    const gewaehlt = props.texte.zonen.find((z) => z.id === plan.zonen[falsch])?.name ?? "";
    return fuellen(props.texte.falschZone, { abschnitt: a?.text ?? "", grund: a?.grund ?? "", gewaehlt });
  }
  if (task.leer !== undefined) {
    const markiert = plan.fehlt ?? [];
    const zu = markiert.find((z) => !task.leer?.includes(z as ZoneId));
    const offen = task.leer.find((z) => !markiert.includes(z));
    const zone = props.texte.zonen.find((z) => z.id === zu);
    if (zu !== undefined)
      return fuellen(props.texte.leerFalsch ?? "", { zone: zone?.name ?? "", frage: zone?.frage ?? "" });
    if (offen !== undefined) return props.texte.leerOffen;
  }
  if (task.retardierend !== undefined && plan.retardierend !== task.retardierend) {
    if ((plan.retardierend ?? "") === "") return props.texte.unbeantwortet;
    return fuellen(props.texte.falschRetard ?? "", { abschnitt: abschnitt(plan.retardierend ?? "")?.text ?? "" });
  }
  // die Zonen stimmen, die Reihenfolge im Spannungsaufbau nicht: der erste Abschnitt am falschen Platz
  const soll = task.folgen[0] ?? [];
  const i = plan.folge.findIndex((id, index) => id !== soll[index]);
  const a = abschnitt(plan.folge[i < 0 ? 0 : i] ?? "");
  return fuellen(props.texte.falschFolge, { abschnitt: a?.text ?? "", grund: a?.grund ?? "" });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const name = (zone: string) => props.texte.zonen.find((z) => z.id === zone)?.name ?? zone;
  if (task.modus === "planen") {
    const plan = (props.plaene ?? []).find((p) => p.id === task.quelle);
    const muster = solution(task) as PlanAnswer;
    return {
      task: [
        fuellen(props.texte.aufgabe, { titel: plan?.auftrag ?? "" }),
        "",
        ...task.karten.map((w) => `- ${w}`),
      ].join("\n"),
      solution: [
        ...(task.frei && props.texte.muster ? [props.texte.muster, ""] : []),
        ...Object.entries(muster.zonen).map(([w, z]) => `- ${w} → ${name(z)}`),
      ].join("\n"),
    };
  }
  const g = task.geschichte ?? (props.geschichten ?? []).find((x) => x.id === task.quelle);
  const text = (id: string) => g?.abschnitte.find((a) => a.id === id)?.text ?? id;
  const kopf = fuellen(props.texte.aufgabe, { titel: g?.titel ?? "" });
  if (task.modus === "pruefen") {
    return {
      task: [kopf, "", ...task.karten.map((id) => `- ${text(id)}`)].join("\n"),
      solution: name(task.fehlt ?? ""),
    };
  }
  if (task.modus === "vergleichen") {
    const fassung = (i: number) => (task.fassungen?.[i] ?? []).map(text).join(" ");
    return {
      task: [
        kopf,
        "",
        `${props.texte.fassungA ?? "A"}: ${fassung(0)}`,
        "",
        `${props.texte.fassungB ?? "B"}: ${fassung(1)}`,
      ].join("\n"),
      solution: task.frueh === "a" ? (props.texte.fassungA ?? "A") : (props.texte.fassungB ?? "B"),
    };
  }
  const ordnung = REIHE.flatMap((z) =>
    z === "spannungsaufbau" ? (task.folgen[0] ?? []) : task.karten.filter((id) => task.richtig[id] === z),
  );
  return {
    task: [kopf, "", ...task.karten.map((id) => `- ${text(id)}`)].join("\n"),
    solution: ordnung
      .map(
        (id) =>
          `- ${name(task.richtig[id] ?? "")}: ${text(id)}${id === task.retardierend ? " (retardierendes Moment)" : ""}`,
      )
      .join("\n"),
  };
}

export const about = {
  task: "Erzählkurve: Einleitung, Spannungsaufbau, Höhepunkt und Schluss. Das Kind legt Sätze einer Geschichte oder Stichworte in die Zonen, nennt die fehlende Zone oder wählt von zwei Fassungen die, die den Höhepunkt zu früh verrät. Dann drückt es „Prüfen“.",
  answer: "Je Satz oder Stichwort die Zone, die fehlende Zone oder eine der zwei Fassungen.",
  correct:
    "Legen: jede Zone und die Reihenfolge im Spannungsaufbau stimmen. Planen: jedes Stichwort hat einen Platz, genau eines am Höhepunkt, Einleitung und Schluss ab vier Stichworten. Sonst: die fehlende Zone oder die Fassung mit dem zu frühen Höhepunkt.",
  mistakes: [
    "Ein Satz, der erst das Problem größer macht, an den Höhepunkt gelegt.",
    "Die Steigerungen in falscher Reihenfolge.",
  ],
};
