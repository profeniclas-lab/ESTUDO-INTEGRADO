import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {optionComment,describeQuestion} from '../js/core/pedagogical-contract.js';
const roots=[['adm','.'],['const','disciplinas/const'],['pt','disciplinas/pt'],['inf','disciplinas/inf'],['mat','disciplinas/mat']];
const norm=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const words=s=>norm(s).split(/\s+/).filter(Boolean).length;
export function inspectFeedback(q){
 const findings=[],add=(campo,indice,flag,text)=>findings.push({campo,indice,flag,texto:text??''});
 const exp=typeof q.explanation==='string'?q.explanation.trim():'';
 if(!exp)add('explanation',null,'fundamento_ausente',exp);
 else if(words(exp)<12)add('explanation',null,'fundamento_curto',exp);
 const comments=q.options.map((_,i)=>optionComment(q,i)),missing=comments.filter(c=>!c).length;
 if(missing===comments.length)add('optionComments',null,'todos_comentarios_ausentes','');
 else if(missing)add('optionComments',null,'comentarios_parciais','');
 if(Array.isArray(q.optionComments)&&q.optionComments.length!==q.options.length)add('optionComments',null,'quantidade_divergente','');
 const seen=new Map();
 comments.forEach((c,i)=>{
  if(!c){add('optionComments',i,'comentario_ausente','');return;}
  const n=norm(c);
  if(words(c)<10)add('optionComments',i,'comentario_curto',c);
  if(/(?:porque|pois|ja que) (?:a )?(?:alternativa|opcao|letra|resposta|item) [a-e](?: e| esta)? (?:a )?(?:corret[ao]|cert[ao])\b/.test(n)||/^(?:corret[ao]|incorret[ao]|errad[ao]|cert[ao]|fals[ao]|verdadeir[ao]|nao atende ao comando|alternativa incorreta|resposta correta)$/.test(n))add('optionComments',i,'possivel_circularidade',c);
  if(/nao atende ao conceito ou ao resultado exigido|nao corresponde ao conceito (?:solicitado|exigido)|nao satisfaz os totais|nao atende ao enunciado/.test(n))add('optionComments',i,'formula_generica',c);
  if(seen.has(n))add('optionComments',i,'comentario_repetido_na_questao',c);else seen.set(n,i);
 });return findings;
}
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
export async function runAudit(root=process.cwd(),out=path.join(root,'docs','auditoria-pedagogica-2e'),{activeFilter=()=>true}={}){
 await fs.mkdir(out,{recursive:true});const rows=[],alerts=[],allIds=new Set(),byModule=new Map();
 for(const [id,rel] of roots){
  const q=await import(pathToFileURL(path.resolve(root,rel,'js/data/questions.js')).href);
  const active=q.ACTIVE_QUESTIONS??q.QUESTIONS,activeIds=new Set(active.map(x=>x.id));
  const archived=(q.ALL_QUESTION_VERSIONS??[]).filter(x=>!activeIds.has(x.id)),study=q.STUDY_ONLY_REAL_QUESTIONS??[];
  for(const [collection,items] of [['active',active.filter(item=>activeFilter(id,item))],['archived',archived],['study-only',study]])for(const item of items){
   const v=describeQuestion(item,{discipline:id,collection});if(allIds.has(v.key))throw Error('ID duplicado '+v.key);allIds.add(v.key);
   const found=inspectFeedback(item),flags=[...new Set(found.map(f=>f.flag))];
   const row={disciplina:id,colecao:collection,id:item.id,modulo:item.moduleId,subtopico:item.subtopicId,origem:v.origin,formato:v.format,versao:v.version,previousId:v.previousId,statusDocumental:v.documentaryStatus,alternativas:item.options.length,comentariosPresentes:item.options.filter((_,i)=>optionComment(item,i)).length,alertas:flags,prioridade:flags.some(f=>['fundamento_ausente','todos_comentarios_ausentes','comentarios_parciais','quantidade_divergente','possivel_circularidade'].includes(f))?'alta':flags.length?'revisar':'sem_alerta_automatico'};
   rows.push(row);
   for(const f of found)alerts.push({disciplina:id,colecao:collection,id:item.id,modulo:item.moduleId,origem:v.origin,...f,alternativa:f.indice===null?'':String.fromCharCode(65+f.indice),textoAlternativa:f.indice===null?'':item.options[f.indice]});
   const k=[id,collection,item.moduleId,v.origin].join('|'),m=byModule.get(k)??{disciplina:id,colecao:collection,modulo:item.moduleId,origem:v.origin,total:0,comAlertas:0,alta:0,semComentarios:0};m.total++;if(flags.length)m.comAlertas++;if(row.prioridade==='alta')m.alta++;if(flags.includes('todos_comentarios_ausentes'))m.semComentarios++;byModule.set(k,m);
  }
 }
 const active=rows.filter(r=>r.colecao==='active');
 const counts=rr=>({total:rr.length,comAlertas:rr.filter(r=>r.alertas.length).length,alta:rr.filter(r=>r.prioridade==='alta').length,semComentarios:rr.filter(r=>r.alertas.includes('todos_comentarios_ausentes')).length,flags:Object.fromEntries([...new Set(rr.flatMap(r=>r.alertas))].sort().map(f=>[f,rr.filter(r=>r.alertas.includes(f)).length]))});
 const summary={metodo:'Triagem estrutural e lexical; alertas são candidatos à revisão humana, não laudo de qualidade ou correção técnica.',ativas:counts(active),reais:counts(active.filter(r=>r.origem==='real')),autorais:counts(active.filter(r=>r.origem==='autoral')),arquivadas:counts(rows.filter(r=>r.colecao==='archived')),soEstudo:counts(rows.filter(r=>r.colecao==='study-only')),disciplinas:roots.map(([id])=>({id,ativas:counts(active.filter(r=>r.disciplina===id)),reais:counts(active.filter(r=>r.disciplina===id&&r.origem==='real'))}))};
 const writeCsv=async(name,items,cols)=>fs.writeFile(path.join(out,name),'\ufeff'+[cols.join(';'),...items.map(r=>cols.map(k=>csv(Array.isArray(r[k])?r[k].join('|'):r[k])).join(';'))].join('\r\n'));
 await writeCsv('questoes.csv',rows,['disciplina','colecao','id','modulo','subtopico','origem','formato','versao','previousId','statusDocumental','alternativas','comentariosPresentes','prioridade','alertas']);
 await writeCsv('alertas-por-alternativa.csv',alerts,['disciplina','colecao','id','modulo','origem','campo','alternativa','flag','textoAlternativa','texto']);
 await writeCsv('resumo-por-modulo.csv',[...byModule.values()],['disciplina','colecao','modulo','origem','total','comAlertas','alta','semComentarios']);
 await fs.writeFile(path.join(out,'resumo.json'),JSON.stringify(summary,null,2)+'\n');
 await fs.writeFile(path.join(out,'README.md'),['# Auditoria pedagógica Fase 2E','',summary.metodo,'','| Disciplina | Ativas | Alertas (todas) | Reais | Reais com alertas | Reais sem comentários |','|---|---:|---:|---:|---:|---:|',...summary.disciplinas.map(d=>'| '+d.id+' | '+d.ativas.total+' | '+d.ativas.comAlertas+' | '+d.reais.total+' | '+d.reais.comAlertas+' | '+d.reais.semComentarios+' |'),'','Limites de 10 palavras para comentário e 12 para fundamento são heurísticas, não mínimos editoriais. Uma explicação curta pode ser correta; uma longa pode ser superficial. Alertas podem se sobrepor.','Cada alternativa deve explicar seu conteúdo e a razão de atender ou não ao comando, sem depender apenas da letra correta. Em EXCETO, distinguir validade da afirmação e atendimento ao comando. Não inventar fonte, gabarito ou justificativa.','CSVs contêm IDs, módulos, origem, textos sinalizados e prioridade para revisão individual. Nenhum conteúdo pedagógico reescrito.'].join('\n')+'\n');
 console.log(JSON.stringify(summary,null,2));return summary;
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(new URL(import.meta.url).pathname))await runAudit();
