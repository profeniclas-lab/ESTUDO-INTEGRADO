/** 3A.7: gerador somente leitura; nenhuma integração de resultados nesta etapa. */
import {EXAM_PROFILE_CATALOG as catalog} from './exam-profiles.js';
import {loadExamBank} from './exam-profile-coverage.js';
import {isResidualCompatible} from '../../disciplinas/inf/js/data/editorial/autorais-2e4/encerramento.js';
import {isRealQuestion,isScorableQuestion} from '../core/pedagogical-contract.js';
import * as admContext from '../core/question-context.js';
import * as ptContext from '../../disciplinas/pt/js/core/question-context.js';
import * as constContext from '../../disciplinas/const/js/core/question-context.js';
import * as matContext from '../../disciplinas/mat/js/core/question-context.js';
import {getTextoBase as admBase} from '../data/textos-base.js';
import {getTextoBase as ptBase} from '../../disciplinas/pt/js/data/portugues/textos-base.js';
import {getTextoBase as constBase} from '../../disciplinas/const/js/data/constitutional-texts.js';
import {getTextoBase as matBase} from '../../disciplinas/mat/js/data/textos-base.js';

export const GENERATOR_VERSION='3A.7.1';
export const SELECTION_PREFIX='estudoIntegrado.ui.generalSimulation.selection.v1.';
const contexts={adm:[admContext.isQuestionContextAvailable,admBase],pt:[ptContext.isQuestionContextAvailable,ptBase],const:[constContext.isQuestionContextAvailable,constBase],mat:[matContext.isQuestionContextAvailable,matBase],inf:[q=>!q.materialPendente&&!q.textoBaseId,()=>null]};
const groups={ADM:'adm',AP:'adm',DA:'adm',POR:'pt',RED:'pt',INF:'inf',CONST:'const',MAT:'mat',RAC:'mat'};
const formats=new Set(['classica','afirmacoes','associacao','exceto','lacunas','lacuna','caso','vfseq','sequencia','combinacao']);
const validPath=s=>typeof s==='string'&&/^assets\/questoes-(?:reais|autorais)\/[a-z0-9/_-]+\.(?:png|jpe?g|webp|gif)$/i.test(s)&&!s.includes('..');
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim();
const json=x=>JSON.stringify(x);
const canonical=x=>x===null||typeof x!=='object'?x:Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));
const same=(a,b)=>json(canonical(a))===json(canonical(b));
const okInt=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const clone=x=>JSON.parse(json(x));
const fail=(code,details={})=>({ok:false,code,...details});
const findProfile=id=>catalog.perfis.find(p=>p.id===id);
export const getGeneralProfiles=()=>clone(catalog.perfis);
const digest=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(json(canonical(x))))),b=>b.toString(16).padStart(2,'0')).join('');
const uuidPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const origin=q=>isRealQuestion(q)?'real':'autoral';
const nonblank=x=>typeof x==='string'&&!!x.trim();
const seedRandom=seed=>{let t=seed>>>0;return ()=>{t=(t+0x6D2B79F5)>>>0;let z=Math.imul(t^(t>>>15),t|1);z^=z+Math.imul(z^(z>>>7),z|61);return ((z^(z>>>14))>>>0)/4294967296;}};
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

/** A decisão de adaptação é uma seleção explícita dos números de referência.
 * Não existe redistribuição automática. O número original é apenas a referência
 * curricular, nunca a questão reproduzida do caderno. */
