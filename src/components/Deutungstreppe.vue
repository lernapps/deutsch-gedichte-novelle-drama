<script setup lang="ts">
// K-09 Deutungstreppe (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-09-deutungstreppe.md), zuerst
// gebaut in lernapps/deutsch-figuren-und-innere-welt (E21). Wer kopiert, nennt diese Herkunft. Erweitert in
// lernapps/deutsch-erzaehltexte-deuten (E30) um die Prop numberEvery,
// hier (lernapps/apps#1506) um den Fehlertyp „Wirkung ohne Beobachtung“.
//
// bauen: Links der Text mit Zeilennummern, rechts die Treppe (unten Beobachtung), darunter „passt nicht“ und die
// Bausteine. Antippen, dann Stufe antippen; ein gelegter Baustein geht beim Antippen zurück. pruefen: Hypothese, je
// Beleg ein Urteil, dann die Entscheidung. Die Komponente ist nur die Eingabe; „Prüfen“ zeichnet der Explainer.
import { computed, nextTick, onMounted, ref, watch } from "vue";
import {
  bausteinVon,
  generate,
  paarSchluessel,
  satz,
  stufenZahl,
  zeilen,
  zeilenangabe,
  type Answer,
  type Entscheidung,
  type Urteil,
} from "./Deutungstreppe.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /** @verbatim */
  modus: "bauen" | "pruefen";
  stufen: number;
  /** Der Text, eine Zeile je Zeile der Ausgabe, Leerzeile zwischen Absätzen. */
  text: string;
  /** Quelle und Lizenz, eine Zeile unter dem Text. */
  credit: string;
  bausteine: {
    /** @verbatim */
    id: string;
    text?: string;
    stufe?: number;
    /** @verbatim */
    kette?: string;
    /** @verbatim */
    ketten?: string[];
    zitat?: string;
    zeilen?: number[];
    /** @verbatim */
    auchBelege?: string[];
    passt?: boolean;
    /** @verbatim */
    fehler?: "ohne-grundlage" | "beleg-anderes" | "nacherzaehlung" | "hypothese-eng" | "wirkung-ohne-beobachtung";
  }[];
  hypothesen?: {
    /** @verbatim */
    id: string;
    text: string;
    belege: {
      /** @verbatim */
      beleg: string;
      /** @verbatim */
      urteil: "stuetzt" | "widerspricht" | "nichts";
      grund: string;
    }[];
  }[];
  ketten?: number;
  /** Erweiterung aus E30: eine Zeilennummer alle n Zeilen, ohne Angabe 5. Für kurze Texte 1. */
  numberEvery?: number;
  texte: {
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
    stufe: string;
    gelegt: string;
    zurueck: string;
    unbeantwortet: string;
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
      wirkungOhne?: string;
      fehltBeleg: string;
      paarFalsch?: string;
    };
    paarFrage?: string;
    paarLeer?: string;
    hypotheseKopf?: string;
    urteile?: {
      /** @verbatim */
      id: "stuetzt" | "widerspricht" | "nichts";
      name: string;
    }[];
    entscheidungName?: string;
    entscheidungen?: {
      /** @verbatim */
      id: "halten" | "aendern" | "verwerfen";
      name: string;
    }[];
    falschUrteil?: string;
    /** Rückmeldung pruefen, wenn „ändern“ und „verwerfen“ verwechselt sind. */
    aendernOderVerwerfen?: string;
    widerspruch?: string;
    unnoetig?: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const alle = computed(() => zeilen(props.text));
const stufenListe = computed(() =>
  props.texte.stufen.filter((s) => s.stufe <= stufenZahl(props)).sort((a, b) => a.stufe - b.stufe),
);
const ids = computed(() => (task.value.modus === "bauen" ? task.value.bausteine : []));
const hypothese = computed(() => {
  const t = task.value;
  return t.modus === "pruefen" ? props.hypothesen?.find((h) => h.id === t.hypothese) : undefined;
});
const belege = computed(() => (task.value.modus === "pruefen" ? task.value.belege : []));

