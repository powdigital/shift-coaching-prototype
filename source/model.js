(function (root) {
  'use strict';
  const VERSION=2;
  const copy=value=>JSON.parse(JSON.stringify(value));
  const fresh=()=>({version:VERSION,clientId:'lucy',trainer:'Louis PT',clients:{},events:[]});
  const emptyClient=()=>({notes:[],deletedNotes:[],insights:{},attention:{},week:null,weekApproval:null,briefing:[],objective:'',objectiveConfirmed:false});
  function client(state,id){return state.clients[id] || (state.clients[id]=emptyClient());}
  function record(state,id,action){state.events.unshift({clientId:id,action,date:new Date().toISOString()});state.events=state.events.slice(0,100);}
  function insight(state,id,seed){return client(state,id).insights[seed.id] || {text:seed.draft,status:'draft',revision:1,approvedBy:null,approvedAt:null};}
  function editInsight(state,id,seed,text){
    if(!text.trim())throw Error('Write a recommendation before saving.');
    const old=insight(state,id,seed);
    client(state,id).insights[seed.id]={text:text.trim(),status:'draft',revision:old.revision+1,approvedBy:null,approvedAt:null};
    record(state,id,'Edited recommendation: '+seed.title);
  }
  function approveInsight(state,id,seed){
    if(!state.trainer.trim())throw Error('A trainer name is required.');
    const next=copy(insight(state,id,seed));
    if(!next.text.trim())throw Error('Cannot approve an empty recommendation.');
    next.status='approved';next.approvedBy=state.trainer;next.approvedAt=new Date().toISOString();
    client(state,id).insights[seed.id]=next;record(state,id,'Approved recommendation: '+seed.title);
    return next;
  }
  function rejectInsight(state,id,seed){const next=copy(insight(state,id,seed));next.status='rejected';next.approvedAt=null;next.approvedBy=null;client(state,id).insights[seed.id]=next;record(state,id,'Rejected recommendation: '+seed.title);}
  function note(state,id,title,body,tag='Session'){
    if(!title.trim()||!body.trim())throw Error('Add a title and a note.');
    const n={id:'note-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),title:title.trim(),body:body.trim(),tag,date:new Date().toISOString(),author:state.trainer,pinned:false};
    client(state,id).notes.unshift(n);record(state,id,'Added note: '+n.title);return n;
  }
  function makeWeek(state,id,seed){client(state,id).week=copy(seed);client(state,id).weekApproval=null;record(state,id,'Created illustrative September draft week');}
  function editDay(state,id,index,activity,status){
    const c=client(state,id);if(!c.week||!c.week[index])throw Error('Create a week first.');
    c.week[index].activity=activity;c.week[index].status=status;c.weekApproval=null;record(state,id,'Updated draft week');
  }
  function approveWeek(state,id){
    const c=client(state,id);if(!c.week)throw Error('Create a draft week first.');
    c.weekApproval={by:state.trainer,at:new Date().toISOString()};record(state,id,'Approved illustrative week in this demo');
  }
  function briefing(state,id,seeds){return seeds.filter(s=>insight(state,id,s).status==='approved').map(s=>({id:s.id,title:s.title,...copy(insight(state,id,s))}));}
  function validate(raw,ids){
    if(!raw||raw.version!==VERSION||!ids.includes(raw.clientId)||typeof raw.trainer!=='string'||raw.trainer.length>120||!raw.clients||typeof raw.clients!=='object'||Array.isArray(raw.clients))throw Error('This is not a supported Shift Coaching backup.');
    const result=fresh();result.clientId=raw.clientId;result.trainer=raw.trainer;
    const validString=(s,max=10000)=>typeof s==='string'&&s.length<=max;
    for(const [id,c] of Object.entries(raw.clients)){
      if(!ids.includes(id)||!c||!Array.isArray(c.notes)||c.notes.length>1000)throw Error('Invalid client records.');
      const out=emptyClient();out.deletedNotes=Array.isArray(c.deletedNotes)?c.deletedNotes.filter(x=>validString(x,120)):[];
      out.notes=c.notes.map(n=>{if(!validString(n.id,120)||!validString(n.title,200)||!validString(n.body)||!validString(n.date,80)||!validString(n.author,120))throw Error('Invalid note.');return {id:n.id,title:n.title,body:n.body,date:n.date,author:n.author,tag:validString(n.tag,80)?n.tag:'Session',pinned:!!n.pinned,...(n.tag==='Alert'&&Number.isFinite(Date.parse(n.expiresAt))?{expiresAt:n.expiresAt}:{})};});
      if(!c.insights||typeof c.insights!=='object')throw Error('Invalid recommendations.');
      for(const [key,i] of Object.entries(c.insights)){
        if(!['fuel','stack','interval'].includes(key)||!validString(i.text)||!['draft','approved','rejected'].includes(i.status))throw Error('Invalid recommendation state.');
        if(i.status==='approved'&&(!validString(i.approvedBy,120)||!validString(i.approvedAt,80)||!Number.isFinite(Date.parse(i.approvedAt))))throw Error('Approval metadata is missing.');
        out.insights[key]={text:i.text,status:i.status,revision:Number.isInteger(i.revision)?i.revision:1,approvedBy:i.status==='approved'?i.approvedBy:null,approvedAt:i.status==='approved'?i.approvedAt:null};
      }
      if(c.week!==null&&c.week!==undefined){
        if(!Array.isArray(c.week)||c.week.length!==7)throw Error('Invalid week.');
        out.week=c.week.map((d,index)=>{if(!['Strength','4×4 cardio','Yoga','Full recovery','Cycling','Walking','Mobility'].includes(d.activity)||!['Planned','Completed','Missed','Cancelled','Substituted','Rest'].includes(d.status)||d.day!==['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][index]||typeof d.date!=='string'||!/^([1-9]|[12][0-9]|3[01]) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/.test(d.date))throw Error('Invalid session.');return {day:d.day,date:d.date,activity:d.activity,status:d.status,duration:''};});
      }
      if(c.weekApproval){if(!out.week||!validString(c.weekApproval.by,120)||!validString(c.weekApproval.at,80)||!Number.isFinite(Date.parse(c.weekApproval.at)))throw Error('Invalid week approval.');out.weekApproval={by:c.weekApproval.by,at:c.weekApproval.at};}
      if(c.attention&&typeof c.attention==='object')for(const key of ['fuel','stack','interval'])if(c.attention[key]){const a=c.attention[key];if(!['resolved','dismissed'].includes(a.status)||!validString(a.reason,1000))throw Error('Invalid review action.');out.attention[key]={status:a.status,reason:a.reason,date:validString(a.date,80)?a.date:''};}
      out.objective=validString(c.objective,300)?c.objective:'';out.objectiveConfirmed=!!c.objectiveConfirmed;
      result.clients[id]=out;
    }
    result.events=Array.isArray(raw.events)?raw.events.filter(e=>ids.includes(e.clientId)&&validString(e.action,300)&&validString(e.date,80)).slice(0,100):[];
    return result;
  }
  const api={VERSION,copy,fresh,client,record,insight,editInsight,approveInsight,rejectInsight,note,makeWeek,editDay,approveWeek,briefing,validate};
  root.FormCoachModel=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
