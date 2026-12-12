/** 3A.5: estatísticas somente leitura, sem reconstituir tentativas antigas. */
import {isRealQuestion,isScorableQuestion} from '../core/pedagogical-contract.js';
import {localDateKey} from '../core/study-journey.js';
const paths={
 adm:()=>Promise.all([import('../data/questions.js'),import('../data/modules.js'),import('../features/estatisticas.js')]),
 pt:()=>Promise.all([import('../../disciplinas/pt/js/data/questions.js'),import('../../disciplinas/pt/js/data/modules.js'),import('../../disciplinas/pt/js/features/estatisticas.js')]),
 inf:()=>Promise.all([import('../../disciplinas/inf/js/data/questions.js'),import('../../disciplinas/inf/js/data/modules.js'),import('../../disciplinas/inf/js/features/estatisticas.js')]),
 const:()=>Promise.all([import('../../disciplinas/const/js/data/questions.js'),import('../../disciplinas/const/js/data/modules.js'),import('../../disciplinas/const/js/features/estatisticas.js')]),
 mat:()=>Promise.all([import('../../disciplinas/mat/js/data/questions.js'),import('../../disciplinas/mat/js/data/modules.js'),import('../../disciplinas/mat/js/features/estatisticas.js')])
};
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const validDate=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
const stamp=x=>validDate(x)?new Date(x).toISOString():null;
const sources=new Set(['banco','exercicios','revisao','simulado']);
const int=x=>Number.isSafeInteger(x)&&x>=0;
const labelOrigin=q=>isRealQuestion(q)?'real':'autoral';
const meta=(q,d,active)=>({discipline:d,questionId:q.id,moduleId:q.moduleId,difficulty:['facil','media','dificil'].includes(q.difficulty)?q.difficulty:'desconhecida',origin:labelOrigin(q),active});
/** Canonical ledger: each saved attempt is one response. Equal fingerprints
 * are collapsed; conflicting simulation answers are excluded and reported.
 * Last-answer snapshots are shown separately, never added to the ledger. */
