'use strict';
/* ===== CONSTITUENCY ENGINE (first-past-the-post) =====
   Per-state seat counts are modern (2024) reference values. Constituency names, electors and local leanings
   are SYNTHETIC (generated), not the real Election Commission constituencies. */
function genCons(){S.cons=[];ST.forEach(([n,k])=>{for(let i=0;i<k;i++)S.cons.push({id:S.cons.length,st:n,name:n+' '+(i+1)+' (sim.)',el:Math.round(1.1e6+rng()*1.1e6),urb:+rng().toFixed(2),tb:rng()*.12,
 lean:S.parties.map((p,j)=>S.bias[n][j]*(.6+rng()*.8)),q:S.parties.map(()=>.85+rng()*.3),res:null})})}
function rollCandidates(){if(!S.cons)genCons();S.cons.forEach(c=>c.q=S.parties.map(()=>.85+rng()*.3))}
function groups(){const par={};S.parties.forEach(p=>par[p.id]=p.id);const f=x=>par[x]==x?x:(par[x]=f(par[x]));S.al.forEach(([a,b])=>par[f(a)]=f(b));
 const g={};S.parties.forEach((p,i)=>{(g[f(p.id)]=g[f(p.id)]||[]).push(i)});return Object.values(g)}
// Each constituency: party score = national support x local lean x candidate quality. Allies share seats: the strongest
// member fields the candidate and receives 80% of its partners' score. Highest score wins; votes = electors x turnout x share.
function run(){if(!S.cons)genCons();const ps=S.parties,G=groups(),seats={},votes={},by={};let tot=0;
 ps.forEach(p=>{seats[p.id]=0;votes[p.id]=0});ST.forEach(([n])=>by[n]={v:ps.map(()=>0),seats:ps.map(()=>0)});
 S.cons.forEach(c=>{const cand=G.map(g=>{const sc=g.map(i=>({i,s:ps[i].sup*c.lean[i]*c.q[i]*(ps[i].isP&&S.candDone?1.05:1)})).sort((a,b)=>b.s-a.s);
   return{i:sc[0].i,s:sc[0].s+.8*sc.slice(1).reduce((a,x)=>a+x.s,0)}}).sort((a,b)=>b.s-a.s);
  const sum=cand.reduce((a,x)=>a+x.s,0),turn=cl(.55+.1*c.urb+c.tb,.4,.8),cast=c.el*turn,w=cand[0],m=w.s-(cand[1]?cand[1].s:0);
  cand.forEach(x=>{const v=cast*x.s/sum;votes[ps[x.i].id]+=v;by[c.st].v[x.i]+=v});tot+=cast;seats[ps[w.i].id]++;by[c.st].seats[w.i]++;
  c.res={win:ps[w.i].acr,wi:w.i,margin:+(m/sum*100).toFixed(1),turn:+(turn*100).toFixed(1)}});
 const share={};ps.forEach(p=>share[p.id]=+(votes[p.id]/tot*100).toFixed(1));
 Object.keys(by).forEach(n=>{const t=by[n].v.reduce((a,b)=>a+b,0)||1;by[n].sh=by[n].v.map(v=>v/t)});return{seats,share,by}}
const _mapView=VIEWS.map;
VIEWS.map=function(){let h=_mapView();if(ui.state&&S.cons){const r=S.cons.filter(c=>c.st==ui.state&&c.res).sort((a,b)=>a.res.margin-b.res.margin).slice(0,8);
 h+=`<div class="sec"><h3>Closest contests in ${ui.state}</h3><table><tr><th>Constituency</th><th>Leader</th><th>Margin</th><th>Turnout</th></tr>${r.map(c=>`<tr><td>${c.name}</td><td>${c.res.win}</td><td>${c.res.margin}%</td><td>${c.res.turn}%</td></tr>`).join('')}</table><p class="note">Constituencies are generated placeholders, not the real Election Commission list.</p></div>`}return h};
