/** 3A.9 — correção derivada da seleção imutável; integração recuperável por disciplina. */
import {PROGRESS_WRITE_LOCK} from './progress-write-lock.js';
import {validateSession} from './general-simulation-session.js';
import {validateGeneralSelection} from './general-simulation-generator.js';
import {PROGRESS_SOURCES,inspectJourneyEvents} from './global-progress.js';
import {recordJourneyEvent} from '../core/study-journey.js';
import {scheduleAdaptiveReview} from '../core/adaptive-review.js';
import {refreshUnifiedReviewQueue} from '../core/spaced-review.js';
const factories={
 adm:()=>import('../core/state.js'),pt:()=>import('../../disciplinas/pt/js/core/state.js'),
 inf:()=>import('../../disciplinas/inf/js/core/state.js'),const:()=>import('../../disciplinas/const/js/core/state.js'),mat:()=>import('../../disciplinas/mat/js/core/state.js')
};
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const integer=x=>Number.isSafeInteger(x)&&x>=0;
const date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x))?Date.parse(x):-Infinity;
const fail=code=>({ok:false,code});
const sorted=x=>x===null||typeof x!=='object'?x:Array.isArray(x)?x.map(sorted):Object.fromEntries(Object.keys(x).sort().map(k=>[k,sorted(x[k])]));
const same=(a,b)=>JSON.stringify(sorted(a))===JSON.stringify(sorted(b));
const digest=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(sorted(x))))),n=>n.toString(16).padStart(2,'0')).join('');
const safeId=id=>'geral_'+id;
export function resultTotals(rows){
 const correct=rows.filter(r=>r.outcome==='correct').length,wrong=rows.filter(r=>r.outcome==='wrong').length,blank=rows.filter(r=>r.outcome==='blank').length,total=rows.length;
 return {total,correct,wrong,blank,answered:correct+wrong,rate:total?100*correct/total:null,responseRate:correct+wrong?100*correct/(correct+wrong):null};
}
export function groupResults(rows,key){
 const groups=new Map();for(const r of rows){const k=r[key]??'desconhecida';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}
 return [...groups.entries()].map(([key,rows])=>({key,...resultTotals(rows)}));
}
export async function correctGeneralSimulation(selection,session,options={}){
 try{
  if(!validateSession(session,selection)||session.status!=='entregue')return fail('not-finished');
  const v=await validateGeneralSelection(selection,options);if(!v.ok)return v;
  const bank=options.bank;if(!bank)return fail('bank-required');
  const rows=selection.items.map((item,i)=>{
   const q=bank.questions.get(item.questionId),answer=Object.hasOwn(session.answers,item.questionId)?session.answers[item.questionId]:null;
   return {number:i+1,questionId:q.id,discipline:item.discipline,moduleId:item.moduleId,subtopicId:q.subtopicId??null,origin:item.origin,difficulty:q.difficulty??'desconhecida',answer,correctAnswer:q.answer,outcome:answer===null?'blank':answer===q.answer?'correct':'wrong'};
  });
  const total=resultTotals(rows),finishedAt=new Date(session.finishedAt).toISOString(),disciplines=[...new Set(rows.map(r=>r.discipline))];
  const xpDiscipline=rows.find(r=>r.answer!==null)?.discipline??null;
  const result={version:1,id:selection.id,profile:selection.plan.profileId,mode:'adaptado',officialScoring:false,finishedAt,finishReason:session.finishReason,elapsedMs:session.finishedAt-session.startedAt,selectionIntegrity:selection.integrity,sessionRevision:session.revision,total,disciplines,xpDiscipline,rows,essay:selection.plan.essay==='separada'?{text:session.essay,grade:null}:null};
  return {ok:true,result:{...result,integrity:await digest(result)}};
 }catch{return fail('invalid-result');}
}
function receiptFor(result,id){
 const rows=result.rows.filter(r=>r.discipline===id);
 return {version:1,integrity:result.integrity,profile:result.profile,finishedAt:result.finishedAt,elapsedMs:result.elapsedMs,disciplines:result.disciplines,counts:resultTotals(rows),xp:result.xpDiscipline===id?30:0};
}
function matchingAttempts(state,row,id,at){
 const a=state.progress.questionHistory[row.questionId]?.attempts;
 if(a!==undefined&&!Array.isArray(a))throw Error('invalid-attempts');
 const entries=(a??[]).filter(e=>e?.simulationId===id);
 if(row.answer===null)return entries.length===0;
 return entries.length===1&&same(entries[0],{at,source:'simulado',answer:row.answer,correct:row.outcome==='correct',simulationId:id});
}
function applyDiscipline(state,result,discipline){
 const p=state.progress,id=safeId(result.id),receipt=receiptFor(result,discipline),rows=result.rows.filter(r=>r.discipline===discipline);
 if(!inspectJourneyEvents(state,discipline).ok)throw Error('invalid-journey');
 if(p.generalSimulationReceipts!==undefined&&!obj(p.generalSimulationReceipts))throw Error('invalid-receipts');
 const receipts=p.generalSimulationReceipts??={};
 if(Object.hasOwn(receipts,id)){
  if(!same(receipts[id],receipt)||!rows.every(r=>matchingAttempts(state,r,id,result.finishedAt)))throw Error('receipt-conflict');
  if(receipt.xp&&!p.journey?.events?.some(e=>e.id==='simulado:'+id&&e.xp===30))throw Error('receipt-conflict');
  return false;
 }
 // A receipt is written in the same serialized state as its effects. Missing
 // receipt plus preexisting effects is ambiguous: refuse rather than replay.
 if(p.journey?.events?.some(e=>e.id==='simulado:'+id)||rows.some(r=>p.questionHistory[r.questionId]?.attempts?.some?.(a=>a?.simulationId===id)))throw Error('receipt-conflict');
 for(const r of rows){
  if(r.answer===null)continue;
  const prior=p.questionHistory[r.questionId];
  if(prior!==undefined&&!obj(prior)||prior?.attempts!==undefined&&!Array.isArray(prior.attempts))throw Error('invalid-attempts');
  const rec=p.questionHistory[r.questionId]={...prior,attempts:[...(prior?.attempts??[]),{at:result.finishedAt,source:'simulado',answer:r.answer,correct:r.outcome==='correct',simulationId:id}]};
  // Do not move an already newer study/review record backwards in time.
  const review=p.reviewSchedule?.[r.questionId],adaptive=p.adaptiveReview?.['question:'+r.questionId];
  const latest=Math.max(date(prior?.updatedAt),date(review?.updatedAt),date(adaptive?.updatedAt),...(prior?.attempts??[]).map(a=>date(a?.at)));
  if(latest>date(result.finishedAt))continue;
  rec.lastAnswer=r.answer;rec.correct=r.outcome==='correct';rec.updatedAt=result.finishedAt;
  if(r.outcome==='wrong'){
   for(const k of ['reviewSchedule','adaptiveReview','errorAttemptHistory'])if(p[k]!==undefined&&!obj(p[k]))throw Error('invalid-review');
   const a=scheduleAdaptiveReview(state,'question',r.questionId,'erro_banco',{now:new Date(result.finishedAt)});
   if(!a)throw Error('invalid-review');
   Object.assign(rec,{assessment:'erro_banco',reviewAt:a.dueAt,intervalDays:a.intervalDays});
   p.reviewSchedule??={};p.reviewSchedule[r.questionId]={...review,questionId:r.questionId,moduleId:r.moduleId,subtopicId:r.subtopicId,reason:'erro_banco',correct:false,intervalDays:a.intervalDays,dueAt:a.dueAt,updatedAt:a.updatedAt};
   if(!p.errors.some(e=>e?.questionId===r.questionId))p.errors.push({questionId:r.questionId,moduleId:r.moduleId,subtopicId:r.subtopicId,createdAt:result.finishedAt});
  }
 }
 if(receipt.xp&&!recordJourneyEvent(state,{type:'simulado',itemId:id,source:'simulado-geral'},new Date(result.finishedAt)))throw Error('invalid-journey');
 receipts[id]=receipt;refreshUnifiedReviewQueue(state);return true;
}
/** The delivered session is the durable source, each state contains its own
 * receipt and effects in a single write. Retrying only applies absent receipts.
 * Same Web Lock for all current UI progress writers, raw comparison for older clients.
 * No await between capture, validation, mutation and write of a given state. */
