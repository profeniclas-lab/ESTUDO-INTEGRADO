import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import * as mat from '../disciplinas/mat/js/data/questions.js';
import {EDITORIAL_REAL_MAT_RAC,applyEditorialReal} from '../disciplinas/mat/js/data/editorial/real-editorial-2e2.js';
import {assertRealQuestion} from '../disciplinas/mat/js/core/real-question-contract.js';
import {isQuestionContextAvailable} from '../disciplinas/mat/js/core/question-context.js';
import {questionImages} from '../disciplinas/mat/js/core/question-media.js';
import {createInitialState} from '../disciplinas/mat/js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../disciplinas/mat/js/features/banco-questoes.js';
import {renderSimuladoCorrection} from '../disciplinas/mat/js/core/simulado-correction.js';
import {inspectFeedback,runAudit} from './audit-pedagogical-2e.mjs';
const baseline=path.resolve('baseline-2e2');
const at=(dir,p)=>import(pathToFileURL(path.resolve(dir,p)).href);
const old=await at(baseline,'disciplinas/mat/js/data/questions.js');
const oldReal=old.ACTIVE_REAL_QUESTIONS;
const targets=oldReal.filter(q=>inspectFeedback(q).length>0);
assert.equal(oldReal.length,113);assert.equal(targets.length,107);
assert.equal(EDITORIAL_REAL_MAT_RAC.size,107);
assert.deepEqual([...EDITORIAL_REAL_MAT_RAC.keys()].sort(),targets.map(q=>q.id).sort());
assert.equal(targets.filter(q=>q.id.startsWith('Q-REAL-MAT-')).length,70);
assert.equal(targets.filter(q=>q.id.startsWith('Q-REAL-RAC-')).length,37);
assert.deepEqual(mat.ORIGINAL_ACTIVE_REAL_QUESTIONS,oldReal);
assert.deepEqual(mat.ORIGINAL_ALL_QUESTION_VERSIONS,old.ALL_QUESTION_VERSIONS);
assert.deepEqual(mat.QUESTIONS,old.QUESTIONS);
assert.deepEqual(mat.ACTIVE_AUTHORIAL_QUESTIONS,old.ACTIVE_AUTHORIAL_QUESTIONS);
assert.deepEqual(mat.ALL_AUTHORIAL_VERSIONS,old.ALL_AUTHORIAL_VERSIONS);
assert.deepEqual(mat.STUDY_ONLY_REAL_QUESTIONS,old.STUDY_ONLY_REAL_QUESTIONS);
assert.equal(mat.STUDY_ONLY_REAL_QUESTIONS.length,4);
const archived=m=>{const active=new Set(m.ACTIVE_QUESTIONS.map(q=>q.id));return m.ALL_QUESTION_VERSIONS.filter(q=>!active.has(q.id));};
assert.deepEqual(archived(mat),archived(old));assert.equal(archived(mat).length,53);
assert.equal(mat.ACTIVE_QUESTIONS.length,1053);
assert.equal(mat.ALL_QUESTION_VERSIONS.length,old.ALL_QUESTION_VERSIONS.length);
assert.deepEqual(mat.ACTIVE_QUESTIONS.map(q=>q.id),old.ACTIVE_QUESTIONS.map(q=>q.id));
assert.deepEqual(mat.ALL_QUESTION_VERSIONS.map(q=>q.id),old.ALL_QUESTION_VERSIONS.map(q=>q.id));
const changed=[],comments=[];
for(let i=0;i<mat.ACTIVE_REAL_QUESTIONS.length;i++){
 const q=mat.ACTIVE_REAL_QUESTIONS[i],prior=oldReal[i],p=EDITORIAL_REAL_MAT_RAC.get(q.id);
 assertRealQuestion(q);assert.ok(isQuestionContextAvailable(q),q.id);
 for(const im of questionImages(q))if(im.obrigatoria)await fs.access(path.resolve('disciplinas/mat',im.src));
 assert.equal(mat.questionById(q.id),q);
 if(!p){assert.deepEqual(q,prior);continue;}
 assert.deepEqual(p.expected,prior);
 const {optionComments:before,...restOld}=prior;
 const {optionComments:after,...restNew}=q;
 assert.deepEqual(restNew,restOld,q.id);assert.deepEqual(after,p.optionComments);
 assert.equal(after.length,q.options.length);
 assert.equal(new Set(after).size,after.length);
 assert.deepEqual(inspectFeedback(q),[],q.id);
 changed.push({id:q.id,modulo:q.moduleId,loteEditorial:p.loteEditorial,loteOrigem:q.id.match(/-L(\d+)-/)[1],gabaritoDocumental:q.revisao.gabaritoOficial,answer:q.answer,status:q.revisao.status,alertasAnteriores:[...new Set(inspectFeedback(prior).map(f=>f.flag))].join('|'),alternativas:q.options.length,alteracao:'optionComments na projeção editorial; demais campos idênticos'});
 after.forEach((comment,j)=>{assert.notEqual(comment,before[j],q.id);comments.push({id:q.id,modulo:q.moduleId,loteEditorial:p.loteEditorial,alternativa:String.fromCharCode(65+j),correta:j===q.answer?'sim':'não',textoAlternativa:q.options[j],comentarioAnterior:before[j],comentarioNovo:comment});});
}
assert.equal(changed.length,107);assert.equal(comments.length,473);
const bad=mat.ORIGINAL_ACTIVE_REAL_QUESTIONS.map(q=>EDITORIAL_REAL_MAT_RAC.has(q.id)?{...q,answer:(q.answer+1)%q.options.length}:q);
assert.throws(()=>applyEditorialReal(bad),/incompatível/);
assert.throws(()=>applyEditorialReal(mat.ORIGINAL_ACTIVE_REAL_QUESTIONS.filter(q=>!EDITORIAL_REAL_MAT_RAC.has(q.id))),/órfã/);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let bankTests=0,simTests=0;
for(const {id} of changed){
 const q=mat.questionById(id),wrong=(q.answer+1)%q.options.length;
 for(const selected of [q.answer,wrong]){
  const state=createInitialState();assert.ok(updateBankFilter(state,'origem','real'));assert.ok(startBankSession(state));
  const session=state.progress.questionBank.session;session.cursor=session.ids.indexOf(id);assert.ok(session.cursor>=0,id);
  const order=q.options.map((_,i)=>i);if(q.type!=='ce'&&q.embaralharAlternativas!==false)order.reverse();session.orders[id]=order;
  const main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
  renderQuestionBank(main,state);assert.doesNotMatch(main.innerHTML,/CORREÇÃO IMEDIATA/);
  assert.ok(answerBankQuestion(state,id,selected),id);
  assert.ok(assessBankQuestion(state,id,selected===q.answer?'seguro':'interpretacao'),id);
  renderQuestionBank(main,state);assert.match(main.innerHTML,selected===q.answer?/Você acertou!/:/Vamos revisar esta questão/);
  const correction=renderSimuladoCorrection({finishedAt:'2026-12-11T00:00:00Z',ids:[id],answers:{[id]:selected},orders:{[id]:order}},new Map([[id,q]]));
  assert.match(correction,selected===q.answer?/Questão 1 — Acerto/:/Questão 1 — Erro/);
  for(const j of order){assert.ok(main.innerHTML.includes(esc(q.optionComments[j])),id);assert.ok(correction.includes(esc(q.optionComments[j])),id);}
  assert.ok(main.innerHTML.includes(esc(q.explanation)),id);assert.ok(correction.includes(esc(q.explanation)),id);
  assert.doesNotMatch(main.innerHTML,/Comentário individual ainda não disponível/);
  assert.doesNotMatch(correction,/Comentário individual ainda não disponível/);
  for(const im of questionImages(q))if(im.obrigatoria){assert.ok(main.innerHTML.includes(esc(im.src)),id);assert.ok(correction.includes(esc(im.src)),id);}
  bankTests++;simTests++;
 }
}
for(const [dir,n] of [['.',1260],['disciplinas/const',854],['disciplinas/pt',714],['disciplinas/inf',679]]){
 const a=await at(process.cwd(),dir+'/js/data/questions.js'),b=await at(baseline,dir+'/js/data/questions.js');
 assert.equal((a.ACTIVE_QUESTIONS??a.QUESTIONS).length,n);assert.deepEqual(a.ACTIVE_QUESTIONS??a.QUESTIONS,b.ACTIVE_QUESTIONS??b.QUESTIONS);
 assert.deepEqual(a.ALL_QUESTION_VERSIONS,b.ALL_QUESTION_VERSIONS);
 assert.deepEqual(a.STUDY_ONLY_REAL_QUESTIONS,b.STUDY_ONLY_REAL_QUESTIONS);
}
const out='docs/auditoria-pedagogica-2e2';const audit=await runAudit(process.cwd(),path.resolve(out));
assert.equal(audit.ativas.total,4560);assert.equal(audit.reais.total,1163);assert.equal(audit.reais.comAlertas,129);assert.equal(audit.ativas.comAlertas,1698);
assert.equal(audit.disciplinas.find(x=>x.id==='mat').reais.comAlertas,0);
assert.equal(audit.disciplinas.find(x=>x.id==='adm').reais.comAlertas,0);
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const writeCsv=async(name,rows)=>{const cols=Object.keys(rows[0]);await fs.writeFile(path.join(out,name),'\ufeff'+[cols.join(';'),...rows.map(r=>cols.map(c=>csv(r[c])).join(';'))].join('\r\n'));};
await writeCsv('alteracoes-por-questao.csv',changed);await writeCsv('alteracoes-por-alternativa.csv',comments);
const summary={fase:'2E.2',disciplina:'MAT/RAC',questoesRevisadas:changed.length,comentariosRevisados:comments.length,matematica:70,raciocinioLogico:37,questoesReaisSemAlteracao:6,questoesAtivas:1053,questoesReais:113,versoesArquivadasPreservadas:53,questoesSoEstudoPreservadas:4,gabaritosAlterados:0,idsAlterados:0,demaisCamposAlterados:0,alertasReaisMATAntes:107,alertasReaisMATDepois:0,alertasReaisProjetoDepois:129,testeBanco:bankTests,testeSimulado:simTests,sha256RealOriginal:createHash('sha256').update(JSON.stringify(oldReal)).digest('hex'),lotes:[1,2,3,4,5,6].map(lote=>({lote,questoes:changed.filter(q=>q.loteEditorial===lote).length,comentarios:comments.filter(q=>q.loteEditorial===lote).length}))};
await fs.writeFile(path.join(out,'entrega.json'),JSON.stringify(summary,null,2)+'\n');
console.log('ENTREGA '+JSON.stringify(summary,null,2));
