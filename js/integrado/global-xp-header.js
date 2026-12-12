import {PROGRESS_SOURCES,createGlobalProgressReader} from './global-progress.js';
const keys=new Set(PROGRESS_SOURCES.map(s=>s.key));
const format=new Intl.NumberFormat('pt-BR');
const reader=createGlobalProgressReader();
const slot=document.getElementById('globalXpSlot');
const value=slot?.querySelector('.global-xp-value'),label=slot?.querySelector('.global-xp-label');
let running=false,again=false,lastSignature='';
function display(s){
 const text=s.status==='complete'?'XP geral':s.status==='partial'?'XP parcial':'XP geral';
 const number=s.status==='complete'?format.format(s.totalXP):s.status==='partial'?format.format(s.knownXP):'—';
 const title=s.status==='complete'?'XP geral: '+number+' (5 disciplinas; somente dados salvos)':
  s.status==='partial'?'XP parcial: '+number+'; '+s.availableCount+' de 5 disciplinas disponíveis. Total geral indisponível.':
  'XP geral indisponível. Os dados originais não foram alterados.';
 const signature=[s.status,text,number,title].join('|');
 if(signature===lastSignature)return;
 lastSignature=signature;
 slot.dataset.xpStatus=s.status;slot.title=title+(slot.tagName==='A'?' · Abrir Minha Jornada Geral':'');
 label.textContent=text;value.textContent=number;
 // O texto visível indica parcialidade; o nome acessível informa a cobertura.
 slot.setAttribute('aria-label',slot.title);
}
async function refresh(){
 if(!slot||!value||!label)return;
 if(running){again=true;return;}
 running=true;
 try{
  let storage;try{storage=window.localStorage;}catch{storage=null;}
  const summary=await reader(storage);
  display(summary);
 }catch{display({status:'unavailable'});}
 finally{running=false;if(again){again=false;void refresh();}}
}
if(slot&&value&&label){
 // storage cobre outras abas; pageshow inclui bfcache; foco/visibilidade cobrem retomada.
 // Poll de leitura apenas quando visível detecta saves/restores na MESMA aba
 // sem alterar os motores, seus guards, callbacks ou prototypes de Storage.
 window.addEventListener('storage',e=>{if(e.key===null||keys.has(e.key))void refresh();});
 window.addEventListener('pageshow',()=>void refresh());
 window.addEventListener('focus',()=>void refresh());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh();});
 const main=document.getElementById('main');
 if(main)new MutationObserver(()=>{if(!document.hidden)void refresh();}).observe(main,{childList:true,subtree:true});
 window.setInterval(()=>{if(!document.hidden)void refresh();},1000);
 void refresh();
}
