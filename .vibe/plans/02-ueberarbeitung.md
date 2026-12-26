---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Die Lernenden wissen auf jeder Seite, wozu sie etwas lernen und wie die Teile zusammenhängen, und prüfen ihre offenen Antworten an einer Checkliste mit Inhalt (Nachtrag 7, lernapps/apps#1506).

## Key decisions

- Branch `ueberarbeitung` statt `increment/…`: Auftrag des Orchestrators.
- Alle 14 Fachseiten umbauen, Wiederholungsseiten bleiben (Bestand).
- Fakten, gemeinfreie Texte, Quellen und Komponenten bleiben; keine neuen Sachfakten, neue Materialtexte sind ausgedacht.

## Notes

Bestand: Alle 14 Fachseiten haben kein Wozu und keinen Anschluss; die Erklärung ist Ich-Satz plus Tabelle plus Beispielbox plus Fehlerbox. Offene Aufgaben ohne Adressat und Material. Oft ist die richtige Option die längste.

Seitenaufbau neu: Anschluss und Wozu im ersten Absatz; Einstieg mit Fund; eine Erklärung im Fließtext mit höchstens einem Merksatz; Üben; offene Aufgabe mit Lage, Adressat, Material, Checkliste mit Inhalt, Musterlösung.

Offene Aufgaben (je Kapitelende, dazu treppe und wirkung):

| Seite | Lage und Material | Verlangt |
|---|---|---|
| umbauen-und-brechen | Spruch einer Freundin, vier Verse | den ungewollten Holperer vom gewollten Bruch unterscheiden und reparieren |
| wirkung | Redeentwurf eines Freundes an die Schulleitung | Wirkung dreier Figuren erklären, leeren Schlusssatz ersetzen |
| symbol | Filmszene einer Freundin | Symbol, Metapher und bloßes Ding unterscheiden |
| treppe | falsche Vortragsfolie zum „Panther“ | widerlegen und eigene belegte Kette bauen |
| vergleich | fehlerhafte Ausstellungstafel zu beiden Stadtgedichten | Fehler berichtigen, mit Versen belegen |
| am-werk | zwei ausgedachte Texte für die Bücherei | Novelle oder Kurzgeschichte entscheiden und begründen |
| emilia-galotti | fehlerhafter Entwurf für das Programmheft | Konflikt, Höhepunkt, Bau berichtigen |
| beziehung | ausgedachtes Gespräch, Frage einer Freundin | Beziehung und Absichten belegt beurteilen |

Bei Deutungen prüft die Checkliste den Beleg, nicht eine bestimmte Deutung. Keine Klassenstufe in Texten.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Sachfakten, geprüfte Quellen der ersten Version bleiben) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Seitenarten und Komponenten bleiben; neu ist nur das Material der offenen Aufgaben, Feld der Vorlage) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja zu Recherche und Plan. Das bereinigte Klimax-Beispiel ist genau die Art Sauberkeit, die gewollt ist. Mit dem Bauen wartest du auf mein „Weiter“. (Orchestrator an Stelle des Creators)

### Answers

- Umfang, Zielgruppe, Ziel: Auftrag des Orchestrators: „Überarbeite ‚Gedichte, Novelle, Drama‘ … nach Nachtrag 7“, Zielgruppe intern Klasse 9-10.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neuen Komponenten oder interaktiven Übungen) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zu Recherche und Plan. (Orchestrator an Stelle des Creators)

### Content method

Muster und Komponenten des Inhaltsleitfadens bleiben. Neu nur: Seitenaufbau nach Nachtrag 7 (Anschluss und Wozu, Fund, eine Erklärung, höchstens ein Merksatz) und `material` in offenen Aufgaben. Die Kapitel schreibt eine Session nacheinander, ohne Unteragenten.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung steht, Auftrag des Orchestrators) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel metrum umbauen (versfuss, umbauen-und-brechen), dazu die Musterseite; offene Aufgabe mit dem Spruch
- [x] Kapitel bilder umbauen (figuren, wirkung, symbol) und Überschneidungen der Figurenbeispiele bereinigen
- [x] Kapitel gedicht umbauen (treppe, vergleich)
- [x] Kapitel novelle umbauen (merkmale, wendepunkt-und-rahmen, am-werk)
- [x] Kapitel drama umbauen (fuenf-akte, emilia-galotti)
- [x] Kapitel dialog umbauen (verlauf-und-absicht, beziehung)
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] (skipped: kein neues Muster: Komponenten und Übungsarten bleiben; Screenshots bei 360 px angesehen) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: kein neues Muster; die Fachprüfung lief über alle Seiten im Fable-Durchgang) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Weiter: Ein Platz ist frei. Bau nach dem freigegebenen Plan bis „Fertig“ ohne Zwischenstopp. (Orchestrator an Stelle des Creators)
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Übungskennungen unverändert, die Auswahl der Selbsteinschätzung gilt weiter; der Build prüft sie) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Gemergt (PR #4). Leg noch Checkpoint und Rückschau als kleinen PR an („guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“, Creator), dann bist du fertig. (Orchestrator an Stelle des Creators)
- [x] (skipped: der Orchestrator hat PR #4 gemergt) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: entry unchanged) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: kommt per kleinem PR auf main, den der Orchestrator mergt) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; bestätigt und veröffentlicht (PR #4, c23aeab). Deploy grün, neue Fassung unter der Adresse der App geprüft.

### Creator turns after the plan

Keine Nachricht des Menschen. Vom Orchestrator: erst warten, dann „Weiter“, nach dem Merge Auftrag für diesen PR.

### Where I had to guess

- Lagen und Materialtexte der offenen Aufgaben selbst erfunden.
- Die Prüfung durch Dritte lief als ein Fable-Durchgang (Lernenden- und Fachsicht), 20 Funde, alle behoben.
- Nicht geprüft: Emilia-Stelle „Mit Ihnen?“ außerhalb der Textdatei, Screenreader, KI-Tutor.