const gelegt = ref<Record<string, number>>({});
const gewaehlt = ref<string | undefined>(undefined);
const urteile = ref<Record<string, Urteil>>({});
const entscheidung = ref<Entscheidung | undefined>(undefined);
const meldung = ref("");
const paare = ref<Record<string, string>>({});
/** Bei zwei Ketten wählt das Kind zu jeder Deutung ihren Beleg. */
const mitPaaren = computed(() => task.value.modus === "bauen" && task.value.paare !== undefined);
const wurzel = ref<HTMLElement | null>(null);
const offen = ref(true);
// Auf schmalen Bildschirmen beginnt der Text eingeklappt, damit die Treppe nicht weit unten liegt.
onMounted(() => {
  offen.value = !window.matchMedia("(max-width: 40rem)").matches;
});

watch(
  () => props.seed,
  () => {
    gelegt.value = {};
    paare.value = {};
    gewaehlt.value = undefined;
    urteile.value = {};
    entscheidung.value = undefined;
    meldung.value = "";
  },
);
watch(
  () => props.checked,
  (geprueft) => {
    if (geprueft) meldung.value = "";
  },
);

const frei = computed(() => ids.value.filter((id) => gelegt.value[id] === undefined));
const auf = (stufe: number) => ids.value.filter((id) => gelegt.value[id] === stufe);
const stufenName = (stufe: number) =>
  stufe === 0 ? props.texte.passtNicht : (stufenListe.value.find((s) => s.stufe === stufe)?.name ?? "");
const istBeleg = (id: string) => bausteinVon(props, id)?.zitat !== undefined;
/** Für Screenreader steht bei Belegen die Zeile in Worten. */
function name(id: string): string {
  const b = bausteinVon(props, id);
  if (b?.zitat === undefined) return satz(props, id);
  const zeile = (b.zeilen ?? []).map((z) => fuellen(props.texte.zeilename, { zeile: z })).join(", ");
  return `„${b.zitat}“, ${zeile}`;
}

function fokus(selektor: string): void {
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>(selektor)?.focus());
}

function melden(): void {
  // Nur Paare behalten, deren Deutung und Beleg noch auf ihren Stufen liegen.
  paare.value = Object.fromEntries(
    Object.entries(paare.value).filter(([d, b]) => gelegt.value[d] === 3 && gelegt.value[b] === 2),
  );
  const offenesPaar = mitPaaren.value && auf(2).length > 0 && auf(3).some((d) => paare.value[d] === undefined);
  if (offenesPaar || ids.value.some((id) => gelegt.value[id] === undefined)) return emit("answer", undefined);
  const gewaehltePaare = Object.entries(paare.value).map(([d, b]) => [paarSchluessel(d), b]);
  emit("answer", { ...gelegt.value, ...Object.fromEntries(gewaehltePaare) });
}

function paaren(deutung: string, beleg: string): void {
  paare.value = { ...paare.value, [deutung]: beleg };
  melden();
}

function ablegen(stufe: number): void {
  const id = gewaehlt.value;
  if (id === undefined) return;
  gelegt.value = { ...gelegt.value, [id]: stufe };
  gewaehlt.value = undefined;
  meldung.value = fuellen(props.texte.gelegt, { karte: satz(props, id), ziel: stufenName(stufe) });
  melden();
  fokus(frei.value.length > 0 ? ".treppe-vorrat button" : ".treppe-gelegt");
}

function zuruecklegen(id: string): void {
  const rest = { ...gelegt.value };
  delete rest[id];
  gelegt.value = rest;
  meldung.value = fuellen(props.texte.zurueck, { karte: satz(props, id) });
  melden();
  fokus(`[data-karte="${CSS.escape(id)}"]`);
}

function meldenPruefen(): void {
  const fertig = belege.value.every((b) => urteile.value[b] !== undefined) && entscheidung.value !== undefined;
  emit("answer", fertig ? { urteile: { ...urteile.value }, entscheidung: entscheidung.value! } : undefined);
}
</script>

