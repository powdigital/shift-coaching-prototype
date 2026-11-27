# Shift Coaching (prototype)

> **Prototype with dummy data.** This is a design and engineering prototype for a personal-trainer coaching dashboard. Every client, reading, chart and report in it is fictional sample data. It is not a live product, and none of its thresholds or reports are clinically validated.

Self-contained coaching intelligence prototype: client overview, session planning, progress monitor, injuries and client notes. No framework or build tooling beyond Node.

## Run

Open `index.html` in a browser. To rebuild and test:

```bash
npm run build
npm test
```

Commit history was reconstructed from the dates the files were last saved.

## Shared usability and motion foundations

This pass adds source/ui.js and source/ui.css: native motion, focus restoration,
keyboard section navigation, consistent control states and larger touch targets.
Reduce Motion is respected. The deliberate drag timing remains 350 ms hold,
250 ms settle and 300 ms relocation. No external UI or animation library is used.
Charts avoid redundant redraws and repeated tooltip work. See UI-GUIDELINES.md for
the interaction contract, Material/Android references and implementation limits.
Desktop and 390 px layouts, focus return, keyboard navigation and chart reveal
were checked in the browser. The automated suite currently has 69 checks.

## Independent sessions and PT overrides

Open Sessions after Overview, use Plan session in the header, or follow the
Weekly programme card. Build from a template, add and reorder exercises, edit
sets/reps/time/load/rest/instructions, then confirm readiness as the PT. Templates
are illustrative starting points, not personalised or clinically cleared plans.

Client preview supports starting, logging outcomes and effort, marking skipped
exercises with reasons, attaching videos and completing a final check-in. It is
an on-device demonstration, not a separate authenticated client account. No plan
or feedback is sent. MP4/WebM/MOV attachments up to 30 MB use local IndexedDB;
playback depends on the browser's codec support, with a download fallback.

PT feedback has a source (video, in-person observation or client check-in), a
whole-session or exercise target, private observation and separate client-facing
instruction. The trainer may link a video, save a copy in Client Notes, switch to
1-to-1 coaching, and choose whether the instruction carries into the next copied
session. Copies default back to independent and draft, with fresh exercise IDs,
no results or videos, and only explicitly carried feedback. Ordinary copying
also retains the base exercise instructions.

Original start/completion snapshots and logged results survive coaching changes.
Mid-session instruction changes require client acknowledgement before more
logging. Once started, structural changes require a new copy; PT instructions
remain editable through feedback. No automatic AI analysis is performed.

Sessions are stored per client under shift.sessions.v1. The Export session button
saves a JSON record; client preview exports omit private PT observations. Video
bytes are not embedded in this export. The existing Notes backup/reset does not
include session records. Shared ZIPs contain code and examples, not browser data.

Editing: session-library.js (templates and exercise catalogue), session-model.js
(state and rules), sessions.js (UI), sessions.css (layout). The session module is
separate from AI Monitor so live AI is not required to demonstrate this workflow.

## Run AI Monitor

New tab between Overview and Client Notes. Uses the supplied pt_metric_matrix.json
(12 goals, 63 metrics, 30 starter rules). The original matrix is included unchanged.
Label a goal, confirm its family, adjust suggested metrics, add custom data points,
record PT context and fine-tuning, and choose 1–52 weeks or Always run.

This release is a simulation. There is no LLM call, API key collection, scheduler,
email delivery or background data polling. Simulation was selected for now.
Model connection settings show Gemini and JEV as future options. Never put real credentials into
this static demo. Production connections require a backend and protected storage.

A deterministic coverage gate requires 14 distinct days per selected metric, or
2 readings spanning 28 days for slower metrics. These are prototype gates, not
clinical validation. All selected metrics must meet the gate. The matrix rules
remain reference text and are not automatically executed. Goal-based exclusions
are enforced; personal contraindications require PT review and client context.

