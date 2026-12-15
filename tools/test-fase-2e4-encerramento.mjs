import {readFileSync} from 'node:fs';
const residualManifest=JSON.parse(readFileSync('docs/auditoria-pedagogica-2e4/CORRECOES-ENCERRAMENTO.json','utf8'));
const residuals=new Map(residualManifest.correcoes.map(r=>[r.disciplina+':'+r.id,r]));
function expectedResidual(q,k){const r=residuals.get(k);if(!r)return q;assert.equal(q.answer,r.answer,k);const patch={};for(const [field,c] of Object.entries(r.changes)){assert.ok(['stem','options','trap','explanation'].includes(field),k);assert.deepEqual(q[field],c.before,k+':'+field);patch[field]=c.after;}return {...q,...patch};}
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {buildPlan,at,ROOTS,BASE} from './audit-fase-2e4.mjs';
import {inspectFeedback,runAudit} from './audit-pedagogical-2e.mjs';
import {load2F,selectOld,key as key2f} from './contrato-fase-2f.mjs';
import {isRealQuestion,isScorableQuestion} from '../js/core/pedagogical-contract.js';
const base=path.resolve('baseline-2e4'),root=process.cwd(),out=path.resolve('docs/auditoria-pedagogica-2e4');
const expansion=await load2F(root),expansionIds=expansion?.accepted??new Map();
const plan=await buildPlan(base);
const frozen=JSON.parse(await fs.readFile(path.join(out,'plano.json'),'utf8'));
assert.equal(frozen.base,BASE);
assert.deepEqual(plan.summary,frozen.summary,'Contagens do plano congelado divergentes');
assert.deepEqual(plan.batches,frozen.batches,'IDs, ordem ou composicao de lotes divergentes do plano congelado');
assert.equal(plan.batches.length,111);
const ledger=JSON.parse(await fs.readFile(path.join(out,'entregas.json'),'utf8'));
assert.equal(ledger.base,BASE);assert.ok(Array.isArray(ledger.lotes));
const accepted=new Map(),batches=new Set();
for(const delivery of ledger.lotes){
 const lot=plan.batches.find(b=>b.lote===delivery.lote);assert.ok(lot&&!batches.has(lot.lote));batches.add(lot.lote);
 assert.equal(delivery.disciplina,lot.disciplina);
 assert.deepEqual(delivery.registros.map(q=>q.id).sort(),[...lot.ids].sort());
 for(const q of delivery.registros){
  const key=lot.disciplina+':'+q.id;assert.ok(!accepted.has(key));
  assert.ok(Object.keys(q).every(k=>['id','optionComments','explanation','notaEditorial'].includes(k)),key);
  assert.ok(Array.isArray(q.optionComments)&&q.optionComments.every(c=>typeof c==='string'&&c.trim()),key);
  assert.ok(typeof q.notaEditorial==='string'&&q.notaEditorial.trim(),key);
  accepted.set(key,q);
 }
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const compare=(old,q,patch,key)=>{
 if(!patch){assert.deepEqual(q,old,key);return;}
 assert.ok(!isRealQuestion(old),key);
 const expected={...old,optionComments:patch.optionComments};
 if(Object.hasOwn(patch,'explanation'))expected.explanation=patch.explanation;
 assert.deepEqual(q,expectedResidual(expected,key),key);
 assert.equal(q.optionComments.length,old.options.length,key);
 assert.notDeepEqual(q.optionComments,old.optionComments,key);
 assert.deepEqual(inspectFeedback(q),[],key);
};
assert.throws(()=>compare({id:'x',answer:0},{id:'x',answer:1},null,'alteração não autorizada'));
let total=0,real=0,changed=0,bankTests=0,simTests=0,commentCount=0;
for(const [d,dir] of ROOTS){
 const p=dir+'/js/data/questions.js',old=await at(base,p),now=await at(root,p);
 const before=old.ACTIVE_QUESTIONS??old.QUESTIONS,active=now.ACTIVE_QUESTIONS??now.QUESTIONS,after=selectOld(before,active,d,expansionIds);
 assert.equal(before.length,after.length);assert.deepEqual(after.map(q=>q.id),before.map(q=>q.id));
 const archive=m=>{const ids=new Set((m.ACTIVE_QUESTIONS??m.QUESTIONS).map(q=>q.id));return (m.ALL_QUESTION_VERSIONS??[]).filter(q=>!ids.has(q.id));};
 assert.deepEqual(archive(now),archive(old));assert.deepEqual(now.STUDY_ONLY_REAL_QUESTIONS,old.STUDY_ONLY_REAL_QUESTIONS);
 for(const key of ['ORIGINAL_QUESTIONS','PRE_2E3_QUESTIONS','ORIGINAL_ACTIVE_REAL_QUESTIONS','ORIGINAL_ALL_QUESTION_VERSIONS','BASE_AUTHORIAL_QUESTIONS','BASE_AUTHORIAL_VERSIONS','EXPANSION_AUTHORIAL_QUESTIONS'])assert.deepEqual(now[key],old[key],d+':'+key);
 const m=await at(root,dir+'/js/data/modules.js');assert.deepEqual(m.validateCatalog(),[]);
 const ids=new Map(after.map(q=>[q.id,q]));assert.equal(ids.size,after.length);
 const selected=[];
 for(let i=0;i<before.length;i++){
  const q=after[i],prev=before[i],key=d+':'+q.id,patch=accepted.get(key);
  assert.ok(isScorableQuestion(q),key);compare(prev,q,patch,key);
  if(isRealQuestion(q)){real++;assert.deepEqual(inspectFeedback(q),[],key);}
  if(patch){changed++;commentCount+=q.options.length;selected.push(q);}
  total++;
 }
 // Em MAT, catálogo por ID e versões ativas devem apontar ao mesmo feedback;
 // as versões originais e arquivadas são preservadas separadamente.
 if(d==='mat'){
  for(const q of after)assert.deepEqual(now.questionById(q.id),q);
  assert.deepEqual(now.ACTIVE_AUTHORIAL_QUESTIONS.filter(q=>ids.has(q.id)),after.filter(q=>!isRealQuestion(q))); 
  assert.deepEqual(now.ALL_QUESTION_VERSIONS.filter(q=>ids.has(q.id)),after);
  assert.deepEqual(now.QUESTIONS,old.QUESTIONS);
 }
 const bank=await at(root,dir+'/js/features/banco-questoes.js'),{createInitialState}=await at(root,dir+'/js/core/state.js'),{renderSimuladoCorrection}=await at(root,dir+'/js/core/simulado-correction.js');
 // Smoke em cada disciplina (real e autoral); para cada entrega, todos os itens
 // autorizados passam pelos dois caminhos de correção, acerto e erro.
 const sample=[after.find(isRealQuestion),after.find(q=>!isRealQuestion(q)&&inspectFeedback(q).length===0)].filter(Boolean);
 for(const q of new Map([...sample,...selected].map(q=>[q.id,q])).values()){
  for(const choice of [q.answer,(q.answer+1)%q.options.length]){
   const state=createInitialState();assert.ok(bank.startBankSession(state));
   const session=state.progress.questionBank.session;session.cursor=session.ids.indexOf(q.id);assert.ok(session.cursor>=0,q.id);
   const order=q.options.map((_,i)=>i);if(q.type!=='ce'&&q.embaralharAlternativas!==false)order.reverse();session.orders[q.id]=order;
   const main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
   bank.renderQuestionBank(main,state);assert.doesNotMatch(main.innerHTML,/CORREÇÃO IMEDIATA/);
   assert.ok(bank.answerBankQuestion(state,q.id,choice));assert.ok(bank.assessBankQuestion(state,q.id,choice===q.answer?'seguro':'interpretacao'));
   bank.renderQuestionBank(main,state);assert.match(main.innerHTML,choice===q.answer?/Você acertou!/:/Vamos revisar esta questão/);
   const sim=renderSimuladoCorrection({finishedAt:'2026-12-11T00:00:00Z',ids:[q.id],answers:{[q.id]:choice},orders:{[q.id]:order}},ids);
   assert.match(sim,choice===q.answer?/Questão 1 — Acerto/:/Questão 1 — Erro/);
   for(const html of [main.innerHTML,sim]){
    assert.ok(html.includes(esc(q.explanation)),q.id);
    for(const c of q.optionComments)assert.ok(html.includes(esc(c)),q.id);
   }
   bankTests++;simTests++;
  }
 }
}
assert.equal(total,4560);assert.equal(real,1163);assert.equal(changed,accepted.size);
const ptFile='disciplinas/pt/js/data/portugues/textos-base.js';
assert.deepEqual((await at(root,ptFile)).PT_TEXTOS_BASE,(await at(base,ptFile)).PT_TEXTOS_BASE);
// Preservar os relatórios do plano original; escrever apenas auditoria atual.
const audit=await runAudit(root,path.join(out,'auditoria-atual'),{activeFilter:(d,q)=>!expansionIds.has(key2f(d,q.id))});
assert.equal(audit.reais.comAlertas,0);assert.equal(audit.autorais.comAlertas,1569-changed);assert.equal(audit.ativas.total,4560);
const oldAudit=JSON.parse(await fs.readFile(path.join(base,'docs/auditoria-pedagogica-2e3/resumo.json'),'utf8'));
for(const k of ['reais','arquivadas','soEstudo'])assert.deepEqual(audit[k],oldAudit[k]);
const result={fase:'2E.4',base:BASE,questoesComparadas:total,reaisPreservadas:real,autorais:3397,alvoInicial:1569,autoraisRevisadas:changed,alternativasRevisadas:commentCount,pendentes:1569-changed,lotesPlanejados:plan.batches.length,lotesConcluidos:batches.size,prioridades:{P1:plan.summary.P1,P2:plan.summary.P2,P3:plan.summary.P3},alternativasPlanejadas:plan.summary.alternativasRevisar,fundamentosPlanejados:plan.summary.fundamentosRevisar,modulos:plan.modules.length,modulosComAlertas:plan.modules.filter(m=>m.sinalizadas).length,testeBanco:bankTests,testeSimulado:simTests,disciplinas:plan.disciplines,primeirosLotes:plan.batches.slice(0,5)};
await fs.writeFile(path.join(out,'entrega.json'),JSON.stringify(result,null,2)+'\n');
console.log('ENTREGA '+JSON.stringify(result,null,2));
