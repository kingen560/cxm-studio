# CXM Studio — MST 0220

[Open the app](https://kingen560.github.io/cxm-studio/)

Unofficial essay and case practice for Customer Experience Management, Fall 2026. The interface, authored questions, lessons, rubric and flashcards are in English. Original PDFs and your existing answers are not translated or modified.

## Practice

- 28 original essay/case questions and 36 reviewed concepts across 12 topics.
- Untimed practice, 15–120 minute focus sessions and a 180-minute simulation with four varied questions. The four tasks target diagnosis, design, evaluation and synthesis. Their suggested writing times total 165 minutes, leaving 15 minutes for planning and review. This is a practice structure.
- Multiple-choice exam with 12 questions across 12 topics, a 25-minute timer, shuffled answers, explanations and local attempt history. Each new exam draws from 24 items.
- Autosaved drafts, editable submitted answers, preserved version history, case-specific review criteria and rubric self-assessment.
- Personal learning gaps, new tests from those gaps, mini-lessons, progress statistics and export/import.

## Flashcards

The default deck has 67 theory cards covering definitions, differences, models and dimensions. Another 36 short applications are available as an optional deck. Choose by study chapter, PDF, card type, essay gaps, latest missed or partial rating, or saved cards. Unlimited practice mixes topics each round and keeps going until you stop. Pause/resume preserves your exact position across reloads. My theory mistakes brings together cards most recently rated Missed or Partial. A later successful recall removes the card from that list. Due-only review remains available. Ratings update a simple spaced-repetition schedule.

Chapters are study groups linked to Lecture 12 PDF pages, not original PDF chapter numbering. The PDF filter uses the exact cited source. “All” means all reviewed cards, not exhaustive coverage of every page of the 40 source PDFs. PDFs without reviewed cards show zero. You can write custom question/answer cards, choose any registered PDF and a valid page, and include these cards in progress exports.

The design rationale and research are in [Practice design](docs/PRACTICE-DESIGN.md).

## AI and ChatGPT

After submitting an answer, **Copy for ChatGPT** creates a review pack containing that answer, the question, rubric and reviewed summaries with source references. Paste it into ChatGPT or this chat. It does not send anything automatically, include original PDFs or synchronise feedback back into the app.

Automatic semantic feedback is not connected. The optional adapter expects a separately secured backend; see [integration notes](docs/AI-INTEGRATION.md). No API key belongs in this repository or the browser. Case criteria and self-assessment work offline.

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
