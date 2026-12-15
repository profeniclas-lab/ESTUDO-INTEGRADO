import {readFileSync} from 'node:fs';
const residualManifest=JSON.parse(readFileSync('docs/auditoria-pedagogica-2e4/CORRECOES-ENCERRAMENTO.json','utf8'));
const residuals=new Map(residualManifest.correcoes.map(r=>[r.disciplina+':'+r.id,r]));
function expectedResidual(q,k){const r=residuals.get(k);if(!r)return q;assert.equal(q.answer,r.answer,k);const patch={};for(const [field,c] of Object.entries(r.changes)){assert.ok(['stem','options','trap','explanation'].includes(field),k);assert.deepEqual(q[field],c.before,k+':'+field);patch[field]=c.after;}return {...q,...patch};}
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {SimilarityIndex} from './audit-fase-2f.mjs';
import {ROOTS,at} from './audit-fase-2e4.mjs';
import {isRealQuestion,isScorableQuestion} from '../js/core/pedagogical-contract.js';
import {BASE_2F,DOC,key,load2F,validatePlan,selectOld,checkNewQuestion,signature,marker,applyLaterAut,assertPrefix} from './contrato-fase-2f.mjs';
const root=process.cwd(),base=path.resolve(process.env.BASELINE_2F||'baseline-2f');
const read=(r,p)=>fs.readFile(path.join(r,p),'utf8').then(JSON.parse);
const exp=await load2F(root);assert.ok(exp,'Infraestrutura 2F ausente');
const oldAut=await read(base,'docs/auditoria-pedagogica-2e4/entregas.json'),nowAut=await read(root,'docs/auditoria-pedagogica-2e4/entregas.json');
assertPrefix(oldAut.lotes,nowAut.lotes,'Entregas 2E.4 anteriores');
const acceptedLater=new Map();for(const l of nowAut.lotes.slice(oldAut.lotes.length))for(const r of l.registros){const k=key(l.disciplina,r.id);assert.ok(!acceptedLater.has(k));acceptedLater.set(k,r);}
const similarity=new SimilarityIndex();
const realByKey=new Map(),allIds=new Set(),oldSignatures=new Set(),newSignatures=new Set(),catalog=new Map(),loaded=[];
let previous=0,real=0,archived=0,study=0,subtopics=0,oldLater=0,newCount=0,bank=0,sim=0;
for(const [d,dir] of ROOTS){const old=await at(base,dir+'/js/data/questions.js'),now=await at(root,dir+'/js/data/questions.js'),m0=await at(base,dir+'/js/data/modules.js'),m=await at(root,dir+'/js/data/modules.js');assert.deepEqual(m.MODULES,m0.MODULES);assert.deepEqual(m.validateCatalog(),[]);
 for(const mod of m.MODULES){assert.ok(!catalog.has(mod.id));catalog.set(mod.id,{...mod,d});subtopics+=mod.subtopics.length;}
 const before=old.ACTIVE_QUESTIONS??old.QUESTIONS,active=now.ACTIVE_QUESTIONS??now.QUESTIONS;const preserved=selectOld(before,active,d,exp.accepted);const oldIds=new Set(before.map(q=>q.id));
 const archives=x=>{const activeIds=new Set((x.ACTIVE_QUESTIONS??x.QUESTIONS).map(q=>q.id));return (x.ALL_QUESTION_VERSIONS??[]).filter(q=>!activeIds.has(q.id));};
 const arc=archives(old),so=old.STUDY_ONLY_REAL_QUESTIONS??[];assert.deepEqual(archives(now),arc);assert.deepEqual(now.STUDY_ONLY_REAL_QUESTIONS??[],so);archived+=arc.length;study+=so.length;
 for(const q of [...before,...arc,...so]){assert.ok(!allIds.has(q.id),'ID anterior repetido: '+q.id);allIds.add(q.id);oldSignatures.add(signature(q));similarity.add(d,q);}
 const priorMeta=['ORIGINAL_QUESTIONS','PRE_2E3_QUESTIONS','ORIGINAL_ACTIVE_REAL_QUESTIONS','ORIGINAL_ALL_QUESTION_VERSIONS','BASE_AUTHORIAL_QUESTIONS','BASE_AUTHORIAL_VERSIONS','EXPANSION_AUTHORIAL_QUESTIONS'];
 for(const k of priorMeta)assert.deepEqual(now[k],old[k],d+':'+k);
 for(let i=0;i<before.length;i++){const q=before[i],patch=acceptedLater.get(key(d,q.id));assert.deepEqual(preserved[i],expectedResidual(applyLaterAut(q,patch),key(d,q.id)),q.id);if(patch)oldLater++;if(isRealQuestion(q)){real++;realByKey.set(key(d,q.id),q);}previous++;assert.ok(isScorableQuestion(preserved[i]));}
 const additions=active.filter(q=>!oldIds.has(q.id));for(const q of additions)assert.ok(marker(q));
 loaded.push({d,dir,now,before,active,additions,types:new Set(before.map(q=>q.type))});
}
assert.equal(previous,4560);assert.equal(real,1163);assert.equal(archived,53);assert.equal(study,4);assert.equal(catalog.size,141);assert.equal(subtopics,761);assert.equal(oldLater,acceptedLater.size);
validatePlan(exp.plan,catalog,realByKey,allIds);
for(const p of exp.plan.questoes)assert.ok(loaded.find(x=>x.d===p.disciplina).types.has(p.formato),p.planoId);
const candidateByKey=new Map(loaded.flatMap(({d,additions})=>additions.map(q=>[key(d,q.id),q])));let nearCandidates=0;
for(const [k,{p,r}] of exp.accepted){const q=candidateByKey.get(k);assert.ok(q);const hits=similarity.candidates(q);nearCandidates+=hits.length;const reviews=r.auditoria.similaridadesRevisadas??[];for(const h of hits){const v=reviews.find(x=>x.key===h.key);assert.ok(v&&v.distinta===true&&typeof v.justificativa==='string'&&v.justificativa.trim(),'Similaridade textual sem revisão: '+k+' / '+h.key);}similarity.add(p.disciplina,q);}

