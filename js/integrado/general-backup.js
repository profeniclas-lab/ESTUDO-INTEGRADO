/** Backup geral v1. Snapshots de chaves explicitamente autorizadas; nenhuma gravação automática. */
import {PROGRESS_SOURCES,inspectJourneyEvents} from './global-progress.js';
import {GLOBAL_GOAL_KEY,readGlobalGoal} from './global-journey.js';
import {CONTEXT_KEY} from '../core/study-context.js';
import {SELECTION_PREFIX,validateGeneralSelection} from './general-simulation-generator.js';
import {SESSION_PREFIX,validateSession} from './general-simulation-session.js';
import {PROGRESS_WRITE_LOCK} from './progress-write-lock.js';
export const FORMAT='estudo-integrado-general-backup', MAX_BYTES=20*1024*1024;
export const THEME_KEY='estudoIntegrado.ui.theme';
export const FIXED_KEYS=Object.freeze([...PROGRESS_SOURCES.map(s=>s.key),GLOBAL_GOAL_KEY,CONTEXT_KEY,THEME_KEY].sort());
const fixed=new Set(FIXED_KEYS), uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const isDynamic=k=>[SELECTION_PREFIX,SESSION_PREFIX].some(p=>k.startsWith(p)&&uuid.test(k.slice(p.length)));
const validKey=k=>typeof k==='string'&&(fixed.has(k)||isDynamic(k));
const bytes=s=>new TextEncoder().encode(s).byteLength;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const fail=m=>{throw Error(m)};
export function capture(storage){
 const keys=new Set(FIXED_KEYS);
 for(let i=0;i<storage.length;i++){const k=storage.key(i);if(typeof k==='string'&&isDynamic(k))keys.add(k);}
 return [...keys].sort().map(key=>[key,storage.getItem(key)]);
}
const digest=async obj=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(obj))))).map(x=>x.toString(16).padStart(2,'0')).join('');
export async function validateEntries(entries,opts={}){
 if(!Array.isArray(entries)||entries.length>10000)fail('Lista de registros inválida.');
 const map=new Map();
 for(const pair of entries){if(!Array.isArray(pair)||pair.length!==2||!validKey(pair[0])||map.has(pair[0])||(pair[1]!==null&&typeof pair[1]!=='string')||(isDynamic(pair[0])&&pair[1]===null))fail('Registro duplicado, desconhecido ou inválido.');map.set(...pair);}
 if(FIXED_KEYS.some(k=>!map.has(k)))fail('Backup incompleto: faltam chaves obrigatórias.');
 const getter={getItem:k=>map.get(k)??null};
 const summary={disciplines:0,xp:0,sessions:0,selections:0};
 for(const source of PROGRESS_SOURCES){const raw=map.get(source.key);if(raw===null)continue;
  const {inspectStoredProgress}=await source.inspect();const result=inspectStoredProgress(getter);
  if(!result.ok||!result.state)fail('Progresso incompatível: '+source.id);
  const journey=inspectJourneyEvents(result.state,source.id);if(!journey.ok)fail('Jornada incompatível: '+source.id);
  summary.disciplines++;summary.xp+=journey.xp;
 }
 if(!Number.isSafeInteger(summary.xp))fail('XP inválido.');
 if(!readGlobalGoal(getter).ok)fail('Meta geral inválida.');
 if(map.get(THEME_KEY)!==null&&!['dark','light'].includes(map.get(THEME_KEY)))fail('Tema inválido.');
 if(map.get(CONTEXT_KEY)!==null&&!['all','adm','pt','inf','const','mat'].includes(map.get(CONTEXT_KEY)))fail('Contexto inválido.');
 const selections=new Map();
 for(const [key,raw] of map){if(!key.startsWith(SELECTION_PREFIX))continue;let selection;try{selection=JSON.parse(raw);}catch{fail('Seleção JSON inválida.');}
  const id=key.slice(SELECTION_PREFIX.length);if(selection?.id!==id||!(await validateGeneralSelection(selection,opts)).ok)fail('Seleção de simulado incompatível: '+id);
  selections.set(id,selection);summary.selections++;
 }
 for(const [key,raw] of map){if(!key.startsWith(SESSION_PREFIX))continue;let session;try{session=JSON.parse(raw);}catch{fail('Sessão JSON inválida.');}
  const id=key.slice(SESSION_PREFIX.length);if(!selections.has(id)||!validateSession(session,selections.get(id)))fail('Sessão de simulado incompatível: '+id);summary.sessions++;
 }
 return summary;
}
export async function makeBackup(entries,now=new Date(),opts={}){
 const summary=await validateEntries(entries,opts);
 const body={format:FORMAT,version:1,createdAt:now.toISOString(),entries};
 const payload={...body,integrity:await digest(body)},raw=JSON.stringify(payload);
 if(bytes(raw)>MAX_BYTES)fail('Backup excede 20 MB.');
 return {payload,raw,summary};
}
export async function readBackup(raw,opts={}){
 if(typeof raw!=='string'||bytes(raw)>MAX_BYTES)fail('Arquivo inválido ou superior a 20 MB.');
 let p;try{p=JSON.parse(raw);}catch{fail('JSON inválido.');}
 if(!p||Array.isArray(p)||Object.keys(p).sort().join(',')!=='createdAt,entries,format,integrity,version'||p.format!==FORMAT||p.version!==1||typeof p.createdAt!=='string'||!Number.isFinite(Date.parse(p.createdAt)))fail('Formato de backup geral incompatível.');
 const {integrity,...body}=p;if(integrity!==await digest(body))fail('Integridade SHA-256 não confere.');
 return {payload:p,raw,summary:await validateEntries(p.entries,opts)};
}
// Ordem igual à integração dos simulados: progresso antes de sessão. Sem fallback.
export async function locked(action,locks=globalThis.navigator?.locks){
 if(typeof locks?.request!=='function')fail('Este navegador não oferece Web Locks; use HTTPS e Chrome/Edge atualizado.');
 return locks.request(PROGRESS_WRITE_LOCK,{mode:'exclusive'},()=>locks.request('estudoIntegrado.generalSimulation.session.v1',{mode:'exclusive'},action));
}
export async function snapshot(storage,opts={}){
 return locked(async()=>{const before=capture(storage),b=await makeBackup(before,new Date(),opts);if(!same(before,capture(storage)))fail('O progresso mudou durante a leitura; feche outras abas e tente novamente.');return b;},opts.locks);
}
function writeSnapshot(storage,target,expected){
 if(!same(capture(storage),expected))fail('Progresso mudou após a confirmação. Nenhuma gravação executada.');
 const next=new Map(target),old=new Map(expected),keys=new Set([...old.keys(),...next.keys()]);
 const changed=[...keys].filter(k=>(old.get(k)??null)!==(next.get(k)??null));
 const set=(k,v)=>{if(v===null)storage.removeItem(k);else storage.setItem(k,v);if(storage.getItem(k)!==v)fail('Falha de conferência em '+k);};
 try{
  for(const k of changed)if((next.get(k)??null)===null)set(k,null);
  for(const k of changed)if((next.get(k)??null)!==null)set(k,next.get(k));
  if(!same(capture(storage),target))fail('Conferência final falhou.');
 }catch(error){
  try{for(const k of changed)storage.removeItem(k);for(const k of changed)if((old.get(k)??null)!==null)set(k,old.get(k));if(!same(capture(storage),expected))fail('Cópia anterior não conferiu.');}
  catch{fail('Restauração interrompida e reversão incompleta. NÃO estude neste navegador; recupere a cópia JSON anterior que você baixou.');}
  fail('Restauração cancelada e estado anterior recuperado: '+error.message);
 }
 return {changed:changed.length};
}
export async function restore(storage,raw,expectedRaw,opts={}){
 const target=await readBackup(raw,opts),before=await readBackup(expectedRaw,opts);
 return locked(()=>writeSnapshot(storage,target.payload.entries,before.payload.entries),opts.locks);
}
