import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {FUNDAMENTOS_2E3,applyFundamentos2E3} from '../js/data/editorial/fundamentos-2e3.js';
import {inspectFeedback,runAudit} from './audit-pedagogical-2e.mjs';
const baseline=path.resolve('baseline-2e3');
const at=(dir,p)=>import(pathToFileURL(path.resolve(dir,p)).href);
const roots=[['adm','.',1260,503,'js/data/editorial/adm-editorial.js','EDITORIAL_ADM',366,1730],['mat','disciplinas/mat',1053,113,'disciplinas/mat/js/data/editorial/real-editorial-2e2.js','EDITORIAL_REAL_MAT_RAC',107,473],['inf','disciplinas/inf',679,159,'disciplinas/inf/js/data/editorial/real-editorial-2e2.js','EDITORIAL_REAL_INFO',44,192],['const','disciplinas/const',854,234,'disciplinas/const/js/data/editorial/real-editorial-2e2.js','EDITORIAL_REAL_CONST',45,213],['pt','disciplinas/pt',714,154,'disciplinas/pt/js/data/editorial/real-editorial-2e2.js','EDITORIAL_REAL_PT',40,197]];
const isReal=q=>q.tipo==='REAL'||q.origem==='REAL';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const changes=[],stats=[];
let commentsPreserved=0,bankTests=0,simTests=0,totalCompared=0;
for(const [d,dir,n,nreal,registry,key,nedited,ncomments] of roots){
 const file=dir+'/js/data/questions.js',a=await at(process.cwd(),file),b=await at(baseline,file);
 const current=a.ACTIVE_QUESTIONS??a.QUESTIONS,prior=b.ACTIVE_QUESTIONS??b.QUESTIONS,patch=FUNDAMENTOS_2E3[d]??{};
 assert.equal(current.length,n);assert.equal(prior.length,n);
 assert.equal(current.filter(isReal).length,nreal);
 assert.deepEqual(current.map(q=>q.id),prior.map(q=>q.id));
 assert.deepEqual(a.ORIGINAL_QUESTIONS,b.ORIGINAL_QUESTIONS);
 assert.deepEqual(a.ORIGINAL_ACTIVE_REAL_QUESTIONS,b.ORIGINAL_ACTIVE_REAL_QUESTIONS);
 assert.deepEqual(a.ORIGINAL_ALL_QUESTION_VERSIONS,b.ORIGINAL_ALL_QUESTION_VERSIONS);
 assert.deepEqual(a.ALL_QUESTION_VERSIONS,b.ALL_QUESTION_VERSIONS);
 assert.deepEqual(a.STUDY_ONLY_REAL_QUESTIONS,b.STUDY_ONLY_REAL_QUESTIONS);
 const target=prior.filter(q=>isReal(q)&&inspectFeedback(q).some(f=>f.flag==='fundamento_curto'));
 assert.deepEqual(Object.keys(patch).sort(),target.map(q=>q.id).sort(),d);
 if(FUNDAMENTOS_2E3[d]){
  assert.deepEqual(a.PRE_2E3_QUESTIONS,prior);
  assert.throws(()=>applyFundamentos2E3(d,prior.filter(q=>!patch[q.id])),/órfão/);
  assert.throws(()=>applyFundamentos2E3(d,prior.map(q=>patch[q.id]?{...q,answer:(q.answer+1)%q.options.length}:q)),/incompatível/);
 }
 const byId=new Map(current.map(q=>[q.id,q]));
 const newRegistry=(await at(process.cwd(),registry))[key],oldRegistry=(await at(baseline,registry))[key];
 assert.deepEqual(newRegistry,oldRegistry);assert.equal(newRegistry.size,nedited);
 let count=0;
 for(const [id,p] of newRegistry){
  assert.deepEqual(byId.get(id).optionComments,p.optionComments,id);
  count+=p.optionComments.length;
 }
 assert.equal(count,ncomments);commentsPreserved+=count;
 for(let i=0;i<current.length;i++){
  const q=current[i],old=prior[i],p=patch[q.id];totalCompared++;
  assert.deepEqual(q.optionComments,old.optionComments,q.id);
  if(!p){assert.deepEqual(q,old,q.id);continue;}
  assert.deepEqual(p.expected,old,q.id);
  const {explanation:before,...restOld}=old,{explanation:after,...restNew}=q;
  assert.deepEqual(restNew,restOld,q.id);assert.equal(after,p.explanation);
  assert.notEqual(after,before);assert.deepEqual(inspectFeedback(q),[],q.id);
  assert.ok(a.questionsForModule(q.moduleId).includes(q));
  changes.push({disciplina:d,id:q.id,modulo:q.moduleId,gabaritoDocumental:q.revisao?.gabaritoDocumental??q.revisao?.gabaritoOficial??q.fonte?.gabaritoInformado??'',answer:q.answer,estadoDocumental:q.revisao?.status??q.fonte?.situacaoGabarito??'',fundamentoAnterior:before,fundamentoNovo:after,comentariosPreservados:q.optionComments.length});
 }
 if(FUNDAMENTOS_2E3[d]){
  const bank=await at(process.cwd(),dir+'/js/features/banco-questoes.js');
  const {createInitialState}=await at(process.cwd(),dir+'/js/core/state.js');
  const {renderSimuladoCorrection}=await at(process.cwd(),dir+'/js/core/simulado-correction.js');
  for(const id of Object.keys(patch)){
   const q=byId.get(id);
   for(const selected of [q.answer,(q.answer+1)%q.options.length]){
    const state=createInitialState();assert.ok(bank.updateBankFilter(state,'origem','real'));assert.ok(bank.startBankSession(state));
    const session=state.progress.questionBank.session;session.cursor=session.ids.indexOf(id);assert.ok(session.cursor>=0,id);
    const order=q.options.map((_,i)=>i);if(q.type!=='ce'&&q.embaralharAlternativas!==false)order.reverse();session.orders[id]=order;
    const main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
    bank.renderQuestionBank(main,state);assert.doesNotMatch(main.innerHTML,/CORREÇÃO IMEDIATA/);
    assert.ok(bank.answerBankQuestion(state,id,selected));assert.ok(bank.assessBankQuestion(state,id,selected===q.answer?'seguro':'interpretacao'));
    bank.renderQuestionBank(main,state);
    assert.match(main.innerHTML,selected===q.answer?/Você acertou!/:/Vamos revisar esta questão/);
    const correction=renderSimuladoCorrection({finishedAt:'2026-12-11T00:00:00Z',ids:[id],answers:{[id]:selected},orders:{[id]:order}},byId);
    assert.match(correction,selected===q.answer?/Questão 1 — Acerto/:/Questão 1 — Erro/);
    for(const html of [main.innerHTML,correction]){
     assert.ok(html.includes(esc(q.explanation)),id);
     for(const c of q.optionComments)assert.ok(html.includes(esc(c)),id);
     assert.doesNotMatch(html,/Comentário individual ainda não disponível/);
    }
    bankTests++;simTests++;
   }
  }
 }
 stats.push({disciplina:d,ativas:n,reais:nreal,questoesEditoriaisPreservadas:nedited,comentariosEditoriaisPreservados:count,fundamentosAmpliados:target.length,sha256Anterior:createHash('sha256').update(JSON.stringify(prior)).digest('hex')});
}
assert.equal(totalCompared,4560);assert.equal(commentsPreserved,2805);assert.equal(changes.length,11);
assert.equal(changes.filter(x=>x.disciplina==='pt').length,9);assert.equal(changes.filter(x=>x.disciplina==='inf').length,1);assert.equal(changes.filter(x=>x.disciplina==='const').length,1);
const ptFile='disciplinas/pt/js/data/portugues/textos-base.js';
const pt=(await at(process.cwd(),ptFile)).PT_TEXTOS_BASE,oldPt=(await at(baseline,ptFile)).PT_TEXTOS_BASE;
assert.deepEqual(pt,oldPt);assert.equal(Object.keys(pt).length,26);
const out='docs/auditoria-pedagogica-2e3';const audit=await runAudit(process.cwd(),path.resolve(out));
assert.equal(audit.ativas.total,4560);assert.equal(audit.reais.total,1163);assert.equal(audit.reais.comAlertas,0);assert.deepEqual(audit.reais.flags,{});
assert.equal(audit.ativas.comAlertas,1569);assert.equal(audit.autorais.comAlertas,1569);assert.equal(audit.autorais.total,3397);
const oldAudit=JSON.parse(await fs.readFile(path.join(baseline,'docs/auditoria-pedagogica-2e2-pt/resumo.json'),'utf8'));
for(const k of ['autorais','arquivadas','soEstudo'])assert.deepEqual(audit[k],oldAudit[k],k);
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const cols=Object.keys(changes[0]);await fs.writeFile(path.join(out,'alteracoes-de-fundamentos.csv'),'\ufeff'+[cols.join(';'),...changes.map(r=>cols.map(c=>csv(r[c])).join(';'))].join('\r\n'));
const summary={fase:'2E.3',fundamentosAmpliados:changes.length,questoesComparadas:totalCompared,comentariosEditoriaisPreservados:commentsPreserved,questoesEditoriaisAnteriores:stats.reduce((s,x)=>s+x.questoesEditoriaisPreservadas,0),gabaritosAlterados:0,comentariosAlterados:0,demaisCamposAlterados:0,textosBasePTPreservados:26,alertasReaisAntes:11,alertasReaisDepois:0,alertasAutoraisRestantes:1569,testeBanco:bankTests,testeSimulado:simTests,disciplinas:stats};
assert.equal(bankTests,22);assert.equal(simTests,22);
await fs.writeFile(path.join(out,'entrega.json'),JSON.stringify(summary,null,2)+'\n');
console.log('ENTREGA '+JSON.stringify(summary,null,2));
