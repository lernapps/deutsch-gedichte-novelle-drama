/// <reference types="vite-plus/client" />
// Kopie aus lernapps/deutsch-gedichte (work), src/components/Testdaten.ts. Nur für die Tests: liest die Datendateien. Ihre Datensätze stehen als JSON mit nachgestellten Kommas in YAML.

export function datensaetze<T>(yaml: string): T[] {
  return yaml
    .replace(/^#.*$/gm, "")
    .split(/^- /m)
    .filter((t) => t.trim() !== "")
    .map((t) => JSON.parse(t.replace(/,(\s*[\]}])/g, "$1")) as T);
}

// Daten noch nicht gebauter Kapitel liegen bis dahin unter .vibe/pending/.
const dateien: Record<string, string> = import.meta.glob(["../data/*.yaml", "../../.vibe/pending/*.yaml"], {
  query: "?raw",
  import: "default",
  eager: true,
});

export function lies<T>(name: string): T[] {
  const [, yaml] = Object.entries(dateien).find(([pfad]) => pfad.endsWith(`/${name}.yaml`)) ?? [];
  if (yaml === undefined) throw new Error(`keine Daten ${name}`);
  return datensaetze<T>(yaml);
}
