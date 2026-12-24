<!-- Kopie aus lernapps/deutsch-figuren-und-innere-welt für lernapps/apps#1506, unverändert. -->
<script setup lang="ts">
// Figurenkonstellation: eigene Komponente dieser App, siehe Figurenkonstellation.ts (K-05, Modus konstellation).
// Je Schaubild: die Figuren als Kästen auf einem Kreis (gemischte Plätze), die gesetzten Pfeile mit Beschriftung,
// darunter dieselben Pfeile als Liste und die Bedienung ohne Ziehen: Figur A, Figur B, Art, Richtung. „Prüfen“
// zeichnet der Explainer.
import { computed, ref, useId, watch } from "vue";
import {
  artenVon,
  bildVon,
  generate,
  gerichtet,
  paar,
  satz,
  type Answer,
  type Gesetzt,
} from "./Figurenkonstellation.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  bilder: {
    /** @verbatim */
    id: string;
    titel: string;
    auftrag: string;
    /** @verbatim */
    arten?: ("befreundet" | "verwandt" | "verfeindet" | "verliebt" | "abhaengig" | "rivalen")[];
    figuren: {
      /** @verbatim */
      id: string;
      name: string;
      vonName?: string;
    }[];
    pfeile: {
      /** @verbatim */
      von: string;
      /** @verbatim */
      zu: string;
      /** @verbatim */
      arten: ("befreundet" | "verwandt" | "verfeindet" | "verliebt" | "abhaengig" | "rivalen")[];
      zeile: number;
      freiwillig?: boolean;
      egal?: boolean;
      wandel?: boolean;
    }[];
  }[];
  /** @verbatim */
  auswahl: string;
  arten: {
    /** @verbatim */
    id: "befreundet" | "verwandt" | "verfeindet" | "verliebt" | "abhaengig" | "rivalen";
    name: string;
    satz: string;
  }[];
  /** Der Text zum Nachlesen, eine Zeile je Zeile der Ausgabe. */
  text?: string;
  credit?: string;
  texte: {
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
    schaubild: string;
    textZeigen: string;
    zeilename: string;
    falschArt: string;
    falschRichtung: string;
    zuviel: string;
    fehlt: string;
    gleich: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const uid = useId();
const task = computed(() => generate(props.seed, props));
const zeilen = computed(() =>
  (props.text ?? "")
    .split("\n")
    .map((z) => z.trim())
    .filter(Boolean),
);

const pfeile = ref<Answer>({});
const eingabe = ref<Record<string, { a: string; b: string; art: string; richtung: string }>>({});
const meldung = ref("");

// Nur eine neue Aufgabennummer leert die Eingabe (sonst verschwindet sie beim „Prüfen“).
watch(
  () => props.seed,
  () => {
    pfeile.value = {};
    eingabe.value = {};
    meldung.value = "";
    emit("answer", undefined);
  },
);

const LEER = { a: "", b: "", art: "", richtung: "" };
const wahl = (id: string) => eingabe.value[id] ?? LEER;
function waehle(id: string, feld: keyof typeof LEER, wert: string): void {
  const neu = { ...wahl(id), [feld]: wert };
  // Andere Figuren: Die gewählte Richtung gilt nicht mehr.
  if (feld === "a" || feld === "b") neu.richtung = "";
  eingabe.value = { ...eingabe.value, [id]: neu };
}
const fertig = (id: string) => {
  const w = wahl(id);
  return w.a !== "" && w.b !== "" && w.a !== w.b && w.art !== "" && (!gerichtet(w.art) || w.richtung !== "");
};

function melden(): void {
  const gesetzt = Object.values(pfeile.value).some((l) => l.length > 0);
  emit("answer", gesetzt ? (JSON.parse(JSON.stringify(pfeile.value)) as Answer) : undefined);
}

function setzen(id: string): void {
  const bild = bildVon(props, id);
  if (!bild || !fertig(id)) return;
  const w = wahl(id);
  const [von, zu] = gerichtet(w.art) && w.richtung === "ba" ? [w.b, w.a] : [w.a, w.b];
  const neu: Gesetzt = { von, zu, art: w.art };
  // Je Paar ein Pfeil: Ein neuer ersetzt den alten.
  const rest = (pfeile.value[id] ?? []).filter((p) => paar(p.von, p.zu) !== paar(von, zu));
  pfeile.value = { ...pfeile.value, [id]: [...rest, neu] };
  eingabe.value = { ...eingabe.value, [id]: { ...LEER } };
  meldung.value = fuellen(props.texte.gesetzt, { pfeil: satz(props, bild, neu) });
  melden();
}

function entfernen(id: string, pfeil: Gesetzt): void {
  const bild = bildVon(props, id);
  if (!bild) return;
  pfeile.value = { ...pfeile.value, [id]: (pfeile.value[id] ?? []).filter((p) => p !== pfeil) };
  meldung.value = fuellen(props.texte.entfernt, { pfeil: satz(props, bild, pfeil) });
  melden();
}

const nameIn = (id: string, figur: string) => bildVon(props, id)?.figuren.find((f) => f.id === figur)?.name ?? "";
const richtungen = (id: string) => {
  const w = wahl(id);
  const bild = bildVon(props, id);
  if (!bild || !gerichtet(w.art) || w.a === "" || w.b === "" || w.a === w.b) return [];
  return [
    { wert: "ab", name: satz(props, bild, { von: w.a, zu: w.b, art: w.art }) },
    { wert: "ba", name: satz(props, bild, { von: w.b, zu: w.a, art: w.art }) },
  ];
};

// ——— Das Bild: Figuren auf einer Ellipse, Pfeile von Kastenrand zu Kastenrand, Beschriftung ohne Überlappung. ———
const BREITE = 360;
const KB = 104;
const KH = 36;
interface Punkt {
  x: number;
  y: number;
}
function zeichnung(id: string, figuren: string[]) {
  const n = figuren.length;
  const hoehe = n <= 3 ? 250 : 340;
  const ry = hoehe / 2 - KH / 2 - 6;
  const rx = BREITE / 2 - KB / 2 - 4;
  // Bei drei Figuren sitzt das Dreieck mittig.
  const versatz = n === 3 ? ry / 4 : 0;
  const platz = new Map<string, Punkt>(
    figuren.map((f, i) => {
      const w = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return [f, { x: BREITE / 2 + rx * Math.cos(w), y: hoehe / 2 + versatz + ry * Math.sin(w) }];
    }),
  );
  const rand = (von: Punkt, zu: Punkt): Punkt => {
    const dx = zu.x - von.x;
    const dy = zu.y - von.y;
    const t = Math.min((KB / 2 + 3) / Math.abs(dx || 1e-6), (KH / 2 + 3) / Math.abs(dy || 1e-6), 0.45);
    return { x: von.x + dx * t, y: von.y + dy * t };
  };
  const belegt = [...platz.values()].map((p) => ({ x: p.x, y: p.y, b: KB, h: KH }));
  const linien = (pfeile.value[id] ?? []).map((p) => {
    const a = platz.get(p.von) as Punkt;
    const b = platz.get(p.zu) as Punkt;
    const start = rand(a, b);
    const ende = rand(b, a);
    const art = props.arten.find((x) => x.id === p.art);
    const breite = (art?.name.length ?? 0) * 7.2 + 10;
    const orte = [0.5, 0.35, 0.65, 0.25, 0.75].map((t) => ({
      x: start.x + (ende.x - start.x) * t,
      y: start.y + (ende.y - start.y) * t,
    }));
    const frei = (o: Punkt) =>
      belegt.every((k) => Math.abs(k.x - o.x) >= (k.b + breite) / 2 || Math.abs(k.y - o.y) >= (k.h + 18) / 2);
    const ort = orte.find(frei) ?? (orte[0] as Punkt);
    belegt.push({ x: ort.x, y: ort.y, b: breite, h: 18 });
    return { key: paar(p.von, p.zu), art: p.art, name: art?.name ?? "", start, ende, ort, breite };
  });
  return {
    hoehe: hoehe + versatz,
    linien,
    kaesten: figuren.map((f) => ({ id: f, name: nameIn(id, f), ...(platz.get(f) as Punkt) })),
  };
}
const ansichten = computed(() =>
  task.value.bilder.map(({ id, figuren }) => {
    const bild = bildVon(props, id);
    return {
      id,
      titel: bild?.titel ?? "",
      auftrag: bild?.auftrag ?? "",
      figuren,
      arten: bild ? artenVon(props, bild) : [],
      liste: bild ? (pfeile.value[id] ?? []).map((p) => ({ p, satz: satz(props, bild, p) })) : [],
      ...zeichnung(id, figuren),
    };
  }),
);
</script>

<template>
  <div class="konstellation">
    <details v-if="zeilen.length > 0" class="ko-text">
      <summary>{{ texte.textZeigen }}</summary>
      <ol>
        <li v-for="(z, i) in zeilen" :key="i" :value="i + 1">{{ z }}</li>
      </ol>
      <p class="ko-leise">{{ credit }}</p>
    </details>
    <div v-for="v in ansichten" :key="v.id" class="ko-bild" role="group" :aria-label="v.titel">
      <p class="ko-titel">{{ v.titel }}</p>
      <p>{{ v.auftrag }}</p>
      <svg class="ko-netz" :viewBox="`0 0 ${BREITE} ${v.hoehe}`" role="img">
        <title>{{ fuellen(texte.schaubild, { titel: v.titel }) }}</title>
        <defs>
          <marker
            :id="`${uid}-${v.id}`"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path class="ko-spitze" d="M0,0 L10,5 L0,10 z" />
          </marker>
        </defs>
        <line
          v-for="l in v.linien"
          :key="l.key"
          class="ko-linie"
          :class="`ko-${l.art}`"
          :x1="l.start.x"
          :y1="l.start.y"
          :x2="l.ende.x"
          :y2="l.ende.y"
          :marker-end="gerichtet(l.art) ? `url(#${uid}-${v.id})` : undefined"
        />
        <g v-for="k in v.kaesten" :key="k.id">
          <rect class="ko-kasten" :x="k.x - KB / 2" :y="k.y - KH / 2" :width="KB" :height="KH" rx="8" />
          <text :x="k.x" :y="k.y + 5" text-anchor="middle">{{ k.name }}</text>
        </g>
        <g v-for="l in v.linien" :key="l.key">
          <rect class="ko-schild" :x="l.ort.x - l.breite / 2" :y="l.ort.y - 9" :width="l.breite" height="18" rx="9" />
          <text class="ko-wort" :x="l.ort.x" :y="l.ort.y + 4.5" text-anchor="middle">{{ l.name }}</text>
        </g>
      </svg>
      <p class="ko-label">{{ texte.liste }}</p>
      <p v-if="v.liste.length === 0" class="ko-leise">{{ texte.leer }}</p>
      <ul v-else class="ko-liste">
        <li v-for="e in v.liste" :key="e.satz">
          <span>{{ e.satz }}</span>
          <button type="button" :aria-label="`${texte.entfernen}: ${e.satz}`" @click="entfernen(v.id, e.p)">
            {{ texte.entfernen }}
          </button>
        </li>
      </ul>
      <div class="ko-eingabe">
        <label
          >{{ texte.figurA }}
          <select :value="wahl(v.id).a" @change="waehle(v.id, 'a', ($event.target as HTMLSelectElement).value)">
            <option value="" disabled>{{ texte.waehlen }}</option>
            <option v-for="f in v.figuren" :key="f" :value="f">{{ nameIn(v.id, f) }}</option>
          </select>
        </label>
        <label
          >{{ texte.figurB }}
          <select :value="wahl(v.id).b" @change="waehle(v.id, 'b', ($event.target as HTMLSelectElement).value)">
            <option value="" disabled>{{ texte.waehlen }}</option>
            <option v-for="f in v.figuren" :key="f" :value="f" :disabled="f === wahl(v.id).a">
              {{ nameIn(v.id, f) }}
            </option>
          </select>
        </label>
        <label
          >{{ texte.art }}
          <select :value="wahl(v.id).art" @change="waehle(v.id, 'art', ($event.target as HTMLSelectElement).value)">
            <option value="" disabled>{{ texte.waehlen }}</option>
            <option v-for="a in v.arten" :key="a.id" :value="a.id">{{ a.name }}</option>
          </select>
        </label>
        <label v-if="richtungen(v.id).length > 0"
          >{{ texte.richtung }}
          <select
            :value="wahl(v.id).richtung"
            @change="waehle(v.id, 'richtung', ($event.target as HTMLSelectElement).value)"
          >
            <option value="" disabled>{{ texte.waehlen }}</option>
            <option v-for="r in richtungen(v.id)" :key="r.wert" :value="r.wert">{{ r.name }}</option>
          </select>
        </label>
        <button type="button" class="ko-setzen" :disabled="!fertig(v.id)" @click="setzen(v.id)">
          {{ texte.setzen }}
        </button>
      </div>
    </div>
    <p class="ko-leise" aria-live="polite">{{ meldung }}</p>
  </div>
</template>

<style scoped>
.ko-text ol {
  padding-left: 2.5rem;
}

.ko-text summary {
  min-height: 2.75rem;
  cursor: pointer;
}

.ko-bild {
  margin: 0 0 1.5rem;
}

.ko-titel,
.ko-label {
  font-weight: 700;
  margin: 0.5rem 0 0.25rem;
}

.ko-netz {
  display: block;
  width: 100%;
  max-width: 30rem;
  height: auto;
  margin: 0.5rem auto;
}

.ko-netz text {
  fill: var(--page-text);
  font-size: 14px;
}

.ko-netz .ko-wort {
  font-size: 13px;
}

.ko-kasten {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 2;
}

.ko-schild {
  fill: var(--page-background);
  stroke: var(--page-border);
}

.ko-linie {
  stroke: var(--page-text);
  stroke-width: 2;
}

.ko-verwandt {
  stroke-width: 4;
}

.ko-verfeindet {
  stroke-dasharray: 10 4;
}

.ko-rivalen {
  stroke-dasharray: 3 3;
}

.ko-verliebt {
  stroke-dasharray: 8 3 2 3;
}

.ko-spitze {
  fill: var(--page-text);
}

.ko-liste {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ko-liste li {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0;
  border-bottom: 1px solid var(--page-border);
}

.ko-eingabe {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.ko-eingabe label {
  display: grid;
  gap: 0.2rem;
  flex: 1 1 8rem;
  min-width: 0;
}

.ko-eingabe select,
.konstellation button {
  min-height: 2.75rem;
  max-width: 100%;
  padding: 0.3rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
}

.konstellation button {
  cursor: pointer;
}

.konstellation button:disabled {
  color: var(--page-muted);
  cursor: default;
}

.ko-leise {
  color: var(--page-muted);
  font-size: 0.9rem;
  min-height: 1.2rem;
}
</style>
