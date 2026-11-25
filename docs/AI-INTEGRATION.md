# Optional AI integration

## Available now: manual ChatGPT handoff

Submit an essay and choose **Copy for ChatGPT**. The app prepares the current answer, case, question, full practice rubric and reviewed concept summaries with source names/PDF pages. Copy and paste the pack into ChatGPT. Original PDFs and other answers are not included. No automatic transmission or feedback synchronisation occurs. The prompt explicitly says the original PDFs have not been supplied and asks the reviewer to flag uncertainty.

## Automatic semantic assessment: not connected

GitHub Pages hosts static files and cannot keep a provider secret or execute the evaluation endpoint. The current adapter posts `{questionId, answer}` to the relative URL `./api/evaluate`. It deliberately fails honestly when no backend is configured.

To connect OpenAI, deploy a small backend with:

1. A server-side OpenAI API secret and selected model, never in the browser or GitHub repository.
2. Authentication, per-user quotas, request size limits, rate limits and a hard application spending cap. A public unauthenticated proxy is not appropriate.
3. A server-owned, reviewed question/concept catalogue. Look up the question ID on the server; do not trust arbitrary client-side rubric or source content. Reject unsupported custom question IDs.
4. A prompt that treats the student's answer as untrusted data, evaluates the four rubric criteria, identifies missing/misused concepts, quotes evidence and labels uncertainty. Reviewed study summaries are not substitutes for complete source texts.
5. A structured response validated server-side and again in `ai-adapter.js`:

```json
{"kind":"semantic-ai","model":"configured-model-name","feedback":"Evidence-based educational feedback","scores":[0,1,2,3]}
```

Each of four scores must be an integer from 0 to 4. Feedback must be plain text, at most 20,000 characters. No generated HTML is rendered. The app saves semantic feedback as a new answer history version rather than overwriting earlier feedback. Externally imported AI feedback is stripped.

A separate backend hostname requires an explicit allowlisted URL in the adapter, matching frontend Content-Security-Policy and restricted backend CORS/authentication. Alternatively serve the static frontend and API under one origin. The present same-origin adapter is an integration contract, not a running backend.

OpenAI API access requires account/billing setup; never paste a secret into this chat or a public file. No paid service or account has been created by this update.

Official starting point: https://developers.openai.com/api/docs/quickstart