export function proposeAdaptation(profileId){
 const p=findProfile(profileId);if(!p)return null;
 return {profileId:p.id,mode:'adaptado',numbers:p.questoes.filter(q=>q.aderencia==='tematica').map(q=>q.numero),origin:'mista',durationMinutes:null,essay:p.redacao?'separada':'nao_aplicavel'};
}
export function buildGenerationPlan(request){
 if(!request||typeof request!=='object')return fail('invalid-request');
 const p=findProfile(request.profileId);if(!p)return fail('unknown-profile');
 if(request.mode==='fiel')return fail('official-blocked',{profileId:p.id,reasons:['cobertura curricular incompleta','edital e gabarito definitivos ausentes','regras oficiais não comprovadas'],profile:clone(p)});
 if(request.mode!=='adaptado'||!['mista','real','autoral'].includes(request.origin)||!okInt(request.durationMinutes,1,1440)||!Array.isArray(request.numbers)||!request.numbers.length)return fail('invalid-adaptation');
 const numbers=[...request.numbers].sort((a,b)=>a-b);
 if(numbers.some(n=>!okInt(n,1,p.totalObjetivas))||new Set(numbers).size!==numbers.length)return fail('invalid-slots');
 if(p.redacao?!['separada','omitida'].includes(request.essay):request.essay!=='nao_aplicavel')return fail('invalid-essay-decision');
 const chosen=p.questoes.filter(q=>numbers.includes(q.numero));
 if(chosen.some(q=>q.aderencia==='lacuna'||!q.modulo))return fail('uncovered-slot',{numbers:chosen.filter(q=>!q.modulo||q.aderencia==='lacuna').map(q=>q.numero)});
 const quotas=new Map();
 for(const q of chosen){const k=q.bloco+':'+q.modulo;const entry=quotas.get(k)??{block:q.bloco,moduleId:q.modulo,count:0};entry.count++;quotas.set(k,entry);}
 const plan={schemaVersion:1,generatorVersion:GENERATOR_VERSION,catalogVersion:catalog.version,profileVersion:p.version,bankCheckpoint:catalog.baseBanco,profileId:p.id,mode:'adaptado',origin:request.origin,durationMinutes:request.durationMinutes,officialDurationMinutes:p.tempo,officialObjectiveCount:p.totalObjetivas,objectiveCount:chosen.length,alternatives:p.alternativas,essay:request.essay,essayReference:p.redacao?clone(p.redacao):null,officialScoring:false,officialRules:{weights:null,penalty:null,minimum:null},slots:chosen.map(q=>({number:q.numero,block:q.bloco,moduleId:q.modulo,topic:q.tema,coverage:q.aderencia})),omitted:p.questoes.filter(q=>!numbers.includes(q.numero)).map(q=>({number:q.numero,block:q.bloco,topic:q.tema,coverage:q.aderencia})),quotas:[...quotas.values()],blocks:p.blocos.map((b,i)=>({name:b.nome,official:b.quantidade,adapted:chosen.filter(q=>q.bloco===i).length})),limitations:['Questões de outros concursos e autorais; não é reprodução da prova.','Aderência por módulo, sem certificação de equivalência de subtema, legislação ou dificuldade.','Textos-base completos de cada questão, sem reproduzir os grupos do caderno original.','Sem pontuação, penalização, nota mínima ou aprovação oficiais.']};
 return {ok:true,plan,approvalKey:json(canonical(plan))};
}
function planRequest(p){return {profileId:p.profileId,mode:p.mode,numbers:p.slots.map(s=>s.number),origin:p.origin,durationMinutes:p.durationMinutes,essay:p.essay};}
function validatePlan(plan){
 try{const built=buildGenerationPlan(planRequest(plan));return built.ok&&same(plan,built.plan)?built:null;}catch{return null;}
}
function baseComplete(b){
 if(!b||b.textoIntegralExterno===true||!Array.isArray(b.blocos)||!b.blocos.length)return false;
 return b.blocos.every(x=>x&&(
  x.tipo==='imagem'?validPath(x.src)&&nonblank(x.alt):
  x.tipo==='tabela'?Array.isArray(x.cabecalho)&&x.cabecalho.length>0&&Array.isArray(x.linhas)&&x.linhas.length>0&&x.linhas.every(r=>Array.isArray(r)&&r.length===x.cabecalho.length):
  ['titulo','subtitulo','citacao','nota','paragrafo'].includes(x.tipo)&&(nonblank(x.texto)||Array.isArray(x.segmentos)&&x.segmentos.length>0&&x.segmentos.every(s=>typeof s?.texto==='string')&&x.segmentos.some(s=>nonblank(s.texto)))
 ));
}
/** Dependências são relativas à raiz da disciplina, não à página geral.
 * Toda mídia declarada, inclusive opcional, deve estar disponível. */
