/** Revisão editorial aditiva: os arquivos reais originais continuam intactos.
 * As guardas evitam aplicar uma explicação a enunciado, alternativa ou gabarito alterado.
 */
import {EDITORIAL_01} from './adm-lote-editorial-01.js';
import {EDITORIAL_02} from './adm-lote-editorial-02.js';
import {EDITORIAL_03} from './adm-lote-editorial-03.js';
import {EDITORIAL_04} from './adm-lote-editorial-04.js';
import {EDITORIAL_05} from './adm-lote-editorial-05.js';
import {EDITORIAL_06} from './adm-lote-editorial-06.js';
import {EDITORIAL_07} from './adm-lote-editorial-07.js';
import {EDITORIAL_08} from './adm-lote-editorial-08.js';
import {EDITORIAL_09} from './adm-lote-editorial-09.js';
import {EDITORIAL_10} from './adm-lote-editorial-10.js';
import {EDITORIAL_11} from './adm-lote-editorial-11.js';
import {EDITORIAL_12} from './adm-lote-editorial-12.js';
import {EDITORIAL_13} from './adm-lote-editorial-13.js';
import {EDITORIAL_14} from './adm-lote-editorial-14.js';
import {EDITORIAL_15} from './adm-lote-editorial-15.js';
import {EDITORIAL_16} from './adm-lote-editorial-16.js';
import {EDITORIAL_17} from './adm-lote-editorial-17.js';
import {EDITORIAL_18} from './adm-lote-editorial-18.js';
import {EDITORIAL_19} from './adm-lote-editorial-19.js';
const batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07,EDITORIAL_08,EDITORIAL_09,EDITORIAL_10,EDITORIAL_11,EDITORIAL_12,EDITORIAL_13,EDITORIAL_14,EDITORIAL_15,EDITORIAL_16,EDITORIAL_17,EDITORIAL_18,EDITORIAL_19];
const entries=batches.flatMap((batch,i)=>Object.entries(batch).map(([id,patch])=>[id,{...patch,lote:i+1}]));
if(new Set(entries.map(([id])=>id)).size!==entries.length)throw Error('ID duplicado em revisão editorial');
export const EDITORIAL_ADM=new Map(entries);
export function applyEditorialADM(records){
 const seen=new Set();
 const output=records.map(q=>{
  const p=EDITORIAL_ADM.get(q.id);if(!p)return q;
  if(seen.has(q.id)||q.tipo!=='REAL'||q.origem!=='REAL'||q.optionComments!==undefined||q.stem!==p.expected.stem||q.answer!==p.expected.answer||q.gabaritoOriginal!==p.expected.gabaritoOriginal||JSON.stringify(q.options)!==JSON.stringify(p.expected.options))throw Error('Revisão editorial incompatível: '+q.id);
  if(!Array.isArray(p.optionComments)||p.optionComments.length!==q.options.length||p.optionComments.some(c=>typeof c!=='string'||!c.trim())||new Set(p.optionComments).size!==q.options.length)throw Error('Comentários editoriais inválidos: '+q.id);
  seen.add(q.id);
  return {...q,optionComments:[...p.optionComments]};
 });
 if(seen.size!==EDITORIAL_ADM.size)throw Error('Revisão editorial órfã');
 return output;
}
