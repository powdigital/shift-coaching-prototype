/* Independent session plans, immutable start snapshots and attributed PT feedback. */
(function(root){
 'use strict';
 const key='shift.sessions.v1',L=root.ShiftSessionLibrary,clone=x=>JSON.parse(JSON.stringify(x));
 let state={clients:{}};try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved?.clients&&typeof saved.clients==='object'&&!Array.isArray(saved.clients))state=saved}catch(e){}
 const uid=()=>crypto.randomUUID(),now=()=>new Date().toISOString();
 function save(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch(e){return false}}
 function list(client){if(!Array.isArray(state.clients[client]))state.clients[client]=[];return state.clients[client]}
 function exercise(id){const source=L.exercises.find(e=>e.id===id);if(!source)throw Error('Choose an exercise.');return {...clone(source),id:uid(),libraryId:id,instruction:source.cue}}
 function create(client,template='blank'){
  const t=L.templates.find(t=>t.id===template);if(!t)throw Error('Choose a session template.');
  const s={id:uid(),title:t.id==='blank'?'New independent session':t.name,goal:t.goal,duration:t.duration,equipment:t.equipment,date:'',notes:'',mode:'independent',status:'draft',revision:1,created:now(),exercises:t.items.map(exercise),feedback:[],videos:[],logs:{},checkin:'',approval:null,clientSeen:0};list(client).unshift(s);save();return s;
 }
 function editable(s){if(['in-progress','completed'].includes(s.status))throw Error('This session has already started. Use PT feedback or copy it to change the exercise plan.');}
 function changed(s){s.revision++;s.approval=null;s.status='draft'}
 function plan(s,data){editable(s);const title=String(data.title||'').trim(),duration=Number(data.duration);if(!title||!Number.isInteger(duration)||duration<5||duration>180)throw Error('Add a title and a duration from 5 to 180 minutes.');Object.assign(s,{title:title.slice(0,100),goal:String(data.goal||'').slice(0,300),equipment:String(data.equipment||'').slice(0,200),date:String(data.date||''),duration,notes:String(data.notes||'').slice(0,2000)});changed(s)}
 function updateExercise(s,id,data){editable(s);const e=s.exercises.find(x=>x.id===id);if(!e)throw Error('Exercise not found.');const sets=Number(data.sets),rest=Number(data.rest);if(!Number.isInteger(sets)||sets<1||sets>20||!Number.isInteger(rest)||rest<0||rest>600||!String(data.reps||'').trim())throw Error('Use 1–20 sets, a rep/time target and 0–600 seconds rest.');Object.assign(e,{sets,reps:String(data.reps).slice(0,40),load:String(data.load||'').slice(0,80),rest,instruction:String(data.instruction||'').slice(0,1000)});changed(s)}
 function add(s,id){editable(s);s.exercises.push(exercise(id));changed(s)}
 function remove(s,id){editable(s);s.exercises=s.exercises.filter(e=>e.id!==id);changed(s)}
 function move(s,id,delta){editable(s);const index=s.exercises.findIndex(e=>e.id===id),next=index+delta;if(index<0||next<0||next>=s.exercises.length)return;[s.exercises[index],s.exercises[next]]=[s.exercises[next],s.exercises[index]];changed(s)}
 function ready(s,trainer,confirmed){editable(s);if(!s.exercises.length)throw Error('Add at least one exercise.');if(!s.goal.trim())throw Error('Add a session goal.');if(!confirmed)throw Error('Review the plan and relevant client restrictions first.');s.status='ready';s.approval={by:trainer,at:now(),revision:s.revision}}
 function instruction(s,id,carryOnly=false){return [...s.feedback].reverse().find(f=>f.target===id&&(!carryOnly||f.carryForward))?.instruction||(id==='session'?s.notes:s.exercises.find(e=>e.id===id)?.instruction)||''}
 function copy(client,source){const s=clone(source);s.id=uid();s.title=source.title+' · next session';s.date='';s.created=now();s.status='draft';s.mode='independent';s.revision=1;s.approval=null;s.clientSeen=0;s.logs={};s.checkin='';s.videos=[];s.feedback=[];s.modeHistory=[];s.notes=instruction(source,'session',true);s.exercises=source.exercises.map(e=>({...clone(e),id:uid(),instruction:instruction(source,e.id,true)}));delete s.started;delete s.completed;delete s.startSnapshot;delete s.completionSnapshot;list(client).unshift(s);return s}
 function feedback(s,data,trainer){
  const target=data.target||'session';if(target!=='session'&&!s.exercises.some(e=>e.id===target))throw Error('Choose a session or exercise.');
  if(!['Video review','In-person observation','Client check-in'].includes(data.source))throw Error('Choose where the feedback came from.');
  const note=String(data.observation||'').trim(),cue=String(data.instruction||'').trim();if(!note||!cue)throw Error('Add your observation and the updated client instruction.');
  if(data.videoId&&!s.videos.some(v=>v.id===data.videoId))throw Error('That video is not attached to this session.');
  const f={id:uid(),at:now(),by:trainer,source:data.source,target,observation:note.slice(0,2000),instruction:cue.slice(0,1000),carryForward:!!data.carryForward,videoId:data.videoId||null,previousInstruction:instruction(s,target),previousMode:s.mode};
  if(data.oneToOne)s.mode='one-to-one';f.mode=s.mode;s.feedback.push(f);s.revision++;f.revision=s.revision;
  if(s.status==='ready')s.approval={by:trainer,at:f.at,revision:s.revision};
  return f;
 }
 function restoreIndependent(s,trainer){if(s.mode==='independent')return;s.mode='independent';s.revision++;s.modeHistory=(s.modeHistory||[]).concat({at:now(),by:trainer,mode:'independent'});if(s.status==='ready')s.approval={by:trainer,at:now(),revision:s.revision}}
 function start(s){if(s.status!=='ready')throw Error('The trainer needs to mark this session ready first.');s.status='in-progress';s.started=now();s.clientSeen=s.revision;s.startSnapshot={revision:s.revision,mode:s.mode,notes:instruction(s,'session'),exercises:s.exercises.map(e=>({...clone(e),instruction:instruction(s,e.id)}))}}
 function acknowledge(s){s.clientSeen=s.revision}
 function log(s,id,data){if(s.status!=='in-progress')throw Error('Start the session before logging results.');if(s.clientSeen!==s.revision)throw Error('Read and acknowledge the updated PT instructions first.');if(!s.exercises.some(e=>e.id===id))throw Error('Exercise not found.');const skipped=!!data.skipped,sets=Number(data.sets);if(data.effort&&!/^(10|[1-9])$/.test(String(data.effort)))throw Error('Choose an effort rating from 1 to 10.');if(!skipped&&(!Number.isInteger(sets)||sets<1||sets>20||!String(data.reps||'').trim()))throw Error('Enter completed sets and reps/time, or mark the exercise skipped.');if(skipped&&!String(data.note||'').trim())throw Error('Add a reason for skipping this exercise.');s.logs[id]={sets:skipped?0:sets,reps:skipped?'':String(data.reps).slice(0,60),load:String(data.load||'').slice(0,80),note:String(data.note||'').slice(0,1000),effort:String(data.effort||''),skipped,at:now(),revision:s.revision}}
 function complete(s,checkin){if(s.status!=='in-progress')throw Error('Start the session first.');if(s.clientSeen!==s.revision)throw Error('Acknowledge the latest PT instructions first.');if(s.exercises.some(e=>!s.logs[e.id]))throw Error('Log a result or a skip reason for every exercise.');s.checkin=String(checkin||'').slice(0,2000);s.completed=now();s.status='completed';s.completionSnapshot={revision:s.revision,mode:s.mode,logs:clone(s.logs)}}
 function clientRecord(s){return {id:s.id,title:s.title,goal:s.goal,date:s.date,duration:s.duration,equipment:s.equipment,mode:s.mode,status:s.status,revision:s.revision,notes:instruction(s,'session'),exercises:s.exercises.map(e=>({id:e.id,name:e.name,group:e.group,sets:e.sets,reps:e.reps,load:e.load,rest:e.rest,instruction:instruction(s,e.id)})),logs:clone(s.logs),checkin:s.checkin,trainerUpdates:s.feedback.map(f=>({at:f.at,by:f.by,target:f.target,instruction:f.instruction}))}}
 root.ShiftSessionModel={state,list,save,create,plan,add,remove,move,updateExercise,ready,copy,feedback,restoreIndependent,start,acknowledge,log,complete,instruction,clientRecord};
})(window);
