/** Fase 2E.2 INFO: revisão de comentários apenas na projeção ativa.
 * expected conserva o registro integral anterior; não altera arquivos-fonte.
 */
import {EDITORIAL_01} from './real-lote-editorial-01.js';
import {EDITORIAL_02} from './real-lote-editorial-02.js';
import {EDITORIAL_03} from './real-lote-editorial-03.js';
import {EDITORIAL_04} from './real-lote-editorial-04.js';
const batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04];
const entries=batches.flatMap((batch,i)=>Object.entries(batch).map(([id,p])=>[id,{...p,loteEditorial:i+1}]));
if(new Set(entries.map(([id])=>id)).size!==entries.length)throw Error('ID editorial INFO duplicado');
export const EDITORIAL_REAL_INFO=new Map(entries);
export function applyEditorialRealInfo(active){
 const seen=new Set();
 const output=active.map(q=>{
  const p=EDITORIAL_REAL_INFO.get(q.id);
  if(!p)return q;
  if(seen.has(q.id)||q.tipo!=='REAL'||q.origem!=='REAL'||JSON.stringify(q)!==JSON.stringify(p.expected))throw Error('Revisão editorial INFO incompatível: '+q.id);
  const comments=p.optionComments;
  if(!Array.isArray(comments)||comments.length!==q.options.length||comments.some(c=>typeof c!=='string'||!c.trim())||new Set(comments).size!==comments.length)throw Error('Comentários editoriais INFO inválidos: '+q.id);
  seen.add(q.id);
  return Object.freeze({...q,optionComments:Object.freeze([...comments])});
 });
 if(seen.size!==EDITORIAL_REAL_INFO.size)throw Error('Revisão editorial INFO órfã');
 return Object.freeze(output);
}
