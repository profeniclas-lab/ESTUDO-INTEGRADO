import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {verifyShell3A} from './guard-fase-3a.mjs';
import {inspectFeedback} from './audit-pedagogical-2e.mjs';
import {loadExamBank,auditExamProfiles} from '../js/integrado/exam-profile-coverage.js';
import {isRealQuestion} from '../js/core/pedagogical-contract.js';
import {getGeneralProfiles,proposeAdaptation,buildGenerationPlan,generateGeneralSelection,validateGeneralSelection,readGeneralSelection,SELECTION_PREFIX} from '../js/integrado/general-simulation-generator.js';
import {createSession,advanceSession,createSessionRepository,SESSION_PREFIX} from '../js/integrado/general-simulation-session.js';
import {correctGeneralSimulation} from '../js/integrado/general-simulation-results.js';
import {PROGRESS_WRITE_LOCK,withProgressWriteLock} from '../js/integrado/progress-write-lock.js';
import {loadExamBank as loadPreviousBank} from '../baseline-aut102-103/js/integrado/exam-profile-coverage.js';
import {generateGeneralSelection as generatePrevious,validateGeneralSelection as validatePrevious} from '../baseline-aut102-103/js/integrado/general-simulation-generator.js';
import {correctGeneralSimulation as correctPrevious} from '../baseline-aut102-103/js/integrado/general-simulation-results.js';
const BASE='b3a4aa26b9eb6db5f8788f1cfb268c791d5c4cb4',git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const paths=["js/data/editorial/autorais-2e4/aut-102.js","js/data/editorial/autorais-2e4/aut-103.js","js/data/questions.js","docs/auditoria-pedagogica-2e4/entregas.json","tools/test-aut-102-103.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/auditoria-pedagogica-2e4/AUT-102-103-RELATORIO.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),paths.sort());
assert.equal(git('rev-parse',BASE+':tools/guard-fase-2e4.mjs'),git('rev-parse','HEAD:tools/guard-fase-2e4.mjs'));
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
for(const p of ['js/core','js/integrado','js/data/administracao','js/data/expansao-2f','js/data/editorial/adm-editorial.js','disciplinas/pt','index.html','backup-geral.html','jornada-geral.html','disciplinas/mat','disciplinas/inf','disciplinas/const','disciplinas/pt/index.html','disciplinas/pt/js/core','disciplinas/pt/js/data/portugues','disciplinas/pt/js/data/expansao-2f','docs/auditoria-pedagogica-2e4/plano.json','docs/ampliacao-dificeis-2f','tools/browser-backup-menu.mjs','tools/test-backup-geral.mjs','tools/guard-fase-3a.mjs','tools/test-aut-100-101.mjs'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
const roots=['js','disciplinas/pt/js','disciplinas/inf/js','disciplinas/const/js','disciplinas/mat/js'];
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const bank=await loadExamBank(),assetExists=p=>fs.existsSync(p)&&fs.statSync(p).isFile()&&fs.statSync(p).size>0;
eq(bank.questions.size,5547);eq(bank.modules.size,141);eq([...bank.questions.values()].filter(isRealQuestion).length,1163);
const topics=[...bank.modules.values()].flatMap(m=>m.subtopics.map(t=>t.id));eq(topics.length,761);eq(new Set(topics).size,761);
const coverage=await auditExamProfiles();eq(coverage.perfis.length,4);eq(coverage.perfis.reduce((n,p)=>n+p.total,0),195);
const results=[];
for(const p of getGeneralProfiles()){
 eq(buildGenerationPlan({profileId:p.id,mode:'fiel'}).code,'official-blocked');
 const b=buildGenerationPlan({...proposeAdaptation(p.id),durationMinutes:30});eq(b.ok,true);
 const now=Date.parse('2026-12-12T15:00:00Z'),g=await generateGeneralSelection(b.plan,{accepted:true,approvalKey:b.approvalKey},{bank,assetExists,now:new Date(now),seed:20261212});eq(g.ok,true);
 const sel=g.selection;let session=createSession(sel,now).session;let correct=0,wrong=0,blank=0;
 for(const [i,it] of sel.items.entries()){
  session=advanceSession(session,sel,{type:'move',cursor:i},now+i*1000).session;
  const q=bank.questions.get(it.questionId);
  if(i%3===2){blank++;continue;}
  const choice=i%3===0?q.answer:(q.answer+1)%q.options.length;if(i%3===0)correct++;else wrong++;
  session=advanceSession(session,sel,{type:'answer',id:it.questionId,choice},now+i*1000).session;
 }
 session=advanceSession(session,sel,{type:'finish',confirmed:true},now+60000).session;
 const c=await correctGeneralSimulation(sel,session,{bank,assetExists});eq(c.ok,true);eq(c.result.total.correct,correct);eq(c.result.total.wrong,wrong);eq(c.result.total.blank,blank);eq(c.result.total.rate,100*correct/sel.items.length);
 results.push({profile:p.id,official:p.totalObjetivas,adapted:sel.items.length,correct,wrong,blank});
}
const order=[],tails=new Map();
const locks={request(name,opts,fn){const task=(tails.get(name)??Promise.resolve()).then(fn);tails.set(name,task.catch(()=>{}));return task;}};
let release;const gate=new Promise(r=>release=r);
const one=withProgressWriteLock(async()=>{order.push('individual-start');await gate;order.push('individual-end');return {ok:true}},locks);
const two=locks.request(PROGRESS_WRITE_LOCK,{mode:'exclusive'},()=>{order.push('general');return {ok:true}});
const three=withProgressWriteLock(()=>{order.push('restore');return {ok:true}},locks);
await Promise.resolve();eq(order,['individual-start']);release();await Promise.all([one,two,three]);eq(order,['individual-start','individual-end','general','restore']);
let invoked=false;eq((await withProgressWriteLock(()=>{invoked=true},{})).ok,false);eq(invoked,false);
eq((await withProgressWriteLock(()=>{throw Error('quota')},locks)).ok,false);eq((await withProgressWriteLock(()=>({ok:true}),locks)).ok,true);
for(const root of roots){
 for(const p of ['app.js','core/backup-controls.js','core/google-drive-backup.js']){
  const s=fs.readFileSync(root+'/'+p,'utf8');
  assert.match(s,/import \{withProgressWriteLock\}/);
  assert.match(s,p==='app.js'?/await withProgressWriteLock\(\(\)=>saveState\(state\)\)/:/await withProgressWriteLock\(\(\)=>restoreProgressBackup\(prepared,true\)\)/);
 }
}
const report={phase:'3A.10-regressao-AUT102-103',assertions:checks,questions:5547,modules:141,subtopics:761,real:1163,authorial:4384,profiles:results,lockOrder:order,protectedPaths:8,officialGeneration:'blocked'};
fs.writeFileSync('docs/fase-3a/REGRESSAO-3A10-AUT102-103.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

const previous=await loadPreviousBank();
const ledger=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/entregas.json','utf8')),plan=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/plano.json','utf8')),lots=ledger.lotes.slice(101),frozen=plan.batches.slice(101,103);
eq(ledger.lotes.length,103);eq(lots.length,2);for(const [i,lot] of lots.entries()){eq(lot.lote,frozen[i].lote);eq(lot.disciplina,frozen[i].disciplina);eq(lot.registros.map(x=>x.id),frozen[i].ids);eq(lot.registros.length,frozen[i].questoes);eq(lot.registros.reduce((n,x)=>n+x.optionComments.length,0),frozen[i].alternativas);}
const oldLedger=JSON.parse(git('show',BASE+':docs/auditoria-pedagogica-2e4/entregas.json'));eq(ledger.lotes.slice(0,101),oldLedger.lotes);
eq(bank.modules.size,previous.modules.size);eq([...bank.modules], [...previous.modules]);eq([...bank.questions.keys()],[...previous.questions.keys()]);
const authorized=new Map(lots.flatMap(lot=>lot.registros).map(r=>[r.id,r]));eq(authorized.size,18);eq(bank.editorialHistory.size,1396);
for(const [id,records] of previous.editorialHistory){eq(bank.editorialHistory.get(id),records);assert.ok(!authorized.has(id));}
for(const [id,q] of bank.questions){
 const old=previous.questions.get(id),r=authorized.get(id);
 if(!r){assert.deepEqual(q,old,id);continue;}
 eq(Object.hasOwn(r,'explanation'),inspectFeedback(old).some(f=>f.campo==='explanation'));eq(q,{...old,optionComments:r.optionComments,...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})});
 eq(bank.editorialHistory.get(id),[old]);eq(inspectFeedback(q),[]);
 for(const [i,c] of q.optionComments.entries())assert.match(c,i===q.answer?/^Correta(?:\.| como resposta (?:ao EXCETO|ao NÃO|à associação INCORRETA|à classificação INCORRETA|à proposição INCORRETA)\.)/:/^Incorreta(?:\.| como resposta (?:ao EXCETO|ao NÃO|à associação INCORRETA|à classificação INCORRETA|à proposição INCORRETA)\.)/,id);
}

