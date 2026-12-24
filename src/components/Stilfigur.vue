<script setup lang="ts">
// Stilfigur: eigene Komponente dieses Issues (lernapps/apps#1506). Nach dem Prüfen ist das Muster unterstrichen.
import { computed, ref, useId, watch } from "vue";
import { FIGUREN, segmente } from "./Stilbaukasten.ts";
import { generate, text, type Answer } from "./Stilfigur.ts";

const props = defineProps<{
  texte: { id: string; text: string }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const teile = computed(() => segmente(task.value.satz));
const wahl = ref("");

watch(
  () => props.seed,
  () => {
    wahl.value = "";
    emit("answer", undefined);
  },
);

function waehle(figur: string): void {
  wahl.value = figur;
  emit("answer", { figur });
}

const t = (id: string): string => text(props, id);
</script>

<template>
  <div class="stilfigur">
    <p>{{ t("auftrag") }}</p>
    <p class="satz">
      „<template v-for="(s, i) in teile" :key="`${seed}-${i}`">
        <mark v-if="s.muster && checked">{{ s.text }}</mark>
        <template v-else>{{ s.text }}</template> </template
      >“
    </p>
    <fieldset>
      <legend>{{ t("frage") }}</legend>
      <label v-for="f in FIGUREN" :key="f" class="angebot" :class="{ an: wahl === f }">
        <input type="radio" :name="name" :checked="wahl === f" @change="waehle(f)" />
        {{ t(`name.${f}`) }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.satz {
  font-size: 1.2rem;
}

mark {
  color: var(--page-text);
  background: var(--page-surface);
  border-bottom: 3px solid var(--page-accent);
  font-weight: 700;
}

fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  border: 0;
  padding: 0;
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