export function collectAttempts(state,discipline,questions,activeIds){
 const attempts=[],legacy=[],issues={invalid:0,unknown:0,duplicates:0,conflicts:0,mismatch:0,legacy:0};
 for(const [id,record] of Object.entries(obj(state?.progress?.questionHistory))){
  const q=questions.get(id);
  if(!q||!isScorableQuestion(q)){issues.unknown++;continue;}
  const info=meta(q,discipline,activeIds.has(id)),rec=obj(record),seen=new Map(),bad=new Set();
  if(Array.isArray(rec.attempts)){
   for(const a of rec.attempts){
    if(!a||!sources.has(a.source)||!validDate(a.at)||!int(a.answer)||a.answer>=q.options.length||typeof a.correct!=='boolean'){issues.invalid++;continue;}
    const at=stamp(a.at),simId=a.source==='simulado'&&typeof a.simulationId==='string'&&a.simulationId?a.simulationId:null;
    const key=simId?'sim:'+simId:JSON.stringify([a.source,at,a.answer,a.correct]);
    const candidate={...info,key:JSON.stringify([discipline,id,key]),at,source:a.source,answer:a.answer,correct:a.correct,simulationId:simId};
    if(seen.has(key)){
     const first=seen.get(key);
     if(first.answer===candidate.answer&&first.correct===candidate.correct)issues.duplicates++;
     else{bad.add(key);issues.conflicts++;}
     continue;
    }
    seen.set(key,candidate);
   }
   for(const [key,a] of seen)if(!bad.has(key)){if(a.correct!==(a.answer===q.answer))issues.mismatch++;attempts.push(a);}
  }else if(Object.hasOwn(rec,'attempts'))issues.invalid++;
  // Preserve a verifiable historic snapshot even if no detailed ledger exists.
  // It is not added to totals: a snapshot may refer to a simulation/exercise
  // already represented elsewhere, and its original source may be unknown.
  if(!Object.hasOwn(rec,'attempts')||(Array.isArray(rec.attempts)&&!rec.attempts.length)){
   const a=rec.lastAnswer;
   if(int(a)&&a<q.options.length&&typeof rec.correct==='boolean'){
    legacy.push({...info,correct:rec.correct,at:stamp(rec.updatedAt)});issues.legacy++;
   }
  }
 }
 return {attempts,legacy,issues};
}
export function collectSimulations(state,discipline){
 const history=state?.progress?.simulados?.history,rows=new Map(),bad=new Set();let invalid=0,duplicates=0,conflicts=0;
 if(history!==undefined&&!Array.isArray(history))return {rows:[],invalid:1,duplicates,conflicts};
 for(const s of history??[]){
  if(!s||typeof s.id!=='string'||!s.id||!validDate(s.finishedAt)||!int(s.total)||!s.total||!int(s.correct)||s.correct>s.total){invalid++;continue;}
  const row={discipline,id:s.id,area:typeof s.area==='string'?s.area:'',at:stamp(s.finishedAt),total:s.total,correct:s.correct};
  if(rows.has(s.id)){if(JSON.stringify(rows.get(s.id))===JSON.stringify(row))duplicates++;else{bad.add(s.id);conflicts++;}}else rows.set(s.id,row);
 }
 return {rows:[...rows.values()].filter(s=>!bad.has(s.id)),invalid,duplicates,conflicts};
}
export function totals(rows){
 const correct=rows.filter(r=>r.correct===true).length,total=rows.length;
 return {total,correct,wrong:total-correct,rate:total?100*correct/total:null,distinct:new Set(rows.map(r=>JSON.stringify([r.discipline,r.questionId]))).size};
}
export function simulationTotals(rows){
 const total=rows.reduce((n,r)=>n+r.total,0),correct=rows.reduce((n,r)=>n+r.correct,0);
 return {count:rows.length,total,correct,wrong:total-correct,rate:total?100*correct/total:null};
}
export function filterAttempts(rows,f={}){
 return rows.filter(r=>['discipline','moduleId','difficulty','origin','source'].every(k=>!f[k]||f[k]==='all'||r[k]===f[k])&&(!f.from||(r.at&&localDateKey(new Date(r.at))>=f.from))&&(!f.to||(r.at&&localDateKey(new Date(r.at))<=f.to)));
}
export function monthlyStats(attempts,sims){
 const map=new Map(),bucket=at=>{if(!at)return null;const k=localDateKey(new Date(at)).slice(0,7);if(!map.has(k))map.set(k,{month:k,attempts:[],simulations:[]});return map.get(k)};
 for(const a of attempts)bucket(a.at)?.attempts.push(a);
 for(const s of sims)bucket(s.at)?.simulations.push(s);
 return [...map.values()].sort((a,b)=>a.month.localeCompare(b.month)).map(b=>({month:b.month,...totals(b.attempts),sim:simulationTotals(b.simulations)}));
}
export async function buildGlobalStatistics(snapshot){
 const results=await Promise.all(snapshot.disciplines.map(async row=>{
  const id=row.id,base={id,available:row.available,attempts:[],legacy:[],simulations:[],modules:[],issues:{},catalog:0,real:0,archived:0};
  try{
   const [q,m,s]=await paths[id]();
   const active=q.ACTIVE_QUESTIONS??q.QUESTIONS,activeIds=new Set(active.map(x=>x.id)),lookup=new Map((q.ALL_QUESTION_VERSIONS??active).map(x=>[x.id,x]));
   base.catalog=active.length;base.real=active.filter(isRealQuestion).length;base.archived=lookup.size-activeIds.size;
   base.modules=m.MODULES.map(x=>({discipline:id,id:x.id,title:x.title,started:row.available?false:null,completed:row.available?false:null,achievement:null}));
   if(!row.available||!row.state)return base;
   const a=collectAttempts(row.state,id,lookup,activeIds),sim=collectSimulations(row.state,id);
   const stats=s.collectStudyStats(row.state);
   const modules=stats.modules.map(x=>({discipline:id,id:x.module.id,title:x.module.title,started:x.started,completed:x.started&&x.completed,achievement:x.started?x.achievement.percentage:null}));
   return {...base,...a,simulations:sim.rows,modules,issues:{...a.issues,simInvalid:sim.invalid,simDuplicates:sim.duplicates,simConflicts:sim.conflicts}};
  }catch{return {...base,available:false,modules:base.modules.map(m=>({...m,started:null,completed:null})),issues:{unavailable:1}};}
 }));
 return {status:results.every(r=>r.available)?'complete':results.some(r=>r.available)?'partial':'unavailable',
  disciplines:results,attempts:results.flatMap(r=>r.attempts),legacy:results.flatMap(r=>r.legacy),simulations:results.flatMap(r=>r.simulations),modules:results.flatMap(r=>r.modules),
  catalog:results.reduce((n,r)=>n+r.catalog,0),real:results.reduce((n,r)=>n+r.real,0)};
}