// Julgamentos independentes, índices de alternativas conferidos por cálculo algébrico e enumeração de valorações.
// Verificação numérica independente dos resultados.
for(const [actual,expected] of [[Math.sqrt(25),5],[-6+13/99,-581/99],[(Math.sqrt(3)**2)/2,1.5],[(-11/6-5/4)/2,-37/24],[Math.abs(-11/6+5/4),7/12],[-2/3+0.7,1/30],[-9-(-4),-5],[12-18+3,-3],[-35+48-27+19,5],[-12-(9-4),-17],[-12-9-4,-25],[-18/3,-6],[-18/-3,6],[-3*4,-12],[5*-2*-3*-1,-30],[(-2/3)*(-3)-(-3)**2,-7],[-24/(-2*-3),-4],[-24/-2*-3,-36],[-24/-2/3,4],[(-18*-4/3)/-6,-4],[30-18/3*2,18],[100-4*(3*2+9),40],[36/6*3,18],[36/(6*3),2],[5*(4*6+3),135],[5*(32-27),25],[2*(15-8)+3*(-4)+18/3*2,14],[2420/1.1**2,2000],[4000*1.05**2,4410],[1260/1.05+2205/1.05**2,3200],[2000*1.1*1.05,2310],[1.1*1.05-1,.155]])assert.ok(Math.abs(actual-expected)<1e-8);
// Checagens adicionais AUT-102/103: fluxos e coeficientes calculados independentemente.
for(const [actual,expected] of [[1000*1.1**2,1210],[1210*1.1,1331],[1000+350-120-280,950],[1800+1200-650-470,1880],[Math.min(1400-900,1400-900+350,1400-900+350-1100,1400-900+350-1100+600),-250],[900+500-240,1160],[900+500-240-660,500],[500-240-660+180,-220],[900+500-240-660+180,680],[500-450,50],[1200-(1000+500-450),150],[110/1.1+121/1.1**2,200],[165/1.1+165/1.1**2,286.3636363636363],[900+1452/1.1**2,2100],[1155/1.1+1155/1.1**2,2004.5454545454545],[(1500-600)*1.1**2,1089],[440/400-1,.1],[600/480-1,.25],[600/1.2-480,20],[600/1.3-480,-18.46153846153845],[Math.sqrt(1210/1000)-1,.1],[1150/1000-1,.15],[600+15*20,900],[2400-1500-20*30,300],[Math.floor((4000-350-1150)/32),78],[900+15*60,1800],[1800/60,30],[2100-1800,300],[360+18*40,600+12*40],[360+18*41-(600+12*41),6],[4*7+6,34],[12-17,-5],[2*.9,1.8],[1+1.25+1.25,3.5],[20/.25,80],[8+2-5,5],[-3+7,4],[3-2,1],[5-3,2],[7+1,8],[5-2-3,0],[-2+4+1,3],[3-1,2]])assert.ok(Math.abs(actual-expected)<1e-8);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
for(const x of [-3,-1,0,2,4,7]){const P=2*x*x-3*x+4,Q=-x*x+5*x-2;near(P+2*Q,7*x);near(2*P-Q,5*x*x-11*x+10);near(-3*(2*x-4)+x,-5*x+12);near(12*x*x-18*x,6*x*(2*x-3));near((2*x-3)**2,4*x*x-12*x+9);if(x!==4)near((x*x-16)/(x-4),x+4);if(x!==2&&x!==-2)near((x*x-5*x+6)/(x*x-4),(x-3)/(x+2));if(x>=3)near((4*(x+3)**2-25)/(2*(x+3)-5)-(4*x*x-25)/(2*x-5),6);for(const y of [-2,0,1.5,3]){near(4*x*(2*y-3)-6*(2*y-3)+5*(3-2*y),(2*y-3)*(4*x-11));near((x+y)**2+(x-y)**2,2*(x*x+y*y));near((x-y)**2-(x+y)**2,-4*x*y);}}
near(6*2*(5-2)*(3*2-2),144);near((12+5)**2-(12-2)**2,189);near(14**2-4*40+14**2-2*40,152);
const imp=(p,q)=>!p||q;const vals=[false,true];let compatible=0;const rows=[];
for(const p of vals)for(const q of vals){assert.equal(p&&!p,false);assert.equal(p||!p,true);assert.equal((p||q)&&!p&&!q,false);assert.equal(!(p||q),!p&&!q);if(imp(p,q)&&imp(p,!q))assert.equal(p,false);if((p||q)&&!(p&&q)&&q){assert.equal(p,false);compatible++;}for(const r of vals){assert.equal(!(r&&!p)&&q,imp(r,p)&&q);rows.push([p,q,r,imp(p&&q,r),p&&imp(q,r),imp(p,q&&r)]);}}
assert.equal(compatible,1);assert.equal(rows.length,8);assert.ok(rows.some(z=>z[3]!==z[4]));assert.ok(rows.some(z=>z[4]!==z[5]));assert.ok(rows.some(z=>z[3]!==z[5]));
// Verificações adicionais de potências, raízes, estatística e lógica inclusiva/exclusiva.
for(const [actual,expected] of [[3*2**5/2**3,12],[((-2)**5*(-2)**-2)/(-(2**2)),2],[8*2**5*4/2**4,64],[Math.sqrt((-7)**2),7],[Math.cbrt(-125)+Math.sqrt(81),4],[Math.sqrt(36*25),30],[Math.sqrt(49)+Math.sqrt(16),11],[Math.cbrt(-64),-4],[7.2*10**6,7200000],[5.1*10**-3,.0051],[1.5*10**5*4*10**2,6e7],[3.6e7/4+8.5e6,1.75e7],[6e4*3e-6,.18],[8e-2/2e5,4e-7],[9e6+4e5,9.4e6],[(3**2+Math.sqrt(64))/(2**2+1),17/5],[2**3*2**-1,4],[(-3)**2-3**2,0],[(Math.sqrt(144)+2**4)/7,4],[(Math.sqrt(9)+2**-1)**2,49/4],[Math.cbrt(64)+3**2,13],[(Math.sqrt(50)+Math.sqrt(8))/Math.sqrt(2)-3**-2,62/9],[1900*48*40000,3.648e9],[2100*52*40000,4.368e9],[12/40,.3],[(18-10)/40,.2],[(144-40)/160,.65],[(36-6)/.4+10,85]])assert.ok(Math.abs(actual-expected)<1e-8*Math.max(1,Math.abs(expected)));
for(const p of [false,true])for(const q of [false,true])for(const r of [false,true]){assert.equal(!p&&!q,!(p||q));assert.equal((p||q)&&!(p&&q)&&r,(p!==q)&&r);assert.equal((p||q)&&r,r&&(p||q));}
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const ownChecks=[[Math.max(10,15,20),20],[70/130>80/180,true],[75/165,5/11],[160+50-160*.75,90],[144/360*150,60],[72/360*500,100],[108/360*500,150],[180/360*500,250],[120/440,3/11],[600*.2,120],[600*(.30-.25),30],[36/720*360,18],[(92-80)/80,.15],[(250-200)/200,.25],[(225-250)/250,-.1],[(225-200)/200,.125],[(108-120)/120,-.1],[(108-100)/100,.08],[40+70-50,60],[15+85-60,40],[35+25,60],[180/240,.75],[112/140,.8],[Math.round(292/380*1000)/10,76.8],[64+52-96,20],[96-20,76],[Array.from({length:900},(_,i)=>i+1).find(n=>n%150===0&&Number.isInteger(Math.sqrt(n))),900],[Array.from({length:21},(_,i)=>i+5).filter(n=>360%n===0&&Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0).length===3).join(','),'9'],[lcm(lcm(12,18),30),180],[lcm(16,24),48],[Array.from({length:241},(_,t)=>t).filter(t=>t%24===0&&t>=12&&(t-12)%36===0).join(','),'48,120,192'],[Array.from({length:360},(_,i)=>i+1).find(n=>lcm(72,n)===360),5],[gcd(48,72),24],[gcd(16,24),8],[gcd(15,28),1],[gcd(40,60),20],[12*420/60,84],[gcd(60,84),12],[lcm(20,30),60],[gcd(84,126),42],[lcm(9,12),36],[gcd(72,90),18],[lcm(8,12)*gcd(8,12),96],[gcd(gcd(168,210),294),42],[(168/42+210/42+294/42)/8,2]];
for(const [a,b] of ownChecks)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
const checks068069=(()=>[[Math.floor(180/15)+Math.floor(180/20)-Math.floor(180/lcm(15,20)),18],[lcm(18,24),72],[gcd(126,168),42],[126/42+168/42,7],[(180-30)/5,30],[3*30+10,100],[180-58,122],[90-58,32],[(180-5)/7,25],[5*25-15,110],[180-45-65,70],[180/6,30],[3*30-10,80],[(36-4-14)/2,9],[9+13>14,true],[180-124,56],[(124+30)/2,77],[(124-30)/2,47],[Array.from({length:30},(_,i)=>i+1).filter(x=>x>5&&x<19&&19+x<33).length,8],[Math.sqrt(13**2-5**2),12],[Math.hypot(13-4,12)+2*.75,16.5],[15**2+20**2,25**2],[15+20+25,60],[Math.hypot(9,12),15],[14**2+12**2,340],[9+12+5,26],[2*(12+5),34],[12*5,60],[12+5,17],[4*18-2*9,54],[Math.hypot(9,9),9*Math.sqrt(2)],[12/18,2/3],[gcd(24,36),12],[14/21,2/3],[27/45,3/5],[16/40,2/5],[18/30,42/70],[3/5*10/9,2/3],[4.5/.75,6],[7/100,.07],[4/1000,.004],[(12750+8900+3085)/1000,24.735],[.09<.1,true],[2.04===2.4,false],[3125/1000,3.125],[7/9,.7777777777777778],[125/1000,1/8]])();
for(const [a,b] of checks068069)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
const checks070071=(()=>[[12/99,4/33],[45/1000,9/200],[45/99,5/11],[100*3/5,60],[90*(1-2/3),30],[200/4,50],[(90-90/3)/2,30],[31.5/7*12,54],[43.75/3.5*5.2,65],[28/4*6,42],[15/5*8,24],[8*6/12,4],[12*6*15/(10*9),12],[120/(3*4)*5*6,300],[960/(720/(6*3)*4),6],[12*75/100,9],[4*2.5*6*2.5,150],[2*50/100,1],[3*200/100,6],[5*10000/100,500],[900/6,150],[900/6*2,300],[240/(120/60+120/40),48],[35-8*375/100,5],[.035*1000,35],[3*125/100,3.75],[.018*1000+16500/1000+1250/100,47],[.032*1000,32],[.32*10,3.2],[3.2*10,32],[3200/1000,3.2],[Math.floor(2400/45),53],[2400%45,15],[2.5*1000,2500],[3500/1000,3.5],[30**3/1000,27],[30**3*2/3,18000],[18*1.1,19.8],[2400+350,2750],[.015*1000,15],[960+.04*1000,1000],[2*60+45,165],[1.25*60+38+1440/60,137],[180-137,43]])();
for(const [a,b] of checks070071)assert.ok(Math.abs(a-b)<1e-9);
const checks072073=(()=>[[2*60+45-2.45*60,18],[.5*100**2,5000],[2*10000,20000],[15*200/100*8*200/100,480],[200**2,40000],[2**2,4],[(24+.5*60)*7.5,405],[1.2*60,72],[(90+72)*2.5,405],[90*2.5,225],[72*2.5,180],[.075*320,24],[.4*100,40],[1.2*50,60],[.3*80,24],[(50-40)/40,.25],[60/240,.25],[75/250,.3],[90/.45,200],[280*1.15,322],[360/.8,450],[1+.25,1.25],[1-.15,.85],[1+.4,1.4],[200*1.2*.9,216],[1-.8**2,.36],[1.15*.85,.9775],[1.2*1.1,1.32],[500*1.1**2*.8,484],[30/150,.2],[30/120,.25],[30/150,.2],[30/200,.15],[(5-2)*180,540],[(4-2)*180,360],[(6-2)*180,720],[(8-2)*180,1080],[(9-2)*180,1260],[9*4,36],[9*12/2,54],[Math.hypot(9,12),15],[9+12+Math.hypot(9,12),36],[12*(40/2-12),96],[9*4,36],[(10+6)*5/2,40],[12*8/2,48],[(18+10)*6/2,84],[120/360*6**2,12],[10*8-12-18,50],[12+18-5,25],[(46-8)/2,19],[Array.from({length:8},(_,i)=>i).filter(x=>2<x&&x<6).join(','),'3,4,5'],[(30+26+32)/2,44],[44-26,18],[44-32,12],[44-30,14]])();
for(const [a,b] of checks072073)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
const checks074075=(()=>[[180*2/6,60],[240*3/6,120],[240*2/6,80],[240/6,40],[120*2,80*3],[80*3,40*6],[(34-7)/3,9],[(60+8)/4-5,12],[4*(12+5)-8,60],[4*12+5-8,45],[(16-7)*2+3,21],[Array.from({length:4},(_,i)=>i+2).filter(n=>n%2===0).join(','),'2,4'],[Array.from({length:14},(_,i)=>i+1).filter(x=>x>20-x&&x%3===0&&x>4&&x<15&&(20-x)%2===0).join(','),'12'],[(18+7)/5,5],[9+4,13],[3*(9-2)+4,2*9+7],[(38+8)/2+4,27],[(17-5)/2,6],[8/-2,-4],[6/3,2],[5-5,0],[4*3-2,10],[4*(-3)-2,-14],[41%6,5],[6*7,42],[(90+180-90+360)%360,180],[(90+180)%360,270],[(2*(90+180))%360,180],[5-3,2],[-2+6,4]])();
for(const [a,b] of checks074075)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
const logic074075=(()=>{const B=[false,true],imp=(a,b)=>!a||b,all3=B.flatMap(a=>B.flatMap(b=>B.map(c=>[a,b,c]))),all2=B.flatMap(a=>B.map(b=>[a,b]));const chain=all3.filter(([p,q,r])=>imp(p,q)&&imp(q,r)),access=all3.filter(([v,b,p])=>imp(v&&!b,p)),contr=all3.filter(([a,b,c])=>imp(a,b)&&imp(b,c)&&imp(c,false));const set=all3.filter(([a,b,c])=>imp(a,b)&&!(b&&c)),exclusive=all2.filter(([a,b])=>a!==b),speakers=all2.filter(([a,b])=>a===!b&&b===!a);return [[chain.every(([p,q,r])=>imp(p,r)),true],[chain.some(([p,q,r])=>r&&!p),true],[access.every(([v,b,p])=>!(v&&!b)||p),true],[access.some(([v,b,p])=>v&&b&&!p),true],[access.some(([v,b,p])=>p&&!v),true],[contr.length,1],[contr[0].join(','),'false,false,false'],[all2.filter(([a,b])=>a||b).length,3],[all2.filter(([a,b])=>a!==b).length,2],[all2.filter(([a,b])=>!a&&!b).length,1],[all3.some(([a,b,c])=>a&&b&&!a&&c),false],[all3.some(([a,b,c])=>!(a&&b)&&!(!a&&c)),true],[set.every(([a,b,c])=>!(a&&c)),true],[set.some(([a,b,c])=>!a),true],[exclusive.every(([a,b])=>imp(a,!b)&&imp(!b,a)),true],[exclusive.some(([a,b])=>!a&&!b),false],[speakers.length,2]]})();
for(const [a,b] of logic074075)eq(a,b);
const checks076077=(()=>{const a=(i,j)=>3*i-2*j;const moves=[[1+1,2],[3,3-1],[2-1,1]];let x=8;x=x>=8?x-3:2*x;const first=x;x=x%2?x+4:x/2;const solve=(a,b,c,d,e,f)=>[(e*d-b*f)/(a*d-b*c),(a*f-e*c)/(a*d-b*c)];return [[2*2+3,7],[moves.map(z=>z.join(",")).join(";"),"2,2;3,2;1,1"],[a(2,3)+a(3,2)+a(4,1),15],[first,5],[x,9],[2*100*.02*3,2*(100*.02*3)],[100*.02*6,2*(100*.02*3)],[720/(.02*9),4000],[5000*.03*(12/2),900],[2000*(1-.03*2),1880],[5000*(1-.02*3)-40,4660],[300+4*250-1200,100],[1800*(1+.02*6),2016],[2420/1.1**2,2000],[1200*1.05**3,1389.15],[5000*(1.02**3-1),306.04],[1.05**2-1,.1025],[1.01**2-1,.0201],[1.02**2-1,.0404],[1.1**2-1,.21],[2000*1.05**2,2205],[2662/1.1**3,2000],[6+4,10],[3*6+2*4,26],[solve(1,1,8,2,5,22).join(","),"2,3"],[2*3+1,7],[3*6,18],[solve(2,1,1,-1,15,3).join(","),"6,3"],[solve(3,2,1,1,18,7).join(","),"4,3"],[1*2-1*2,0],[4*2,8],[4*2===10,false],[solve(1,1,1,-1,4,2).join(","),"3,1"],[4**2-16,0],[(-4)**2-16,0],[0*(0+4),0],[(-4)*(-4+4),0],[Math.sqrt(49),7],[(-6)**2-4*9,0],[(-5)**2-4*6,1],[4**2-4*4,0],[(4+Math.sqrt(36))/2,5],[(4-Math.sqrt(36))/2,-1],[5**2-4*5-5,0],[(-1)**2-4*(-1)-5,0]]})();
for(const [a,b] of checks076077)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
const checks078079=(()=>{const pairs=[false,true].flatMap(p=>[false,true].map(q=>[p,q]));const imp=(p,q)=>!p||q;return [[(-3)**2-4*2*(-2),25],[(3+5)/4,2],[(3-5)/4,-.5],[(3+5)/2*2,8],[(-5)**2-4*2*(-3),49],[(5+7)/4,3],[(5-7)/4,-.5],[4+11*5,59],[6+7*4,34],[10*(1+19)/2,100],[2*3**4,162],[(-2)*(-3),6],[(-2)*(-3)**2,-18],[(-2)*(-3)**3,54],[64*.5**3,8],[5*(2**5-1),155],[pairs.map(([p,q])=>Number(p!==q)).join(""),"0110"],[pairs.map(([p,q])=>Number(p||q)).join(""),"0111"],[pairs.map(([p,q])=>Number(!(p||q))).join(""),"1000"],[pairs.map(([p,q])=>Number(imp(p,q))).join(""),"1101"],[pairs.map(([p,q])=>Number(imp(p,q)&&imp(q,p))).join(""),"1001"],[pairs.every(([p,q])=>(p===q)===(imp(p,q)&&imp(q,p))),true],[pairs.every(([p,q])=>imp(p,q)||imp(q,p)),true],[30*6,180],[30*12,360],[90*6,540],[(10/2)**2*8,200],[2**2*6,24],[2**2*6/3,8],[4/3*3**3,36],[2*(5*4+5*3+4*3),94],[94-5*4,74],[5*4*3,60],[2*3*4+3**2,33],[2*1*.5*1000,1000],[50*12,600],[1000-600,400],[120-3*(8+4)+2*9,102],[Math.abs(-4-3),7],[-Math.abs(2-8),-6],[5-(-3+1),7],[-8+Math.abs(-5)-Math.abs(3-9)+4,-5],[(12-4)/2,4],[3*(12-2),30],[12-(3+2),7],[3*12,36],[95-40,55],[84/7,12],[9/12,3/4],[3*28/7,12],[6*15===10*8,false],[28/4*7,49],[96/4,24],[210/24,8.75],[.75*60,45]]})();
for(const [a,b] of checks078079)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
const checks080081=(()=>{const pairs=[false,true].flatMap(p=>[false,true].map(q=>[p,q]));const imp=(p,q)=>!p||q,truth=f=>pairs.map(([p,q])=>Number(f(p,q))).join("");const A=[1,2,3,5],B=[2,4,5];const perms=a=>a.length===0?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));const nums=[1,2,3,4,5];return [[4*9,6*6],[5*8===10*16,false],[1/2,.5],[8*15/12,10],[(6*2+9*3)/(2+3),7.8],[2+3,5],[5*12-(8+9+10+13),20],[[2,4,4,6,10][2],4],[[2,4,4,6,10].filter(x=>x===4).length,2],[(2+4+4+6+10)/5,5.2],[30-12,18],[(8+10+12)/3,10],[(2+10+18)/3,10],[12-8,4],[18-2,16],[-3<0,true],[-3*3+9,0],[-3*(-1)+9,12],[(10-4)/2*5+4,19],[6/2,3],[(27-17)/(6-2),2.5],[17-2*2.5+10*2.5,37],[21-3*3,12],[5+4*5,25],[90-4*10,50],[25+11,36],[25+11+13,49],[32+2,34],[truth(p=>p&&!p),"0000"],[truth(p=>p||!p),"1111"],[truth((p,q)=>p===q),"1001"],[truth((p,q)=>(p||q)&&!p),"0100"],[imp(false,false),true],[false!==false,false],[truth((p,q)=>!(p===q)),"0110"],[truth((p,q)=>p&&(p||q)),"0011"],[["notebook","impressora"].every(x=>["notebook","impressora","scanner"].includes(x)),true],[["notebook","impressora","scanner"].every(x=>["notebook","impressora"].includes(x)),false],[A.filter(x=>B.includes(x)).join(","),"2,5"],[[...new Set([...A,...B])].sort((a,b)=>a-b).join(","),"1,2,3,4,5"],[A.filter(x=>!B.includes(x)).join(","),"1,3"],[2*3*2,12],[perms(nums).map(p=>p.slice(0,3).join("")).filter(s=>Number(s[0])%2===0).filter((s,i,a)=>a.indexOf(s)===i).length,24],[3/(3+7),.3],[pairs.every(([p,q])=>!(imp(p,q)&&p)||q),true],[perms(["P","M","J","R"]).filter(p=>p.indexOf("P")<p.indexOf("M")&&p.indexOf("M")<p.indexOf("J")&&p.indexOf("J")<p.indexOf("R")).map(p=>p.join("")).join(","),"PMJR"]]})();
for(const [a,b] of checks080081)if(typeof a==='number')assert.ok(Math.abs(a-b)<1e-9);else eq(a,b);
// Julgamentos editoriais independentes: objeto, prazo, canal, escopo normativo, tipos, gêneros e funções.
const judgments=[["Q-F25-L09-LISTA2-017",2],["Q-F25-L09-LISTA2-047",2],["Q-F25-L06-UFSC-043",2],["Q-DA-22-001-04",1],["Q-DA-22-004-04",2],["Q-DA-23-002-04",1],["Q-DA-23-005-04",3],["Q-DA-26-003-02",1],["Q-DA-26-003-04",1],["Q-DA-27-003-02",0],["Q-DA-27-003-04",1],["Q-F25-L06-IFRN-022",3],["Q-F25-L06-IFRN-027",3],["Q-F25-L09-LISTA2-023",3],["Q-AP-14-002-02",2],["Q-F25-L06-IFPI-042",0],["Q-DA-24-003-04",3],["Q-DA-25-004-04",1]];
eq(judgments.map(([id])=>id),[...authorized.keys()]);eq(lots.flatMap(l=>l.registros).filter(r=>Object.hasOwn(r,'explanation')).length,0);
for(const [id,answer] of judgments){const q=bank.questions.get(id);eq(q.answer,answer);eq(q.options[answer],previous.questions.get(id).options[answer]);eq(q.explanation,previous.questions.get(id).explanation);}
const {makeBackup:oldBackup}=await import('../baseline-aut102-103/js/integrado/general-backup.js');
const {readBackup,FIXED_KEYS}=await import('../js/integrado/general-backup.js');
let backupsVerified=0;
let tested=0;const oldSaved=[],formatBlocked=[];
for(const [id,q] of [...[...authorized.keys()].map(id=>[id,previous.questions.get(id)]),...[...previous.editorialHistory].flatMap(([id,entries])=>entries.map(q=>[id,q]))]){
 const p=getGeneralProfiles().find(p=>p.alternativas===q.options.length&&q.type!=='ce'&&p.questoes.some(x=>x.modulo===q.moduleId&&x.aderencia!=='lacuna'));
 if(!p)continue;
 const slot=p.questoes.find(x=>x.modulo===q.moduleId&&x.aderencia!=='lacuna');
 const b=buildGenerationPlan({...proposeAdaptation(p.id),numbers:[slot.numero],origin:'autoral',durationMinutes:20});
 eq(b.ok,true);
 const oldBank={modules:previous.modules,questions:new Map([[id,q]])},auth={accepted:true,approvalKey:b.approvalKey};
 const now=Date.parse('2026-12-12T15:00:00Z'),g=await generatePrevious(b.plan,auth,{bank:oldBank,assetExists,seed:1,now:new Date(now)});
 if(q.type==='vf'){
  eq(g.code,'insufficient');eq(g.rejected.structure,1);
  const current=await generateGeneralSelection(b.plan,auth,{bank:{...bank,questions:new Map([[id,bank.questions.get(id)]])},assetExists,seed:1,now:new Date(now)});
  eq(current.code,'insufficient');eq(current.rejected.structure,1);
  formatBlocked.push(id);continue;
 }
 assert.equal(g.ok,true,id+': '+JSON.stringify(g));const sel=g.selection;
 if(authorized.has(id))eq((await validatePrevious(sel,{bank:{...bank,editorialHistory:previous.editorialHistory},assetExists})).code,'bank-changed');
 else eq((await validatePrevious(sel,{bank:previous,assetExists})).ok,true);
 eq((await validateGeneralSelection(sel,{bank,assetExists})).ok,true);
 eq((await validateGeneralSelection(sel,{bank:{...bank,editorialHistory:new Map()},assetExists})).code,'bank-changed');
 for(const altered of [{...bank.questions.get(id),answer:(q.answer+1)%q.options.length},{...bank.questions.get(id),stem:q.stem+' alterado'},{...bank.questions.get(id),options:[...q.options].reverse()}]){
  const bad={...bank,questions:new Map(bank.questions)};bad.questions.set(id,altered);
  eq((await validateGeneralSelection(sel,{bank:bad,assetExists})).code,'bank-changed');
 }
 let session=createSession(sel,now).session;session=advanceSession(session,sel,{type:'answer',id,choice:q.answer},now+1000).session;
 if(authorized.has(id)){
  const entries=[...FIXED_KEYS.map(k=>[k,null]),[SELECTION_PREFIX+sel.id,JSON.stringify(sel)],[SESSION_PREFIX+sel.id,JSON.stringify(session)]].sort((a,b)=>a[0].localeCompare(b[0]));
  const backup=await oldBackup(entries,new Date(now+1000),{bank:oldBank,assetExists});
  eq((await readBackup(backup.raw,{bank,assetExists})).raw,backup.raw);backupsVerified++;
 }
 const openSession=session,openMap=new Map([[SELECTION_PREFIX+sel.id,JSON.stringify(sel)],[SESSION_PREFIX+sel.id,JSON.stringify(openSession)]]),openRaw=[...openMap];
 const openRepo=createSessionRepository({storage:{getItem:k=>openMap.get(k)??null,setItem(){assert.fail('read open session should not write')}},bank,assetExists,clock:()=>now+1500,lock:(_,fn)=>fn()});const restored=await openRepo.load(sel.id);eq(restored.ok,true);eq(restored.session,openSession);eq(restored.selection,sel);eq([...openMap],openRaw);
 session=advanceSession(session,sel,{type:'finish',confirmed:true},now+2000).session;
 const oldResult=await correctPrevious(sel,session,{bank:oldBank,assetExists}),newResult=await correctGeneralSimulation(sel,session,{bank,assetExists});eq(oldResult.ok,true);eq(newResult,oldResult);
 const map=new Map([[SELECTION_PREFIX+sel.id,JSON.stringify(sel)],[SESSION_PREFIX+sel.id,JSON.stringify(session)],['estudoIntegrado.v1.state','preservado']]),snapshot=[...map];
 const storage={getItem:k=>map.get(k)??null,setItem(){assert.fail('read should not write')}};
 const loaded=await readGeneralSelection(storage,sel.id,{bank,assetExists});eq(loaded.selection,sel);
 const repo=createSessionRepository({storage,bank,assetExists,clock:()=>now+3000,lock:(_,fn)=>fn()});
 const resumed=await repo.load(sel.id);eq(resumed.ok,true);eq(resumed.selection,sel);eq(resumed.session,session);eq([...map],snapshot);
 const fresh=await generateGeneralSelection(b.plan,auth,{bank:{...bank,questions:new Map([[id,bank.questions.get(id)]])},assetExists,seed:1,now:new Date(now)});
 eq(fresh.ok,true);assert.notEqual(fresh.selection.items[0].contentDigest,sel.items[0].contentDigest);eq((await validateGeneralSelection(fresh.selection,{bank,assetExists})).ok,true);
 tested++;oldSaved.push(id);
}
assert.ok(tested>=1,'Nenhum simulado histórico real elegível testado');
// Os perfis documentais não cobrem todos os módulos/formatos. Não inventar cobertura
// no catálogo de produção: executar o mesmo motor em cópias temporárias com
// catálogo explicitamente sintético, apenas para testar compatibilidade de sessões.
const documentaryUncovered=[...authorized.keys()].filter(id=>{const q=previous.questions.get(id);return !getGeneralProfiles().some(p=>p.alternativas===q.options.length&&q.type!=='ce'&&p.questoes.some(x=>x.modulo===q.moduleId&&x.aderencia!=='lacuna'));});
const syntheticTested=[],syntheticBlocked=[];
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'aut102-103-'));
try{
 const catalogTemplate=getGeneralProfiles().find(p=>p.alternativas===4);
 assert.ok(catalogTemplate);
 const syntheticId=q=>'TESTE-SINTETICO-'+q.moduleId+'-'+(q.type==='ce'||q.type==='vf'?4:q.options.length);
 const profiles=[...new Map([...authorized.keys()].map(id=>{const q=previous.questions.get(id);return [syntheticId(q),{id:syntheticId(q),version:1,tempo:20,totalObjetivas:1,alternativas:q.type==='ce'||q.type==='vf'?4:q.options.length,redacao:null,blocos:[{nome:'Teste isolado',quantidade:1}],questoes:[{numero:1,bloco:0,modulo:q.moduleId,tema:'Fixture de compatibilidade editorial',aderencia:'tematica'}]}]})).values()];
 const catalog={version:'TESTE-SINTETICO',baseBanco:BASE,perfis:profiles};
 const dirs={old:path.join(temp,'old'),current:path.join(temp,'current')};
 for(const [kind,dir] of Object.entries(dirs)){
  fs.mkdirSync(dir);fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}');
  const src=kind==='old'?'baseline-aut102-103':'.';
  for(const p of ['js','disciplinas'])fs.cpSync(path.join(src,p),path.join(dir,p),{recursive:true});
  fs.writeFileSync(path.join(dir,'js/integrado/exam-profiles.js'),'export const EXAM_PROFILE_CATALOG='+JSON.stringify(catalog)+';');
 }
 const imp=(kind,file)=>import(pathToFileURL(path.join(dirs[kind],'js/integrado',file)).href);
 const [o,n,ss,oc,nc]=await Promise.all([imp('old','general-simulation-generator.js'),imp('current','general-simulation-generator.js'),imp('current','general-simulation-session.js'),imp('old','general-simulation-results.js'),imp('current','general-simulation-results.js')]);
 for(const id of authorized.keys()){
  const q=previous.questions.get(id),b=o.buildGenerationPlan({...o.proposeAdaptation(syntheticId(q)),origin:'autoral',durationMinutes:20});
  eq(b.ok,true);
  const auth={accepted:true,approvalKey:b.approvalKey},now=Date.parse('2026-12-12T15:00:00Z');
  const oldBank={modules:previous.modules,questions:new Map([[id,q]])},newBank={...bank,questions:new Map([[id,bank.questions.get(id)]])};
  const g=await o.generateGeneralSelection(b.plan,auth,{bank:oldBank,assetExists,seed:1,now:new Date(now)});
  if(['vf','ce'].includes(q.type)){
   eq(g.code,'insufficient');eq(g.rejected.structure,1);
   const rejected=await n.generateGeneralSelection(b.plan,auth,{bank:newBank,assetExists,seed:1,now:new Date(now)});
   eq(rejected.code,'insufficient');eq(rejected.rejected.structure,1);syntheticBlocked.push(id);continue;
  }
  assert.equal(g.ok,true,id+': '+JSON.stringify(g));const sel=g.selection;
  eq((await n.validateGeneralSelection(sel,{bank:newBank,assetExists})).ok,true);
  eq((await n.validateGeneralSelection(sel,{bank:{...newBank,editorialHistory:new Map()},assetExists})).code,'bank-changed');
  for(const altered of [{...bank.questions.get(id),answer:(q.answer+1)%q.options.length},{...bank.questions.get(id),stem:q.stem+' alterado'},{...bank.questions.get(id),options:[...q.options].reverse()}]){
   eq((await n.validateGeneralSelection(sel,{bank:{...newBank,questions:new Map([[id,altered]])},assetExists})).code,'bank-changed');
  }
  let session=ss.createSession(sel,now).session;session=ss.advanceSession(session,sel,{type:'answer',id,choice:q.answer},now+1000).session;
  const raw=new Map([[n.SELECTION_PREFIX+sel.id,JSON.stringify(sel)],[ss.SESSION_PREFIX+sel.id,JSON.stringify(session)],['estudoIntegrado.v1.state','preservado']]),before=[...raw];
  const storage={getItem:k=>raw.get(k)??null,setItem(){assert.fail('read should not write')}};
  const restored=await ss.createSessionRepository({storage,bank:newBank,assetExists,clock:()=>now+1500,lock:(_,fn)=>fn()}).load(sel.id);
  eq(restored.ok,true);eq(restored.session,session);eq([...raw],before);
  session=ss.advanceSession(session,sel,{type:'finish',confirmed:true},now+2000).session;
  const oldResult=await oc.correctGeneralSimulation(sel,session,{bank:oldBank,assetExists}),newResult=await nc.correctGeneralSimulation(sel,session,{bank:newBank,assetExists});
  eq(oldResult.ok,true);eq(newResult,oldResult);
  const fresh=await n.generateGeneralSelection(b.plan,auth,{bank:newBank,assetExists,seed:1,now:new Date(now)});
  eq(fresh.ok,true);assert.notEqual(fresh.selection.items[0].contentDigest,sel.items[0].contentDigest);
  eq((await n.validateGeneralSelection(fresh.selection,{bank:newBank,assetExists})).ok,true);syntheticTested.push(id);
 }
 eq(syntheticTested.length+syntheticBlocked.length,authorized.size);
 assert.ok(syntheticTested.length>0);
}finally{fs.rmSync(temp,{recursive:true,force:true});}
assert.ok(oldSaved.some(id=>authorized.has(id))||syntheticTested.length>0,'Nenhuma seleção dos novos lotes testada');assert.ok(oldSaved.some(id=>previous.editorialHistory.has(id)),'Nenhuma seleção histórica AUT-005 testada');
const final={fase:'AUT-102/103',assertions:checks,questionsReviewed:18,alternatives:72,foundations:0,backupsVerified,judgments,oldSelectionsTested:oldSaved,documentaryUncovered,syntheticTested,syntheticBlocked,formatBlocked,total:5547,modules:141,topics:761,previousRecords:'preserved',newQuestions:0};
fs.writeFileSync('docs/auditoria-pedagogica-2e4/AUT-102-103-VALIDACAO.json',JSON.stringify(final,null,2)+'\n');console.log(JSON.stringify(final,null,2));

