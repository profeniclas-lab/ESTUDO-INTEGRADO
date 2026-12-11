import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {QUESTIONS,ORIGINAL_QUESTIONS,questionsForModule} from '../disciplinas/const/js/data/questions.js';
import {EDITORIAL_REAL_CONST,applyEditorialRealConst} from '../disciplinas/const/js/data/editorial/real-editorial-2e2.js';
import {createInitialState} from '../disciplinas/const/js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../disciplinas/const/js/features/banco-questoes.js';
import {renderSimuladoCorrection} from '../disciplinas/const/js/core/simulado-correction.js';
import {inspectFeedback,runAudit} from './audit-pedagogical-2e.mjs';
const baseline=path.resolve('baseline-2e2-const');
const at=(dir,p)=>import(pathToFileURL(path.resolve(dir,p)).href);
const old=(await at(baseline,'disciplinas/const/js/data/questions.js')).QUESTIONS;
const isReal=q=>q.tipo==='REAL'||q.origem==='REAL';
const real=old.filter(isReal),targets=real.filter(q=>inspectFeedback(q).length>0);
assert.equal(old.length,854);assert.equal(real.length,234);assert.equal(targets.length,45);
assert.equal(real.filter(q=>inspectFeedback(q).some(f=>f.flag==='comentario_repetido_na_questao')).length,4);
assert.equal(EDITORIAL_REAL_CONST.size,45);
assert.deepEqual([...EDITORIAL_REAL_CONST.keys()].sort(),targets.map(q=>q.id).sort());
assert.deepEqual(ORIGINAL_QUESTIONS,old);assert.equal(QUESTIONS.length,854);
assert.deepEqual(QUESTIONS.map(q=>q.id),old.map(q=>q.id));
const changed=[],comments=[],residual=[];
for(let i=0;i<QUESTIONS.length;i++){
 const q=QUESTIONS[i],prior=old[i],p=EDITORIAL_REAL_CONST.get(q.id);
 if(!p){assert.deepEqual(q,prior);continue;}
 assert.deepEqual(p.expected,prior);
 const {optionComments:before,...restOld}=prior;
 const {optionComments:after,...restNew}=q;
 assert.deepEqual(restNew,restOld,q.id);assert.deepEqual(after,p.optionComments);
 assert.equal(after.length,q.options.length);assert.equal(new Set(after).size,after.length);
 assert.equal(questionsForModule(q.moduleId).find(x=>x.id===q.id),q);
 const findings=inspectFeedback(q);assert.ok(findings.every(f=>f.campo==='explanation'&&f.flag==='fundamento_curto'),q.id);
 findings.forEach(f=>residual.push({id:q.id,campo:f.campo,flag:f.flag,texto:f.texto,motivo:'Fundamento original mantido por requisito de preservação; definições ampliadas nos comentários.'}));
 for(const im of q.imagens??[])if(im.obrigatoria)await fs.access(path.resolve('disciplinas/const',im.src));
 changed.push({id:q.id,modulo:q.moduleId,loteEditorial:p.loteEditorial,loteOrigem:q.id.match(/-L(\d+)-/)?.[1]??'',gabaritoOriginal:q.gabaritoOriginal??q.fonte?.gabaritoInformado??'',answer:q.answer,status:q.revisao?.status??q.fonte?.situacaoGabarito??'',alertasAnteriores:[...new Set(inspectFeedback(prior).map(f=>f.flag))].join('|'),alertasResiduais:findings.map(f=>f.flag).join('|'),alternativas:q.options.length,alteracao:'optionComments na projeção editorial; demais campos idênticos'});
 after.forEach((comment,j)=>{assert.notEqual(comment,before[j],q.id);comments.push({id:q.id,modulo:q.moduleId,loteEditorial:p.loteEditorial,alternativa:String.fromCharCode(65+j),correta:j===q.answer?'sim':'não',textoAlternativa:q.options[j],comentarioAnterior:before[j],comentarioNovo:comment});});
}
assert.equal(changed.length,45);assert.equal(comments.length,213);
assert.equal(residual.length,1);assert.equal(residual[0].id,'Q-REAL-CONST-04-L05-CRMV2026-067');
for(const [lote,n] of [['02',1],['04',8],['05',12],['06',4],['07',5],['08',1],['10',5],['11',9]])assert.equal(changed.filter(q=>q.loteOrigem===lote).length,n);
const bad=ORIGINAL_QUESTIONS.map(q=>EDITORIAL_REAL_CONST.has(q.id)?{...q,answer:(q.answer+1)%q.options.length}:q);
assert.throws(()=>applyEditorialRealConst(bad),/incompatível/);
assert.throws(()=>applyEditorialRealConst(ORIGINAL_QUESTIONS.filter(q=>!EDITORIAL_REAL_CONST.has(q.id))),/órfã/);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
let bankTests=0,simTests=0;
for(const {id} of changed){
 const q=byId.get(id),wrong=(q.answer+1)%q.options.length;
 for(const selected of [q.answer,wrong]){
  const state=createInitialState();assert.ok(updateBankFilter(state,'origem','real'));assert.ok(startBankSession(state));
  const session=state.progress.questionBank.session;session.cursor=session.ids.indexOf(id);assert.ok(session.cursor>=0,id);
  const order=q.options.map((_,i)=>i);if(q.type!=='ce'&&q.embaralharAlternativas!==false)order.reverse();session.orders[id]=order;
  const main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
  renderQuestionBank(main,state);assert.doesNotMatch(main.innerHTML,/CORREÇÃO IMEDIATA/);
  assert.ok(answerBankQuestion(state,id,selected),id);
  assert.ok(assessBankQuestion(state,id,selected===q.answer?'seguro':'interpretacao'),id);
  renderQuestionBank(main,state);assert.match(main.innerHTML,selected===q.answer?/Você acertou!/:/Vamos revisar esta questão/);
  const correction=renderSimuladoCorrection({finishedAt:'2026-12-11T00:00:00Z',ids:[id],answers:{[id]:selected},orders:{[id]:order}},byId);
  assert.match(correction,selected===q.answer?/Questão 1 — Acerto/:/Questão 1 — Erro/);
  for(const j of order){assert.ok(main.innerHTML.includes(esc(q.optionComments[j])),id);assert.ok(correction.includes(esc(q.optionComments[j])),id);}
  assert.ok(main.innerHTML.includes(esc(q.explanation)),id);assert.ok(correction.includes(esc(q.explanation)),id);
  assert.doesNotMatch(main.innerHTML,/Comentário individual ainda não disponível/);
  assert.doesNotMatch(correction,/Comentário individual ainda não disponível/);
  for(const im of q.imagens??[])if(im.obrigatoria){assert.ok(main.innerHTML.includes(esc(im.src)),id);assert.ok(correction.includes(esc(im.src)),id);}
  bankTests++;simTests++;
 }
}
for(const [dir,n] of [['.',1260],['disciplinas/inf',679],['disciplinas/pt',714],['disciplinas/mat',1053]]){
 const a=await at(process.cwd(),dir+'/js/data/questions.js'),b=await at(baseline,dir+'/js/data/questions.js');
 assert.equal((a.ACTIVE_QUESTIONS??a.QUESTIONS).length,n);assert.deepEqual(a.ACTIVE_QUESTIONS??a.QUESTIONS,b.ACTIVE_QUESTIONS??b.QUESTIONS);
 assert.deepEqual(a.ALL_QUESTION_VERSIONS,b.ALL_QUESTION_VERSIONS);assert.deepEqual(a.STUDY_ONLY_REAL_QUESTIONS,b.STUDY_ONLY_REAL_QUESTIONS);
}
const out='docs/auditoria-pedagogica-2e2-const';const audit=await runAudit(process.cwd(),path.resolve(out));
assert.equal(audit.ativas.total,4560);assert.equal(audit.reais.total,1163);assert.equal(audit.reais.comAlertas,42);assert.equal(audit.ativas.comAlertas,1611);
const constitucional=audit.disciplinas.find(x=>x.id==='const').reais;
assert.equal(constitucional.comAlertas,1);assert.deepEqual(constitucional.flags,{fundamento_curto:1});assert.equal(audit.disciplinas.find(x=>x.id==='inf').reais.comAlertas,1);assert.equal(audit.reais.flags.formula_generica??0,0);
assert.equal(audit.disciplinas.find(x=>x.id==='mat').reais.comAlertas,0);assert.equal(audit.disciplinas.find(x=>x.id==='adm').reais.comAlertas,0);
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const writeCsv=async(name,rows)=>{const cols=Object.keys(rows[0]);await fs.writeFile(path.join(out,name),'\ufeff'+[cols.join(';'),...rows.map(r=>cols.map(c=>csv(r[c])).join(';'))].join('\r\n'));};
await writeCsv('alteracoes-por-questao.csv',changed);await writeCsv('alteracoes-por-alternativa.csv',comments);await writeCsv('alertas-residuais-const.csv',residual);
const summary={fase:'2E.2',disciplina:'CONST',questoesRevisadas:changed.length,comentariosRevisados:comments.length,questoesReaisSemAlteracao:189,questoesAutoraisPreservadas:620,questoesAtivas:854,questoesReais:234,gabaritosAlterados:0,idsAlterados:0,demaisCamposAlterados:0,alertasReaisCONSTAntes:45,alertasReaisCONSTDepois:1,questoesComComentariosRepetidosAntes:4,questoesComComentariosRepetidosDepois:0,alertasDeComentariosCONSTDepois:0,alertasReaisProjetoDepois:42,testeBanco:bankTests,testeSimulado:simTests,sha256Original:createHash('sha256').update(JSON.stringify(old)).digest('hex'),lotes:[1,2,3,4].map(lote=>({lote,questoes:changed.filter(q=>q.loteEditorial===lote).length,comentarios:comments.filter(q=>q.loteEditorial===lote).length})),residual};
await fs.writeFile(path.join(out,'entrega.json'),JSON.stringify(summary,null,2)+'\n');
console.log('ENTREGA '+JSON.stringify(summary,null,2));