<template>
  <div ref="wurzel" class="treppe" @keydown.escape="gewaehlt = undefined">
    <p class="treppe-auftrag">{{ task.modus === "bauen" ? texte.bauen : texte.pruefen }}</p>
    <div v-if="hypothese" class="treppe-hypothese">
      <strong>{{ texte.hypotheseKopf }}</strong> {{ hypothese.text }}
    </div>
    <div class="treppe-spalten">
      <div class="treppe-links">
        <details class="treppe-textbox" :open="offen">
          <summary>{{ texte.textAufklappen }}</summary>
          <div class="treppe-text" role="group" :aria-label="texte.zeilen">
            <p
              v-for="(z, i) in alle"
              :key="z.nr"
              class="treppe-zeile"
              :class="{ 'treppe-neu': i > 0 && alle[i - 1]?.absatz !== z.absatz }"
            >
              <span class="treppe-nr" aria-hidden="true">{{ z.nr % (numberEvery ?? 5) === 0 ? z.nr : "" }}</span>
              <span class="treppe-sr">{{ fuellen(texte.zeilename, { zeile: z.nr }) }}: </span>
              <span>{{ z.text }}</span>
            </p>
          </div>
        </details>
        <p class="treppe-credit">{{ credit }}</p>
      </div>

      <div v-if="task.modus === 'bauen'" class="treppe-rechts">
        <ol class="treppe-stufen">
          <li
            v-for="s in stufenListe"
            :key="s.stufe"
            class="treppe-stufe"
            :class="`treppe-s${s.stufe}`"
            :style="{ '--n': s.stufe - 1 }"
            :aria-label="fuellen(texte.stufe, { stufe: s.stufe, name: s.name, n: auf(s.stufe).length })"
          >
            <button type="button" class="treppe-ziel" :disabled="gewaehlt === undefined" @click="ablegen(s.stufe)">
              <span class="treppe-name">{{ s.stufe }} {{ s.name }}</span>
              <span class="treppe-frage">{{ s.frage }}</span>
              <span v-if="auf(s.stufe).length === 0" class="treppe-leer">{{ texte.ablegen }}</span>
            </button>
            <ul v-if="auf(s.stufe).length > 0">
              <li v-for="id in auf(s.stufe)" :key="id">
                <button
                  type="button"
                  class="treppe-karte treppe-gelegt"
                  :aria-label="name(id)"
                  @click="zuruecklegen(id)"
                >
                  {{ satz(props, id) }}
                </button>
                <label v-if="mitPaaren && s.stufe === 3" class="treppe-paar">
                  {{ texte.paarFrage }}
                  <select :value="paare[id] ?? ''" @change="paaren(id, ($event.target as HTMLSelectElement).value)">
                    <option value="" disabled>{{ texte.paarLeer }}</option>
                    <option v-for="b in auf(2)" :key="b" :value="b">
                      {{ zeilenangabe(bausteinVon(props, b), texte) }} {{ satz(props, b).replace(/ \([^()]*\)$/, "") }}
                    </option>
                  </select>
                </label>
              </li>
            </ul>
          </li>
        </ol>
        <div class="treppe-raus">
          <button type="button" class="treppe-ziel" :disabled="gewaehlt === undefined" @click="ablegen(0)">
            <span class="treppe-name">✗ {{ texte.passtNicht }}</span>
            <span v-if="auf(0).length === 0" class="treppe-leer">{{ texte.ablegen }}</span>
          </button>
          <ul v-if="auf(0).length > 0">
            <li v-for="id in auf(0)" :key="id">
              <button type="button" class="treppe-karte treppe-gelegt" :aria-label="name(id)" @click="zuruecklegen(id)">
                {{ satz(props, id) }}
              </button>
            </li>
          </ul>
        </div>
        <div class="treppe-vorrat" role="group" :aria-label="texte.vorrat">
          <p class="treppe-label">{{ texte.vorrat }}</p>
          <ul>
            <li v-for="id in frei" :key="id">
              <button
                type="button"
                class="treppe-karte"
                :class="{ 'treppe-zitat': istBeleg(id) }"
                :data-karte="id"
                :aria-label="name(id)"
                :aria-pressed="gewaehlt === id"
                @click="gewaehlt = gewaehlt === id ? undefined : id"
              >
                {{ satz(props, id) }}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div v-else class="treppe-rechts">
        <fieldset v-for="id in belege" :key="id" class="treppe-beleg">
          <legend>
            {{ satz(props, id) }}
            <span class="treppe-sr">{{ zeilenangabe(bausteinVon(props, id), texte) }}</span>
          </legend>
          <label v-for="u in texte.urteile" :key="u.id" class="treppe-wahl">
            <input
              type="radio"
              :name="`urteil-${seed}-${id}`"
              :checked="urteile[id] === u.id"
              @change="
                urteile = { ...urteile, [id]: u.id as Urteil };
                meldenPruefen();
              "
            />
            {{ u.name }}
          </label>
        </fieldset>
        <fieldset class="treppe-beleg">
          <legend>{{ texte.entscheidungName }}</legend>
          <label v-for="e in texte.entscheidungen" :key="e.id" class="treppe-wahl">
            <input
              type="radio"
              :name="`entscheidung-${seed}`"
              :checked="entscheidung === e.id"
              @change="
                entscheidung = e.id as Entscheidung;
                meldenPruefen();
              "
            />
            {{ e.name }}
          </label>
        </fieldset>
      </div>
    </div>
    <p class="treppe-meldung" aria-live="polite">{{ meldung }}</p>
  </div>
