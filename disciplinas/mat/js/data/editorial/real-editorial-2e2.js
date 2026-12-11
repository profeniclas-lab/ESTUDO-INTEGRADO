/** Fase 2E.2: projeção editorial de feedback sobre questões reais ativas.
 * Não altera arquivos-fonte, gabaritos, IDs, versões ou registros de progresso.
 * A fotografia integral anterior está em expected; divergências impedem aplicação.
 */
import {EDITORIAL_01} from './real-lote-editorial-01.js';
import {EDITORIAL_02} from './real-lote-editorial-02.js';
import {EDITORIAL_03} from './real-lote-editorial-03.js';
import {EDITORIAL_04} from './real-lote-editorial-04.js';
import {EDITORIAL_05} from './real-lote-editorial-05.js';
import {EDITORIAL_06} from './real-lote-editorial-06.js';
const batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06];
const entries=batches.flatMap((batch,i)=>Object.entries(batch).map(([id,p])=>[id,{...p,loteEditorial:i+1}]));
if(new Set(entries.map(([id])=>id)).size!==entries.length)throw Error('ID editorial MAT/RAC duplicado');
export const EDITORIAL_REAL_MAT_RAC=new Map(entries);
export function applyEditorialReal(active){
 const seen=new Set();
 const output=active.map(q=>{
  const p=EDITORIAL_REAL_MAT_RAC.get(q.id);
  if(!p)return q;
  if(seen.has(q.id)||q.tipo!=='REAL'||q.origem!=='REAL'||JSON.stringify(q)!==JSON.stringify(p.expected))throw Error('Revisão editorial MAT/RAC incompatível: '+q.id);
  const comments=p.optionComments;
  if(!Array.isArray(comments)||comments.length!==q.options.length||comments.some(c=>typeof c!=='string'||!c.trim())||new Set(comments).size!==comments.length)throw Error('Comentários editoriais inválidos: '+q.id);
  seen.add(q.id);
  return Object.freeze({...q,optionComments:Object.freeze([...comments])});
 });
 if(seen.size!==EDITORIAL_REAL_MAT_RAC.size)throw Error('Revisão editorial MAT/RAC órfã');
 return Object.freeze(output);
}
