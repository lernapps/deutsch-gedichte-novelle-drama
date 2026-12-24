// Der Stilbaukasten (lernapps/apps#1506): baut Sätze mit genau einer rhetorischen Figur. Die Muster der Figur stehen in
// [eckigen Klammern]; die Komponente unterstreicht sie nach dem Prüfen. Alle Sätze sind für die App erfunden.

import { mischen } from "./Zufall.ts";

export type Figur = "anapher" | "alliteration" | "klimax" | "antithese" | "frage";

export const FIGUREN: readonly Figur[] = ["anapher", "alliteration", "klimax", "antithese", "frage"];

export interface Segment {
  text: string;
  muster: boolean;
}

/** Anapher: ein Anfang und dreimal etwas anderes. Die Ergänzungen eines Bauplans haben verschiedene Anlaute. */
export interface AnapherPlan {
  anfang: string;
  normal: readonly string[];
  quatsch: readonly string[];
}

export const ANAPHERN: readonly AnapherPlan[] = [
  {
    anfang: "Du hast",
    normal: ["gelacht", "zugehört", "nachgefragt", "mitgemacht", "aufgeräumt", "vorgelesen"],
    quatsch: ["mit der Socke geredet", "den Toaster umarmt", "eine Gurke getröstet"],
  },
  {
    anfang: "Ich denke an",
    normal: ["das Meer", "die Schule", "unseren Hof", "jeden Abend", "meine Oma", "den Zug"],
    quatsch: ["die fliegende Kuh", "den singenden Käse", "den Elefanten im Keller"],
  },
  {
    anfang: "Ohne",
    normal: ["Licht", "Gruß", "Jacke", "Plan", "Mut", "Eile"],
    quatsch: ["Gurkenhut", "Schuhe aus Käse", "Toaster in der Tasche"],
  },
  {
    anfang: "Jeden Tag",
    normal: ["Nudeln", "Reis", "Brot", "Suppe", "Kartoffeln", "Äpfel"],
    quatsch: ["Kerzenwachs", "Sandkuchen", "Gurkeneis"],
  },
];

export const ALLITERATIONEN: readonly string[] = [
  "[G]raue [G]änse [g]leiten [g]egen [G]ärten.",
  "[H]elle [H]äuser [h]ocken [h]inter [H]ecken.",
  "[T]ief im [T]al [t]räumt ein [T]eich.",
  "[N]eun [n]asse [N]etze [n]ahe der [N]ordsee.",
  "[B]lasse [B]lüten [b]eben [b]eim [B]ach.",
  "[R]ote [R]osen [r]anken [r]ings ums [R]athaus.",
  "[F]ahle [F]elder [f]rieren [f]ern vom [F]luss.",
  "[Z]ehn [z]ahme [Z]iegen [z]iehen [z]um [Z]aun.",
  "[M]ilde [M]orgenluft [m]acht [m]üde [M]änner [m]unter.",
  "[K]leine [K]atzen [k]ratzen [k]eine [K]issen.",
  "[W]ilde [W]ellen [w]iegen [w]eiße [W]racks.",
  "[S]anft [s]ummt die [S]onne über [s]attem [S]and.",
  "[L]eise [l]iegt [L]icht auf [l]angem [L]and.",
  "[D]icke [D]ampfer [d]ösen [d]ort im [D]unst.",
  "[B]raune [B]ären [b]rummen [b]ei [B]irken.",
  "[F]rische [F]orellen [f]litzen [f]lussabwärts.",
];
export const ALLITERATIONEN_QUATSCH: readonly string[] = [
  "[D]icke [D]ackel [d]ichten [d]ienstags [D]ramen.",
  "[K]luge [K]akteen [k]ochen [k]alten [K]akao.",
];

export const KLIMAXE: readonly string[] = [
  "Er [bat], [flehte] und [schrie] um Hilfe.",
  "Diese Worte [kränken], [verletzen] und [zerreißen] mich.",
  "Aus einem [Tropfen] wurde ein [Bach] und bald ein [Strom] von Tränen.",
  "Sie [ging], [lief] und [rannte] um ihr Leben.",
  "Verloren hat er [Geld], [Haus] und am Ende die [Familie].",
  "Ein [Flüstern] wurde zum [Rufen], das Rufen zum [Aufschrei].",
  "Erst [tropfte] es, dann [goss] es, am Ende [stand die Straße unter Wasser].",
  "Sie war [müde], dann [erschöpft], schließlich [völlig am Ende].",
  "Zuerst war es nur ein [Kratzer], bald ein [Riss], zuletzt [brach die ganze Mauer].",
  "Das Baby [wimmerte], dann [weinte] es, schließlich [schrie es aus vollem Hals].",
  "Davon sprach erst [das Dorf], bald [die Stadt], schließlich [die ganze Welt].",
  "Zuerst ein leises [Knistern], dann [prasselnde Flammen], zuletzt [stand das Haus in Feuer].",
];
export const KLIMAXE_QUATSCH: readonly string[] = [
  "Die Schnecke [kroch], [lief], [raste] über den Teller.",
  "Erst [quietschte] der Toaster, dann [fauchte] er, am Ende [brüllte er wie ein Löwe].",
  "Die Gurke war zuerst [beleidigt], bald [empört], schließlich [außer sich vor Wut].",
];

