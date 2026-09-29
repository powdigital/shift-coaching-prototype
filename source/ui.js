/* Small native interaction layer. No animation framework, timers or background loops. */
(function(root){
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),running=new Map(),dialogState=new WeakMap();
 const motion=Object.freeze({state:150,enter:250,layout:300,hold:350,settle:250,easing:'cubic-bezier(.2,0,0,1)',enterEasing:'cubic-bezier(0,0,0,1)'});
 let previousView='',headerObserver;
 function animate(el,frames,duration=motion.layout){
  if(!el)return;running.get(el)?.cancel();running.delete(el);
  if(reduced.matches||!el.animate)return;
  const a=el.animate(frames,{duration,easing:motion.easing});running.set(el,a);
  const clear=()=>{if(running.get(el)===a)running.delete(el)};a.onfinish=clear;a.oncancel=clear;return a;
 }
 reduced.addEventListener?.('change',()=>{if(reduced.matches){running.forEach(a=>a.cancel());running.clear()}});
 function capture(scope=document){
  const el=document.activeElement;if(!el||el===document.body||!scope.contains(el))return null;
  const all=[...el.attributes],keys=el.id?all.filter(a=>a.name==='id'):all.filter(a=>a.name==='name'||a.name.startsWith('data-'));const attrs=(keys.length?keys:all.filter(a=>a.name==='aria-label')).map(a=>[a.name,a.value]);
  if(!attrs.length)return null;
  return {tag:el.tagName,kind:el.classList[0],attrs,start:el.selectionStart,end:el.selectionEnd};
 }
 function restore(token){
  if(!token||document.querySelector('dialog[open]'))return;
  const el=[...document.querySelectorAll(token.tag)].find(n=>(!token.kind||n.classList.contains(token.kind))&&token.attrs.every(([k,v])=>n.getAttribute(k)===v));
  if(!el||el.disabled||!el.getClientRects().length)return;
  el.focus({preventScroll:true});if(token.start!=null&&el.setSelectionRange)try{el.setSelectionRange(token.start,token.end)}catch(e){}
 }
 function snapshot(selector){return new Map([...document.querySelectorAll(selector)].filter(e=>!e.hidden).map(e=>[e.dataset.card||e.dataset.exerciseKey,e.getBoundingClientRect()]))}
 function relocate(before,selector){
  if(reduced.matches)return;
  document.querySelectorAll(selector).forEach(e=>{if(e.hidden)return;const a=before.get(e.dataset.card||e.dataset.exerciseKey),b=e.getBoundingClientRect();if(!a||b.bottom<0||b.top>innerHeight+100)return;const x=a.x-b.x,y=a.y-b.y;
   // One layout read per card. Do not fade or animate cards that did not move.
   if(Math.abs(x)>.5||Math.abs(y)>.5)animate(e,[{transform:`translate(${x}px,${y}px)`},{transform:'translate(0,0)'}]);
  });
 }
 function reveal(el){if(!el)return;running.get(el)?.cancel();el.scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'})}
 function measureHeader(header){const h=Math.ceil(header.getBoundingClientRect().height);document.documentElement.style.setProperty('--header-offset',(h+16)+'px')}
 function after(token,view){
  const changed=previousView!==''&&previousView!==view;
  previousView=view;
  const header=document.querySelector('.header');if(header){measureHeader(header);headerObserver?.disconnect();if(typeof ResizeObserver!=='undefined'){headerObserver=new ResizeObserver(()=>measureHeader(header));headerObserver.observe(header)}}
  if(changed){const page=document.querySelector('#client-panel');animate(page,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],motion.enter);}
  const nav=document.querySelector('.tabs');if(nav){nav.setAttribute('role','tablist');nav.querySelectorAll('.tab').forEach(el=>{const active=el.getAttribute('aria-current')==='page';el.setAttribute('role','tab');el.setAttribute('aria-selected',String(active));el.tabIndex=active?0:-1;el.id='section-tab-'+el.dataset.value;el.setAttribute('aria-controls','client-panel')});const page=document.querySelector('#client-panel');page?.setAttribute('role','tabpanel');page?.setAttribute('aria-labelledby',nav.querySelector('[aria-selected="true"]')?.id||'');}
  restore(token);
 }
 function openDialog(d){
  let entry=dialogState.get(d);if(!entry){entry={};dialogState.set(d,entry);d.addEventListener('close',()=>{requestAnimationFrame(()=>restore(entry.opener))});}
  entry.opener=capture();if(!d.hasAttribute('aria-labelledby')){const title=d.querySelector('h2');if(title){title.id=title.id||'dialog-title-'+crypto.randomUUID();d.setAttribute('aria-labelledby',title.id)}}
  d.showModal();const wide=d.classList.contains('drawer');animate(d,[{opacity:0,transform:wide?'translateX(24px)':'translateY(12px) scale(.985)'},{opacity:1,transform:'none'}],motion.enter);
 }
 function announce(text){let region=document.querySelector('#ui-announcement');if(!region){region=document.createElement('div');region.id='ui-announcement';region.className='sr-only';region.setAttribute('role','status');region.setAttribute('aria-live','polite');document.body.append(region)}region.textContent=text;}
 document.addEventListener('keydown',e=>{
  const tab=e.target.closest('.tabs .tab');if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const list=[...tab.parentElement.querySelectorAll('.tab')],i=list.indexOf(tab),next=e.key==='Home'?0:e.key==='End'?list.length-1:(i+(e.key==='ArrowRight'?1:-1)+list.length)%list.length;list[next].click();document.querySelector('.tabs [aria-selected="true"]')?.focus();}
 });
 // Native disclosure controls keep keyboard and screen-reader behaviour intact.
 document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open){const content=[...e.target.children].filter(n=>n.tagName!=='SUMMARY');content.forEach(n=>animate(n,[{opacity:0},{opacity:1}],motion.enter))}},true);
 root.ShiftUI={motion,animate,capture,restore,snapshot,relocate,reveal,after,openDialog,announce};
})(window);
