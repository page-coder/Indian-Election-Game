'use strict';
/* ===== STATE ===== */
let S=null, ui={sel:'indc',icon:'star',ideo:[],diff:2,sec:'overview',bi:0};
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));$(id).classList.add('on');window.scrollTo(0,0)}
function rng(){let t=S.seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
const pick=a=>a[Math.floor(rng()*a.length)];
const fmtDate=d=>['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.m]+' '+d.y;

/* ===== SETUP ===== */
function renderSetup(){
 $('parties').innerHTML=PARTIES.map(p=>`<div class="pc ${ui.sel==p.id?'sel':''}" style="border-left-color:${p.color}" onclick="selP('${p.id}')">
 <button class="i" aria-label="Details" onclick="event.stopPropagation();info('${p.id}')">i</button>${ico(p.icon,p.color)}<h3 style="margin-top:8px">${p.name}</h3><small>${p.acr}</small></div>`).join('')+
 `<div class="pc ${ui.sel=='new'?'sel':''}" style="border-left-color:#888;border-style:dashed" onclick="selP('new')"><h3>Create a new party</h3><small>Original name, symbol and ideology</small></div>`;
 $('newp').style.display=ui.sel=='new'?'block':'none';
 $('np_icons').innerHTML=Object.keys(ICONS).map(k=>`<div class="pick ${ui.icon==k?'on':''}" onclick="ui.icon='${k}';renderSetup()">${ico(k,$('np_col').value)}</div>`).join('');
 $('np_ideo').innerHTML=IDEOS.map(i=>{const n=ui.ideo.indexOf(i);return `<span class="chip ${n>=0?'on':''}" onclick="togIdeo('${i}')">${n>=0?(n+1)+'. ':''}${i}</span>`}).join('');
 $('diffs').innerHTML=DIFFS.map((d,i)=>`<span class="chip ${ui.diff==i?'on':''}" onclick="ui.diff=${i};renderSetup()">${d.n}</span>`).join('');
 const p=curParty();
 $('sum').innerHTML=`<table><tr><td>Party</td><td>${p.name||'(unnamed)'} ${p.acr?'('+p.acr+')':''}</td></tr><tr><td>Year</td><td>${$('yr').value}</td></tr><tr><td>Difficulty</td><td>${DIFFS[ui.diff].n}</td></tr><tr><td>Ideology</td><td>${p.ideo.join(', ')||'—'}</td></tr></table>`;
 $('startBtn').disabled=ui.sel=='new'&&!validNew();
}
function validNew(){const y=+$('np_yr').value;return $('np_name').value.trim()&&$('np_acr').value.trim()&&ui.ideo.length>0&&y>=1951&&y<=2026}
function curParty(){
 if(ui.sel!='new')return PARTIES.find(p=>p.id==ui.sel);
 return{name:$('np_name').value.trim(),acr:$('np_acr').value.trim().toUpperCase(),color:$('np_col').value,icon:ui.icon,yr:+$('np_yr').value,ideo:ui.ideo,bg:'Player-founded party.',st:{members:200,mps:5,mlas:0,funds:60,support:9},isNew:true}}
function selP(id){ui.sel=id;renderSetup()}
function togIdeo(i){const n=ui.ideo.indexOf(i);if(n>=0)ui.ideo.splice(n,1);else if(ui.ideo.length<3)ui.ideo.push(i);renderSetup()}
function info(id){const p=PARTIES.find(x=>x.id==id);
 modal(`<div style="display:flex;gap:12px;align-items:center">${ico(p.icon,p.color)}<div><h2 style="margin:0">${p.name}</h2><small>${p.acr} · Fictional party</small></div></div>
 <p>${p.bg}</p><table><tr><td>Colour</td><td><span style="display:inline-block;width:14px;height:14px;background:${p.color}"></span> ${p.color}</td></tr><tr><td>Founded (fiction)</td><td>${p.yr}</td></tr><tr><td>Ideology</td><td>${p.ideo.join(', ')}</td></tr>
 <tr><td>Members</td><td>${p.st.members.toLocaleString()}</td></tr><tr><td>MPs / MLAs</td><td>${p.st.mps} / ${p.st.mlas}</td></tr><tr><td>Funds</td><td>₹${p.st.funds} lakh</td></tr><tr><td>Public support</td><td>${p.st.support}%</td></tr></table>
 <p><button class="btn alt" onclick="closeM()">Close</button></p>`)}
function modal(h){$('mbody').innerHTML=h;$('modal').classList.add('on')}
function closeM(){$('modal').classList.remove('on')}
$('modal').addEventListener('click',e=>{if(e.target.id=='modal')closeM()});
$('yr').oninput=()=>{$('yv').textContent=$('yr').value;renderSetup()};
['np_name','np_acr','np_yr','np_col'].forEach(i=>$(i).oninput=renderSetup);

