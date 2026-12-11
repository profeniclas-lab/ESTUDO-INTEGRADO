import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {inspectFeedback} from './audit-pedagogical-2e.mjs';
import {isRealQuestion} from '../js/core/pedagogical-contract.js';
export const BASE='2ad3561cc005870d47c843e8e84baa0df1d08630';
export const ROOTS=[['const','disciplinas/const',620,581],['mat','disciplinas/mat',940,383],['pt','disciplinas/pt',560,315],['adm','.',757,177],['inf','disciplinas/inf',520,113]];
export const at=(root,file)=>import(pathToFileURL(path.resolve(root,file)).href);
const words=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/).filter(Boolean).length;
const sort=(a,b)=>a.localeCompare(b,'pt-BR',{numeric:true});
const flagTypes=['comentario_curto','comentario_repetido_na_questao','fundamento_curto'];
const aggregate=rows=>({total:rows.length,sinalizadas:rows.filter(x=>x.flags.length).length,...Object.fromEntries(flagTypes.map(f=>[f,rows.filter(x=>x.flags.includes(f)).length])),P1:rows.filter(x=>x.prioridade==='P1').length,P2:rows.filter(x=>x.prioridade==='P2').length,P3:rows.filter(x=>x.prioridade==='P3').length,alternativasRevisar:rows.filter(x=>x.flags.length).reduce((n,x)=>n+x.alternativas,0),fundamentosRevisar:rows.filter(x=>x.flags.includes('fundamento_curto')).length});
export async function buildPlan(root){
 const rows=[],alerts=[],modules=[],disciplines=[],batches=[],keys=new Set();
 for(const [d,dir,total,flagged] of ROOTS){
  const data=await at(root,dir+'/js/data/questions.js'),catalog=await at(root,dir+'/js/data/modules.js');
  const items=(data.ACTIVE_QUESTIONS??data.QUESTIONS).filter(q=>!isRealQuestion(q)),local=[];
  assert.equal(items.length,total);
  const map=new Map(catalog.MODULES.map(m=>[m.id,m]));
  for(const q of items){
   const key=d+':'+q.id;assert.ok(!keys.has(key),key);keys.add(key);
   const m=map.get(q.moduleId);assert.ok(m,key);
   const found=inspectFeedback(q),flags=[...new Set(found.map(f=>f.flag))].sort();
   assert.ok(flags.every(f=>flagTypes.includes(f)),key);
   const min=Math.min(...q.optionComments.map(words));
   const priority=!flags.length?'sem_alerta':flags.includes('comentario_repetido_na_questao')||flags.length>1?'P1':flags.includes('fundamento_curto')||min<=4?'P2':'P3';
   const row={disciplina:d,id:q.id,modulo:q.moduleId,tituloModulo:m.title,subtopico:q.subtopicId,prioridadeCurricular:m.priority??'',dificuldade:q.difficulty??'',formato:q.type,flags,prioridade:priority,alternativas:q.options.length,comentariosCurtos:found.filter(f=>f.flag==='comentario_curto').length,comentariosRepetidos:found.filter(f=>f.flag==='comentario_repetido_na_questao').length,minPalavrasComentario:min,palavrasFundamento:words(q.explanation),lote:''};
   local.push(row);
   for(const f of found)alerts.push({disciplina:d,id:q.id,modulo:q.moduleId,prioridade:priority,campo:f.campo,alternativa:f.indice===null?'':String.fromCharCode(65+f.indice),flag:f.flag,texto:f.texto});
  }
  assert.equal(local.filter(x=>x.flags.length).length,flagged);
  rows.push(...local);
  disciplines.push({disciplina:d,...aggregate(local)});
  for(const m of catalog.MODULES)modules.push({disciplina:d,modulo:m.id,titulo:m.title,prioridadeCurricular:m.priority??'',...aggregate(local.filter(x=>x.modulo===m.id))});
 }
 // Prioridade global; não misturar disciplinas nem classes de prioridade.
 // Módulos com maior número de itens na prioridade vêm primeiro; ordenar IDs
 // dentro do módulo e manter subtemas contíguos. Até 15 questões por lote.
 for(const p of ['P1','P2','P3'])for(const [d] of ROOTS){
  const groups=modules.filter(m=>m.disciplina===d&&m[p]>0).sort((a,b)=>b[p]-a[p]||sort(a.modulo,b.modulo));
  const queue=groups.flatMap(m=>rows.filter(q=>q.disciplina===d&&q.modulo===m.modulo&&q.prioridade===p).sort((a,b)=>sort(a.subtopico??'',b.subtopico??'')||sort(a.id,b.id)));
  for(let i=0;i<queue.length;i+=15){
   const chunk=queue.slice(i,i+15),id='AUT-'+String(batches.length+1).padStart(3,'0');
   chunk.forEach(q=>q.lote=id);
   batches.push({lote:id,disciplina:d,prioridade:p,questoes:chunk.length,alternativas:chunk.reduce((s,q)=>s+q.alternativas,0),fundamentos:chunk.filter(q=>q.flags.includes('fundamento_curto')).length,modulos:[...new Set(chunk.map(q=>q.modulo))],ids:chunk.map(q=>q.id)});
  }
 }
 const targets=rows.filter(q=>q.flags.length),summary=aggregate(rows);
 assert.equal(rows.length,3397);assert.equal(targets.length,1569);assert.equal(summary.comentario_curto,1410);assert.equal(summary.comentario_repetido_na_questao,117);assert.equal(summary.fundamento_curto,189);
 assert.equal(modules.length,141);assert.equal(batches.flatMap(b=>b.ids).length,1569);assert.equal(new Set(batches.flatMap(b=>b.ids.map(id=>b.disciplina+':'+id))).size,1569);
 assert.ok(targets.every(q=>q.lote));assert.ok(batches.every(b=>b.questoes<=15&&b.questoes>0));
 return {base:BASE,summary,disciplines,modules,targets,alerts,batches};
}
const csv=v=>'"'+String(Array.isArray(v)?v.join('|'):v??'').replaceAll('"','""')+'"';
export async function writePlan(plan,out){
 await fs.mkdir(out,{recursive:true});
 const write=async(name,rows)=>{const cols=Object.keys(rows[0]);await fs.writeFile(path.join(out,name),'\ufeff'+[cols.join(';'),...rows.map(r=>cols.map(c=>csv(r[c])).join(';'))].join('\r\n'));};
 await write('disciplinas.csv',plan.disciplines);
 await write('modulos.csv',plan.modules);
 await write('questoes-priorizadas.csv',plan.targets);
 await write('alertas-detalhados.csv',plan.alerts);
 await write('lotes.csv',plan.batches);
 await fs.writeFile(path.join(out,'plano.json'),JSON.stringify({base:plan.base,summary:plan.summary,disciplines:plan.disciplines,modules:plan.modules,batches:plan.batches},null,2)+'\n');
 const s=plan.summary;
 const header='| Disciplina | Autorais | Sinalizadas | Curtos | Repetidos | Fundamento curto | P1 | P2 | P3 | Alternativas a revisar |';
 const row=d=>'| '+[d.disciplina,d.total,d.sinalizadas,d.comentario_curto,d.comentario_repetido_na_questao,d.fundamento_curto,d.P1,d.P2,d.P3,d.alternativasRevisar].join(' | ')+' |';
 const report=['# Auditoria detalhada e plano de revisão — Fase 2E.4','', 'Base imutável: '+BASE+'. Triagem lexical/estrutural, não revisão semântica. Nenhuma questão foi reescrita nesta entrega.','',header,'|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|',...plan.disciplines.map(row),row({...s,disciplina:'TOTAL'}),'','Total de lotes: '+plan.batches.length+'. Máximo: 15 itens por lote, sem misturar disciplina ou prioridade. Cada ID aparece uma vez. Todos os comentários de cada item serão revistos, inclusive os não sinalizados. Os '+s.fundamentosRevisar+' fundamentos sinalizados serão ampliados.','', '## Prioridade pedagógica (exclusiva)','P1: repetição de comentário ou dois ou mais tipos de alerta; P2: fundamento curto ou comentário com até quatro palavras, sem P1; P3: demais comentários curtos. A prioridade curricular é registrada separadamente. Não são alertas de gravidade jurídica ou erros confirmados.','', '## Módulos (inclui módulos sem alertas)','| Disciplina | Módulo | Título | Autorais | Sinalizadas | Curtos | Repetidos | Fundamento | P1 | P2 | P3 |','|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|',...plan.modules.map(m=>'| '+[m.disciplina,m.modulo,m.titulo.replaceAll('|','/'),m.total,m.sinalizadas,m.comentario_curto,m.comentario_repetido_na_questao,m.fundamento_curto,m.P1,m.P2,m.P3].join(' | ')+' |'),'','## Sequência de lotes','| Lote | Disciplina | Prioridade | Questões | Alternativas | Fundamentos | Módulos |','|---|---|---|---:|---:|---:|---|',...plan.batches.map(b=>'| '+[b.lote,b.disciplina,b.prioridade,b.questoes,b.alternativas,b.fundamentos,b.modulos.join(', ')].join(' | ')+' |'),'','IDs exatos em plano.json, lotes.csv e questoes-priorizadas.csv. Os alertas individuais estão em alertas-detalhados.csv. Tipos de alerta podem se sobrepor; prioridades não se sobrepõem.',''];
 await fs.writeFile(path.join(out,'RELATORIO-E-PLANO.md'),report.join('\n'));
}
