// Versbaukasten, eigenes Modul dieses Issues (lernapps/apps#1506): Wörter mit Silben und fester Betonung, Baupläne für
// Verse in den vier Versmaßen. Jeder Baustein eines Bauplans hat dieselbe Betonung wie die anderen in seinem Platz,
// deshalb ergibt jede Auswahl einen Vers mit bekanntem Muster. Schreibweise: Wörter mit Leerzeichen, Silben mit „-“,
// die betonte Silbe mit „*“ davor. Einsilbige Nomen und Verben stehen nur betont, Artikel, Präpositionen und „und“ nur
// unbetont.

import { mischen, zufall } from "./Zufall.ts";

export type Fuss = "jambus" | "trochaeus" | "daktylus" | "anapaest";
export const FUESSE: readonly Fuss[] = ["jambus", "trochaeus", "daktylus", "anapaest"];

export const MUSTER: Record<Fuss, readonly boolean[]> = {
  jambus: [false, true],
  trochaeus: [true, false],
  daktylus: [true, false, false],
  anapaest: [false, false, true],
};

export interface Silbe {
  text: string;
  betont: boolean;
  /** Das ganze Wort, zu dem die Silbe gehört. */
  wort: string;
  /** Die Silbe ist das ganze Wort. */
  einsilbig: boolean;
  anfang: boolean;
}

/** Zerlegt die Schreibweise in Silben; `anfang` ist die erste Silbe eines Worts. */
export function silben(vers: string): Silbe[] {
  return vers.split(" ").flatMap((w) => {
    const teile = w.split("-");
    const wort = teile
      .map((t) => t.replace("*", ""))
      .join("")
      .replace(/[.,;:!?„“]/g, "");
    return teile.map((t, i) => ({
      anfang: i === 0,
      text: t.replace("*", ""),
      betont: t.startsWith("*") || t.startsWith("„*"),
      wort,
      einsilbig: teile.length === 1,
    }));
  });
}

/** Passt das Muster durchgehend zum Versfuß? Am Ende darf der letzte Fuß unvollständig sein oder eine Silbe überstehen. */
export function passt(betonung: readonly boolean[], fuss: Fuss): boolean {
  const f = MUSTER[fuss];
  return betonung.length >= 2 * f.length - 1 && betonung.every((b, i) => b === f[i % f.length]);
}

export function fussVon(betonung: readonly boolean[]): Fuss | undefined {
  return FUESSE.find((f) => passt(betonung, f));
}

/** Ein Platz im Bauplan: Angebote gleicher Betonung; `quatsch` sind die selteneren, absurden. */
export interface Platz {
  normal: readonly string[];
  quatsch?: readonly string[] | undefined;
}

export interface Bauplan {
  fuss: Fuss;
  plaetze: readonly Platz[];
}

const p = (normal: string[], quatsch?: string[]): Platz => ({ normal, quatsch });
const fest = (s: string): Platz => p([s]);

