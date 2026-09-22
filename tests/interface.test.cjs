/* Controller/template checks with a minimal DOM adapter, not browser visual QA. */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function harness(saved=new Map()){
 const nodes=new Map(),handlers={},downloads=[],chartConfigs=[];
 const decode=s=>s.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&');
 class Element{
  constructor(id){this.id=id;this.value='';this._html='';this.open=false;this.isConnected=true;this.hidden=false;this.handlers={};this.classList={toggle(){}};this.style={};}
  set innerHTML(html){this._html=html;for(const m of html.matchAll(/id="([\w-]+)"/g)){nodes.set(m[1],new Element(m[1]));}for(const m of html.matchAll(/<textarea[^>]*id="([\w-]+)"[^>]*>([\s\S]*?)<\/textarea>/g))nodes.get(m[1]).value=decode(m[2]);for(const m of html.matchAll(/<input[^>]*id="([\w-]+)"[^>]*value="([^"]*)"/g))nodes.get(m[1]).value=decode(m[2]);for(const m of html.matchAll(/<select[^>]*id="([\w-]+)"[^>]*>([\s\S]*?)<\/select>/g)){const opts=[...m[2].matchAll(/<option([^>]*)>([^<]*)<\/option>/g)],sel=opts.find(o=>o[1].includes('selected'))||opts[0];if(sel)nodes.get(m[1]).value=sel[1].match(/value="([^"]+)"/)?.[1]||decode(sel[2]);}}
  get innerHTML(){return this._html;}
  addEventListener(type,fn){this.handlers[type]=fn;}
  showModal(){this.open=true;}close(){this.open=false;}focus(){}scrollIntoView(){}remove(){}
  click(){if(this.download)downloads.push({name:this.download,blob:blobMap.get(this.href)});}
 }
 for(const id of ['app','drawer','toast','backup-file'])nodes.set(id,new Element(id));
 const blobMap=new Map();let blobId=0;
 const document={querySelector:sel=>nodes.get(sel.slice(1)),addEventListener:(type,fn)=>handlers[type]=fn,activeElement:new Element('active'),createElement:()=>new Element('new'),body:{append(){}}};
 const window={document,scrollY:0,scrollTo(){},FormCoachAssets:{},FormCoachCharts:{reset(){chartConfigs.length=0;},line(c){chartConfigs.push(c);return '<div class="test-chart"></div>';},mount(){}}};
 const sandbox={window,document,localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)},setTimeout:()=>1,clearTimeout(){},matchMedia:()=>({matches:true}),Blob,URL:{createObjectURL(blob){const id='blob:'+ ++blobId;blobMap.set(id,blob);return id;},revokeObjectURL(){}},console};
 vm.createContext(sandbox);
 for(const file of ['icons.js','chart-data.js','legacy-data.js','inventory.js','data.js','model.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../source/',file),'utf8'),sandbox,{filename:file});
 return {window,nodes,downloads,charts:chartConfigs,saved,click(action,value=''){handlers.click({target:{closest(){return {dataset:{action,value}};}}});},type(id,value){nodes.get(id).value=value;handlers.input?.({target:nodes.get(id)});},html:()=>nodes.get('app').innerHTML,drawer:()=>nodes.get('drawer').innerHTML,state:()=>JSON.parse(JSON.stringify(window.FormCoachApp.getState()))};
}
test('Overview renders all report sections and complete chart configurations',()=>{
 const h=harness(),html=h.html();for(const text of ['25.05','53 recorded workouts','Behaviour adherence','Fuel the work','Energy balance','September commitments','~180 g working target','Baseline needed'])assert.ok(html.includes(text),text);
 assert.equal(h.charts.length,7);assert.ok(h.charts.some(c=>c.label.includes('VO2max')));assert.ok(Object.isFrozen(h.window.FormCoachData));
});
test('report evidence drawers expose original charts, provenance and source inventory',()=>{
 const h=harness();for(const id of ['load','vo2','recovery','fuel','energy']){h.click('chart',id);assert.match(h.drawer(),/original source image/);assert.match(h.drawer(),/Chart readings and provenance/);}
 h.click('event');assert.match(h.drawer(),/256.8 combined TRIMP/);assert.match(h.drawer(),/33.6 min/);assert.match(h.drawer(),/94.6 min/);h.click('inventory');assert.match(h.drawer(),/Complete dashboard mapping/);
});
test('local note save, client isolation and reload use actual interface handlers',()=>{
 const h=harness();h.click('note');h.type('note-title','Client discussion');h.type('note-body','Review recovery first.');h.click('save-note');assert.equal(h.state().clients.lucy.notes.length,1);
 h.click('client','sarah');h.click('tab','notes');assert.ok(!h.html().includes('Review recovery first.'));assert.ok(h.html().includes('Training restriction'));
 h.click('client','lucy');h.click('tab','notes');assert.ok(h.html().includes('Review recovery first.'));
 const reload=harness(h.saved);assert.equal(reload.state().clients.lucy.notes[0].body,'Review recovery first.');
});
test('AI approve, edit, reject and briefing gating run through the interface',()=>{
 const h=harness();h.click('insight','fuel');h.type('insight-text','Reviewed recommendation for demonstration.');h.click('approve-insight','fuel');assert.equal(h.state().clients.lucy.insights.fuel.status,'approved');h.click('briefing');assert.ok(h.drawer().includes('Reviewed recommendation for demonstration.'));
 h.click('insight','fuel');h.type('insight-text','Edited and pending review.');h.click('save-insight','fuel');assert.equal(h.state().clients.lucy.insights.fuel.status,'draft');h.click('briefing');assert.ok(!h.drawer().includes('Edited and pending review.'));
 h.click('insight','fuel');h.click('reject-insight','fuel');assert.equal(h.state().clients.lucy.insights.fuel.status,'rejected');
});
test('draft week can be created, reviewed, approved and edited',()=>{
 const h=harness();h.click('make-week');assert.equal(h.state().clients.lucy.week.length,7);h.click('review-week');assert.match(h.drawer(),/Matches/);h.click('approve-week');assert.ok(h.state().clients.lucy.weekApproval);
 h.click('day','0');h.nodes.get('day-activity').value='Mobility';h.click('save-day','0');assert.equal(h.state().clients.lucy.week[0].activity,'Mobility');assert.equal(h.state().clients.lucy.weekApproval,null);
});
test('needs-attention resolution keeps source evidence and supports reopening',()=>{
 const h=harness();h.click('resolve','fuel');h.type('review-reason','Discussed and action agreed.');h.click('save-review','fuel');assert.equal(h.state().clients.lucy.attention.fuel.status,'resolved');h.click('evidence','fuel');assert.match(h.drawer(),/1,530 kcal/);assert.match(h.drawer(),/Discussed and action agreed/);h.click('reopen','fuel');assert.equal(h.state().clients.lucy.attention.fuel,undefined);
});
test('notes, trainer names and imported user text are escaped in generated markup',()=>{
 const h=harness();h.click('note');h.type('note-title','<img src=x onerror=bad()>');h.type('note-body','<script>bad()</script>');h.click('save-note');h.click('tab','notes');assert.ok(!h.html().includes('<script>bad()'));assert.ok(h.html().includes('&lt;script&gt;bad()'));
});
test('HTML briefing export includes approved advice and excludes unapproved drafts',async()=>{
 const h=harness();h.click('insight','fuel');h.type('insight-text','APPROVED RECOMMENDATION');h.click('approve-insight','fuel');h.click('insight','stack');h.type('insight-text','UNAPPROVED RECOMMENDATION');h.click('save-insight','stack');h.click('download-briefing');const html=await h.downloads.at(-1).blob.text();assert.ok(html.includes('APPROVED RECOMMENDATION'));assert.ok(!html.includes('UNAPPROVED RECOMMENDATION'));assert.ok(html.includes('Approved by'));
});
test('client search filters names and actual profile switching changes the data',()=>{
 const h=harness();h.type('client-search','lucy');assert.ok(h.nodes.get('client-list').innerHTML.includes('August report'));assert.ok(!h.nodes.get('client-list').innerHTML.includes('Sarah Mitchell'));h.click('client','sarah');assert.ok(h.html().includes('84.2 kg'));assert.ok(!h.html().includes('25.05'));h.click('client','daniel');assert.ok(h.html().includes('No detailed report supplied for Daniel Cooper'));
});
test('standalone build embeds assets, scripts, styles and the inventory',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');assert.ok(!/<script[^>]+src=/.test(html));assert.ok(!/<link[^>]+rel="stylesheet"/.test(html));assert.equal((html.match(/data:image\/png;base64,/g)||[]).length,fs.readdirSync(path.join(__dirname,'../assets')).filter(n=>n.endsWith('.png')).length);assert.ok(html.includes('window.FormCoachInventory'));assert.ok(!/fetch\s*\(/.test(html));
 for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new vm.Script(s[1]));
});

