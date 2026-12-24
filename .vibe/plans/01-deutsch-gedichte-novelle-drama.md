---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 6 }
---

# Plan: deutsch-gedichte-novelle-drama, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Die Lernenden untersuchen, wie ein Gedicht, eine Novelle oder ein Drama gebaut ist (Versmaß, Figuren, Symbol, Aufbau, Dialog), und zeigen mit Belegen, wie die Form die Aussage trägt. Auftrag: lernapps/apps#1506.

## Key decisions

- `scope`: ja, weil die App offene Aufgaben und eigene Texte hat.
- Archetyp Explainer, Format 2, `strand: deutsch/texte-medien`: Seiten erklären erst und üben dann; Vorgabe des Issues.
- Gedichtvergleich: Storm „Die Stadt“ und Wolfenstein „Städter“ (Orchestrator bestätigt; „Mondnacht“ steht schon in deutsch-gedichte).
- Drama: Lessing „Emilia Galotti“; die Katastrophe knapp und sachlich, gefragt wird nach ihrer Funktion, keine Aufgabe lässt die Tat nachspielen oder ausgestalten (Orchestrator).

## Notes

Strang `deutsch/texte-medien`. Sechs Kapitel, acht Bausteine der Lernlandkarte (Stand 2026-12-24):

1. Metrum: `metrum` (baut auf `vers-strophe-reim`).
2. Bilder und rhetorische Figuren: `rhetorische-figuren`, `symbol` (bauen auf `vergleich-und-metapher`).
3. Form und Inhalt im Gedicht: `gedicht-form-und-inhalt`, `gedichte-vergleichen` (bauen auf `lyrisches-ich`, `motiv-erkennen`).
4. Novelle: `novelle` (baut auf `kurzgeschichte`).
5. Geschlossenes Drama: `geschlossenes-drama` (baut auf `drama-aufbau`).
6. Dramendialog: `dialog-analysieren` (baut auf `drama-aufbau`, `figurenkonstellation`).

Didaktik: die Deutungstreppe von der Form aus (Beobachtung, Beleg, Deutung, Hypothese); Steckbrief und Kurve für Novelle und Drama. Kein Alltagsanker, keine Rahmengeschichte.

Lernwege und Fehlvorstellungen:

- `metrum`: Silben klopfen, Betonung mit der Wort-allein-Probe setzen, Muster in Gruppen teilen. Fehler: jede zweite Silbe betonen, ohne zu sprechen.
- `rhetorische-figuren`: Bauplan ansehen (gleicher Anfang, gleicher Anlaut, Steigerung, Gegensatz), dann Wirkung wählen. Fehler: Anapher und Alliteration verwechseln.
- `symbol`: Frage „Ist das Ding im Text wirklich da?“. Fehler: Metapher für Symbol halten.
- `gedicht-form-und-inhalt`: Treppe bauen, Hypothese prüfen. Fehler: Wirkung ohne Beobachtung.
- `gedichte-vergleichen`: zwei Treppen, Gemeinsames und Unterschiede sortieren. Fehler: zwei Nacherzählungen nebeneinander.
- `novelle`: Steckbrief neben der Kurzgeschichte, Wendepunkt auf der Kurve, Rahmen und Binnenhandlung. Fehler: Rahmen für Pflicht halten.
- `geschlossenes-drama`: fünf Abschnitte auf der Kurve. Fehler: retardierendes Moment mit Höhepunkt verwechseln.
- `dialog-analysieren`: Schritte, Absichten, Beziehung belegen. Fehler: Inhalt nacherzählen statt Absicht.

Umfang: drin ist alles unter „Kapitel“ im Issue. Draußen: Vers, Strophe, Reim, Vergleich, Metapher, lyrisches Ich, Kurzgeschichte, Bauelemente des Dramas (nur Wiederholung), Reden und Werbung (E26), Erzähltexte deuten und Interpretation (E30). Nur Deutsch.

Quellen: Lernlandkarte Deutsch; Lautschrift im Wiktionary und DWDS für Betonungen; Werke nur gemeinfrei, Wortlaut an Scan oder an korrekturgelesener Ausgabe geprüft, die Quelle steht am Text.

