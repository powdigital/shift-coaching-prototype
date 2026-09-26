/* Provider boundary: the workflow consumes one contract regardless of the model.
   Live credentials and future provider adapters belong behind a server endpoint. */
(function(root){
 'use strict';
 const M=root.ShiftMonitorModel,version='shift.monitor.v1';
 const providers=Object.freeze([
  Object.freeze({id:'simulation',name:'Simulation',available:true,kind:'deterministic',detail:'Free to test. Runs in this browser, with no account or API key.'}),
  Object.freeze({id:'gemini',name:'Gemini',available:false,kind:'language-model',detail:'Future hosted connection. Billing-enabled API project required for the UK app.'}),
  Object.freeze({id:'jev',name:'JEV',available:false,kind:'decision-model',detail:'Future trained decision model. Connection details and output mapping to be confirmed.'})
 ]);
 function request(m,name){
  const input=M.prompt(m,name),e=M.evaluate(m);
  return {...input,schemaVersion:version,mode:'simulation',monitorId:m.id,revision:m.revision,
   reviewPolicy:{trainerApprovalRequired:true,automaticSending:false,minimumCoveragePassed:e.ready},
   coverage:e.rows.map(r=>({metricId:r.id,ready:r.ready,requirement:r.need,loggedDays:r.days,spanDays:r.span})),
   expectedResponse:{schemaVersion:version,readiness:'ready | waiting',observations:'Array of {text, metricIds}',missingData:'Array of {metricId, reason}',ptReport:'string or null when waiting',clientReport:'string or null when waiting'}
  };
 }
 // Validate provider output before the workflow can save it. A future decision
 // adapter maps its native output to this contract, without assuming a chat API.
 function validate(result,input){
  const ids=new Set(input.metrics.map(m=>m.id));
  if(!result||result.schemaVersion!==version||!['ready','waiting'].includes(result.readiness))throw Error('The model response is not in the supported report format.');
  if(!Array.isArray(result.observations)||!Array.isArray(result.missingData))throw Error('The model response is missing evidence or data requirements.');
  const text=s=>typeof s==='string'&&s.trim().length>0&&s.length<=30000;
  for(const item of result.observations){if(!text(item.text)||!Array.isArray(item.metricIds)||!item.metricIds.length||item.metricIds.some(id=>!ids.has(id)))throw Error('A model observation refers to unavailable evidence.');}
  for(const item of result.missingData){if(!ids.has(item.metricId)||!text(item.reason))throw Error('The model data request is not linked to a selected metric.');}
  if(result.readiness==='ready'){
   if(!input.reviewPolicy.minimumCoveragePassed)throw Error('A model cannot bypass the data coverage requirement.');
   if(!text(result.ptReport)||!text(result.clientReport))throw Error('The model did not return both report drafts.');
   if(!result.ptReport.includes('Based on the current data set')||!result.clientReport.includes('Based on the current data set'))throw Error('Report drafts must state the limits of the current data set.');
  }else if(result.ptReport!==null||result.clientReport!==null){throw Error('A waiting response cannot contain a completed report.');}
  // Only copy supported fields. Provider output never controls approval or actions.
  return {schemaVersion:version,readiness:result.readiness,observations:result.observations.map(x=>({text:x.text,metricIds:[...x.metricIds]})),missingData:result.missingData.map(x=>({metricId:x.metricId,reason:x.reason})),ptReport:result.ptReport,clientReport:result.clientReport};
 }
 async function review(m,name,provider='simulation'){
  if(provider!=='simulation')throw Error('This model is not connected. Simulation remains available.');
  const input=request(m,name),e=M.evaluate(m);
  const response={schemaVersion:version,readiness:e.ready?'ready':'waiting',
   observations:e.rows.filter(r=>r.rows.length).map(r=>({metricIds:[r.id],text:r.metric.name+': '+r.rows.at(-1).value+' '+r.metric.unit+' at the latest reading; '+r.days+' logged dates. '+r.source+'.'})),
   missingData:e.missing.map(r=>({metricId:r.id,reason:r.days+' logged dates; needs '+r.need+'.'})),
   ptReport:e.ready?M.report(m,name):null,clientReport:e.ready?M.clientReport(m,name):null};
  return {...validate(response,input),provider:'simulation',model:'deterministic-review-v1',at:new Date().toISOString(),revision:input.revision};
 }
 root.ShiftMonitorEngine={providers,request,review,validate,version};
})(window);
