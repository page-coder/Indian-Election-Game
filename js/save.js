'use strict';
/* ===== SAVE / LOAD (localStorage, 3 slots + autosave) ===== */
const KEY=n=>'ieg_slot_'+n;
function slotsHTML(){let h='<table>';for(const n of ['auto',1,2,3]){let v=null;try{v=JSON.parse(localStorage.getItem(KEY(n)))}catch(e){}
 h+=`<tr><td>${n=='auto'?'Autosave':'Slot '+n}</td><td>${v?v.party.acr+' · '+fmtDate(v.date)+' · '+v.player:'Empty'}</td><td>${n!='auto'&&S?`<button class="btn" onclick="save(${n})">Save</button>`:''} ${v?`<button class="btn alt" onclick="load('${n}')">Load</button>`:''}</td></tr>`}
 return h+'</table>'}
function store(n){try{localStorage.setItem(KEY(n),JSON.stringify(S));return true}catch(e){return false}}
function save(n){alert(store(n)?'Game saved to slot '+n+'.':'Save failed: browser storage unavailable.');renderHQ()}
function autosave(){if(localStorage.getItem('ieg_auto_off')!=='1')store('auto')}
function load(n){try{const v=JSON.parse(localStorage.getItem(KEY(n)));if(!v||!v.party)throw 0;S=v;S.running=false;closeM();enterHQ()}catch(e){alert('Could not load this save.')}}
function openSave(){modal('<h3>Save / Load</h3>'+slotsHTML()+'<p><button class="btn alt" onclick="closeM()">Close</button></p>')}
function openSettings(){const off=localStorage.getItem('ieg_auto_off')==='1';
 modal(`<h3>Settings</h3><label><input type="checkbox" ${off?'':'checked'} onchange="localStorage.setItem('ieg_auto_off',this.checked?'0':'1')"> Autosave each month</label><label><input type="checkbox" ${localStorage.getItem('ieg_rm')==='1'?'checked':''} onchange="localStorage.setItem('ieg_rm',this.checked?'1':'0');document.documentElement.toggleAttribute('data-rm',this.checked)"> Reduce motion</label><p style="font-size:13px;color:var(--mut)">Saves are stored in this browser only.</p><button class="btn alt" onclick="closeM()">Close</button>`)}

