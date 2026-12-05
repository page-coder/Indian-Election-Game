'use strict';
/* ===== DATA (kept separate from UI) ===== */
const ICONS={star:'M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z',wheel:'M12 3a9 9 0 100 18 9 9 0 000-18zm0 3a6 6 0 110 12 6 6 0 010-12zm-1 1v4l-3 2 1 1 3-2 3 2 1-1-3-2V7z',tri:'M12 3l10 18H2z',sq:'M4 4h16v16H4zM8 8v8h8V8z'};
const ico=(k,c)=>`<div class="logo" style="background:${c}"><svg viewBox="0 0 24 24"><path d="${ICONS[k]}" fill-rule="evenodd"/></svg></div>`;
const IDEOS=['Nationalism','Socialism','Secularism','Liberalism','Conservatism','Social Democracy','Regionalism','Environmentalism','Agrarianism','Economic Nationalism','Federalism','Progressivism'];
const DIFFS=[{n:'Very Easy',f:1.6,c:.6},{n:'Easy',f:1.3,c:.8},{n:'Normal',f:1,c:1},{n:'Hard',f:.75,c:1.25},{n:'Very Hard',f:.5,c:1.6}]; // f=funds/support factor, c=cost/competition factor
const PARTIES=[
{id:'bjpx',name:'Bharatiya Jan Pragati',acr:'BJPX',color:'#c9601b',icon:'star',yr:1980,ideo:['Nationalism','Conservatism'],bg:'Fictional cadre-based party built around national identity and a strong centre.',st:{members:9000,mps:6,mlas:20,funds:900,support:14}},
{id:'indc',name:'Indian National Democratic Congress',acr:'INDC',color:'#2a6f4f',icon:'wheel',yr:1952,ideo:['Secularism','Social Democracy'],bg:'Fictional broad-tent party with a long organisational history and national reach.',st:{members:12000,mps:8,mlas:25,funds:800,support:15}},
{id:'ajm',name:'Aam Jan Morcha',acr:'AJM',color:'#1f6fa8',icon:'tri',yr:2012,ideo:['Progressivism','Federalism'],bg:'Fictional reform movement turned party, strongest in urban areas.',st:{members:5000,mps:3,mlas:12,funds:300,support:8}},
{id:'lsd',name:'Lok Shakti Dal',acr:'LSD',color:'#8a3a6b',icon:'sq',yr:1969,ideo:['Regionalism','Agrarianism'],bg:'Fictional regional party rooted in rural and farming communities.',st:{members:4000,mps:4,mlas:15,funds:250,support:6}}];
// Verified: Prime Ministers of India (by year of taking office). Fictional parties above are NOT these.
const PMS=[[1947,'Jawaharlal Nehru','Indian National Congress'],[1964,'Gulzarilal Nanda (acting) / Lal Bahadur Shastri','Indian National Congress'],[1966,'Indira Gandhi','Indian National Congress'],[1977,'Morarji Desai','Janata Party'],[1979,'Charan Singh','Janata Party (Secular)'],[1980,'Indira Gandhi','Indian National Congress (I)'],[1984,'Rajiv Gandhi','Indian National Congress'],[1989,'V. P. Singh','National Front (Janata Dal)'],[1990,'Chandra Shekhar','Samajwadi Janata Party'],[1991,'P. V. Narasimha Rao','Indian National Congress'],[1996,'A. B. Vajpayee (13 days), then H. D. Deve Gowda','BJP, then United Front'],[1997,'I. K. Gujral','United Front'],[1998,'A. B. Vajpayee','BJP-led NDA'],[2004,'Manmohan Singh','Congress-led UPA'],[2014,'Narendra Modi','BJP-led NDA']];
// Verified Lok Sabha general election years
const LSY=[1951,1957,1962,1967,1971,1977,1980,1984,1989,1991,1996,1998,1999,2004,2009,2014,2019,2024];
const FIRST=['Aarav','Meera','Kiran','Rohan','Sunita','Vikram','Anjali','Imran','Harpreet','Lakshmi','Devendra','Farida','Suresh','Nandini','Arjun','Pooja'];
const LAST=['Patel','Nair','Sharma','Reddy','Khan','Singh','Das','Iyer','Verma','Gill','Joshi','Mehta','Rao','Banerjee'];
const STATES=['Gujarat','Maharashtra','Uttar Pradesh','Tamil Nadu','Kerala','West Bengal','Rajasthan','Bihar','Karnataka','Punjab','Odisha','Assam'];

