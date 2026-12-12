import {EXAM_PROFILE_CATALOG} from './exam-profiles.js';
import {isRealQuestion,isScorableQuestion} from '../core/pedagogical-contract.js';
const roots=[
 ()=>Promise.all([import('../data/modules.js'),import('../data/questions.js')]),
 ()=>Promise.all([import('../../disciplinas/pt/js/data/modules.js'),import('../../disciplinas/pt/js/data/questions.js')]),
 ()=>Promise.all([import('../../disciplinas/inf/js/data/modules.js'),import('../../disciplinas/inf/js/data/questions.js')]),
 ()=>Promise.all([import('../../disciplinas/const/js/data/modules.js'),import('../../disciplinas/const/js/data/questions.js')]),
 ()=>Promise.all([import('../../disciplinas/mat/js/data/modules.js'),import('../../disciplinas/mat/js/data/questions.js')])
];
export async function loadExamBank(){
 const modules=new Map(),questions=new Map(),editorialHistory=new Map();
 for(const [m,q] of await Promise.all(roots.map(fn=>fn()))){
  for(const x of m.MODULES){if(modules.has(x.id))throw Error('Módulo duplicado '+x.id);modules.set(x.id,x);}
  for(const x of q.ACTIVE_QUESTIONS??q.QUESTIONS){if(questions.has(x.id))throw Error('Questão duplicada '+x.id);questions.set(x.id,x);}
  for(const x of q.AUTHORIAL_EDITORIAL_HISTORY??[]){const entries=editorialHistory.get(x.id)??[];entries.push(x);editorialHistory.set(x.id,entries);}
 }
 return {modules,questions,editorialHistory};
}
export function profileCoverage(profile,bank){
 const byModule=new Map(),byBlock=[],status={tematica:0,parcial:0,lacuna:0},gaps=[];
 for(const b of profile.blocos)byBlock.push({nome:b.nome,quantidade:b.quantidade,tematica:0,parcial:0,lacuna:0});
 for(const q of profile.questoes){
  status[q.aderencia]++;byBlock[q.bloco][q.aderencia]++;
  if(q.aderencia!=='tematica')gaps.push({numero:q.numero,tema:q.tema,aderencia:q.aderencia,modulo:q.modulo});
  if(!q.modulo)continue;
  if(!bank.modules.has(q.modulo))throw Error('Módulo inexistente '+q.modulo);
  if(!byModule.has(q.modulo))byModule.set(q.modulo,{modulo:q.modulo,titulo:bank.modules.get(q.modulo).title,tematica:0,parcial:0});
  byModule.get(q.modulo)[q.aderencia]++;
 }
 const modules=[...byModule.values()].map(m=>{
  const pool=[...bank.questions.values()].filter(q=>q.moduleId===m.modulo&&isScorableQuestion(q));
  const same=pool.filter(q=>q.options.length===profile.alternativas&&q.type!=='ce');
  const real=pool.filter(isRealQuestion).length,realExact=same.filter(isRealQuestion).length;
  return {...m,pool:pool.length,real,autoral:pool.length-real,mesmoNumeroAlternativas:same.length,realMesmoNumero:realExact,autoralMesmoNumero:same.length-realExact,insuficientePorQuantidade:same.length<m.tematica,criterio:'capacidade bruta por módulo e número de alternativas, não elegibilidade final'};
 }).sort((a,b)=>a.modulo.localeCompare(b.modulo));
 return {id:profile.id,total:profile.totalObjetivas,status,byBlock,modules,gaps,redacao:profile.redacao,habilitadoGeracaoOficial:false,habilitadoGeracaoAdaptada:false};
}
export async function auditExamProfiles(){
 const bank=await loadExamBank();
 return {schemaVersion:1,baseBanco:EXAM_PROFILE_CATALOG.baseBanco,totalQuestoes:bank.questions.size,totalModulos:bank.modules.size,perfis:EXAM_PROFILE_CATALOG.perfis.map(p=>profileCoverage(p,bank)),inventario:[...bank.modules.values()].map(m=>{const pool=[...bank.questions.values()].filter(q=>q.moduleId===m.id),r=pool.filter(isRealQuestion).length;return {modulo:m.id,titulo:m.title,total:pool.length,real:r,autoral:pool.length-r}})};
}
