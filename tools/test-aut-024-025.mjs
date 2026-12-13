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
import {loadExamBank as loadPreviousBank} from '../baseline-aut024-025/js/integrado/exam-profile-coverage.js';
import {generateGeneralSelection as generatePrevious,validateGeneralSelection as validatePrevious} from '../baseline-aut024-025/js/integrado/general-simulation-generator.js';
import {correctGeneralSimulation as correctPrevious} from '../baseline-aut024-025/js/integrado/general-simulation-results.js';
const BASE='01c28cd52f49bacd552610567f9026f5c34d3bab',git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const paths=["disciplinas/const/js/data/editorial/autorais-2e4/aut-024.js","disciplinas/const/js/data/editorial/autorais-2e4/aut-025.js","disciplinas/const/js/data/questions.js","docs/auditoria-pedagogica-2e4/entregas.json","tools/test-aut-024-025.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/auditoria-pedagogica-2e4/AUT-024-025-RELATORIO.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),paths.sort());
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
for(const p of ['docs/auditoria-pedagogica-2e4/plano.json','docs/ampliacao-dificeis-2f','docs/fase-3a/PLANEJAMENTO.md','docs/fase-3a/ENCERRAMENTO-3A.md','disciplinas/pt','disciplinas/inf','disciplinas/mat','disciplinas/const/js/data/constitucional','disciplinas/const/js/data/expansao-2f','disciplinas/const/js/core','js/data','js/core','js/features','js/integrado','js/app.js','js/data/administracao','js/data/expansao-2f','js/data/editorial/adm-editorial.js','js/data/editorial/autorais-2e4/aut-012.js','js/data/editorial/autorais-2e4/aut-013.js','js/data/editorial/autorais-2e4/aut-014.js','js/data/editorial/autorais-2e4/aut-015.js','js/data/editorial/autorais-2e4/aut-016.js','js/data/editorial/autorais-2e4/aut-017.js','disciplinas/const/js/data/editorial/autorais-2e4/aut-020.js','disciplinas/const/js/data/editorial/autorais-2e4/aut-021.js','disciplinas/const/js/data/editorial/autorais-2e4/aut-022.js','disciplinas/const/js/data/editorial/autorais-2e4/aut-023.js','tools/test-aut-022-023.mjs','tools/test-aut-020-021.mjs','tools/test-aut-018-019.mjs','tools/test-aut-016-017.mjs','tools/test-aut-014-015.mjs','tools/test-aut-012-013.mjs','tools/test-aut-010-011.mjs','tools/test-aut-008-009.mjs','tools/test-aut-006-007.mjs','tools/test-aut-005.mjs','tools/guard-fase-3a.mjs','tools/test-fase-3a10.mjs','tools/browser-fase-3a10.mjs','tools/browser-fase-2f.mjs'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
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
const report={phase:'3A.10-regressao-AUT024-025',assertions:checks,questions:5547,modules:141,subtopics:761,real:1163,authorial:4384,profiles:results,lockOrder:order,protectedPaths:8,officialGeneration:'blocked'};
fs.writeFileSync('docs/fase-3a/REGRESSAO-3A10-AUT024-025.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

const previous=await loadPreviousBank();
const ledger=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/entregas.json','utf8')),plan=JSON.parse(fs.readFileSync('docs/auditoria-pedagogica-2e4/plano.json','utf8')),lots=ledger.lotes.slice(23),frozen=plan.batches.slice(23,25);
eq(ledger.lotes.length,25);eq(lots.length,2);for(const [i,lot] of lots.entries()){eq(lot.lote,frozen[i].lote);eq(lot.disciplina,frozen[i].disciplina);eq(lot.registros.map(x=>x.id),frozen[i].ids);eq(lot.registros.length,frozen[i].questoes);eq(lot.registros.reduce((n,x)=>n+x.optionComments.length,0),frozen[i].alternativas);}
const oldLedger=JSON.parse(git('show',BASE+':docs/auditoria-pedagogica-2e4/entregas.json'));eq(ledger.lotes.slice(0,23),oldLedger.lotes);
eq(bank.modules.size,previous.modules.size);eq([...bank.modules], [...previous.modules]);eq([...bank.questions.keys()],[...previous.questions.keys()]);
const authorized=new Map(lots.flatMap(lot=>lot.registros).map(r=>[r.id,r]));eq(authorized.size,30);eq(bank.editorialHistory.size,288);
for(const [id,records] of previous.editorialHistory){eq(bank.editorialHistory.get(id),records);assert.ok(!authorized.has(id));}
for(const [id,q] of bank.questions){
 const old=previous.questions.get(id),r=authorized.get(id);
 if(!r){assert.deepEqual(q,old,id);continue;}
 eq(Object.hasOwn(r,'explanation'),false);eq(q,{...old,optionComments:r.optionComments,...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})});
 eq(bank.editorialHistory.get(id),[old]);eq(inspectFeedback(q),[]);
 for(const [i,c] of q.optionComments.entries())assert.match(c,i===q.answer?/^Correta(?:\.| como resposta (?:ao EXCETO|ao NÃO|à associação INCORRETA|à classificação INCORRETA|à proposição INCORRETA)\.)/:/^Incorreta(?:\.| como resposta (?:ao EXCETO|ao NÃO|à associação INCORRETA|à classificação INCORRETA|à proposição INCORRETA)\.)/,id);
}

// Proposições julgadas por análise jurídica independente do gabarito armazenado.
const judgments=[["Q-CONST-18-003-02","Mais de 35 e menos de 70 anos."],["Q-CONST-18-004-02","1-b, 2-c, 3-a."],["Q-CONST-18-004-04","Recurso especial ao STJ, art. 105, III, b."],["Q-CONST-18-006-02","Tribunal de Justiça."],["Q-CONST-18-007-02","15; Presidente do STF."],["Q-CONST-03-002-02","plebiscito; referendo"],["Q-CONST-03-002-03","Iniciativa popular."],["Q-CONST-03-002-04","II e III"],["Q-CONST-03-005-03","I e III"],["Q-CONST-03-006-01","CERTO"],["Q-CONST-03-006-04","II e III"],["Q-CONST-08-001-03","II e III"],["Q-CONST-08-002-03","Não satisfaz o requisito mínimo de 0,3% em cada Estado considerado."],["Q-CONST-08-002-04","II e III"],["Q-CONST-08-005-03","V, F, V"],["Q-CONST-08-005-04","Está incorreto: III-A trata de prisão provisória durante recolhimento, distinta do inciso III."],["Q-CONST-08-006-04","II e III"],["Q-CONST-12-002-04","O inciso XIX diferencia criação da autarquia e autorização para instituição de empresa pública."],["Q-CONST-12-005-02","Necessidade temporária de excepcional interesse público, nos casos estabelecidos em lei e por prazo determinado."],["Q-CONST-12-005-04","A autorização legal não supre a falta de necessidade temporária excepcional."],["Q-CONST-12-006-04","A natureza administrativa do segundo cargo não impede a acumulação pela alínea b, mantidos os demais requisitos."],["Q-CONST-12-007-02","Promoção pessoal de autoridades mediante nomes, símbolos ou imagens com esse caráter."],["Q-CONST-12-008-04","Contra o Município, preservado eventual regresso contra agente nos casos de dolo ou culpa."],["Q-CONST-13-001-02","A aprovação prévia em concurso, ressalvadas as exceções constitucionais."],["Q-CONST-13-003-02","três; especial de desempenho."],["Q-CONST-13-004-04","Avaliação especial por comissão constituída para essa finalidade."],["Q-CONST-13-006-02","57; 60; 25."],["Q-CONST-13-006-04","Não, porque a idade não supre os 25 anos exigidos."],["Q-CONST-13-007-04","Readaptação, mantendo remuneração do cargo de origem."],["Q-CONST-22-005-02","Um salário mínimo mensal à pessoa idosa ou com deficiência sem meios, conforme lei."]];
eq(judgments.map(([id])=>id),[...authorized.keys()]);eq(lots.flatMap(l=>l.registros).filter(r=>Object.hasOwn(r,'explanation')).map(r=>r.id),[]);
for(const [id,correctOption] of judgments){const q=bank.questions.get(id);eq(q.options.filter(o=>o===correctOption).length,1);eq(q.options[q.answer],correctOption);}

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
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'aut024-025-'));
try{
 const catalogTemplate=getGeneralProfiles().find(p=>p.alternativas===4);
 assert.ok(catalogTemplate);
 const profiles=[...new Set([...authorized.keys()].map(id=>previous.questions.get(id).moduleId))].map(moduleId=>({id:'TESTE-SINTETICO-'+moduleId,version:1,tempo:20,totalObjetivas:1,alternativas:4,redacao:null,blocos:[{nome:'Teste isolado',quantidade:1}],questoes:[{numero:1,bloco:0,modulo:moduleId,tema:'Fixture de compatibilidade editorial',aderencia:'tematica'}]}));
 const catalog={version:'TESTE-SINTETICO',baseBanco:BASE,perfis:profiles};
 const dirs={old:path.join(temp,'old'),current:path.join(temp,'current')};
 for(const [kind,dir] of Object.entries(dirs)){
  fs.mkdirSync(dir);fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}');
  const src=kind==='old'?'baseline-aut024-025':'.';
  for(const p of ['js','disciplinas'])fs.cpSync(path.join(src,p),path.join(dir,p),{recursive:true});
  fs.writeFileSync(path.join(dir,'js/integrado/exam-profiles.js'),'export const EXAM_PROFILE_CATALOG='+JSON.stringify(catalog)+';');
 }
 const imp=(kind,file)=>import(pathToFileURL(path.join(dirs[kind],'js/integrado',file)).href);
 const [o,n,ss,oc,nc]=await Promise.all([imp('old','general-simulation-generator.js'),imp('current','general-simulation-generator.js'),imp('current','general-simulation-session.js'),imp('old','general-simulation-results.js'),imp('current','general-simulation-results.js')]);
 for(const id of authorized.keys()){
  const q=previous.questions.get(id),b=o.buildGenerationPlan({...o.proposeAdaptation('TESTE-SINTETICO-'+q.moduleId),origin:'autoral',durationMinutes:20});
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
const final={fase:'AUT-024/025',assertions:checks,questionsReviewed:30,alternatives:118,foundations:0,judgments,oldSelectionsTested:oldSaved,documentaryUncovered,syntheticTested,syntheticBlocked,formatBlocked,total:5547,modules:141,topics:761,previousRecords:'preserved',newQuestions:0};
fs.writeFileSync('docs/auditoria-pedagogica-2e4/AUT-024-025-VALIDACAO.json',JSON.stringify(final,null,2)+'\n');console.log(JSON.stringify(final,null,2));