Use Data input and simulation controls to enter dated readings or simulate 7/28 days.
Synthetic samples have explicit labels and do not replace original report evidence.
Reports show current observations and missing coverage. Drafts can be saved to
Client Notes or downloaded. Client-facing drafts omit internal context and require
PT approval before download; changes to metrics/data/context invalidate approval.
The data request is an editable email draft only. Optional app guidance links to
Apple, MyFitnessPal and Withings support documentation.

Monitor state is stored per client under shift.monitors.v1 in browser localStorage.
It is not included in the existing Notes backup or in shared ZIPs. Downloads preserve
report snapshots. Export model request saves the inputs for a future provider adapter.

Editing: monitor.js (workflow), monitor-model.js (logic), monitor.css (layout),
monitor-engine.js (provider contract and response validation),
monitor-matrix.js (embedded data), pt_metric_matrix.json (original supplied matrix).
See MODEL-CONNECTIONS.md for the JEV adapter plan and hosted-provider requirements.
Browser checked: first-use setup, goal suggestions, running, data readiness, report
generation, client approval and email draft. Run npm test for automated checks.

## Notes and injury interactions

Notes support confirmed permanent deletion from this browser’s client records. Bundled example notes are suppressed by saved deletion IDs; original source fixtures and previously exported backups remain unchanged. Alert notes have a red outline and remain at the top until deleted, newest first. Previously saved expiry dates no longer affect their position.

Injury dots can be dragged directly. The selected item panel transitions for 300 ms with interaction locked, respecting Reduced Motion. Dashboard card selection scrolls the expanded card into view.

## Drag interaction timing

Hold the handle for 350 ms to activate. A destination must remain selected for 250 ms. Reorders are separated by at least 300 ms; layout and drop animations last 300 ms. Move at least 16 pixels after a swap to avoid stationary-pointer oscillation. Keyboard repeats are limited to 250 ms. Reduced Motion suppresses layout animations without removing timing guards. The ghost follows the pointer continuously. Timings are prototype choices, not mandated Apple HIG values.

## Chart presentation refresh

Dashboard charts show one metric, numeric scales and period changes. Attendance uses attended versus scheduled bars. Coherent illustrative fixtures replace the split report/demo curves in the dashboard; original report evidence is unchanged. All 38 automated checks pass.

## Injuries body map

Injuries appears after Client Notes. Choose Add item, then click the diagram.
Labels accept 60 characters and resize to the text. Select a marker to attach
files, move it, or remove it. Removal has an Undo option. Keyboard placement:
focus the diagram after Add item, use arrow keys, then Enter; Escape cancels.

Supported attachments: PNG, JPEG, WebP, PDF, DOC, DOCX, TXT and DICOM (.dcm),
up to 10 MB each. Images preview in the app; other files download for viewing.
The supplied body diagram is embedded in the standalone HTML.
Annotations and attachments stay per client in this browser on this device.
They are not included in the existing Notes backup or the shareable ZIP.
Keep original medical documents separately. No anatomical location is prefilled.

Editing: source/injuries.js and source/injuries.css contain this feature.
Browser checks passed for marker creation, editing, reload persistence,
file attachment and image preview. Test annotation was removed afterwards.

# Shift Coaching: card dashboard

The Overview is now a responsive grid of equal-sized cards. Existing client notes, payment history, source reports and trainer approval flows remain available.

## Use the dashboard

- Click a card or its expand arrow to open it across the full grid width. Click the minus control to collapse it.
- Drag the dotted handle to arrange cards. During the drag, cards become labelled shapes and a translucent copy follows the pointer. Release to place it; Escape cancels. Focus a handle and use arrow keys for keyboard reordering.
- Use 30 days, 6 months or Year to change the chart window. New workspaces start at 30 days. The chosen range is remembered with the client layout.
- Available cards lists data sets not currently on the dashboard. Add one to the top. Expand a card and use its × control to return it to the library without deleting the data.
- Add Data Source offers app demos or local file imports.