export function createGeneralResultRepository({storage,sessionRepository,bank,assetExists,lock}){
 return {async integrate(id){
  if(typeof lock!=='function')return fail('lock-unavailable');
  try{return await lock(PROGRESS_WRITE_LOCK,async()=>{
   const x=await sessionRepository.load(id);if(!x.ok)return x;
   const c=await correctGeneralSimulation(x.selection,x.session,{bank,assetExists});if(!c.ok)return c;
   const result=c.result,parts=[];
   for(const discipline of result.disciplines){
    const source=PROGRESS_SOURCES.find(s=>s.id===discipline);
    try{
     const [{inspectStoredProgress,validateStateForSaving},{createInitialState}]=await Promise.all([source.inspect(),factories[discipline]()]);
     const raw=storage.getItem(source.key),status=inspectStoredProgress({getItem:k=>{if(k!==source.key)throw Error('key');return raw}});
     if(!status.ok)throw Error(status.code);
     const state=raw===null?createInitialState():status.state;
     // Do not fold a historic demonstration-only state into real progress.
     if(discipline==='adm'&&/(?:Q-(?:REAL-)?|)DEMO-\d{2,}/.test(JSON.stringify(state.progress))&&!/(?:ADM|AP|DA)-\d{2,}/.test(JSON.stringify(state.progress)))throw Error('demo-archive');
     const changed=applyDiscipline(state,result,discipline);
     if(!validateStateForSaving(state)||!inspectJourneyEvents(state,discipline).ok)throw Error('invalid-state');
     if(storage.getItem(source.key)!==raw)throw Error('conflict');
     if(changed){state.metadata={...state.metadata,updatedAt:new Date().toISOString()};const next=JSON.stringify(state);storage.setItem(source.key,next);if(storage.getItem(source.key)!==next)throw Error('conflict');}
     parts.push({discipline,status:changed?'applied':'already-applied'});
    }catch(e){parts.push({discipline,status:'pending',reason:String(e.message??'storage-unavailable')});}
   }
   return {ok:parts.every(p=>p.status!=='pending'),code:parts.some(p=>p.status==='pending')?'partial':'complete',result,parts};
  });}catch{return fail('storage-unavailable');}
 }};
}
/** Separate history of integrated general exams: only complete sets yield totals. */
export function collectGeneralResultSummaries(snapshot){
 const groups=new Map();
 for(const d of snapshot.disciplines){
  if(!d.available||!obj(d.state?.progress?.generalSimulationReceipts))continue;
  for(const [id,r] of Object.entries(d.state.progress.generalSimulationReceipts)){
   if(!/^geral_[0-9a-f-]{36}$/i.test(id)||r?.version!==1||!/^[a-f0-9]{64}$/.test(r.integrity)||!Array.isArray(r.disciplines)||!r.disciplines.includes(d.id)||new Set(r.disciplines).size!==r.disciplines.length||r.disciplines.some(x=>!PROGRESS_SOURCES.some(s=>s.id===x))||date(r.finishedAt)===-Infinity||!integer(r.elapsedMs)||!['total','correct','wrong','blank','answered'].every(k=>integer(r.counts?.[k]))||r.counts.total!==r.counts.correct+r.counts.wrong+r.counts.blank||r.counts.answered!==r.counts.correct+r.counts.wrong)continue;
   const g=groups.get(id)??{id,profile:r.profile,at:r.finishedAt,elapsedMs:r.elapsedMs,integrity:r.integrity,expected:r.disciplines,parts:[],conflict:false};
   if(g.integrity!==r.integrity||!same(g.expected,r.disciplines)||g.at!==r.finishedAt||g.profile!==r.profile||g.elapsedMs!==r.elapsedMs)g.conflict=true;
   g.parts.push({discipline:d.id,...r.counts});groups.set(id,g);
  }
 }
 return [...groups.values()].map(g=>{const counts={total:0,correct:0,wrong:0,blank:0,answered:0};for(const p of g.parts)for(const k of Object.keys(counts))counts[k]+=p[k];return {...g,complete:!g.conflict&&g.parts.length===g.expected.length,...counts,rate:!g.conflict&&g.parts.length===g.expected.length&&counts.total?100*counts.correct/counts.total:null};}).sort((a,b)=>date(b.at)-date(a.at));
}
