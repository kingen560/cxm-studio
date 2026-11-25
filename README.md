# CXM Studio — MST 0220

[Open the app](https://kingen560.github.io/cxm-studio/)

Unofficial essay and case practice for Customer Experience Management, Fall 2026. The interface, authored questions, lessons, rubric and flashcards are in English. Original PDFs and your existing answers are not translated or modified.

## Practice

- 24 essay/case questions and 36 reviewed concepts across 12 topics.
- Untimed practice, 15–120 minute focus sessions and a 180-minute simulation with four varied questions. Four questions is a training choice, not a verified exam structure.
- Autosaved drafts, editable submitted answers, preserved version history, transparent rule-based text checks and separate rubric self-assessment.
- Personal learning gaps, new tests from those gaps, mini-lessons, progress statistics and export/import.

## Flashcards

96 cards are available immediately: 36 concept cards, 36 applications and 24 cases. Choose all, multiple study chapters, a source PDF, learning gaps or saved/reviewed cards. Unlimited practice shuffles each round and keeps going until you stop. Pause/resume preserves your exact position across reloads. Due-only review remains available. Ratings update a simple spaced-repetition schedule.

Chapters are study groups linked to Lecture 12 PDF pages, not original PDF chapter numbering. The PDF filter uses the exact cited source. “All” means all reviewed cards, not exhaustive coverage of every page of the 40 source PDFs. PDFs without reviewed cards show zero. You can write custom question/answer cards, choose any registered PDF and a valid page, and include these cards in progress exports.

## AI and ChatGPT

After submitting an answer, **Copy for ChatGPT** creates a review pack containing that answer, the question, rubric and reviewed summaries with source references. Paste it into ChatGPT or this chat. It does not send anything automatically, include original PDFs or synchronise feedback back into the app.

Automatic semantic feedback is not connected. The optional adapter expects a separately secured backend; see [integration notes](docs/AI-INTEGRATION.md). No API key belongs in this repository or the browser. Local text checks work without an AI service and are explicitly not grading.

## Sources and privacy

The sources are the available local Canvas archive and Lecture 12 (108 pages). Page 4 confirms three hours and essay-like questions. Source limitations are documented in the app. The previous syllabus ZIP was unavailable; this is not a verified complete syllabus package.

Course PDFs are excluded from the public repository. Connect your copies in Settings; exact known files are checked with SHA-256. Answers, PDFs and custom cards stay in your browser. Export regularly: clearing browser storage can delete progress. Existing Norwegian-era answers, custom questions and card schedules remain compatible.

## Run and test

Requires Python 3 for a local server and Node 20+ for tests/build. No npm dependencies.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
# Open http://127.0.0.1:4173
npm test
npm run build
```

`dist/` contains only the static app. The live GitHub Pages site deploys from `main` / root. Do not upload `course-files/` or personal progress exports. Increment the shell cache version in `sw.js` when changing app files. Close all old app tabs and reopen to activate an update; this preserves progress.

This app is not made or approved by BI and does not provide authoritative examiner grading.