test('note deletion requires confirmation and persists across reload',()=>{const h=harness();h.click('note');h.type('note-title','Delete me');h.type('note-body','Test note');h.click('save-note');const id=h.state().clients.lucy.notes[0].id;h.click('delete-note',id);assert.match(h.drawer(),/Permanently delete/);assert.equal(h.state().clients.lucy.notes.length,1);h.click('confirm-delete-note',id);assert.equal(h.state().clients.lucy.notes.length,0);assert.equal(harness(h.saved).state().clients.lucy.notes.length,0)});
test('alerts have a red-outline class and stay first even with an old expiry',()=>{const h=harness();h.click('note');h.type('note-title','Pinned alert');h.type('note-body','Review today');h.type('note-tag','Alert');h.click('save-note');for(const [key,value] of h.saved){const data=JSON.parse(value);if(data.clients?.lucy?.notes){data.clients.lucy.notes[0].expiresAt='2020-01-01T00:00:00.000Z';h.saved.set(key,JSON.stringify(data))}}const reload=harness(h.saved);reload.click('tab','notes');assert.match(reload.html(),/note-card note-alert/);assert.ok(reload.html().indexOf('Pinned alert')<reload.html().indexOf('Important history:'));assert.ok(!reload.html().includes('Demo client file.'));assert.match(reload.html(),/pinned until deleted/)});
