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
import {loadExamBank as loadPreviousBank} from '../baseline-aut034-035/js/integrado/exam-profile-coverage.js';
import {generateGeneralSelection as generatePrevious,validateGeneralSelection as validatePrevious} from '../baseline-aut034-035/js/integrado/general-simulation-generator.js';
import {correctGeneralSimulation as correctPrevious} from '../baseline-aut034-035/js/integrado/general-simulation-results.js';
const BASE='547fb3107e729a3d6e284b21c2527ff25905e6da',git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const paths=["disciplinas/const/js/data/editorial/autorais-2e4/aut-034.js","disciplinas/const/js/data/editorial/autorais-2e4/aut-035.js","disciplinas/const/js/data/questions.js","docs/auditoria-pedagogica-2e4/entregas.json","tools/test-aut-034-035.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/auditoria-pedagogica-2e4/AUT-034-035-RELATORIO.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),paths.sort());
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
for(const p of ['js','index.html','backup-geral.html','jornada-geral.html','disciplinas/pt','disciplinas/inf','disciplinas/mat','disciplinas/const/index.html','disciplinas/const/js/core','disciplinas/const/js/data/constitucional','disciplinas/const/js/data/expansao-2f','docs/auditoria-pedagogica-2e4/plano.json','docs/ampliacao-dificeis-2f','tools/browser-backup-menu.mjs','tools/test-backup-geral.mjs','tools/guard-fase-3a.mjs','tools/test-aut-032-033.mjs'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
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
const report={phase:'3A.10-regressao-AUT034-035',assertions:checks,questions:5547,modules:141,subtopics:761,real:1163,authorial:4384,profiles:results,lockOrder:order,protectedPaths:8,officialGeneration:'blocked'};
fs.writeFileSync('docs/fase-3a/REGRESSAO-3A10-AUT034-035.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

const previous=await loadPreviousBank();
const ledger=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/entregas.json','utf8')),plan=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/plano.json','utf8')),lots=ledger.lotes.slice(33),frozen=plan.batches.slice(33,35);
eq(ledger.lotes.length,35);eq(lots.length,2);for(const [i,lot] of lots.entries()){eq(lot.lote,frozen[i].lote);eq(lot.disciplina,frozen[i].disciplina);eq(lot.registros.map(x=>x.id),frozen[i].ids);eq(lot.registros.length,frozen[i].questoes);eq(lot.registros.reduce((n,x)=>n+x.optionComments.length,0),frozen[i].alternativas);}
const oldLedger=JSON.parse(git('show',BASE+':docs/auditoria-pedagogica-2e4/entregas.json'));eq(ledger.lotes.slice(0,33),oldLedger.lotes);
eq(bank.modules.size,previous.modules.size);eq([...bank.modules], [...previous.modules]);eq([...bank.questions.keys()],[...previous.questions.keys()]);
const authorized=new Map(lots.flatMap(lot=>lot.registros).map(r=>[r.id,r]));eq(authorized.size,30);eq(bank.editorialHistory.size,405);
for(const [id,records] of previous.editorialHistory){eq(bank.editorialHistory.get(id),records);assert.ok(!authorized.has(id));}
for(const [id,q] of bank.questions){
 const old=previous.questions.get(id),r=authorized.get(id);
 if(!r){assert.deepEqual(q,old,id);continue;}
 eq(Object.hasOwn(r,'explanation'),inspectFeedback(old).some(f=>f.campo==='explanation'));eq(q,{...old,optionComments:r.optionComments,...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})});
 eq(bank.editorialHistory.get(id),[old]);eq(inspectFeedback(q),[]);
 for(const [i,c] of q.optionComments.entries())assert.match(c,i===q.answer?/^Correta(?:\.| como resposta (?:ao EXCETO|ao NÃO|à associação INCORRETA|à classificação INCORRETA|à proposição INCORRETA)\.)/:/^Incorreta(?:\.| como resposta (?:ao EXCETO|ao NÃO|à associação INCORRETA|à classificação INCORRETA|à proposição INCORRETA)\.)/,id);
}

