/* Pointer and keyboard reordering, with a lightweight arranging state and FLIP movement. */
(function(){
 let active=null;
 const timing=window.ShiftUI?.motion;const rules={hold:timing?.hold||350,settle:timing?.settle||250,animation:timing?.layout||300};
 let keyboardAt=-Infinity;
 function mount(grid,onOrder){
  if(!grid)return;
  grid.onkeydown=e=>{const h=e.target.closest('[data-drag]');if(!h||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(Date.now()-keyboardAt<rules.settle)return;keyboardAt=Date.now();const list=[...grid.children],card=h.closest('[data-card]'),i=list.indexOf(card),j=Math.max(list[0]?.dataset.card==='headline'?1:0,Math.min(list.length-1,i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)));if(i!==j){grid.insertBefore(card,j>i?list[j].nextSibling:list[j]);onOrder([...grid.children].map(n=>n.dataset.card));h.focus();window.ShiftUI?.announce(card.querySelector('h2').textContent+' moved to position '+(j+1))}};
  const begin=e=>{
   const handle=e.target.closest('[data-drag]');if(!handle||e.button!==0)return;e.preventDefault();if(active)active();
   const card=handle.closest('[data-card]'),original=[...grid.children].map(n=>n.dataset.card),r=card.getBoundingClientRect();
   const ghost=document.createElement('div');ghost.className='sc-drag-ghost';ghost.textContent=card.querySelector('h2').textContent;ghost.style.width=Math.min(r.width,280)+'px';document.body.append(ghost);
   grid.classList.add('arranging');card.classList.add('drag-origin');document.body.classList.add('sc-dragging');
   let lastX=e.clientX,lastY=e.clientY,frame,lastSwap=Date.now(),candidate=null,candidateAt=0,swapX=null,swapY=null;
   const place=(x,y)=>{ghost.style.transform=`translate(${x-70}px,${y-30}px)`};place(lastX,lastY);
   const move=e=>{lastX=e.clientX;lastY=e.clientY;place(lastX,lastY);const target=document.elementFromPoint(lastX,lastY)?.closest('[data-card]');if(!target||target===card||target.dataset.card==='headline'||target.parentElement!==grid){candidate=null;return}if(swapX!==null&&Math.hypot(lastX-swapX,lastY-swapY)<16)return;const now=Date.now();if(candidate!==target){candidate=target;candidateAt=now;return}if(now-candidateAt<rules.settle||now-lastSwap<rules.animation)return;lastSwap=now;swapX=lastX;swapY=lastY;candidate=null;const list=[...grid.children],before=new Map(list.map(n=>[n,n.getBoundingClientRect()]));const forward=list.indexOf(target)>list.indexOf(card);grid.insertBefore(card,forward?target.nextSibling:target);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)list.filter(n=>n!==card).forEach(n=>{const a=before.get(n),b=n.getBoundingClientRect();n.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`},{transform:'translate(0,0)'}],{duration:rules.animation,easing:'cubic-bezier(.2,0,0,1)'})})};
   const scroll=()=>{move({clientX:lastX,clientY:lastY});if(lastY>innerHeight-75)window.scrollBy(0,12);if(lastY<130)window.scrollBy(0,-12);frame=requestAnimationFrame(scroll)};frame=requestAnimationFrame(scroll);
   const finish=cancel=>{cancelAnimationFrame(frame);document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',cancelled);document.removeEventListener('keydown',key);if(cancel)original.forEach(id=>grid.append([...grid.children].find(n=>n.dataset.card===id)));const beforeEnd=new Map([...grid.children].map(n=>[n,n.getBoundingClientRect()]));grid.classList.remove('arranging');card.classList.remove('drag-origin');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)[...grid.children].forEach(n=>{const a=beforeEnd.get(n),b=n.getBoundingClientRect();if(Math.abs(a.x-b.x)>.5||Math.abs(a.y-b.y)>.5)n.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`},{transform:'translate(0,0)'}],{duration:rules.animation,easing:'cubic-bezier(.2,0,0,1)'})});document.body.classList.remove('sc-dragging');const r=card.getBoundingClientRect();ghost.style.transition=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'transform 300ms cubic-bezier(.2,0,0,1), opacity 300ms';ghost.style.transform=`translate(${r.left}px,${r.top}px)`;ghost.style.opacity='0';setTimeout(()=>ghost.remove(),300);onOrder([...grid.children].map(n=>n.dataset.card));handle.focus();window.ShiftUI?.announce(cancel?'Move cancelled':card.querySelector('h2').textContent+' moved to position '+([...grid.children].indexOf(card)+1));active=null};
   const up=()=>finish(false),cancelled=()=>finish(true),key=e=>{if(e.key==='Escape')finish(true)};active=cancelled;
   document.addEventListener('pointermove',move);document.addEventListener('pointerup',up,{once:true});document.addEventListener('pointercancel',cancelled,{once:true});document.addEventListener('keydown',key);
  };
  grid.onpointerdown=e=>{
   const handle=e.target.closest('[data-drag]');if(!handle||e.button!==0)return;
   e.preventDefault();active?.();
   let latest=e;handle.classList.add('is-holding');
   const cleanup=()=>{handle.classList.remove('is-holding');clearTimeout(timer);document.removeEventListener('pointermove',track);document.removeEventListener('pointerup',abort);document.removeEventListener('pointercancel',abort);document.removeEventListener('keydown',escape);window.removeEventListener('blur',abort);active=null};
   const track=event=>{latest=event};
   const abort=()=>cleanup();
   const escape=event=>{if(event.key==='Escape')abort()};
   const timer=setTimeout(()=>{cleanup();begin({target:e.target,button:0,clientX:latest.clientX,clientY:latest.clientY,preventDefault(){}})},rules.hold);
   active=abort;
   document.addEventListener('pointermove',track);document.addEventListener('pointerup',abort);document.addEventListener('pointercancel',abort);document.addEventListener('keydown',escape);window.addEventListener('blur',abort);
  };
 }
 window.ShiftCardGrid={rules,mount,cancel:()=>active?.()};
})();
