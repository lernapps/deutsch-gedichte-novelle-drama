---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch am Gymnasium, Richtstufe 9-10 (nur intern; Texte der App nennen keine Klasse). Orientierung: Lernlandkarte
Deutsch von lernapps.net (KMK-Bildungsstandards). Auftrag: lernapps/apps#1506, gemeinsame Regeln des Epics in #488.

## Competencies

| Kapitel (Ordner) | Baustein | Seiten |
|---|---|---|
| metrum | `metrum` | versfuss, umbauen-und-brechen |
| bilder | `rhetorische-figuren`, `symbol` | figuren, wirkung, symbol |
| gedicht | `gedicht-form-und-inhalt`, `gedichte-vergleichen` | treppe, vergleich |
| novelle | `novelle` | merkmale, wendepunkt-und-rahmen, am-werk |
| drama | `geschlossenes-drama` | fuenf-akte, emilia-galotti |
| dialog | `dialog-analysieren` | verlauf-und-absicht, beziehung |

## Content structure

Jede Fachseite, in dieser Reihenfolge (Nachtrag 7 aus lernapps/apps#488):

1. Erster Absatz (`text` vor den Abschnitten): knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben,
   wozu man das braucht. Nie „Hier lernst du …“.
2. `einstieg`: ein Fund oder Rätsel, an dem man selbst etwas bemerkt, keine Definition. Die Frage braucht das Material
   auf der Seite (Verse, Sätze).
3. `regel`: eine Erklärung im Fließtext, die genau diesen Fund erklärt, mit höchstens einem „**Merke:**“-Satz. Keine
   Beispiel- oder Fehlerbox mit demselben Inhalt; der typische Fehler steht als Satz im Text. `definition` nur für ein
   neues Fachwort, `table` nur, wenn sie die einzige Darstellung ist.
4. `uebung`: leicht zu schwer, begründen und anwenden; verschiedene Arten (Zuordnen, Komponente, Auswahl, offen).

Jedes Kapitel beginnt mit „Das brauchst du hier“ (`recap`), wo es Vorwissen von außen braucht. Jede Seite hat eine
Frage der Laufzeit und höchstens 350 Wörter in Aufgaben, Erklärungen und Meldungen. Jedes Kapitel endet mit einer
offenen Aufgabe.

Offene Aufgabe: Lage mit Adressat (Freundin, Bibliothekarin, Publikum) und abgedrucktem `material` (ausgedacht oder
gemeinfrei, oft mit einem Fehler darin), verlangt mehr als die geschlossenen Aufgaben (Unterscheiden, Berichtigen,
Urteilen), 3 bis 4 Prüfpunkte mit dem Inhalt, der an diesem Material stehen muss, Musterlösung erfüllt genau diese.
Bei Deutungen prüft die Checkliste den Beleg, nicht eine bestimmte Deutung.

In `single-choice` steht die richtige Option an wechselnder Stelle und ist selten die längste
(`components/Optionen.test.ts`). Beispiele für Figuren zeigen nur eine Figur; wo ein Satz zwei hat, sagt der Text das.

## Terminology

Du-Anrede. „betont“ (X), „unbetont“ (x); Versfuß, Versmaß, Jambus, Trochäus, Daktylus, Anapäst. Ein Vers ist eine
Zeile. Figuren: Anapher, Alliteration, Klimax, Antithese, rhetorische Frage. „Symbol“ gegen „Metapher“. Drama:
Exposition, steigende Handlung, Höhepunkt, fallende Handlung mit retardierendem Moment, Katastrophe.

## Exercise patterns

- `Versmass` (metrum): `wort` (betonte Silbe, `data/woerter.yaml`), `vers` (generiert, `components/Versbaukasten.ts`),
  `gedicht` (echte Verse, `data/verse-echt.yaml`), `umbau` (vier Fassungen). Meldungen: `data/versmass-texte.yaml`.
  Neue Wörter nur mit geprüfter Betonung (Lautschrift); Silben mit „-“, Ton mit „*“; alle Angebote eines Platzes
  gleich betont (Test). Einsilbige Nomen und Verben nur betont, Artikel und Präpositionen nur unbetont.
- `Stilfigur` (bilder): fünf Figuren zur Wahl, Sätze aus `components/Stilbaukasten.ts`, Daten `data/stilfigur-texte.yaml`.
- `Sortieren`: Karten in Fächer, Daten `sortieren-*.yaml` (Runden mit `hinweis`, `grenzfall`).
- `Deutungstreppe` (K-09): `bausteine` aus `deutungen-*.yaml` (Kette, Stufe 1 bis 4, Zitat mit Zeilen der Textdatei,
  Fehlgriffe mit Fehlertyp, hier neu „wirkung-ohne-beobachtung“). Zeilen ohne Leerzeilen zählen.
- `Steckbrief` (K-06): `steckbriefe.yaml` (Gattungen) und `steckbrief-karten.yaml`; `gattung` wählt ein bis zwei.
- `Erzaehlkurve`: `erzaehlkurve-*.yaml`; vierteilig (Novelle) oder fünfteilig mit Zone `fallend` und Feld
  `retardierend` (Drama). `Handlungstreppe`: `handlungen.yaml`, ein Eintrag je Treppe (Rahmen, Binnen, Gespräch).
- `Figurenkarte` Modus `absicht`: `figuren-dialog.yaml` (Replik, `passend`, `falsch`, `grund`).
  `Figurenkonstellation`: `konstellation-*.yaml`.
- `MarkingExercise` (K-16): Text aus `src/texts/`, Stellen als wörtliche, im Text eindeutige `passages`; `share` ist
  der Anteil der Wörter, der reicht (0.5 nimmt „Sie“ für „Sehen Sie“).
- Deutungstreppe `auchBelege`: weitere Belege, die zu einer Deutung ebenso passen. Hypothesenbelege brauchen Zeilen.
- Stilbaukasten: je Satz genau eine Figur (Test für gleiche Satzanfänge); Alliteration nur auf betonten Silben.
- Jede Komponente hat einen Test und `examples` (angenommen und abgelehnt, für Startwert 1 berechnet). Kopierte
  Komponenten nennen ihre Herkunft im Dateikopf. Daten, die ein Test liest, stehen als JSON-Sätze (`- {…}`).

## Figures

Tabellen und die Komponenten; Aussehen der Laufzeit. Gewählt heißt Rahmen, nie „✓“.

## Sources

Lernlandkarte Deutsch; Wiktionary-Lautschrift für Betonungen; Gedichte und Dramen nur gemeinfrei, Wortlaut an
Wikisource oder Zeno.org (Werkausgaben) geprüft, Quelle auf der Seite und in `app.yaml`. Nichts aus Schulbüchern.

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten, Eintrag in `app.yaml`; `competencies` je Seite; Daten in `src/data/`, Texte in
`src/texts/`; 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill
`lernapps-explainer-self-assessment` sagt (nur Übungen, die ohne ihre Seite verständlich sind); dann `npx vp check --fix` und `npx --no -- lernapps check`.

## Rules learned from mistakes

- Markdown-Zitate (`>`) in einem `text`-Block brechen den Build; Verse mit `\` am Zeilenende schreiben.
- Nichts, was die Überschrift, das Pronomen oder eine Worterklärung schon verrät (Sortierkarten: je Fach auch ein
  Gegenbeispiel zum Muster; nicht nach dem glossierten Wort fragen).
- Zitate in Karten ohne äußere Anführungszeichen, wörtlich, Auslassungen mit […].
- Keine Figur und kein Drama ohne einen Satz zur Lage zitieren, wenn die Seite sie nicht eingeführt hat.
- Beispielverse in der Erklärung dürfen nicht im Aufgabenvorrat stehen, sonst liest man die Lösung ab.
- Einsilbige Verben (lief, sang, sitzt) nie auf unbetonte Plätze setzen.
- Die Katastrophe eines Dramas knapp und sachlich nennen und nach ihrer Funktion fragen; nie nachspielen lassen.
