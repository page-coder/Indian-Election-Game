'use strict';
/* Election night: reveals the already-computed constituency results in batches with live seat counters and a majority line. */
function nightCounts(n){const ps=S.parties,c=ps.map(()=>0);S.cons.slice().sort((a,b)=>(a.id*7919)%543-(b.id*7919)%543).slice(0,n).forEach(x=>c[x.res.wi]++);return c}
function nightStart(){const el=document.createElement('div');el.className='modal on';el.id='night';document.body.appendChild(el);
 const rm=document.documentElement.hasAttribute('data-rm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);let n=rm?543:0,t=null;
 const draw=()=>{const c=nightCounts(n),done=n>=543;
  el.innerHTML=`<div class="nightbox"><h3>${S.last.y} Lok Sabha: counting</h3><p>${n} of 543 constituencies declared · turnout ${S.last.turn}%</p>${S.parties.map((p,i)=>`<div class="nrow"><b>${p.acr}</b><div class="ntrack"><div class="nfill" style="width:${c[i]/543*100}%;background:${p.color}"></div><div class="nmaj"></div></div><span class="nnum">${c[i]}</span></div>`).join('')}<p style="font-size:13px">Dashed line = majority (272). ${done?'Counting complete.':''}</p><button class="btn" onclick="${done?'nightClose()':'nightSkip()'}">${done?'Continue':'Skip to result'}</button></div>`};
 window.nightSkip=()=>{clearInterval(t);n=543;draw()};
 window.nightClose=()=>{clearInterval(t);el.remove()};
 draw();if(!rm)t=setInterval(()=>{n=Math.min(543,n+9);draw();if(n>=543)clearInterval(t)},120)}
const _runElection=runElection;
runElection=function(){_runElection();nightStart()};