## Data and sources

The default workspace has 12 cards. The library includes all principal measures, the eight training types, capability pathways, behaviour checks, September commitments, the primary objective, programme, attention, AI review and briefing. Detailed original data remains accessible from the source and inventory panels.

Original report readings remain separate from deterministic synthetic history. Overlapping dates retain the same synthetic values when changing the time window. Grey dashed lines are demo data, blue lines are report or imported values. Nutrition headlines are August averages; their charts may show individual daily readings. Weight change preserves its June baseline and source gaps, with the estimated-deficit comparison in the expanded view. Unmeasured capability baselines stay unmeasured.

App connections are simulated. The picker includes Apple Watch data, Fitbit, MyFitnessPal and Withings, plus 15 additional app examples. They are a curated selection, not a verified current top-15 ranking. Apple describes the health-app ecosystem at https://www.apple.com/health/ and lists examples in https://www.apple.com.cn/newsroom/cn/pdfs/Health-Report-CN-July-2022.pdf. No third-party account is contacted or authenticated.

## File imports

CSV and JSON import measurement series after choosing date and numeric-value columns. Use ISO dates (YYYY-MM-DD), one observation per date and up to 10,000 rows. PDF, DOCX, XLSX, TXT and XML are stored as original document files and can be downloaded from their cards. These document formats are not automatically parsed as measurements. Maximum file size: 10 MB. A sample CSV is included in the demo package.

Uploaded originals are saved in this browser’s IndexedDB database. Layout and imported chart metadata are saved per client in localStorage. These are device-local prototype stores, not a server database. Changing browser, file location or website address creates a separate storage context. Existing notes/approval backups do not include uploaded files or the new dashboard layout. Keep original files separately. The shareable HTML includes the supplied report and built-in demo fixtures, not files imported into your browser during use.

## Feature modules

| File | Responsibility |
|---|---|
| source/card-data.js | Card catalogue, report mapping and reproducible demo history |
| source/card-store.js | Per-client layout storage and IndexedDB file storage |
| source/card-grid.js | Pointer/keyboard reordering and movement animations |
| source/data-sources.js | App picker, CSV/JSON mapping, file validation and imports |
| source/dashboard.js | Card rendering, expansion and available-card library |
| source/dashboard.css | Card grid, source dialogs, responsive states and animations |
| source/charts.js | Shared chart rendering, tooltip and keyboard interactions |
| source/app.js | Existing client shell, notes, payments and coaching workflows |

Build: `node build.cjs`. Checks: `node --test tests/*.test.cjs`. No dependencies to install. The build embeds all scripts, styles, assets and report data into index.html.

## Validation for the card revision

Browser checks passed for full-width expansion, changing the chart period, adding an available card, opening the source picker, and importing a CSV into a new chart card. Code-level checks cover consistent history, source preservation, client isolation, malformed CSV rejection, initial card rendering, drag reordering, Escape cancellation and keyboard reordering. Existing approval and note tests continue to pass.

Automatic browser approval review blocked the final live pointer-drag check. The live animation and final responsive pass have not been visually verified in this revision. The drag logic has passed isolated code-level checks.

---

## Earlier prototype details

# Shift Coaching v2

A self-contained, interactive coaching prototype, built from the supplied current Shift Coaching interface and Lucy's August report.

## Open the demo

Double-click **index.html**. It contains the interface, styles, JavaScript, report data, original charts and source inventory. No installation, account or internet connection is required. You can copy that one file to another computer.

The separate `source/` and `assets/` folders are provided for editing and inspection. They are not required to run the standalone `index.html`.

## Five-minute demonstration

1. **Start with Lucy.** The coaching picture combines achieved fitness/strength targets with the remaining fuelling, recovery and 4×4 questions.
2. **Follow an observation.** In Needs attention, open the strength/Bikram topic. Inspect the session durations, TRIMP total, subjective response and imported coaching decision. Open an original source chart.
3. **Review AI advice.** Choose Review draft. Edit the recommendation, then approve it as the trainer. Saving a later edit returns it to draft and removes the prior approval.
4. **Make a week tangible.** Build draft week, edit a day and review the allocation checks. Approve the illustrative week. It stays separate from August workout evidence.
5. **Prepare the next session.** Open the briefing, add a note and download the briefing. Only approved AI recommendations are included as advice.

The built-in **Demo guide** opens these steps from within the app. Sarah retains the original sample dataset, notes and payment records. The other existing clients remain in the searchable sidebar; missing detailed records are shown clearly.

## Working interactions

- Search and filter clients, switch client profiles and use the existing Overview, Client Notes and Payments Received tabs.
- Inspect the original chart images, individual chart readings, data provenance and the complete source inventory.
- Switch between June-to-August and August training-load views. Compare August targets with September commitments.
- Confirm a primary objective locally, add searchable notes and record a reason when resolving or dismissing a review topic.
- Edit, approve and reject example AI drafts. Approval stores the trainer, time and revision. Approved-only briefings update from that state.
- Create and edit an illustrative September week. A subsequent edit invalidates its previous approval.
- Download a session briefing, a full evidence review, chart data, source inventory or a backup of the data and local changes.
- Restore a validated backup or reset local demo changes. The embedded source evidence cannot be replaced by an imported backup.

## Data integrity

The prototype includes all eight training types, four adherence checks, six capability pathways, nine September commitments and five original chart images. The full extracted inventory is readable and downloadable inside the app.

Printed source values, visual estimates, missing values and local demo interactions remain distinct. Original chart images and the extracted dataset are retained. The source has no recoverable, reliably aligned daily-load series for its fuelling graphic, so the interface explains that gap and provides the original image. It does not create a misleading series.

August results retain their August targets. September commitments are future plans. The report heading runs through 29 August, most charts through 25 August, and the final VO₂max marker appears around 24 August. Those cut-offs are preserved. Absolute weight remains hidden.

53 recorded workouts are not PT attendance. Lucy’s source contains no appointment records; the attendance comparison is explicitly labelled as invented demo records. Sarah's values are clearly identified as illustrative and are never substituted for Lucy's missing data.

## Local storage and moving between computers

Notes, approvals, the confirmed objective, review decisions and the draft week are saved in browser storage. Storage is specific to the browser and the location from which the file is opened. Moving or renaming the HTML file, changing browsers, using private browsing or clearing browser data may make those changes unavailable.

Before moving a demo, choose **Export → Data & changes backup**. On the other computer, open the prototype, then **Demo settings → Restore backup**. If browser storage is unavailable, changes remain in the current session and can still be backed up.

## Prototype boundaries

This is a functional front-end prototype, not a deployed production service. It has no live fitness AI model, wearable integrations, account authentication, remote database, client messaging or real payment processing. The example AI drafts are predefined from the source evidence and are labelled as demo drafts. PT approval is a local review interaction, not identity-verified authorisation.

Source report information remains visible in the file; distribute it only to the audience you intend. No data is uploaded by the prototype. Actual deployment, live integrations, authentication, access controls and model validation are separate production work.

## Editing the prototype

This uses dependency-free HTML, CSS and JavaScript, with separate modules for report data, state transitions, chart rendering and interface behaviour. Selected Lucide icons are included locally with their licence.

| File | Responsibility |
|---|---|
| `source/index.html` | Editable document shell |
| `source/styles.css` | Layout, colours, responsive states and print styles |
| `source/app.js` | Views, event handling, drawers, notes and exports |
| `source/model.js` | Approval transitions, client-local state and backup validation |
| `source/charts.js` | Responsive SVG charts and pointer readouts |
| `source/data.js` | Structured values, goals, insights and commitments from Lucy's report |
| `source/chart-data.js` | Reconstructed chart values with per-row provenance |
| `source/legacy-data.js` | Preserved illustrative data from the supplied current interface |
| `source/Shift-Coaching-source-inventory.md` | Complete source inventory and limitations |
| `assets/` | The five original chart images |
| `build.cjs` | Packages everything into the standalone root `index.html` |
| `tests/` | Source-coverage, state-transition and controller/template checks |

