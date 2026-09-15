# Shift Coaching Overview: layout specification

## Design decision

Keep the existing Shift Coaching shell and turn Overview into a **coaching summary followed by evidence**. The top should answer: what is Lucy working towards, what changed, what needs review, and what should inform the next session? The rest of the same page carries every relevant chart, behaviour, goal and commitment from the briefing.

“Main screen only” means one scrollable Overview with in-place expansion and a detail drawer. It does not mean compressing six source pages into one viewport. Preserve the Overview, Client Notes and Payments navigation, but implement only Overview for this prototype.

Use the accompanying **Shift-Coaching-source-inventory.md** as the content authority. Its source IDs are referenced below. The five original chart images are supplied in `source-charts/`. Reconstructed chart readings are explicitly approximate and must not be presented as original health records.

## 1. Persistent shell

| Element | Specification |
|---|---|
| Client sidebar | 248 px at a 1440 px desktop width. Shift Coaching branding, Search clients, existing filters, scrollable client rows, next-session/status summaries where known. Highlight Lucy. Other clients can remain labelled demo fixtures. |
| Client header | Sticky; name Lucy, report context, client status only if known, source/coverage summary. Age, surname, next/last appointment and join date remain unknown unless explicitly supplied. Use initials in place of an invented photograph. |
| Header actions | Add note, Prepare session, more actions. A small same-screen note drawer is sufficient; no Client Notes screen. Preparing a session opens a briefing drawer and does not book an appointment. |
| Tabs | Overview selected; Client Notes; Payments. Preserve the existing Payments Received wording if retaining the screenshot's exact label. No new main navigation tabs. |
| Period and source | “August 2026 review” and “Report through 29 Aug · most charts through 25 Aug”. Label this a historical imported report. Show local cut-offs on charts. |
| In-page navigation | Small anchor links: Summary, Behaviours, Trends, Next steps. These scroll within Overview and retain the selected client and period. |

Use the screenshot's light theme, blue primary actions, white cards, subtle grey workspace and restrained borders. Do not turn this into a consumer fitness screen or a rebranding exercise.

## 2. Desktop layout and hierarchy

At 1440 px: 248 px sidebar, 24 px workspace padding on each side, 20 px gutters. The remaining content width is approximately 1144 px. Use a 12-column grid; the upper section splits approximately 744 px / 380 px. Lower evidence panels can span all 12 columns.

| Vertical order | Main area | Right area | Approximate height |
|---|---|---|---:|
| Sticky shell | Client header, tabs and review period across workspace | | 132 px |
| Coaching summary | Full-width short narrative and evidence links | | 92 px |
| Upper Overview | Objectives and three headline outcomes | Attendance | 160 / 190 px |
| Upper Overview continued | Seven-day programme | Needs attention, three review topics | 190 / 240 px |
| Upper Overview continued | Cardiovascular training-load chart C1 | Next-session briefing | 240 / 160 px |
| Behaviour evidence | Eight-row training mix, two-thirds width | Four-row adherence table, one-third width | 330 to 390 px |
| Fitness and recovery | VO₂max C2, half width | Recovery C3, half width | 300 to 360 px |
| Fuelling | Four compact nutrition metrics and C4's three aligned tracks across workspace | | 390 to 450 px |
| Energy balance | C5 chart with observation/estimate labels across workspace | | 250 to 290 px |
| Next steps | Six capability pathways | Nine September commitments | 380 to 450 px |
| Supporting activity | Compact existing wearable-metric groups and source coverage | | 120 to 180 px |

Heights are layout budgets, not fixed clipping boxes. Allow wrapping. The upper two columns stack independently; do not leave empty space merely to align the bottoms of unrelated cards. The first desktop viewport should show the narrative, objectives, attendance, programme, review topics and at least the core of the load chart. The full Overview is roughly three desktop screenfuls, with all five chart groups visible as the trainer scrolls.

At narrower desktop widths, collapse the client sidebar to a retrievable list, move Attendance/Needs attention/Next-session briefing below the objectives, and stack paired charts. Keep minimum chart-label size and avoid shrinking the whole dashboard. A drawer must fit the remaining window and scroll internally when needed.

## 3. Top-level content

### Coaching summary: N1, N2

Suggested trainer-facing copy: **“Lucy reached her August aerobic-fitness and BSS targets. Fuelling, recovery and completion of the planned 4×4 sessions need review.”**

Retain the source story as secondary copy: “You're getting fitter. Now let's make the training easier to recover from.” Mark it as an imported report summary. Give no blanket “On track” verdict that hides the exceptions.

Show no more than three evidence links: **VO₂max target achieved**, **20 kg BSS achieved**, **Fuelling below August targets**. These open or scroll to their supporting evidence. This summary should take less than ten seconds to read.

### Objectives: N2, G1

Keep objectives more prominent than a general metric grid. The report does not state a single primary objective. In the prototype show **“Build fitness and strength while improving recovery”** as a **proposed objective, confirm with PT**, or retain “Primary objective not recorded”. Do not present the proposed wording as an already agreed client goal.

Use three compact outcomes:

- VO₂max: **25.05 / 25**, achieved. Show +0.05 above target; offer the source trajectory.
- BSS: **20 kg**, achieved. Do not imply a per-hand convention or fabricate a starting weight.
- Strict press: **30 kg × 4 clean reps / 8**, 4 reps to goal. If using a progress bar, label it “4 of 8 clean reps at 30 kg”.

The full six-goal table appears under Next steps, including overhead squat, kickstand RDL and rehab. Keep goal status separate from behaviour compliance and AI approval status.

### Attendance: preserved Shift Coaching concept

Keep the condensed annual actual-versus-expected chart, category scale **Perfect / Excellent / High / Medium / Low**, attended/scheduled counts, cancellations, misses and streak. For Lucy's supplied data, show **“Attendance unavailable: scheduled-session records required”**, with the chart's empty state and the rating unassigned. Do not use the 53 recorded workouts or 13 strength sessions as attended appointments.

When records are available, attendance is calculated against appointments due by the review date, with future appointments excluded. Annual pacing compares completed sessions with expected sessions due by that date, not a full-year total. Targets must account for joining date, agreed frequency, pauses and rescheduling. Keep appointment attendance rate and annual programme pacing distinct. Category thresholds and cancellation policy require a defined product rule; they are not provided in the source and must not be invented as client facts.

### Weekly programme: preserved concept, T1 and P1

Keep a seven-day strip with session type, planned/completed/missed/cancelled/substituted/rest states, duration where known, and an in-place session detail drawer. For the report-backed August view, daily allocations are **not supplied**: use neutral “Session details not imported” cells, not seven rest days. Do not claim a weekly adherence percentage from monthly category totals.

Above the strip, show recorded strength **13 sessions**, with **combined target approximately 3/week**. Provide a clearly separated “September commitments” summary: strength 3/week, full recovery ≥1 day/week, yoga ≤4/week and 4×4 once/week. These are next-month commitments, not an approved calendar. If demonstrating a populated week, mark the entire week **illustrative schedule, pending PT review** and separate it from imported evidence. The default data-faithful state can remain unpopulated.

### Needs attention: B1, F1, E1

Show **three grouped review topics**, a new presentation grouping rather than a count claimed by the report:

1. **Fuelling below August targets.** 1,530 kcal/day vs 1,750 to 2,000; protein 107 g/day vs ≥120; 25 logged days. Evidence includes the 12, 13 and 25 Aug flags.
2. **Recovery and stacked sessions.** The 13 Aug strength/Bikram event and documented coaching decision, plus mixed recovery-day evidence. Do not elevate the isolated 3 Aug HRV observation into a new urgent alert.
3. **Planned 4×4 not completed.** Four HIIT-labelled sessions, zero full 4×4 sessions; August target once weekly.

Each row includes a plain status, evidence date/period, short supporting value and “Review evidence”. Full annotations and any suggestion appear in the drawer. Support resolve/dismiss with a reason in the prototype; this changes the review state, not the source evidence. Do not invent medical severity or a live detection timestamp.

### Next-session briefing: E1, G1, P1

Appointment time: **not provided**. Show “Prepare next session” and a short agenda: review fuelling and recovery, review the stacked-session decision, assess the strict-press target and plan the full 4×4 commitment. The drawer includes the full event and goal evidence. Any newly generated programming advice starts as a draft requiring PT approval.

## 4. Evidence components

### Training mix and behaviour adherence

Use tables rather than eight large cards. Training mix keeps **all eight rows** with type, recorded sessions, target, average Work Rate and maximum Work Rate. Preserve the shared strength target. Define Work Rate in a visible helper line or accessible popover. Never conflate it with Zones 4/5 exposure.

The four-row adherence table shows behaviour, August target, actual evidence, coverage and printed status. This table contains the full recovery, calorie, protein and 4×4 evidence. It is separate from appointment attendance. Keep “Mixed” for recovery and “Not achieved” for full 4×4 completion.

### C1: Cardiovascular training load

Retain the line chart concept, with the report's actual measure. Label the vertical axis **weekly-equivalent TRIMP**. Show the five historical readings and daily August curve, with a visible August boundary and persistent legend describing **14-day total ÷ 2** versus **trailing 7-day total**. Do not label the smoothing change as a change in units.

A tooltip or focus detail includes date, value, method, source and estimate status. Keep the original Shift Coaching controls for selectable ranges where data exists; unsupported periods show no data. Planned load, rolling averages and a PT-set range remain optional layers, clearly unavailable for Lucy because the report supplies none. No fabricated “productive” status or green safety band.

### C2: Aerobic fitness

Show the VO₂max line, the 25 target, the 25.05 outcome and the approximate start near 23.5. Preserve observation markers and the slight dip rather than drawing a perfectly rising trend. The report period is August, while the last plotted marker is around 24 Aug. Every reconstructed point is approximate except explicitly printed values.

### C3: Recovery

Prefer two small, vertically aligned plots within one card: HRV in ms and resting HR in bpm, using a shared date axis. This avoids confusion from the source's dual scales while preserving both series. A labelled dual-axis version is acceptable if space requires it.

Annotate **3 Aug: 37 ms / 56 bpm**. State “Compare with Lucy's own pattern”. A personal-baseline band is unavailable, so do not invent one. Preserve unlabelled source markers with an explanation in the evidence drawer. Do not visually reconstruct an intraday baseline from this daily chart.

### C4: Fuelling beside demand

Place the nutrition averages **1,530 kcal**, **107 g protein**, **136 g carbohydrate**, **63 g fat** in a compact line above the figure. Show “25 logged days” and the August targets.

Use three tracks on a genuinely shared date scale: daily TRIMP bars, daily protein with the 120 g reference, and the 2-day carbohydrate average with a 100 to 150 g/day band. Keep 12/13/25 Aug flags and carbohydrate labels 94.7/86.0/92.6. Place short numbered flags on the chart and their text below it or in the drawer so labels cannot overlap.

The original composite has unreliable bar/date alignment. For a data-faithful first prototype, display the supplied source figure with the limitation noted, or use the dated nutrition readings with an explicitly unavailable daily-load track. Do not invent a clean dated load series. Replace this state only when raw workouts can support it. Meal timing remains “Not connected”; retain the report's abbreviated annotation without asserting what the ~50 g refers to.

### C5: Energy balance and weight change

Show both lines with a common **kg change since 1 Jun** axis, through 25 Aug. Label **estimated change from logged deficit** and **observed 7-day weight trend**. Preserve endpoints **−15.2 kg** and **−11.8 kg** and the source's hidden absolute weight. A small comparison may show **3.4 kg estimate/observation gap**, labelled as context, not failure.

Keep the source caveat that expenditure is estimated. Do not add actual-weight cards, a weight-loss target, an inferred kcal deficit or a target date. Missing expected-curve sections in the reconstruction stay gaps or use the preserved original figure.

## 5. Goals and next-month contract

Show all **six capability pathways** from G1 with August outcome, next step and one short narrative line. Keep missing baselines explicit. A qualitative capability goal must not receive a decorative percentage.

Alongside them, show all **nine September commitments** from P1, including the carbohydrate row that spills onto page 6 in the source. Mark the section “From the report, for PT review” unless approval is actually recorded. Preserve approximately/at-least/at-most meanings. Include the rationale in a secondary column or expandable row within Overview.

Nutrition targets are versioned by period. The August evidence retains 1,750 to 2,000 kcal and ≥120 g protein; the September plan displays ~2,100 kcal, ≥150 g protein and ≥150 g carbs as a floor with ~180 g working target. Yoga changes from 3/week in August to a ≤4/week ceiling in September. Do not turn a ceiling into a completion target.

## 6. Trainer-approved AI insights

Use the label **“AI draft · PT review required”** for newly generated advice. Describe it as fitness-focused AI assistance in product copy; do not make unverified claims about model training, validation or medical capability.

An insight contains: observation, linked source evidence and coverage, optional interpretation, proposed action, and review state. Distinguish report text, client-reported experience, measured values, calculated comparisons and generated suggestions. Do not invent numerical confidence scores.

The local prototype workflow is **Draft → PT review → Approved**, with **Edit** and **Reject** actions. Edits to an approved recommendation return it to review. When approved, show the actual approving trainer and time from that interaction. Client-facing advice or programme changes require approval first; approving a draft does not automatically send a message, book a session or publish the report. This prototype can simulate the review locally without external actions.

The source's stacked-load decision remains an **imported coaching decision** until its approval metadata is known. Do not treat every source statement as AI-generated, or pre-fill a false approved badge.

## 7. Shared interactions and data states

- Clicking a chart flag, goal or review topic opens a 420 to 480 px evidence drawer with the original date, value/unit, method, coverage, source page and any relevant client narrative. Preserve page scroll and selected period on close; return keyboard focus to the opener.
- Keep primary chart lines visible by default. “More detail” expands data tables, methodology and full narrative, not the only copy of a required chart.
- Provide keyboard access, visible focus, numeric tooltip alternatives and text labels alongside status colours. No essential detail depends on hover.
- A global period applies to historical evidence. A local fixed-range label explains C5's June-to-August comparison. The September contract remains a separately labelled future plan, not August actuals.
- Every metric supports present, missing, partial coverage, stale and unavailable-source states. Use “Not recorded”, not zero. Never show stale imported data as “Synced 14 minutes ago”.
- Preserve small Activity, Performance and Recovery metric groups from Shift Coaching: steps, exercise, Move energy, sessions completed, pace and sleep. Lucy has no values for most of these. Show useful empty states and a compact source drawer rather than filling the screen with blank cards. Nutrition kcal and Move kcal remain distinct.
- Financial content stays behind the existing Payments tab. No new payment alert is justified by this report.

## 8. Visual density rules

Use 14 px body/table text, 12 px secondary labels and chart labels, and 22 to 28 px for the three headline values. Prefer 16 to 20 px card padding and 16 to 20 px gaps. Use semibold hierarchy rather than large headings. Target readable line lengths and accessible contrast.

Use blue for primary actions and data, green for achieved targets, amber for review, and neutral grey for missing data. Pair colour with text or shape. Reserve a second chart colour for another series, not every category. Use restrained borders and no unnecessary gradients, illustrations, activity rings or gamification.

Do not keep the entire right rail sticky; a long fixed rail competes with the evidence. Keep only the shell and compact navigation sticky. Avoid horizontal scrolling except where a complete underlying data table truly needs it.

## 9. Prototype acceptance checks

1. Only Overview is designed; the existing client sidebar, header and three tabs are retained.
2. Lucy's report values never mix with Sarah's screenshot fixtures.
3. The first screen communicates achievements, objectives, programme context and review priorities.
4. All eight training types, four adherence checks, six goals and nine September commitments are present and reachable on Overview.
5. All five source chart groups remain visible or have an explicit source-backed limitation state. No chart is silently omitted.
6. The 3 Aug recovery observation, 12/13/25 Aug fuelling annotations and full 13 Aug event remain accessible with their qualifications.
7. August and September targets are separate. Data through 29/25/~24 Aug is distinguished.
8. Attendance remains unscored without appointment records. No-workout days are not silently counted as verified recovery days.
9. Absolute weight stays hidden; energy estimates and raster readings are identified correctly.
10. Search, in-page navigation, evidence drawers and local AI review states work in the prototype. Approving advice does not trigger external communication.
11. At 1440 px and a narrower desktop width, content remains readable without clipping, chart annotation collisions or excessive empty cards.
