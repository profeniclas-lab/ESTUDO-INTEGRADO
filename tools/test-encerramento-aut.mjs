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
import {loadExamBank as loadPreviousBank} from '../baseline-aut-final/js/integrado/exam-profile-coverage.js';
import {generateGeneralSelection as generatePrevious,validateGeneralSelection as validatePrevious} from '../baseline-aut-final/js/integrado/general-simulation-generator.js';
import {correctGeneralSimulation as correctPrevious} from '../baseline-aut-final/js/integrado/general-simulation-results.js';
const BASE='5bc4a1aac4b92913fe0f7e2a30729beb3b571273',git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const paths=["disciplinas/pt/js/data/editorial/autorais-2e4/encerramento.js","disciplinas/pt/js/data/questions.js","disciplinas/inf/js/data/editorial/autorais-2e4/encerramento.js","disciplinas/inf/js/data/questions.js","docs/auditoria-pedagogica-2e4/CORRECOES-ENCERRAMENTO.json","js/integrado/general-simulation-generator.js","tools/guard-fase-3a.mjs","tools/test-fase-2e4-encerramento.mjs","tools/test-fase-2f-encerramento.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","tools/test-encerramento-aut.mjs","docs/auditoria-pedagogica-2e4/RELATORIO-GERAL-ENCERRAMENTO.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),paths.sort());
assert.equal(git('rev-parse',BASE+':tools/guard-fase-2e4.mjs'),git('rev-parse','HEAD:tools/guard-fase-2e4.mjs'));
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
for(const p of ['js/core','js/data/administracao','js/data/expansao-2f','js/data/editorial/adm-editorial.js','index.html','backup-geral.html','jornada-geral.html','disciplinas/mat','disciplinas/inf/js/core','disciplinas/inf/js/data/informatica','disciplinas/inf/js/data/expansao-2f','disciplinas/inf/index.html','disciplinas/const','disciplinas/pt/index.html','disciplinas/pt/js/core','disciplinas/pt/js/data/portugues','disciplinas/pt/js/data/expansao-2f','docs/auditoria-pedagogica-2e4/plano.json','docs/ampliacao-dificeis-2f','tools/browser-backup-menu.mjs','tools/test-backup-geral.mjs','tools/test-aut-100-101.mjs','tools/test-aut-102-103.mjs','tools/test-aut-104-105.mjs','tools/test-aut-106-107.mjs','tools/test-aut-108-109.mjs','tools/test-aut-110-111.mjs'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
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
const report={phase:'3A.10-regressao-AUT-FINAL',assertions:checks,questions:5547,modules:141,subtopics:761,real:1163,authorial:4384,profiles:results,lockOrder:order,protectedPaths:8,officialGeneration:'blocked'};
fs.writeFileSync('docs/fase-3a/REGRESSAO-3A10-AUT-FINAL.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));


import {RESIDUAL_RECORDS as ptCorrections} from '../disciplinas/pt/js/data/editorial/autorais-2e4/encerramento.js';
import {RESIDUAL_RECORDS as infCorrections,isResidualCompatible} from '../disciplinas/inf/js/data/editorial/autorais-2e4/encerramento.js';
const previous=await loadPreviousBank();
const doc='docs/auditoria-pedagogica-2e4',read=f=>JSON.parse(fs.readFileSync(doc+'/'+f,'utf8'));
const ledger=read('entregas.json'),plan=read('plano.json'),manifest=read('CORRECOES-ENCERRAMENTO.json');
eq(manifest.base,BASE);eq(ledger,JSON.parse(git('show',BASE+':'+doc+'/entregas.json')));eq(plan,JSON.parse(git('show',BASE+':'+doc+'/plano.json')));
eq(ledger.lotes.length,111);eq(plan.batches.length,111);
const corrections=new Map([...ptCorrections,...infCorrections].map(r=>[r.id,r]));eq(corrections.size,7);
const manifestMap=new Map(manifest.correcoes.map(r=>[r.id,r]));eq(manifestMap.size,7);
const accepted=new Map(),byDiscipline={},byModule={},byPriority={},byLot=[],warnings=[],normalize=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const increment=(o,k,q,c,g)=>{const x=o[k]??={questoes:0,comentarios:0,fundamentos:0};x.questoes+=q;x.comentarios+=c;x.fundamentos+=g;};
let count=0,comments=0,foundations=0;
for(const [i,l] of ledger.lotes.entries()){
 const f=plan.batches[i];eq(l.lote,f.lote);eq(l.disciplina,f.disciplina);eq(l.registros.map(r=>r.id).sort(),[...f.ids].sort());
 let lc=0,lf=0;
 for(const r of l.registros){assert.ok(!accepted.has(r.id),r.id);accepted.set(r.id,r);const q=bank.questions.get(r.id);assert.ok(q&&!isRealQuestion(q),r.id);eq(q.optionComments,r.optionComments);eq(q.optionComments.length,q.options.length);eq(inspectFeedback(q),[]);const c=r.optionComments.length,g=Number(Object.hasOwn(r,'explanation'));count++;comments+=c;foundations+=g;lc+=c;lf+=g;increment(byDiscipline,l.disciplina,1,c,g);increment(byModule,q.moduleId,1,c,g);increment(byPriority,f.prioridade,1,c,g);
  const labels=q.optionComments.map(s=>/^correta\b/i.test(s.trim())?1:/^incorreta\b/i.test(s.trim())?0:null);
  if(labels.every(v=>v!==null)&&labels.some((v,j)=>v!==Number(j===q.answer)))warnings.push({id:q.id,kind:'rotulo-gabarito-requer-revisao'});
  if(new Set(q.options.map(normalize)).size!==q.options.length)warnings.push({id:q.id,kind:'alternativas-normalizadas-repetidas'});
 }
 eq(lc,f.alternativas);eq(lf,f.fundamentos);byLot.push({lote:l.lote,disciplina:l.disciplina,prioridade:f.prioridade,questoes:l.registros.length,comentarios:lc,fundamentos:lf});
}
eq([count,comments,foundations],[1569,5984,189]);eq([...bank.modules],[...previous.modules]);eq([...bank.questions.keys()],[...previous.questions.keys()]);
let historyCount=0,previousHistoryCount=0,changed=0;
for(const [id,q] of bank.questions){const old=previous.questions.get(id),r=corrections.get(id),prior=previous.editorialHistory.get(id)??[],now=bank.editorialHistory.get(id)??[];historyCount+=now.length;previousHistoryCount+=prior.length;
 if(!r){eq(q,old);eq(now,prior);continue;}
 const m=manifestMap.get(id);assert.ok(accepted.has(id));eq(r.expected,old);eq(m.answer,old.answer);eq(r.answer,q.answer);eq(Object.keys(m.changes).sort(),Object.keys(r.patch).sort());for(const [field,c] of Object.entries(m.changes)){assert.ok(['explanation','stem','options','trap'].includes(field));eq(c.before,old[field]);eq(c.after,r.patch[field]);}eq(q,{...old,...r.patch});eq(now,[...prior,old]);eq(q.options.length,old.options.length);eq(q.answer,old.answer);eq(inspectFeedback(q),[]);changed++;
}
eq(changed,7);eq(historyCount,previousHistoryCount+7);eq(bank.editorialHistory.size,previous.editorialHistory.size);
// Old saved selections: generate a genuine one-slot test selection on the old bank
// if a matching profile supports the option count; verify integrity and score on current bank.
const historicalTests=[],skipped=[];
for(const r of corrections.values()){
 const old=previous.questions.get(r.id),q=bank.questions.get(r.id);
 if(r.disciplina==='inf'){eq(isResidualCompatible(old,q),true);eq(isResidualCompatible({...old,answer:(old.answer+1)%old.options.length},q),false);eq(isResidualCompatible({...old,stem:old.stem+' adulterado'},q),false);eq(isResidualCompatible(old,{...q,stem:q.stem+' adulterado'}),false);}
 const p=getGeneralProfiles().find(p=>p.alternativas===old.options.length&&p.questoes.some(s=>s.modulo===old.moduleId&&s.aderencia!=='lacuna'));
 if(!p){skipped.push({id:r.id,reason:'sem vaga compatível nos perfis cadastrados'});continue;}
 const slot=p.questoes.find(s=>s.modulo===old.moduleId&&s.aderencia!=='lacuna');
 const b=buildGenerationPlan({...proposeAdaptation(p.id),numbers:[slot.numero],origin:'autoral',durationMinutes:30});eq(b.ok,true);
 const now=Date.parse('2026-12-12T15:00:00Z'),g=await generatePrevious(b.plan,{accepted:true,approvalKey:b.approvalKey},{bank:{...previous,questions:new Map([[r.id,old]])},assetExists,now:new Date(now),seed:17});eq(g.ok,true);
 eq(g.selection.items[0].questionId,r.id);eq((await validatePrevious(g.selection,{bank:previous,assetExists})).ok,true);eq((await validateGeneralSelection(g.selection,{bank,assetExists})).ok,true);
 const altered={...bank,questions:new Map(bank.questions)};altered.questions.set(r.id,{...q,answer:(q.answer+1)%q.options.length});eq((await validateGeneralSelection(g.selection,{bank:altered,assetExists})).ok,false);
 let session=createSession(g.selection,now).session;session=advanceSession(session,g.selection,{type:'answer',id:r.id,choice:old.answer},now+1000).session;session=advanceSession(session,g.selection,{type:'finish',confirmed:true},now+2000).session;
 const scored=await correctGeneralSimulation(g.selection,session,{bank,assetExists});eq(scored.ok,true);eq(scored.result.total.correct,1);
 historicalTests.push(r.id);
}
// Audit all active IDs, origin, format and normalized content; do not silently deduplicate legacy questions.
const signatures=new Map(),inventory=[],origin={real:0,autoralAnterior:0,autoral2f:0};
for(const q of bank.questions.values()){
 const key=normalize(q.stem)+'|'+q.options.map(normalize).sort().join('|')+'|'+(q.textoBaseId??'')+'|'+JSON.stringify(q.imagens??q.imagemQuestao??null);
 const old=signatures.get(key)??[];old.push(q.id);signatures.set(key,old);
 const o=isRealQuestion(q)?'real':/-2F-0[1-7]$/.test(q.id)?'autoral2f':'autoralAnterior';origin[o]++;inventory.push({id:q.id,modulo:q.moduleId,origem:o,formato:q.type,dificuldade:q.difficulty,revisada:accepted.has(q.id)});
}
eq(origin,{real:1163,autoralAnterior:3397,autoral2f:987});
const duplicates=[...signatures.values()].filter(a=>a.length>1);
const result={fase:'2E.4-encerramento',base:BASE,lotes:111,questoes:count,comentarios:comments,fundamentos:foundations,pendentesPlano:0,correcoesResiduais:changed,camadasAnterioresPreservadas:true,snapshotsAntes:previousHistoryCount,snapshotsDepois:historyCount,byDiscipline,byModule,byPriority,byLot,origin,modulos:bank.modules.size,subtopicos:topics.length,active:bank.questions.size,historicalTests,skipped,avisosQualitativos:warnings,gruposSimilaridadeExata:duplicates,limite:'Auditoria estrutural integral e revisão semântica dirigida; alertas heurísticos não equivalem a erros comprovados e não demonstram ausência de outros erros.'};
fs.writeFileSync(doc+'/ENCERRAMENTO-GERADO.json',JSON.stringify(result,null,2)+'\n');fs.writeFileSync(doc+'/INVENTARIO-FINAL.json',JSON.stringify(inventory,null,2)+'\n');console.log(JSON.stringify(result,null,2));
