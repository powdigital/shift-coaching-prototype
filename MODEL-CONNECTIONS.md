# Monitor model connections

Simulation is the chosen mode for this release. It requires no account, key,
network request or API spending. Gemini and JEV appear as future connections only.
The existing metric matrix remains the rule reference; no thresholds have been
clinically validated and the simulation does not perform LLM reasoning.

## Implemented boundary

`source/monitor-engine.js` owns the provider catalogue, a versioned request builder,
asynchronous review entry point and response validation. `monitor.js` consumes
that result without depending on a particular model API. Existing saved monitors
remain compatible. New report snapshots record provider, model, revision and time.

The `shift.monitor.v1` request contains the goal, selected metrics with dates and
source labels, coverage, matrix rules, separately identified trainer guidance and
required review policy. The JSON export is a development handoff, not an upload.
It contains the selected client's name, readings and entered PT context, so it must
be handled as client data. It does not import files, Client Notes or Injuries
implicitly. The PT may explicitly record relevant context in the monitor.

The response contains readiness, evidence-linked observations, missing selected
metrics, an internal PT report and a separate client draft. A waiting response has
no report drafts. Structural validation rejects unsupported versions, unknown
metric references and report generation before the coverage gate. It discards
fields that might purport to approve or send a report. This checks structure and
coverage only; it cannot establish whether model claims are true or safe.

Simulation calls the existing deterministic report generator. No response text is
executed as code. Rendered text is escaped. A monitor revision change during an
asynchronous review invalidates that response. PT approval is still a separate
explicit action, and there is no email sender or automatic scheduling service.

## Adding a real model later

1. Create a server-side provider adapter. Keep credentials on that server and add
   authenticated, client-scoped access. Never place provider secrets in this HTML
   file, localStorage or the shared ZIP.
2. Recalculate readiness and permissions on the server. Agree model-specific
   measurement units, provenance, input limits and data-quality requirements.
   Several matrix entries describe composite measures that need explicit mapping
   before real inference. Do not infer unit conversions from a metric label.
3. Send an application-controlled system instruction separately from PT guidance,
   raw notes and measurements. Guidance is untrusted context, not executable code.
   Require a data preview and explicit choice before any hosted transmission.
4. Map the provider response into `shift.monitor.v1`, then validate it. Add evidence
   checks, clinical scope limits and adversarial tests before live client use.
5. Preserve draft-only output, trainer approval and revision checks. Store an audit
   trail. Add a persistent queue, weekly request limits, timeout handling and
   deduplication for scheduled reviews. No such scheduler exists in this release.
6. Enable that provider only after end-to-end tests. Handle missing credentials,
   quota exhaustion and failures explicitly. Never silently switch to paid models.

## JEV

JEV is reserved as a decision-model provider, not assumed to be compatible with a
chat or OpenAI API. Its future adapter needs the API specification, authentication,
input schema and units, native decision/evidence output, model version and hosting
requirements. Decisions should retain their native evidence and uncertainty.
If JEV supplies decisions but no readable report, a separately chosen report
renderer can present them; a language model must not invent or replace decisions.
No claim is made that JEV is connected, available or evaluated in this prototype.
The trainer workflow can stay the same once the adapter is implemented.

## Hosted options checked on 26 September 2026

Google lists a free tier for Gemini, but its current terms require Paid Services
when making API clients available to users in the UK, EEA or Switzerland. A
billing-enabled project is required for that API service. Do not market this UK
app as having guaranteed free Gemini inference. Check terms and price again when
activating a provider. Free ChatGPT/Claude consumer access does not grant free API
usage. There are no hosted provider calls in this release.

- Gemini pricing: https://ai.google.dev/gemini-api/docs/pricing
- Gemini terms: https://ai.google.dev/gemini-api/terms
- OpenAI billing: https://help.openai.com/en/articles/9039756
- Claude API billing: https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage
