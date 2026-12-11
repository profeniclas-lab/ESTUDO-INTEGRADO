import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {QUESTIONS,ORIGINAL_QUESTIONS,questionsForModule} from '../disciplinas/pt/js/data/questions.js';
import {EDITORIAL_REAL_PT,applyEditorialRealPt} from '../disciplinas/pt/js/data/editorial/real-editorial-2e2.js';
import {createInitialState} from '../disciplinas/pt/js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../disciplinas/pt/js/features/banco-questoes.js';
import {renderSimuladoCorrection} from '../disciplinas/pt/js/core/simulado-correction.js';
import {inspectFeedback,runAudit} from './audit-pedagogical-2e.mjs';
import {PT_TEXTOS_BASE,getTextoBase} from '../disciplinas/pt/js/data/portugues/textos-base.js';
import {isQuestionContextAvailable,renderQuestionContext} from '../disciplinas/pt/js/core/question-context.js';
const baseline=path.resolve('baseline-2e2-pt');
const at=(dir,p)=>import(pathToFileURL(path.resolve(dir,p)).href);
const old=(await at(baseline,'disciplinas/pt/js/data/questions.js')).QUESTIONS;
const isReal=q=>q.tipo==='REAL'||q.origem==='REAL';
const real=old.filter(isReal),targets=real.filter(q=>inspectFeedback(q).length>0);
assert.equal(old.length,714);assert.equal(real.length,154);assert.equal(targets.length,40);
const oldTexts=(await at(baseline,'disciplinas/pt/js/data/portugues/textos-base.js')).PT_TEXTOS_BASE;
assert.deepEqual(PT_TEXTOS_BASE,oldTexts);
for(const t of Object.values(PT_TEXTOS_BASE))for(const b of t.blocos??[])if(b.tipo==='imagem'&&b.obrigatoria)await fs.access(path.resolve('disciplinas/pt',b.src));
assert.equal(real.filter(q=>inspectFeedback(q).some(f=>f.flag==='comentario_curto')).length,38);
assert.equal(EDITORIAL_REAL_PT.size,40);
assert.deepEqual([...EDITORIAL_REAL_PT.keys()].sort(),targets.map(q=>q.id).sort());
assert.deepEqual(ORIGINAL_QUESTIONS,old);assert.equal(QUESTIONS.length,714);
assert.deepEqual(QUESTIONS.map(q=>q.id),old.map(q=>q.id));
const changed=[],comments=[],residual=[];
for(let i=0;i<QUESTIONS.length;i++){
 const q=QUESTIONS[i],prior=old[i],p=EDITORIAL_REAL_PT.get(q.id);
 if(!p){assert.deepEqual(q,prior);continue;}
 assert.deepEqual(p.expected,prior);
 const {optionComments:before,...restOld}=prior;
 const {optionComments:after,...restNew}=q;
 assert.deepEqual(restNew,restOld,q.id);assert.deepEqual(after,p.optionComments);
 assert.equal(after.length,q.options.length);assert.equal(new Set(after).size,after.length);
 assert.equal(questionsForModule(q.moduleId).find(x=>x.id===q.id),q);
 const findings=inspectFeedback(q);assert.ok(findings.every(f=>f.campo==='explanation'&&f.flag==='fundamento_curto'),q.id);
 findings.forEach(f=>residual.push({id:q.id,campo:f.campo,flag:f.flag,texto:f.texto,motivo:'Fundamento original mantido por requisito de preservação; definições ampliadas nos comentários.'}));
 for(const im of q.imagens??[])if(im.obrigatoria)await fs.access(path.resolve('disciplinas/pt',im.src));
 changed.push({id:q.id,modulo:q.moduleId,loteEditorial:p.loteEditorial,loteOrigem:q.revisao?.lote??'',gabaritoOriginal:q.revisao?.gabaritoDocumental??q.gabaritoOriginal??q.fonte?.gabaritoInformado??'',answer:q.answer,status:q.revisao?.status??q.fonte?.situacaoGabarito??'',alertasAnteriores:[...new Set(inspectFeedback(prior).map(f=>f.flag))].join('|'),alertasResiduais:findings.map(f=>f.flag).join('|'),alternativas:q.options.length,alteracao:'optionComments na projeção editorial; demais campos idênticos'});
 after.forEach((comment,j)=>{assert.notEqual(comment,before[j],q.id);comments.push({id:q.id,modulo:q.moduleId,loteEditorial:p.loteEditorial,alternativa:String.fromCharCode(65+j),correta:j===q.answer?'sim':'não',textoAlternativa:q.options[j],comentarioAnterior:before[j],comentarioNovo:comment});});
}
assert.equal(changed.length,40);assert.equal(comments.length,197);
assert.equal(residual.length,9);assert.deepEqual(residual.map(q=>q.id).sort(),targets.filter(q=>inspectFeedback(q).some(f=>f.flag==='fundamento_curto')).map(q=>q.id).sort());
for(const [lote,n] of [[1,13],[2,17],[3,10]])assert.equal(changed.filter(q=>q.loteEditorial===lote).length,n);
const bad=ORIGINAL_QUESTIONS.map(q=>EDITORIAL_REAL_PT.has(q.id)?{...q,answer:(q.answer+1)%q.options.length}:q);
assert.throws(()=>applyEditorialRealPt(bad),/incompatível/);
assert.throws(()=>applyEditorialRealPt(ORIGINAL_QUESTIONS.filter(q=>!EDITORIAL_REAL_PT.has(q.id))),/órfã/);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
let bankTests=0,simTests=0;
for(const {id} of changed){
 const q=byId.get(id),wrong=(q.answer+1)%q.options.length;
 assert.ok(isQuestionContextAvailable(q),id);
 if(q.textoBaseId)assert.ok(getTextoBase(q.textoBaseId),id);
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
  if(q.textoBaseId||q.textoBase){const context=renderQuestionContext(q);assert.ok(context&&main.innerHTML.includes(context),id);assert.ok(correction.includes(context),id);}
  for(const j of order){assert.ok(main.innerHTML.includes(esc(q.optionComments[j])),id);assert.ok(correction.includes(esc(q.optionComments[j])),id);}
  assert.ok(main.innerHTML.includes(esc(q.explanation)),id);assert.ok(correction.includes(esc(q.explanation)),id);
  assert.doesNotMatch(main.innerHTML,/Comentário individual ainda não disponível/);
  assert.doesNotMatch(correction,/Comentário individual ainda não disponível/);
  for(const im of q.imagens??[])if(im.obrigatoria){assert.ok(main.innerHTML.includes(esc(im.src)),id);assert.ok(correction.includes(esc(im.src)),id);}
  bankTests++;simTests++;
 }
}
for(const [dir,n] of [['.',1260],['disciplinas/inf',679],['disciplinas/const',854],['disciplinas/mat',1053]]){
 const a=await at(process.cwd(),dir+'/js/data/questions.js'),b=await at(baseline,dir+'/js/data/questions.js');
 assert.equal((a.ACTIVE_QUESTIONS??a.QUESTIONS).length,n);assert.deepEqual(a.ACTIVE_QUESTIONS??a.QUESTIONS,b.ACTIVE_QUESTIONS??b.QUESTIONS);
 assert.deepEqual(a.ALL_QUESTION_VERSIONS,b.ALL_QUESTION_VERSIONS);assert.deepEqual(a.STUDY_ONLY_REAL_QUESTIONS,b.STUDY_ONLY_REAL_QUESTIONS);
}
const out='docs/auditoria-pedagogica-2e2-pt';const audit=await runAudit(process.cwd(),path.resolve(out));
assert.equal(audit.ativas.total,4560);assert.equal(audit.reais.total,1163);assert.equal(audit.reais.comAlertas,11);assert.equal(audit.ativas.comAlertas,1580);
const portugues=audit.disciplinas.find(x=>x.id==='pt').reais;
assert.equal(portugues.comAlertas,9);assert.deepEqual(portugues.flags,{fundamento_curto:9});assert.deepEqual(audit.reais.flags,{fundamento_curto:11});assert.equal(audit.disciplinas.find(x=>x.id==='const').reais.comAlertas,1);assert.equal(audit.disciplinas.find(x=>x.id==='inf').reais.comAlertas,1);assert.equal(audit.reais.flags.formula_generica??0,0);
assert.equal(audit.disciplinas.find(x=>x.id==='mat').reais.comAlertas,0);assert.equal(audit.disciplinas.find(x=>x.id==='adm').reais.comAlertas,0);
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const writeCsv=async(name,rows)=>{const cols=Object.keys(rows[0]);await fs.writeFile(path.join(out,name),'\ufeff'+[cols.join(';'),...rows.map(r=>cols.map(c=>csv(r[c])).join(';'))].join('\r\n'));};
await writeCsv('alteracoes-por-questao.csv',changed);await writeCsv('alteracoes-por-alternativa.csv',comments);await writeCsv('alertas-residuais-pt.csv',residual);
const summary={fase:'2E.2',disciplina:'PT',questoesRevisadas:changed.length,comentariosRevisados:comments.length,questoesReaisSemAlteracao:114,questoesAutoraisPreservadas:560,questoesAtivas:714,questoesReais:154,gabaritosAlterados:0,idsAlterados:0,demaisCamposAlterados:0,alertasReaisPTAntes:40,alertasReaisPTDepois:9,questoesComComentariosCurtosAntes:38,questoesComComentariosCurtosDepois:0,alertasDeComentariosPTDepois:0,alertasReaisProjetoDepois:11,textosBasePreservados:Object.keys(PT_TEXTOS_BASE).length,testeBanco:bankTests,testeSimulado:simTests,sha256Original:createHash('sha256').update(JSON.stringify(old)).digest('hex'),lotes:[1,2,3].map(lote=>({lote,questoes:changed.filter(q=>q.loteEditorial===lote).length,comentarios:comments.filter(q=>q.loteEditorial===lote).length})),residual};
await fs.writeFile(path.join(out,'entrega.json'),JSON.stringify(summary,null,2)+'\n');
console.log('ENTREGA '+JSON.stringify(summary,null,2));
