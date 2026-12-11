import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {QUESTIONS,ORIGINAL_QUESTIONS} from '../js/data/questions.js';
import {EDITORIAL_ADM,applyEditorialADM} from '../js/data/editorial/adm-editorial.js';
import {REAL_LOTE_03} from '../js/data/administracao/questoes-reais-lote03.js';
import {REAL_LOTE_04} from '../js/data/administracao/questoes-reais-lote04.js';
import {REAL_LOTE_05} from '../js/data/administracao/questoes-reais-lote05.js';
import {REAL_LOTE_06} from '../js/data/administracao/questoes-reais-lote06.js';
import {REAL_LOTE_07} from '../js/data/administracao/questoes-reais-lote07.js';
import {REAL_LOTE_08} from '../js/data/administracao/questoes-reais-lote08.js';
import {REAL_LOTE_09} from '../js/data/administracao/questoes-reais-lote09.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderSimuladoCorrection} from '../js/core/simulado-correction.js';
import {inspectFeedback,runAudit} from './audit-pedagogical-2e.mjs';
const baseline=path.resolve('baseline-2e');
const at=(dir,p)=>import(pathToFileURL(path.resolve(dir,p)).href);
const prior=(await at(baseline,'js/data/questions.js')).QUESTIONS;
assert.deepEqual(ORIGINAL_QUESTIONS,prior);
assert.equal(QUESTIONS.length,1260);assert.equal(EDITORIAL_ADM.size,366);
const originById=new Map([[3,REAL_LOTE_03],[4,REAL_LOTE_04],[5,REAL_LOTE_05],[6,REAL_LOTE_06.filter(q=>q.optionComments===undefined)],[7,REAL_LOTE_07],[8,REAL_LOTE_08],[9,REAL_LOTE_09]].flatMap(([lot,items])=>items.map(q=>[q.id,lot])));
assert.deepEqual([...EDITORIAL_ADM.keys()].sort(),[...originById.keys()].sort());
const last=(await at(path.resolve('baseline-2e1'),'js/data/questions.js')).QUESTIONS;
for(let i=0;i<last.length;i++){const q=last[i];if(originById.get(q.id)!==9)assert.deepEqual(QUESTIONS[i],q,'Regressão da entrega anterior: '+q.id);}