const pt='disciplinas/pt/js/data/portugues/textos-base.js';assert.deepEqual((await at(root,pt)).PT_TEXTOS_BASE,(await at(base,pt)).PT_TEXTOS_BASE,'Textos-base históricos');
for(const f of exp.files)assert.ok((await fs.stat(path.join(root,f))).isFile(),f);
for(const [f,expected] of exp.resources){assert.equal(createHash('sha256').update(await fs.readFile(path.join(root,f))).digest('hex'),expected,f);}
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const {d,dir,now,active,additions,types} of loaded){
 const ids=new Map(active.map(q=>[q.id,q]));assert.equal(ids.size,active.length);assert.deepEqual(now.questionsForModule(active[0].moduleId),active.filter(q=>q.moduleId===active[0].moduleId));
 const counts=new Map();
 for(const q of additions){const {p,r}=exp.accepted.get(key(d,q.id));checkNewQuestion(q,p,r,types);assert.ok(!allIds.has(q.id));allIds.add(q.id);const sig=signature(q);assert.ok(!oldSignatures.has(sig)&&!newSignatures.has(sig),'Duplicidade textual: '+q.id);newSignatures.add(sig);counts.set(q.moduleId,(counts.get(q.moduleId)??0)+1);assert.ok(now.questionsForModule(q.moduleId).some(x=>x.id===q.id));
  if(d==='mat'){assert.deepEqual(now.questionById(q.id),q);assert.ok(now.ALL_QUESTION_VERSIONS.some(x=>x.id===q.id));assert.ok(now.ACTIVE_AUTHORIAL_QUESTIONS.some(x=>x.id===q.id));}
  // Gate on context where the application has a context API; INF has no shared-context API.
  if(d!=='inf'){const c=await at(root,dir+'/js/core/question-context.js');assert.ok(c.isQuestionContextAvailable(q),q.id);}
  else assert.ok(!q.textoBaseId,'INF: texto-base compartilhado ainda requer integração própria');
  for(const item of q.imagens??[]){assert.ok(typeof item.src==='string'&&item.src.startsWith('assets/questoes-autorais/2f/'));const full=(dir==='.'?'':dir+'/')+item.src;assert.ok(exp.resources.has(full));}
  const b=await at(root,dir+'/js/features/banco-questoes.js'),{createInitialState}=await at(root,dir+'/js/core/state.js'),{renderSimuladoCorrection}=await at(root,dir+'/js/core/simulado-correction.js');
  for(const choice of [q.answer,(q.answer+1)%q.options.length]){const state=createInitialState();assert.ok(b.startBankSession(state));const s=state.progress.questionBank.session;s.cursor=s.ids.indexOf(q.id);assert.ok(s.cursor>=0,q.id);const order=q.options.map((_,i)=>i);if(q.type!=='ce'&&q.embaralharAlternativas!==false)order.reverse();s.orders[q.id]=order;
   const main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};b.renderQuestionBank(main,state);assert.doesNotMatch(main.innerHTML,/CORREÇÃO IMEDIATA/);assert.ok(b.answerBankQuestion(state,q.id,choice));assert.ok(b.assessBankQuestion(state,q.id,choice===q.answer?'seguro':'interpretacao'));b.renderQuestionBank(main,state);assert.match(main.innerHTML,choice===q.answer?/Você acertou!/:/Vamos revisar esta questão/);
   const simHtml=renderSimuladoCorrection({finishedAt:'2026-12-11T00:00:00Z',ids:[q.id],answers:{[q.id]:choice},orders:{[q.id]:order}},ids);assert.match(simHtml,choice===q.answer?/Questão 1 — Acerto/:/Questão 1 — Erro/);for(const h of [main.innerHTML,simHtml]){assert.ok(h.includes(escape(q.explanation)),q.id);for(const c of q.optionComments)assert.ok(h.includes(escape(c)),q.id);}bank++;sim++;
  }
  newCount++;
 }
 for(const [m,n] of counts)assert.equal(n,7,m);
}
assert.equal(newCount,exp.accepted.size);assert.equal(newCount,exp.ledger.lotes.reduce((n,l)=>n+l.modulos.length*7,0));
const mat=await at(root,'disciplinas/mat/js/core/curriculum-status.js');assert.ok(mat.CURRICULUM_READY,'MAT/RAC currículo deixou de estar pronto');
// Smoke dos fluxos reais, em estado isolado: não confundir com navegador completo.
let flowOK=0,flowSkipped=0;const flows=[];
for(const [d,dir] of ROOTS){const f=await at(root,dir+'/js/core/pedagogical-flow-tests.js');const v=f.runPedagogicalFlowTests();const checks=v.checks??v.results??v.tests;assert.ok(Array.isArray(checks),'Formato de resultados '+d+': '+JSON.stringify(v).slice(0,250));for(const c of checks){if(c.status==='OK')flowOK++;else if(c.status==='IGNORADO')flowSkipped++;else assert.fail(d+': '+JSON.stringify(c));}flows.push({disciplina:d,checks});}
let persistenceOK=0;const persistence=[];
for(const [d,dir] of ROOTS){for(const [file,fn] of [['storage-roundtrip-tests','runStorageRoundtripTests'],['backup-integrity-tests','runBackupIntegrityChecks'],['restore-conflict-tests','runRestoreConflictTests']]){const m=await at(root,dir+'/js/core/'+file+'.js');const mock={getItem(){return null},setItem(){throw Error('somente leitura')},removeItem(){throw Error('somente leitura')}};const result=m[fn](mock);assert.ok(result.ok,d+':'+file+' '+JSON.stringify(result));const checks=result.checks??result.results;assert.ok(checks.every(c=>c.pass??c.passed));persistenceOK+=checks.length;persistence.push({disciplina:d,arquivo:file,quantidade:checks.length});}}
const status={fase:'2F.B.1',base:BASE_2F,anterioresComparadas:previous,reaisPreservadas:real,autoraisAnteriores:previous-real,arquivadas:archived,soEstudo:study,modulos:catalog.size,subtopicos:subtopics,planejadas:exp.plan.questoes.length,lotesPrevistos:exp.plan.lotes.length,lotesIntegrados:exp.completed.size,novasIntegradas:newCount,pendentes:987-newCount,novasBanco:bank,novasSimulado:sim,candidatosSimilaridade:nearCandidates,fluxosOK:flowOK,fluxosIgnorados:flowSkipped,fluxos:flows,persistenciaOK:persistenceOK,persistencia:persistence,observacao:'A validação automática não certifica dificuldade, originalidade semântica ou correção pedagógica. Nenhuma questão é produzida em B.1.'};
console.log(JSON.stringify(status,null,2));

// Auditoria final adicional: não substitui nem relaxa nenhuma asserção anterior.
await import('./test-fase-2f-homologacao.mjs');
