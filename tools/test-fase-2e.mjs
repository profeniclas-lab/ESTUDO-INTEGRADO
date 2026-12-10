import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {isScorableQuestion,describeQuestion,commentOrNotice,makeOriginalOrder,originalAnswerLabel} from '../js/core/pedagogical-contract.js';
import {inspectFeedback,runAudit} from '../tools/audit-pedagogical-2e.mjs';
const root=process.cwd(),base=path.resolve(process.argv[2]||'baseline-2d');
const roots=[['adm','.',1260],['const','disciplinas/const',854],['pt','disciplinas/pt',714],['inf','disciplinas/inf',679],['mat','disciplinas/mat',1053]];
const at=(dir,p)=>import(pathToFileURL(path.join(dir,p)).href);
let total=0;const rows=[];
for(const [id,rel,count] of roots){
 const dir=path.resolve(root,rel),prior=path.resolve(base,rel);
 const q=await at(dir,'js/data/questions.js'),old=await at(prior,'js/data/questions.js'),active=q.ACTIVE_QUESTIONS??q.QUESTIONS;
 assert.equal(active.length,count);assert.deepEqual(active,old.ACTIVE_QUESTIONS??old.QUESTIONS);total+=active.length;
 for(const k of ['ALL_QUESTION_VERSIONS','STUDY_ONLY_REAL_QUESTIONS'])assert.deepEqual(q[k],old[k]);
 const [m,b,s,st,ex]=await Promise.all(['js/data/modules.js','js/features/banco-questoes.js','js/features/simulados.js','js/core/state.js','js/features/exercises.js'].map(p=>at(dir,p)));
 assert.deepEqual(m.validateCatalog(),[]);
 const ids=new Map(active.map(x=>[x.id,x]));
 for(const item of active){assert.ok(isScorableQuestion(item));assert.equal(describeQuestion(item,{discipline:id}).key,id+':'+item.id);}
 const state=st.createInitialState(),main={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
 assert.ok(b.updateBankFilter(state,'origem','real'));assert.ok(b.startBankSession(state));
 const session=state.progress.questionBank.session,neutral=new Set((q.STUDY_ONLY_REAL_QUESTIONS??[]).map(x=>x.id));
 assert.ok(session.ids.every(i=>ids.has(i)&&!neutral.has(i)));
 let question=ids.get(session.ids[0]);assert.ok(b.answerBankQuestion(state,question.id,question.answer));assert.ok(b.assessBankQuestion(state,question.id,'seguro'));b.renderQuestionBank(main,state);assert.match(main.innerHTML,/Você acertou!/);
 if(originalAnswerLabel(question))assert.match(main.innerHTML,/Gabarito documental/);
 if(id==='adm'){
  const missing=active.find(x=>x.tipo==='REAL'&&!x.optionComments&&x.id!==question.id);session.cursor=session.ids.indexOf(missing.id);assert.ok(session.cursor>=0);
  assert.ok(b.answerBankQuestion(state,missing.id,missing.answer));b.renderQuestionBank(main,state);assert.match(main.innerHTML,/Comentário individual ainda não disponível/);
 }
 const sim=st.createInitialState();assert.ok(s.startSimulado(sim,'todas',10).ok);
 const a=sim.progress.simulados.active;for(const i of a.ids){assert.ok(ids.has(i)&&!neutral.has(i));assert.ok(s.answerSimulado(sim,i,ids.get(i).answer));}
 assert.ok(s.finishSimulado(sim));assert.equal(a.correct,a.ids.length);s.renderSimulados(main,sim);assert.match(main.innerHTML,/Correção comentada/);
 assert.ok(ex.exercisePool(m.MODULES[0].id).length>0);
 rows.push({id,questoes:count,bancoReal:session.ids.length,simulado:a.ids.length,exercicio:'pool OK',dados:'idênticos'});
}
assert.equal(total,4560);
assert.deepEqual(makeOriginalOrder({type:'ce',options:['C','E']},()=>0),[0,1]);
assert.deepEqual(makeOriginalOrder({type:'classica',embaralharAlternativas:false,options:['A','B']},()=>0),[0,1]);
assert.match(commentOrNotice({options:['a']},0),/não disponível/);
assert.ok(inspectFeedback({options:['a','b'],explanation:'A',optionComments:['Errada porque a alternativa B é a correta','Correta']}).some(x=>x.flag==='possivel_circularidade'));
const audit=await runAudit(root);
assert.equal(audit.ativas.total,4560);assert.equal(audit.reais.total,1163);assert.equal(audit.autorais.total,3397);assert.equal(audit.arquivadas.total,53);assert.equal(audit.soEstudo.total,4);assert.equal(audit.disciplinas.find(x=>x.id==='adm').reais.semComentarios,366);
console.log('TESTES FASE 2E: '+JSON.stringify(rows));
