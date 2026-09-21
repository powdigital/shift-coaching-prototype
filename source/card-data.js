/* Card definitions and explicit demo history. Original report data remains untouched. */
(function(root){
 const metrics=[
 ['vo2','VO₂max','Fitness','ml/kg/min',25.05,25,'VO2max','vo2','Target achieved'],
 ['bss','BSS strength','Strength','kg',20,20,null,'','August target achieved'],
 ['press','Strict press','Strength','reps at 30 kg',4,8,null,'','4 clean reps to target'],
 ['load','Training load','Training','TRIMP / week',1210,null,'Trailing 7-day TRIMP','load','Review alongside recovery'],
 ['hrv','Heart-rate variability','Recovery','ms',92,null,'HRV','recovery','Personal pattern, not a universal score'],
 ['rhr','Resting heart rate','Recovery','bpm',52,null,'Resting heart rate','recovery','Compare with your own baseline'],
 ['calories','Energy intake','Nutrition','kcal / day',1530,1750,null,'fuel','August average; target 1,750–2,000'],
 ['protein','Protein','Nutrition','g / day',107,120,'Daily protein','fuel','13 g below August target on average'],
 ['carbs','Carbohydrate','Nutrition','g / day',136,null,'2-day rolling carbohydrate','fuel','Chart shows a 2-day average'],
 ['fat','Dietary fat','Nutrition','g / day',63,null,null,'fuel','August average; no target supplied'],
 ['weight','Weight change','Body','kg since 1 Jun',-11.8,null,'Observed weight delta (7-day trend)','energy','Observed change; absolute weight hidden'],
 ['attendance','Attendance','Coaching','%',92,90,null,'','11 of 12 appointments · demo'],
 ['steps','Daily steps','Activity','steps',8640,10000,null,'','September target: 10,000'],
 ['sleep','Sleep duration','Recovery','hours',6.4,8,null,'','Demo target and history'],
 ['waist','Waist measurement','Body','cm',83,null,null,'','Demo measurement history'],
 ['bodyfat','Body composition','Body','% body fat',28.5,null,null,'','Demo measurement history'],
 ['z45','Zones 4 & 5','Training','min / week',12,15,null,'','September target: ≥15 minutes'],
 ['walkingpace','Walking pace','Activity','min / km',11.2,null,null,'','Demo pace history'],
 ['runningpace','Running pace','Activity','min / km',6.8,null,null,'','Demo pace history'],
 ['exercise','Exercise time','Activity','min / day',42,null,null,'','Demo activity history'],
 ['move','Move energy','Activity','kcal / day',460,null,null,'','Active energy, not food intake'],
 ['hrrecovery','Heart-rate recovery','Recovery','bpm',24,null,null,'','Demo post-exercise change'],
 ['squat','Overhead squat','Strength','kg',0,30,null,'','Baseline needed; September target 30 kg'],
 ['rdl','Kickstand RDL','Strength','kg',0,16,null,'','Baseline needed; target 16 kg KB']
 ].map(([id,title,group,unit,value,target,series,source,note])=>({id,title,group,unit,value,target,series,source,note,type:'metric'}));
 const special=[['headline','The coaching picture','Summary','headline'],['objective','Primary objective','Coaching','objective'],['programme','Weekly programme','Coaching','programme'],['attention','Needs attention','Coaching','attention'],['insights','Trainer-reviewed AI','Coaching','insights'],['goals','Capability pathways','Strength','goals'],['commitments','September commitments','Coaching','commitments'],['mix','Training mix','Training','mix'],['behaviour','Behaviour adherence','Coaching','behaviour'],['rehab','Rehab capability','Strength','rehab'],['briefing','Next-session briefing','Coaching','briefing']].map(([id,title,group,type])=>({id,title,group,type}));
 const defaultIds=['headline','vo2','bss','press','load','hrv','protein','attendance','programme','attention','insights','calories','sleep'];
 function history(card,range,report=true){
  const end=Date.UTC(2026,7,25),days=range==='year'?365:range==='6m'?183:30;
  const original=report&&card.series?(root.FormCoachReadings||[]).filter(r=>r.series===card.series&&r.date):[];
  const start=end-(days-1)*86400000;
  const real=original.filter(r=>Date.parse(r.date)>=start&&Date.parse(r.date)<=end).map(r=>({...r}));
  const yearStart=end-364*86400000;
  const seed=[...card.id].reduce((s,c)=>s+c.charCodeAt(0),0);
  const points=Array.from({length:365},(_,i)=>{
   const date=new Date(yearStart+i*86400000).toISOString().slice(0,10),progress=i/364,base=card.value||10;
   let value=+(base*(.82+.18*progress)+Math.sin((i+seed)*.67)*Math.abs(base)*.075).toFixed(card.value>100?0:2);if(card.id==='press')value=Math.round(value);if(card.id==='attendance')value=Math.min(100,Math.round(value));
   return {date,value,provenance:'synthetic demo history'};
  }).filter(p=>Date.parse(p.date)>=start);
  const first=real.length?real[0].date:null;
  const demo=card.id==='weight'&&report?[]:first?points.filter(p=>p.date<first):points;
  if(!real.length&&demo.length)demo[demo.length-1].value=card.value||10;
  return {start:new Date(start).toISOString().slice(0,10),end:'2026-08-25',real,demo};
 }

 // Presentation fixtures: one coherent metric per chart, separate from source evidence.
 function presentation(card,range){
  const days=range==='year'?365:range==='6m'?183:30,end=Date.UTC(2026,7,25),start=end-(days-1)*86400000;
  const profiles={
   vo2:[22.4,23,23.7,24.1,24.5,25.05],bss:[10,12,14,16,18,20],
   press:[1,1,2,2,3,4],load:[760,820,890,960,1100,1210],
   hrv:[78,80,83,85,88,90],rhr:[59,57,56,54,53,52],
   calories:[1430,1470,1500,1490,1520,1530],protein:[83,88,92,97,102,107],
   carbs:[118,122,129,131,134,136],fat:[58,60,61,62,62,63],
   weight:[0,-2,-4.5,-7,-9.7,-11.8],sleep:[5.8,6,6.1,6.2,6.3,6.4],
   waist:[90,88.5,87,85.5,84,83],bodyfat:[32,31.5,30.5,30,29,28.5]
  };
  const base=card.value||10,anchors=profiles[card.id]||[base*.8,base*.84,base*.9,base*.94,base*.97,base];
  const strength=['bss','press'].includes(card.id);
  const points=[];
  for(let i=0;i<365;i++){
   const date=new Date(end-(364-i)*86400000).toISOString().slice(0,10),t=i/364*5,j=Math.min(4,Math.floor(t)),f=t-j;
   let value=anchors[j]+(anchors[j+1]-anchors[j])*f;
   const random=d=>{let n=Math.imul(d+card.id.length*7919,1597334677);n=Math.imul(n^(n>>>16),2246822507);return (n>>>0)/4294967295-.5};const noise=(random(i)+random(i-1)+random(i-2))/3;
   if(strength)value=card.id==='bss'?Math.round(value/2)*2:Math.round(value);
   else value+=noise*Math.abs(base)*(['hrv','calories','protein','carbs','fat','steps','sleep'].includes(card.id)?.035:.008);
   if(i===364)value=anchors.at(-1);
   if(Date.parse(date)>=start&&(!strength||i%7===0||i===364))points.push({date,value:+value.toFixed(card.id==='press'?0:2)});
  }
  return {start:new Date(start).toISOString().slice(0,10),end:'2026-08-25',points};
 }
 function attendance(range){
  const rows=range==='30d'?[['28 Jul',3,3],['4 Aug',3,3],['11 Aug',2,3],['18 Aug',3,3]]:
   (range==='6m'?['Mar','Apr','May','Jun','Jul','Aug']:['Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug']).map((m,i)=>[m,[10,11,11,12,11,11,12,11,11,12,11,11][i],12]);
  return rows.map(([label,attended,scheduled])=>({label,attended,scheduled}));
 }
 const training=(root.FormCoachData?.training||[]).map((t,i)=>({id:'training-'+i,title:t[0],group:'Training',type:'training',record:t}));
 root.ShiftCardData={metrics,special,catalogue:[...metrics,...special,...training],defaultIds,history,presentation,attendance};
 if(typeof module==='object')module.exports=root.ShiftCardData;
})(typeof window==='object'?window:globalThis);
