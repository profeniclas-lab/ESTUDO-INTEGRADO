/**
 * 3A.3 — agregação SOMENTE leitura de snapshots efetivamente gravados.
 * Nenhuma chamada a loadState/saveState/normalizeState, nenhuma migração.
 * Validadores originais são carregados sob demanda, usando uma visão congelada
 * de uma única chave, nunca a referência de armazenamento de outro motor.
 */
import {JOURNEY_XP,dateFromKey} from '../core/study-journey.js';
const entry=(id,key,inspect)=>Object.freeze({id,key,inspect});
export const PROGRESS_SOURCES=Object.freeze([
 entry('adm','estudoIntegrado.v1.state',()=>import('../core/storage-safety.js')),
 entry('pt','estudoIntegrado.pt.v1.state',()=>import('../../disciplinas/pt/js/core/storage-safety.js')),
 entry('inf','estudoIntegrado.inf.v1.state',()=>import('../../disciplinas/inf/js/core/storage-safety.js')),
 entry('const','estudoIntegrado.const.v1.state',()=>import('../../disciplinas/const/js/core/storage-safety.js')),
 entry('mat','estudoIntegrado.mat.v1.state',()=>import('../../disciplinas/mat/js/core/storage-safety.js'))
]);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const daily=new Set(['question','review','flashcard']);
const inaccessible=Symbol('inaccessible');
const read=(storage,key)=>{try{const x=storage.getItem(key);return x===null||typeof x==='string'?x:inaccessible;}catch{return inaccessible;}};
const capture=storage=>PROGRESS_SOURCES.map(s=>read(storage,s.key));
const equal=(a,b)=>a.every((v,i)=>v===b[i]);
const error=(id,code)=>({id,code,available:false,xp:null,events:[],state:null,duplicates:0});
const empty=id=>({id,code:'empty',available:true,xp:0,events:[],state:null,duplicates:0});
/** Valida a estrutura e as regras de criação dos eventos, sem alterar a origem.
 * Duplicatas equivalentes são contadas uma vez; conflitos/invalidade impedem
 * apresentar um número completo. Não recalcula, corrige ou cria XP retroativo.
 */
export function inspectJourneyEvents(state,discipline){
 const journey=state.progress.journey;
 if(!Object.hasOwn(state.progress,'journey'))return {ok:true,xp:0,events:[],duplicates:0};
 if(!object(journey)||journey.version!==1||!Array.isArray(journey.events))return {ok:false,code:'journey-structure'};
 const seen=new Map(),events=[];let xp=0,duplicates=0;
 for(const e of journey.events){
  if(!object(e)||!Object.hasOwn(JOURNEY_XP,e.type)||typeof e.itemId!=='string'||!e.itemId.trim()||e.itemId.length>240||
     !dateFromKey(e.day)||typeof e.at!=='string'||!Number.isFinite(Date.parse(e.at))||
     e.xp!==JOURNEY_XP[e.type]||!Number.isSafeInteger(e.xp))return {ok:false,code:'journey-event'};
  const expected=e.type+':'+(daily.has(e.type)?e.day+':':'')+e.itemId;
  if(e.id!==expected)return {ok:false,code:'journey-id'};
  const prior=seen.get(e.id);
  if(prior){
   if(prior.type!==e.type||prior.itemId!==e.itemId||prior.day!==e.day||prior.xp!==e.xp)return {ok:false,code:'journey-conflict'};
   duplicates++;continue;
  }
  seen.set(e.id,e);
  xp+=e.xp;if(!Number.isSafeInteger(xp))return {ok:false,code:'xp-overflow'};
  events.push({id:e.id,globalId:discipline+':'+e.id,discipline,type:e.type,itemId:e.itemId,day:e.day,at:e.at,xp:e.xp,source:typeof e.source==='string'?e.source:''});
 }
 return {ok:true,xp,events,duplicates};
}
async function inspectSource(source,raw){
 if(raw===inaccessible)return error(source.id,'unavailable');
 if(raw===null)return empty(source.id);
 try{
  const {inspectStoredProgress}=await source.inspect();
  const status=inspectStoredProgress({getItem:key=>{if(key!==source.key)throw Error('Chave não autorizada');return raw;}});
  if(!status.ok)return error(source.id,status.code);
  const state=status.state;
  if(!state)return error(source.id,'structure');
  // Mesmo tratamento histórico do motor ADM: DEMO puro não é estudo ativo.
  // O snapshot é mantido intacto no armazenamento original.
  if(source.id==='adm'){
   const activity=JSON.stringify({navigation:state.navigation,progress:state.progress});
   if(/(?:Q-(?:REAL-)?|)DEMO-\d{2,}/.test(activity)&&!/(?:ADM|AP|DA)-\d{2,}/.test(activity))
    return {...empty(source.id),code:'demo-archive'};
  }
  const journey=inspectJourneyEvents(state,source.id);
  if(!journey.ok)return error(source.id,journey.code);
  return {id:source.id,code:'compatible',available:true,state,xp:journey.xp,events:journey.events,duplicates:journey.duplicates};
 }catch{return error(source.id,'validation-unavailable');}
}
function summarize(rows){
 const known=rows.filter(r=>r.available),unavailable=rows.filter(r=>!r.available);
 const subtotal=known.reduce((sum,r)=>sum+r.xp,0);
 const safe=Number.isSafeInteger(subtotal);
 const status=!safe||!known.length?'unavailable':unavailable.length?'partial':'complete';
 const events=known.flatMap(r=>r.events);
 return {status,complete:status==='complete',totalXP:status==='complete'?subtotal:null,
  knownXP:safe&&known.length?subtotal:null,availableCount:known.length,unavailable:unavailable.map(r=>({id:r.id,code:r.code})),
  duplicates:known.reduce((n,r)=>n+r.duplicates,0),events,activityDays:[...new Set(events.map(e=>e.day))].sort(),
  disciplines:rows};
}
/** A cache é privada e limitada a um snapshot por disciplina. Revalida apenas
 * a chave que mudou. Dupla captura detecta mudança durante validação assíncrona.
 * Retorna cópia independente para futuras estatísticas/jornada. */
export function createGlobalProgressReader(){
 const cache=new Map();
 return async function readGlobalProgress(storage){
  for(let attempt=0;attempt<3;attempt++){
   const raws=capture(storage);
   const rows=await Promise.all(PROGRESS_SOURCES.map(async(s,i)=>{
    const raw=raws[i],old=cache.get(s.id);
    if(old&&old.raw===raw&&old.row.code!=='validation-unavailable')return old.row;
    const row=await inspectSource(s,raw);cache.set(s.id,{raw,row});return row;
   }));
   if(equal(raws,capture(storage)))return structuredClone(summarize(rows));
  }
  return {...summarize(PROGRESS_SOURCES.map(s=>error(s.id,'concurrent-change'))),retry:true};
 };
}
export const readGlobalProgress=createGlobalProgressReader();
