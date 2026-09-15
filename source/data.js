/* Report evidence is immutable. Demo interactions are stored separately. */
window.FormCoachData = {
  version: '2.0.0', reportDate: '2026-08-29', chartDate: '2026-08-25',
  client: {id:'lucy', name:'Lucy', initials:'L', goal:'Fitness, strength & recovery', provenance:'Report example'},
  story: "You're getting fitter. Now let's make the training easier to recover from.",
  training: [
    ['Yoga',17,'3 / week',40.7,71.3,'Activity'],
    ['Functional strength',7,'Strength total: 3 / week',61.1,75.2,'Dumbbell'],
    ['Traditional strength',6,'Strength total: 3 / week',48.4,83.8,'Dumbbell'],
    ['HIIT',4,'1 full 4×4 / week',81.0,90.0,'Flame'],
    ['Cycling',1,'Not set',67.1,67.1,'Bike'],
    ['Swimming',2,'Not set',6.5,12.9,'Waves'],
    ['Pilates',1,'Not set',55.9,55.9,'Activity'],
    ['Walking',15,'Daily activity',14.5,59.2,'Footprints']
  ],
  behaviours:[
    {id:'recovery',name:'Recovery',target:'1 proper day / week',actual:'At least 5 no-workout days to 25 Aug',status:'Mixed',detail:'A no-workout day does not establish a proper recovery day or weekly compliance.'},
    {id:'calories',name:'Calories',target:'1,750–2,000 kcal / day',actual:'1,530 kcal / day',status:'Below',detail:'25 logged days. Minimum 872 kcal. Average is 220 kcal below the lower August target.'},
    {id:'protein',name:'Protein',target:'≥120 g / day',actual:'107 g / day',status:'Below',detail:'25 logged days. Average is 13 g below the August target. This does not establish the count of compliant days.'},
    {id:'intervals',name:'4×4 cardio',target:'1 full session / week',actual:'4 HIIT records; 0 full 4×4',status:'Not achieved',detail:'HIIT labels are not evidence of completing the planned 4×4 protocol.'}
  ],
  goals:[
    {id:'vo2',name:'Aerobic fitness',metric:'VO₂max',value:'25.05',unit:'ml/kg/min',target:'25',status:'Achieved',progress:100,progressText:'0.05 above the August target',next:'Keep building aerobic fitness',story:'I can improve my fitness',source:'Pages 2 and 5'},
    {id:'bss',name:'BSS strength',metric:'BSS',value:'20',unit:'kg',target:'20 kg',status:'Achieved',progress:100,progressText:'August target achieved',next:'Maintain / progress strength',story:'I can get stronger',source:'Pages 2 and 5'},
    {id:'press',name:'Strict press',metric:'Strict press',value:'4 / 8',unit:'clean reps at 30 kg',target:'30 kg × 8 clean reps',status:'Building',progress:50,progressText:'4 clean reps to goal at 30 kg',next:'30 kg × 8 clean reps',story:'I am building pressing strength',source:'Pages 2 and 5'},
    {id:'squat',name:'Overhead squat',metric:'Overhead squat',value:'Emerging',unit:'capability',target:'30 kg in September',status:'Baseline needed',progress:null,progressText:'August baseline not recorded',next:'30 kg',story:'My mobility and control can change',source:'Page 5'},
    {id:'rdl',name:'Kickstand RDL',metric:'Kickstand RDL',value:'Progressing',unit:'rehab',target:'16 kg KB in September',status:'Baseline needed',progress:null,progressText:'August baseline not recorded',next:'Progress to 16 kg KB',story:'I can build capacity in the movement',source:'Page 5'},
    {id:'rehab',name:'Rehab capability',metric:'Rehab',value:'Carry forward',unit:'',target:'Define a measurable target',status:'Define target',progress:null,progressText:'Measurable capability target to define',next:'Define one measurable capability target',story:'Rehab is progress, not just symptom management',source:'Page 5'}
  ],
  commitments:[
    ['Strength','3× weekly','Keep the training identity'],
    ['Recovery','≥1 full day weekly','Recovery is part of training'],
    ['Yoga','≤4× weekly','Protect recovery margin'],
    ['4×4','1× weekly','Deliver the planned aerobic stimulus'],
    ['Steps','10,000 / day','Daily activity base'],
    ['Z4/5','≥15 min / week average','Maintain high-intensity exposure'],
    ['Calories','~2,100 kcal / day','Fuel the work'],
    ['Protein','≥150 g / day','Support strength / muscle'],
    ['Carbohydrate','≥150 g floor; ~180 g working target','Test fuel × sleep × recovery']
  ],
  insights:[
    {id:'fuel',title:'Match fuelling to the work',short:'Calories and protein below August targets',evidence:'1,530 kcal and 107 g protein per day across 25 logged days.',source:'B1 · F1 · C4',why:'The report makes eating enough to support training an explicit August behaviour goal.',draft:'Review the logged intake and the 12, 13 and 25 August fuelling flags with Lucy. Confirm the September commitments from the report: approximately 2,100 kcal/day, at least 150 g protein/day, and a carbohydrate floor of 150 g with around 180 g as a working target. Confirm meal timing before drawing conclusions.',related:['calories','protein','fuel'],date:'1–25 Aug 2026'},
    {id:'stack',title:'Protect the recovery margin',short:'Review the strength + Bikram combination',evidence:'13 Aug: 33.6 min strength, then 94.6 min Bikram around four hours later; 256.8 TRIMP combined.',source:'E1 · C3',why:'The report describes a suppressed post-session HRV trajectory and poor tolerance of the second session.',draft:'Review the documented decision not to stack substantial strength/PT and Bikram on the same day. Agree how to separate these sessions, and confirm at least one full recovery day each week. Retain the client-reported response alongside the physiological observation.',related:['stack','recovery'],date:'13 Aug 2026'},
    {id:'interval',title:'Complete the intended cardio stimulus',short:'Four HIIT labels, no full 4×4 session',evidence:'Four HIIT-labelled workouts; none was a complete 4×4. The August target was one per week.',source:'B1 · T1 · P1',why:'Recording a workout as HIIT does not establish completion of the planned protocol.',draft:'Discuss what prevented a full 4×4 session in August. Review the once-weekly September commitment and agree a suitable place in the weekly programme. Record protocol completion separately from the workout category.',related:['intervals','training'],date:'August 2026'}
  ],
  charts:[
    {id:'load',source:'C1 · Page 3',title:'Cardiovascular training load',file:'01-cardiovascular-load.png',description:'Comparable weekly-equivalent TRIMP. History is a 14-day rolling total divided by two. August uses a daily trailing 7-day total.',caveat:'Source chart readings are approximate. No planned load or approved target band was supplied.'},
    {id:'vo2',source:'C2 · Page 5',title:'Aerobic fitness',file:'02-vo2max.png',description:'VO₂max trajectory from about 23.5 to the printed outcome of 25.05 ml/kg/min, against the August target of 25.',caveat:'Observation dates are inferred from the raster. The last marker appears around 24 Aug. The 25.05 outcome is printed in the report.'},
    {id:'recovery',source:'C3 · Page 4',title:'Recovery patterns',file:'03-recovery.png',description:'HRV and resting heart rate, 1–25 August. The report highlights 3 Aug: HRV 37 ms, resting heart rate 56 bpm, followed by improvement.',caveat:'Read against Lucy’s own pattern, not a universal threshold. Pale source markers are unlabelled. Intraday baseline data was not supplied.'},
    {id:'fuel',source:'C4 · Page 4',title:'Load × fuelling context',file:'04-load-and-fuelling.png',description:'Daily TRIMP, protein against 120 g/day and 2-day carbohydrate averages against a 100–150 g/day prototype target range.',caveat:'The original daily-load bar spacing does not reliably align to the nutrition dates. Some callouts obscure values. The preserved original is available; raw workout data is needed for an aligned load track.'},
    {id:'energy',source:'C5 · Page 4',title:'Energy balance & weight change',file:'05-deficit-and-weight-change.png',description:'1 Jun–25 Aug. Expected change from logged deficit: −15.2 kg. Observed 7-day weight trend: −11.8 kg. Absolute weight is hidden.',caveat:'Estimated expenditure is not exact. The 3.4 kg gap is context, not a weight-loss shortfall. Daily samples of the curves are not daily weigh-ins.'}
  ],
  annotations:[
    {id:'aug3',date:'3 Aug',title:'Recovery exception',detail:'HRV 37 ms and resting HR 56 bpm. The pattern improved again. Read in the context of Lucy’s own pattern.',source:'C3 · Page 4'},
    {id:'aug12',date:'12 Aug',title:'872 kcal logged',detail:'This is the minimum intake printed in the report. The original chart callout title is partly obscured; its hidden words have not been reconstructed.',source:'C4 · Page 4'},
    {id:'aug13',date:'13 Aug',title:'Timing risk',detail:'The source says “~50 g early · 2 sessions”. The nutrient and exact meal timing are not specified. Direct MFP integration is still required for meal timing.',source:'C4 · Page 4'},
    {id:'aug25',date:'25 Aug',title:'Low intake: 912 kcal',detail:'A dated low-intake flag in the source chart. Review logging completeness before drawing conclusions.',source:'C4 · Page 4'}
  ],
  plannedWeek:[
    {day:'Mon',date:'7 Sep',activity:'Strength',duration:'',status:'Planned'},
    {day:'Tue',date:'8 Sep',activity:'4×4 cardio',duration:'',status:'Planned'},
    {day:'Wed',date:'9 Sep',activity:'Strength',duration:'',status:'Planned'},
    {day:'Thu',date:'10 Sep',activity:'Yoga',duration:'',status:'Planned'},
    {day:'Fri',date:'11 Sep',activity:'Strength',duration:'',status:'Planned'},
    {day:'Sat',date:'12 Sep',activity:'Yoga',duration:'',status:'Planned'},
    {day:'Sun',date:'13 Sep',activity:'Full recovery',duration:'',status:'Rest'}
  ]
};
