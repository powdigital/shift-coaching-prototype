# Shift Coaching: source inventory and evidence

Source: `SHIFT_Phil_Briefing_and_August.pages`, recovered from the referenced Personal Trainer Dashboard Design conversation. Inspected the Pages document's stored text and tables, all five full-resolution chart images, and all six pages of a PDF exported by Pages. Page references below refer to that six-page rendering. The existing Shift Coaching screenshot was inspected separately as a layout reference.

The report is a worked example for **Lucy**, headed **August progress**, with **data through 29 August 2026**. Its observations and targets are document content, not independently verified health advice or new recommendations from this analysis. No separate review comments were found in the recovered content or rendered PDF. Chart annotations, captions and the coaching-decision callout are inventoried below.

## Reading the evidence

- **Printed**: a value explicitly present in document text, a table, or a chart annotation.
- **Visual estimate**: read from a raster chart. It is not recovered source data and must carry an approximate label if reused.
- **Derived**: arithmetic performed here on printed values, explicitly identified.
- **Missing**: information the source does not supply. Missing must not become zero, a fabricated trend, or a green status.

The original five chart images are retained in `source-charts/`. `chart-readings.csv` contains supplementary visual readings and printed chart values with provenance per row. It is a reconstruction aid, not a validated client dataset. Dates inferred from point positions and daily samples of continuous curves are labelled in the CSV. Exact underlying series, workout timestamps and calculation inputs are not embedded as recoverable chart data. Gaps remain blank rather than interpolated into invented observations.

## N1. Narrative and design intent (page 1)

The monthly report is an evolving narrative through which a client recognises change. It uses selected behaviours, outcomes, goals and insights as evidence of identity: someone who trains, gets stronger, improves mobility, recovers, and sees how choices affect feelings and performance.

Its intended sequence is **what I did → what changed → what I am working towards → what Shift noticed → what we try next**. The client should feel recognised rather than assessed.

Seven design principles:

1. Begin with a clear monthly story before detail.
2. Use actual actions and observed changes as evidence, rather than motivational claims.
3. Show each goal, current achievement and distance travelled, rather than only an “in progress” label.
4. Restore behaviours to the report as the repeated actions that build identity.
5. Keep meaningful charts for training load, VO₂max, recovery, fuel and expenditure.
6. Select the few insights that change understanding; place analytical detail beneath the surface.
7. Enhance the accepted format and preserve useful existing elements.

The proposed client report order is monthly story, behaviours, outcomes and trends, goals, observations, next month. For Shift Coaching, this is adapted into a trainer Overview with goals and review actions near the top, rather than a separate monthly-report screen.

## N2. August story and headline achievements (page 2)

The story reads: **“You're getting fitter. Now let's make the training easier to recover from.”**

| Headline | Printed outcome | Goal or status |
|---|---|---|
| VO₂max | 25.05 ml/kg/min; unit shown in its chart | August target 25, achieved |
| 20 kg BSS | 20 kg | August target achieved |
| Strict press | 30 kg × 4 clean reps | Goal 30 kg × 8 clean reps |

Derived comparisons: VO₂max is 0.05 above the stated target; the strict press is 4 clean reps short at the same load. Four of eight reps is 50% of the rep target, not 50% overall strength improvement. BSS is not expanded in the document, and the load convention is not stated. Do not assume kilograms per hand, total external load, sets or repetitions.

## B1. August behaviours and adherence (page 2)

| Behaviour | Target used to assess August | Actual evidence | Printed status |
|---|---|---|---|
| Recovery | 1 proper recovery day/week | At least 5 no-workout days recorded to 25 Aug | Mixed |
| Calories | 1,750 to 2,000 kcal/day | 1,530 kcal/day average; 25 logged days; minimum 872 kcal | Below |
| Protein | ≥120 g/day | 107 g/day average; 25 logged days | Below |
| 4×4 cardio | 1 session/week | 4 HIIT-labelled workouts; none was a full 4×4 | Not achieved |

A no-workout day does not establish a proper recovery day or weekly compliance. The four HIIT records must not be counted as four completed 4×4 sessions. No overall adherence percentage is provided.

## T1. August training grouped by type (page 3)

**Work Rate** is the percentage of eligible workout time above Zone 1. Average and maximum are calculated from recorded sessions. It is not attendance, time in Zones 4/5, or strength tonnage. The document does not specify eligible-time rules or how the average is weighted.