export function questionDependencies(q){
 const d=groups[q?.moduleId?.split('-')[0]],ctx=contexts[d];if(!ctx||!ctx[0](q))return fail('context-unavailable');
 if(q.textoBaseId&&typeof q.textoBaseId!=='string')return fail('context-unavailable');
 const b=q.textoBaseId?ctx[1](q.textoBaseId):null;
 if(q.textoBaseId&&!baseComplete(b)||q.textoIntegralExterno===true)return fail('context-unavailable');
 if(q.textoBase!=null&&!nonblank(q.textoBase))return fail('context-unavailable');
 if(q.imagens!=null&&!Array.isArray(q.imagens))return fail('media-invalid');
 const imgs=q.imagens??(q.imagemQuestao?[{src:q.imagemQuestao,alt:q.imagemAlt}]:[]);
 if(q.imagemObrigatoria&&!imgs.length)return fail('media-invalid');
 if(imgs.some(i=>!i||!validPath(i.src)||i.optionIndex!==undefined&&(!okInt(i.optionIndex,0,q.options.length-1)||d!=='mat')))return fail('media-invalid');
 const root=d==='adm'?'':'disciplinas/'+d+'/',images=[...imgs,...(b?.blocos.filter(x=>x.tipo==='imagem')??[])].map(i=>({...i,path:root+i.src}));
 return {ok:true,discipline:d,root,textBaseId:q.textoBaseId??null,textBase:b??null,inlineText:q.textoBase??null,images};
}
function structural(q,p){
 if(!isScorableQuestion(q)||!nonblank(q.stem)||!q.options.every(x=>typeof x==='string')||q.options.length!==p.alternatives||!formats.has(q.type))return false;
 if(q.materialPendente||q.studyOnly||q.estudoExclusivo)return false;
 const d=questionDependencies(q);
 return d.ok&&q.options.every((x,i)=>nonblank(x)||d.images.some(img=>img.optionIndex===i));
}
function duplicateKey(q,d){
 // Exact normalized content, ignoring option order. Shared context is part
 // of identity; same stem with different context is not a duplicate.
 return json([norm(q.stem),q.options.map(norm).sort(),d.textBase?.blocos??d.inlineText,d.images.map(i=>[i.path,i.optionIndex??null])]);
}
async function browserAsset(path){
 try{const base=new URL('../../',import.meta.url),url=new URL(path,base);if(url.origin!==base.origin)return false;const r=await fetch(url,{cache:'no-cache',credentials:'same-origin',redirect:'error'});if(!r.ok||!/^image\//i.test(r.headers.get('content-type')??''))return false;return (await r.arrayBuffer()).byteLength>0;}catch{return false;}
}
/** Preflight checks every candidate before selection. No writes, no network
 * except same-origin static assets; injected verifier for CLI tests. */
export async function preflightGeneralSimulation(plan,{bank,assetExists=browserAsset}={}){
 const v=validatePlan(plan);if(!v)return fail('invalid-plan');
 bank??=await loadExamBank();
 const modules=new Set(plan.slots.map(s=>s.moduleId)),pools=new Map([...modules].map(m=>[m,[]])),assets=new Map(),rejected={structure:0,origin:0,media:0};
 for(const q of bank.questions.values()){
  if(!modules.has(q.moduleId))continue;
  if(!bank.modules.has(q.moduleId)||!structural(q,plan)){rejected.structure++;continue;}
  const o=origin(q);if(plan.origin!=='mista'&&o!==plan.origin){rejected.origin++;continue;}
  const d=questionDependencies(q);
  const available=await Promise.all(d.images.map(i=>{if(!assets.has(i.path))assets.set(i.path,Promise.resolve().then(()=>assetExists(i.path)).catch(()=>false));return assets.get(i.path);}));
  if(available.some(x=>x!==true)){rejected.media++;continue;}
  pools.get(q.moduleId).push({q,d,origin:o,key:duplicateKey(q,d)});
 }
 const candidates=plan.slots.map(s=>pools.get(s.moduleId)??[]);
 const capacity=[...modules].map(moduleId=>{const a=pools.get(moduleId),required=plan.slots.filter(s=>s.moduleId===moduleId).length;return {moduleId,required,available:new Set(a.map(x=>x.key)).size,real:new Set(a.filter(x=>x.origin==='real').map(x=>x.key)).size,autoral:new Set(a.filter(x=>x.origin==='autoral').map(x=>x.key)).size};});
 const missing=capacity.filter(c=>c.available<c.required);
 if(missing.length)return fail('insufficient',{capacity,missing,rejected});
 const match=allocate(candidates,seedRandom(0),plan.origin);
 if(!match)return fail('insufficient-distinct-or-origin',{capacity,rejected});
 return {ok:true,capacity,rejected,candidates};
}
// Randomized augmenting-path matching: distinct content across all slots.
// Mixed mode requires at least one real and one authorial; no silent fallback.
function allocate(candidates,r,mix){
 const arrays=candidates.map(a=>shuffle(a,r)),indices=shuffle(arrays.map((_,i)=>i),r),attempt=(fixed=[])=>{
  const assigned=new Map(),owner=new Map(),locked=new Set();
  for(const [i,c] of fixed){if(owner.has(c.key))return null;owner.set(c.key,i);assigned.set(i,c);locked.add(i);}
  const visit=(i,seen)=>{for(const c of arrays[i]){if(seen.has(c.key))continue;seen.add(c.key);const j=owner.get(c.key);if(j===undefined||!locked.has(j)&&visit(j,seen)){owner.set(c.key,i);assigned.set(i,c);return true;}}return false;};
  for(const i of indices)if(!locked.has(i)&&!visit(i,new Set()))return null;
  return arrays.map((_,i)=>assigned.get(i));
 };
 const first=attempt();if(!first||mix!=='mista')return first;
 if(new Set(first.map(x=>x.origin)).size===2)return first;
 if(arrays.length<2)return null;
 const need=first[0].origin==='real'?'autoral':'real';
 // One fixed opposite-origin candidate suffices unless all remaining slots
 // also switch; in that case pin a distinct candidate of the other origin.
 for(const i of indices)for(const c of arrays[i].filter(x=>x.origin===need)){
  const a=attempt([[i,c]]);if(a&&new Set(a.map(x=>x.origin)).size===2)return a;
  if(a)for(const j of indices)if(j!==i)for(const e of arrays[j].filter(x=>x.origin!==need&&x.key!==c.key)){const b=attempt([[i,c],[j,e]]);if(b)return b;}
 }
 return null;
}
async function itemRecord(s,c){
 const {q,d}=c;
 return {referenceNumber:s.number,block:s.block,moduleId:s.moduleId,discipline:d.discipline,questionId:q.id,questionVersion:q.version??1,origin:c.origin,format:q.type,optionOrder:q.options.map((_,i)=>i),textBaseId:d.textBaseId,assetPaths:d.images.map(x=>x.path),contentDigest:await digest({question:q,textBase:d.textBase}),source:isRealQuestion(q)?{banca:q.banca??null,orgao:q.orgao??null,ano:q.ano??null,prova:q.prova??null,cargo:q.cargo??null,numeroQuestao:q.numeroQuestao??null}:null};
}
export async function generateGeneralSelection(plan,authorization,{seed,now=new Date(),bank,assetExists}={}){
 const v=validatePlan(plan);
 if(!v)return fail('invalid-plan');
 if(!authorization||authorization.accepted!==true||authorization.approvalKey!==v.approvalKey)return fail('explicit-approval-required');
 if(!Number.isFinite(now.getTime()))return fail('invalid-date');
 if(seed===undefined)seed=crypto.getRandomValues(new Uint32Array(1))[0];
 if(!okInt(seed,0,4294967295))return fail('invalid-seed');
 const check=await preflightGeneralSimulation(plan,{bank,assetExists});if(!check.ok)return check;
 const selected=allocate(check.candidates,seedRandom(seed),plan.origin);if(!selected)return fail('insufficient-distinct-or-origin');
 const items=await Promise.all(plan.slots.map((s,i)=>itemRecord(s,selected[i])));
 const selection={schemaVersion:1,id:crypto.randomUUID(),createdAt:now.toISOString(),generatorVersion:GENERATOR_VERSION,seed,status:'selecionado',plan:clone(plan),authorization:{accepted:true,approvalKey:v.approvalKey,acceptedAt:now.toISOString()},items};
 return {ok:true,selection:{...selection,integrity:await digest(selection)},capacity:check.capacity};
}
export async function validateGeneralSelection(selection,{bank,assetExists=browserAsset}={}){
 try{
  if(!selection||!uuidPattern.test(selection.id)||selection.schemaVersion!==1||selection.generatorVersion!==GENERATOR_VERSION||selection.status!=='selecionado'||!okInt(selection.seed,0,4294967295)||!Number.isFinite(Date.parse(selection.createdAt)))return fail('invalid-selection');
  const {integrity,...payload}=selection;if(integrity!==await digest(payload))return fail('integrity-mismatch');
  const v=validatePlan(selection.plan);if(!v||selection.authorization?.accepted!==true||selection.authorization.approvalKey!==v.approvalKey||selection.authorization.acceptedAt!==selection.createdAt)return fail('invalid-plan');
  if(!Array.isArray(selection.items)||selection.items.length!==selection.plan.slots.length)return fail('invalid-items');
  bank??=await loadExamBank();const seen=new Set(),ids=new Set(),origins=new Set(),assets=new Map();
  for(let i=0;i<selection.items.length;i++){
   const item=selection.items[i],s=selection.plan.slots[i],q=bank.questions.get(item.questionId);
   if(!q||q.moduleId!==s.moduleId||!bank.modules.has(q.moduleId)||!structural(q,selection.plan)||ids.has(q.id))return fail('bank-changed');
   const d=questionDependencies(q),o=origin(q),key=duplicateKey(q,d);
   if(seen.has(key)||selection.plan.origin!=='mista'&&o!==selection.plan.origin)return fail('invalid-items');
   if(!same(item,await itemRecord(s,{q,d,origin:o}))){
    // Only versioned, exact historical AUT snapshots can preserve a saved
    // selection. All non-editorial fields must still match, except the exact authorized residual repairs.
    const withoutFeedback=({optionComments,explanation,...rest})=>rest;
    let historicalMatch=false;
    if(o==='autoral')for(const prior of bank.editorialHistory?.get(q.id)??[]){
     if(prior.id!==q.id||isRealQuestion(prior)||(!same(withoutFeedback(prior),withoutFeedback(q))&&!isResidualCompatible(prior,q)))continue;
     if(same(item,await itemRecord(s,{q:prior,d,origin:o}))){historicalMatch=true;break;}
    }
    if(!historicalMatch)return fail('bank-changed');
   }
   for(const img of d.images){if(!assets.has(img.path))assets.set(img.path,await assetExists(img.path));if(assets.get(img.path)!==true)return fail('asset-unavailable',{path:img.path});}
   ids.add(q.id);seen.add(key);origins.add(o);
  }
  if(selection.plan.origin==='mista'&&origins.size!==2)return fail('invalid-origin');
  return {ok:true,selection:clone(selection)};
 }catch{return fail('invalid-selection');}
}
/** Append-only key per UUID. No active pointer or writes to old keys.
 * A blocked/corrupt/conflicting draft is never automatically cleared. */
export async function saveGeneralSelection(storage,selection,options={}){
 const valid=await validateGeneralSelection(selection,options);if(!valid.ok)return valid;
 const key=SELECTION_PREFIX+selection.id,raw=json(selection);
 try{const old=storage.getItem(key);if(old!==null)return old===raw?{ok:true,id:selection.id,existing:true}:fail('storage-conflict');
  storage.setItem(key,raw);if(storage.getItem(key)!==raw)return fail('storage-conflict');
  return {ok:true,id:selection.id,existing:false};
 }catch{return fail('storage-unavailable');}
}
export async function readGeneralSelection(storage,id,options={}){
 if(!uuidPattern.test(id))return fail('invalid-id');
 try{const raw=storage.getItem(SELECTION_PREFIX+id);if(raw===null)return fail('not-found');
  let s;try{s=JSON.parse(raw);}catch{return fail('invalid-selection');}
  if(s?.id!==id)return fail('invalid-id');
  return validateGeneralSelection(s,options);
 }catch{return fail('storage-unavailable');}
}
