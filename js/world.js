'use strict';
/* ===== START / BRIEFING ===== */
function mkPerson(pos,state){return{name:pick(FIRST)+' '+pick(LAST),age:38+Math.floor(rng()*30),exp:3+Math.floor(rng()*30),pos,state,loyalty:50+Math.floor(rng()*45),rep:40+Math.floor(rng()*50)}}
function startGame(){
 const yr=+$('yr').value, P=curParty(), D=DIFFS[ui.diff];
 S={seed:yr*31+ui.diff*7+P.name.length,year:yr,diff:ui.diff,party:{name:P.name,acr:P.acr,color:P.color,icon:P.icon,ideo:P.ideo,yr:Math.min(P.yr,yr)},
  player:$('pname').value.trim()||'Leader',date:{m:0,y:yr},
  members:P.st.members,mps:P.st.mps,mlas:P.st.mlas,funds:Math.round(P.st.funds*D.f),support:+(P.st.support*(D.f>1?1.1:D.f<1?.85:1)).toFixed(1),
  alliance:'None',govt:'Opposition',people:[],log:[],news:[]};
 S.people.push({name:S.player,age:45,exp:10,pos:'Party President (MP 1)',state:pick(STATES),loyalty:100,rep:60});
 for(let i=1;i<Math.min(P.st.mps,5);i++)S.people.push(mkPerson('MP '+(i+1),pick(STATES)));
 if(P.isNew)for(let i=S.people.length;i<5;i++)S.people.push(mkPerson('MP '+(i+1),pick(STATES)));
 initWorld();S.brief=makeBrief(S);S.log.push(`Game started in ${yr} as leader of ${S.party.name}.`);
 ui.bi=0;show('brief');renderBrief()}
function pmFor(y){let r=PMS[0];for(const p of PMS)if(y>=p[0])r=p;return r}
function nextElection(y){for(const e of LSY)if(e>=y)return e;let e=2024;while(e<y)e+=5;return e}
/* ===== WORLD (parties, states, AI) ===== */
const CATS=['Economy','Employment','Education','Healthcare','Agriculture','Infrastructure','Governance','Public services','Environment'];
// Modern (2024) Lok Sabha seats per state/UT. Reference data only, not year-specific.
const ST=[['Uttar Pradesh',80],['Maharashtra',48],['West Bengal',42],['Bihar',40],['Tamil Nadu',39],['Madhya Pradesh',29],['Karnataka',28],['Gujarat',26],['Rajasthan',25],['Andhra Pradesh',25],['Odisha',21],['Kerala',20],['Telangana',17],['Assam',14],['Jharkhand',14],['Punjab',13],['Chhattisgarh',11],['Haryana',10],['Delhi',7],['Jammu & Kashmir',5],['Uttarakhand',5],['Himachal Pradesh',4],['Arunachal Pradesh',2],['Goa',2],['Manipur',2],['Meghalaya',2],['Tripura',2],['Mizoram',1],['Nagaland',1],['Sikkim',1],['Chandigarh',1],['Andaman & Nicobar',1],['Dadra & Nagar Haveli and Daman & Diu',2],['Ladakh',1],['Lakshadweep',1],['Puducherry',1]];
const RIV={bjpx:'indc',indc:'bjpx'};
const BILLS=['Rural Roads Bill','Digital Services Bill','Teachers Recruitment Bill','Farm Storage Bill','Clean Energy Bill','Public Health Bill','Urban Transit Bill'];
const EVENTS=[
{t:'Monsoon fails in several states',o:[{l:'Announce farm relief (₹40 lakh)',f:-40,c:['Agriculture',6],s:.3},{l:'Only criticise the government',f:0,c:['Agriculture',-2],s:.1}]},
{t:'Fuel prices spike nationwide',o:[{l:'Lead protests (₹20 lakh)',f:-20,c:['Economy',-3],s:.4},{l:'Stay quiet',f:0,c:['Economy',-3],s:-.1}]},
{t:'Youth unemployment rally planned',o:[{l:'Join the rally (₹15 lakh)',f:-15,c:['Employment',4],s:.4},{l:'Release a jobs plan (₹5 lakh)',f:-5,c:['Employment',2],s:.2}]},
{t:'Industrialist offers a party donation',o:[{l:'Accept ₹60 lakh',f:60,c:['Governance',-4],s:-.3},{l:'Decline',f:0,c:['Governance',3],s:.3}]},
{t:'Hospital shortage reported in a district',o:[{l:'Demand an inquiry (₹10 lakh)',f:-10,c:['Healthcare',3],s:.3},{l:'Fund a health camp (₹30 lakh)',f:-30,c:['Healthcare',5],s:.2}]}];
const mp=()=>S.parties.find(p=>p.isP), pt=id=>S.parties.find(p=>p.id==id), cl=(v,a,b)=>Math.min(b,Math.max(a,v));
function log(t){S.log.push(fmtDate(S.date)+': '+t+' [Simulated]')}
function initWorld(){
 const base=ui.sel=='new'?null:ui.sel;
 S.parties=PARTIES.map(p=>({id:p.id,name:p.name,acr:p.acr,color:p.color,sup:p.st.support,seats:0,isP:p.id==base}));
 if(!base)S.parties.push({id:'player',name:S.party.name,acr:S.party.acr,color:S.party.color,sup:S.support,seats:0,isP:true});
 S.parties.push({id:'oth',name:'Regional & Independents',acr:'OTH',color:'#8a8a8a',sup:16,seats:0,isP:false});
 mp().sup=S.support;S.bias={};ST.forEach(s=>S.bias[s[0]]=S.parties.map(()=>.5+rng()*1.2));
 S.al=[];S.op={};CATS.forEach(c=>S.op[c]=45+Math.floor(rng()*20));S.bills=[];S.dec=[];S.speed=1;S.running=false;S.campN=0;S.candDone=false;
 S.nel=nextElection(S.date.y);S.last=null;S.budget=1000;S.cabinet=[];
 const r=run();applySeats(r);S.gov={real:true,pm:pmFor(S.year)[1],party:pmFor(S.year)[2]};S.govt='Opposition';S.inGov=false;S.pol='Policies: none yet'}