Prüfungen (Kind Klasse 9-10 an der ganzen App, Fach Deutsch, je zwei Durchgänge; dazu eine Didaktik-Prüfung mit 25 Funden):
behoben sind u. a. verratene Lösungen, zu leichte Aufgaben, mehrdeutige Zuordnungen, erfundene Zitate-Form, Markierstellen.
Offen (Vorlage, nicht App): der Tastaturhinweis und die schwebende Markierleiste von `MarkingExercise` auf dem Handy.
Nicht geprüft: KI-Tutor, Foto-Upload, Screenreader, Betonungen am Duden (alle 92 mehrsilbigen Generatorwörter an der
Lautschrift im Wiktionary belegt).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Recherche bestätigt: Storm gegen Wolfenstein, Emilia Galotti (Antwort des Orchestrators an Stelle des Creators)

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn. Issue: „Ich untersuche, wie ein Gedicht, eine Novelle oder ein Drama gebaut ist, und zeige mit Belegen, wie die Form die Aussage trägt.“
- Learners: subject, school year, prior knowledge. Issue: Deutsch, Richtstufe 9-10; Vorwissen aus den Explainern Gedichte, Erzähler/Kurzgeschichte, Figuren, Theater.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel). Vorbilder des Orchestrators: deutsch-gedichte, deutsch-erzaehltexte-deuten; Übungen.
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments. Issue, je Kapitel „Falsche Antwort“.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests). Ich, aus gemeinfreien Texten und eigenen Sätzen.
- Amount: how much content in the first version; what comes later. Issue: alle sechs Kapitel.
- Languages: German only, or German and English. Never English only. Regeln: nur Deutsch.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode. Ruhig, Aussehen der Laufzeit.
- Terms: the creator's words for the main things in the app, used everywhere. Fachausdrücke der KMK und der Karte.
- Finding the app: what teachers and parents would search for. Metrum, Versmaß, rhetorische Figuren, Gedichtanalyse, Gedichtvergleich, Novelle, Drama, Dialoganalyse (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zum Plan E31 (Orchestrator an Stelle des Creators), mit Entscheidungen 1 bis 6

### Content method

Sechs Kapitel, je mit Sammel-Wiederholung („Das brauchst du hier“) am Anfang, wo etwas von außen nötig ist. Jede Seite: Pflichtfrage der Laufzeit, dann Übungen von leicht zu schwer; jedes Kapitel endet mit einer offenen Aufgabe (Checkliste und Musterlösung).

| Kapitel | Seiten | Muster |
|---|---|---|
| metrum | versfuss, umbauen-und-brechen | `Versmass` generiert (Wort, dann Vers, dann Umbauen); Strophe aus Rilke „Der Panther“; offener eigener Vers |
| bilder | figuren, wirkung, symbol | `Stilfigur` generiert (benennen, Wirkung); Symbol an Meyer „Zwei Segel“ mit Markierübung; offener eigener Satz |
| gedicht | treppe, vergleich | `Deutungstreppe` (bauen, prüfen); Storm „Die Stadt“ und Wolfenstein „Städter“: Markierübung, zwei Treppen, `Sortieren`; offener Vergleichssatz |
| novelle | merkmale, wendepunkt-und-rahmen, am-werk | `Steckbrief` (Novelle, Kurzgeschichte, beide); `Erzaehlkurve` mit Wendepunkt (Keller); Rahmen und Binnen (Storm „Schimmelreiter“); Auszüge mit Markierübung; offene Aufgabe |
| drama | fuenf-akte, emilia-galotti | `Erzaehlkurve` mit fünf Abschnitten und retardierendem Moment; `Steckbrief` geschlossenes Drama; offene Aufgabe |
| dialog | verlauf-und-absicht, beziehung | Auszug aus einem gemeinfreien Drama: `Handlungstreppe` (Gesprächsschritte), `Figurenkarte` (absicht), `Figurenkonstellation`, `Deutungstreppe`; offene Aufgabe |

Daten in `src/data/`, Texte in `src/texts/`, Meldungen als Vorlagen in den Daten. Ein neues Kapitel braucht Ordner, `chapter.yaml`, Eintrag in `app.yaml`.
Was die App nicht kann: eigene Texte der Lernenden prüfen (nur Checkliste und Musterlösung).
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite metrum/versfuss: Wiederholungsseite, Versmass (Wort, Vers), Versbaukasten mit Test über viele Seeds, Pflichtfrage
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die übrigen Seiten folgen diesem Muster. (Orchestrator) Zu 1: gebaute Sätze dürfen üben, belegen aber nichts. Zu 2: Betonungen vor Veröffentlichen belegen, sonst Wort aus dem Generator nehmen.
- [x] Seite metrum/umbauen-und-brechen: Versmaß umbauen, Strophe aus Der Panther, offener Vers
- [x] Kapitel bilder: Stilfigur mit Generator, Wirkung, Symbol an Zwei Segel
- [x] Kapitel gedicht: Deutungstreppe am Panther, Vergleich Die Stadt und Städter
- [x] Kapitel novelle: Steckbrief, Erzählkurve mit Wendepunkt, Rahmen und Binnenhandlung, Auszüge
- [x] Kapitel drama: fünf Akte auf der Kurve, Steckbrief, Emilia Galotti
- [x] Kapitel dialog: Verlauf, Absichten, Beziehung, Deutungstreppe
- [x] Prüfer (Kind, Fach), danach Fable-Prüfer; Funde beheben
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen (stehendes Ja des Creators, vom Orchestrator weitergegeben)
- [x] (skipped: übernimmt der Orchestrator) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] (skipped: übernimmt der Orchestrator) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: kommt per kleinem PR auf main, den der Orchestrator mergt) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Commit; Recherche, Plan, Musterseite und Veröffentlichen bestätigt, veröffentlicht (PR #1, 78cba47). Pages und Katalog
übernimmt der Orchestrator.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Keine Nachricht des Menschen. Vom Orchestrator: Musterseite bestätigt, Frage nach belegten Betonungen vor dem Merge (alle 92
mehrsilbigen Generatorwörter am Wiktionary belegt), Merge und Abschluss.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

- Suchbegriffe für „Finding the app“ (guess, unter „Answers“).
- Betonungen über die Lautschrift im Wiktionary und DWDS statt Duden belegt.
- Texte gekürzt und mit eigenen Zeilen gezählt; im Quellenhinweis steht das dabei.
- Die erste Fassung war an vielen Stellen zu leicht (verratene Lösungen, Sortieren nach äußeren Merkmalen); erst die
  Didaktik-Prüfung am Ende hat das gezeigt.
- Kopierte Komponenten: neue Datenfelder müssen auch in der Prop-Liste der Vue-Datei stehen, sonst schneidet der Build
  sie ab (nur eine Warnung).
