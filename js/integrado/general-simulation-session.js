/** 3A.8: execução local; não corrige, pontua ou escreve progresso. */
import {SELECTION_PREFIX,readGeneralSelection,saveGeneralSelection,generateGeneralSelection} from './general-simulation-generator.js';
export const SESSION_PREFIX='estudoIntegrado.ui.generalSimulation.session.v1.';
const LOCK='estudoIntegrado.generalSimulation.session.v1';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const fail=(code,details={})=>({ok:false,code,...details});
const copy=x=>JSON.parse(JSON.stringify(x));
const validTime=n=>int(n,0,8640000000000000);
const exact=(x,keys)=>obj(x)&&Object.keys(x).sort().join('|')===keys.sort().join('|');
export function createSession(selection,now=Date.now()){
 if(!validTime(now)||!uuid.test(selection?.id)||!int(selection?.plan?.durationMinutes,1,1440)||!selection.items?.length||now<Date.parse(selection.createdAt))return fail('invalid-start');
 const deadline=now+selection.plan.durationMinutes*60000;if(!validTime(deadline))return fail('invalid-start');
 return {ok:true,session:{schemaVersion:1,id:selection.id,selectionIntegrity:selection.integrity,revision:0,status:'em_andamento',startedAt:now,deadline,lastAt:now,finishedAt:null,finishReason:null,cursor:0,answers:{},marked:[],essay:''}};
}
export function validateSession(s,selection){
 if(!exact(s,['schemaVersion','id','selectionIntegrity','revision','status','startedAt','deadline','lastAt','finishedAt','finishReason','cursor','answers','marked','essay'])||s.schemaVersion!==1||s.id!==selection.id||s.selectionIntegrity!==selection.integrity||!int(s.revision,0,Number.MAX_SAFE_INTEGER-1))return false;
 if(!validTime(s.startedAt)||s.startedAt<Date.parse(selection.createdAt)||!validTime(s.deadline)||s.deadline!==s.startedAt+selection.plan.durationMinutes*60000||!validTime(s.lastAt)||s.lastAt<s.startedAt||!int(s.cursor,0,selection.items.length-1)||!obj(s.answers)||!Array.isArray(s.marked)||typeof s.essay!=='string'||s.essay.length>30000||selection.plan.essay!=='separada'&&s.essay!=='')return false;
 const items=new Map(selection.items.map(x=>[x.questionId,x]));
 if(Object.entries(s.answers).some(([id,a])=>!items.has(id)||!items.get(id).optionOrder.includes(a)))return false;
 if(s.marked.some(id=>!items.has(id))||new Set(s.marked).size!==s.marked.length)return false;
 if(s.status==='em_andamento')return s.finishedAt===null&&s.finishReason===null&&s.lastAt<s.deadline;
 if(s.status!=='entregue'||!validTime(s.finishedAt)||s.finishedAt<s.startedAt||s.finishedAt>s.lastAt)return false;
 return s.finishReason==='prazo'?s.finishedAt===s.deadline&&s.lastAt>=s.deadline:s.finishReason==='manual'&&s.finishedAt===s.lastAt&&s.finishedAt<s.deadline;
}
export function remainingMs(s,now=Date.now()){return s.status==='entregue'?0:Math.max(0,s.deadline-Math.max(now,s.lastAt));}
export function advanceSession(s,selection,command,now=Date.now()){
 if(!validateSession(s,selection)||!validTime(now)||!obj(command))return fail('invalid-session');
 if(s.status==='entregue')return command.type==='tick'?{ok:true,session:s,changed:false}:fail('already-finished');
 const t=Math.max(now,s.lastAt),n=copy(s);
 if(t>=s.deadline){n.status='entregue';n.finishedAt=s.deadline;n.finishReason='prazo';}
 else{
  const item=selection.items[s.cursor];
  switch(command.type){
   case 'tick':return {ok:true,session:s,changed:false};
   case 'move':if(!int(command.cursor,0,selection.items.length-1))return fail('invalid-cursor');n.cursor=command.cursor;break;
   case 'answer':if(command.id!==item.questionId||!item.optionOrder.includes(command.choice))return fail('invalid-answer');n.answers[item.questionId]=command.choice;break;
   case 'clear':if(command.id!==item.questionId)return fail('invalid-answer');delete n.answers[item.questionId];break;
   case 'mark':if(command.id!==item.questionId)return fail('invalid-mark');n.marked=n.marked.includes(item.questionId)?n.marked.filter(x=>x!==item.questionId):[...n.marked,item.questionId];break;
   case 'essay':if(selection.plan.essay!=='separada'||typeof command.text!=='string'||command.text.length>30000)return fail('invalid-essay');n.essay=command.text;break;
   case 'finish':if(command.confirmed!==true)return fail('confirmation-required');n.status='entregue';n.finishedAt=t;n.finishReason='manual';break;
   default:return fail('invalid-command');
  }
 }
 n.lastAt=t;n.revision++;
 return {ok:true,session:n,changed:true};
}
export function listLocalSimulations(storage){
 try{
  const ids=new Set();
  for(let i=0;i<storage.length;i++){const k=storage.key(i);if(typeof k!=='string')continue;for(const prefix of [SELECTION_PREFIX,SESSION_PREFIX])if(k.startsWith(prefix)&&uuid.test(k.slice(prefix.length)))ids.add(k.slice(prefix.length));}
  return {ok:true,ids:[...ids].sort()};
 }catch{return fail('storage-unavailable');}
}
function parse(storage,key){
 try{const raw=storage.getItem(key);if(raw===null)return fail('not-found');try{return {ok:true,value:JSON.parse(raw),raw};}catch{return fail('invalid-session');}}
 catch{return fail('storage-unavailable');}
}
function write(storage,key,value,prior){
 try{if(storage.getItem(key)!==prior)return fail('conflict');const raw=JSON.stringify(value);storage.setItem(key,raw);return storage.getItem(key)===raw?{ok:true}:fail('conflict');}catch{return fail('storage-unavailable');}
}
export function createSessionRepository({storage,lock,clock=()=>Date.now(),bank,assetExists}={}){
 const options={bank,assetExists};
 const exclusive=async fn=>{if(typeof lock!=='function')return fail('lock-unavailable');try{return await lock(LOCK,fn);}catch{return fail('storage-unavailable');}};
 const load=async id=>{
  if(!uuid.test(id))return fail('invalid-id');
  const selected=await readGeneralSelection(storage,id,options);if(!selected.ok)return selected;
  const saved=parse(storage,SESSION_PREFIX+id);
  if(!saved.ok)return {...saved,selection:selected.selection};
  if(!validateSession(saved.value,selected.selection))return fail('invalid-session');
  return {ok:true,selection:selected.selection,session:saved.value,raw:saved.raw};
 };
 // No overwrite, and the timer starts only after explicit start.
 const startSaved=async id=>{
  const x=await load(id);if(x.ok)return fail('already-started');
  if(x.code!=='not-found'||!x.selection)return x;
  const y=createSession(x.selection,clock());if(!y.ok)return y;
  const z=write(storage,SESSION_PREFIX+id,y.session,null);return z.ok?{ok:true,selection:x.selection,session:y.session}:z;
 };
 return {
  list:()=>listLocalSimulations(storage),
  load:id=>exclusive(async()=>{
   const x=await load(id);if(!x.ok)return x;
   const y=advanceSession(x.session,x.selection,{type:'tick'},clock());if(!y.ok)return y;
   if(y.changed){const z=write(storage,SESSION_PREFIX+id,y.session,x.raw);if(!z.ok)return z;}
   return {ok:true,selection:x.selection,session:y.session};
  }),
  startSaved:id=>exclusive(()=>startSaved(id)),
  generateAndStart:(plan,authorization)=>exclusive(async()=>{
   const g=await generateGeneralSelection(plan,authorization,{...options,now:new Date(clock())});if(!g.ok)return g;
   const saved=await saveGeneralSelection(storage,g.selection,options);if(!saved.ok)return saved;
   return startSaved(g.selection.id);
  }),
  update:(id,expectedRevision,command)=>exclusive(async()=>{
   const x=await load(id);if(!x.ok)return x;
   if(x.session.revision!==expectedRevision)return fail('conflict',{current:x.session});
   const y=advanceSession(x.session,x.selection,command,clock());if(!y.ok)return y;
   if(y.changed){const z=write(storage,SESSION_PREFIX+id,y.session,x.raw);if(!z.ok)return z;}
   return {ok:true,selection:x.selection,session:y.session};
  })
 };
}
