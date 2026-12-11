import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {isRealQuestion,isScorableQuestion} from '../js/core/pedagogical-contract.js';
import {inspectFeedback} from './audit-pedagogical-2e.mjs';
export const BASE_2F='59afb22f33638c57657252a61f447d8a7617a975';
export const DOC='docs/ampliacao-dificeis-2f';
export const WEIGHTS=Object.freeze({correcao:20,distratores:20,explicacoes:15,metodologia:15,dificuldade:15,originalidade:10,curriculo:5});
export const BARRIERS=['gabarito','conceito','ambiguidade','dificuldade','duplicidade','norma','comentarios','distratores','curriculo','origem'];
export const key=(d,id)=>d+':'+id;
export const id2f=(p)=>`Q-${p.subtopico}-2F-${String(p.numero).padStart(2,'0')}`;
export const marker=q=>/^Q-(?:ADM|AP|DA|POR|RED|INF|CONST|MAT|RAC)-\d{2}-\d{3}-2F-0[1-7]$/.test(q?.id||'');
export const norm=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export const signature=q=>norm(q.stem)+'|'+q.options.map(norm).sort().join('|');
const json=(root,p)=>fs.readFile(path.join(root,p),'utf8').then(JSON.parse);
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const same=(a,b)=>assert.deepEqual(a,b);
export function validateRubric(a){
 assert.ok(a&&a.notas&&a.impeditivos&&a.evidencias,'Auditoria individual ausente');
 same(Object.keys(a.notas).sort(),Object.keys(WEIGHTS).sort());same(Object.keys(a.evidencias).sort(),Object.keys(WEIGHTS).sort());same(Object.keys(a.impeditivos).sort(),[...BARRIERS].sort());
 let score=0;for(const [k,w] of Object.entries(WEIGHTS)){assert.ok(Number.isFinite(a.notas[k])&&a.notas[k]>=0&&a.notas[k]<=10,k);assert.ok(nonempty(a.evidencias[k]),k);score+=a.notas[k]*w/10;}
 for(const k of BARRIERS)assert.equal(a.impeditivos[k],false,'Falha impeditiva: '+k);
 assert.ok(score>=90,'Nota inferior a 90%');assert.equal(a.pontuacao,score);assert.ok(nonempty(a.resolucaoIndependente)&&nonempty(a.comparacaoOriginalidade)&&nonempty(a.revisor)&&/^\d{4}-\d{2}-\d{2}$/.test(a.data));
 return score;
}
export function validatePlan(plan,catalog,realByKey,allExisting){
 assert.equal(plan.base,BASE_2F);assert.equal(plan.meta,987);assert.equal(catalog.size,141);assert.equal(plan.questoes.length,987);assert.equal(plan.lotes.length,73);
 const batches=new Map(),mods=new Set(),pids=new Set(),newIds=new Set(),slots=new Map();
 for(const [i,b] of plan.lotes.entries()){assert.equal(b.lote,'DIF-'+String(i+1).padStart(3,'0'));assert.ok(b.modulos.length>=1&&b.modulos.length<=2);assert.equal(b.questoes,b.modulos.length*7);batches.set(b.lote,b);for(const id of b.modulos){assert.ok(!mods.has(id),id);mods.add(id);const m=catalog.get(id);assert.ok(m&&m.d===b.disciplina&&m.area===b.area,id);}}
 assert.equal(mods.size,141);
 for(const p of plan.questoes){const m=catalog.get(p.modulo),b=batches.get(p.lote);assert.ok(m&&b&&b.modulos.includes(p.modulo)&&m.d===p.disciplina&&m.area===p.area);assert.ok(m.subtopics.some(t=>t.id===p.subtopico));assert.ok(p.conceitosAssociados.every(s=>m.subtopics.some(t=>t.id===s.id)));assert.equal(p.dificuldade,'dificil');assert.ok(Number.isInteger(p.numero)&&p.numero>=1&&p.numero<=7);assert.equal(p.planoId,`2F-${p.modulo}-${String(p.numero).padStart(2,'0')}`);assert.ok(!pids.has(p.planoId));pids.add(p.planoId);const id=id2f(p);assert.ok(marker({id})&&!allExisting.has(id)&&!newIds.has(id));newIds.add(id);
  for(const k of ['formato','habilidade','foco','estrategia','pegadinha','justificativa','recurso','revisaoAntesProducao'])assert.ok(nonempty(p[k]),p.planoId+':'+k);
  const refs=p.referencias;assert.ok(Array.isArray(refs)&&refs.length>0);for(const r of refs){const actual=realByKey.get(key(p.disciplina,r.id));assert.ok(actual&&isRealQuestion(actual));assert.equal(actual.moduleId,r.modulo);assert.equal(actual.subtopicId,r.subtopico);assert.equal(actual.difficulty,r.dificuldade);assert.equal(r.tipo,actual.moduleId===p.modulo?'direta':'indireta');}
  const calibration=p.calibracaoDificuldade,actual=realByKey.get(key(p.disciplina,calibration.id));assert.ok(actual&&actual.difficulty==='dificil');assert.equal(calibration.modulo,actual.moduleId);assert.equal(calibration.tipo,actual.moduleId===p.modulo?'direta':'indireta');
  const list=slots.get(p.modulo)??[];list.push(p.numero);slots.set(p.modulo,list);
 }
 for(const v of slots.values())same([...v].sort((a,b)=>a-b),[1,2,3,4,5,6,7]);
 return {batches,byPlan:new Map(plan.questoes.map(p=>[p.planoId,p]))};
}
export function validateLedger(plan,ledger){
 assert.equal(ledger.base,BASE_2F);assert.ok(Array.isArray(ledger.lotes));const plans=new Map(plan.questoes.map(p=>[p.planoId,p])),batchMap=new Map(plan.lotes.map(b=>[b.lote,b])),accepted=new Map(),files=new Set(),resources=new Map(),completed=new Set();
 for(const [i,l] of ledger.lotes.entries()){
  // A ordem aprovada e o fechamento integral de cada lote são obrigatórios.
  const b=batchMap.get(l.lote);assert.ok(b&&plan.lotes[i].lote===l.lote&&!completed.has(l.lote));completed.add(l.lote);assert.equal(l.disciplina,b.disciplina);same(l.modulos,b.modulos);assert.equal(l.registros.length,b.questoes);
  const expected=plan.questoes.filter(p=>p.lote===l.lote);same(l.registros.map(r=>r.planoId).sort(),expected.map(p=>p.planoId).sort());
  assert.ok(Array.isArray(l.arquivos)&&l.arquivos.length>0);const prefix=(l.disciplina==='adm'?'':`disciplinas/${l.disciplina}/`)+'js/data/expansao-2f/';
  for(const f of l.arquivos){assert.ok(typeof f==='string'&&f.startsWith(prefix)&&/^[\w-]+\.js$/.test(f.slice(prefix.length))&&!files.has(f),'Caminho não autorizado: '+f);files.add(f);}
  // Optional resources use pre-existing media/context registries, declared separately and validated in CI.
  for(const f of l.recursos??[]){assert.ok(typeof f==='object'&&typeof f.path==='string'&&typeof f.sha256==='string'&&/^[0-9a-f]{64}$/.test(f.sha256)&&!resources.has(f.path));const prefix2=(l.disciplina==='adm'?'':`disciplinas/${l.disciplina}/`)+'assets/questoes-autorais/2f/';assert.ok(f.path.startsWith(prefix2)&&/^[a-z0-9/_-]+\.(png|jpe?g|webp|gif)$/i.test(f.path.slice(prefix2.length))&&!f.path.includes('..'));resources.set(f.path,f.sha256);}
  for(const r of l.registros){const p=plans.get(r.planoId);assert.ok(p&&p.lote===l.lote);assert.equal(r.id,id2f(p));assert.ok(!accepted.has(key(p.disciplina,r.id)));validateRubric(r.auditoria);accepted.set(key(p.disciplina,r.id),{p,r});}
 }
 return {accepted,files,resources,completed};
}
export async function load2F(root){
 const dir=path.join(root,DOC);try{await fs.access(dir);}catch(e){if(e.code==='ENOENT')return null;throw e;}
 const plan=await json(root,DOC+'/planejamento.json'),ledger=await json(root,DOC+'/entregas.json');return {plan,ledger,...validateLedger(plan,ledger)};
}
export function selectOld(before,after,d,accepted=new Map()){
 const ids=new Set(before.map(q=>q.id));assert.equal(ids.size,before.length);const seen=new Set();for(const q of after){assert.ok(!seen.has(q.id),'ID repetido: '+q.id);seen.add(q.id);if(!ids.has(q.id)){assert.ok(accepted.has(key(d,q.id))&&marker(q)&&!isRealQuestion(q),'Inclusão sem autorização: '+q.id);}}
 const old=after.filter(q=>ids.has(q.id));same(old.map(q=>q.id),before.map(q=>q.id));for(const [k] of accepted)if(k.startsWith(d+':'))assert.ok(seen.has(k.slice(d.length+1))&&!ids.has(k.slice(d.length+1)),'Inclusão declarada ausente: '+k);
 return old;
}
export function checkNewQuestion(q,p,r,types){
 assert.equal(q.id,id2f(p));assert.equal(q.moduleId,p.modulo);assert.equal(q.subtopicId,p.subtopico);assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');assert.equal(q.difficulty,'dificil');assert.equal(q.type,p.formato);assert.ok(types.has(q.type));assert.ok(isScorableQuestion(q));assert.ok(q.options.every(nonempty)&&new Set(q.options.map(norm)).size===q.options.length);
 for(const k of ['stem','topic','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(nonempty(q[k]),q.id+':'+k);
 // Fora de MAT, as telas existentes não exibem desafioResposta separadamente;
 // solução deve ser incluída no próprio campo challenge e registrada na auditoria.
 if(p.disciplina==='mat')assert.ok(nonempty(q.desafioResposta));
 assert.ok(nonempty(r.auditoria.solucaoDesafio));assert.ok(nonempty(r.auditoria.fonteConceitual));
 if(['DA','CONST'].includes(p.area))assert.ok(nonempty(q.legalBasis)&&nonempty(r.auditoria.fonteNormativa)&&/^\d{4}-\d{2}-\d{2}$/.test(r.auditoria.dataNormativa||''));
 assert.equal(q.optionComments.length,q.options.length);same(inspectFeedback(q),[]);assert.equal(r.auditoria.respostaIndependente,q.answer);assert.ok(!q.previousId&&!isRealQuestion(q));
 if(q.type==='ce'){assert.equal(q.options.length,2);same(q.options.map(norm),['certo','errado']);}
}
export function applyLaterAut(old,patch){if(!patch)return old;assert.ok(!isRealQuestion(old));const updated={...old,optionComments:patch.optionComments};if(Object.hasOwn(patch,'explanation'))updated.explanation=patch.explanation;return updated;}
export function assertPrefix(old,now,label){assert.ok(Array.isArray(old)&&Array.isArray(now));assert.ok(now.length>=old.length,label);same(now.slice(0,old.length),old);}
export function isAuthorizedPath(p,exp){return !!exp&&(exp.files.has(p)||exp.resources.has(p)||p==='disciplinas/mat/js/core/curriculum-status.js'||p==='disciplinas/mat/js/core/question-context.js');}