export const ANTITHESEN: readonly string[] = [
  "Manche [bauen] auf, was andere [einreißen].",
  "[Lang] ist der Weg, [kurz] ist die Rast.",
  "Er kam als [Freund] und ging als [Gegner].",
  "Was mich [festhält], das [lässt] dich [los].",
  "Morgens voller [Mut], voller [Zweifel] am Abend.",
  "Seine Worte klingen [süß], doch [bitter] sind die Taten.",
  "[Arm] an Geld, doch [reich] an Freunden.",
  "Der Tag war [laut], die Nacht blieb [stumm].",
  "Außen [lachte] er, innen [weinte] er.",
  "Gestern noch [reich], heute [bettelarm].",
  "[Groß] war die Hoffnung, [klein] der Lohn.",
  "Sommers [glüht] der Hof, doch winters [friert] der Brunnen.",
  "Er redet von [Frieden] und bereitet den [Streit] vor.",
  "[Oben] wird gefeiert, während man [unten] hungert.",
];
export const ANTITHESEN_QUATSCH: readonly string[] = [
  "Die Schnecke träumt von [Eile] und kriecht in aller [Ruhe].",
  "Der Eisbär [schwitzt], während das Kamel [friert].",
];

export const FRAGEN: readonly string[] = [
  "Kann man so etwas einfach hinnehmen[?]",
  "Wem sollte das noch nützen[?]",
  "Sind wir denn aus Stein[?]",
  "Wo bliebe da die Gerechtigkeit[?]",
  "Muss erst alles brennen, bevor jemand kommt[?]",
  "Wann, wenn nicht jetzt[?]",
  "Glaubt das wirklich noch jemand[?]",
  "Wer würde da nicht lachen[?]",
  "Soll das etwa gerecht sein[?]",
  "Haben wir nicht lange genug gewartet[?]",
  "Ist das nicht das Schönste auf der Welt[?]",
  "Wie oft muss ich das noch sagen[?]",
  "Wer will schon im Regen stehen[?]",
  "Ist ein Sommer ohne Eis überhaupt ein Sommer[?]",
];
export const FRAGEN_QUATSCH: readonly string[] = [
  "Wer möchte nicht mit einem Toaster tanzen[?]",
  "Gibt es etwas Traurigeres als eine einsame Socke[?]",
];

/** Wie oft ein Satz Quatsch ist. */
export const QUATSCH = 1 / 7;

const aus = <T>(l: readonly T[], next: () => number): T => l[Math.floor(next() * l.length)] as T;

/** Ein Satz der Figur, mit den Mustern in [eckigen Klammern]. */
export function baue(figur: Figur, next: () => number): string {
  const quatsch = next() < QUATSCH;
  if (figur === "anapher") {
    const plan = aus(ANAPHERN, next);
    const drei = mischen(plan.normal, next).slice(0, 3);
    if (quatsch) drei[2] = aus(plan.quatsch, next);
    const klein = plan.anfang.charAt(0).toLowerCase() + plan.anfang.slice(1);
    return `[${plan.anfang}] ${drei[0]}, [${klein}] ${drei[1]}, [${klein}] ${drei[2]}.`;
  }
  if (figur === "alliteration") return aus(quatsch ? ALLITERATIONEN_QUATSCH : ALLITERATIONEN, next);
  if (figur === "klimax") return aus(quatsch ? KLIMAXE_QUATSCH : KLIMAXE, next);
  if (figur === "antithese") return aus(quatsch ? ANTITHESEN_QUATSCH : ANTITHESEN, next);
  return aus(quatsch ? FRAGEN_QUATSCH : FRAGEN, next);
}

/** Zerlegt einen Satz in Stücke; `muster` sind die Stücke in eckigen Klammern. */
export function segmente(satz: string): Segment[] {
  return satz
    .split(/(\[[^\]]*\])/)
    .filter(Boolean)
    .map((t) => (t.startsWith("[") ? { text: t.slice(1, -1), muster: true } : { text: t, muster: false }));
}

export const klartext = (satz: string): string => satz.replace(/[[\]]/g, "");