export const BAUPLAENE: readonly Bauplan[] = [
  {
    fuss: "jambus",
    plaetze: [
      fest("Die"),
      p(["*Mut-ter", "*Tan-te", "*Schwes-ter", "*Kat-ze"], ["*Gur-ke", "*So-cke", "*Schne-cke"]),
      p([
        "*singt ein *fro-hes *Lied.",
        "*malt ein *bun-tes *Bild.",
        "*liest ein *di-ckes *Buch.",
        "*kennt ein *neu-es *Spiel.",
      ]),
    ],
  },
  {
    fuss: "jambus",
    plaetze: [
      p(["Am *A-bend", "Im *Win-ter", "Im *Som-mer", "Im *Ne-bel"]),
      p(["*ruht", "*schweigt", "*träumt"]),
      p(["der *Wald.", "der *See.", "der *Hund.", "der *Park."], ["der *Toast."]),
    ],
  },
  {
    fuss: "trochaeus",
    plaetze: [
      p(["*Kin-der", "*Tan-ten", "*On-kel", "*Nach-barn"], ["*Kat-zen", "*Gur-ken", "*So-cken"]),
      p([
        "*tan-zen *ger-ne *Wal-zer.",
        "*le-sen *a-bends *Bü-cher.",
        "*ma-len *mor-gens *Bil-der.",
        "*sin-gen *lei-se *Lie-der.",
      ]),
    ],
  },
  {
    fuss: "trochaeus",
    plaetze: [
      p(["*Kin-der", "*Tan-ten", "*Nach-barn"], ["*En-ten", "*So-cken"]),
      p(["*war-ten", "*la-chen", "*tur-nen"]),
      p(["*heu-te *lan-ge.", "*ger-ne *drau-ßen.", "*mor-gens *lei-se."]),
    ],
  },
  {
    fuss: "daktylus",
    plaetze: [
      p(["*Fröh-li-che", "*Lus-ti-ge", "*Mu-ti-ge", "*Flei-ßi-ge"]),
      p(["*Kin-der", "*En-ten", "*Tan-ten"], ["*Nu-deln", "*So-cken"]),
      p(["im *Re-gen.", "im *Gar-ten.", "am *U-fer.", "im *Schat-ten."]),
    ],
  },
  {
    fuss: "daktylus",
    plaetze: [
      p(["*Mor-gens", "*A-bends", "*Sonn-tags"]),
      p(["spa-*zie-ren", "mar-*schie-ren"]),
      p(["die *En-ten", "die *Tan-ten", "die *Kin-der"], ["die *Gur-ken", "die *So-cken"]),
      p(["im *Gar-ten.", "am *U-fer.", "im *Re-gen."]),
    ],
  },
  {
    fuss: "anapaest",
    plaetze: [
      fest("Und die"),
      p(["*Kat-ze", "*Tan-te", "*Schwes-ter"], ["*Gur-ke", "*So-cke"]),
      p(["spa-*ziert", "mar-*schiert"]),
      p(["in den *Park.", "in den *Wald.", "in den *Hof."]),
    ],
  },
  {
    fuss: "anapaest",
    plaetze: [
      fest("Und der"),
      p(["*Hund", "*Koch", "*Bär"], ["*Toast", "*Topf"]),
      p(["in dem *Korb", "in dem *Bett", "auf dem *Stuhl"]),
      p(["bei der *Tür.", "an der *Wand.", "in dem *Haus."]),
    ],
  },
  {
    fuss: "anapaest",
    plaetze: [
      fest("In der *Nacht"),
      p(["auf dem *Dach", "auf dem *Baum", "auf dem *Zaun"]),
      p(["an dem *Teich.", "an dem *Turm.", "bei dem *See."]),
    ],
  },
  {
    fuss: "jambus",
    plaetze: [
      fest("Und"),
      p(["*Kat-zen", "*Kin-der", "*Tan-ten"]),
      p(["*schla-fen *gern.", "*la-chen *laut.", "*war-ten *lang."]),
    ],
  },
  {
    fuss: "trochaeus",
    plaetze: [
      p(["*Mor-gens", "*A-bends", "*Sonn-tags"]),
      p(["*ru-hen", "*war-ten"]),
      p(["*al-le *Nach-barn.", "*vie-le *Kin-der."]),
    ],
  },
  {
    fuss: "anapaest",
    plaetze: [
      p(["Auf dem *Dach", "Auf dem *Baum", "Auf dem *Zaun"]),
      p(["an dem *Haus.", "bei dem *Turm.", "an dem *Teich."]),
    ],
  },
  {
    fuss: "jambus",
    plaetze: [
      fest("Wir"),
      p(["*sin-gen", "*ba-den", "*ru-hen", "*war-ten"]),
      p(["*gern am *See.", "*heut im *Park.", "*oft zu *Haus."]),
    ],
  },
];

function waehle<T>(liste: readonly T[], next: () => number): T {
  return liste[Math.floor(next() * liste.length)] as T;
}

/** Ein Vers aus dem Bauplan in der Schreibweise mit Silben und Betonungen. Etwa einer von sieben ist absurd. */
export function baue(plan: Bauplan, next: () => number): string {
  const absurd = next() < 1 / 7;
  const mitQuatsch = plan.plaetze.flatMap((pl, i) => (pl.quatsch ? [i] : []));
  const platz = absurd && mitQuatsch.length > 0 ? waehle(mitQuatsch, next) : -1;
  return plan.plaetze
    .map((pl, i) => waehle(i === platz ? (pl.quatsch as readonly string[]) : pl.normal, next))
    .join(" ");
}

/** Ein Vers im gegebenen Versfuß. */
export function vers(fuss: Fuss, next: () => number): string {
  return baue(
    waehle(
      BAUPLAENE.filter((b) => b.fuss === fuss),
      next,
    ),
    next,
  );
}

/** Vier Verse zum selben Thema, je einer pro Versfuß (für das Umbauen). */
export interface Familie {
  thema: string;
  verse: Record<Fuss, string>;
}

export const FAMILIEN: readonly Familie[] = [
  {
    thema: "die Katze im Garten",
    verse: {
      jambus: "Die *Kat-ze *läuft im *Gar-ten.",
      trochaeus: "*Kat-zen *lau-fen *gern im *Gar-ten.",
      daktylus: "*Lus-ti-ge *Kat-zen im *Gar-ten.",
      anapaest: "Und die *Kat-ze spa-*ziert in den *Gar-ten.",
    },
  },
  {
    thema: "die Kinder im Regen",
    verse: {
      jambus: "Die *Kin-der *spie-len *froh.",
      trochaeus: "*Kin-der *spie-len *ger-ne *drau-ßen.",
      daktylus: "*Fröh-li-che *Kin-der im *Re-gen.",
      anapaest: "Und die *Kin-der ver-*schwan-den im *Haus.",
    },
  },
  {
    thema: "den Abend am See",
    verse: {
      jambus: "Am *A-bend *ruht der *See.",
      trochaeus: "*A-bends *ruht der *stil-le *Wei-her.",
      daktylus: "*A-bends am *U-fer im *Schat-ten.",
      anapaest: "In der *Ru-he am *See in der *Nacht.",
    },
  },
  {
    thema: "die Ente am Ufer",
    verse: {
      jambus: "Die *En-te *schläft im *Schilf.",
      trochaeus: "*En-ten *schwim-men *lei-se *wei-ter.",
      daktylus: "*Mor-gens spa-*zie-ren die *En-ten.",
      anapaest: "Und die *En-te ent-*kam in den *Teich.",
    },
  },
];

export function mischeFuesse(seed: number): Fuss[] {
  return mischen(FUESSE, zufall(seed));
}