const changed=[],newComments=[];
for(let i=0;i<QUESTIONS.length;i++){
 const q=QUESTIONS[i],old=prior[i],patch=EDITORIAL_ADM.get(q.id);
 if(!patch){assert.deepEqual(q,old);continue;}
 assert.equal(old.optionComments,undefined);
 const {optionComments,...rest}=q;assert.deepEqual(rest,old);assert.deepEqual(optionComments,patch.optionComments);
 assert.equal(optionComments.length,q.options.length);
 assert.ok(optionComments.every(c=>c.trim().split(/\s+/).length>=10),q.id);
 assert.equal(new Set(optionComments).size,q.options.length);
 assert.ok(!inspectFeedback(q).some(x=>['comentario_ausente','comentarios_parciais','todos_comentarios_ausentes','possivel_circularidade'].includes(x.flag)),q.id);
 changed.push({id:q.id,modulo:q.moduleId,loteEditorial:patch.lote,loteOrigem:originById.get(q.id),gabaritoOriginal:q.gabaritoOriginal,answer:q.answer,alternativas:q.options.length,alteracao:'optionComments adicionados; demais campos idênticos'});
 optionComments.forEach((comment,index)=>newComments.push({id:q.id,modulo:q.moduleId,loteEditorial:patch.lote,loteOrigem:originById.get(q.id),alternativa:String.fromCharCode(65+index),correta:index===q.answer?'sim':'não',textoAlternativa:q.options[index],comentarioAnterior:'',comentarioNovo:comment}));
}
assert.equal(changed.length,366);assert.equal(newComments.length,1730);
assert.equal(changed.filter(x=>x.loteOrigem===4).length,39);assert.equal(changed.filter(x=>x.loteOrigem===5).length,47);
assert.equal(newComments.filter(x=>x.loteOrigem===4).length,187);assert.equal(newComments.filter(x=>x.loteOrigem===5).length,235);
assert.equal(changed.filter(x=>x.loteOrigem===6).length,36);assert.equal(changed.filter(x=>x.loteOrigem===7).length,40);
assert.equal(newComments.filter(x=>x.loteOrigem===6).length,180);assert.equal(newComments.filter(x=>x.loteOrigem===7).length,178);
assert.equal(changed.filter(x=>x.loteOrigem===8).length,46);assert.equal(newComments.filter(x=>x.loteOrigem===8).length,198);
assert.equal(changed.filter(x=>x.loteOrigem===9).length,97);assert.equal(newComments.filter(x=>x.loteOrigem===9).length,456);
const realADM=QUESTIONS.filter(q=>q.tipo==='REAL'||q.origem==='REAL');assert.equal(realADM.length,503);
for(const q of realADM){assert.equal(q.optionComments?.length,q.options.length,q.id);assert.ok(q.optionComments.every(c=>typeof c==='string'&&c.trim()),q.id);}
const missingPrior=prior.filter(q=>(q.tipo==='REAL'||q.origem==='REAL')&&q.optionComments===undefined);assert.equal(missingPrior.length,366);assert.deepEqual(missingPrior.map(q=>q.id).sort(),[...EDITORIAL_ADM.keys()].sort());
assert.equal(REAL_LOTE_06.filter(q=>q.optionComments!==undefined).length,45);
for(const original of REAL_LOTE_06.filter(q=>q.optionComments!==undefined))assert.deepEqual(QUESTIONS.find(q=>q.id===original.id),prior.find(q=>q.id===original.id));
const bad=ORIGINAL_QUESTIONS.map(q=>EDITORIAL_ADM.has(q.id)?{...q,answer:(q.answer+1)%q.options.length}:q);
assert.throws(()=>applyEditorialADM(bad),/incompatível/);
assert.throws(()=>applyEditorialADM(ORIGINAL_QUESTIONS.filter(q=>!EDITORIAL_ADM.has(q.id))),/órfã/);
for(const {id} of changed){
 const q=QUESTIONS.find(q=>q.id===id);
 const state=createInitialState();assert.ok(updateBankFilter(state,'origem','real'));assert.ok(startBankSession(state));
 const session=state.progress.questionBank.session;session.cursor=session.ids.indexOf(id);assert.ok(session.cursor>=0,id);
 assert.ok(answerBankQuestion(state,id,q.answer),id);assert.ok(assessBankQuestion(state,id,'seguro'),id);
 const main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
 renderQuestionBank(main,state);assert.match(main.innerHTML,/Você acertou!/);assert.doesNotMatch(main.innerHTML,/Comentário individual ainda não disponível/);
 const correction=renderSimuladoCorrection({finishedAt:'2026-12-10T00:00:00Z',ids:[id],answers:{[id]:q.answer},orders:{[id]:q.options.map((_,i)=>i).reverse()}},new Map([[id,q]]));
 for(const comment of q.optionComments){const escaped=comment.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));assert.ok(main.innerHTML.includes(escaped),id);assert.ok(correction.includes(escaped),id);}
}
for(const [dir,n] of [['disciplinas/const',854],['disciplinas/pt',714],['disciplinas/inf',679],['disciplinas/mat',1053]]){
 const a=await at(process.cwd(),dir+'/js/data/questions.js'),b=await at(baseline,dir+'/js/data/questions.js');
 assert.equal((a.ACTIVE_QUESTIONS??a.QUESTIONS).length,n);assert.deepEqual(a.ACTIVE_QUESTIONS??a.QUESTIONS,b.ACTIVE_QUESTIONS??b.QUESTIONS);
 assert.deepEqual(a.ALL_QUESTION_VERSIONS,b.ALL_QUESTION_VERSIONS);assert.deepEqual(a.STUDY_ONLY_REAL_QUESTIONS,b.STUDY_ONLY_REAL_QUESTIONS);
}
const out='docs/auditoria-pedagogica-2e1';const audit=await runAudit(process.cwd(),path.resolve(out));
assert.equal(audit.ativas.total,4560);assert.equal(audit.reais.total,1163);assert.equal(audit.disciplinas.find(x=>x.id==='adm').reais.semComentarios,0);
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const writeCsv=async(name,rows)=>{const cols=Object.keys(rows[0]);await fs.writeFile(path.join(out,name),'\ufeff'+[cols.join(';'),...rows.map(r=>cols.map(c=>csv(r[c])).join(';'))].join('\r\n'));};
await writeCsv('alteracoes-por-questao.csv',changed);await writeCsv('alteracoes-por-alternativa.csv',newComments);
const lotes=[];
for(let i=1;i<=9;i++){let nn=String(i).padStart(2,'0'),m=await at(process.cwd(),'js/data/administracao/questoes-reais-lote'+nn+'.js');let records=m['REAL_LOTE_'+nn];let active=records.map(r=>QUESTIONS.find(q=>q.id===r.id));lotes.push({lote:i,total:records.length,revisadasNestaFase:active.filter(q=>EDITORIAL_ADM.has(q.id)).length,pendentes:active.filter(q=>!q.optionComments?.length).length});}
const summary={fase:'2E.1',escopo:'lotes de origem 03–09; lotes editoriais 01–19',questoesNestaEntrega:97,comentariosNestaEntrega:456,questoesRevisadas:changed.length,comentariosAdicionados:newComments.length,gabaritosAlterados:0,enunciadosAlterados:0,alternativasAlteradas:0,demaisCamposAlterados:0,questoesAdmSemComentariosAntes:366,questoesAdmSemComentariosDepois:0,lotes,testeBanco:366,testeSimulado:366,questoesReaisAdmComComentariosCompletos:503,questoesOrigem06JaComentadasPreservadas:45,sha256Original:createHash('sha256').update(JSON.stringify(prior)).digest('hex')};
await fs.writeFile(path.join(out,'entrega.json'),JSON.stringify(summary,null,2)+'\n');
console.log('ENTREGA '+JSON.stringify(summary,null,2));