// Julgamentos independentes: CF arts. 25, 37 e 60, ADCT art. 3º, EC 138 e teses do STF.
const judgments=[["Q-CONST-12-001-01","ERRADO"],["Q-CONST-12-001-02","1-b, 2-a, 3-c."],["Q-CONST-12-001-04","Impessoalidade."],["Q-CONST-12-002-01","CERTO"],["Q-CONST-12-002-02","1-b, 2-c, 3-a."],["Q-CONST-12-002-03","Apenas I e III."],["Q-CONST-12-003-01","CERTO"],["Q-CONST-12-003-02","Provas ou provas e títulos, conforme natureza e complexidade do cargo."],["Q-CONST-12-003-03","Apenas I e II."],["Q-CONST-12-003-04","A nova vaga não gera, por si só, direito subjetivo automático à nomeação."],["Q-CONST-12-004-02","efetivo; assessoramento."],["Q-CONST-12-004-04","A finalidade descrita não corresponde à reserva constitucional de cargos em comissão."],["Q-CONST-12-006-01","CERTO"],["Q-CONST-12-006-02","Dois cargos administrativos comuns que não sejam de professor ou de profissional de saúde regulamentado."],["Q-CONST-12-006-03","Apenas I e II."],["Q-CONST-12-007-01","CERTO"],["Q-CONST-12-007-03","Apenas I e III."],["Q-CONST-12-007-04","Art. 37, § 1º, que veda promoção pessoal na publicidade institucional."],["Q-CONST-12-008-01","CERTO"],["Q-CONST-12-008-02","Suspensão dos direitos políticos."],["Q-CONST-12-009-01","ERRADO"],["Q-CONST-12-009-02","1-c, 2-a, 3-b."],["Q-CONST-12-009-04","Há dever de avaliação incluindo divulgação do objeto e dos resultados na forma da lei."],["Q-CONST-02-001-01","ERRADO"],["Q-CONST-02-001-02","originário"],["Q-CONST-02-001-04","Trata-se de reforma, sujeita aos limites da ordem vigente."],["Q-CONST-02-002-01","ERRADO"],["Q-CONST-02-002-02","1-b, 2-a, 3-c"],["Q-CONST-02-002-04","Aplica-se o art. 60; o rito revisor do ADCT se exauriu."],["Q-CONST-02-003-01","CERTO"]];
eq(judgments.map(([id])=>id),[...authorized.keys()]);eq(lots.flatMap(l=>l.registros).filter(r=>Object.hasOwn(r,'explanation')).length,0);
for(const [id,correctOption] of judgments){const q=bank.questions.get(id);eq(q.options.filter(o=>o===correctOption).length,1);eq(q.options[q.answer],correctOption);eq(q.explanation,previous.questions.get(id).explanation);}
const {makeBackup:oldBackup}=await import('../baseline-aut034-035/js/integrado/general-backup.js');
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
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'aut034-035-'));
try{
 const catalogTemplate=getGeneralProfiles().find(p=>p.alternativas===4);
 assert.ok(catalogTemplate);
 const syntheticId=q=>'TESTE-SINTETICO-'+q.moduleId+'-'+(q.type==='ce'||q.type==='vf'?4:q.options.length);
 const profiles=[...new Map([...authorized.keys()].map(id=>{const q=previous.questions.get(id);return [syntheticId(q),{id:syntheticId(q),version:1,tempo:20,totalObjetivas:1,alternativas:q.type==='ce'||q.type==='vf'?4:q.options.length,redacao:null,blocos:[{nome:'Teste isolado',quantidade:1}],questoes:[{numero:1,bloco:0,modulo:q.moduleId,tema:'Fixture de compatibilidade editorial',aderencia:'tematica'}]}]})).values()];
 const catalog={version:'TESTE-SINTETICO',baseBanco:BASE,perfis:profiles};
 const dirs={old:path.join(temp,'old'),current:path.join(temp,'current')};
 for(const [kind,dir] of Object.entries(dirs)){
  fs.mkdirSync(dir);fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}');
  const src=kind==='old'?'baseline-aut034-035':'.';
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
const final={fase:'AUT-034/035',assertions:checks,questionsReviewed:30,alternatives:100,foundations:0,backupsVerified,judgments,oldSelectionsTested:oldSaved,documentaryUncovered,syntheticTested,syntheticBlocked,formatBlocked,total:5547,modules:141,topics:761,previousRecords:'preserved',newQuestions:0};
fs.writeFileSync('docs/auditoria-pedagogica-2e4/AUT-034-035-VALIDACAO.json',JSON.stringify(final,null,2)+'\n');console.log(JSON.stringify(final,null,2));