function applySeats(r){S.parties.forEach(p=>p.seats=r.seats[p.id]);S.by=r.by;S.mps=mp().seats}
function blocs(){const par={};S.parties.forEach(p=>par[p.id]=p.id);const f=x=>par[x]==x?x:(par[x]=f(par[x]));S.al.forEach(([a,b])=>par[f(a)]=f(b));
 const g={};S.parties.filter(p=>p.id!='oth').forEach(p=>{const r=f(p.id);(g[r]=g[r]||{ids:[],seats:0}).ids.push(p.id);g[r].seats+=p.seats});return Object.values(g).sort((a,b)=>b.seats-a.seats)}
// Government: largest alliance bloc; 60% of Regional & Independent seats assumed to give outside support. Majority = 272 of 543.
function formGov(){const t=blocs()[0],o=pt('oth').seats,eff=t.seats+Math.round(o*.6),lead=t.ids.map(pt).sort((a,b)=>b.seats-a.seats)[0];
 S.inGov=t.ids.includes(S.pid);S.gov={lead:lead.id,bloc:t.ids,seats:t.seats,eff,maj:eff>=272,pm:lead.isP?S.people[0].name:'Leader of '+lead.acr,real:false};
 S.govt=S.inGov?(lead.isP?'Leading the government':'Coalition partner'):'Opposition';
 S.cabinet=['Finance','Home','Defence','External Affairs','Education','Health'].map(m=>({m,n:S.inGov&&lead.isP&&S.people[1]?S.people[1+Math.floor(rng()*(S.people.length-1))].name:mkPerson('',pick(STATES)).name}));
 log(S.gov.pm+' is Prime Minister with '+t.seats+' bloc seats ('+(S.gov.maj?'majority with outside support':'minority government')+').')}
function runElection(){rollCandidates();const r=run();applySeats(r);const turn=+(S.cons.reduce((a,c)=>a+c.res.turn,0)/S.cons.length).toFixed(1);S.last={y:S.date.y,seats:r.seats,share:r.share,by:r.by,turn};
 S.nel=nextElection(S.date.y+1);S.campN=0;S.candDone=false;formGov();tl(S.date.y+' Lok Sabha election: '+S.mps+' seats for your party');if(S.inGov)tl('Your bloc enters government'+(S.gov.lead==S.pid?', with you as Prime Minister':''));S.running=false;
 modal(`<h3>${S.last.y} Lok Sabha election result</h3>${seatBar()}<p>Turnout ${turn}% · Your seats: <b>${S.mps}</b> · ${S.gov.pm} forms the government.</p><button class="btn" onclick="closeM();ui.sec='elections';renderHQ()">View full results</button>`)}
