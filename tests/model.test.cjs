const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const M=require('../source/model.js');
const scope={window:{}};vm.createContext(scope);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../source/data.js'),'utf8'),scope);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../source/chart-data.js'),'utf8'),scope);
const D=JSON.parse(JSON.stringify(scope.window.FormCoachData));
const R=JSON.parse(JSON.stringify(scope.window.FormCoachReadings));
const ids=['lucy','sarah','daniel','emily','marcus','olivia','james'];

test('preserves all source groups and exactly 53 recorded workouts',()=>{
 assert.equal(D.training.length,8);assert.equal(D.behaviours.length,4);assert.equal(D.goals.length,6);assert.equal(D.commitments.length,9);assert.equal(D.charts.length,5);
 assert.equal(D.training.reduce((sum,t)=>sum+t[1],0),53);
 assert.equal(D.training.filter(t=>t[0].toLowerCase().includes('strength')).reduce((sum,t)=>sum+t[1],0),13);
 assert.deepEqual(D.training.map(t=>t.slice(3,5)),[[40.7,71.3],[61.1,75.2],[48.4,83.8],[81,90],[67.1,67.1],[6.5,12.9],[55.9,55.9],[14.5,59.2]]);
});
test('September carbohydrate commitment and August targets are distinct',()=>{
 assert.match(D.commitments.find(t=>t[0]==='Carbohydrate')[1],/150.*180/);
 assert.match(D.behaviours.find(t=>t.id==='protein').target,/120/);
 assert.match(D.commitments.find(t=>t[0]==='Protein')[1],/150/);
});
test('chart readings preserve nulls, provenance and printed endpoints',()=>{
 assert.equal(R.length,311);assert.equal(R.filter(r=>r.value===null).length,8);
 assert.ok(R.every(r=>r.provenance));
 assert.equal(R.find(r=>r.series==='Daily TRIMP').value,null);
 assert.equal(R.find(r=>r.series==='VO2max'&&r.date==='2026-08-24').value,25.05);
 assert.equal(R.find(r=>r.series==='Expected change from logged deficit'&&r.date==='2026-08-25').value,-15.2);
 assert.equal(R.find(r=>r.series==='Observed weight delta (7-day trend)'&&r.date==='2026-08-25').value,-11.8);
});
test('new recommendations start as unapproved drafts',()=>{
 const s=M.fresh();assert.equal(M.insight(s,'lucy',D.insights[0]).status,'draft');assert.deepEqual(M.briefing(s,'lucy',D.insights),[]);
});
test('approval adds actor and timestamp and enters the approved briefing',()=>{
 const s=M.fresh();s.trainer='Demo Trainer';const item=M.approveInsight(s,'lucy',D.insights[0]);
 assert.equal(item.status,'approved');assert.equal(item.approvedBy,'Demo Trainer');assert.ok(Number.isFinite(Date.parse(item.approvedAt)));
 assert.equal(M.briefing(s,'lucy',D.insights).length,1);
});
test('editing approved advice invalidates approval and removes it from briefing',()=>{
 const s=M.fresh();M.approveInsight(s,'lucy',D.insights[0]);M.editInsight(s,'lucy',D.insights[0],'Review the fuelling evidence with the client.');
 const item=M.insight(s,'lucy',D.insights[0]);assert.equal(item.status,'draft');assert.equal(item.approvedAt,null);assert.equal(item.approvedBy,null);assert.equal(item.revision,2);assert.equal(M.briefing(s,'lucy',D.insights).length,0);
});
test('rejection excludes advice without changing source recommendation',()=>{
 const s=M.fresh(),before=JSON.stringify(D);M.approveInsight(s,'lucy',D.insights[0]);M.rejectInsight(s,'lucy',D.insights[0]);assert.equal(M.insight(s,'lucy',D.insights[0]).status,'rejected');assert.equal(M.briefing(s,'lucy',D.insights).length,0);assert.equal(JSON.stringify(D),before);
});
test('empty drafts and blank note fields are rejected',()=>{
 const s=M.fresh();assert.throws(()=>M.editInsight(s,'lucy',D.insights[0],' '));assert.throws(()=>M.note(s,'lucy','','content'));assert.throws(()=>M.note(s,'lucy','title',' '));
});
test('notes, approvals and programmes remain isolated by client',()=>{
 const s=M.fresh();M.note(s,'lucy','Review','Discuss the report.');M.approveInsight(s,'lucy',D.insights[0]);M.makeWeek(s,'lucy',D.plannedWeek);
 assert.equal(M.client(s,'sarah').notes.length,0);assert.deepEqual(M.client(s,'sarah').insights,{});assert.equal(M.client(s,'sarah').week,null);
 M.note(s,'sarah','Sample note','Separate sample.');assert.equal(M.client(s,'lucy').notes.length,1);
});
test('week edits invalidate approval and do not mutate source commitments',()=>{
 const s=M.fresh(),before=JSON.stringify(D.plannedWeek);M.makeWeek(s,'lucy',D.plannedWeek);M.approveWeek(s,'lucy');assert.ok(M.client(s,'lucy').weekApproval);M.editDay(s,'lucy',0,'Mobility','Planned');assert.equal(M.client(s,'lucy').weekApproval,null);assert.equal(JSON.stringify(D.plannedWeek),before);
});
test('source-derived example week meets its explicit allocation checks',()=>{
 const count=n=>D.plannedWeek.filter(d=>d.activity===n).length;
 assert.equal(count('Strength'),3);assert.equal(count('4×4 cardio'),1);assert.ok(count('Yoga')<=4);assert.ok(count('Full recovery')>=1);
});
test('backup roundtrip retains notes, approvals, week and decision history',()=>{
 const s=M.fresh();M.note(s,'lucy','Progress','A meaningful note.');M.approveInsight(s,'lucy',D.insights[0]);M.makeWeek(s,'lucy',D.plannedWeek);M.approveWeek(s,'lucy');M.client(s,'lucy').attention.stack={status:'resolved',reason:'Reviewed with trainer.',date:new Date().toISOString()};
 const restored=M.validate(JSON.parse(JSON.stringify(s)),ids);
 assert.deepEqual(restored,s);
});
test('invalid backups are rejected without mutating the active state',()=>{
 const s=M.fresh();M.note(s,'lucy','Keep','Keep this note.');const before=JSON.stringify(s);
 assert.throws(()=>M.validate({version:99},ids));assert.throws(()=>M.validate({...s,clientId:'unknown'},ids));
 const invalid=M.copy(s);invalid.clients.lucy.week=[{day:'<img>',date:'bad'}];assert.throws(()=>M.validate(invalid,ids));assert.equal(JSON.stringify(s),before);
});
test('HTML in restored weekday metadata cannot bypass validation',()=>{
 const s=M.fresh();M.makeWeek(s,'lucy',D.plannedWeek);s.clients.lucy.week[0].date='<img src=x onerror=alert(1)>';assert.throws(()=>M.validate(s,ids));
});
test('an approved backup requires approval metadata',()=>{
 const s=M.fresh();M.client(s,'lucy').insights.fuel={text:'Advice',status:'approved'};assert.throws(()=>M.validate(s,ids));
});
test('backup cannot replace report evidence',()=>{
 const s=M.fresh();s.reportEvidence={goals:[{value:'invented'}]};const restored=M.validate(s,ids);assert.equal(restored.reportEvidence,undefined);assert.equal(D.goals[0].value,'25.05');
});
