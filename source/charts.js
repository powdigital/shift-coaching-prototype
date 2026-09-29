(function(){
  'use strict';
  const configs=new Map(),sizes=new WeakMap();let seq=0;let observer;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const time=d=>typeof d==='number'?d:Date.parse(d+'T00:00:00Z');
  const dateLabel=d=>new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
  function line(config){const id='fc-chart-'+(++seq);configs.set(id,config);return `<div class="chart" id="${id}" data-chart="${id}" role="group" aria-roledescription="interactive chart" tabindex="0" aria-label="${esc(config.label)}. Use left and right arrow keys to inspect readings; Escape to dismiss."></div>`;}
  function draw(el,c){
    const w=Math.max(290,Math.round(el.clientWidth||600)),h=c.height||215;
    const left=c.compact?10:48,right=c.rightAxis?54:c.compact?10:18,top=c.compact?8:24,bottom=c.compact?10:32,iw=w-left-right,ih=h-top-bottom;
    const all=c.series.flatMap(s=>s.points).filter(p=>p.value!==null&&Number.isFinite(p.value));
    if(!all.length){el.innerHTML='<div class="empty-state">No chart data for this period</div>';return;}
    const minx=c.start?time(c.start):Math.min(...all.map(p=>time(p.date))),maxx=c.end?time(c.end):Math.max(...all.map(p=>time(p.date)));
    const miny=c.min??Math.min(...all.map(p=>p.value)),maxy=c.max??Math.max(...all.map(p=>p.value));
    const x=d=>left+(time(d)-minx)/(maxx-minx||1)*iw,y=v=>top+ih-(v-miny)/(maxy-miny||1)*ih;
    const sy=(s,v)=>s.axis==='right'&&c.rightAxis?top+ih-(v-c.rightAxis.min)/(c.rightAxis.max-c.rightAxis.min||1)*ih:y(v);
    let html=`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="clip-${el.id}"><rect x="${left}" y="${top}" width="${iw}" height="${ih}"/></clipPath></defs>`;
    if(c.band)html+=`<rect x="${left}" y="${y(c.band[1])}" width="${iw}" height="${y(c.band[0])-y(c.band[1])}" fill="${c.bandColor||'#eef8f3'}"/>`;
    for(const v of c.compact?[]:c.yTicks||Array.from({length:4},(_,i)=>miny+(maxy-miny)*i/3)){
      const yy=y(v);
      html+=`<line x1="${left}" x2="${w-right}" y1="${yy}" y2="${yy}" stroke="#e8edf4"/><text x="${left-9}" y="${yy+4}" text-anchor="end" fill="${c.rightAxis?'#3474ed':'#718096'}" font-size="11">${esc(c.decimals?v.toFixed(c.decimals):Math.round(v))}</text>`;
    }
    if(c.rightAxis)for(let i=0;i<4;i++){const a=c.rightAxis,v=a.min+(a.max-a.min)*i/3;html+=`<text x="${w-right+8}" y="${sy({axis:'right'},v)+4}" fill="#c76a16" font-size="11">${esc(v.toLocaleString('en-GB',{maximumFractionDigits:1}))}</text>`;}
    const nt=c.compact?0:w>600?5:4;
    for(let i=0;i<nt;i++){const value=minx+(maxx-minx)*i/(nt-1);html+=`<text x="${x(value)}" y="${h-8}" text-anchor="${i===0?'start':i===nt-1?'end':'middle'}" fill="#718096" font-size="11">${esc(dateLabel(value))}</text>`;}
    if(c.axisLabel)html+=`<text x="${left}" y="12" fill="#718096" font-size="11">${esc(c.axisLabel)}</text>`;
    if(c.target!==undefined){html+=`<line x1="${left}" x2="${w-right}" y1="${y(c.target)}" y2="${y(c.target)}" stroke="#139679" stroke-dasharray="5 4"/><text x="${w-right}" y="${Math.max(12,y(c.target)-7)}" text-anchor="end" fill="#147958" font-size="11">${c.compact?'':esc(c.targetLabel||'Target '+c.target)}</text>`;}
    if(c.reference){const yy=y(c.reference.value);html+=`<line x1="${left}" x2="${w-right}" y1="${yy}" y2="${yy}" stroke="#738298" stroke-dasharray="3 4"/><text x="${left+5}" y="${yy+(c.reference.below?14:-7)}" fill="#526179" font-size="11">${esc(c.reference.label)}</text>`;}
    for(const m of c.markers||[]){if(time(m.date)<minx||time(m.date)>maxx)continue;html+=`<line x1="${x(m.date)}" x2="${x(m.date)}" y1="${top}" y2="${top+ih}" stroke="#ccd9ef" stroke-dasharray="4 4"/><text x="${Math.min(w-right,Math.max(left+25,x(m.date)+5))}" y="${top+12}" fill="#6b7a91" font-size="10">${esc(m.label||'')}</text>`;}
    html+='<g clip-path="url(#clip-'+el.id+')">';
    for(const s of c.series){
      let path='',open=false;
      for(const p of s.points){if(p.value===null||time(p.date)<minx||time(p.date)>maxx){open=false;continue;}path+=(open?' L ':' M ')+x(p.date).toFixed(2)+' '+sy(s,p.value).toFixed(2);open=true;}
      html+=`<path d="${path}" fill="none" stroke="${s.color||'#2459df'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${s.dashed?'stroke-dasharray="5 4"':''}/>`;
      if(s.dots)for(const p of s.points.filter(p=>p.value!==null&&time(p.date)>=minx&&time(p.date)<=maxx))html+=`<circle cx="${x(p.date)}" cy="${sy(s,p.value)}" r="3.2" fill="${s.color||'#2459df'}" stroke="#fff" stroke-width="1.4"/>`;
    }
    html+='</g>';
    html+=`<line data-guide x1="0" x2="0" y1="${top}" y2="${top+ih}" stroke="#8ba1c1" stroke-dasharray="3 3" visibility="hidden"/><g data-points></g><rect data-hover x="${left}" y="${top}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="chart-tooltip" role="status" aria-live="polite" hidden></div>`;
    el.innerHTML=html;
    const hit=el.querySelector('[data-hover]'),tip=el.querySelector('.chart-tooltip'),guide=el.querySelector('[data-guide]'),dots=el.querySelector('[data-points]');
    const visible=c.series.map(s=>({s,points:s.points.filter(p=>Number.isFinite(p.value)&&time(p.date)>=minx&&time(p.date)<=maxx)}));
    const dates=[...new Set(visible.flatMap(v=>v.points.map(p=>time(p.date))))].sort((a,b)=>a-b);
    let selected=-1,shownDate=null;
    const hide=()=>{tip.hidden=true;guide.setAttribute('visibility','hidden');dots.innerHTML='';};
    const showDate=(date,pointerY)=>{
      if(shownDate===date&&!tip.hidden)return;
      shownDate=date;
      selected=dates.indexOf(date);
      // Only compare readings from the selected date, never distant series endpoints.
      const readings=visible.flatMap(({s,points})=>points.filter(p=>time(p.date)===date).map(p=>({s,p})));
      if(!readings.length){hide();return;}
      tip.innerHTML=`<strong>${esc(dateLabel(date))}</strong>`+readings.map(({s,p})=>`<span><i style="background:${s.color||'#2459df'}"></i>${c.series.length>1?esc(s.tooltipLabel||s.label)+': ':''}<b>${p.provenance?.startsWith('printed')?'':'≈'}${esc(p.value.toLocaleString('en-GB',{maximumFractionDigits:2}))}</b>${s.unit?' '+esc(s.unit):''}</span>`).join('');
      tip.hidden=false;
      const rect=el.querySelector('svg').getBoundingClientRect(),scale=rect.width/w;
      const anchorX=x(date)*scale,anchorY=Math.min(...readings.map(({s,p})=>sy(s,p.value)))*scale;
      const width=tip.offsetWidth,height=tip.offsetHeight;
      let tx=Math.max(0,Math.min(el.clientWidth-width,anchorX-width/2));
      // Float above the selected values, including above the plot when necessary.
      let ty=Math.min(anchorY,pointerY??anchorY)-height-16;
      const sticky=document.querySelector('.header')?.getBoundingClientRect().bottom||0;
      if(rect.top+ty<sticky+8){
        // Near the sticky header, use the lower side with a clear gap from the line.
        ty=Math.max(...readings.map(({s,p})=>sy(s,p.value)))*scale+18;
      }
      tip.style.left=tx+'px';tip.style.top=ty+'px';
      guide.setAttribute('x1',x(date));guide.setAttribute('x2',x(date));guide.setAttribute('visibility','visible');
      dots.innerHTML=readings.map(({s,p})=>`<circle cx="${x(date)}" cy="${sy(s,p.value)}" r="4" fill="${s.color||'#2459df'}" stroke="#fff" stroke-width="2"/>`).join('');
    };
    const show=e=>{
      const rect=el.querySelector('svg').getBoundingClientRect(),px=(e.clientX-rect.left)*w/rect.width;
      const value=minx+(Math.max(left,Math.min(w-right,px))-left)/iw*(maxx-minx);
      const nearest=dates.reduce((a,b)=>Math.abs(a-value)<=Math.abs(b-value)?a:b);
      showDate(nearest,e.clientY-rect.top);
    };
    hit.addEventListener('pointermove',show);hit.addEventListener('pointerdown',show);
    el.onpointerleave=hide;
    el.onblur=hide;
    el.onkeydown=e=>{if(e.key==='Escape'){hide();return;}if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();selected=e.key==='Home'?0:e.key==='End'?dates.length-1:Math.max(0,Math.min(dates.length-1,selected+(e.key==='ArrowRight'?1:-1)));showDate(dates[selected]);};

  }
  function mount(){
    const drawIfChanged=el=>{const c=configs.get(el.id),width=el.clientWidth;if(!c||width<=0||sizes.get(el)===width)return;sizes.set(el,width);draw(el,c)};
    if(!observer&&typeof ResizeObserver!=='undefined')observer=new ResizeObserver(entries=>entries.forEach(({target})=>drawIfChanged(target)));
    document.querySelectorAll('[data-chart]').forEach(el=>{drawIfChanged(el);observer?.observe(el)});
  }
  function reset(){configs.clear();if(observer)observer.disconnect();}
  window.FormCoachCharts={line,mount,reset};
})();