</template>

<style scoped>
.treppe ul,
.treppe-stufen {
  list-style: none;
  margin: 0;
  padding: 0;
}

.treppe ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.4rem;
}

.treppe-auftrag,
.treppe-label,
.treppe-name {
  font-weight: 700;
}

.treppe-spalten {
  container-type: inline-size;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-start;
}

.treppe-links,
.treppe-rechts {
  flex: 1 1 16rem;
  min-width: 0;
}

.treppe-textbox summary {
  min-height: 2.75rem;
  display: list-item;
  cursor: pointer;
  font-weight: 700;
}

.treppe-text {
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  font-size: 0.95rem;
}

.treppe-zeile {
  display: grid;
  grid-template-columns: 1.6rem 1fr;
  gap: 0.4rem;
  margin: 0;
}

.treppe-neu {
  margin-top: 0.6rem;
}

.treppe-nr {
  color: var(--page-muted);
  text-align: right;
}

.treppe-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.treppe-credit,
.treppe-meldung,
.treppe-frage,
.treppe-leer {
  color: var(--page-muted);
}

.treppe-credit {
  font-size: 0.9rem;
}

.treppe-stufen {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.5rem;
}

.treppe-stufe {
  margin-left: calc(var(--n) * 0.75rem);
  border-bottom: 3px solid var(--page-text);
  padding-bottom: 0.4rem;
}

.treppe-ziel,
.treppe-karte {
  min-height: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.treppe-ziel {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.treppe-ziel:disabled {
  cursor: default;
}

/* Jede Stufe hat ein eigenes Rahmenmuster, nie nur eine Farbe. */
.treppe-s1 .treppe-ziel {
  border-style: dashed;
}
.treppe-s2 .treppe-ziel {
  border-style: dotted;
  border-width: 3px;
}
.treppe-s3 .treppe-ziel {
  border-style: solid;
}
.treppe-s4 .treppe-ziel {
  border-style: double;
  border-width: 5px;
}

.treppe li {
  min-width: 0;
  max-width: 100%;
}

.treppe-paar {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-top: 0.3rem;
}

.treppe-paar select {
  min-height: 2.75rem;
  width: 100%;
  min-width: 0;
  font: inherit;
  background: var(--page-surface);
  color: var(--page-text);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}

.treppe-raus {
  margin-top: 0.75rem;
}

.treppe-karte[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.treppe-vorrat {
  margin-top: 1rem;
  min-height: 2.75rem;
}

.treppe-hypothese {
  padding: 0.75rem;
  margin-bottom: 0.75rem;
  border: 4px double var(--page-border);
  border-radius: 0.5rem;
}

.treppe-beleg {
  margin: 0 0 0.75rem;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}

.treppe-wahl {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
}

.treppe-meldung {
  min-height: 1.5rem;
}
</style>