| Type | Recorded sessions | Printed target | Average Work Rate | Maximum Work Rate |
|---|---:|---|---:|---:|
| Yoga | 17 | 3/week | 40.7% | 71.3% |
| Functional strength | 7 | Combined strength: 3/week | 61.1% | 75.2% |
| Traditional strength | 6 | Combined strength: 3/week | 48.4% | 83.8% |
| HIIT | 4 | 1 × 4×4/week | 81.0% | 90.0% |
| Cycling | 1 | No target given | 67.1% | 67.1% |
| Swimming | 2 | No target given | 6.5% | 12.9% |
| Pilates | 1 | No target given | 55.9% | 55.9% |
| Walking | 15 | Daily activity | 14.5% | 59.2% |

The printed strength check is **13 recorded Functional + Traditional strength sessions**, against the July/August intention of approximately **3 per week**. The target is shared between these strength categories, not three of each. The eight category counts total **53 recorded workouts**, calculated here. These are not PT appointments, unique active days or evidence of appointment attendance.

## C1. Cardiovascular load (page 3)

Original: `source-charts/01-cardiovascular-load.png`.

- Figure title: Cardiovascular load, comparable weekly-equivalent TRIMP.
- Horizontal extent: early June through 25 August; the chart does not print a year, but belongs to the August 2026 report. Historical point dates are inferred from the axis positions.
- Vertical quantity: weekly-equivalent TRIMP, axis 0 to 1,400.
- Blue historical series: **14-day TRIMP ÷ 2**, shown at five points across the preceding two months.
- Orange August series: **daily trailing 7-day TRIMP**, through 25 August.
- A dashed boundary at August marks “August expands to daily 7-day view”.
- The caption explicitly says the two sections use the same weekly-equivalent scale and can be compared, while retaining different rolling windows.
- Approximate visual historical levels: 625, 865, 885, 785 and 1,055 TRIMP. August varies roughly between 665 and 1,280 and ends around 1,210. These are estimates, not printed totals.
- Useful narrative: the historical load builds overall, dips in July, then August fluctuates at generally higher levels. Do not convert that into a “safe”, “productive” or “optimal” verdict; no approved load band is supplied.

The retained Shift Coaching load component should use this cardiovascular-load measure for Lucy. It must not silently relabel it as the original screenshot's generic AU load.

## C2. VO₂max trajectory (page 5)

Original: `source-charts/02-vo2max.png`.

- Figure title: VO₂max, outcome trajectory.
- Horizontal labels cover 1 to 25 August 2026; the last marker is positioned around 24 August.
- Vertical unit: ml/kg/min. Ticks include 23.5, 24.0, 24.5 and 25.0.
- One line with ten visible observations. It begins around **23.5**, rises with a small mid-series dip, and finishes at **25.05**, which is also printed in the headline.
- Dashed reference: **August target 25**.
- Inferred marker dates: 1, 7, 8, 9, 11, 16, 17, 21, 22 and 24 Aug. Corresponding approximate readings are in the CSV.
- Useful narrative: the August aerobic-fitness target was reached. The approximate rise from the first plotted point is 1.55 ml/kg/min. Do not imply the document supplies a new numeric September VO₂max target.

## C3. Recovery: HRV and resting heart rate (page 4)

Original: `source-charts/03-recovery.png`.

- Date range: 1 to 25 August 2026.
- HRV: solid line, circular markers, left axis in ms.
- Resting heart rate: dashed line, square markers, right axis in bpm.
- HRV varies roughly from 37 to 126 ms; resting HR roughly from 42 to 56 bpm. Ranges are visual readings.
- The caption explicitly singles out **3 August: HRV 37 ms and resting HR 56 bpm**, followed by improvement.
- Read HRV against **Lucy's own pattern**, not a universal threshold. The report says HRV is more variable than resting HR.
- Pale vertical markers appear around 9, 11, 13, 16, 18, 23 and 24 Aug. Their meaning is not explained. Preserve them as unlabelled source markers in the evidence view; do not invent event labels.
- No separate resting-HR marker is visible on 15 Aug. A connecting line is not an observed daily value.

The 13 Aug coaching narrative refers to a post-session trajectory relative to the normal time-of-day pattern. This daily plot does not expose that intraday baseline or prove the narrative independently.

## C4. Load × fuelling context (page 4)

Original: `source-charts/04-load-and-fuelling.png`. This is one composite chart containing three tracks.