// Encerramento do plano congelado de Português/Redação Oficial.
const ptPlan=plan.batches.filter(b=>b.disciplina==='pt');
const ptLots=ledger.lotes.filter(l=>ptPlan.some(b=>b.lote===l.lote));
assert.equal(ptLots.length,23);
assert.deepEqual(ptLots.flatMap(l=>l.registros.map(r=>r.id??r.questionId)),ptPlan.flatMap(b=>b.ids));
assert.equal(ptPlan.reduce((n,b)=>n+b.questoes,0),315);
assert.equal(ptPlan.reduce((n,b)=>n+b.alternativas,0),1201);
assert.equal(ptPlan.reduce((n,b)=>n+b.fundamentos,0),57);
console.log('Encerramento do escopo congelado de Português/Redação: 315 questões');

// Encerramento do plano congelado de Administração.
const admPlan=plan.batches.filter(b=>b.disciplina==='adm');
const admLots=ledger.lotes.filter(l=>admPlan.some(b=>b.lote===l.lote));
assert.equal(admLots.length,13);
assert.deepEqual(admLots.flatMap(l=>l.registros.map(r=>r.id??r.questionId)),admPlan.flatMap(b=>b.ids));
assert.equal(admLots.flatMap(l=>l.registros).reduce((n,r)=>n+(r.optionComments?.length??0),0),817);
assert.equal(admLots.flatMap(l=>l.registros).filter(r=>Object.hasOwn(r,'explanation')).length,15);
console.log('Encerramento do escopo congelado de Administração: 177 questões');
