<script setup lang="ts">
// Versmass: eigene Komponente dieses Issues (lernapps/apps#1506). Zeigt Silben mit je einer Marke (offen, x, X).
import { computed, ref, watch } from "vue";
import { generate, text, type Answer } from "./Versmass.ts";

const props = defineProps<{
  /**
   * Die Art der Aufgabe.
   * @verbatim
   */
  modus: "wort" | "vers" | "gedicht" | "umbau";
  woerter?: { wort: string }[];
  verse?: { id: string; vers: string; quelle: string }[];
  texte: { id: string; text: string }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const marken = ref<string[]>([]);
const fuss = ref("");
const wahl = ref<number>();

watch(
  () => props.seed,
  () => {
    marken.value = [];
    fuss.value = "";
    wahl.value = undefined;
  },
);

const t = (id: string): string => text(props, id);
const FUESSE = ["jambus", "trochaeus", "daktylus", "anapaest"];

function melde(): void {
  if (props.modus === "umbau") return emit("answer", wahl.value === undefined ? undefined : { wahl: wahl.value });
  const m = task.value.silben.map((_, i) => marken.value[i] ?? "");
  if (m.every((v) => v === "") && !fuss.value) return emit("answer", undefined);
  emit("answer", { marken: m, fuss: fuss.value });
}

function tippe(i: number): void {
  const naechste = marken.value[i] === "x" ? "X" : marken.value[i] === "X" ? "" : "x";
  marken.value[i] = naechste;
  melde();
}

const name = (i: number): string => {
  const m = marken.value[i];
  const stand = m === "X" ? t("betont") : m === "x" ? t("unbetont") : t("leer");
  return `${task.value.silben[i]?.text ?? ""}: ${stand}`;
};
</script>

<template>
  <div class="versmass">
    <p>{{ task.auftrag }}</p>

    <template v-if="modus === 'umbau'">
      <ul>
        <li v-for="(a, i) in task.angebote" :key="`${seed}-${i}`">
          <label class="angebot" :class="{ an: wahl === i }">
            <input type="radio" :name="`umbau-${seed}`" :checked="wahl === i" @change="((wahl = i), melde())" />
            {{ a }}
          </label>
        </li>
      </ul>
    </template>

    <template v-else>
      <p class="silben">
        <button
          v-for="(s, i) in task.silben"
          :key="`${seed}-${i}`"
          type="button"
          class="silbe"
          :class="{ betont: marken[i] === 'X', neu: s.anfang && i > 0 }"
          :aria-label="name(i)"
          @click="tippe(i)"
        >
          <span class="zeichen" aria-hidden="true">{{ marken[i] || "·" }}</span>
          <span aria-hidden="true">{{ s.text }}</span>
        </button>
      </p>
      <p v-if="task.quelle" class="quelle">{{ task.quelle }}</p>
      <fieldset v-if="modus !== 'wort'">
        <legend>{{ t("fuss.frage") }}</legend>
        <label v-for="f in FUESSE" :key="f" class="angebot" :class="{ an: fuss === f }">
          <input type="radio" :name="`fuss-${seed}`" :checked="fuss === f" @change="((fuss = f), melde())" />
          {{ t(`fuss.${f}`) }}
        </label>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.silben {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.silbe {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 2.75rem;
  min-height: 3.5rem;
  padding: 0.25rem 0.4rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}

.silbe.neu {
  margin-left: 0.75rem;
}

.silbe.betont {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}

.zeichen {
  font-family: monospace;
  font-size: 1.2rem;
}

.quelle {
  font-size: 0.9rem;
  color: var(--page-muted);
}

fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  border: 0;
  padding: 0;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.angebot {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.25rem 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.angebot.an {
  border: 2px solid var(--page-accent);
}
</style>