| Track | Visual and units | Reference or annotation |
|---|---|---|
| Training load | Blue daily TRIMP bars with orange flagged bars; y-axis labels 0, 200, 400 | Pre-session fuelling concern callouts |
| Protein | Daily grams as a connected series; on-target and below-target coloured dots | **120 g target** horizontal line; legend distinguishes on target from below |
| Carbohydrate | **2-day rolling average**, g/day | Coach target range **100 to 150 g/day**, shown as a shaded band |

Printed contextual annotations:

- **12 Aug: 872 kcal**. The callout title is partially obscured by the adjacent callout. The minimum of 872 kcal is independently printed in the adherence table. Do not guess the hidden words.
- **13 Aug: timing risk; ~50 g early; 2 sessions**. The abbreviated “~50 g early” is retained as printed. The nutrient, exact meal timing and full context are not explicitly stated in the callout.
- **25 Aug: low intake; 912 kcal**.
- Carbohydrate low-point labels: **94.7**, **86.0**, **92.6** g/day, positioned around **10, 11 and 13 Aug**, respectively. The values are printed; dates are inferred from the shared bottom axis.
- Footer: targets shown are **coach-defined prototype settings**. The carb line is a **2-day average**. **Meal timing still requires direct MFP integration**.

Source limitations: some callouts overlap and obscure bar tops. The blue daily-load bar spacing does not clearly align with the 25-day nutrition axis; orange flags use yet another overlaid positioning pattern. A trustworthy dated daily-load series cannot be recovered from this raster. Rebuild from timestamped workout records with one shared date scale. Keep the source chart available in the prototype until those records exist. Do not manufacture meal-level tracking, infer exact session energy expenditure, or interpret a missing record as no food or exercise.

## C5. Deficit × weight change (page 4)

Original: `source-charts/05-deficit-and-weight-change.png`.

- Subtitle: **3-month tracking alignment; absolute weight hidden**.
- Horizontal range: **1 June to 25 August**.
- Vertical unit: **kg change from 1 June**. Both curves start at zero change.
- Blue: **expected change from logged deficit**.
- Orange: **observed weight delta, 7-day trend**.
- Printed endpoint annotations: **−15.2 kg expected**, **−11.8 kg observed**.
- Derived endpoint difference: **3.4 kg less observed loss than the estimate**. This is an estimate-versus-observation gap, not a prescribed weight-loss shortfall.
- Visual narrative: the curves initially align, diverge later, and the observed trend briefly flattens around late July/early August before declining again. The exact plateau duration is not stated.
- Caption: fuelling should sit alongside training demand. The longer energy-balance view tests alignment between recorded intake, estimated expenditure and scale change; it is coaching context, **not a claim that expenditure is exact**.

No absolute body weight, daily expenditure total, deficit calculation formula or uncertainty band is supplied. Do not infer those from the endpoint values. The CSV samples the rendered curves; those rows are not evidence of daily weigh-ins or daily source observations. Overlap hides parts of the expected curve, so some rows remain blank.

## F1. Nutrition summary and interpretation (page 5)

| Metric | August average | Target printed beside summary |
|---|---:|---|
| Calories | 1,530 kcal/day | 1,750 to 2,000 kcal/day |
| Protein | 107 g/day | ≥120 g/day |
| Carbohydrate | 136 g/day | None in this summary; chart separately shows 100 to 150 g/day |
| Fat | 63 g/day | No target supplied |

There are **25 days containing nutrition data**. Calories and protein average below the **July targets used for August**, and eating enough to support training was an explicit August behaviour goal.

Derived differences from the lower thresholds: **220 kcal/day** and **13 g protein/day**. Averages do not reveal how many individual days met a target. Do not reconcile logged calories by replacing them with a calculation from the rounded macro averages.

## E1. 13 August stacked-load event (page 5)

- Functional strength: **33.6 minutes**, **75.5 TRIMP**.
- Approximately **4 hours** later: Bikram, **94.6 minutes**, **181.3 TRIMP**.
- Printed combined TRIMP: **75.5 + 181.3 = 256.8**.
- Derived combined recorded session duration: **128.2 minutes**, excluding the gap.
- Reported response: post-session HRV trajectory suppressed relative to the usual time-of-day pattern; the second session was subjectively poorly tolerated.
- Printed coaching decision: **Do not stack substantial strength/PT and Bikram on the same day.**

Keep the decision's provenance as **documented coaching decision, imported from the report**. The document does not provide the approving trainer, an approval timestamp or an application audit record. Do not badge it as newly approved in Shift Coaching without that record. Preserve the client's subjective response separately from the physiological observation.

## G1. Capability goals: August to September (page 5)