function tick(){ensure();
 S.date.m++;if(S.date.m>11){S.date.m=0;S.date.y++}
 const me=mp();S.parties.forEach(p=>{if(p.id=='oth')return;let d=(rng()-.5)*.5;if(!p.isP&&rng()<.3)d+=.25;if(S.gov&&S.gov.lead==p.id)d+=(avgOp()-50)/150;p.sup=+Math.max(1,p.sup+d).toFixed(2)});
 CATS.forEach(c=>S.op[c]=cl(S.op[c]+(rng()-.5)*1.2+(S.inGov&&S.gov.lead==S.pid?-.15:0),5,95));
 S.members=Math.round(S.members*(1+(me.sup-5)/1500));S.funds+=income()-expense();S.support=me.sup;
 if(S.funds<0)log('party funds are negative.');
 if(rng()<.05){const a=S.parties.filter(p=>!p.isP&&p.id!='oth');const x=pick(a),y=pick(a);if(x!=y&&RIV[x.id]!=y.id&&!S.al.some(e=>e.includes(x.id)&&e.includes(y.id))){S.al.push([x.id,y.id]);log(x.acr+' and '+y.acr+' announce an alliance.')}}
 S.al=S.al.filter(e=>{if(e.includes(S.pid)&&rng()<.03&&me.sup<pt(e.find(i=>i!=S.pid)).sup){log(pt(e.find(i=>i!=S.pid)).acr+' quits its alliance with you.');return false}return true});
 if(S.date.m%3==0){S.bills.push({t:pick(BILLS),res:null});S.bills=S.bills.slice(-3);log('new bill tabled in Parliament: '+S.bills[S.bills.length-1].t+'.')}
 if(S.date.m%4==1&&rng()<.7){S.dec.push(Math.floor(rng()*EVENTS.length));S.running=false;log('a decision needs your attention.')}
 if(S.date.y==S.nel&&S.date.m==3)runElection();
 econTick();projTick();peopleTick();autosave();renderHQ()}
setInterval(()=>{if(S&&S.running&&$('hq').classList.contains('on'))tick()},1000);
const avgOp=()=>CATS.reduce((a,c)=>a+S.op[c],0)/CATS.length;
function income(){return Math.round(S.members/25+mp().sup*4)}
function expense(){return Math.round((30+S.members/60+S.people.length*3)*DIFFS[S.diff].c)}
function setClock(v){if(v===0)S.running=false;else{if(S.dec.length){alert('Resolve the pending decision first.');return}S.running=true;S.speed=v;clock()}renderHQ()}
let tm=null;function clock(){}
/* speed: tick fires each second; speed repeats ticks */
setInterval(()=>{if(S&&S.running&&S.speed>1&&$('hq').classList.contains('on'))for(let i=1;i<S.speed&&S.running;i++)tick()},1000);

/* ===== BRIEFING (short) ===== */
function makeBrief(s){const y=s.year,pm=pmFor(y),ne=nextElection(y),top=blocs()[0];
 return[['Ruling government',pm[1]+' ('+pm[2]+')'],['Major opposition','Your party holds '+s.mps+' simulated Lok Sabha seats.'],
 ['Political situation',y==2026?'18th Lok Sabha (elected 2024); NDA government.':y<=1952?'First general election under the new Constitution.':'Government and election years follow the official record; seat counts are simulated.'],
 ['Upcoming election','Lok Sabha '+ne+(ne>2024?' (projected)':'')+' · 543 seats'],['Main challenge',y<1991?'Build an organisation in a state-led economy.':'Win public trust in a liberalised economy.']]}
function renderBrief(){const b=S.brief[ui.bi];$('bt').textContent=b[0];$('bb').innerHTML='<p style="font-size:22px;margin:.6em 0">'+b[1]+'</p><small>'+(ui.bi+1)+' / '+S.brief.length+'</small>'}
function briefNext(){if(++ui.bi>=S.brief.length)enterHQ();else renderBrief()}

