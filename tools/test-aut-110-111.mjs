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
import {loadExamBank as loadPreviousBank} from '../baseline-aut110-111/js/integrado/exam-profile-coverage.js';
import {generateGeneralSelection as generatePrevious,validateGeneralSelection as validatePrevious} from '../baseline-aut110-111/js/integrado/general-simulation-generator.js';
import {correctGeneralSimulation as correctPrevious} from '../baseline-aut110-111/js/integrado/general-simulation-results.js';
const BASE='9aa30dc0d27f67c6050e0a67b503b915bd3446ed',git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const paths=["disciplinas/inf/js/data/editorial/autorais-2e4/aut-110.js","disciplinas/inf/js/data/editorial/autorais-2e4/aut-111.js","docs/auditoria-pedagogica-2e4/entregas.json","disciplinas/inf/js/data/questions.js",".github/workflows/validar-fase-2e4-1-branch.yml","tools/test-aut-110-111.mjs","docs/auditoria-pedagogica-2e4/AUT-110-111-RELATORIO.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),paths.sort());
assert.equal(git('rev-parse',BASE+':tools/guard-fase-2e4.mjs'),git('rev-parse','HEAD:tools/guard-fase-2e4.mjs'));
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
for(const p of ['js/core','js/integrado','js/data/administracao','js/data/expansao-2f','js/data/editorial/adm-editorial.js','disciplinas/pt','index.html','backup-geral.html','jornada-geral.html','disciplinas/mat','disciplinas/inf/js/core','disciplinas/inf/js/data/informatica','disciplinas/inf/js/data/expansao-2f','disciplinas/inf/index.html','disciplinas/const','disciplinas/pt/index.html','disciplinas/pt/js/core','disciplinas/pt/js/data/portugues','disciplinas/pt/js/data/expansao-2f','docs/auditoria-pedagogica-2e4/plano.json','docs/ampliacao-dificeis-2f','tools/browser-backup-menu.mjs','tools/test-backup-geral.mjs','tools/guard-fase-3a.mjs','tools/test-aut-100-101.mjs','tools/test-aut-102-103.mjs','tools/test-aut-104-105.mjs','tools/test-aut-106-107.mjs','tools/test-aut-108-109.mjs'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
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
const report={phase:'3A.10-regressao-AUT110-111',assertions:checks,questions:5547,modules:141,subtopics:761,real:1163,authorial:4384,profiles:results,lockOrder:order,protectedPaths:8,officialGeneration:'blocked'};
fs.writeFileSync('docs/fase-3a/REGRESSAO-3A10-AUT110-111.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

const previous=await loadPreviousBank();
const ledger=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/entregas.json','utf8')),plan=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/plano.json','utf8')),lots=ledger.lotes.slice(109),frozen=plan.batches.slice(109,111);
eq(ledger.lotes.length,111);eq(lots.length,2);for(const [i,lot] of lots.entries()){eq(lot.lote,frozen[i].lote);eq(lot.disciplina,frozen[i].disciplina);eq(lot.registros.map(x=>x.id),frozen[i].ids);eq(lot.registros.length,frozen[i].questoes);eq(lot.registros.reduce((n,x)=>n+x.optionComments.length,0),frozen[i].alternativas);}
const oldLedger=JSON.parse(git('show',BASE+':docs/auditoria-pedagogica-2e4/entregas.json'));eq(ledger.lotes.slice(0,109),oldLedger.lotes);
eq([...bank.modules],[...previous.modules]);eq([...bank.questions.keys()],[...previous.questions.keys()]);
const authorized=new Map(lots.flatMap(lot=>lot.registros).map(r=>[r.id,r]));eq(authorized.size,23);eq(bank.editorialHistory.size,previous.editorialHistory.size+23);
for(const [id,records] of previous.editorialHistory){eq(bank.editorialHistory.get(id),records);assert.ok(!authorized.has(id));}
for(const [id,q] of bank.questions){const old=previous.questions.get(id),r=authorized.get(id);if(!r){assert.deepEqual(q,old,id);continue;}eq(q,{...old,optionComments:r.optionComments});eq(bank.editorialHistory.get(id),[old]);eq(inspectFeedback(q),[]);for(const [i,c] of q.optionComments.entries())assert.match(c,i===q.answer?/^Correta\./:/^Incorreta\./,id);}
const answers=[["Q-INF-25-005-02",0],["Q-INF-25-005-04",3],["Q-INF-21-001-04",3],["Q-INF-21-003-04",1],["Q-INF-21-004-02",3],["Q-INF-21-004-04",2],["Q-INF-21-005-04",1],["Q-INF-22-003-02",1],["Q-INF-22-003-04",0],["Q-INF-22-004-03",3],["Q-INF-22-004-04",1],["Q-INF-22-005-02",2],["Q-INF-23-004-02",0],["Q-INF-23-004-03",3],["Q-INF-23-004-04",3],["Q-INF-23-005-02",0],["Q-INF-16-001-04",0],["Q-INF-16-002-04",2],["Q-INF-16-004-04",3],["Q-INF-17-001-04",3],["Q-INF-17-004-04",0],["Q-INF-17-005-04",1],["Q-INF-12-005-03",0]];for(const [id,answer] of answers)eq(bank.questions.get(id).answer,answer);
for(const [i,l] of ledger.lotes.entries()){const f=plan.batches[i];eq(l.lote,f.lote);eq(l.disciplina,f.disciplina);eq(l.registros.map(r=>r.id).sort(),[...f.ids].sort());eq(l.registros.reduce((n,r)=>n+r.optionComments.length,0),f.alternativas);eq(l.registros.filter(r=>Object.hasOwn(r,'explanation')).length,f.fundamentos);}
eq(ledger.lotes.reduce((n,l)=>n+l.registros.length,0),1569);
console.log(JSON.stringify({phase:'AUT-110/111',questions:23,comments:92,foundations:0,reviewed:1569,pending:0,lots:111,assertions:checks}));