After editing, rebuild with Node.js:

```sh
node build.cjs
```

Run the included checks:

```sh
node --test tests/*.test.cjs
```

No package installation is required. `build.cjs` regenerates `source/inventory.js` from the Markdown inventory and embeds the assets into the standalone HTML. Edit the source modules, then rebuild; direct edits to the generated root HTML will be replaced by the next build.

## Validation performed

The included checks cover report completeness and numeric values, approval/rejection/edit transitions, approved-only briefing exports, client isolation, local reload, draft-week approval invalidation, malformed-backup rejection, text escaping, source immutability and self-contained packaging. All source scripts and bundled inline scripts have been syntax-checked. The local HTTP preview returns successfully.

Controller/template checks use a DOM adapter. The contrast and layout revision was also checked in the browser: separate commitment rows, natural-height capability cards, removal of the Imported report card, and desktop and narrow-screen presentation. A broader production QA pass remains separate.

## Meaningful chart comparisons

The chart revision adds small, labelled comparisons while preserving every source value:

- Objective bars compare July demo values (VO₂max 23.4, BSS 16 kg, strict press 2 clean reps at 30 kg) with August report outcomes (25.05, 20 kg, 4 clean reps). Each bar starts at zero and has an August target marker.
- Attendance uses invented eligible appointments: June 8/12, July 10/12, August 11/12, with an illustrative 90% target. These are not Lucy’s workout records.
- Training load compares the report’s late-July reading of about 1,055 with 1,210 on 25 August, about 15% higher. The different rolling windows remain disclosed; this is not an optimal-load target.
- Recovery shading uses invented July personal ranges of 60–85 ms HRV and 45–50 bpm resting heart rate. These are labelled demo baselines, not clinical thresholds.
- Nutrition shows August target bands and approximate counts from reconstructed plotted readings: protein 7/25 at or above 120 g; carbohydrate 13/24 inside 100–150 g and 3 below. Counts are approximate because the curves were read from images.
- Weight change keeps the common June baseline, observed and estimated endpoints, and the 3.4 kg modelling gap. No artificial weight-loss target is added.

Synthetic comparisons are defined separately as `demoComparisons` in `source/app.js`. They never overwrite report data, enter AI recommendations, or get presented as report evidence in exported briefings. The source inventory and chart CSV continue to describe only the supplied report.

## Filled client notes and payment history

Lucy now has 12 built-in demo notes, including seven content previews: one health-report PDF, two Word documents, two surveys and two spreadsheets. These are filled in-app previews, not actual uploaded Office or clinical files. The severe leg injury during 2024 with six months of disruption, minor nut allergy and sleep/eating background were supplied by the user. Additional dates, observations and survey answers are invented and labelled. Clinical diagnosis and clearance are not inferred. Existing locally added notes remain intact and the demo entries are client-specific.

Ten invented paid transactions total £2,100: eight £240 monthly packages, a £120 initial review and a £60 additional session. The September £240 package is planned and excluded from received totals. Each paid record has a working receipt view. These fixed demo fixtures remain embedded in the standalone file and separate from the original report and locally saved notes.

## Chart interaction polish

Rollover readouts snap to actual observation dates, compare only readings on that same date, and highlight the selected point. They float above the line and flip below when the sticky header would obscure them. Dates are shown once per readout; units remain in the chart’s surrounding labels rather than repeating in every value. Plot unit labels remain only for the two recovery measures, where they distinguish the stacked charts. Keyboard users can focus a chart and use Left/Right, Home/End and Escape.