| Capability | August progress | September next step | Narrative to preserve |
|---|---|---|---|
| VO₂max | Target 25; achieved 25.05 | Keep building aerobic fitness | I can improve my fitness |
| 20 kg BSS | Target 20 kg; achieved | Maintain/progress strength | I can get stronger |
| Strict press | Goal 30 kg × 8; achieved 4 clean reps | 30 kg × 8 clean reps | I am building pressing strength |
| Overhead squat | New capability emerging | 30 kg | My mobility and control can change |
| Kickstand RDL | Rehab progression | Progress to 16 kg KB | I can build capacity in the movement |
| Rehab | Carry forward | Define one measurable capability target | Rehab is progress, not just symptom management |

The last three goals do not have numeric August baselines. Show the given narrative and next step; do not fabricate progress percentages. The source does not specify an overall primary objective, age, surname, injury diagnosis or programme phase for Lucy.

## P1. September behaviour contract (pages 5 and 6)

| Behaviour | September commitment | Why it matters in the report |
|---|---|---|
| Strength | 3× weekly | Keep the training identity |
| Recovery | ≥1 full day weekly | Recovery is part of training |
| Yoga | ≤4× weekly | Protect recovery margin |
| 4×4 | 1× weekly | Deliver the planned aerobic stimulus |
| Steps | 10,000/day | Daily activity base |
| Z4/5 | ≥15 min/week average | Maintain high-intensity exposure |
| Calories | ~2,100 kcal/day | Fuel the work |
| Protein | ≥150 g/day | Support strength/muscle |
| Carbohydrate | ≥150 g/day floor; ~180 g working target | Test fuel × sleep × recovery |

The carbohydrate row is on page 6 and is part of the same contract. These are commitments from the source, not recorded September results. The carb/sleep/recovery relationship is a proposed test, not a finding. Yoga's September value is a ceiling, not a minimum to meet.

## Q1. Coverage and ambiguities the prototype must expose

1. Report heading: through **29 Aug**. Several charts and recovery evidence end **25 Aug**; the last VO₂max marker appears around **24 Aug**. Do not pad later dates or describe the whole month as complete.
2. August actuals must retain August targets. September calorie, protein, carbohydrate and yoga commitments are different and must not rewrite the historical evaluation.
3. PT attendance, scheduled appointments, cancellations, misses, streaks and annual expected-session counts are missing.
4. Exact weekly session dates, exercises, sets and complete workout logs are missing, apart from the 13 Aug event. Workout category totals do not supply them.
5. Actual steps, exercise minutes/day, move kcal, running/walking pace, sleep, heart-rate recovery, body-fat and waist data are not supplied. Preserve Shift Coaching's ability to show these with clear no-data states.
6. Calorie intake is not Move energy or total expenditure. TRIMP is not energy expenditure or generic AU load.
7. The source has no raw data connections or freshness timestamps. Display “Imported report” rather than pretend Apple Health, MFP or another integration is live.
8. Some chart points are only approximate readings; intraday recovery, meal timing and the unlabelled vertical markers require additional source data.
9. The old Sarah Mitchell screenshot is a visual reference only. Its attendance, goals, dates, load, steps and other example values must not be attributed to Lucy.

## Complete dashboard mapping

| Source IDs | Destination on Overview | Access |
|---|---|---|
| N1, N2 | Coaching summary with supporting achievements | Visible immediately |
| N2, G1 | Prominent objectives; six goal pathways | Three headline outcomes immediately; all six pathways further down |
| B1 | Four-row behaviour adherence table | Visible on Overview; top exceptions linked from Needs attention |
| T1 | Weekly programme context plus eight-row training mix | Visible training summary; complete table on Overview |
| C1 | Cardiovascular training-load chart | Visible in upper overview |
| C2 | Aerobic-fitness chart | Visible in evidence section |
| C3 | Recovery chart and source event markers | Visible in evidence section; marker detail in place |
| C4, F1 | Nutrition summary and aligned load/protein/carbohydrate tracks | Visible in evidence section; flagged dates open evidence drawer |
| C5 | Energy-balance and weight-change chart | Visible in evidence section; absolute weight hidden |
| E1 | Needs attention, event detail and session briefing | Concern visible immediately; full evidence in same-screen drawer |
| P1 | September commitments and next-session preparation | Summary near programme; full nine-row contract on Overview |
| Q1 | Source/coverage labels, missing-data states and evidence drawer | Labels visible; full source limitations one action away |

Everything relevant has an Overview destination. Supporting detail uses the same page or its drawer; no item depends on opening Client Notes or Payments.
